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

import { afterAll, beforeAll, describe, expect, spyOn, test } from "bun:test";

import ava, {
	avaRef,
	fromShare,
	isAvaURL,
	playlist
} from "../../src/core/extractors/ava/index.ts";
import { handleAvaMusic } from "../../src/core/functions/musicPlay.ts";

// heyava.fr as the bot reads it, without an account: shares and one public
// playlist (shapes taken from the site, 2026-12: a real playlist answer has
// album, duration "2:54", image, key and seconds as a float on each track).
const SHARES: Record<string, unknown> = {
	DeezTrk1: {
		kind: "track",
		provider: "deezer",
		id: "3135556",
		title: "Harder, Better, Faster, Stronger",
		artists: "Daft Punk",
		seconds: 224,
		at: 0
	},
	YouTube1: {
		kind: "track",
		provider: "youTube",
		id: "5NV6Rdv1a3I",
		title: "Get Lucky",
		artists: "Daft Punk",
		seconds: 248,
		at: 0
	},
	DeezAlb1: {
		kind: "album",
		provider: "deezer",
		id: "302127",
		title: "Discovery",
		artists: "Daft Punk",
		seconds: 0,
		at: 0
	},
	Playlst1: {
		kind: "playlist",
		provider: "ava",
		id: "a1b2c3d4e5f60718/road-trip",
		title: "Road trip",
		artists: "Someone",
		seconds: 0,
		at: 0
	}
};
const PLAYLIST = {
	playlist: {
		id: "road-trip",
		name: "Road trip",
		owner: "Someone",
		tracks: [
			{
				title: "One More Time",
				artist: "Daft Punk",
				album: "Discovery",
				duration: "5:20",
				key: "deezer:3135553",
				seconds: 320.0,
				playable: {
					provider: "deezer",
					id: "3135553",
					artists: ["Daft Punk"]
				}
			},
			{
				title: "Midnight City",
				artist: "",
				seconds: 243,
				playable: {
					provider: "appleMusic",
					id: "1440858063",
					artists: ["M83"]
				}
			},
			{
				title: "",
				artist: "Nobody",
				seconds: 1,
				playable: { provider: "deezer", id: "1" }
			}
		]
	}
};

// Real shares on heyava.fr, made for these tests (2026-12): their whole
// result is pinned, like the other extractors' snapshots.
const LIVE = {
	"deezer track": "https://heyava.fr/s/ZdNWi9NZ",
	"deezer album": "https://heyava.fr/s/c9U6tDB3",
	"deezer artist": "https://heyava.fr/s/dVkMbvC7",
	"youtube track": "https://heyava.fr/s/EWQEUQCt"
};

// Only the made-up codes and playlists below are answered here; anything
// else (the LIVE shares) goes to the real heyava.fr.
const MOCKED_PLAYLISTS: Record<string, unknown> = {
	"a1b2c3d4e5f60718/road-trip": PLAYLIST,
	"a1b2c3d4e5f60718/secret": null
};
const realFetch = globalThis.fetch;
let fetchSpy: ReturnType<typeof spyOn>;
beforeAll(() => {
	fetchSpy = spyOn(globalThis, "fetch").mockImplementation((async (
		input: string | URL | Request,
		init?: RequestInit
	) => {
		const url = String(input instanceof Request ? input.url : input);
		const share = /\/api\/share\/([A-Za-z0-9]+)$/.exec(url)?.[1];
		if (share && (share in SHARES || share === "Gone0000")) {
			return SHARES[share]
				? Response.json(SHARES[share])
				: Response.json(
						{ error: "ce partage n'existe plus" },
						{ status: 404 }
					);
		}
		const list = /\/api\/account\/profile\/(.+)$/
			.exec(url)?.[1]
			?.replace("/playlist/", "/");
		if (list && list in MOCKED_PLAYLISTS) {
			return MOCKED_PLAYLISTS[list]
				? Response.json(MOCKED_PLAYLISTS[list])
				: Response.json(
						{ error: "Cette playlist n'existe pas ou est privée" },
						{ status: 404 }
					);
		}
		return realFetch(input, init);
	}) as typeof fetch);
});
afterAll(() => fetchSpy.mockRestore());

describe("Ava links", () => {
	test("shares, the player's share and playlist pages are read; anything else is not Ava", () => {
		expect(avaRef("https://heyava.fr/s/ZdNWi9NZ")).toEqual({
			share: "ZdNWi9NZ"
		});
		expect(avaRef("https://www.heyava.fr/s/ZdNWi9NZ/")).toEqual({
			share: "ZdNWi9NZ"
		});
		expect(avaRef("https://heyava.fr/lecteur/?s=ZdNWi9NZ")).toEqual({
			share: "ZdNWi9NZ"
		});
		expect(
			avaRef(
				"https://heyava.fr/lecteur/playlist?user=a1b2c3d4e5f60718&id=road-trip"
			)
		).toEqual({
			user: "a1b2c3d4e5f60718",
			playlist: "road-trip"
		});
		for (const link of [
			"https://heyava.fr/",
			"https://heyava.fr/s/short",
			"https://heyava.fr/s/ZdNWi9NZ/extra",
			"https://heyava.fr/lecteur/playlist?user=a/b&id=x",
			"https://evil.example/s/ZdNWi9NZ",
			"https://www.deezer.com/track/3135556",
			"not a link"
		]) {
			expect(avaRef(link)).toBeNull();
		}
	});
});

describe("what a share points at", () => {
	const at = "https://heyava.fr/s/AbCd1234";
	test("a track: its provider's page, Deezer's exactly", async () => {
		expect(await fromShare(SHARES.DeezTrk1 as never, at)).toEqual({
			type: "song",
			title: "Harder, Better, Faster, Stronger",
			artist: { name: "Daft Punk", url: "" },
			duration: 224,
			url: "https://www.deezer.com/track/3135556"
		});
		expect(
			((await fromShare(SHARES.YouTube1 as never, at)) as { url: string })
				.url
		).toBe("https://music.youtube.com/watch?v=5NV6Rdv1a3I");
		// A provider with no page of ours keeps the share's own link.
		expect(
			(
				(await fromShare(
					{
						kind: "track",
						provider: "soundCloud",
						id: "123",
						title: "X",
						artists: "Y"
					},
					at
				)) as { url: string }
			).url
		).toBe(at);
	});

	test("an album or an artist: its provider's link; what the bot cannot play: nothing", async () => {
		expect(await fromShare(SHARES.DeezAlb1 as never, at)).toEqual({
			type: "link",
			url: "https://www.deezer.com/album/302127",
			title: "Discovery"
		});
		expect(
			await fromShare(
				{
					kind: "album",
					provider: "apple",
					id: "1440863766",
					title: "A"
				},
				at
			)
		).toEqual({
			type: "link",
			url: "https://music.apple.com/us/album/album/1440863766",
			title: "A"
		});
		expect(
			await fromShare(
				{
					kind: "artist",
					provider: "deezer",
					id: "27",
					title: "Daft Punk"
				},
				at
			)
		).toEqual({
			type: "link",
			url: "https://www.deezer.com/artist/27",
			title: "Daft Punk"
		});
		expect(
			await fromShare(
				{ kind: "album", provider: "soundCloud", id: "1", title: "A" },
				at
			)
		).toBeNull();
		expect(
			await fromShare(
				{ kind: "artist", provider: "apple", id: "1", title: "A" },
				at
			)
		).toBeNull();
		expect(
			await fromShare(
				{
					kind: "episode",
					provider: "podcast",
					id: "1-0123456789abcdef",
					title: "E"
				},
				at
			)
		).toBeNull();
		// An id that is not one never reaches a URL.
		expect(
			await fromShare(
				{
					kind: "album",
					provider: "deezer",
					id: "1/../../x",
					title: "A"
				},
				at
			)
		).toBeNull();
	});

	test("a public Ava playlist: its tracks, untitled ones left out; a private one throws", async () => {
		const list = await playlist("a1b2c3d4e5f60718", "road-trip");
		expect(list.title).toBe("Road trip");
		expect(list.creator).toEqual({ name: "Someone", url: "" });
		expect(list.tracks.map((t) => [t.title, t.artist.name, t.url])).toEqual(
			[
				[
					"One More Time",
					"Daft Punk",
					"https://www.deezer.com/track/3135553"
				],
				[
					"Midnight City",
					"M83",
					"https://music.apple.com/us/song/song/1440858063"
				]
			]
		);
		await expect(playlist("a1b2c3d4e5f60718", "secret")).rejects.toThrow(
			"404"
		);
	});
});

describe("/music play with an Ava link", () => {
	const requester = { id: "1" } as never;
	const node = () => {
		const searches: { query: string; source?: string }[] = [];
		return {
			searches,
			search: async (q: { query: string; source?: string }) => {
				searches.push(q);
				return {
					loadType: "search",
					tracks: [
						{
							encoded: q.query,
							info: { duration: 1000, title: q.query }
						}
					]
				};
			}
		};
	};
	const play = (n: ReturnType<typeof node>, link: string) =>
		handleAvaMusic({} as never, requester, n as never, link);

	test("a Deezer track is played exactly; another provider's is found on Deezer by title", async () => {
		const n = node();
		await play(n, "https://heyava.fr/s/DeezTrk1");
		await play(n, "https://heyava.fr/s/YouTube1");
		expect(n.searches).toEqual([
			{ query: "https://www.deezer.com/track/3135556", source: "deezer" },
			{ query: "Get Lucky Daft Punk", source: "deezer" }
		]);
	});

	test("a Deezer album goes to the node as is", async () => {
		const n = node();
		await play(n, "https://heyava.fr/s/DeezAlb1");
		expect(n.searches).toEqual([
			{ query: "https://www.deezer.com/album/302127", source: "deezer" }
		]);
	});

	test("an Ava playlist is matched track by track, under its name", async () => {
		const n = node();
		const res = (await play(
			n,
			"https://heyava.fr/s/Playlst1"
		)) as unknown as {
			loadType: string;
			tracks: unknown[];
			playlistInfo: { name: string };
		};
		expect(res.loadType).toBe("playlist");
		expect(res.tracks).toHaveLength(2);
		expect(res.playlistInfo.name).toBe("Road trip");
		expect(n.searches).toContainEqual({
			query: "https://www.deezer.com/track/3135553",
			source: "deezer"
		});
		expect(n.searches).toContainEqual({
			query: "Midnight City M83",
			source: "deezer"
		});
	});

	test("a playlist of one's own library (no owner in the link) plays nothing, and is never searched elsewhere", async () => {
		const link = "https://heyava.fr/lecteur/playlist?id=mx95w6iw";
		expect(isAvaURL(link)).toBe(true);
		expect(avaRef(link)).toBeNull();
		const n = node();
		expect(await play(n, link)).toBeUndefined();
		expect(n.searches).toHaveLength(0);
		expect(isAvaURL("https://www.deezer.com/track/1")).toBe(false);
	});

	test("a share that is gone plays nothing", async () => {
		const n = node();
		expect(await play(n, "https://heyava.fr/s/Gone0000")).toBeUndefined();
		expect(n.searches).toHaveLength(0);
	});
});

describe("live heyava.fr (no account)", () => {
	// A real public playlist, shared for this test: its owner may edit it,
	// so only the shape of the result is checked.
	test("ava: resolve a public playlist", async () => {
		const res = await ava("https://heyava.fr/s/AGjP4GBm");
		expect(res?.type).toBe("playlist");
		const list = res as Exclude<typeof res, null> & {
			title: string;
			numTracks: number;
			tracks: { title: string; url: string; artist: { name: string } }[];
		};
		expect(list.title.length).toBeGreaterThan(0);
		expect(list.tracks.length).toBeGreaterThan(0);
		expect(list.numTracks).toBe(list.tracks.length);
		for (const track of list.tracks) {
			expect(track.title.length).toBeGreaterThan(0);
			expect(track.url).toMatch(/^https:\/\//);
		}
	});

	for (const [name, link] of Object.entries(LIVE)) {
		test(`ava: resolve ${name}`, async () => {
			await expect(ava(link)).resolves.toMatchSnapshot();
		});
	}
});
