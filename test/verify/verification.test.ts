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
	approveMember,
	dayKey,
	deleteGuildVerify,
	forgetMember,
	indexKey,
	judge,
	markBanned,
	memberKey,
	printKey,
	recordVerification,
	retentionDays
} from "../../src/core/modules/verification.ts";

// The anti-alt verification's storage: prints compared within one server, bans
// marking them, the retention, the right to erasure.
const G = "100000000000000000";
const OTHER_G = "200000000000000000";
const A = "300000000000000001";
const B = "300000000000000002";
const C = "300000000000000003";
const HOME = "a".repeat(64);
const PHONE = "b".repeat(64);
const DAY = 86_400_000;
const NOW = Date.UTC(2026, 11, 10, 12);

describe("anti-alt verification", () => {
	beforeEach(async () => {
		resetTables();
		await initTables({ db: new Memory() } as never, ["verifyTable"]);
	});

	test("one account is verified, a second one from the same address is an alt of it", async () => {
		const first = await recordVerification(G, A, HOME, NOW, 90);
		expect(first.status).toBe("verified");
		expect(first.judgement.matches).toEqual([]);
		const second = await recordVerification(G, B, HOME, NOW + 1000, 90);
		expect(second.status).toBe("alt");
		expect(second.judgement.matches).toEqual([A]);
		const elsewhere = await recordVerification(G, C, PHONE, NOW, 90);
		expect(elsewhere.status).toBe("verified");
	});

	test("a print never matches across servers", async () => {
		await recordVerification(OTHER_G, A, HOME, NOW, 90);
		expect((await recordVerification(G, B, HOME, NOW, 90)).status).toBe(
			"verified"
		);
	});

	test("verifying again is not a match with oneself", async () => {
		await recordVerification(G, A, HOME, NOW, 90);
		expect(
			(await recordVerification(G, A, HOME, NOW + DAY, 90)).status
		).toBe("verified");
	});

	test("a banned account turns its print into ban evasion, an unban lifts it", async () => {
		await recordVerification(G, A, HOME, NOW, 90);
		expect(await markBanned(G, A, true, NOW + 1)).toBe(true);
		const evader = await recordVerification(G, B, HOME, NOW + 2, 90);
		expect(evader.status).toBe("evasion");
		expect(evader.judgement.banned).toEqual([A]);
		await markBanned(G, A, false);
		expect((await recordVerification(G, C, HOME, NOW + 3, 90)).status).toBe(
			"alt"
		);
		expect(await markBanned(G, "999", true)).toBe(false);
	});

	test("prints older than the retention are erased and match no more", async () => {
		await recordVerification(G, A, HOME, NOW - 100 * DAY, 90);
		const later = await recordVerification(G, B, HOME, NOW, 90);
		expect(later.status).toBe("verified");
		expect(await verifyTable.get(memberKey(G, A))).toBeNull();
		expect(
			Object.keys(
				(
					(await verifyTable.get(printKey(G, HOME))) as {
						accounts: Record<string, unknown>;
					}
				).accounts
			)
		).toEqual([B]);
		const index = (await verifyTable.get(indexKey(G))) as {
			days: string[];
		};
		expect(index.days).toEqual(["20261210"]);
	});

	test("a member who verified again since an old day is kept", async () => {
		await recordVerification(G, A, HOME, NOW - 100 * DAY, 90);
		await recordVerification(G, A, HOME, NOW - DAY, 90);
		await recordVerification(G, C, PHONE, NOW, 90);
		expect(await verifyTable.get(memberKey(G, A))).not.toBeNull();
	});

	test("a new address leaves the old print", async () => {
		await recordVerification(G, A, HOME, NOW, 90);
		await recordVerification(G, A, PHONE, NOW + 1, 90);
		expect(await verifyTable.get(printKey(G, HOME))).toBeNull();
		expect((await recordVerification(G, B, HOME, NOW + 2, 90)).status).toBe(
			"verified"
		);
	});

	test("an approval holds when verifying again, not against a banned account", async () => {
		await recordVerification(G, A, HOME, NOW, 90);
		await recordVerification(G, B, HOME, NOW + 1, 90);
		const approved = await approveMember(G, B, C);
		expect(approved?.status).toBe("approved");
		expect(approved?.approvedBy).toBe(C);
		expect((await recordVerification(G, B, HOME, NOW + 2, 90)).status).toBe(
			"approved"
		);
		await markBanned(G, A, true, NOW + 3);
		expect((await recordVerification(G, B, HOME, NOW + 4, 90)).status).toBe(
			"evasion"
		);
	});

	test("erasure: a member is erased, a banned one keeps its print unless the staff erase it", async () => {
		await recordVerification(G, A, HOME, NOW, 90);
		await recordVerification(G, B, PHONE, NOW, 90);
		expect(await forgetMember(G, B)).toEqual({ erased: true, kept: false });
		expect(await verifyTable.get(memberKey(G, B))).toBeNull();
		expect(await verifyTable.get(printKey(G, PHONE))).toBeNull();
		await markBanned(G, A, true, NOW);
		expect(await forgetMember(G, A)).toEqual({ erased: false, kept: true });
		expect(await forgetMember(G, A, true)).toEqual({
			erased: true,
			kept: false
		});
		expect(await forgetMember(G, A)).toEqual({
			erased: false,
			kept: false
		});
	});

	test("leaving a server erases its prints, members and days, not another server's", async () => {
		await recordVerification(G, A, HOME, NOW, 90);
		await recordVerification(G, B, PHONE, NOW - DAY, 90);
		await recordVerification(OTHER_G, A, HOME, NOW, 90);
		await deleteGuildVerify(G);
		for (const key of [
			memberKey(G, A),
			memberKey(G, B),
			printKey(G, HOME),
			printKey(G, PHONE),
			dayKey(G, "20261210"),
			indexKey(G)
		])
			expect(await verifyTable.get(key)).toBeNull();
		expect(await verifyTable.get(memberKey(OTHER_G, A))).not.toBeNull();
	});

	test("judge only counts accounts within the retention; the retention is bounded", () => {
		const doc = {
			accounts: { [A]: { at: 10 }, [B]: { at: 100, banned: 101 } }
		};
		expect(judge(doc, C, 50)).toEqual({
			verdict: "evasion",
			matches: [B],
			banned: [B]
		});
		expect(judge(doc, C, 200).verdict).toBe("clear");
		expect(retentionDays({ retentionDays: 12 })).toBe(90);
		expect(retentionDays({ retentionDays: 30 })).toBe(30);
		expect(retentionDays({ retentionDays: 400 })).toBe(90);
		expect(retentionDays(null)).toBe(90);
	});
});
