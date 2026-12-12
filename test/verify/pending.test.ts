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
import { settleSubmission } from "../../src/core/modules/verification.ts";
import {
	PENDING_ID,
	PENDING_PAGE,
	pendingDecisionCard,
	pendingListCard
} from "../../src/core/modules/verificationDecisions.ts";
import { subCommand } from "../../src/Interaction/SlashCommands/security/!pending.ts";
import type { DatabaseStructure } from "../../types/database_structure.ts";
import { G, ROLE, world } from "./world.ts";

// /verify pending: the list of held members and the decision card it opens,
// valid in every language.
type Json = { type: number; components?: Json[]; [key: string]: unknown };
const walk = (nodes: Json[]): Json[] =>
	nodes.flatMap((n) => [n, ...walk(n.components ?? [])]);
const parts = (card: { toJSON(): unknown }) => walk([card.toJSON() as Json]);

const id = (n: number) => String(300000000000000000n + BigInt(n));
const HOLDS: [string, DatabaseStructure.VerifyHold][] = [
	["alt", { reason: "alt", matches: [id(90)], status: "alt" }],
	[
		"evasion",
		{
			reason: "evasion",
			matches: [id(91)],
			banned: [id(91)],
			status: "evasion"
		}
	],
	[
		"role",
		{
			reason: "role",
			matches: [],
			roleProblem: "position",
			status: "verified"
		}
	],
	[
		"network",
		{
			reason: "network",
			matches: [],
			network: "hosting",
			status: "network"
		}
	],
	[
		"action_failed",
		{ reason: "action_failed", matches: [id(92)], status: "alt" }
	]
].map(([, hold], i) => [
	id(i + 1),
	{ at: Date.UTC(2026, 11, 10) - i * 60_000, cards: [], ...(hold as object) }
]) as never;

describe("/verify pending cards", () => {
	test("the list and every decision card, in every language", async () => {
		const w = world();
		for (const [userId] of HOLDS.slice(0, 3)) w.member(userId);
		const many = Array.from({ length: 23 }, (_, i) => [
			id(100 + i),
			HOLDS[i % HOLDS.length][1]
		]) as typeof HOLDS;
		for await (const file of new Bun.Glob("*.ts").scan("src/lang")) {
			const lang = (await import(`../../src/lang/${file}`)).default;
			for (const [holds, page] of [
				[HOLDS, 0],
				[many, 2]
			] as const) {
				const card = pendingListCard(
					w.guild,
					lang,
					holds,
					page,
					"iHorizon",
					new Set([HOLDS[0][0]])
				);
				const all = parts(card);
				expect(all.length).toBeLessThanOrEqual(40);
				const text = JSON.stringify(all.filter((c) => c.type === 10));
				expect(text).not.toContain("undefined");
				expect(text.length).toBeLessThan(4000);
				expect(text).toContain(String(holds.length));
				const menu = all.find(
					(c) => c.custom_id === PENDING_ID.pick
				) as Json & {
					options: {
						label: string;
						description: string;
						value: string;
					}[];
				};
				const shown = holds.slice(
					page * PENDING_PAGE,
					(page + 1) * PENDING_PAGE
				);
				expect(menu.options.map((o) => o.value)).toEqual(
					shown.map(([u]) => u)
				);
				for (const o of menu.options) {
					expect(o.label.length).toBeLessThanOrEqual(100);
					expect(o.description.length).toBeLessThanOrEqual(100);
				}
				// Pages: Previous / Next only when there is more than one.
				expect(all.some((c) => c.custom_id === PENDING_ID.next)).toBe(
					holds.length > PENDING_PAGE
				);
			}
			// Everyone else left the server: said on their line.
			expect(
				JSON.stringify(
					parts(
						pendingListCard(
							w.guild,
							lang,
							HOLDS,
							0,
							null,
							new Set([HOLDS[0][0]])
						)
					)
				)
			).toContain(lang.verify_pending_left);
			for (const [userId, hold] of HOLDS) {
				const card = pendingDecisionCard(
					lang,
					userId,
					"alice",
					hold,
					ROLE,
					"iHorizon"
				);
				const all = parts(card);
				expect(all.length).toBeLessThanOrEqual(40);
				const ids = all.map((c) => c.custom_id).filter(Boolean);
				expect(ids).toContain(`verify-decide%approve%${userId}`);
				// A role problem: Approve only, like the log card.
				expect(ids.includes(`verify-decide%ban%${userId}`)).toBe(
					hold.reason !== "role"
				);
				expect(ids).toContain(PENDING_ID.back);
				expect(JSON.stringify(all)).not.toContain("undefined");
			}
		}
	});

	test("a list closed after 10 minutes keeps no menu", () => {
		const w = world();
		const all = parts(
			pendingListCard(w.guild, enUS, HOLDS, 0, null, null, true)
		);
		expect(all.some((c) => c.type === 1)).toBe(false);
		expect(JSON.stringify(all)).toContain(enUS.verify_pending_expired);
	});
});

describe("/verify pending", () => {
	beforeEach(async () => {
		resetTables();
		await initTables({ db: new Memory() } as never, ["verifyTable"]);
	});

	async function open() {
		const w = world();
		const author = w.member(id(50), {
			perms: PermissionFlagsBits.ManageRoles
		});
		let shown: { components: { toJSON(): Json }[] } | null = null;
		let onCollect!: (i: unknown) => Promise<void>;
		let filter!: (i: { customId: string }) => boolean;
		const client = w.client as unknown as Record<string, unknown>;
		(client.func as Record<string, unknown>).method = {
			interactionSend: async (_: unknown, p: typeof shown) => {
				shown = p;
				return {
					createMessageComponentCollector: (o: {
						filter: typeof filter;
					}) => {
						filter = o.filter;
						return {
							on: (event: string, fn: typeof onCollect) => {
								if (event === "collect") onCollect = fn;
							},
							resetTimer: () => undefined
						};
					}
				};
			}
		};
		const followUps: string[] = [];
		const run = () =>
			subCommand.run(
				w.client,
				{
					guild: w.guild,
					guildId: G,
					user: author.user,
					member: author
				} as never,
				enUS as never,
				undefined as never
			);
		const send = (customId: string, values?: string[]) =>
			onCollect({
				customId,
				values: values ?? [],
				user: author.user,
				isStringSelectMenu: () => !!values,
				update: async (p: typeof shown) => {
					shown = p;
				},
				followUp: async (p: { content: string }) =>
					void followUps.push(p.content)
			});
		return {
			w,
			run,
			send,
			followUps,
			text: () =>
				JSON.stringify(walk(shown!.components.map((c) => c.toJSON()))),
			accepts: (customId: string) => filter({ customId })
		};
	}

	test("nobody waiting: says so", async () => {
		const p = await open();
		await p.run();
		expect(p.text()).toContain(
			enUS.verify_pending_empty.replace("${emoji_Yes} ", "")
		);
	});

	test("the list, a member's card, back to the list; a member decided meanwhile is gone", async () => {
		const p = await open();
		for (const [userId, hold] of HOLDS)
			await settleSubmission(
				G,
				userId,
				"held",
				{ ...hold, cards: undefined } as never,
				null
			);
		await p.run();
		expect(p.text()).toContain(enUS.verify_hold_network);
		// The decision buttons are left to verify-decide.
		expect(p.accepts(`verify-decide%approve%${HOLDS[0][0]}`)).toBe(false);
		expect(p.accepts(PENDING_ID.pick)).toBe(true);
		await p.send(PENDING_ID.pick, [HOLDS[1][0]]);
		expect(p.text()).toContain(`verify-decide%ban%${HOLDS[1][0]}`);
		expect(p.text()).toContain(enUS.verify_log_title_evasion);
		await p.send(PENDING_ID.back);
		expect(p.text()).toContain(PENDING_ID.pick);
		await settleSubmission(G, HOLDS[2][0], "verified", null, null);
		await p.send(PENDING_ID.pick, [HOLDS[2][0]]);
		expect(p.followUps).toEqual([enUS.verify_decide_already]);
		expect(p.text()).not.toContain(`<@${HOLDS[2][0]}>`);
	});
});
