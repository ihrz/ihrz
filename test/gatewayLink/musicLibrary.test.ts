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

// The dashboard's music.playlist read (gatewayLinkActions/musicLibrary.ts):
// one page of a playlist's tracks, on the memory driver.
import { afterAll, beforeEach, describe, expect, test } from "bun:test";

const { Memory } = await import("../../src/core/database/driver/memory.ts");
const { initTables, resetTables } =
	await import("../../src/core/database/tables.ts");
const lib = await import("../../src/core/modules/musicLibrary.ts");
const { musicLibraryActions, PLAYLIST_READ_PAGE } =
	await import("../../src/core/modules/gatewayLinkActions/musicLibrary.ts");
const { Params } =
	await import("../../src/core/modules/gatewayLinkActions/types.ts");

const U = "300000000000000000";

const track = (n: number) =>
	lib.toLibraryTrack({
		encoded: `enc-${n}`,
		info: {
			identifier: `id${n}`,
			title: `Song ${n}`,
			author: "Artist",
			uri: null,
			artworkUrl: null,
			duration: 1000,
			isStream: false,
			isSeekable: true,
			sourceName: "deezer",
			isrc: null
		}
	} as never)!;

type Answer = {
	playlist: { id: string; count: number };
	tracks: { key: string }[];
	offset: number;
	page: number;
	pages: number;
	pageSize: number;
	total: number;
};

const read = async (params: Record<string, unknown>) =>
	(await musicLibraryActions["music.playlist"]!.run({
		actor: { id: U },
		params: new Params(params)
	} as never)) as Answer;

beforeEach(async () => {
	resetTables();
	await initTables({ db: new Memory() } as never, ["musicLibraryTable"]);
	lib.__libraryTest.keysCache.clear();
	lib.__libraryTest.keysGen.clear();
});
afterAll(() => resetTables());

describe("music.playlist", () => {
	test("one page at a time, with the totals", async () => {
		const p = await lib.createPlaylist(
			U,
			"Big",
			Array.from({ length: 1234 }, (_, i) => track(i + 1))
		);
		const first = await read({ playlist: p.id });
		expect(first.tracks).toHaveLength(PLAYLIST_READ_PAGE);
		expect(first.tracks[0]!.key).toBe("deezer:id1");
		expect(first).toMatchObject({
			page: 0,
			pages: 13,
			total: 1234,
			offset: 0,
			pageSize: PLAYLIST_READ_PAGE
		});
		expect(first.playlist.count).toBe(1234);

		// GET actions get strings.
		const third = await read({ playlist: p.id, page: "2" });
		expect(third.tracks[0]!.key).toBe("deezer:id201");
		const last = await read({ playlist: p.id, page: "12" });
		expect(last.tracks).toHaveLength(34);
		// Past the end: the last page.
		const past = await read({ playlist: p.id, page: "50" });
		expect(past.page).toBe(12);
		expect(past.tracks[0]!.key).toBe("deezer:id1201");

		// By offset (load more after a removal).
		const more = await read({ playlist: p.id, offset: "99", limit: "3" });
		expect(more.tracks.map((t) => t.key)).toEqual([
			"deezer:id100",
			"deezer:id101",
			"deezer:id102"
		]);
	});

	test("an empty playlist, a missing one", async () => {
		const p = await lib.createPlaylist(U, "Empty");
		expect(await read({ playlist: p.id })).toMatchObject({
			tracks: [],
			total: 0,
			pages: 1,
			page: 0
		});
		await expect(read({ playlist: "0badc0de" })).rejects.toThrow(
			"playlist not found"
		);
	});
});

// music.like on the track the dashboard shows as playing (`current`): the track may have
// changed since the heart was drawn.
describe("music.like on the playing track", () => {
	const playing = (n: number) => ({
		encoded: `enc-${n}`,
		info: {
			identifier: `id${n}`,
			title: `Song ${n}`,
			author: "Artist",
			uri: null,
			artworkUrl: null,
			duration: 1000,
			isStream: false,
			isSeekable: true,
			sourceName: "deezer",
			isrc: null
		}
	});
	const like = (current: number | null, params: Record<string, unknown>) =>
		musicLibraryActions["music.like"]!.run({
			actor: { id: U },
			guild: { id: "100000000000000000" },
			client: {
				player: {
					getPlayer: () =>
						current === null
							? undefined
							: {
									queue: {
										current: playing(current),
										tracks: []
									}
								}
				}
			},
			params: new Params(params)
		} as never) as Promise<{ key: string; liked: boolean }>;

	test("likes the track shown, refuses once another one plays", async () => {
		expect(await like(1, { current: "deezer:id1", liked: true })).toEqual({
			key: "deezer:id1",
			liked: true
		});
		expect((await lib.favoriteKeys(U)).has("deezer:id1")).toBe(true);

		await expect(
			like(2, { current: "deezer:id1", liked: true })
		).rejects.toThrow("the track has changed");
		expect((await lib.favoriteKeys(U)).has("deezer:id2")).toBe(false);
	});

	test("unliking the track shown removes that key, whatever plays now", async () => {
		await lib.setFavorite(U, track(1), true);
		expect(await like(2, { current: "deezer:id1", liked: false })).toEqual({
			key: "deezer:id1",
			liked: false
		});
		expect((await lib.favoriteKeys(U)).has("deezer:id1")).toBe(false);
	});

	test("without `current`, the track playing as before", async () => {
		expect(await like(3, { liked: true })).toEqual({
			key: "deezer:id3",
			liked: true
		});
		await expect(like(null, { liked: true })).rejects.toThrow(
			"nothing is playing"
		);
	});
});
