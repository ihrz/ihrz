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
import { MessageFlags, PermissionFlagsBits } from "discord.js";
import enUS from "../../src/lang/en-US.ts";
import { Memory } from "../../src/core/database/driver/memory.ts";
import {
	initTables,
	resetTables,
	verifyTable
} from "../../src/core/database/tables.ts";
import {
	dayOf,
	handleVerifySubmitted,
	readHold,
	readMember,
	readStats,
	recordVerification,
	settleSubmission
} from "../../src/core/modules/verification.ts";
import {
	decideHeld,
	withoutDecisionButtons
} from "../../src/core/modules/verificationDecisions.ts";
import decideButton from "../../src/Interaction/Components/Buttons/verify-decide.ts";
import {
	G,
	json,
	LOG,
	OWNER,
	ROLE,
	world,
	type WorldOptions
} from "./world.ts";

// One decision path for the log card's buttons, /verify pending, /verify
// approve and the dashboard: who may decide, what the bot checks before
// anything happens, the DM's place, and every card of the hold drawn again.
const ALT = "300000000000000001";
const HELD = "300000000000000002";
const MOD = "300000000000000009";
const HOME = "a".repeat(64);
const MANAGE = PermissionFlagsBits.ManageRoles;
const KICK = PermissionFlagsBits.KickMembers;
const BAN = PermissionFlagsBits.BanMembers;

/** HELD shares ALT's connection and waits, with two log cards. */
async function heldServer(
	opts: WorldOptions & {
		held?: Parameters<ReturnType<typeof world>["member"]>[1];
	} = {}
) {
	const w = world(opts);
	w.member(ALT);
	w.member(HELD, opts.held);
	const submit = (userId: string, network: string | null = null) =>
		handleVerifySubmitted(w.client, {
			op: "event",
			id: "1",
			type: "guild.verify.submitted",
			guildId: G,
			userId,
			print: HOME,
			authRestore: true,
			network: network as never
		});
	await submit(ALT);
	await submit(HELD);
	await submit(HELD);
	const mod = w.member(MOD, { position: 10, perms: MANAGE | KICK | BAN });
	return { ...w, submit, mod };
}

const decidedCards = (w: { edits: { payload: unknown }[] }) =>
	w.edits.map((e) => json(e.payload));

describe("decideHeld", () => {
	beforeEach(async () => {
		resetTables();
		await initTables({ db: new Memory() } as never, ["verifyTable"]);
	});

	test("approve: the role, then the DM; the hold goes, it is counted, every card is drawn again", async () => {
		const s = await heldServer();
		const cards = (await readHold(G, HELD))!.cards;
		expect(cards).toHaveLength(2);
		s.journal.length = 0;
		const result = await decideHeld(
			s.guild,
			s.mod as never,
			HELD,
			"approve",
			"button"
		);
		expect(result).toMatchObject({
			ok: true,
			roleGiven: true,
			dmSent: true
		});
		expect(s.journal).toEqual([
			`role:+${ROLE}:${HELD}`,
			`dm:approved:${HELD}`
		]);
		expect(await readHold(G, HELD)).toBeNull();
		expect((await readMember(G, HELD))?.status).toBe("approved");
		expect((await readStats(G)).days[dayOf(Date.now())]?.approved).toBe(1);
		// Both cards: decided by the moderator, no button, the matches and AuthRestore kept.
		expect(s.edits.map((e) => e.id).sort()).toEqual(
			cards.map((c) => c.messageId).sort()
		);
		for (const card of decidedCards(s)) {
			expect(card).toContain(`<@${MOD}>`);
			expect(card).toContain(enUS.verify_outcome_approved);
			expect(card).toContain(`<@${ALT}>`);
			expect(card).toContain(enUS.verify_log_authrestore_saved);
			expect(card).not.toContain("verify-decide%");
		}
		expect(s.logs[0].description).toContain(enUS.verify_outcome_approved);
	});

	test("kick and ban: checked first, then the DM, then the action with the hold's own reason", async () => {
		const k = await heldServer();
		k.journal.length = 0;
		expect(
			await decideHeld(k.guild, k.mod as never, HELD, "kick", "button")
		).toMatchObject({ ok: true, dmSent: true });
		expect(k.journal).toEqual([
			`dm:refused:${HELD}`,
			`kick:${HELD}:${enUS.verify_reason_alt}`
		]);

		resetTables();
		await initTables({ db: new Memory() } as never, ["verifyTable"]);
		const b = await heldServer({ config: { vpnAction: "hold" } });
		b.member("300000000000000003");
		await b.submit("300000000000000003", "vpn");
		b.journal.length = 0;
		await decideHeld(
			b.guild,
			b.mod as never,
			"300000000000000003",
			"ban",
			"button"
		);
		expect(b.journal).toEqual([
			"dm:refused:300000000000000003",
			`ban:300000000000000003:${enUS.verify_reason_network}`
		]);
		expect((await readStats(G)).days[dayOf(Date.now())]?.banned).toBe(1);
	});

	test("the bot can't kick or ban: refused before any DM, the hold stays", async () => {
		for (const [decision, held] of [
			["kick", { kickable: false }],
			["ban", { bannable: false }]
		] as const) {
			resetTables();
			await initTables({ db: new Memory() } as never, ["verifyTable"]);
			const s = await heldServer({ held });
			s.journal.length = 0;
			expect(
				await decideHeld(
					s.guild,
					s.mod as never,
					HELD,
					decision,
					"button"
				)
			).toEqual({ ok: false, code: "bot_cannot" });
			expect(s.journal).toEqual([]);
			expect(await readHold(G, HELD)).not.toBeNull();
		}
	});

	test("rights: the permission (buttons), the member and the role below the actor, the owner exempt", async () => {
		const s = await heldServer();
		const weak = s.member("300000000000000008", {
			position: 10,
			perms: KICK
		});
		expect(
			await decideHeld(s.guild, weak as never, HELD, "approve", "button")
		).toEqual({ ok: false, code: "forbidden" });
		const low = s.member("300000000000000007", {
			position: 3,
			perms: MANAGE | KICK
		});
		// The verified role (5) is above them.
		expect(
			await decideHeld(s.guild, low as never, HELD, "approve", "button")
		).toEqual({ ok: false, code: "role_above", roleId: ROLE });
		s.members.get(HELD)!.roles.highest.position = 4;
		expect(
			await decideHeld(s.guild, low as never, HELD, "kick", "button")
		).toEqual({ ok: false, code: "above" });
		expect(s.journal.filter((j) => j.startsWith("dm:"))).toEqual([]);
		// discord.js gives the owner every permission; their place doesn't matter.
		const owner = s.member(OWNER, { position: 0, perms: KICK });
		expect(
			(await decideHeld(s.guild, owner as never, HELD, "kick", "button"))
				.ok
		).toBe(true);
	});

	test("the role can't be given: nothing is decided", async () => {
		const s = await heldServer();
		(
			s.guild as { roles: { cache: Map<string, { editable: boolean }> } }
		).roles.cache.get(ROLE)!.editable = false;
		s.journal.length = 0;
		expect(
			await decideHeld(
				s.guild,
				s.mod as never,
				HELD,
				"approve",
				"command"
			)
		).toEqual({ ok: false, code: "role_problem", problem: "position" });
		expect(s.journal).toEqual([]);
		expect(await readHold(G, HELD)).not.toBeNull();
	});

	test("the member left: approve and kick are refused and the hold goes; a ban by id still works", async () => {
		const s = await heldServer();
		s.members.delete(HELD);
		expect(
			await decideHeld(
				s.guild,
				s.mod as never,
				HELD,
				"approve",
				"dashboard"
			)
		).toEqual({ ok: false, code: "left" });
		expect(s.journal.filter((j) => j.startsWith("dm:"))).toEqual([]);
		expect(await readHold(G, HELD)).toBeNull();

		resetTables();
		await initTables({ db: new Memory() } as never, ["verifyTable"]);
		const b = await heldServer();
		b.members.delete(HELD);
		b.journal.length = 0;
		expect(
			(
				await decideHeld(
					b.guild,
					b.mod as never,
					HELD,
					"ban",
					"dashboard"
				)
			).ok
		).toBe(true);
		expect(b.journal).toEqual([
			`dm:refused:${HELD}`,
			`ban:${HELD}:${enUS.verify_reason_alt}`
		]);
	});

	test("nobody held: kick and ban refused; approve works on a stored alt; a decided card says so", async () => {
		const s = await heldServer();
		await decideHeld(s.guild, s.mod as never, HELD, "approve", "button");
		// The other card's button, pressed later: already decided (the member has the role).
		expect(
			await decideHeld(s.guild, s.mod as never, HELD, "kick", "button")
		).toEqual({ ok: false, code: "already_decided" });
		expect(
			await decideHeld(s.guild, s.mod as never, HELD, "kick", "dashboard")
		).toEqual({ ok: false, code: "not_held" });
		// ALT verified first: a record, no hold. /verify approve still approves it.
		expect(
			(
				await decideHeld(
					s.guild,
					s.mod as never,
					ALT,
					"approve",
					"command"
				)
			).ok
		).toBe(true);
		expect(
			await decideHeld(
				s.guild,
				s.mod as never,
				"300000000000000005",
				"approve",
				"command"
			)
		).toEqual({ ok: false, code: "not_held" });
	});

	test("a card's button without a hold: only an alt held before holds were kept is still decided", async () => {
		const legacy = async (
			opts: WorldOptions,
			record: "alt" | "verified" | null,
			hasRole = false
		) => {
			resetTables();
			await initTables({ db: new Memory() } as never, ["verifyTable"]);
			const s = world(opts);
			s.member(ALT);
			s.member(HELD, { hasRole });
			const mod = s.member(MOD, { position: 10, perms: MANAGE | BAN });
			if (record) {
				await recordVerification(G, ALT, HOME, Date.now(), 365);
				if (record === "alt")
					await recordVerification(G, HELD, HOME, Date.now(), 365);
				else
					await recordVerification(
						G,
						HELD,
						"c".repeat(64),
						Date.now(),
						365
					);
			}
			const result = await decideHeld(
				s.guild,
				mod as never,
				HELD,
				"ban",
				"button"
			);
			return { result, journal: s.journal };
		};
		// Held as an alt by an earlier version: still waiting, decided.
		const ok = await legacy({}, "alt");
		expect(ok.result.ok).toBe(true);
		expect(ok.journal).toContain(`ban:${HELD}:${enUS.verify_reason_alt}`);
		// Anyone else: already decided, nothing done.
		for (const [opts, record, hasRole] of [
			[{ config: { roleId: null } }, "alt", false],
			[{ config: { enabled: false } }, "alt", false],
			[{}, null, false], // forgotten, or never verified
			[{}, "verified", false], // nothing was held against them
			[{}, "alt", true] // approved: has the role
		] as const) {
			const r = await legacy(opts, record, hasRole);
			expect(r.result).toEqual({ ok: false, code: "already_decided" });
			expect(r.journal.filter((j) => !j.startsWith("role:"))).toEqual([]);
		}
	});

	test("approve: the role taken away must be below the actor too", async () => {
		const TAKEN = "500000000000000001";
		const s = await heldServer({
			config: { removeRoleId: TAKEN },
			roles: { [TAKEN]: 8 },
			held: { holds: [TAKEN] }
		});
		const low = s.member("300000000000000007", {
			position: 7,
			perms: MANAGE
		});
		s.journal.length = 0;
		expect(
			await decideHeld(s.guild, low as never, HELD, "approve", "button")
		).toEqual({ ok: false, code: "remove_role_above", roleId: TAKEN });
		expect(s.journal).toEqual([]);
		// Not held by the member: nothing is taken, nothing to check.
		s.members.get(HELD)!.roles.cache.delete(TAKEN);
		expect(
			(await decideHeld(s.guild, low as never, HELD, "approve", "button"))
				.ok
		).toBe(true);
	});

	test("buttons follow the /perm rules like the commands", async () => {
		const ROLE_MODS = "500000000000000002";
		// Granted to a role without Ban Members.
		const granted = await heldServer({
			utils: {
				PERMS: {
					"mod ban": { users: [], roles: [ROLE_MODS], level: null }
				}
			},
			roles: { [ROLE_MODS]: 9 }
		});
		// The rules read the owner list through the global client.
		(globalThis as { client?: unknown }).client = granted.client;
		const helper = granted.member("300000000000000006", {
			position: 10,
			holds: [ROLE_MODS]
		});
		expect(
			(
				await decideHeld(
					granted.guild,
					helper as never,
					HELD,
					"ban",
					"button"
				)
			).ok
		).toBe(true);

		resetTables();
		await initTables({ db: new Memory() } as never, ["verifyTable"]);
		// Restricted to someone else: Ban Members is not enough.
		const restricted = await heldServer({
			utils: {
				PERMS: {
					"mod ban": {
						users: ["300000000000000004"],
						roles: [],
						level: null
					}
				}
			}
		});
		(globalThis as { client?: unknown }).client = restricted.client;
		expect(
			await decideHeld(
				restricted.guild,
				restricted.mod as never,
				HELD,
				"ban",
				"button"
			)
		).toEqual({ ok: false, code: "forbidden" });
		// No rule: the native permission.
		expect(
			(
				await decideHeld(
					restricted.guild,
					restricted.mod as never,
					HELD,
					"kick",
					"button"
				)
			).ok
		).toBe(true);
	});

	test("once done on Discord, a failing database doesn't undo the answer", async () => {
		const s = await heldServer();
		const fail = async () => {
			throw new Error("database down");
		};
		(verifyTable as unknown as Record<string, unknown>).set = fail;
		(verifyTable as unknown as Record<string, unknown>).delete = fail;
		s.journal.length = 0;
		const result = await decideHeld(
			s.guild,
			s.mod as never,
			HELD,
			"kick",
			"dashboard"
		);
		expect(result).toMatchObject({ ok: true, decision: "kick" });
		expect(s.journal).toEqual([
			`dm:refused:${HELD}`,
			`kick:${HELD}:${enUS.verify_reason_alt}`
		]);
		// The other cards and the log still went out.
		expect(s.edits).toHaveLength(2);
		expect(s.logs).toHaveLength(1);
	});

	test("a verification's answer goes out even when its hold can't be written", async () => {
		const s = world();
		s.member(ALT);
		s.member(HELD);
		const submit = (userId: string) =>
			handleVerifySubmitted(s.client, {
				op: "event",
				id: "1",
				type: "guild.verify.submitted",
				guildId: G,
				userId,
				print: HOME,
				authRestore: false,
				network: null
			});
		await submit(ALT);
		const table = verifyTable as unknown as Record<
			string,
			(...a: unknown[]) => Promise<unknown>
		>;
		const set = table.set;
		table.set = async (key: unknown, value: unknown) => {
			if (/^[HS]_/.test(String(key))) throw new Error("database down");
			return set(key, value);
		};
		expect(await submit(HELD)).toEqual({
			status: "held",
			roleGiven: false
		});
		expect(await readHold(G, HELD)).toBeNull();
	});

	test("one decision at a time per member", async () => {
		const s = await heldServer();
		let release!: () => void;
		const member = s.members.get(HELD)!;
		const add = member.roles.add;
		member.roles.add = async (r) => {
			await new Promise<void>((resolve) => (release = resolve));
			return add(r);
		};
		const first = decideHeld(
			s.guild,
			s.mod as never,
			HELD,
			"approve",
			"button"
		);
		await Bun.sleep(5);
		expect(
			await decideHeld(s.guild, s.mod as never, HELD, "ban", "button")
		).toEqual({ ok: false, code: "busy" });
		release();
		expect((await first).ok).toBe(true);
	});
});

describe("the decision buttons", () => {
	beforeEach(async () => {
		resetTables();
		await initTables({ db: new Memory() } as never, ["verifyTable"]);
	});

	function click(
		s: Awaited<ReturnType<typeof heldServer>>,
		customId: string,
		messageId: string
	) {
		const calls: string[] = [];
		const replies: unknown[] = [];
		const message = s.message(messageId)!;
		const components = (
			s.posted.find((p) => p.id === messageId)!.payload as {
				components: { toJSON(): unknown }[];
			}
		).components;
		const interaction = {
			customId,
			guild: s.guild,
			guildId: G,
			member: s.mod,
			client: s.client,
			message: { ...message, components },
			deferUpdate: async () => void calls.push("defer"),
			editReply: async (p: unknown) => {
				calls.push("edit");
				replies.push(p);
			},
			followUp: async (p: { content: string }) =>
				void calls.push(`followUp:${p.content}`)
		};
		return {
			run: () => decideButton(interaction as never, enUS),
			calls,
			replies
		};
	}

	test("deferred first; this card is drawn by the interaction, the others by message", async () => {
		const s = await heldServer();
		const [first, second] = (await readHold(G, HELD))!.cards;
		const c = click(s, `verify-decide%approve%${HELD}`, first.messageId);
		await c.run();
		expect(c.calls).toEqual(["defer", "edit"]);
		expect(json(c.replies[0])).toContain(enUS.verify_outcome_approved);
		expect(s.edits.map((e) => e.id)).toEqual([second.messageId]);
	});

	test("already decided: the card loses its buttons, the clicker is told", async () => {
		const s = await heldServer();
		const [first, second] = (await readHold(G, HELD))!.cards;
		await decideHeld(s.guild, s.mod as never, HELD, "kick", "dashboard");
		const c = click(s, `verify-decide%ban%${HELD}`, first.messageId);
		await c.run();
		expect(c.calls).toEqual([
			"defer",
			"edit",
			`followUp:${enUS.verify_decide_already}`
		]);
		// Edited as a Components V2 message, or Discord refuses the edit.
		expect((c.replies[0] as { flags: number[] }).flags).toContain(
			MessageFlags.IsComponentsV2
		);
		const left = JSON.stringify(c.replies[0]);
		expect(left).not.toContain("verify-decide%");
		expect(left).toContain(enUS.verify_outcome_held);
		expect(second).toBeDefined();
	});

	test("a refusal is told, nothing is drawn", async () => {
		const s = await heldServer({ held: { kickable: false } });
		const [first] = (await readHold(G, HELD))!.cards;
		const c = click(s, `verify-decide%kick%${HELD}`, first.messageId);
		await c.run();
		expect(c.calls).toEqual([
			"defer",
			`followUp:${enUS.verify_decide_failed}`
		]);
	});

	test("only the decision rows are taken off a card", () => {
		const card = [
			{
				type: 17,
				components: [
					{ type: 10, content: "text" },
					{
						type: 1,
						components: [
							{
								type: 2,
								custom_id: `verify-decide%approve%${HELD}`
							}
						]
					},
					{
						type: 1,
						components: [
							{ type: 2, custom_id: "verify-pending-back" }
						]
					}
				]
			}
		];
		expect(withoutDecisionButtons(card)).toEqual([
			{
				type: 17,
				components: [
					{ type: 10, content: "text" },
					{
						type: 1,
						components: [
							{ type: 2, custom_id: "verify-pending-back" }
						]
					}
				]
			}
		]);
	});
});

// A member held again keeps every card the staff may still press.
describe("hold cards", () => {
	beforeEach(async () => {
		resetTables();
		await initTables({ db: new Memory() } as never, ["verifyTable"]);
	});

	test("each verification that holds adds its card, oldest first", async () => {
		await settleSubmission(
			G,
			HELD,
			"held",
			{ at: 1, reason: "alt", matches: [] },
			{ channelId: LOG, messageId: "1" }
		);
		await settleSubmission(
			G,
			HELD,
			"held",
			{ at: 2, reason: "alt", matches: [] },
			{ channelId: LOG, messageId: "2" }
		);
		expect(
			(await readHold(G, HELD))?.cards.map((c) => c.messageId)
		).toEqual(["1", "2"]);
	});
});
