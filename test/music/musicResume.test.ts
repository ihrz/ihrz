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

// Resuming the music after a BOT restart (musicResume.ts): a live player is
// turned into a checkpoint that survives serialization and can rebuild the
// encoded tracks, the position, the voice session and the settings; a player
// that is not playing gives nothing. No live audio node is needed.
import { beforeEach, afterEach, describe, expect, mock, test } from "bun:test";
import type { Client } from "discord.js";
import type { Player } from "lavalink-client";

// applyGuildApo is only used on restore; mock it so importing the module
// never reaches a real audio node (like test/music/audioNode.test.ts).
mock.module("../../src/core/modules/musicApo.js", () => ({
	applyGuildApo: async () => null
}));

const { snapshotPlayer } =
	await import("../../src/core/modules/musicResume.ts");
const { toLavalinkTrack } =
	await import("../../src/core/modules/musicLibrary.ts");

const client = {} as unknown as Client;

function makeTrack(
	encoded: string,
	identifier: string,
	over: Record<string, unknown> = {}
) {
	return {
		encoded,
		userData: { requester: { id: "1" } },
		info: {
			identifier,
			title: `title ${identifier}`,
			author: `author ${identifier}`,
			uri: `https://deezer.com/track/${identifier}`,
			artworkUrl: `https://art/${identifier}.png`,
			duration: 215_000,
			isStream: false,
			isSeekable: true,
			sourceName: "deezer",
			isrc: null,
			...over
		}
	};
}

function makePlayer(over: Record<string, unknown> = {}): Player {
	return {
		guildId: "100000000000000000",
		voiceChannelId: "700000000000000000",
		textChannelId: "800000000000000000",
		playing: true,
		paused: false,
		lastPosition: 61_234,
		lavalinkVolume: 80,
		repeatMode: "queue",
		voice: {
			token: "voice-token",
			endpoint: "eu-west.discord.media",
			sessionId: "voice-session",
			channelId: "700000000000000000"
		},
		queue: {
			current: makeTrack("enc-a", "a"),
			tracks: [makeTrack("enc-b", "b"), makeTrack("enc-c", "c")]
		},
		...over
	} as unknown as Player;
}

// snapshotPlayer imports a chain that can read the global client; keep one.
const g = globalThis as { client?: unknown };
let saved: unknown;
beforeEach(() => {
	saved = g.client;
	g.client = { db: { get: async () => null } };
});
afterEach(() => {
	g.client = saved;
});

describe("snapshotPlayer", () => {
	test("a playing session keeps its track, queue, voice and settings", () => {
		const snapshot = snapshotPlayer(client, makePlayer());
		expect(snapshot).not.toBeNull();
		if (!snapshot) return;

		expect(snapshot.voiceChannelId).toBe("700000000000000000");
		expect(snapshot.textChannelId).toBe("800000000000000000");
		expect(snapshot.voice).toEqual({
			sessionId: "voice-session",
			token: "voice-token",
			endpoint: "eu-west.discord.media",
			channelId: "700000000000000000"
		});
		expect(snapshot.current?.track.encoded).toBe("enc-a");
		expect(snapshot.current?.positionMs).toBe(61_234);
		expect(snapshot.queue.map((t) => t.encoded)).toEqual([
			"enc-b",
			"enc-c"
		]);
		expect(snapshot.volume).toBe(80);
		expect(snapshot.paused).toBe(false);
		expect(snapshot.repeatMode).toBe("queue");
		expect(typeof snapshot.at).toBe("number");
	});

	test("the checkpoint survives serialization and rebuilds the track", () => {
		const snapshot = snapshotPlayer(client, makePlayer());
		const roundTrip = JSON.parse(JSON.stringify(snapshot));
		expect(roundTrip).toEqual(snapshot);

		// What the bot hands to ManagerUtils.buildTrack on restore.
		const rebuilt = toLavalinkTrack(roundTrip.current.track);
		expect(rebuilt.encoded).toBe("enc-a");
		expect(rebuilt.info.identifier).toBe("a");
		expect(rebuilt.info.sourceName).toBe("deezer");
	});

	test("an unkeepable queue track is left out", () => {
		const player = makePlayer({
			queue: {
				current: makeTrack("enc-a", "a"),
				// No encoded: cannot be rebuilt, so it is dropped.
				tracks: [{ info: { identifier: "x" } }, makeTrack("enc-b", "b")]
			}
		});
		const snapshot = snapshotPlayer(client, player);
		expect(snapshot?.queue.map((t) => t.encoded)).toEqual(["enc-b"]);
	});

	test("a stream keeps a zero duration", () => {
		const player = makePlayer({
			queue: {
				current: makeTrack("enc-live", "live", { isStream: true }),
				tracks: []
			}
		});
		const snapshot = snapshotPlayer(client, player);
		expect(snapshot?.current?.track.isStream).toBe(true);
		expect(snapshot?.current?.track.duration).toBe(0);
	});

	test("a player that is not playing yields null", () => {
		expect(
			snapshotPlayer(
				client,
				makePlayer({
					playing: false,
					paused: false,
					queue: { current: null, tracks: [] }
				})
			)
		).toBeNull();
	});

	test("a paused player with no track yields null", () => {
		expect(
			snapshotPlayer(
				client,
				makePlayer({
					playing: false,
					paused: true,
					queue: { current: null, tracks: [] }
				})
			)
		).toBeNull();
	});

	test("a player without a voice channel yields null", () => {
		expect(
			snapshotPlayer(client, makePlayer({ voiceChannelId: null }))
		).toBeNull();
	});
});
