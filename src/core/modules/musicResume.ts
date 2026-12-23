/*
・ iHorizon Discord Bot (https://gitlab.com/ihrz/ihrz)

・ Licensed under the Attribution-NonCommercial-ShareAlike 4.0 International (CC-BY-NC-SA-4.0)

	・   Under the following terms:

		・ Attribution — You must give appropriate credit, provide a link to the license, and indicate if changes were made. You may do so in any reasonable manner, but not in any way that suggests the licensor endorses you or your use.

		・ NonCommercial — You may not use the material for commercial purposes.

		・ ShareAlike — If you remix, transform, or build upon the material, you must distribute your contributions under the same license as the original.

		・ No additional restrictions — You may not apply legal terms or technological measures that legally restrict others from doing anything the license permits.


・ Mainly developed by Kisakay (https://gitlab.com/Kisakay)

・ Copyright © 2020-2026 iHorizon
*/

/*
 * Resuming the music after a BOT restart (graceful or crash), for every
 * active session, not only H24/7.
 *
 * The audio node side is handled by audioNode.ts (a node that restarts keeps
 * its players). This is the other half: when the BOT process itself restarts,
 * lavalink-client forgets every player, so nothing plays again on its own.
 * Here the bot writes a small checkpoint per guild while music plays (the
 * voice session, the current track at its position, the queue, volume, pause,
 * loop), throttled so playerUpdate does not hammer the database, and reads
 * them once at boot to put the music back.
 *
 * Only the track is replayed, the queue is rebuilt from the encoded tracks
 * (ManagerUtils.buildTrack, like a library playlist, no re-search). The two
 * kinds of session are handled differently:
 *
 *   - 24/7 (`GUILD.H247`): h247Manager owns the voice. Its recovery runs first
 *     at boot and re-adopts the session WITHOUT a visible leave/join, to keep
 *     the channel's presence streak; musicResume only restores the music onto
 *     that connection and never connect()s (that would break the streak).
 *   - everything else: musicResume opens the voice from scratch
 *     (`player.connect()`). The bot has a new gateway session after a restart,
 *     so any voice token Discord gave the previous process is already invalid;
 *     re-adopting a stale one makes the voice gateway start, then Discord kills
 *     it with close 4006 "Session is no longer valid" once the DAVE handshake
 *     runs, and the bot leaves the channel ~30 s later.
 *
 * Table `music_resume`, bot only, never read or written by the gateway or the
 * dashboard; no live voice token is stored.
 */

import type { Client } from "discord.js";
import type { LavalinkNode, Player, Track } from "lavalink-client";

import type { DatabaseStructure } from "../../../types/database_structure.js";
import { musicResumeTable } from "../database/tables.js";
import logger from "../logger.js";
import wait from "../functions/wait.js";
import { audioAvailable, musicInUse } from "./audioNode.js";
import { applyGuildApo } from "./musicApo.js";
import { getH247Data } from "./h247Manager.js";
import { resyncNextTrack } from "./nextTrackSync.js";
import { toLavalinkTrack, toLibraryTrack } from "./musicLibrary.js";

type MusicResumeSchema = DatabaseStructure.MusicResumeSchema;
type MusicResumeTrack = DatabaseStructure.MusicResumeTrack;

// At most one checkpoint write per guild in this window (playerUpdate fires
// every few seconds); a meaningful change (a track start) forces one.
const CHECKPOINT_THROTTLE_MS = 5_000;
// The upcoming queue is capped so one document stays small.
const MAX_RESUME_QUEUE = 2_000;
// Past this, the stored voice session is gone (Discord dropped it) and the
// node has no player left either: a bit above audioNode's RESUME_SECONDS.
const STALE_MS = 120_000;
// Wait at boot for a node able to take players (init connects them).
const NODE_WAIT_MS = 60_000;
const NODE_WAIT_STEP_MS = 500;
// How long to wait for the 24/7 takeover (h247Manager) to report the player
// connected before restoring the music onto it.
const CONNECT_WAIT_ATTEMPTS = 14;
const CONNECT_WAIT_STEP_MS = 300;

// Last checkpoint write per guild (in memory), for the throttle.
const lastWrite = new Map<string, number>();

/**
 * Builds the checkpoint from a live player, or null when there is nothing to
 * resume (not playing, no current track, or no voice channel).
 */
export function snapshotPlayer(
	_client: Client,
	player: Player
): MusicResumeSchema | null {
	if (!musicInUse(player)) return null;

	const voiceChannelId = player.voiceChannelId;
	if (!voiceChannelId) return null;

	const current = player.queue.current;
	if (!current) return null;

	const currentTrack = toLibraryTrack(current);
	if (!currentTrack) return null;

	const queue: MusicResumeTrack[] = [];
	for (const track of player.queue.tracks) {
		if (queue.length >= MAX_RESUME_QUEUE) break;
		const kept = toLibraryTrack(track);
		if (kept) queue.push(kept);
	}

	return {
		voiceChannelId,
		textChannelId: player.textChannelId ?? null,
		// No live voice token is kept: a restart invalidates it, and restore
		// always re-opens the voice connection from scratch.
		voice: null,
		current: {
			track: currentTrack,
			positionMs: Math.max(0, Math.floor(player.lastPosition || 0))
		},
		queue,
		volume: player.lavalinkVolume,
		paused: !!player.paused,
		repeatMode: player.repeatMode,
		at: Date.now()
	};
}

/**
 * Writes the checkpoint of a guild. Fire-and-forget, never throws; throttled
 * per guild unless `force` (a track start). A player that no longer plays is
 * not written (queueEnd / playerDestroy clear it instead).
 */
export function checkpointMusic(
	client: Client,
	player: Player,
	options: { force?: boolean } = {}
): void {
	const guildId = player.guildId;

	if (!options.force) {
		const previous = lastWrite.get(guildId) ?? 0;
		if (Date.now() - previous < CHECKPOINT_THROTTLE_MS) return;
	}

	const snapshot = snapshotPlayer(client, player);
	if (!snapshot) return;

	lastWrite.set(guildId, Date.now());
	void musicResumeTable.set(guildId, snapshot).catch((error) => {
		logger.warn(
			`music resume: checkpoint of guild ${guildId} failed: ${String(error)}`
		);
	});
}

/** Drops the checkpoint of a guild (stopped, left the server, destroyed). */
export function clearMusicCheckpoint(guildId: string): void {
	lastWrite.delete(guildId);
	void musicResumeTable.delete(guildId).catch((error) => {
		logger.warn(
			`music resume: clearing the checkpoint of guild ${guildId} failed: ${String(error)}`
		);
	});
}

function isRestorable(
	value: MusicResumeSchema | null | undefined
): value is MusicResumeSchema {
	return (
		!!value &&
		typeof value.voiceChannelId === "string" &&
		!!value.current?.track?.encoded &&
		typeof value.at === "number"
	);
}

// A node that can take a player now (connected, with a session).
function pickNode(client: Client): LavalinkNode | undefined {
	for (const node of client.player?.nodeManager?.nodes.values() ?? []) {
		if (node.connected && node.sessionId) return node;
	}
	return undefined;
}

// Nodes connect during `player.init` at boot: wait for one.
async function waitForNode(client: Client): Promise<LavalinkNode | undefined> {
	const until = Date.now() + NODE_WAIT_MS;
	let node = pickNode(client);
	while (!node && Date.now() < until) {
		await wait(NODE_WAIT_STEP_MS);
		node = pickNode(client);
	}
	return node;
}

// Waits for the node to report the player connected (set from playerUpdate),
// to let the 24/7 takeover settle before restoring the music onto it.
async function waitConnected(player: Player): Promise<boolean> {
	for (let attempt = 0; attempt < CONNECT_WAIT_ATTEMPTS; attempt++) {
		if (player.connected) return true;
		await wait(CONNECT_WAIT_STEP_MS);
	}
	return !!player.connected;
}

type RestoreOutcome = "restored" | "rejoined" | "gone";

async function restoreOne(
	client: Client,
	node: LavalinkNode,
	guildId: string,
	snapshot: MusicResumeSchema
): Promise<RestoreOutcome> {
	const guild = client.guilds.cache.get(guildId);
	if (!guild) return "gone";

	const channel =
		guild.channels.cache.get(snapshot.voiceChannelId) ??
		(await guild.channels.fetch(snapshot.voiceChannelId).catch(() => null));
	if (!channel?.isVoiceBased()) return "gone";

	const stored = snapshot.current;
	if (!stored?.track?.encoded) return "gone";

	const requester = client.user;
	const currentTrack = client.player.utils.buildTrack(
		toLavalinkTrack(stored.track) as never,
		requester
	) as Track;

	const queueTracks = snapshot.queue
		.map((track) => {
			try {
				return client.player.utils.buildTrack(
					toLavalinkTrack(track) as never,
					requester
				) as Track;
			} catch {
				return null;
			}
		})
		.filter((track): track is Track => !!track);

	// Catch up for the time elapsed since the checkpoint; a stream is live.
	const position = stored.track.isStream
		? 0
		: Math.max(0, stored.positionMs + (Date.now() - snapshot.at));

	const player =
		client.player.getPlayer(guildId) ??
		client.player.createPlayer({
			guildId,
			node,
			voiceChannelId: snapshot.voiceChannelId,
			textChannelId: snapshot.textChannelId ?? snapshot.voiceChannelId,
			selfDeaf: true,
			selfMute: false
		});

	await applyGuildApo(player).catch(() => null);
	if (queueTracks.length) await player.queue.add(queueTracks);
	await player
		.setRepeatMode(
			snapshot.repeatMode === "track" || snapshot.repeatMode === "queue"
				? snapshot.repeatMode
				: "off"
		)
		.catch(() => null);
	// So the queue reflects what plays before play()/updatePlayer sets it.
	player.queue.current = currentTrack;

	const hasVolume = typeof snapshot.volume === "number";
	const playOptions = {
		clientTrack: currentTrack,
		position,
		paused: !!snapshot.paused,
		...(hasVolume ? { volume: snapshot.volume } : {})
	};
	let rejoined = false;

	// The two kinds of session are handled differently on purpose.
	const h247 = await getH247Data(client, guildId).catch(() => null);
	const is247 =
		!!h247?.enabled && h247.voiceChannelId === snapshot.voiceChannelId;

	if (is247) {
		// 24/7: h247Manager owns the voice. Its recovery runs first at boot and
		// re-adopts the session WITHOUT a visible leave/join, to keep the
		// channel's presence streak. musicResume must never connect() here (that
		// would be the leave/join that breaks the streak): wait for the takeover
		// to settle, then restore the music onto its connection. If the takeover
		// could not reconnect, the h247 watchdog recovers the voice; we still
		// never force a rejoin from here.
		await waitConnected(player);
		await player.play(playOptions).catch(() => null);
	} else {
		// Normal session: musicResume owns the voice. The voice token saved
		// before the restart is stale (a new gateway session invalidates it), so
		// do a fresh handshake rather than re-adopt a dead session — Discord
		// kills a re-adopted one with close 4006 after the DAVE handshake and the
		// bot leaves ~30 s later. A fresh connect rejoins for a new token.
		rejoined = true;
		await player.connect().catch(() => null);
		await player.play(playOptions).catch(() => null);
	}

	await player.filterManager.applyPlayerFilters().catch(() => null);
	await applyGuildApo(player).catch(() => null);
	await resyncNextTrack(player).catch(() => null);

	return rejoined ? "rejoined" : "restored";
}

/**
 * Reads every checkpoint and puts the music back, once, at boot. Only the
 * guilds of this shard are handled; a 24/7 guild's voice is also restored by
 * recoverH247Sessions, but only a guild that was actually PLAYING has a
 * checkpoint, so its track and queue are put back here onto the same player.
 */
export async function restoreMusicSessions(client: Client): Promise<void> {
	let rows: { id: string; value: MusicResumeSchema }[];
	try {
		rows = await musicResumeTable.all<MusicResumeSchema>();
	} catch (error) {
		logger.err("music resume: could not read the checkpoints:", error);
		return;
	}

	const mine = rows.filter(
		(row) =>
			!!row?.id &&
			client.guilds.cache.has(row.id) &&
			isRestorable(row.value)
	);
	if (!mine.length) return;

	const node = (await waitForNode(client)) ?? pickNode(client);
	if (!node || !audioAvailable(client)) {
		logger.warn(
			`music resume: no audio node available, ${mine.length} session(s) left for the next boot`
		);
		return;
	}

	let restored = 0;
	let rejoined = 0;
	let stale = 0;
	let skipped = 0;

	for (const { id, value } of mine) {
		try {
			if (Date.now() - value.at > STALE_MS) {
				clearMusicCheckpoint(id);
				stale++;
				continue;
			}
			const outcome = await restoreOne(client, node, id, value);
			if (outcome === "restored") restored++;
			else if (outcome === "rejoined") rejoined++;
			else {
				clearMusicCheckpoint(id);
				skipped++;
			}
		} catch (error) {
			skipped++;
			clearMusicCheckpoint(id);
			logger.warn(
				`music resume: guild ${id} not restored: ${String(error)}`
			);
		}
	}

	logger.log(
		`music resume: ${restored} resumed, ${rejoined} rejoined, ${stale} too old, ${skipped} skipped`
	);
}

/** Tests only. */
export const __musicResumeTest = { lastWrite };
