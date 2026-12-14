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

import { describe, expect, test } from "bun:test";

import {
	playlistArtists,
	playlistFromHtml
} from "../../src/core/extractors/apple-music/index.js";

// A playlist page as Apple serves it: JSON-LD tracks without artists, and the page's own data with them
// (track lockups, nested where Apple happens to put them).
const lockup = (
	playlist: string,
	song: string,
	artist: string,
	artistId: string
) => ({
	id: `track-lockup - ${playlist} - ${song}`,
	title: "x",
	artistName: artist,
	subtitleLinks: [
		{
			title: artist,
			segue: {
				destination: {
					contentDescriptor: {
						kind: "artist",
						url: `https://music.apple.com/us/artist/a/${artistId}`
					}
				}
			}
		}
	]
});
const jsonLd = {
	"@type": "MusicPlaylist",
	name: "Jumpstart",
	author: { name: "Apple Music Classic Rock", url: "" },
	track: [
		{
			"@type": "MusicRecording",
			name: "Inside Out",
			url: "https://music.apple.com/us/song/inside-out/258626806",
			duration: "PT3M39S",
			audio: {}
		},
		{
			"@type": "MusicRecording",
			name: "White Horses",
			url: "https://music.apple.com/us/song/white-horses/1812904939",
			duration: "PT4M29S",
			audio: {}
		},
		{
			"@type": "MusicRecording",
			name: "Unlisted",
			url: "https://music.apple.com/us/song/unlisted/42",
			duration: "PT1M",
			audio: {}
		}
	]
};
const serverData = {
	data: [
		{
			data: {
				sections: [
					{ itemKind: "containerDetailHeaderLockup", items: [] },
					{
						itemKind: "trackLockup",
						items: [
							lockup("pl.x", "258626806", "Eve 6", "535530"),
							lockup(
								"pl.x",
								"1812904939",
								"Wolf Alice",
								"589384117"
							)
						]
					}
				]
			}
		}
	]
};
const page = `<html><head>
<script id="schema:music-playlist" type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head><body>
<script type="application/json" id="serialized-server-data">${JSON.stringify(serverData)}</script>
</body></html>`;

describe("apple music playlists", () => {
	test("each track gets its own artist from the page's data, not the playlist's curator", async () => {
		const playlist = await playlistFromHtml(page);
		expect(
			playlist.tracks.map((t) => [t.title, t.artist.name, t.artist.url])
		).toEqual([
			[
				"Inside Out",
				"Eve 6",
				"https://music.apple.com/us/artist/a/535530"
			],
			[
				"White Horses",
				"Wolf Alice",
				"https://music.apple.com/us/artist/a/589384117"
			],
			// Found nowhere in the page's data: the curator, as before.
			["Unlisted", "Apple Music Classic Rock", ""]
		]);
		expect(playlist.creator.name).toBe("Apple Music Classic Rock");
	});

	test("the artists are found wherever the lockups are nested", () => {
		const moved = {
			somewhere: { deeper: [lockup("pl.y", "7", "Deftones", "1092903")] }
		};
		expect(playlistArtists(moved).get("7")).toEqual({
			name: "Deftones",
			url: "https://music.apple.com/us/artist/a/1092903"
		});
		expect(playlistArtists(null).size).toBe(0);
	});

	test("without the page's data the curator stays the fallback", async () => {
		const bare = `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`;
		const playlist = await playlistFromHtml(bare);
		expect(
			playlist.tracks.every(
				(t) => t.artist.name === "Apple Music Classic Rock"
			)
		).toBe(true);
	});
});
