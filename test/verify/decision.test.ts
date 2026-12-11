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
import enUS from "../../src/lang/en-US.ts";
import { notifyDecision } from "../../src/core/modules/verification.ts";

// The DM a member gets when the staff decide on their held verification.
const USER = "300000000000000001";
const guild = { id: "100000000000000000", name: "Night_Owls" } as never;

function client(opts: { bot?: boolean; closed?: boolean } = {}) {
	const sent: { components: { toJSON(): unknown }[] }[] = [];
	return {
		sent,
		client: {
			iHorizon_Emojis: {},
			users: {
				fetch: async () => ({
					bot: !!opts.bot,
					send: async (payload: (typeof sent)[number]) => {
						if (opts.closed)
							throw new Error(
								"Cannot send messages to this user"
							);
						sent.push(payload);
					}
				})
			}
		} as never
	};
}

const text = (payload: { components: { toJSON(): unknown }[] }) =>
	JSON.stringify(payload.components.map((c) => c.toJSON()));

describe("decision DM", () => {
	test("approved: sent by default, with the server's name and a link to it", async () => {
		const { client: c, sent } = client();
		expect(await notifyDecision(c, guild, {}, enUS, USER, "approved")).toBe(
			true
		);
		expect(sent).toHaveLength(1);
		const body = text(sent[0]);
		expect(body).toContain("Night\\\\_Owls");
		expect(body).toContain(
			"https://discord.com/channels/100000000000000000"
		);
	});

	test("kicked or banned: the refusal, no link to the server", async () => {
		for (const d of ["kicked", "banned"] as const) {
			const { client: c, sent } = client();
			expect(await notifyDecision(c, guild, null, enUS, USER, d)).toBe(
				true
			);
			expect(text(sent[0])).toContain(enUS.verify_dm_refused_title);
			expect(text(sent[0])).not.toContain("discord.com/channels");
		}
	});

	test("never when the server turned it off, nor to a bot, and closed DMs do not throw", async () => {
		const off = client();
		expect(
			await notifyDecision(
				off.client,
				guild,
				{ notifyMember: false },
				enUS,
				USER,
				"approved"
			)
		).toBe(false);
		expect(off.sent).toHaveLength(0);
		const bot = client({ bot: true });
		expect(
			await notifyDecision(bot.client, guild, {}, enUS, USER, "banned")
		).toBe(false);
		const closed = client({ closed: true });
		expect(
			await notifyDecision(closed.client, guild, {}, enUS, USER, "kicked")
		).toBe(false);
	});
});
