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

import { afterEach, describe, expect, test } from "bun:test";

const { openNowPlayingPanel, __panelTest } =
	await import("../../src/core/modules/nowPlayingPanel.ts");

const GUILD = "100000000000000000";
const CHANNEL = "400000000000000000";

// A guild whose player has a track and a live panel in CHANNEL.
function withLivePanel() {
	const renewed: string[][] = [];
	const message = { id: "500000000000000000", channelId: CHANNEL };
	__panelTest.activePanels.set(GUILD, {
		finish: () => {},
		renew: async (notes) => {
			renewed.push(notes);
		},
		channelId: CHANNEL,
		message: message as never
	});
	const client = {
		player: {
			getPlayer: () => ({
				queue: { current: { info: { identifier: "a", title: "A" } } }
			})
		},
		iHorizon_Emojis: {}
	};
	let sent = 0;
	const open = (reuse?: { channelId: string }) =>
		openNowPlayingPanel({
			client: client as never,
			lang: {} as never,
			guildId: GUILD,
			send: async () => {
				sent++;
				throw new Error("a new panel was sent");
			},
			notes: ["Added to the queue", ""],
			reuse
		});
	return { renewed, message, open, sent: () => sent };
}

afterEach(() => __panelTest.activePanels.clear());

describe("the live panel is reused from a channel post", () => {
	test("same channel: the live panel shows the notes, nothing is sent", async () => {
		const p = withLivePanel();
		expect(await p.open({ channelId: CHANNEL })).toBe(p.message as never);
		expect(p.renewed).toEqual([["Added to the queue"]]);
		expect(p.sent()).toBe(0);
	});

	test("another channel, or a command's reply: never the live panel", async () => {
		for (const reuse of [{ channelId: "410000000000000000" }, undefined]) {
			const p = withLivePanel();
			// Goes on to build a new panel (this fake client can't: any error is fine).
			await p.open(reuse).catch(() => null);
			expect(p.renewed).toEqual([]);
		}
	});
});
