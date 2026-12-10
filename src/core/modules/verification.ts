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
	type Client,
	type Guild,
	type GuildMember
} from "discord.js";

import type { DatabaseStructure } from "../../../types/database_structure.js";
import type { GatewayLink } from "../../../types/gateway_link.js";
import type { LanguageData } from "../../../types/languageData.js";
import { verifyTable } from "../database/tables.js";
import { type LogCardOptions, type LogKind, sendLogCard } from "./logCard.js";
import { buildCard, cardPayload } from "./uiCard.js";

type VerifyConfig = DatabaseStructure.VerifyConfig;
type VerifyPrint = DatabaseStructure.VerifyPrint;
type VerifyMember = DatabaseStructure.VerifyMember;
type VerifyIndex = DatabaseStructure.VerifyIndex;
type VerifyStatus = DatabaseStructure.VerifyStatus;
type VerifyAction = DatabaseStructure.VerifyAction;

const DAY = 86_400_000;
export const RETENTION_MIN = 30;
export const RETENTION_MAX = 365;
export const RETENTION_DEFAULT = 90;
export const PRINT_RE = /^[a-f0-9]{64}$/;
/** The log card lists this many matching accounts at most. */
const MATCHES_SHOWN = 10;
export const VERIFY_ACCENT = 0x38bdf8;
const OFFICIAL_VERIFY_URL = "https://verify.ihorizon.org";

export const printKey = (guildId: string, print: string) =>
	`P_${guildId}_${print}`;
export const memberKey = (guildId: string, userId: string) =>
	`M_${guildId}_${userId}`;
export const dayKey = (guildId: string, day: string) => `D_${guildId}_${day}`;
export const indexKey = (guildId: string) => `I_${guildId}`;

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

async function dropFromPrint(guildId: string, print: string, userId: string) {
	const key = printKey(guildId, print);
	const doc = (await verifyTable.get(key)) as VerifyPrint | null;
	if (!doc?.accounts?.[userId]) return;
	delete doc.accounts[userId];
	if (Object.keys(doc.accounts).length) await verifyTable.set(key, doc);
	else await verifyTable.delete(key);
}

/** Erases the days older than the retention (their members, unless they verified again since). */
async function purgeExpired(guildId: string, now: number, retention: number) {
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
			if (!member || member.day !== day) continue;
			await dropFromPrint(guildId, member.print, userId);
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
		if (previous && previous.print !== print)
			await dropFromPrint(guildId, previous.print, userId);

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

/** A member was banned (or unbanned): their print marks every account that shares it. */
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
		const key = printKey(guildId, member.print);
		const doc = (await verifyTable.get(key)) as VerifyPrint | null;
		const entry = doc?.accounts?.[userId];
		if (!doc || !entry) return false;
		if (banned) entry.banned = now;
		else delete entry.banned;
		await verifyTable.set(key, doc);
		return true;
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
 * Erases what is kept about a member. Asked by the member themselves, a
 * banned member's print stays until it expires (`kept`): erasing it would let
 * them back in with another account. The staff (`force`) erase everything.
 */
export function forgetMember(
	guildId: string,
	userId: string,
	force = false
): Promise<GatewayLink.VerifyForgetAck> {
	return inGuild(guildId, async () => {
		const member = await readMember(guildId, userId);
		if (!member) return { erased: false, kept: false };
		const doc = (await verifyTable.get(
			printKey(guildId, member.print)
		)) as VerifyPrint | null;
		if (!force && doc?.accounts?.[userId]?.banned)
			return { erased: false, kept: true };
		await dropFromPrint(guildId, member.print, userId);
		await verifyTable.delete(memberKey(guildId, userId));
		return { erased: true, kept: false };
	});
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
					await verifyTable.delete(printKey(guildId, member.print));
					await verifyTable.delete(memberKey(guildId, userId));
				}
			}
			await verifyTable.delete(dayKey(guildId, day));
		}
		await verifyTable.delete(indexKey(guildId));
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

/** Gives the verified role (and takes the "unverified" one): true when the member holds it now. */
export async function giveVerifiedRole(
	member: GuildMember,
	config: VerifyConfig,
	reason: string
): Promise<boolean> {
	const role = config.roleId
		? member.guild.roles.cache.get(config.roleId)
		: undefined;
	if (!role) return false;
	if (!member.roles.cache.has(role.id)) {
		if (!role.editable) return false;
		const ok = await member.roles
			.add(role, reason)
			.then(() => true)
			.catch(() => false);
		if (!ok) return false;
	}
	const remove = config.removeRoleId
		? member.guild.roles.cache.get(config.removeRoleId)
		: undefined;
	if (remove?.editable && member.roles.cache.has(remove.id))
		await member.roles.remove(remove, reason).catch(() => null);
	return true;
}

export type Outcome = GatewayLink.VerifyAck["status"];

export interface LogDetails {
	userId: string;
	username: string;
	createdAt: number;
	status: VerifyStatus;
	outcome: Outcome | "approved" | "kicked_by_staff" | "banned_by_staff";
	matches: string[];
	banned: string[];
	authRestore: boolean;
	/** Who decided, from the card's buttons. */
	decidedBy?: string;
}

const KIND: Record<VerifyStatus, LogKind> = {
	verified: "success",
	approved: "success",
	alt: "edit",
	evasion: "danger"
};

/** Buttons the staff decide with, on a held member's card. */
export function decisionRow(lang: LanguageData, userId: string) {
	return new ActionRowBuilder<ButtonBuilder>().addComponents(
		new ButtonBuilder()
			.setCustomId(`verify-decide%approve%${userId}`)
			.setStyle(ButtonStyle.Success)
			.setLabel(lang.verify_button_approve),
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
		kind:
			d.outcome === "approved"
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
				value: lang[`verify_outcome_${d.outcome}`]
			},
			d.authRestore && {
				label: lang.verify_log_authrestore,
				value: lang.verify_log_authrestore_saved
			}
		],
		blocks: [
			shown.length
				? `**${lang.verify_log_matches}**\n${shown.join("\n")}`
				: null,
			decided
		],
		rows:
			d.outcome === "held" && !d.decidedBy
				? [decisionRow(lang, d.userId)]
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

export async function sendVerifyLog(
	guild: Guild,
	config: VerifyConfig,
	lang: LanguageData,
	d: LogDetails
) {
	const channel = await logChannelOf(guild, config);
	if (channel) await sendLogCard(channel, verifyLogOptions(lang, d));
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
	const { judgement, status } = await recordVerification(
		guild.id,
		member.id,
		event.print,
		Date.now(),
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
	let roleGiven = false;
	if (action === "allow") {
		roleGiven = await giveVerifiedRole(
			member,
			config,
			lang.verify_reason_verified
		);
		outcome = "verified";
	} else if (action === "kick" && member.kickable) {
		outcome = await member
			.kick(reason)
			.then(() => "kicked" as const)
			.catch(() => "held" as const);
	} else if (action === "ban" && member.bannable) {
		outcome = await guild.members
			.ban(member, { reason })
			.then(() => "banned" as const)
			.catch(() => "held" as const);
	}

	await sendVerifyLog(guild, config, lang, {
		userId: member.id,
		username: member.user.username,
		createdAt: member.user.createdTimestamp,
		status,
		outcome,
		matches: judgement.matches,
		banned: judgement.banned,
		authRestore: event.authRestore
	});
	return { status: outcome, roleGiven };
}

/** "Erase my data" from the page (gateway event guild.verify.forget). */
export function handleVerifyForget(
	event: GatewayLink.VerifyForgetEvent
): Promise<GatewayLink.VerifyForgetAck> {
	return forgetMember(event.guildId, event.userId);
}

/** The server's verification settings, as /verify setup shows them. */
export function verifyConfigCard(
	client: Client,
	lang: LanguageData,
	config: VerifyConfig
) {
	const emojis = client.iHorizon_Emojis;
	const action = (a: VerifyAction) => lang[`verify_action_${a}`];
	const on = !!config.enabled && !!config.roleId;
	return buildCard({
		accent: on ? VERIFY_ACCENT : 0x80848e,
		emoji: emojis.AuthRestore_Shield,
		title: lang.verify_setup_title,
		description: on ? lang.verify_setup_on : lang.verify_setup_off,
		fields: [
			{
				label: lang.verify_field_role,
				value: config.roleId ? `<@&${config.roleId}>` : lang.var_none
			},
			config.removeRoleId
				? {
						label: lang.verify_field_remove_role,
						value: `<@&${config.removeRoleId}>`
					}
				: null,
			{
				label: lang.verify_field_log,
				value: config.logChannelId
					? `<#${config.logChannelId}>`
					: lang.var_none
			},
			{
				label: lang.verify_field_alt,
				value: action(altActionOf(config))
			},
			{
				label: lang.verify_field_evasion,
				value: action(evasionActionOf(config))
			},
			{
				label: lang.verify_field_retention,
				value: lang.verify_retention_value.replace(
					"${dayCount}",
					String(retentionDays(config))
				)
			},
			{
				label: lang.verify_field_authrestore,
				value: config.authRestore ? lang.var_yes : lang.var_no
			},
			{
				label: lang.verify_field_panel,
				value: config.panel
					? `<#${config.panel.channelId}>`
					: lang.verify_panel_missing
			}
		]
	});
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
