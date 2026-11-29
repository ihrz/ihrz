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

// Each user's playlists and liked tracks (musicLibrary.ts), on the memory driver.
import { afterAll, beforeEach, describe, expect, test } from "bun:test";

import { Memory } from "../../src/core/database/driver/memory.ts";
import {
	initTables,
	musicLibraryTable,
	resetTables
} from "../../src/core/database/tables.ts";
import * as lib from "../../src/core/modules/musicLibrary.ts";

const U = "300000000000000000";
const OTHER = "300000000000000001";

const track = (n: number, over: Record<string, unknown> = {}) =>
	lib.toLibraryTrack({
		encoded: `enc-${n}`,
		info: {
			identifier: `id${n}`,
			title: `Song ${n}`,
			author: "Artist",
			uri: `https://deezer.com/track/${n}`,
			artworkUrl: n % 2 ? `https://img/${n}.jpg` : null,
			duration: 1000 * n,
			isStream: false,
			isSeekable: true,
			sourceName: "deezer",
			isrc: null,
			...over
		}
	} as never)!;

beforeEach(async () => {
	resetTables();
	await initTables({ db: new Memory() } as never, ["musicLibraryTable"]);
	lib.__libraryTest.keysCache.clear();
	lib.__libraryTest.keysGen.clear();
});
afterAll(() => resetTables());

describe("playlists", () => {
	test("create, list, add (no duplicates), move, remove, rename, delete", async () => {
		const p = await lib.createPlaylist(U, "  Road   trip  ", [track(1)]);
		expect(p.name).toBe("Road trip");
		expect(p.id).toMatch(/^[0-9a-f]{8}$/);
		expect(p.count).toBe(1);
		expect(p.cover).toBe("https://img/1.jpg");

		const added = await lib.addToPlaylist(U, p.id, [
			track(2),
			track(1),
			track(3),
			track(3)
		]);
		expect(added.result).toEqual({ added: 2, skipped: 0 });
		expect(added.playlist.count).toBe(3);
		expect(added.playlist.duration).toBe(6000);

		await lib.movePlaylistTrack(U, p.id, 2, 0);
		let { tracks } = await lib.playlistTracks(U, p.id);
		expect(tracks.map((t) => t.identifier)).toEqual(["id3", "id1", "id2"]);

		await lib.removeFromPlaylist(U, p.id, "deezer:id1");
		({ tracks } = await lib.playlistTracks(U, p.id));
		expect(tracks.map((t) => t.identifier)).toEqual(["id3", "id2"]);

		expect((await lib.renamePlaylist(U, p.id, "Night")).name).toBe("Night");
		expect((await lib.listPlaylists(U)).map((x) => x.name)).toEqual([
			"Night"
		]);
		// Someone else's library is another one.
		expect(await lib.listPlaylists(OTHER)).toEqual([]);
		await expect(lib.playlistTracks(OTHER, p.id)).rejects.toThrow(
			"playlist not found"
		);

		await lib.deletePlaylist(U, p.id);
		expect(await lib.listPlaylists(U)).toEqual([]);
	});

	test("names: required, unique without case", async () => {
		await expect(lib.createPlaylist(U, "   ")).rejects.toThrow(
			"needs a name"
		);
		await lib.createPlaylist(U, "Chill");
		await expect(lib.createPlaylist(U, "chill")).rejects.toThrow(
			"already has this name"
		);
	});

	test("at most 20 playlists, 10000 tracks each", async () => {
		for (let i = 0; i < lib.MAX_PLAYLISTS; i++)
			await lib.createPlaylist(U, `P${i}`);
		await expect(lib.createPlaylist(U, "one more")).rejects.toThrow(
			"at most 20 playlists"
		);

		const [first] = await lib.listPlaylists(U);
		const many = Array.from({ length: 10_050 }, (_, i) => track(i + 1));
		const r = await lib.addToPlaylist(U, first!.id, many);
		expect(r.result).toEqual({ added: 10_000, skipped: 50 });
		expect(r.playlist.count).toBe(10_000);
		await expect(
			lib.addToPlaylist(U, first!.id, [track(20_000)])
		).rejects.toThrow("at most 10000 tracks");
		// Already there: nothing to refuse.
		expect(
			(await lib.addToPlaylist(U, first!.id, [track(1)])).result.added
		).toBe(0);
		// 40 full pages, nothing past them.
		const index = (await musicLibraryTable.get(`PT_${U}_${first!.id}`)) as {
			pages: string[][];
		};
		expect(index.pages).toHaveLength(lib.MAX_PLAYLIST_PAGES);
		expect(index.pages.every((p) => p.length === lib.PLAYLIST_PAGE)).toBe(
			true
		);
		expect(
			await musicLibraryTable.get(`PP_${U}_${first!.id}_40`)
		).toBeFalsy();
	});
});

describe("playlist pages", () => {
	const ids = (list: { identifier: string }[]) =>
		list.map((t) => Number(t.identifier.slice(2)));
	const range = (from: number, to: number) =>
		Array.from({ length: to - from + 1 }, (_, i) => from + i);

	test("an old playlist (one array) is read as it is, then rewritten in pages", async () => {
		const p = await lib.createPlaylist(U, "Old");
		const old = range(1, 300).map((n) => track(n));
		// The form kept before the pages: PT_ is the tracks themselves.
		await musicLibraryTable.set(`PT_${U}_${p.id}`, old);

		expect(ids((await lib.playlistTracks(U, p.id)).tracks)).toEqual(
			range(1, 300)
		);
		const slice = await lib.playlistSlice(U, p.id, 245, 10);
		expect(slice.total).toBe(300);
		expect(ids(slice.tracks)).toEqual(range(246, 255));
		expect(
			(await lib.findPlaylistTrack(U, p.id, "deezer:id280"))?.title
		).toBe("Song 280");
		// Reads leave it alone.
		expect(
			Array.isArray(await musicLibraryTable.get(`PT_${U}_${p.id}`))
		).toBe(true);

		// The next write: pages, nothing lost.
		await lib.addToPlaylist(U, p.id, [track(301)]);
		const index = (await musicLibraryTable.get(`PT_${U}_${p.id}`)) as {
			pages: string[][];
		};
		expect(index.pages.map((x) => x.length)).toEqual([250, 51]);
		expect(
			((await musicLibraryTable.get(`PP_${U}_${p.id}_1`)) as unknown[])
				.length
		).toBe(51);
		expect(ids((await lib.playlistTracks(U, p.id)).tracks)).toEqual(
			range(1, 301)
		);
		const listed = (await lib.listPlaylists(U))[0]!;
		expect(listed.count).toBe(301);
	});

	test("adding across a page boundary, and a paginated read", async () => {
		const p = await lib.createPlaylist(
			U,
			"Big",
			range(1, 240).map((n) => track(n))
		);
		const r = await lib.addToPlaylist(
			U,
			p.id,
			range(241, 520).map((n) => track(n))
		);
		expect(r.result.added).toBe(280);
		expect(r.playlist.count).toBe(520);
		expect(r.playlist.duration).toBe(
			range(1, 520).reduce((n, x) => n + 1000 * x, 0)
		);
		const index = (await musicLibraryTable.get(`PT_${U}_${p.id}`)) as {
			pages: string[][];
		};
		expect(index.pages.map((x) => x.length)).toEqual([250, 250, 20]);

		const read = await lib.playlistSlice(U, p.id, 240, 20);
		expect(read.total).toBe(520);
		expect(ids(read.tracks)).toEqual(range(241, 260));
		expect(
			ids((await lib.playlistSlice(U, p.id, 510, 100)).tracks)
		).toEqual(range(511, 520));
		expect((await lib.playlistSlice(U, p.id, 600, 10)).tracks).toEqual([]);
		// Dedupe holds across every page.
		expect(
			(await lib.addToPlaylist(U, p.id, [track(3), track(260)])).result
		).toEqual({ added: 0, skipped: 0 });
	});

	test("remove and move across pages", async () => {
		const p = await lib.createPlaylist(
			U,
			"Moves",
			range(1, 600).map((n) => track(n))
		);
		await lib.removeFromPlaylist(U, p.id, "deezer:id300");
		let all = ids((await lib.playlistTracks(U, p.id)).tracks);
		expect(all).toHaveLength(599);
		expect(all.includes(300)).toBe(false);

		// From page 0 to page 2, and back.
		await lib.movePlaylistTrack(U, p.id, 0, 550);
		all = ids((await lib.playlistTracks(U, p.id)).tracks);
		expect(all[550]).toBe(1);
		expect(all[0]).toBe(2);
		expect(all).toHaveLength(599);
		await lib.movePlaylistTrack(U, p.id, 550, 0);
		all = ids((await lib.playlistTracks(U, p.id)).tracks);
		expect(all.slice(0, 3)).toEqual([1, 2, 3]);
		// Over a page's edge (249 is the last of page 0).
		const moved = await lib.movePlaylistTrack(U, p.id, 250, 249);
		all = ids((await lib.playlistTracks(U, p.id)).tracks);
		expect(all.slice(248, 252)).toEqual([249, 251, 250, 252]);
		expect(moved.playlist.count).toBe(599);
		// Page sizes kept by a move.
		const index = (await musicLibraryTable.get(`PT_${U}_${p.id}`)) as {
			pages: string[][];
		};
		expect(index.pages.map((x) => x.length)).toEqual([250, 249, 100]);
		await expect(lib.movePlaylistTrack(U, p.id, 599, 0)).rejects.toThrow(
			"track not found"
		);

		// The whole last page removed: the page goes.
		for (const n of range(501, 600))
			await lib.removeFromPlaylist(U, p.id, `deezer:id${n}`);
		const after = (await musicLibraryTable.get(`PT_${U}_${p.id}`)) as {
			pages: string[][];
		};
		expect(after.pages.map((x) => x.length)).toEqual([250, 249]);
		expect(await musicLibraryTable.get(`PP_${U}_${p.id}_2`)).toBeFalsy();
	});

	test("half empty pages are packed again before going past 40", async () => {
		const p = await lib.createPlaylist(
			U,
			"Full",
			range(1, 10_000).map((n) => track(n))
		);
		// Page 0 emptied (stays, in the middle), then 250 more: no 41st page.
		for (const n of range(1, 250))
			await lib.removeFromPlaylist(U, p.id, `deezer:id${n}`);
		const r = await lib.addToPlaylist(
			U,
			p.id,
			range(10_001, 10_250).map((n) => track(n))
		);
		expect(r.playlist.count).toBe(10_000);
		const index = (await musicLibraryTable.get(`PT_${U}_${p.id}`)) as {
			pages: string[][];
		};
		expect(index.pages).toHaveLength(40);
		const all = ids((await lib.playlistTracks(U, p.id)).tracks);
		expect(all[0]).toBe(251);
		expect(all.at(-1)).toBe(10_250);
	});

	test("delete removes every page", async () => {
		const p = await lib.createPlaylist(
			U,
			"Gone",
			range(1, 700).map((n) => track(n))
		);
		expect(await musicLibraryTable.get(`PP_${U}_${p.id}_2`)).toBeTruthy();
		await lib.deletePlaylist(U, p.id);
		for (const key of [
			`PT_${U}_${p.id}`,
			`PP_${U}_${p.id}_0`,
			`PP_${U}_${p.id}_1`,
			`PP_${U}_${p.id}_2`
		])
			expect(await musicLibraryTable.get(key)).toBeFalsy();
	});

	test("covers come from the first pages and follow removals", async () => {
		const p = await lib.createPlaylist(U, "Art", [
			track(2),
			track(1),
			track(3)
		]);
		expect(p.covers).toEqual(["https://img/1.jpg", "https://img/3.jpg"]);
		const r = await lib.removeFromPlaylist(U, p.id, "deezer:id1");
		expect(r.playlist.covers).toEqual(["https://img/3.jpg"]);
		expect(r.playlist.cover).toBe("https://img/3.jpg");
		expect(r.playlist.duration).toBe(5000);
	});
});

describe("cover mosaic", () => {
	test("up to 4 different artworks, in order", () => {
		const tracks = [1, 3, 3, 2, 5, 7, 9].map((n) => track(n));
		// Even n: no artwork; 3 twice: once.
		expect(lib.coversOf(tracks)).toEqual([
			"https://img/1.jpg",
			"https://img/3.jpg",
			"https://img/5.jpg",
			"https://img/7.jpg"
		]);
		expect(lib.coversOf([track(2)])).toEqual([]);
	});

	test("kept with the playlist, and filled for one saved before it existed", async () => {
		const p = await lib.createPlaylist(U, "Mix", [track(1), track(3)]);
		expect(p.covers).toEqual(["https://img/1.jpg", "https://img/3.jpg"]);
		const added = await lib.addToPlaylist(U, p.id, [
			track(5),
			track(7),
			track(9)
		]);
		expect(added.playlist.covers).toHaveLength(4);

		// An older document: no `covers`.
		const { musicLibraryTable } =
			await import("../../src/core/database/tables.ts");
		const doc = (await musicLibraryTable.get(`PL_${U}`)) as {
			playlists: { covers?: unknown }[];
		};
		delete doc.playlists[0].covers;
		await musicLibraryTable.set(`PL_${U}`, doc);
		const listed = await lib.listPlaylistsWithCovers(U);
		expect(listed[0]!.covers).toHaveLength(4);
		// Saved: the next plain read has it too.
		expect((await lib.listPlaylists(U))[0]!.covers).toHaveLength(4);
	});
});

describe("liked tracks", () => {
	test("like, unlike, pages, latest first", async () => {
		expect(await lib.setFavorite(U, track(1), true)).toBe(true);
		expect(await lib.setFavorite(U, track(1), true)).toBe(true); // once
		for (let i = 2; i <= 300; i++) await lib.setFavorite(U, track(i), true);
		expect(await lib.favoritesCount(U)).toBe(300);
		expect((await lib.favoriteKeys(U)).has("deezer:id150")).toBe(true);

		// 300 tracks: two pages of 250 and 50, read across them.
		const page = await lib.favoritesPage(U, 45, 10);
		expect(page.count).toBe(300);
		expect(page.tracks.map((t) => t.identifier)).toEqual(
			[255, 254, 253, 252, 251, 250, 249, 248, 247, 246].map(
				(n) => `id${n}`
			)
		);

		expect(await lib.setFavorite(U, track(10), false)).toBe(false);
		await lib.removeFavorite(U, "deezer:id300");
		expect(await lib.favoritesCount(U)).toBe(298);
		expect(await lib.findFavorite(U, "deezer:id10")).toBeNull();
		expect((await lib.findFavorite(U, "deezer:id11"))?.title).toBe(
			"Song 11"
		);
		expect((await lib.favoritesPage(U, 0, 1)).tracks[0]?.identifier).toBe(
			"id299"
		);
		await expect(lib.removeFavorite(U, "deezer:nope")).rejects.toThrow(
			"track not found"
		);
	});

	test("at most 5000", async () => {
		// Fill the index directly, the way 5000 likes leave it.
		const pages: string[][] = [];
		for (let i = 0; i < lib.MAX_FAVORITES; i++) {
			if (i % lib.FAVORITES_PAGE === 0) pages.push([]);
			pages.at(-1)!.push(`x:${i}`);
		}
		const { musicLibraryTable } =
			await import("../../src/core/database/tables.ts");
		await musicLibraryTable.set(`FI_${U}`, { pages });
		await expect(lib.setFavorite(U, track(1), true)).rejects.toThrow(
			"at most 5000"
		);
	});

	test("a read in flight during a like never caches the old hearts", async () => {
		// The player asks music.state every few seconds: a read of the liked
		// keys can start before a like is written and end after it.
		const { musicLibraryTable } =
			await import("../../src/core/database/tables.ts");
		const get = musicLibraryTable.get.bind(musicLibraryTable);
		// The table's reads, swapped for slow ones.
		const table = musicLibraryTable as unknown as {
			get: (key: string) => Promise<unknown>;
		};
		let release!: () => void;
		const gate = new Promise<void>((r) => (release = r));
		let held = false;
		table.get = async (key: string) => {
			const value = await get(key);
			if (key === `FI_${U}` && !held) {
				held = true;
				await gate; // read done (old index), answer late
			}
			return value;
		};
		try {
			const stale = lib.favoriteKeys(U);
			await new Promise((r) => setTimeout(r, 5));
			await lib.setFavorite(U, track(1), true);
			release();
			await stale;
			expect((await lib.favoriteKeys(U)).has(track(1).key)).toBe(true);

			// Same the other way: unliked while a read is in flight.
			held = false;
			let release2!: () => void;
			const gate2 = new Promise<void>((r) => (release2 = r));
			table.get = async (key: string) => {
				const value = await get(key);
				if (key === `FI_${U}` && !held) {
					held = true;
					await gate2;
				}
				return value;
			};
			lib.__libraryTest.keysCache.clear();
			const stale2 = lib.favoriteKeys(U);
			await new Promise((r) => setTimeout(r, 5));
			await lib.setFavorite(U, track(1), false);
			release2();
			await stale2;
			expect((await lib.favoriteKeys(U)).has(track(1).key)).toBe(false);
		} finally {
			table.get = get;
		}
	});

	test("concurrent likes of one user all land", async () => {
		await Promise.all(
			Array.from({ length: 30 }, (_, i) =>
				lib.setFavorite(U, track(i + 1), true)
			)
		);
		expect(await lib.favoritesCount(U)).toBe(30);
	});
});

describe("public links", () => {
	test("share, read through the link, unshare, and gone with the playlist", async () => {
		const p = await lib.createPlaylist(U, "Road trip", [
			track(1),
			track(2)
		]);
		const shared = await lib.setShared(U, p.id, true);
		expect(shared.shareId).toMatch(lib.SHARE_ID);
		// Sharing twice keeps the same link.
		expect((await lib.setShared(U, p.id, true)).shareId).toBe(
			shared.shareId
		);

		const seen = await lib.sharedPlaylist(shared.shareId!);
		expect(seen?.userId).toBe(U);
		expect(seen?.playlist.name).toBe("Road trip");
		expect(seen?.tracks.map((t) => t.identifier)).toEqual(["id1", "id2"]);
		// A rename or new tracks keep the link.
		await lib.renamePlaylist(U, p.id, "Night drive");
		await lib.addToPlaylist(U, p.id, [track(3)]);
		expect(
			(await lib.sharedPlaylist(shared.shareId!))?.tracks
		).toHaveLength(3);

		expect((await lib.setShared(U, p.id, false)).shareId).toBeNull();
		expect(await lib.sharedPlaylist(shared.shareId!)).toBeNull();

		const again = await lib.setShared(U, p.id, true);
		expect(again.shareId).not.toBe(shared.shareId);
		await lib.deletePlaylist(U, p.id);
		expect(await lib.sharedPlaylist(again.shareId!)).toBeNull();
	});

	test("ids: 12 letters and digits with a letter; junk is never read", async () => {
		for (let i = 0; i < 50; i++)
			expect(lib.newShareId()).toMatch(lib.SHARE_ID);
		expect(lib.SHARE_ID.test("123456789012")).toBe(false);
		expect(await lib.sharedPlaylist("../PL_x")).toBeNull();
		expect(await lib.sharedPlaylist("AAAAAAAAAAAA")).toBeNull();
	});

	test("only music.ihorizon.org links are shared playlists", () => {
		const own = "https://music.ihorizon.org/playlist/aB3dE5gH7jK9";
		expect(lib.shareIdFromUrl(own)).toBe("aB3dE5gH7jK9");
		expect(lib.shareIdFromUrl(own + "/")).toBe("aB3dE5gH7jK9");
		expect(
			lib.shareIdFromUrl(
				"https://MUSIC.ihorizon.org/playlist/aB3dE5gH7jK9"
			)
		).toBe("aB3dE5gH7jK9");
		// Same path on another host (a music site or anything else): no.
		for (const url of [
			"https://www.deezer.com/playlist/aB3dE5gH7jK9",
			"https://evil.example/playlist/aB3dE5gH7jK9",
			"https://music.ihorizon.org.evil.example/playlist/aB3dE5gH7jK9",
			"https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M"
		])
			expect(lib.shareIdFromUrl(url)).toBeNull();
		// Our host, but not a playlist id.
		expect(
			lib.shareIdFromUrl(
				"https://music.ihorizon.org/playlist/123456789012"
			)
		).toBeNull();
		expect(
			lib.shareIdFromUrl(
				"https://music.ihorizon.org/x/playlist/aB3dE5gH7jK9"
			)
		).toBeNull();
		expect(lib.shareIdFromUrl("not a link")).toBeNull();
	});

	test("imported names never collide", async () => {
		await lib.createPlaylist(U, "Chill");
		expect(await lib.freeName(U, "chill")).toBe("chill (2)");
		await lib.createPlaylist(U, "Chill (2)");
		expect(await lib.freeName(U, "Chill")).toBe("Chill (3)");
		expect(await lib.freeName(U, "New one")).toBe("New one");
	});
});

describe("tracks", () => {
	test("kept with what plays them again; streams and unkeyed tracks", () => {
		const t = track(3);
		expect(t.key).toBe("deezer:id3");
		expect(lib.toLavalinkTrack(t)).toMatchObject({
			encoded: "enc-3",
			info: { identifier: "id3", length: 3000, sourceName: "deezer" }
		});
		expect(track(4, { isStream: true }).duration).toBe(0);
		expect(
			lib.toLibraryTrack({ info: { identifier: "a" } } as never)
		).toBeNull();
	});
});
