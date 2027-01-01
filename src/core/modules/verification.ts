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

import {
	ActionRowBuilder,
	ButtonBuilder,
	ButtonStyle,
	escapeMarkdown,
	type Message,
	PermissionFlagsBits,
	SnowflakeUtil,
	type Client,
	type Guild,
	type GuildMember
} from "discord.js";

import type { DatabaseStructure } from "../../../types/database_structure.js";
import type { GatewayLink } from "../../../types/gateway_link.js";
import type { LanguageData } from "../../../types/languageData.js";
import { authRestoreTable, verifyTable } from "../database/tables.js";
import logger from "../logger.js";
import { DANGEROUS_FLAGS } from "./dangerousPermissions.js";
import { type LogCardOptions, type LogKind, sendLogCard } from "./logCard.js";
import { buildCard, cardPayload } from "./uiCard.js";
import { notifyAppeal } from "./appealServer.js";

type VerifyConfig = DatabaseStructure.VerifyConfig;
type VerifyPrint = DatabaseStructure.VerifyPrint;
type VerifyMember = DatabaseStructure.VerifyMember;
type VerifyIndex = DatabaseStructure.VerifyIndex;
type VerifyStatus = DatabaseStructure.VerifyStatus;
type VerifyAction = DatabaseStructure.VerifyAction;
type VerifyHold = DatabaseStructure.VerifyHold;
type VerifyHoldReason = DatabaseStructure.VerifyHoldReason;
type VerifyHeldIndex = DatabaseStructure.VerifyHeldIndex;
type VerifyStats = DatabaseStructure.VerifyStats;
type VerifyStatsDay = DatabaseStructure.VerifyStatsDay;

const DAY = 86_400_000;
export const RETENTION_MIN = 30;
export const RETENTION_MAX = 365;
export const RETENTION_DEFAULT = 365;
export const PRINT_RE = /^[a-f0-9]{64}$/;
/** Connections kept per member besides the last one. */
const OLDER_MAX = 20;
/** The log card lists this many matching accounts at most (a hold keeps as many). */
const MATCHES_SHOWN = 10;
/** Members waiting for the staff per server: past it, the oldest holds go. */
export const HOLDS_MAX = 500;
/** Log cards with buttons kept per hold (one per verification that held it). */
export const HOLD_CARDS_MAX = 5;
/** Days of counts kept in S_. */
export const STATS_DAYS = 90;
export const VERIFY_ACCENT = 0x38bdf8;
const OFFICIAL_VERIFY_URL = "https://verify.ihorizon.org";

export const printKey = (guildId: string, print: string) =>
	`P_${guildId}_${print}`;
export const memberKey = (guildId: string, userId: string) =>
	`M_${guildId}_${userId}`;
export const dayKey = (guildId: string, day: string) => `D_${guildId}_${day}`;
export const indexKey = (guildId: string) => `I_${guildId}`;
export const heldKey = (guildId: string) => `H_${guildId}`;
export const statsKey = (guildId: string) => `S_${guildId}`;

/** UTC day of a moment, YYYYMMDD. */
export const dayOf = (ms: number) =>
	new Date(ms).toISOString().slice(0, 10).replaceAll("-", "");

export function retentionDays(config?: VerifyConfig | null): number {
	const n = Math.round(Number(config?.retentionDays));
	return Number.isFinite(n) && n >= RETENTION_MIN && n <= RETENTION_MAX
		? n
		: RETENTION_DEFAULT;
}

export const altActionOf = (config?: VerifyConfig | null): VerifyAction =>
	config?.altAction ?? "hold";
export const evasionActionOf = (config?: VerifyConfig | null): VerifyAction =>
	config?.evasionAction ?? "ban";
export const vpnActionOf = (
	config?: VerifyConfig | null
): NonNullable<VerifyConfig["vpnAction"]> => config?.vpnAction ?? "refuse";
const NETWORKS: GatewayLink.VerifyNetwork[] = [
	"tor",
	"vpn",
	"relay",
	"hosting"
];
/** The shared network of a verification, if the gateway found one. */
export const networkOf = (
	event: Pick<GatewayLink.VerifySubmittedEvent, "network">
): GatewayLink.VerifyNetwork | null =>
	event.network && NETWORKS.includes(event.network) ? event.network : null;

export async function getVerifyConfig(
	client: Client,
	guildId: string
): Promise<VerifyConfig | null> {
	return (await client.db.get(
		`${guildId}.GUILD.VERIFY`
	)) as VerifyConfig | null;
}

// One change at a time per server: a shard owns its servers, so this is
// enough to keep a print's accounts and the day lists consistent.
const queues = new Map<string, Promise<unknown>>();
function inGuild<T>(guildId: string, fn: () => Promise<T>): Promise<T> {
	const previous = queues.get(guildId) ?? Promise.resolve();
	const next = previous.then(fn, fn);
	const settled = next.catch(() => undefined);
	queues.set(guildId, settled);
	void settled.finally(() => {
		if (queues.get(guildId) === settled) queues.delete(guildId);
	});
	return next;
}

export interface Judgement {
	verdict: "clear" | "alt" | "evasion";
	/** Other accounts verified with the same print within the retention. */
	matches: string[];
	/** Those of them banned from the server. */
	banned: string[];
}

/** Compares a member with the accounts already seen with the same print. */
export function judge(
	print: VerifyPrint | null,
	userId: string,
	since: number
): Judgement {
	const others = Object.entries(print?.accounts ?? {}).filter(
		([id, a]) => id !== userId && a.at >= since
	);
	const matches = others.map(([id]) => id);
	const banned = others.filter(([, a]) => !!a.banned).map(([id]) => id);
	return {
		verdict: banned.length ? "evasion" : matches.length ? "alt" : "clear",
		matches,
		banned
	};
}

/** The member's status after a verification: an approval holds until a banned account shows up. */
export function statusOf(
	judgement: Judgement,
	previous: VerifyMember | null
): VerifyStatus {
	if (judgement.verdict === "evasion") return "evasion";
	if (previous?.status === "approved") return "approved";
	return judgement.verdict === "alt" ? "alt" : "verified";
}

/** Takes a member off a print. Returns the other accounts of that print. */
async function dropFromPrint(
	guildId: string,
	print: string,
	userId: string
): Promise<string[]> {
	const key = printKey(guildId, print);
	const doc = (await verifyTable.get(key)) as VerifyPrint | null;
	const others = Object.keys(doc?.accounts ?? {}).filter(
		(id) => id !== userId
	);
	if (!doc?.accounts?.[userId]) return others;
	delete doc.accounts[userId];
	if (others.length) await verifyTable.set(key, doc);
	else await verifyTable.delete(key);
	return others;
}

/** Every print kept about a member: the last one, then the older ones. */
const printsOf = (member: VerifyMember) => [
	member.print,
	...(member.older ?? []).map((o) => o.print)
];

/* ------------------------- held members (H_) -------------------------- */

// Read and written inside `inGuild` only (the *Now helpers), so a decision, a
// verification and a leave never overwrite each other's change.

// Whether a server has holds, as this process last read or wrote H_: a leave
// or a ban on a server with none reads nothing. Every H_ write of a server
// goes through this shard, so it stays right; the TTL only covers another
// process writing (a restart overlapping the old one). Never derived from
// GUILD.VERIFY: holds stay when the verification is turned off.
const HELD_KNOWN_MS = 60 * 60 * 1000;
const heldKnown = new Map<string, { any: boolean; at: number }>();

/**
 * Notes what H_ holds. `queued`: read or written inside `inGuild`, so in
 * order with every write. A read outside the queue may be older than a
 * write finishing meanwhile: it only ever says "has holds" (a wrong yes
 * costs a read, a wrong no would skip a leave for an hour).
 */
function noteHeld(
	guildId: string,
	doc: VerifyHeldIndex | null,
	queued: boolean
) {
	const any = !!doc?.members && Object.keys(doc.members).length > 0;
	if (queued || any) heldKnown.set(guildId, { any, at: Date.now() });
}

/** False only when the server is known to have no hold (read or written within the hour). */
async function mayHaveHolds(guildId: string): Promise<boolean> {
	const known = heldKnown.get(guildId);
	if (known && Date.now() - known.at < HELD_KNOWN_MS) return known.any;
	const held = await inGuild(guildId, () => readHeldNow(guildId));
	return Object.keys(held.members).length > 0;
}

async function readHeldNow(guildId: string): Promise<VerifyHeldIndex> {
	const doc = (await verifyTable.get(
		heldKey(guildId)
	)) as VerifyHeldIndex | null;
	noteHeld(guildId, doc, true);
	return {
		members:
			doc?.members && typeof doc.members === "object"
				? { ...doc.members }
				: {}
	};
}

async function writeHeldNow(guildId: string, held: VerifyHeldIndex) {
	if (Object.keys(held.members).length)
		await verifyTable.set(heldKey(guildId), held);
	else await verifyTable.delete(heldKey(guildId));
	noteHeld(guildId, held, true);
}

async function dropHoldNow(
	guildId: string,
	userId: string
): Promise<VerifyHold | null> {
	const held = await readHeldNow(guildId);
	const hold = held.members[userId];
	if (!hold) return null;
	delete held.members[userId];
	await writeHeldNow(guildId, held);
	return hold;
}

/** What a verification holds, before its log card is known. */
export type NewHold = Omit<VerifyHold, "cards">;

async function holdNow(
	guildId: string,
	userId: string,
	hold: NewHold,
	card: VerifyHold["cards"][number] | null
) {
	const held = await readHeldNow(guildId);
	const cards = [
		...(held.members[userId]?.cards ?? []),
		...(card ? [card] : [])
	].slice(-HOLD_CARDS_MAX);
	delete held.members[userId];
	held.members[userId] = { ...hold, cards };
	const ids = Object.keys(held.members);
	if (ids.length > HOLDS_MAX) {
		const oldest = ids
			.filter((id) => id !== userId)
			.sort((a, b) => held.members[a].at - held.members[b].at)
			.slice(0, ids.length - HOLDS_MAX);
		for (const id of oldest) delete held.members[id];
		logger.warn(
			`[Verify] ${oldest.length} oldest hold(s) dropped on ${guildId}: more than ${HOLDS_MAX} members wait for the staff`
		);
	}
	await writeHeldNow(guildId, held);
}

/** Holds older than `since` go (the member stays without the role). */
async function purgeHoldsNow(guildId: string, since: number) {
	const held = await readHeldNow(guildId);
	const old = Object.keys(held.members).filter(
		(id) => !(held.members[id].at >= since)
	);
	if (!old.length) return;
	for (const id of old) delete held.members[id];
	await writeHeldNow(guildId, held);
}

/** One member's hold (no queue: a read). */
export async function readHold(
	guildId: string,
	userId: string
): Promise<VerifyHold | null> {
	const doc = (await verifyTable.get(
		heldKey(guildId)
	)) as VerifyHeldIndex | null;
	noteHeld(guildId, doc, false);
	return doc?.members?.[userId] ?? null;
}

/** Every member waiting for the staff, newest first. */
export async function listHolds(
	guildId: string
): Promise<[string, VerifyHold][]> {
	const doc = (await verifyTable.get(
		heldKey(guildId)
	)) as VerifyHeldIndex | null;
	noteHeld(guildId, doc, false);
	return Object.entries(doc?.members ?? {}).sort(
		([, a], [, b]) => b.at - a.at
	);
}

/** Drops a member's hold (they left, were banned…). Returns it, or null. */
export async function dropHold(
	guildId: string,
	userId: string
): Promise<VerifyHold | null> {
	// Most leaves happen on servers where nobody is held: no read for them.
	if (!(await mayHaveHolds(guildId))) return null;
	return inGuild(guildId, () => dropHoldNow(guildId, userId));
}

/* ---------------------------- counts (S_) ----------------------------- */

export type VerifyStatKey = keyof VerifyStatsDay;
export const STAT_KEYS: VerifyStatKey[] = [
	"verified",
	"held",
	"kicked",
	"banned",
	"vpn",
	"approved"
];

export const emptyStatsDay = (): VerifyStatsDay => ({
	verified: 0,
	held: 0,
	kicked: 0,
	banned: 0,
	vpn: 0,
	approved: 0
});

/** A stored day, whatever was written: every key, numbers only. */
export function statsDayOf(raw: unknown): VerifyStatsDay {
	const day = emptyStatsDay();
	const doc = (raw ?? {}) as Record<string, unknown>;
	for (const key of STAT_KEYS) {
		const n = Number(doc[key]);
		if (Number.isFinite(n) && n > 0) day[key] = Math.floor(n);
	}
	return day;
}

async function countNow(guildId: string, key: VerifyStatKey, now: number) {
	const doc = (await verifyTable.get(
		statsKey(guildId)
	)) as VerifyStats | null;
	const days: VerifyStats["days"] =
		doc?.days && typeof doc.days === "object" ? { ...doc.days } : {};
	const today = dayOf(now);
	const day = statsDayOf(days[today]);
	day[key]++;
	days[today] = day;
	const first = dayOf(now - (STATS_DAYS - 1) * DAY);
	for (const d of Object.keys(days)) if (d < first) delete days[d];
	await verifyTable.set(statsKey(guildId), { days });
}

export async function readStats(guildId: string): Promise<VerifyStats> {
	const doc = (await verifyTable.get(
		statsKey(guildId)
	)) as VerifyStats | null;
	return { days: doc?.days && typeof doc.days === "object" ? doc.days : {} };
}

/** What a verification's outcome counts as. */
const OUTCOME_STAT: Partial<
	Record<GatewayLink.VerifyAck["status"], VerifyStatKey>
> = {
	verified: "verified",
	held: "held",
	kicked: "kicked",
	banned: "banned",
	vpn: "vpn"
};

/**
 * After a verification: its count, then its hold. Held: the hold is kept
 * (replaced, its earlier cards kept). Let in or out (verified, kicked,
 * banned): the hold goes. A VPN refusal keeps it: nothing was decided.
 */
export function settleSubmission(
	guildId: string,
	userId: string,
	outcome: GatewayLink.VerifyAck["status"],
	hold: NewHold | null,
	card: VerifyHold["cards"][number] | null,
	now = Date.now()
): Promise<void> {
	return inGuild(guildId, async () => {
		const stat = OUTCOME_STAT[outcome];
		if (stat) await countNow(guildId, stat, now);
		if (outcome === "held" && hold)
			await holdNow(guildId, userId, hold, card);
		else if (
			outcome === "verified" ||
			outcome === "kicked" ||
			outcome === "banned"
		)
			await dropHoldNow(guildId, userId);
	});
}

/** After a staff decision: the hold goes, the decision is counted. */
export function settleDecision(
	guildId: string,
	userId: string,
	stat: "approved" | "kicked" | "banned",
	now = Date.now()
): Promise<VerifyHold | null> {
	return inGuild(guildId, async () => {
		const hold = await dropHoldNow(guildId, userId);
		await countNow(guildId, stat, now);
		return hold;
	});
}

/** Erases the days older than the retention (their members, unless they verified again since), and the holds as old. */
async function purgeExpired(guildId: string, now: number, retention: number) {
	await purgeHoldsNow(guildId, now - retention * DAY);
	const index = (await verifyTable.get(
		indexKey(guildId)
	)) as VerifyIndex | null;
	const limit = dayOf(now - retention * DAY);
	const old = (index?.days ?? []).filter((d) => d < limit);
	if (!index || !old.length) return 0;
	let erased = 0;
	for (const day of old) {
		const ids = ((await verifyTable.get(dayKey(guildId, day))) ??
			[]) as string[];
		for (const userId of ids) {
			const member = (await verifyTable.get(
				memberKey(guildId, userId)
			)) as VerifyMember | null;
			if (!member) continue;
			if (member.day !== day) {
				// Verified again since: only the prints of that day go.
				const gone = member.older?.filter((o) => dayOf(o.at) <= day);
				if (!gone?.length) continue;
				for (const o of gone)
					await dropFromPrint(guildId, o.print, userId);
				await verifyTable.set(memberKey(guildId, userId), {
					...member,
					older: member.older?.filter((o) => !gone.includes(o))
				});
				continue;
			}
			for (const print of printsOf(member))
				await dropFromPrint(guildId, print, userId);
			await verifyTable.delete(memberKey(guildId, userId));
			erased++;
		}
		await verifyTable.delete(dayKey(guildId, day));
	}
	const days = index.days.filter((d) => d >= limit);
	if (days.length) await verifyTable.set(indexKey(guildId), { days });
	else await verifyTable.delete(indexKey(guildId));
	return erased;
}

export interface Recorded {
	judgement: Judgement;
	status: VerifyStatus;
	previous: VerifyMember | null;
}

/** Stores a verification and judges it against the server's other accounts. */
export function recordVerification(
	guildId: string,
	userId: string,
	print: string,
	now: number,
	retention: number
): Promise<Recorded> {
	return inGuild(guildId, async () => {
		await purgeExpired(guildId, now, retention);
		const previous = (await verifyTable.get(
			memberKey(guildId, userId)
		)) as VerifyMember | null;
		// The earlier connections stay until they expire: dropping them would let
		// an alternate account in after verifying once more from another network.
		const older = (previous?.older ?? []).filter((o) => o.print !== print);
		if (previous && previous.print !== print)
			older.unshift({ print: previous.print, at: previous.at });
		for (const o of older.splice(OLDER_MAX))
			await dropFromPrint(guildId, o.print, userId);

		const key = printKey(guildId, print);
		const doc = ((await verifyTable.get(key)) as VerifyPrint | null) ?? {
			accounts: {}
		};
		doc.accounts ??= {};
		const judgement = judge(doc, userId, now - retention * DAY);
		const banned = doc.accounts[userId]?.banned;
		doc.accounts[userId] = banned ? { at: now, banned } : { at: now };
		await verifyTable.set(key, doc);

		const status = statusOf(judgement, previous);
		const day = dayOf(now);
		const member: VerifyMember = {
			print,
			at: now,
			day,
			status,
			matches: judgement.matches
		};
		if (older.length) member.older = older;
		if (status === "approved" && previous?.approvedBy)
			member.approvedBy = previous.approvedBy;
		await verifyTable.set(memberKey(guildId, userId), member);

		const list = ((await verifyTable.get(dayKey(guildId, day))) ??
			[]) as string[];
		if (!list.includes(userId))
			await verifyTable.set(dayKey(guildId, day), [...list, userId]);
		const index = ((await verifyTable.get(
			indexKey(guildId)
		)) as VerifyIndex | null) ?? { days: [] };
		if (!index.days.includes(day)) {
			index.days = [...index.days, day].sort();
			await verifyTable.set(indexKey(guildId), index);
		}
		return { judgement, status, previous };
	});
}

/** A member was banned (or unbanned): their prints mark every account that shares them. */
export function markBanned(
	guildId: string,
	userId: string,
	banned: boolean,
	now = Date.now()
): Promise<boolean> {
	return inGuild(guildId, async () => {
		const member = (await verifyTable.get(
			memberKey(guildId, userId)
		)) as VerifyMember | null;
		if (!member) return false;
		let marked = false;
		for (const print of printsOf(member)) {
			const key = printKey(guildId, print);
			const doc = (await verifyTable.get(key)) as VerifyPrint | null;
			const entry = doc?.accounts?.[userId];
			if (!doc || !entry) continue;
			if (banned) entry.banned = now;
			else delete entry.banned;
			await verifyTable.set(key, doc);
			marked = true;
		}
		return marked;
	});
}

export function readMember(
	guildId: string,
	userId: string
): Promise<VerifyMember | null> {
	return verifyTable.get(
		memberKey(guildId, userId)
	) as Promise<VerifyMember | null>;
}

/** The staff let a held member in. */
export function approveMember(
	guildId: string,
	userId: string,
	actorId: string
): Promise<VerifyMember | null> {
	return inGuild(guildId, async () => {
		const member = await readMember(guildId, userId);
		if (!member) return null;
		const next: VerifyMember = {
			...member,
			status: "approved",
			approvedBy: actorId
		};
		await verifyTable.set(memberKey(guildId, userId), next);
		return next;
	});
}

/**
 * Erases what is kept about a member: the staff only (/verify forget). Members
 * can't do it themselves: they would erase their print, then let another
 * account in. Otherwise it goes by itself after the retention.
 */
export function forgetMember(
	guildId: string,
	userId: string
): Promise<boolean> {
	return inGuild(guildId, async () => {
		// Their hold, and their id in the others' holds (matches, banned marks).
		const held = await readHeldNow(guildId);
		let erased = false;
		for (const [id, hold] of Object.entries(held.members)) {
			if (id === userId) {
				delete held.members[id];
				erased = true;
				continue;
			}
			if (
				!hold.matches?.includes(userId) &&
				!hold.banned?.includes(userId)
			)
				continue;
			const next: VerifyHold = {
				...hold,
				matches: (hold.matches ?? []).filter((m) => m !== userId)
			};
			const banned = hold.banned?.filter((b) => b !== userId) ?? [];
			if (banned.length) next.banned = banned;
			else delete next.banned;
			held.members[id] = next;
			erased = true;
		}
		if (erased) await writeHeldNow(guildId, held);

		const member = await readMember(guildId, userId);
		if (!member) return erased;
		// The accounts sharing their prints list them in their matches. An
		// account that matched them through a print they no longer have (expired
		// or past the 20 kept) can't be found without reading every record: its
		// matches keep the id until its own record expires.
		const sharing = new Set<string>();
		for (const print of printsOf(member))
			for (const id of await dropFromPrint(guildId, print, userId))
				sharing.add(id);
		for (const id of sharing) {
			const other = await readMember(guildId, id);
			if (!other?.matches?.includes(userId)) continue;
			await verifyTable.set(memberKey(guildId, id), {
				...other,
				matches: other.matches.filter((m) => m !== userId)
			});
		}
		const index = (await verifyTable.get(
			indexKey(guildId)
		)) as VerifyIndex | null;
		const emptied: string[] = [];
		for (const day of index?.days ?? []) {
			const ids = ((await verifyTable.get(dayKey(guildId, day))) ??
				[]) as string[];
			if (!ids.includes(userId)) continue;
			const rest = ids.filter((id) => id !== userId);
			if (rest.length) await verifyTable.set(dayKey(guildId, day), rest);
			else {
				// An empty list would stay in the index until the retention ends.
				await verifyTable.delete(dayKey(guildId, day));
				emptied.push(day);
			}
		}
		if (index && emptied.length) {
			const days = index.days.filter((d) => !emptied.includes(d));
			if (days.length) await verifyTable.set(indexKey(guildId), { days });
			else await verifyTable.delete(indexKey(guildId));
		}
		await verifyTable.delete(memberKey(guildId, userId));
		return true;
	});
}

/**
 * Erases what is past the retention on every server of this shard, run at boot
 * then once a day: a server where nobody verifies anymore keeps nothing longer.
 */
export async function sweepExpired(
	client: Client,
	now = Date.now()
): Promise<number> {
	let erased = 0;
	for (const guildId of [...client.guilds.cache.keys()]) {
		try {
			// A server where only shared networks were held has no index.
			if (
				!(await verifyTable.get(indexKey(guildId))) &&
				!(await mayHaveHolds(guildId))
			)
				continue;
			const retention = retentionDays(
				await getVerifyConfig(client, guildId)
			);
			erased += await inGuild(guildId, () =>
				purgeExpired(guildId, now, retention)
			);
		} catch (err) {
			logger.err("Verification retention sweep failed:", err);
		}
	}
	return erased;
}

/** Everything of a server, when the bot leaves it. */
export function deleteGuildVerify(guildId: string): Promise<void> {
	return inGuild(guildId, async () => {
		const index = (await verifyTable.get(
			indexKey(guildId)
		)) as VerifyIndex | null;
		for (const day of index?.days ?? []) {
			const ids = ((await verifyTable.get(dayKey(guildId, day))) ??
				[]) as string[];
			for (const userId of ids) {
				const member = await readMember(guildId, userId);
				if (member) {
					for (const print of printsOf(member))
						await verifyTable.delete(printKey(guildId, print));
					await verifyTable.delete(memberKey(guildId, userId));
				}
			}
			await verifyTable.delete(dayKey(guildId, day));
		}
		await verifyTable.delete(indexKey(guildId));
		await verifyTable.delete(heldKey(guildId));
		heldKnown.delete(guildId);
		await verifyTable.delete(statsKey(guildId));
	});
}

/** The verification page of a server, or null when this bot has none. */
export function verifyUrl(client: Client, guildId: string): string | null {
	const configured = (client.config?.api?.verifyUrl || "").trim();
	const official =
		client.version?.env === "production" && !!client.config?.api?.apiToken;
	const base = (configured || (official ? OFFICIAL_VERIFY_URL : "")).replace(
		/\/+$/,
		""
	);
	return /^https?:\/\//.test(base) ? `${base}/${guildId}` : null;
}

/** Why the bot can't give a role. */
export type RoleProblem =
	| "missing" // deleted, or never chosen
	| "unmanageable" // @everyone, or managed by an integration
	| "dangerous" // moderator permissions: every verified member would get them
	| "permission" // the bot lacks Manage Roles
	| "position" // at or above the bot's highest role
	| "failed"; // Discord refused

/**
 * What stops the bot from giving a role, or null when it can (`given` false:
 * the role is only taken away, its permissions don't matter).
 */
export function roleProblem(
	guild: Guild,
	roleId: string | null | undefined,
	given = true
): RoleProblem | null {
	const role = roleId ? guild.roles.cache.get(roleId) : undefined;
	if (!role) return "missing";
	if (role.managed || role.id === guild.id) return "unmanageable";
	if (given && role.permissions.any(DANGEROUS_FLAGS)) return "dangerous";
	if (role.editable) return null;
	return guild.members.me?.permissions.has(PermissionFlagsBits.ManageRoles)
		? "position"
		: "permission";
}

/** The problem in words, with how to fix it. */
export const roleProblemText = (
	lang: LanguageData,
	problem: RoleProblem,
	roleId: string | null | undefined
) =>
	(problem === "unmanageable"
		? lang.verify_setup_role_unmanageable
		: lang[`verify_role_${problem}`]
	).replace("${role}", `<@&${roleId}>`);

/** The same, for the dashboard (its errors are English, never translated). */
export const ROLE_PROBLEM_WHY: Record<RoleProblem, string> = {
	missing: "that role no longer exists",
	unmanageable: "that role is managed by an integration",
	dangerous:
		"it has moderator permissions, every verified member would get them",
	permission: "the bot lacks the Manage Roles permission",
	position: "move the bot's role above it in Server Settings > Roles",
	failed: "Discord refused"
};

/**
 * Gives the verified role (and takes the "unverified" one). Null when the
 * member holds it now, else why not: never report a role that isn't there.
 */
export async function giveVerifiedRole(
	member: GuildMember,
	config: VerifyConfig,
	reason: string
): Promise<RoleProblem | null> {
	const { guild } = member;
	const roleId = config.roleId ?? "";
	if (!member.roles.cache.has(roleId)) {
		const problem = roleProblem(guild, roleId);
		if (problem) return problem;
		try {
			await member.roles.add(guild.roles.cache.get(roleId)!, reason);
		} catch (err) {
			logger.warn(
				`[Verify] role ${roleId} not given on ${guild.id}: ${String(err)}`
			);
			return "failed";
		}
	}
	const remove =
		config.removeRoleId && config.removeRoleId !== roleId
			? guild.roles.cache.get(config.removeRoleId)
			: undefined;
	if (remove?.editable && member.roles.cache.has(remove.id))
		await member.roles.remove(remove, reason).catch(() => null);
	return null;
}

export type Outcome = GatewayLink.VerifyAck["status"];

export interface LogDetails {
	userId: string;
	username: string;
	createdAt: number;
	/** "network": from a shared network, nothing compared. */
	status: VerifyStatus | "network";
	outcome: Outcome | "approved" | "kicked_by_staff" | "banned_by_staff";
	matches: string[];
	banned: string[];
	authRestore: boolean;
	/** Who decided, from the card's buttons. */
	decidedBy?: string;
	network?: GatewayLink.VerifyNetwork | null;
	/** Accepted, but the role could not be given: held until the staff fix it. */
	roleProblem?: RoleProblem | null;
	roleId?: string | null;
}

/** The card's title of a hold stored without it (written by an earlier version, or rebuilt from M_). */
function holdStatus(hold: NewHold): VerifyStatus | "network" {
	if (hold.status) return hold.status;
	if (hold.reason === "network" || hold.network) return "network";
	if (hold.reason === "evasion" || hold.banned?.length) return "evasion";
	return hold.reason === "role" ? "verified" : "alt";
}

/** What a held member's log card shows (the staff's buttons included). */
export function holdLogDetails(
	userId: string,
	username: string,
	hold: NewHold,
	roleId?: string | null
): LogDetails {
	return {
		userId,
		username,
		createdAt: SnowflakeUtil.timestampFrom(userId),
		status: holdStatus(hold),
		outcome: "held",
		matches: hold.matches ?? [],
		banned: hold.banned ?? [],
		authRestore: !!hold.authRestore,
		network: hold.network ?? null,
		roleProblem:
			hold.reason === "role" ? (hold.roleProblem ?? "failed") : null,
		roleId
	};
}

/** The audit log reason of a kick or a ban: the hold's own (evasion, alt, network). */
export function holdActionReason(lang: LanguageData, hold: NewHold): string {
	switch (hold.reason) {
		case "evasion":
			return lang.verify_reason_evasion;
		case "alt":
			return lang.verify_reason_alt;
		case "network":
			return lang.verify_reason_network;
		case "role":
			return lang.verify_reason_refused;
		default:
			return holdStatus(hold) === "evasion"
				? lang.verify_reason_evasion
				: lang.verify_reason_alt;
	}
}

/** A hold for a member stored before holds were (or a cap-dropped one): rebuilt from M_. */
export function holdFromRecord(record: VerifyMember | null): NewHold {
	const status = record?.status;
	const reason: VerifyHoldReason =
		status === "evasion"
			? "evasion"
			: status === "alt"
				? "alt"
				: record
					? "role"
					: "network";
	return {
		at: record?.at ?? Date.now(),
		reason,
		matches: (record?.matches ?? []).slice(0, MATCHES_SHOWN),
		status: status ?? "network"
	};
}

/** The matches a hold keeps: banned accounts first, 10 at most. */
function heldMatches(judgement: Judgement) {
	const matches = [
		...judgement.banned,
		...judgement.matches.filter((id) => !judgement.banned.includes(id))
	].slice(0, MATCHES_SHOWN);
	return {
		matches,
		banned: judgement.banned.filter((id) => matches.includes(id))
	};
}

const KIND: Record<VerifyStatus | "network", LogKind> = {
	verified: "success",
	approved: "success",
	alt: "edit",
	evasion: "danger",
	network: "edit"
};

/** Buttons the staff decide with, on a held member's card (`approveOnly`: nothing is held against them). */
export function decisionRow(
	lang: LanguageData,
	userId: string,
	approveOnly = false
) {
	const row = new ActionRowBuilder<ButtonBuilder>().addComponents(
		new ButtonBuilder()
			.setCustomId(`verify-decide%approve%${userId}`)
			.setStyle(ButtonStyle.Success)
			.setLabel(lang.verify_button_approve)
	);
	if (approveOnly) return row;
	return row.addComponents(
		new ButtonBuilder()
			.setCustomId(`verify-decide%kick%${userId}`)
			.setStyle(ButtonStyle.Secondary)
			.setLabel(lang.verify_button_kick),
		new ButtonBuilder()
			.setCustomId(`verify-decide%ban%${userId}`)
			.setStyle(ButtonStyle.Danger)
			.setLabel(lang.verify_button_ban)
	);
}

/** The log card of a verification (also drawn again once the staff decided). */
export function verifyLogOptions(
	lang: LanguageData,
	d: LogDetails
): LogCardOptions {
	const shown = d.matches.slice(0, MATCHES_SHOWN).map((id) => {
		const mark = d.banned.includes(id)
			? ` (${lang.verify_log_banned})`
			: "";
		return `<@${id}> \`${id}\`${mark}`;
	});
	const more = d.matches.length - shown.length;
	if (more > 0)
		shown.push(
			lang.verify_log_more.replace("${accountCount}", String(more))
		);
	const decided = d.decidedBy
		? lang.verify_log_decided_by.replace("${author}", `<@${d.decidedBy}>`)
		: null;
	return {
		kind: d.roleProblem
			? "danger"
			: d.outcome === "approved"
				? "success"
				: d.outcome === "kicked_by_staff" ||
					  d.outcome === "banned_by_staff"
					? "danger"
					: KIND[d.status],
		title: lang[`verify_log_title_${d.status}`],
		description: lang.verify_log_member
			.replace("${member}", `<@${d.userId}>`)
			.replace("${username}", d.username)
			.replace("${memberId}", d.userId),
		fields: [
			{
				label: lang.verify_log_created,
				value: `<t:${Math.floor(d.createdAt / 1000)}:R>`
			},
			{
				label: lang.verify_log_outcome,
				value: d.roleProblem
					? lang.verify_outcome_no_role
					: lang[`verify_outcome_${d.outcome}`]
			},
			d.network
				? {
						label: lang.verify_log_network,
						value: lang[`verify_network_${d.network}`]
					}
				: null,
			d.authRestore && {
				label: lang.verify_log_authrestore,
				value: lang.verify_log_authrestore_saved
			}
		],
		blocks: [
			d.roleProblem
				? `${roleProblemText(lang, d.roleProblem, d.roleId)}\n${lang.verify_role_then_approve}`
				: null,
			shown.length
				? `**${lang.verify_log_matches}**\n${shown.join("\n")}`
				: null,
			decided
		],
		rows:
			d.outcome === "held" && !d.decidedBy
				? [decisionRow(lang, d.userId, !!d.roleProblem)]
				: undefined
	};
}

async function logChannelOf(guild: Guild, config: VerifyConfig) {
	if (!config.logChannelId) return null;
	return (
		guild.channels.cache.get(config.logChannelId) ??
		(await guild.channels.fetch(config.logChannelId).catch(() => null))
	);
}

/** The log card posted, or null (no log channel, or the bot can't post there). */
export async function sendVerifyLog(
	guild: Guild,
	config: VerifyConfig,
	lang: LanguageData,
	d: LogDetails
): Promise<Message | null> {
	const channel = await logChannelOf(guild, config);
	return channel ? sendLogCard(channel, verifyLogOptions(lang, d)) : null;
}

/**
 * The log channel and whether the bot can post its cards there (view, send,
 * embed links). Null when none is set: held members then alert nobody.
 */
export async function logChannelState(
	guild: Guild,
	config: VerifyConfig | null
): Promise<{ id: string; ok: boolean } | null> {
	if (!config?.logChannelId) return null;
	const channel = await logChannelOf(guild, config).catch(() => null);
	const me = guild.members.me;
	const perms =
		channel && me && "permissionsFor" in channel
			? channel.permissionsFor(me)
			: null;
	return {
		id: config.logChannelId,
		ok:
			!!perms?.has([
				PermissionFlagsBits.ViewChannel,
				PermissionFlagsBits.SendMessages,
				PermissionFlagsBits.EmbedLinks
			]) && !!channel?.isSendable()
	};
}

/** The verification panel: what it does, what is kept, and the button to the page. */
export function verifyPanelPayload(
	client: Client,
	guild: Guild,
	config: VerifyConfig,
	lang: LanguageData,
	url: string
) {
	const emojis = client.iHorizon_Emojis;
	const card = buildCard({
		accent: VERIFY_ACCENT,
		emoji: emojis.AuthRestore_Shield,
		title: lang.verify_panel_title,
		description: lang.verify_panel_desc.replace("${guild}", guild.name),
		blocks: [
			`${emojis.AuthRestore_Lock} ${lang.verify_panel_privacy.replace(
				"${dayCount}",
				String(retentionDays(config))
			)}`
		]
	});
	card.addActionRowComponents(
		new ActionRowBuilder<ButtonBuilder>().addComponents(
			new ButtonBuilder()
				.setStyle(ButtonStyle.Link)
				.setURL(url)
				.setLabel(lang.verify_panel_button)
				.setEmoji(emojis.AuthRestore_Verified)
		)
	);
	return cardPayload(card);
}

/**
 * Posts the panel in `channelId` (the old one is deleted) and stores it.
 * Throws a language key when it cannot.
 */
export async function sendVerifyPanel(
	client: Client,
	guild: Guild,
	channelId: string,
	lang: LanguageData
): Promise<{ channelId: string; messageId: string }> {
	const config = (await getVerifyConfig(client, guild.id)) ?? {};
	const url = verifyUrl(client, guild.id);
	if (!url) throw "verify_error_no_site";
	const channel =
		guild.channels.cache.get(channelId) ??
		(await guild.channels.fetch(channelId).catch(() => null));
	if (!channel?.isSendable()) throw "verify_error_channel";
	const message = await channel.send(
		verifyPanelPayload(client, guild, config, lang, url)
	);
	const old = config.panel;
	if (old && old.messageId !== message.id) {
		const oldChannel = guild.channels.cache.get(old.channelId);
		if (oldChannel?.isTextBased())
			await oldChannel.messages.delete(old.messageId).catch(() => null);
	}
	const panel = { channelId: channel.id, messageId: message.id };
	await client.db.set(`${guild.id}.GUILD.VERIFY.panel`, panel);
	await client.db.set(`${guild.id}.GUILD.VERIFY.channelId`, channel.id);
	return panel;
}

/**
 * The gateway saves for AuthRestore once it has this answer: only who was let
 * in or waits for the staff, never a banned, kicked or refused account.
 */
export const savedForAuthRestore = (
	event: Pick<GatewayLink.VerifySubmittedEvent, "authRestore">,
	outcome: Outcome
) => event.authRestore && (outcome === "verified" || outcome === "held");

/** A member verified on the page: judge, act, log (gateway event guild.verify.submitted). */
export async function handleVerifySubmitted(
	client: Client,
	event: GatewayLink.VerifySubmittedEvent
): Promise<GatewayLink.VerifyAck> {
	if (!PRINT_RE.test(event.print)) throw "invalid print";
	const guild = client.guilds.cache.get(event.guildId);
	const config = guild ? await getVerifyConfig(client, guild.id) : null;
	if (!guild || !config?.enabled || !config.roleId)
		return { status: "disabled", roleGiven: false };
	const member = await guild.members.fetch(event.userId).catch(() => null);
	if (!member) return { status: "not_member", roleGiven: false };
	if (member.user.bot) return { status: "bot", roleGiven: false };

	const lang = await client.func.getLanguageData(guild.id);
	const network = networkOf(event);
	if (network)
		return verifyFromNetwork(guild, config, lang, member, network, event);
	const now = Date.now();
	const { judgement, status } = await recordVerification(
		guild.id,
		member.id,
		event.print,
		now,
		retentionDays(config)
	);
	const action: VerifyAction =
		status === "evasion"
			? evasionActionOf(config)
			: status === "alt"
				? altActionOf(config)
				: "allow";
	const reason =
		status === "evasion"
			? lang.verify_reason_evasion
			: lang.verify_reason_alt;

	let outcome: Outcome = "held";
	let problem: RoleProblem | null = null;
	let why: VerifyHoldReason = status === "evasion" ? "evasion" : "alt";
	if (action === "allow") {
		problem = await giveVerifiedRole(
			member,
			config,
			lang.verify_reason_verified
		);
		// No role, no access: the page says the staff will look at it.
		outcome = problem ? "held" : "verified";
		why = "role";
	} else if (action === "kick" || action === "ban") {
		// The bot can't (role above it, permission missing): held instead.
		why = "action_failed";
		if (action === "kick" && member.kickable)
			outcome = await member
				.kick(reason)
				.then(() => "kicked" as const)
				.catch(() => "held" as const);
		else if (action === "ban" && member.bannable) {
			await notifyAppeal(guild, member.id, lang).catch(() => {});
			outcome = await guild.members
				.ban(member, { reason })
				.then(() => "banned" as const)
				.catch(() => "held" as const);
		}
	}

	const authRestore = savedForAuthRestore(event, outcome);
	const card = await sendVerifyLog(guild, config, lang, {
		userId: member.id,
		username: member.user.username,
		createdAt: member.user.createdTimestamp,
		status,
		outcome,
		matches: judgement.matches,
		banned: judgement.banned,
		authRestore,
		roleProblem: problem,
		roleId: config.roleId
	});
	await settleQuietly(
		guild.id,
		member.id,
		outcome,
		outcome === "held"
			? newHold(now, why, {
					...heldMatches(judgement),
					status,
					authRestore,
					roleProblem: problem
				})
			: null,
		card ? { channelId: card.channelId, messageId: card.id } : null,
		now
	);
	return { status: outcome, roleGiven: outcome === "verified" };
}

/**
 * After the action (role, kick, ban): its hold and its count. A failed write
 * is logged and the gateway still gets its answer, which tells the page what
 * already happened.
 */
async function settleQuietly(...args: Parameters<typeof settleSubmission>) {
	await settleSubmission(...args).catch((err) =>
		logger.err(
			`[Verify] verification of ${args[1]} on ${args[0]} not recorded:`,
			err
		)
	);
}

/** A hold without the keys it doesn't use (the database keeps no undefined). */
function newHold(
	at: number,
	reason: VerifyHoldReason,
	o: {
		matches?: string[];
		banned?: string[];
		status: VerifyStatus | "network";
		authRestore: boolean;
		roleProblem: RoleProblem | null;
		network?: GatewayLink.VerifyNetwork | null;
	}
): NewHold {
	const hold: NewHold = {
		at,
		reason,
		matches: o.matches ?? [],
		status: o.status
	};
	if (o.network) hold.network = o.network;
	if (reason === "role" && o.roleProblem) hold.roleProblem = o.roleProblem;
	if (o.banned?.length) hold.banned = o.banned;
	if (o.authRestore) hold.authRestore = true;
	return hold;
}

/**
 * From a shared network (Tor, VPN, Private Relay, hosting): its address is
 * shared by many people, so the print is neither compared nor kept, and the
 * server's vpnAction decides (refuse by default: the page asks to verify
 * again without the VPN).
 */
async function verifyFromNetwork(
	guild: Guild,
	config: VerifyConfig,
	lang: LanguageData,
	member: GuildMember,
	network: GatewayLink.VerifyNetwork,
	event: GatewayLink.VerifySubmittedEvent
): Promise<GatewayLink.VerifyAck> {
	const now = Date.now();
	const action = vpnActionOf(config);
	let outcome: Outcome = action === "refuse" ? "vpn" : "held";
	let problem: RoleProblem | null = null;
	if (action === "allow") {
		problem = await giveVerifiedRole(
			member,
			config,
			lang.verify_reason_verified
		);
		// No role, no access: the page says the staff will look at it.
		outcome = problem ? "held" : "verified";
	}
	const authRestore = savedForAuthRestore(event, outcome);
	const card = await sendVerifyLog(guild, config, lang, {
		userId: member.id,
		username: member.user.username,
		createdAt: member.user.createdTimestamp,
		status: "network",
		outcome,
		matches: [],
		banned: [],
		authRestore,
		roleProblem: problem,
		roleId: config.roleId,
		network
	});
	await settleQuietly(
		guild.id,
		member.id,
		outcome,
		outcome === "held"
			? newHold(now, problem ? "role" : "network", {
					status: "network",
					authRestore,
					roleProblem: problem,
					network
				})
			: null,
		card ? { channelId: card.channelId, messageId: card.id } : null,
		now
	);
	return { status: outcome, roleGiven: outcome === "verified" };
}

export type Decision = "approved" | "kicked" | "banned";

/**
 * DMs the member the staff's decision on their verification
 * (VerifyConfig.notifyMember, on by default). Send it before a kick or a ban:
 * the bot can no longer reach them once they share no server. Never throws.
 */
export async function notifyDecision(
	client: Client,
	guild: Guild,
	config: VerifyConfig | null,
	lang: LanguageData,
	userId: string,
	decision: Decision
): Promise<boolean> {
	if (config?.notifyMember === false) return false;
	const user = await client.users.fetch(userId).catch(() => null);
	if (!user || user.bot) return false;
	const approved = decision === "approved";
	const emojis = client.iHorizon_Emojis;
	const card = buildCard({
		accent: approved ? VERIFY_ACCENT : 0xed4245,
		emoji: approved
			? emojis.AuthRestore_Verified
			: emojis.AuthRestore_Cross,
		title: approved
			? lang.verify_dm_approved_title
			: lang.verify_dm_refused_title,
		description: lang[`verify_dm_${decision}_desc`].replace(
			"${guild}",
			escapeMarkdown(guild.name)
		)
	});
	if (approved)
		card.addActionRowComponents(
			new ActionRowBuilder<ButtonBuilder>().addComponents(
				new ButtonBuilder()
					.setStyle(ButtonStyle.Link)
					.setURL(`${client.version.discord.baseUrl}/channels/${guild.id}`)
					.setLabel(lang.verify_dm_open)
			)
		);
	return user
		.send(cardPayload(card))
		.then(() => true)
		.catch(() => false);
}

/** AuthRestore exists on the server (created by /authrestore set: a role to give). */
export async function authRestoreReady(guildId: string): Promise<boolean> {
	const roleId = await authRestoreTable
		.get(`${guildId}.config.roleId`)
		.catch(() => null);
	return typeof roleId === "string" && roleId.length > 0;
}

/** Draws the posted panel again (it shows how long prints are kept). */
export async function refreshVerifyPanel(
	client: Client,
	guild: Guild,
	lang: LanguageData
): Promise<void> {
	const config = await getVerifyConfig(client, guild.id);
	const url = verifyUrl(client, guild.id);
	if (!config?.panel || !url) return;
	const channel = guild.channels.cache.get(config.panel.channelId);
	if (!channel?.isTextBased()) return;
	const message = await channel.messages
		.fetch(config.panel.messageId)
		.catch(() => null);
	await message
		?.edit(verifyPanelPayload(client, guild, config, lang, url))
		.catch(() => null);
}
