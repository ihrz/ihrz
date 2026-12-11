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

import { expect, test } from "bun:test";

import {
	LINK_PLAYLIST_MAX,
	handleSpotify,
	mapLimit,
	playlistFromNode
} from "../../src/core/functions/musicPlay.ts";

const requester = { id: "1" } as never;
const track = (i: number) => ({ encoded: `t${i}`, info: { duration: 1000 } });

test("a playlist the node loads whole is used as is, capped", async () => {
	const tracks = Array.from({ length: LINK_PLAYLIST_MAX + 5 }, (_, i) =>
		track(i)
	);
	const node = {
		search: async () => ({
			loadType: "playlist",
			tracks,
			playlistInfo: { name: "Mix" }
		})
	};
	const res = await playlistFromNode(
		node as never,
		"https://open.spotify.com/playlist/x",
		requester
	);
	expect(res?.tracks).toHaveLength(LINK_PLAYLIST_MAX);
	expect(LINK_PLAYLIST_MAX).toBe(10_000);
});

test("a node without the source, or a single track, falls back to matching track by track", async () => {
	const failing = {
		search: async () => {
			throw new Error("Lavalink Node has not 'spotify' enabled");
		}
	};
	expect(
		await playlistFromNode(
			failing as never,
			"https://open.spotify.com/playlist/x",
			requester
		)
	).toBeNull();
	const single = {
		search: async () => ({ loadType: "track", tracks: [track(1)] })
	};
	expect(
		await playlistFromNode(
			single as never,
			"https://open.spotify.com/track/x",
			requester
		)
	).toBeNull();
	const empty = { search: async () => ({ loadType: "empty", tracks: [] }) };
	expect(
		await playlistFromNode(
			empty as never,
			"https://open.spotify.com/playlist/x",
			requester
		)
	).toBeNull();
});

test("matching runs a few searches at a time, results in order", async () => {
	let running = 0;
	let peak = 0;
	const out = await mapLimit(
		Array.from({ length: 40 }, (_, i) => i),
		8,
		async (i) => {
			running++;
			peak = Math.max(peak, running);
			await new Promise((r) => setTimeout(r, 1));
			running--;
			return i * 2;
		}
	);
	expect(peak).toBeLessThanOrEqual(8);
	expect(out).toEqual(Array.from({ length: 40 }, (_, i) => i * 2));
});

test("a Spotify link whose page holds nothing (private or deleted playlist) is no result, not a crash", async () => {
	const realFetch = globalThis.fetch;
	globalThis.fetch = (async () =>
		new Response("<html><body>Page not found</body></html>")) as never;
	try {
		const node = {
			search: async () => {
				throw new Error("Lavalink Node has not 'spotify' enabled");
			}
		};
		expect(
			await handleSpotify(
				requester,
				node as never,
				"https://open.spotify.com/playlist/0000000000000000000000"
			)
		).toBeUndefined();
	} finally {
		globalThis.fetch = realFetch;
	}
});
