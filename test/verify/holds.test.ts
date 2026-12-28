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
import { Memory } from "../../src/core/database/driver/memory.ts";
import {
	initTables,
	resetTables,
	verifyTable
} from "../../src/core/database/tables.ts";
import {
	dayKey,
	dayOf,
	deleteGuildVerify,
	forgetMember,
	handleVerifySubmitted,
	heldKey,
	HOLDS_MAX,
	indexKey,
	listHolds,
	readHold,
	readStats,
	recordVerification,
	settleDecision,
	settleSubmission,
	statsKey,
	sweepExpired
} from "../../src/core/modules/verification.ts";
import { event as leaveEvent } from "../../src/Events/verify/verifyMemberLeave.ts";
import { event as banEvent } from "../../src/Events/verify/verifyBanAdd.ts";
import { G, LOG, world, type WorldOptions } from "./world.ts";
import { clientModules, clientFunc } from "../clientDi.ts";

// Members held for the staff (H_) and the daily counts (S_): a hold is kept
// for every way a verification can wait for the staff, and goes as soon as
// nothing is left to decide.
const A = "300000000000000001";
const B = "300000000000000002";
const C = "300000000000000003";
const HOME = "a".repeat(64);
const PHONE = "b".repeat(64);
const DAY = 86_400_000;

function server(opts: WorldOptions = {}) {
	const w = world(opts);
	const submit = (
		userId: string,
		print = HOME,
		network: string | null = null
	) =>
		handleVerifySubmitted(w.client, {
			op: "event",
			id: "1",
			type: "guild.verify.submitted",
			guildId: G,
			userId,
			print,
			authRestore: false,
			network: network as never
		});
	return { ...w, submit };
}

const holdOf = (userId: string) => readHold(G, userId);
const today = () => readStats(G).then((s) => s.days[dayOf(Date.now())]);

describe("held members", () => {
	beforeEach(async () => {
		resetTables();
		await initTables({ db: new Memory() } as never, ["verifyTable"]);
	});

	test("an alternate account is held with its match and its log card", async () => {
		const s = server();
		s.member(A);
		s.member(B);
		expect((await s.submit(A)).status).toBe("verified");
		expect(await holdOf(A)).toBeNull();
		expect((await s.submit(B)).status).toBe("held");
		const hold = (await holdOf(B))!;
		expect(hold).toMatchObject({
			reason: "alt",
			matches: [A],
			status: "alt",
			cards: [{ channelId: LOG, messageId: s.posted[1].id }]
		});
		expect(hold.network).toBeUndefined();
		expect(await today()).toMatchObject({ verified: 1, held: 1 });
	});

	test("ban evasion held: the banned match comes first and is marked", async () => {
		const s = server({ config: { evasionAction: "hold" } });
		s.member(A);
		s.member(B);
		await s.submit(A);
		await banEvent.run(s.client, {
			guild: { id: G },
			user: { id: A }
		});
		expect((await s.submit(B)).status).toBe("held");
		expect(await holdOf(B)).toMatchObject({
			reason: "evasion",
			matches: [A],
			banned: [A],
			status: "evasion"
		});
	});

	test("a role the bot can't give holds the member with the problem", async () => {
		const s = server({ role: { editable: false } });
		s.member(A);
		expect((await s.submit(A)).status).toBe("held");
		expect(await holdOf(A)).toMatchObject({
			reason: "role",
			roleProblem: "position",
			status: "verified"
		});
	});

	test("a shared network held for the staff is stored too (nothing else is)", async () => {
		const s = server({ config: { vpnAction: "hold" } });
		s.member(A);
		expect((await s.submit(A, HOME, "vpn")).status).toBe("held");
		expect(await holdOf(A)).toMatchObject({
			reason: "network",
			network: "vpn",
			matches: [],
			status: "network"
		});
		expect(await verifyTable.get(`M_${G}_${A}`)).toBeNull();
		// Let in through a VPN, but the role can't be given: a role hold.
		const r = server({
			config: { vpnAction: "allow" },
			role: { editable: false }
		});
		r.member(B);
		await r.submit(B, PHONE, "tor");
		expect(await holdOf(B)).toMatchObject({
			reason: "role",
			network: "tor",
			roleProblem: "position"
		});
	});

	test("a kick or a ban the bot can't do: held as action_failed", async () => {
		const s = server({ config: { altAction: "kick" } });
		s.member(A);
		s.member(B, { kickable: false });
		await s.submit(A);
		expect((await s.submit(B)).status).toBe("held");
		expect((await holdOf(B))?.reason).toBe("action_failed");

		const t = server({ config: { altAction: "ban" } });
		t.member(C, { bannable: false });
		await t.submit(C);
		expect((await holdOf(C))?.reason).toBe("action_failed");
	});

	test("kicked or banned at once: no hold, counted", async () => {
		const s = server({ config: { altAction: "kick" } });
		s.member(A);
		s.member(B);
		await s.submit(A);
		expect((await s.submit(B)).status).toBe("kicked");
		expect(await holdOf(B)).toBeNull();
		expect(s.journal).toContain(
			`kick:${B}:${"Anti-alt verification: alternate account"}`
		);
		expect(await today()).toMatchObject({ verified: 1, kicked: 1 });
	});

	test("verifying again: held again keeps the cards (5 at most), let in drops it, a VPN refusal keeps it", async () => {
		const s = server({ role: { editable: false } });
		s.member(A);
		for (let i = 0; i < 7; i++) await s.submit(A);
		const hold = (await holdOf(A))!;
		expect(hold.cards).toHaveLength(5);
		expect(hold.cards.at(-1)?.messageId).toBe(s.posted.at(-1)?.id);
		// A VPN refusal decides nothing.
		await s.submit(A, PHONE, "vpn");
		expect(await holdOf(A)).not.toBeNull();
		expect((await today())?.vpn).toBe(1);
		// The role is fixed: verified, the hold goes.
		const role = (
			s.guild as { roles: { cache: Map<string, { editable: boolean }> } }
		).roles.cache.get("500000000000000000")!;
		role.editable = true;
		expect((await s.submit(A)).status).toBe("verified");
		expect(await holdOf(A)).toBeNull();
	});

	test("leaving, being banned, being forgotten: the hold goes", async () => {
		const s = server({ config: { vpnAction: "hold" } });
		for (const id of [A, B, C]) {
			s.member(id);
			await s.submit(id, HOME, "relay");
		}
		await leaveEvent.run(s.client, { id: A, guild: { id: G } });
		expect(await holdOf(A)).toBeNull();
		await banEvent.run(s.client, { guild: { id: G }, user: { id: B } });
		expect(await holdOf(B)).toBeNull();
		// A shared network keeps no record: the hold alone is forgotten.
		expect(await forgetMember(G, C)).toBe(true);
		expect(await holdOf(C)).toBeNull();
		expect(await verifyTable.get(heldKey(G))).toBeNull();
		expect(await forgetMember(G, C)).toBe(false);
		// Nobody held: a leave reads, writes nothing.
		await leaveEvent.run(s.client, { id: A, guild: { id: G } });
	});

	test("a leave reads nothing on a server known to have no hold; a hold written is seen at once", async () => {
		const SERVER = "100000000000000777";
		const table = verifyTable as unknown as Record<
			string,
			(...args: unknown[]) => Promise<unknown>
		>;
		const get = table.get;
		const reads: string[] = [];
		table.get = async (key: unknown) => {
			reads.push(String(key));
			return get(key);
		};
		// No client config is read: a server that turned the verification off
		// keeps its holds until they are dropped like any other.
		const leave = (id: string) =>
			leaveEvent.run({ modules: clientModules() } as never, {
				id,
				guild: { id: SERVER }
			});
		await leave(A);
		await leave(B);
		await banEvent.run({ modules: clientModules() } as never, {
			guild: { id: SERVER },
			user: { id: C }
		});
		expect(reads.filter((k) => k === heldKey(SERVER))).toHaveLength(1);
		await settleSubmission(
			SERVER,
			C,
			"held",
			{ at: Date.now(), reason: "alt", matches: [] },
			null
		);
		await leave(C);
		expect(await readHold(SERVER, C)).toBeNull();
		// Empty again: the next leave reads nothing.
		reads.length = 0;
		await leave(A);
		expect(reads.filter((k) => k === heldKey(SERVER))).toEqual([]);
	});

	test("a decision drops the hold and counts", async () => {
		const s = server();
		s.member(A);
		s.member(B);
		await s.submit(A);
		await s.submit(B);
		expect((await settleDecision(G, B, "approved"))?.reason).toBe("alt");
		expect(await holdOf(B)).toBeNull();
		expect((await today())?.approved).toBe(1);
	});

	test("older than the retention: purged at the next verification and by the daily sweep", async () => {
		const now = Date.now();
		const hold = {
			at: now - 40 * DAY,
			reason: "network" as const,
			matches: []
		};
		await settleSubmission(G, A, "held", hold, null, now - 40 * DAY);
		await settleSubmission(G, B, "held", { ...hold, at: now }, null, now);
		await recordVerification(G, C, HOME, now, 30);
		expect(await holdOf(A)).toBeNull();
		expect(await holdOf(B)).not.toBeNull();

		// A server where only shared networks were held (no I_) is swept too.
		resetTables();
		await initTables({ db: new Memory() } as never, ["verifyTable"]);
		await settleSubmission(G, A, "held", hold, null, now - 40 * DAY);
		const client = {
			guilds: { cache: new Map([[G, {}]]) },
			db: { get: async () => ({ retentionDays: 30 }) },
			modules: clientModules(),
			func: clientFunc()
		};
		await sweepExpired(client as never, now);
		expect(await holdOf(A)).toBeNull();
	});

	test("the bot leaves: holds and counts go with the rest", async () => {
		const s = server();
		s.member(A);
		s.member(B);
		await s.submit(A);
		await s.submit(B);
		await deleteGuildVerify(G);
		expect(await verifyTable.get(heldKey(G))).toBeNull();
		expect(await verifyTable.get(statsKey(G))).toBeNull();
		expect(await verifyTable.get(indexKey(G))).toBeNull();
	});

	test("500 holds at most: the oldest goes first", async () => {
		const now = Date.now();
		for (let i = 0; i < HOLDS_MAX; i++)
			await settleSubmission(
				G,
				String(400000000000000000n + BigInt(i)),
				"held",
				{ at: now + i, reason: "alt", matches: [] },
				null,
				now
			);
		expect(await listHolds(G)).toHaveLength(HOLDS_MAX);
		await settleSubmission(
			G,
			A,
			"held",
			{ at: now + HOLDS_MAX, reason: "alt", matches: [] },
			null,
			now
		);
		const holds = await listHolds(G);
		expect(holds).toHaveLength(HOLDS_MAX);
		expect(holds[0][0]).toBe(A);
		expect(await holdOf("400000000000000000")).toBeNull();
		expect(await holdOf("400000000000000001")).not.toBeNull();
	});
});

describe("daily counts", () => {
	beforeEach(async () => {
		resetTables();
		await initTables({ db: new Memory() } as never, ["verifyTable"]);
	});

	test("each outcome and each decision is counted on its UTC day, never an id", async () => {
		const now = Date.UTC(2026, 11, 10, 12);
		for (const outcome of [
			"verified",
			"verified",
			"held",
			"kicked",
			"banned",
			"vpn",
			"not_member",
			"disabled",
			"bot"
		] as const)
			await settleSubmission(G, A, outcome, null, null, now);
		await settleDecision(G, A, "approved", now);
		await settleDecision(G, A, "kicked", now);
		await settleDecision(G, A, "banned", now);
		const stats = await readStats(G);
		expect(stats.days).toEqual({
			"20261210": {
				verified: 2,
				held: 1,
				kicked: 2,
				banned: 2,
				vpn: 1,
				approved: 1
			}
		});
		expect(JSON.stringify(stats)).not.toContain(A);
	});

	test("90 days are kept", async () => {
		const first = Date.UTC(2026, 0, 1, 12);
		await settleSubmission(G, A, "verified", null, null, first);
		await settleSubmission(G, A, "verified", null, null, first + 89 * DAY);
		expect(Object.keys((await readStats(G)).days)).toEqual([
			"20260101",
			dayOf(first + 89 * DAY)
		]);
		await settleSubmission(G, A, "verified", null, null, first + 90 * DAY);
		expect(Object.keys((await readStats(G)).days)).toEqual([
			dayOf(first + 89 * DAY),
			dayOf(first + 90 * DAY)
		]);
	});
});

describe("forgetting a member", () => {
	beforeEach(async () => {
		resetTables();
		await initTables({ db: new Memory() } as never, ["verifyTable"]);
	});

	test("their id leaves the others' holds (matches, banned marks) and the records sharing their prints", async () => {
		const s = server({ config: { evasionAction: "hold" } });
		for (const id of [A, B, C]) s.member(id);
		await s.submit(A);
		await s.submit(B);
		await banEvent.run(s.client, { guild: { id: G }, user: { id: A } });
		await s.submit(C);
		expect(await holdOf(C)).toMatchObject({
			matches: [A, B],
			banned: [A]
		});
		expect(await forgetMember(G, A)).toBe(true);
		expect((await holdOf(B))?.matches).toEqual([]);
		const c = (await holdOf(C))!;
		expect(c.matches).toEqual([B]);
		expect(c.banned).toBeUndefined();
		expect((await verifyTable.get(`M_${G}_${B}`)) as object).toMatchObject({
			matches: []
		});
		expect((await verifyTable.get(`M_${G}_${C}`)) as object).toMatchObject({
			matches: [B]
		});
		expect(
			Object.keys(
				(
					(await verifyTable.get(`P_${G}_${HOME}`)) as {
						accounts: object;
					}
				).accounts
			).sort()
		).toEqual([B, C].sort());
		// Nothing about A anywhere it can be reached.
		expect(JSON.stringify(await verifyTable.get(heldKey(G)))).not.toContain(
			A
		);
	});

	test("empty day lists go and leave the index; shared days stay", async () => {
		const now = Date.UTC(2026, 11, 10, 12);
		await recordVerification(G, A, HOME, now - 2 * DAY, 90);
		await recordVerification(G, A, PHONE, now, 90);
		await recordVerification(G, B, PHONE, now, 90);
		expect(await forgetMember(G, A)).toBe(true);
		expect(await verifyTable.get(dayKey(G, "20261208"))).toBeNull();
		expect(await verifyTable.get(dayKey(G, "20261210"))).toEqual([B]);
		expect(await verifyTable.get(indexKey(G))).toEqual({
			days: ["20261210"]
		});
		expect(await forgetMember(G, B)).toBe(true);
		expect(await verifyTable.get(indexKey(G))).toBeNull();
	});
});
