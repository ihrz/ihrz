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

import { readyTables } from "../readyTables.ts";
import { describe, expect, mock, test } from "bun:test";
import { ChannelType } from "discord.js";

mock.module("../../src/Events/client/ready.js", () => readyTables());

const { applyAllChannelsLock } =
	await import("../../src/core/modules/channelLock.ts");
const en = (await import("../../src/lang/en-US.ts")).default;

// Text channels whose overwrite edit succeeds or is refused by Discord, plus a voice channel left alone.
function guildWith(outcomes: boolean[]) {
	const channels = outcomes.map((ok, i) => ({
		id: String(i),
		type: ChannelType.GuildText,
		permissionOverwrites: {
			edit: async () =>
				ok ? {} : Promise.reject(new Error("Missing Permissions"))
		}
	}));
	channels.push({
		id: "voice",
		type: ChannelType.GuildVoice,
		permissionOverwrites: { edit: async () => ({}) }
	} as never);
	return {
		channels: { cache: new Map(channels.map((c) => [c.id, c])) },
		client: { func: { ihorizon_logs: async () => {} } }
	} as never;
}

describe("applyAllChannelsLock", () => {
	test("counts the text channels Discord refused instead of reporting them done", async () => {
		expect(
			await applyAllChannelsLock(
				guildWith([true, false, true, false]),
				en,
				"1",
				"lock",
				"42"
			)
		).toEqual({ channels: 4, failed: 2 });
	});

	test("all done: nothing failed", async () => {
		expect(
			await applyAllChannelsLock(
				guildWith([true, true]),
				en,
				"1",
				"unlock",
				"42"
			)
		).toEqual({ channels: 2, failed: 0 });
	});
});
