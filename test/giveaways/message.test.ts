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
import { DiscordAPIError, RESTJSONErrorCodes } from "discord.js";

import { giveawayMessage } from "../../src/core/modules/giveawaysManager.ts";

const apiError = (code: number) =>
	new DiscordAPIError({ code, message: "x" }, code, 403, "GET", "/x", {});

// A guild whose channel fetch, then message fetch, answer or throw as given.
function guild(channel: unknown, message: unknown) {
	return {
		channels: {
			fetch: async () => {
				if (channel instanceof Error) throw channel;
				return channel;
			}
		}
	} as never as Parameters<typeof giveawayMessage>[0] & { _m?: unknown };
}
const textChannel = (message: unknown) => ({
	isTextBased: () => true,
	messages: {
		fetch: async () => {
			if (message instanceof Error) throw message;
			return message;
		}
	}
});

describe("giveawayMessage", () => {
	test("the message is returned when it can be read", async () => {
		const msg = { id: "1" };
		expect(
			await giveawayMessage(guild(textChannel(msg), null), "c", "1")
		).toBe(msg as never);
	});

	test("an unknown message or channel is gone (the giveaway may be deleted)", async () => {
		expect(
			await giveawayMessage(
				guild(
					textChannel(apiError(RESTJSONErrorCodes.UnknownMessage)),
					null
				),
				"c",
				"1"
			)
		).toBe("gone");
		expect(
			await giveawayMessage(
				guild(apiError(RESTJSONErrorCodes.UnknownChannel), null),
				"c",
				"1"
			)
		).toBe("gone");
	});

	test("a missing permission or access is unreadable, never gone (it used to delete the giveaway)", async () => {
		expect(
			await giveawayMessage(
				guild(
					textChannel(
						apiError(RESTJSONErrorCodes.MissingPermissions)
					),
					null
				),
				"c",
				"1"
			)
		).toBe("unreadable");
		expect(
			await giveawayMessage(
				guild(
					textChannel(apiError(RESTJSONErrorCodes.MissingAccess)),
					null
				),
				"c",
				"1"
			)
		).toBe("unreadable");
		expect(
			await giveawayMessage(
				guild(textChannel(new Error("network")), null),
				"c",
				"1"
			)
		).toBe("unreadable");
	});
});
