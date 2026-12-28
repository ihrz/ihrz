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

import { forgetFailedTrack } from "./musicSearchCache.js";
import { markTrackStart } from "./trackClock.js";
import { watchAudioNodes } from "./audioNode.js";
import { type BaseGuildTextChannel, Client, User } from "discord.js";
import { isGuildTextChannel } from "../functions/typeGuards.js";
import { LavalinkManager } from "lavalink-client";

import logger from "../logger.js";
import { format } from "../functions/date_and_time.js";
import { getTTSData } from "./ttsManager.js";
import { musicChanged } from "./musicChanges.js";
import {
	nextTrackQueueWatcher,
	resyncNextTrack,
	syncNextTrack
} from "./nextTrackSync.js";
import {
	handleH247PlayerDestroyed,
	handleH247PlayerCreated,
	handleH247PlayerIdleDestroy
} from "./h247Manager.js";
import { checkpointMusic, clearMusicCheckpoint } from "./musicResume.js";

let lavalink_error_channel: "dont_exist" | null | BaseGuildTextChannel = null;

export function userIdFromToken(token: string): string | null {
	return Buffer.from(token.split(".")[0], "base64").toString() || null;
}

export default async (client: Client) => {
	const nodes = client.config.lavalink.nodes;

	nodes.forEach((i) => {
		i.retryAmount = Infinity;
		// A restart of the node takes seconds: back as soon as it is up.
		i.retryDelay = 5_000;
	});

	client.player = new LavalinkManager({
		nodes,
		sendToShard(id, payload) {
			return client.guilds.cache.get(id)?.shard?.send(payload);
		},
		queueOptions: {
			// Keeps the Wavyzon node's nextTrack (crossfade) in step.
			queueChangesWatcher: nextTrackQueueWatcher(client)
		},
		playerOptions: {
			onEmptyQueue: {
				destroyAfterMs: 120_000
			},
			defaultSearchPlatform: "youtube",
			onDisconnect: {
				autoReconnect: false,
				destroyPlayer: true
			}
		},
		client: {
			id: userIdFromToken(client.config.discord.token)!,
			username: "iHorizon"
		}
	});

	client.player.on("trackStart", async (player, track) => {
		// Before anything awaits: the dashboard and the card read it.
		markTrackStart(player, track);
		musicChanged(client, player.guildId);
		// A new track: refresh the resume checkpoint now (musicResume.ts).
		checkpointMusic(client, player, { force: true });
		await resyncNextTrack(player);
		const ttsData = await getTTSData(client, player.guildId);
		if (ttsData && ttsData.enabled) return;
		if (
			lavalink_error_channel === null &&
			client.config.core.lavalinkLogsChannelID
		) {
			const channel = await client.channels
				.fetch(client.config.core.lavalinkLogsChannelID)
				.catch(() => null);
			if (channel) {
				lavalink_error_channel = channel as BaseGuildTextChannel;
			} else {
				lavalink_error_channel = "dont_exist";
			}
		}

		const guild = await client.guilds
			.fetch(player.guildId)
			.catch(() => null);

		const channel = await guild?.channels
			.fetch(player.textChannelId!)
			.catch(() => null);

		// Fallback: if the stored text channel was deleted, find a new one
		// (panel announcements and queue notices are sent there).
		if (!channel) {
			const voiceChannel = guild?.channels.cache.get(
				player.voiceChannelId!
			);
			const fallback =
				// Try the voice channel itself (text-in-voice)
				(voiceChannel?.isTextBased() ? voiceChannel : null) ??
				// Try parent category's first text channel
				(voiceChannel?.parentId
					? guild?.channels.cache.find(
							(c) =>
								c.parentId === voiceChannel.parentId &&
								c.isTextBased() &&
								c
									.permissionsFor(client.user!)
									?.has("SendMessages")
						)
					: null) ??
				// Last resort: any text channel in the guild
				guild?.channels.cache.find(
					(c) =>
						c.isTextBased() &&
						c.permissionsFor(client.user!)?.has("SendMessages")
				);

			if (fallback) player.textChannelId = fallback.id;
		}

		// The track is announced by the live /music play panel, which follows
		// the queue (src/core/modules/nowPlayingPanel.ts).

		await client.func.method.changeVoiceChannelStatus(
			player.voiceChannelId!,
			`:musical_note: ${track?.info.title} - ${track?.info.author}`
		);
		await client.lastFMScrobbler.handleTrackStart(player, track);
	});

	// ts spam the chat lol
	client.player.on("queueEnd", async (player) => {
		musicChanged(client, player.guildId);
		// Nothing left to play: no stale session must be resumed.
		clearMusicCheckpoint(player.guildId);
		// const data = await client.func.getLanguageData(player.guildId);

		// const channel = client.guilds.cache.get(player.guildId)?.channels.cache.get(player.textChannelId!);

		// (channel as BaseGuildTextChannel).send({
		// 	content: data.event_mp_emptyQueue.replace("${emoji_Warning_Icon}", client.iHorizon_Emojis.AntiSpam_Warn)
		// });
		await client.func.method.changeVoiceChannelStatus(
			player.voiceChannelId!,
			``
		);
		await client.lastFMScrobbler.handleQueueEnd(player);

		return;
	});

	client.player.on("trackEnd", async (player, track, payload) => {
		await client.lastFMScrobbler.handleTrackEnd(
			player,
			track,
			payload.reason
		);
	});

	client.player.on("playerDestroy", async (player) => {
		musicChanged(client, player.guildId);
		clearMusicCheckpoint(player.guildId);
		await handleH247PlayerDestroyed(client, player.guildId);
	});

	client.player.on("playerCreate", async (player) => {
		musicChanged(client, player.guildId);
		checkpointMusic(client, player);
		await handleH247PlayerCreated(client, player.guildId);
	});

	client.player.on("playerQueueEmptyEnd", (player) => {
		handleH247PlayerIdleDestroy(player);
	});

	client.player.on(
		"playerMove",
		async (player, oldVoiceChannelId, newVoiceChannelId) => {
			await client.lastFMScrobbler.handlePlayerMove(
				player,
				newVoiceChannelId
			);
		}
	);

	client.player.on("playerUpdate", async (oldPlayerJson, newPlayer) => {
		// Keeps the resume checkpoint fresh (throttled in musicResume.ts).
		checkpointMusic(client, newPlayer);
		await syncNextTrack(newPlayer);
		await client.lastFMScrobbler.handlePlayerUpdate(
			oldPlayerJson,
			newPlayer
		);
	});

	// A node that restarts: clear refusals meanwhile, players put back after.
	watchAudioNodes(client);

	client.player.on("trackError", async (player, x, y) => {
		const t0 = performance.now();

		// A remembered search that served a dead track: forget it, the next
		// identical search asks the node again (music_search).
		forgetFailedTrack(x?.encoded ?? y?.track?.encoded).catch((err) =>
			logger.warn("music search cache: forget failed:", err)
		);

		if (isGuildTextChannel(lavalink_error_channel)) {
			const error_log = `
==================================================================================

# Oops! Wavyzon (audio node) issue on the lavalink-client "trackError" event.

==================================================================================

# Debug Info

## Client about
Client:
  * WS ping: ${client.ws.ping}ms
  * WS status: ${client.ws.status}

## Guild about
Guild:
  * Guild ID: \`${player.guildId}\`
  * requester User ID: \`${(x?.requester as User).id}\`
  * requester global username: \`${(x?.requester as User).username}\`

## Track about
Track:
  * Track Info (title, author): \`${y.track.info.title} - ${y.track.info.author}\`
  * Uri: \`${y.track.info.uri}\`
  * Encoded: \`${y.track.encoded}\`
Source: \`${x?.info.sourceName}\`
Stream?: \`${x?.info.isStream ? "yes" : "no"}\`

## Error
<TrackExceptionEvent>.error: \`${y.exception?.message}\`
<TrackExceptionEvent>.exception.error: \`${JSON.stringify(y.exception?.error || {})}\`

## Node about
Node \`${player.node.id}\`:
  * Connected?: \`${player.node.connected ? "yes" : "no"}\`
  * isAlive?: \`${player.node.isAlive ? "yes" : "no"}\`
  * HeartBeatPing: \`${player.node.heartBeatPing}\`ms
  * Host: \`${player.node.options.host}:${player.node.options.port}\`
  * SSL?: \`${player.node.options.secure ? "yes" : "no"}\`

Report generated in \`${format(new Date(), "ddd MMM DD HH:MM (YYYY")}\` less that ${performance.now() - t0}ms
`;

			lavalink_error_channel.send({
				content:
					"<@" +
					client.config.owners.users[0] +
					">\nIssue with Wavyzon (audio node) found!",
				files: [
					{
						name: `logs-${Date.now()}.md`,
						attachment: Buffer.from(error_log, "utf8")
					}
				]
			});
		}

		if (
			y.exception?.message === "Something broke when playing the track."
		) {
			// Search with Soundcloud

			const res = await player.node.search(
				{
					query: `${y.track.info.title} - ${y.track.info.author}`,
					source: "scsearch"
				},
				client.user
			);

			if (res.tracks.length! > 0) {
				await player.queue.add(
					res.loadType === "playlist" ? res.tracks : res.tracks[0]
				);

				if (!player.connected) {
					await player.connect();
				}

				if (!player.playing) {
					await player.play();
				}
			}
		} else if (y.exception?.message === "This video requires login.") {
			// Search with Deezer

			const res = await player.node.search(
				{
					query: `${y.track.info.title} - ${y.track.info.author}`,
					source: "deezer"
				},
				client.user
			);

			if (res.tracks.length! > 0) {
				await player.queue.add(
					res.loadType === "playlist" ? res.tracks : res.tracks[0]
				);

				if (!player.connected) {
					await player.connect();
				}

				if (!player.playing) {
					await player.play();
				}
			}
		}
	});
};
