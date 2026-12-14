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
import { PermissionFlagsBits, PermissionsBitField } from "discord.js";

mock.module("../../src/Events/client/ready.js", () => readyTables());

const { checkBotPermission, formatPermissionName } =
	await import("../../src/core/commandExecutor.ts");
const en = (await import("../../src/lang/en-US.ts")).default;

type Ctx = Parameters<typeof checkBotPermission>[0];

// A prefix message in a server: the bot's role permissions, and the permissions it keeps in this channel.
function context(
	botPermission: bigint | bigint[] | undefined,
	roles: bigint[],
	channel: bigint[] | null,
	inGuild = true
) {
	const sent: string[] = [];
	const me = { permissions: new PermissionsBitField(roles) };
	const source = {
		guild: inGuild ? { members: { me } } : null,
		channel:
			channel === null
				? null
				: {
						isDMBased: () => false,
						permissionsFor: () => new PermissionsBitField(channel)
					},
		reply: async (o: { content: string }) => {
			sent.push(o.content);
		}
	};
	const ctx = {
		client: {},
		source,
		lang: en,
		command: { name: "mod" },
		target: { name: "banlist", botPermission },
		args: [],
		commandPath: "mod banlist"
	} as unknown as Ctx;
	return { ctx, sent };
}

describe("checkBotPermission", () => {
	test("no botPermission: nothing is checked", async () => {
		const { ctx, sent } = context(undefined, [], []);
		expect(await checkBotPermission(ctx)).toBe(true);
		expect(sent).toEqual([]);
	});

	test("a role permission the bot lacks is named instead of a crash (/mod banlist without Ban Members)", async () => {
		const { ctx, sent } = context(
			PermissionFlagsBits.BanMembers,
			[PermissionFlagsBits.SendMessages],
			[PermissionFlagsBits.SendMessages]
		);
		expect(await checkBotPermission(ctx)).toBe(false);
		expect(sent).toHaveLength(1);
		expect(sent[0]).toBe(
			en.var_bot_missing_perm.replace(
				"{perm}",
				formatPermissionName(en, PermissionFlagsBits.BanMembers) ?? ""
			)
		);
	});

	test("every missing permission is named, and only those", async () => {
		const { ctx, sent } = context(
			[
				PermissionFlagsBits.BanMembers,
				PermissionFlagsBits.KickMembers,
				PermissionFlagsBits.ManageRoles
			],
			[PermissionFlagsBits.KickMembers],
			[]
		);
		expect(await checkBotPermission(ctx)).toBe(false);
		const names = [
			PermissionFlagsBits.BanMembers,
			PermissionFlagsBits.ManageRoles
		]
			.map((p) => formatPermissionName(en, p))
			.join(", ");
		expect(sent).toEqual([
			en.var_bot_missing_perm.replace("{perm}", names)
		]);
	});

	test("a role permission is read from the bot's roles, whatever the channel says", async () => {
		const { ctx } = context(
			PermissionFlagsBits.BanMembers,
			[PermissionFlagsBits.BanMembers],
			[]
		);
		expect(await checkBotPermission(ctx)).toBe(true);
	});

	test("a channel permission the channel takes away is missing, even when the role has it", async () => {
		const { ctx, sent } = context(
			PermissionFlagsBits.ManageMessages,
			[PermissionFlagsBits.ManageMessages],
			[PermissionFlagsBits.SendMessages]
		);
		expect(await checkBotPermission(ctx)).toBe(false);
		expect(sent).toHaveLength(1);
	});

	test("a channel permission granted in the channel is enough", async () => {
		const { ctx } = context(
			PermissionFlagsBits.ManageMessages,
			[],
			[PermissionFlagsBits.ManageMessages]
		);
		expect(await checkBotPermission(ctx)).toBe(true);
	});

	test("Administrator covers everything", async () => {
		const { ctx } = context(
			[PermissionFlagsBits.BanMembers, PermissionFlagsBits.ManageRoles],
			[PermissionFlagsBits.Administrator],
			null
		);
		expect(await checkBotPermission(ctx)).toBe(true);
	});

	test("outside a server (DMs, user-installed app) nothing is checked", async () => {
		const { ctx, sent } = context(
			PermissionFlagsBits.BanMembers,
			[],
			null,
			false
		);
		expect(await checkBotPermission(ctx)).toBe(true);
		expect(sent).toEqual([]);
	});
});
