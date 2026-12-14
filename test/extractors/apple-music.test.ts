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

import appleMusic from "../../src/core/extractors/apple-music/index.js";

const testingTargets = {
	song: {
		type: "song",
		url: "https://music.apple.com/nz/album/butterfly/1541902791?i=1541903021"
	},
	album: {
		type: "album",
		url: "https://music.apple.com/us/album/meditations-for-living-an-awakened-life/1602431360"
	}
};

Object.values(testingTargets).forEach((target) => {
	test(`apple music: resolve ${target.type}`, async () => {
		await expect(appleMusic(target.url)).resolves.toMatchSnapshot();
	});
});

// An editorial playlist Apple renews all the time (a snapshot of its tracks broke whenever a song was
// swapped or re-released under a new id): its shape is checked, not its content.
test("apple music: resolve playlist", async () => {
	const playlist = await appleMusic(
		"https://music.apple.com/us/playlist/jumpstart/pl.4b0436590393442e9493307577d16742"
	);
	expect(playlist?.type).toBe("playlist");
	if (playlist?.type !== "playlist") return;
	expect(playlist.tracks.length).toBeGreaterThan(20);
	for (const track of playlist.tracks) {
		expect(track.url).toMatch(
			/^https:\/\/music\.apple\.com\/[a-z]{2}\/song\/.+\/\d+$/
		);
		expect(track.duration).toBeGreaterThan(0);
		expect(track.title.length).toBeGreaterThan(0);
	}
	// Each track has its own artist: the playlist's curator was given to every track.
	const curated = playlist.tracks.filter(
		(t) => t.artist.name === playlist.creator?.name
	).length;
	expect(curated).toBeLessThan(playlist.tracks.length / 10);
});
