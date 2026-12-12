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

import { describe, expect, mock, test } from "bun:test";
import { Collection, PermissionsBitField } from "discord.js";
import enUS from "../../src/lang/en-US.ts";
import { readyTables } from "../readyTables.ts";

mock.module("../../src/Events/client/ready.js", () => readyTables());
const { applyConfigChanges } =
	await import("../../src/core/modules/gatewayLinkHandlers.ts");

// The dashboard moves the Verify message: like /verify panel, only into a
// channel its author can write in.
const G = "100000000000000000";
const ROLE = "500000000000000000";
const PANEL = "600000000000000001";
const ACTOR = "300000000000000009";

function setup(canSend: boolean) {
	const sent: string[] = [];
	const stored: Record<string, unknown> = {};
	const channel = {
		id: PANEL,
		permissionOverwrites: {},
		isSendable: () => true,
		isTextBased: () => true,
		send: async () => {
			sent.push(PANEL);
			return { id: "700000000000000001" };
		}
	};
	const guild = {
		id: G,
		name: "Night Owls",
		roles: {
			cache: new Collection([
				[
					ROLE,
					{
						id: ROLE,
						editable: true,
						permissions: new PermissionsBitField(0n)
					}
				]
			])
		},
		channels: { cache: new Collection([[PANEL, channel]]) },
		members: {
			me: { permissions: { has: () => true } },
			fetch: async () => ({
				permissionsIn: () => ({ has: () => canSend })
			})
		}
	};
	const client = {
		guilds: { cache: new Map([[G, guild]]) },
		iHorizon_Emojis: new Proxy({}, { get: (_, n) => `:${String(n)}:` }),
		config: { api: { verifyUrl: "https://verify.example.org" } },
		db: {
			get: async () => ({ enabled: true, roleId: ROLE }),
			set: async (key: string, value: unknown) => {
				stored[key] = value;
			}
		},
		func: { getLanguageData: async () => enUS }
	};
	const change = () =>
		applyConfigChanges(
			client as never,
			{
				op: "event",
				id: "1",
				type: "guild.config.updated",
				guildId: G,
				actorId: ACTOR,
				changes: [
					{
						path: "GUILD.VERIFY",
						old: { enabled: true, roleId: ROLE },
						new: { enabled: true, roleId: ROLE, channelId: PANEL }
					}
				]
			} as never
		);
	return { change, sent, stored };
}

describe("GUILD.VERIFY from the dashboard", () => {
	test("the author can't write in the panel's channel: refused, nothing posted", async () => {
		const s = setup(false);
		expect(await s.change()).toEqual([
			{
				path: "GUILD.VERIFY",
				ok: false,
				error: "you cannot send messages in this channel"
			}
		]);
		expect(s.sent).toEqual([]);
	});

	test("they can: the panel is posted there", async () => {
		const s = setup(true);
		expect(await s.change()).toEqual([{ path: "GUILD.VERIFY", ok: true }]);
		expect(s.sent).toEqual([PANEL]);
		expect(s.stored[`${G}.GUILD.VERIFY.panel`]).toEqual({
			channelId: PANEL,
			messageId: "700000000000000001"
		});
	});
});
