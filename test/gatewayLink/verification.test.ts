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
import { PermissionFlagsBits } from "discord.js";
import enUS from "../../src/lang/en-US.ts";
import { Memory } from "../../src/core/database/driver/memory.ts";
import { initTables, resetTables } from "../../src/core/database/tables.ts";
import {
	dayOf,
	handleVerifySubmitted,
	readHold,
	settleDecision,
	settleSubmission
} from "../../src/core/modules/verification.ts";
import {
	PENDING_ACTION_PAGE,
	STATS_SHOWN_DAYS,
	verificationActions
} from "../../src/core/modules/gatewayLinkActions/verification.ts";
import {
	ActionError,
	Params
} from "../../src/core/modules/gatewayLinkActions/types.ts";
import { G, LOG, world } from "../verify/world.ts";

// The dashboard's verification actions: the held members, a member's
// record, the counts, and the decisions (the same path as the buttons).
const ALT = "300000000000000001";
const HELD = "300000000000000002";
const MOD = "300000000000000009";
const HOME = "a".repeat(64);
const ALL =
	PermissionFlagsBits.ManageRoles |
	PermissionFlagsBits.KickMembers |
	PermissionFlagsBits.BanMembers;

async function server(opts: Parameters<typeof world>[0] = {}) {
	const w = world(opts);
	w.member(ALT);
	w.member(HELD);
	const actor = w.member(MOD, { position: 10, perms: ALL });
	for (const userId of [ALT, HELD])
		await handleVerifySubmitted(w.client, {
			op: "event",
			id: "1",
			type: "guild.verify.submitted",
			guildId: G,
			userId,
			print: HOME,
			authRestore: true,
			network: null
		});
	const call = (
		name: string,
		params: Record<string, unknown> = {},
		by = actor
	) =>
		verificationActions[name].run({
			client: w.client,
			guild: w.guild,
			actor: by as never,
			params: new Params(params),
			lang: enUS
		});
	return { ...w, call, actor };
}

const refusal = async (p: Promise<unknown>) => {
	const e = await p.then(
		() => null,
		(err) => err
	);
	expect(e).toBeInstanceOf(ActionError);
	return (e as Error).message;
};

describe("verification actions", () => {
	beforeEach(async () => {
		resetTables();
		await initTables({ db: new Memory() } as never, ["verifyTable"]);
	});

	test("each mirrors its command; reads are reads", () => {
		const mirror = Object.fromEntries(
			Object.entries(verificationActions).map(([name, def]) => [
				name,
				[def.command, !!def.read]
			])
		);
		expect(mirror).toEqual({
			"verify.pending": ["verify pending", true],
			"verify.info": ["verify info", true],
			"verify.stats": ["verify info", true],
			"verify.approve": ["verify approve", false],
			"verify.kick": ["mod kick", false],
			"verify.ban": ["mod ban", false],
			"verify.forget": ["verify forget", false],
			"verify.panel-repost": ["verify panel", false]
		});
	});

	test("verify.pending: the wire holds, the users, the log channel", async () => {
		const s = await server();
		const data = (await s.call("verify.pending")) as Record<
			string,
			unknown
		>;
		expect(data).toEqual({
			holds: [
				{
					userId: HELD,
					at: expect.any(Number),
					reason: "alt",
					matches: [ALT],
					inGuild: true
				}
			],
			total: 1,
			page: 0,
			pages: 1,
			logChannel: { id: LOG, ok: true },
			users: {
				[HELD]: expect.objectContaining({
					username: "user02",
					inGuild: true,
					bot: false
				}),
				[ALT]: expect.objectContaining({
					username: "user01",
					inGuild: true
				})
			}
		});
		// Never a card, a status kept for drawing it, nor AuthRestore.
		expect(JSON.stringify(data.holds)).not.toContain("cards");
		expect(JSON.stringify(data.holds)).not.toContain("authRestore");
		// A page past the last one: the last one.
		expect(
			(
				(await s.call("verify.pending", { page: "7" })) as {
					page: number;
				}
			).page
		).toBe(0);
		expect(await refusal(s.call("verify.pending", { page: "-1" }))).toBe(
			"page must be at least 0"
		);
		expect(await refusal(s.call("verify.pending", { page: "x" }))).toBe(
			"invalid parameter: page"
		);
	});

	test("verify.pending: pages, members gone, no log channel", async () => {
		const s = await server({ config: { logChannelId: null } });
		for (let i = 0; i < PENDING_ACTION_PAGE + 3; i++)
			await settleSubmission(
				G,
				String(400000000000000000n + BigInt(i)),
				"held",
				{ at: i, reason: "network", network: "vpn", matches: [] },
				null
			);
		const data = (await s.call("verify.pending", { page: "1" })) as {
			holds: { userId: string; inGuild: boolean; network?: string }[];
			total: number;
			pages: number;
			logChannel: unknown;
			users: Record<string, unknown>;
		};
		expect(data.total).toBe(PENDING_ACTION_PAGE + 4);
		expect(data.pages).toBe(2);
		expect(data.holds).toHaveLength(4);
		expect(data.logChannel).toBeNull();
		// Set, but the bot can't embed links there.
		const mute = await server({
			logPerms:
				PermissionFlagsBits.ViewChannel |
				PermissionFlagsBits.SendMessages
		});
		expect(
			((await mute.call("verify.pending")) as { logChannel: unknown })
				.logChannel
		).toEqual({ id: LOG, ok: false });
		const gone = data.holds.find((h) => h.userId.startsWith("4"))!;
		expect(gone).toMatchObject({ inGuild: false, network: "vpn" });
	});

	test("verify.info: the record (never a print), the hold, the users", async () => {
		const s = await server();
		expect(await refusal(s.call("verify.info"))).toBe(
			"missing parameter: userId"
		);
		const data = (await s.call("verify.info", { userId: HELD })) as Record<
			string,
			unknown
		>;
		expect(data.record).toEqual({
			status: "alt",
			at: expect.any(Number),
			matches: [ALT],
			older: 0
		});
		expect(data.hold).toMatchObject({
			userId: HELD,
			reason: "alt",
			inGuild: true
		});
		expect(Object.keys(data.users as object).sort()).toEqual(
			[ALT, HELD].sort()
		);
		expect(JSON.stringify(data)).not.toContain(HOME);
		const none = (await s.call("verify.info", {
			userId: "300000000000000005"
		})) as Record<string, unknown>;
		expect(none).toMatchObject({ record: null, hold: null });
	});

	test("verify.stats: 30 days, oldest first, zeros included, totals, pending", async () => {
		const s = await server();
		await settleDecision(G, ALT, "approved", Date.now() - 2 * 86_400_000);
		const data = (await s.call("verify.stats")) as {
			days: ({ day: string } & Record<string, number | string>)[];
			totals: Record<string, number>;
			pending: number;
		};
		expect(data.days).toHaveLength(STATS_SHOWN_DAYS);
		expect(data.days.at(-1)).toEqual({
			day: dayOf(Date.now()),
			verified: 1,
			held: 1,
			kicked: 0,
			banned: 0,
			vpn: 0,
			approved: 0
		});
		expect(data.days.at(-3)?.approved).toBe(1);
		expect(data.days[0].day < data.days[1].day).toBe(true);
		expect(data.totals).toEqual({
			verified: 1,
			held: 1,
			kicked: 0,
			banned: 0,
			vpn: 0,
			approved: 1
		});
		expect(data.pending).toBe(1);
	});

	test("verify.approve / kick / ban: their shapes", async () => {
		const a = await server();
		expect(await a.call("verify.approve", { userId: HELD })).toEqual({
			status: "approved",
			roleGiven: true,
			dmSent: true
		});
		expect(await readHold(G, HELD)).toBeNull();

		resetTables();
		await initTables({ db: new Memory() } as never, ["verifyTable"]);
		const k = await server({ dmClosed: true });
		expect(await k.call("verify.kick", { userId: HELD })).toEqual({
			status: "kicked",
			dmSent: false
		});

		resetTables();
		await initTables({ db: new Memory() } as never, ["verifyTable"]);
		const b = await server();
		expect(await b.call("verify.ban", { userId: HELD })).toEqual({
			status: "banned",
			dmSent: true
		});
	});

	test("decisions: the errors the dashboard shows", async () => {
		const s = await server();
		expect(await refusal(s.call("verify.kick", { userId: "x" }))).toBe(
			"invalid parameter: userId"
		);
		expect(await refusal(s.call("verify.kick", { userId: ALT }))).toBe(
			"held member not found"
		);
		const low = s.member("300000000000000008", { position: 1, perms: ALL });
		expect(
			await refusal(s.call("verify.kick", { userId: HELD }, low))
		).toBe("forbidden: this member is not below your highest role");
		const under = s.member("300000000000000007", {
			position: 3,
			perms: ALL
		});
		expect(
			await refusal(s.call("verify.approve", { userId: HELD }, under))
		).toBe("forbidden: the verified role is not below your highest role");
		s.members.get(HELD)!.kickable = false;
		expect(await refusal(s.call("verify.kick", { userId: HELD }))).toBe(
			"the bot can't kick this member (role hierarchy or permission)"
		);
		(
			s.guild as { roles: { cache: Map<string, { editable: boolean }> } }
		).roles.cache.get("500000000000000000")!.editable = false;
		expect(await refusal(s.call("verify.approve", { userId: HELD }))).toBe(
			"the bot cannot give the verified role: move the bot's role above it in Server Settings > Roles"
		);
		s.members.delete(HELD);
		expect(await refusal(s.call("verify.approve", { userId: HELD }))).toBe(
			"the member left the server"
		);
		// The hold went with them: nothing left to kick.
		expect(await refusal(s.call("verify.kick", { userId: HELD }))).toBe(
			"held member not found"
		);
	});

	test("verify.forget: everything about a member", async () => {
		const s = await server();
		expect(await s.call("verify.forget", { userId: HELD })).toEqual({
			forgotten: true
		});
		expect(await readHold(G, HELD)).toBeNull();
		expect(await s.call("verify.forget", { userId: HELD })).toEqual({
			forgotten: false
		});
	});

	test("verify.panel-repost: posted again where the author can write", async () => {
		const off = await server({ config: { enabled: false } });
		expect(await refusal(off.call("verify.panel-repost"))).toBe(
			"the verification is off or has no role"
		);
		resetTables();
		await initTables({ db: new Memory() } as never, ["verifyTable"]);
		const none = await server();
		expect(await refusal(none.call("verify.panel-repost"))).toBe(
			"no channel is set for the verification message"
		);
		resetTables();
		await initTables({ db: new Memory() } as never, ["verifyTable"]);
		const gone = await server({
			config: { channelId: "650000000000000000" }
		});
		expect(await refusal(gone.call("verify.panel-repost"))).toBe(
			"channel not found"
		);
	});
});
