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
import enUS from "../../src/lang/en-US.ts";
import { Memory } from "../../src/core/database/driver/memory.ts";
import {
	initTables,
	resetTables,
	verifyTable
} from "../../src/core/database/tables.ts";
import {
	handleVerifySubmitted,
	memberKey,
	networkOf,
	printKey,
	savedForAuthRestore
} from "../../src/core/modules/verification.ts";

// A verification from a shared network (Tor, VPN, Private Relay, hosting):
// the print is neither compared nor kept, the server's vpnAction decides.
const GUILD = "100000000000000000";
const USER = "300000000000000001";
const ROLE = "500000000000000000";
const PRINT = "c".repeat(64);

function setup(config: Record<string, unknown>) {
	const added: string[] = [];
	const role = {
		id: ROLE,
		editable: true,
		permissions: { any: () => false }
	};
	const member = {
		id: USER,
		user: { bot: false, username: "alice", createdTimestamp: 0 },
		roles: {
			cache: new Map<string, unknown>(),
			add: async (r: { id: string }) => {
				added.push(r.id);
			},
			remove: async () => undefined
		}
	};
	const guild = {
		id: GUILD,
		roles: { cache: new Map([[ROLE, role]]) },
		members: { fetch: async () => member },
		channels: { cache: new Map(), fetch: async () => null }
	};
	(member as Record<string, unknown>).guild = guild;
	const client = {
		guilds: { cache: new Map([[GUILD, guild]]) },
		db: { get: async () => ({ enabled: true, roleId: ROLE, ...config }) },
		func: { getLanguageData: async () => enUS }
	};
	const submit = (network: string | null) =>
		handleVerifySubmitted(client as never, {
			op: "event",
			id: "1",
			type: "guild.verify.submitted",
			guildId: GUILD,
			userId: USER,
			print: PRINT,
			authRestore: false,
			network: network as never
		});
	return { submit, added };
}

const stored = async () => ({
	member: await verifyTable.get(memberKey(GUILD, USER)),
	print: await verifyTable.get(printKey(GUILD, PRINT))
});

describe("verification from a shared network", () => {
	beforeEach(async () => {
		resetTables();
		await initTables({ db: new Memory() } as never, ["verifyTable"]);
	});

	test("refused by default: no role, nothing kept", async () => {
		const { submit, added } = setup({});
		expect(await submit("vpn")).toEqual({
			status: "vpn",
			roleGiven: false
		});
		expect(added).toEqual([]);
		expect(await stored()).toEqual({ member: null, print: null });
	});

	test("let in: the role, still nothing kept", async () => {
		const { submit, added } = setup({ vpnAction: "allow" });
		expect(await submit("tor")).toEqual({
			status: "verified",
			roleGiven: true
		});
		expect(added).toEqual([ROLE]);
		expect(await stored()).toEqual({ member: null, print: null });
	});

	test("held for the staff", async () => {
		const { submit, added } = setup({ vpnAction: "hold" });
		expect(await submit("relay")).toEqual({
			status: "held",
			roleGiven: false
		});
		expect(added).toEqual([]);
	});

	test("an ordinary connection is compared and kept as before", async () => {
		const { submit, added } = setup({});
		expect(await submit(null)).toEqual({
			status: "verified",
			roleGiven: true
		});
		expect(added).toEqual([ROLE]);
		expect((await stored()).member).not.toBeNull();
	});

	test("an unknown network name is ignored", () => {
		expect(networkOf({ network: "hosting" })).toBe("hosting");
		expect(networkOf({ network: "satellite" as never })).toBeNull();
		expect(networkOf({ network: null })).toBeNull();
		expect(networkOf({})).toBeNull();
	});

	test("AuthRestore keeps who was let in or waits, never who was refused", () => {
		const linked = { authRestore: true };
		for (const outcome of ["verified", "held"] as const)
			expect(savedForAuthRestore(linked, outcome)).toBe(true);
		for (const outcome of ["banned", "kicked", "vpn"] as const)
			expect(savedForAuthRestore(linked, outcome)).toBe(false);
		expect(savedForAuthRestore({ authRestore: false }, "verified")).toBe(
			false
		);
	});
});
