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

// The music of a guild changed: HorizonGateway is told (op "music"), once per
// burst, so the dashboard / Activity players open on it re-read the state.

import { expect, test } from "bun:test";

import {
	musicChanged,
	__resetMusicChanges
} from "../../src/core/modules/musicChanges.ts";

test("a burst sends one signal per guild, a later change another", async () => {
	// The pending map is module-global: clear any debounce leaked by another
	// test file so this one starts clean.
	__resetMusicChanges();
	const sent: string[] = [];
	const client = {
		gatewayLink: { notifyMusic: (guildId: string) => sent.push(guildId) }
	} as never;

	for (let i = 0; i < 5; i++) musicChanged(client, "1");
	musicChanged(client, "2");
	musicChanged(client, null);
	expect(sent).toEqual([]);

	await Bun.sleep(150);
	expect(sent.sort()).toEqual(["1", "2"]);

	musicChanged(client, "1");
	await Bun.sleep(150);
	expect(sent.filter((g) => g === "1")).toHaveLength(2);
});
