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

import { beforeEach, describe, expect, test } from "bun:test";
import { PermissionFlagsBits, PermissionsBitField } from "discord.js";
import enUS from "../../src/lang/en-US.ts";
import { Memory } from "../../src/core/database/driver/memory.ts";
import { initTables, resetTables } from "../../src/core/database/tables.ts";
import {
	handleVerifySubmitted,
	roleProblem,
	verifyLogOptions
} from "../../src/core/modules/verification.ts";
import { clientModules, clientFunc } from "../clientDi.ts";

// The verified role can't always be given (its place, a permission, a deleted
// role): the member, the staff and the log must never be told that it was.
const GUILD = "100000000000000000";
const USER = "300000000000000001";
const ROLE = "500000000000000000";

type Role = {
	id: string;
	editable: boolean;
	managed?: boolean;
	powers?: bigint;
};

function setup(
	role: Role | null,
	opts: { refuses?: boolean; manageRoles?: boolean; remove?: string } = {}
) {
	const changes: string[] = [];
	const guild = {
		id: GUILD,
		roles: {
			cache: new Map(
				role
					? [
							[
								ROLE,
								{
									...role,
									permissions: new PermissionsBitField(
										role.powers ?? 0n
									)
								}
							]
						]
					: []
			)
		},
		members: {
			me: { permissions: { has: () => opts.manageRoles !== false } },
			fetch: async () => member
		},
		channels: { cache: new Map(), fetch: async () => null }
	};
	const member = {
		id: USER,
		guild,
		user: { bot: false, username: "alice", createdTimestamp: 0 },
		roles: {
			cache: new Map<string, unknown>(),
			add: async (r: Role) => {
				if (opts.refuses) throw new Error("Missing Permissions");
				changes.push(`+${r.id}`);
				member.roles.cache.set(r.id, r);
			},
			remove: async (r: Role) => {
				changes.push(`-${r.id}`);
			}
		}
	};
	const client = {
		guilds: { cache: new Map([[GUILD, guild]]) },
		db: {
			get: async () => ({
				enabled: true,
				roleId: ROLE,
				removeRoleId: opts.remove
			})
		},
		func: { ...clientFunc(), getLanguageData: async () => enUS },
        modules: clientModules()
    };
	const submit = () =>
		handleVerifySubmitted(client as never, {
			op: "event",
			id: "1",
			type: "guild.verify.submitted",
			guildId: GUILD,
			userId: USER,
			print: "d".repeat(64),
			authRestore: false,
			network: null
		});
	return { guild: guild as never, submit, changes };
}

describe("the verified role", () => {
	beforeEach(async () => {
		resetTables();
		await initTables({ db: new Memory() } as never, ["verifyTable"]);
	});

	test("given: verified", async () => {
		const { submit, changes } = setup({ id: ROLE, editable: true });
		expect(await submit()).toEqual({ status: "verified", roleGiven: true });
		expect(changes).toEqual([`+${ROLE}`]);
	});

	test("above the bot, deleted, or refused by Discord: held, never 'role given'", async () => {
		for (const { submit, changes } of [
			setup({ id: ROLE, editable: false }),
			setup({
				id: ROLE,
				editable: true,
				powers: PermissionFlagsBits.ManageGuild
			}),
			setup(null),
			setup({ id: ROLE, editable: true }, { refuses: true })
		]) {
			expect(await submit()).toEqual({
				status: "held",
				roleGiven: false
			});
			expect(changes).toEqual([]);
		}
	});

	test("the same role to give and to remove is given, not taken back", async () => {
		const { submit, changes } = setup(
			{ id: ROLE, editable: true },
			{ remove: ROLE }
		);
		expect((await submit()).status).toBe("verified");
		expect(changes).toEqual([`+${ROLE}`]);
	});

	test("why it can't be given", () => {
		const of = (role: Role | null, manageRoles = true) =>
			roleProblem(setup(role, { manageRoles }).guild, ROLE);
		expect(of({ id: ROLE, editable: true })).toBeNull();
		expect(of(null)).toBe("missing");
		expect(of({ id: ROLE, editable: false, managed: true })).toBe(
			"unmanageable"
		);
		expect(
			of({
				id: ROLE,
				editable: true,
				powers: PermissionFlagsBits.SendMessages
			})
		).toBeNull();
		for (const powers of [
			PermissionFlagsBits.Administrator,
			PermissionFlagsBits.BanMembers | PermissionFlagsBits.SendMessages
		])
			expect(of({ id: ROLE, editable: true, powers })).toBe("dangerous");
		expect(
			roleProblem(
				setup({
					id: ROLE,
					editable: true,
					powers: PermissionFlagsBits.BanMembers
				}).guild,
				ROLE,
				false
			)
		).toBeNull();
		expect(of({ id: ROLE, editable: false })).toBe("position");
		expect(of({ id: ROLE, editable: false }, false)).toBe("permission");
		expect(roleProblem(setup(null).guild, null)).toBe("missing");
	});

	test("the log card says it, how to fix it, and keeps only the Approve button", () => {
		const card = verifyLogOptions(enUS, {
			userId: USER,
			username: "alice",
			createdAt: 0,
			status: "verified",
			outcome: "held",
			matches: [],
			banned: [],
			authRestore: false,
			roleProblem: "position",
			roleId: ROLE
		});
		const text = JSON.stringify([card.fields, card.blocks]);
		expect(text).toContain(enUS.verify_outcome_no_role);
		expect(text).not.toContain(enUS.verify_outcome_verified);
		expect(text).toContain(`<@&${ROLE}> is at or above my highest role`);
		const buttons = JSON.stringify(
			(card.rows ?? []).map((r) => r.toJSON())
		);
		expect(buttons).toContain(`verify-decide%approve%${USER}`);
		expect(buttons).not.toContain("verify-decide%kick");
		expect(buttons).not.toContain("verify-decide%ban");
	});
});
