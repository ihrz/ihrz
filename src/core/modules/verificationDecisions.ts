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

// What the staff decide on a held member (`H_`, verification.ts): approve,
// kick or ban, from the log card's buttons, `/verify pending`, `/verify
// approve` and the dashboard actions. One path for all of them, so a
// decision always checks the same rights, DMs the member at the same moment,
// drops the hold, counts it and draws every card of the hold again.

import {
	ActionRowBuilder,
	ButtonBuilder,
	ButtonStyle,
	ComponentType,
	ContainerBuilder,
	type Guild,
	type GuildMember,
	type Message,
	MessageFlags,
	PermissionFlagsBits,
	SeparatorBuilder,
	StringSelectMenuBuilder,
	TextDisplayBuilder
} from "discord.js";

import type { DatabaseStructure } from "../../../types/database_structure.js";
import type { LanguageData } from "../../../types/languageData.js";
import {
	checkMemberCommandPermission,
	hasCommandPermissionRequirements
} from "../functions/permissonsCalculator.js";
import logger from "../logger.js";
import {
	buildLogCard,
	logCardPayload,
	type LogCardOptions
} from "./logCard.js";
import { buildCard, pageLabel } from "./uiCard.js";
import { notifyAppeal } from "./appealServer.js";
import {
	approveMember,
	getVerifyConfig,
	giveVerifiedRole,
	holdActionReason,
	holdFromRecord,
	holdLogDetails,
	type NewHold,
	notifyDecision,
	readHold,
	readMember,
	type RoleProblem,
	roleProblemText,
	settleDecision,
	dropHold,
	VERIFY_ACCENT,
	verifyLogOptions
} from "./verification.js";

type VerifyHold = DatabaseStructure.VerifyHold;

export type DecideAction = "approve" | "kick" | "ban";
/**
 * `button`: a card's button, the clicker's right is checked here (the same
 * rule as the commands: `/perm` rules, then the native permission).
 * `command` / `dashboard`: the command (or the action mirroring it) already
 * checked it.
 */
export type DecideSource = "button" | "command" | "dashboard";

/** The command each decision mirrors, and its native permission. */
export const DECIDE_COMMAND = {
	approve: "verify approve",
	kick: "mod kick",
	ban: "mod ban"
} as const;
export const DECIDE_PERMISSION = {
	approve: PermissionFlagsBits.ManageRoles,
	kick: PermissionFlagsBits.KickMembers,
	ban: PermissionFlagsBits.BanMembers
} as const;

/**
 * May the clicker decide, as `commandExecutor` and the dashboard's
 * `authorize` would let them run the mirrored command: a `/perm` rule they
 * pass grants it, a rule they don't pass refuses it, no rule leaves it to the
 * native permission.
 */
export async function mayDecide(
	actor: GuildMember,
	decision: DecideAction
): Promise<boolean> {
	const { allowed, permissionData } = await checkMemberCommandPermission(
		actor,
		DECIDE_COMMAND[decision]
	);
	if (allowed) return true;
	if (hasCommandPermissionRequirements(permissionData)) return false;
	return actor.permissions.has(DECIDE_PERMISSION[decision]);
}

const STAT = { approve: "approved", kick: "kicked", ban: "banned" } as const;
const OUTCOME = {
	approve: "approved",
	kick: "kicked_by_staff",
	ban: "banned_by_staff"
} as const;
const DM = { approve: "approved", kick: "kicked", ban: "banned" } as const;

export type DecideRefusal =
	| "forbidden" // the clicker lacks the decision's permission
	| "above" // the member is at or above the actor
	| "role_above" // approve: the verified role is at or above the actor
	| "remove_role_above" // approve: the role taken away is at or above the actor
	| "role_problem" // approve: the bot can't give the role (`problem`)
	| "bot_cannot" // the bot can't kick / ban this member
	| "left" // approve, kick: the member left (their hold is dropped)
	| "not_held" // nobody to decide on (approve: no record either)
	| "already_decided" // a card's button whose hold is gone
	| "busy" // another decision on this member is running
	| "failed"; // Discord refused

export type DecideResult =
	| {
			ok: true;
			decision: DecideAction;
			roleGiven: boolean;
			dmSent: boolean;
			/** The decided card (no buttons), for the caller's own message. */
			card: LogCardOptions;
	  }
	| {
			ok: false;
			code: DecideRefusal;
			problem?: RoleProblem;
			/** role_above, remove_role_above: the role in question. */
			roleId?: string;
	  };

const refuse = (
	code: DecideRefusal,
	extra: { problem?: RoleProblem; roleId?: string } = {}
): DecideResult => ({ ok: false, code, ...extra });

// One decision at a time per member: two staff clicking Approve and Ban.
const deciding = new Set<string>();

/**
 * Decides on a held member. Every check comes before anything is done (and
 * before any DM); the member is told after the role for an approval, before a
 * kick or a ban (the bot can't DM them afterwards). Then the hold goes, the
 * decision is counted, every card of the hold is drawn again (decided by,
 * no buttons) except `skipMessageId` (the caller's own message), and the
 * iHorizon logs get an entry.
 */
export async function decideHeld(
	guild: Guild,
	actor: GuildMember,
	userId: string,
	decision: DecideAction,
	source: DecideSource,
	opts: { skipMessageId?: string } = {}
): Promise<DecideResult> {
	if (source === "button" && !(await mayDecide(actor, decision)))
		return refuse("forbidden");
	const key = `${guild.id}:${userId}`;
	if (deciding.has(key)) return refuse("busy");
	deciding.add(key);
	try {
		return await decide(guild, actor, userId, decision, source, opts);
	} finally {
		deciding.delete(key);
	}
}

async function decide(
	guild: Guild,
	actor: GuildMember,
	userId: string,
	decision: DecideAction,
	source: DecideSource,
	opts: { skipMessageId?: string }
): Promise<DecideResult> {
	const client = guild.client;
	const config = await getVerifyConfig(client, guild.id);
	const lang = await client.func.getLanguageData(guild.id);
	const stored = await readHold(guild.id, userId);
	const record = await readMember(guild.id, userId);
	const member = await guild.members.fetch(userId).catch(() => null);
	const roleId = config?.roleId ?? null;

	let hold: NewHold & { cards?: VerifyHold["cards"] };
	if (stored) hold = stored;
	else {
		const waiting =
			source === "button"
				? heldBeforeHolds(config, record, member)
				: decision === "approve" && !!record;
		if (!waiting)
			return refuse(source === "button" ? "already_decided" : "not_held");
		hold = holdFromRecord(record);
	}

	const owner = guild.ownerId === actor.id;
	if (!member) {
		if (decision !== "ban") {
			if (stored) await dropHold(guild.id, userId);
			return refuse("left");
		}
		// Banned by id: they may come back with this account.
		if (!guild.members.me?.permissions.has(PermissionFlagsBits.BanMembers))
			return refuse("bot_cannot");
	} else {
		if (decision === "approve" && !owner) {
			// Like /verify panel's roles: the actor gives and takes away only
			// roles below their own.
			const highest = actor.roles.highest.position;
			const role = roleId ? guild.roles.cache.get(roleId) : undefined;
			if (role && role.position >= highest)
				return refuse("role_above", { roleId: role.id });
			const removed = config?.removeRoleId;
			const taken =
				removed && removed !== roleId && member.roles.cache.has(removed)
					? guild.roles.cache.get(removed)
					: undefined;
			if (taken && taken.position >= highest)
				return refuse("remove_role_above", { roleId: taken.id });
		}
		if (
			!owner &&
			member.roles.highest.position >= actor.roles.highest.position
		)
			return refuse("above");
		if (decision === "kick" && !member.kickable)
			return refuse("bot_cannot");
		if (decision === "ban" && !member.bannable) return refuse("bot_cannot");
	}

	let roleGiven = false;
	let dmSent = false;
	if (decision === "approve") {
		if (!config || !roleId)
			return refuse("role_problem", { problem: "missing" });
		const problem = await giveVerifiedRole(
			member!,
			config,
			lang.verify_reason_approved
		);
		// Nothing is decided without the role: the hold and its buttons stay.
		if (problem) return refuse("role_problem", { problem });
		roleGiven = true;
		// Nothing was held against a "verified" member: only the role was missing.
		if (record && record.status !== "verified")
			await approveMember(guild.id, userId, actor.id).catch((err) =>
				logger.err(
					`[Verify] approval of ${userId} on ${guild.id} not stored:`,
					err
				)
			);
		dmSent = await notifyDecision(
			client,
			guild,
			config,
			lang,
			userId,
			"approved"
		);
	} else {
		// Before the kick or the ban: afterwards the bot can no longer DM them.
		dmSent = await notifyDecision(
			client,
			guild,
			config,
			lang,
			userId,
			DM[decision]
		);
		const reason = holdActionReason(lang, hold);
		if (decision === "ban")
			await notifyAppeal(guild, userId, lang).catch(() => {});
		const done =
			decision === "kick"
				? await member!
						.kick(reason)
						.then(() => true)
						.catch(() => false)
				: await guild.members
						.ban(userId, { reason })
						.then(() => true)
						.catch(() => false);
		if (!done) return refuse("failed");
	}

	// Done on Discord: from here on a failure is logged, never reported as
	// a refused decision (the member already has the role, or is gone).
	const fault = (what: string) => (err: unknown) =>
		logger.err(
			`[Verify] ${decision} of ${userId} on ${guild.id}: ${what}`,
			err
		);
	await settleDecision(guild.id, userId, STAT[decision]).catch(
		fault("hold and count not updated")
	);
	const username =
		member?.user.username ??
		(await client.users.fetch(userId).catch(() => null))?.username ??
		userId;
	const card = verifyLogOptions(lang, {
		...holdLogDetails(userId, username, hold, roleId),
		outcome: OUTCOME[decision],
		decidedBy: actor.id,
		roleProblem: null
	});
	await redrawCards(
		guild,
		(hold.cards ?? []).filter((c) => c.messageId !== opts.skipMessageId),
		card
	).catch(fault("cards not drawn again"));
	await Promise.resolve(
		client.func.ihorizon_logs(
			{ guild },
			{
				title: lang.verify_decide_log_title,
				description: lang.verify_decide_log_desc
					.replace("${author}", actor.toString())
					.replace("${member}", `<@${userId}>`)
					.replace(
						"${decision}",
						lang[`verify_outcome_${OUTCOME[decision]}`]
					)
			}
		)
	).catch(fault("iHorizon log not sent"));
	return { ok: true, decision, roleGiven, dmSent, card };
}

/**
 * A card's button without a hold: still decidable only for a member held
 * before holds were stored (an alt or an evader on record, on the server
 * without the role, the verification on). Anyone else (forgotten, never
 * held, the verification off or without a role) was decided or never waited.
 */
function heldBeforeHolds(
	config: DatabaseStructure.VerifyConfig | null,
	record: DatabaseStructure.VerifyMember | null,
	member: GuildMember | null
): boolean {
	const roleId = config?.roleId;
	return (
		!!config?.enabled &&
		!!roleId &&
		!!member &&
		!member.roles.cache.has(roleId) &&
		(record?.status === "alt" || record?.status === "evasion")
	);
}

/** Every posted card of a hold, drawn again as decided (each keeps its own time). */
async function redrawCards(
	guild: Guild,
	cards: VerifyHold["cards"],
	card: LogCardOptions
) {
	if (!cards.length) return;
	const footer = await guild.client.func.displayBotName
		.footerBuilder(guild.id)
		.catch(() => null);
	for (const c of cards) {
		const channel = guild.channels.cache.get(c.channelId);
		if (!channel?.isTextBased()) continue;
		// Deleted by the staff: nothing to draw.
		const message = await channel.messages
			.fetch(c.messageId)
			.catch(() => null);
		// logCardPayload carries the Components V2 flag.
		await message
			?.edit(
				logCardPayload(
					{ ...card, timestamp: message.createdTimestamp },
					footer?.text ?? null
				) as never
			)
			.catch((err) =>
				logger.warn(
					`[Verify] card ${c.messageId} on ${guild.id} not drawn again: ${String(err)}`
				)
			);
	}
}

type ComponentJson = {
	type: number;
	custom_id?: string;
	components?: ComponentJson[];
	[key: string]: unknown;
};

const isDecisionRow = (c: ComponentJson) =>
	c.type === ComponentType.ActionRow &&
	(c.components ?? []).some((b) => b.custom_id?.startsWith("verify-decide%"));

/** A card's components without the staff's buttons, everything else kept as posted. */
export function withoutDecisionButtons(
	components: ComponentJson[]
): ComponentJson[] {
	return components
		.filter((c) => !isDecisionRow(c))
		.map((c) =>
			c.components && c.type !== ComponentType.ActionRow
				? { ...c, components: withoutDecisionButtons(c.components) }
				: c
		);
}

/** A posted card without its decision buttons: the edit payload (Components V2 flag, no pings). */
export const cardWithoutDecisionButtons = (message: Message) => ({
	components: withoutDecisionButtons(
		message.components.map((c) => c.toJSON() as ComponentJson)
	),
	flags: [MessageFlags.IsComponentsV2] as const,
	allowedMentions: { parse: [] as [] }
});

/** Why a decision was refused, for Discord. */
export function decideRefusalText(
	lang: LanguageData,
	result: { code: DecideRefusal; problem?: RoleProblem; roleId?: string },
	roleId?: string | null
): string {
	switch (result.code) {
		case "forbidden":
		case "above":
			return lang.verify_decide_forbidden;
		case "role_above":
			return lang.verify_decide_role_above.replace(
				"${role}",
				`<@&${result.roleId ?? roleId}>`
			);
		case "remove_role_above":
			return lang.verify_decide_remove_role_above.replace(
				"${role}",
				`<@&${result.roleId}>`
			);
		case "role_problem":
			return roleProblemText(lang, result.problem ?? "missing", roleId);
		case "left":
			return lang.verify_decide_left;
		case "not_held":
			return lang.verify_decide_not_held;
		case "already_decided":
			return lang.verify_decide_already;
		case "busy":
			return lang.verify_decide_busy;
		case "bot_cannot":
		case "failed":
			return lang.verify_decide_failed;
	}
}

/* ---------------------------- /verify pending --------------------------- */

export const PENDING_PAGE = 10;
export const PENDING_ID = {
	pick: "verify-pending-pick",
	previous: "verify-pending-previous",
	next: "verify-pending-next",
	back: "verify-pending-back"
} as const;

/** Why a member waits, in words. */
export const holdReasonText = (lang: LanguageData, hold: NewHold) =>
	lang[`verify_hold_${hold.reason}`] ?? lang.verify_hold_alt;

/**
 * Who of `ids` is on the server: the cache, then one request for the rest.
 * Null when Discord didn't answer (nobody is then marked as gone).
 */
export async function presentMembers(
	guild: Guild,
	ids: string[]
): Promise<Set<string> | null> {
	const present = new Set(ids.filter((id) => guild.members.cache.has(id)));
	const missing = ids.filter((id) => !present.has(id));
	try {
		// Discord takes 100 ids per request.
		for (let i = 0; i < missing.length; i += 100) {
			const found = await guild.members.fetch({
				user: missing.slice(i, i + 100)
			});
			for (const id of found.keys()) present.add(id);
		}
		return present;
	} catch {
		return null;
	}
}

const clip = (text: string, max = 100) =>
	text.length > max ? `${text.slice(0, max - 1)}…` : text;

/** A member's name for a menu: the cache only (the list never waits on Discord). */
export function cachedName(guild: Guild, userId: string): string {
	return (
		guild.members.cache.get(userId)?.user.username ??
		guild.client.users.cache.get(userId)?.username ??
		userId
	);
}

/**
 * The list of `/verify pending`: 10 per page, newest first, a menu to open
 * one of them. `present`: who is still on the server (null: unknown).
 */
export function pendingListCard(
	guild: Guild,
	lang: LanguageData,
	holds: [string, VerifyHold][],
	page: number,
	signature: string | null,
	present: Set<string> | null,
	ended = false
): ContainerBuilder {
	const pages = Math.max(1, Math.ceil(holds.length / PENDING_PAGE));
	const shown = holds.slice(page * PENDING_PAGE, (page + 1) * PENDING_PAGE);
	const lines = shown.map(([id, hold]) => {
		const details = [
			lang.verify_pending_since.replace(
				"${time}",
				`<t:${Math.floor(hold.at / 1000)}:R>`
			),
			hold.matches.length
				? lang.verify_pending_matches.replace(
						"${accountCount}",
						String(hold.matches.length)
					)
				: null,
			hold.network ? lang[`verify_network_${hold.network}`] : null,
			present && !present.has(id) ? lang.verify_pending_left : null
		].filter(Boolean);
		return `<@${id}> \`${id}\` · **${holdReasonText(lang, hold)}**\n-# ${details.join(" · ")}`;
	});
	const card = buildCard({
		accent: VERIFY_ACCENT,
		emoji: guild.client.iHorizon_Emojis.AuthRestore_Shield,
		title: lang.verify_pending_title,
		description: lang.verify_pending_count.replace(
			"${memberCount}",
			String(holds.length)
		),
		blocks: [lines.join("\n")]
	});
	if (!ended && shown.length) {
		card.addActionRowComponents(
			new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(
				new StringSelectMenuBuilder()
					.setCustomId(PENDING_ID.pick)
					.setPlaceholder(lang.verify_pending_pick)
					.addOptions(
						shown.map(([id, hold]) => ({
							value: id,
							label: clip(cachedName(guild, id)),
							description: clip(holdReasonText(lang, hold))
						}))
					)
			)
		);
		if (pages > 1)
			card.addActionRowComponents(
				new ActionRowBuilder<ButtonBuilder>().addComponents(
					new ButtonBuilder()
						.setCustomId(PENDING_ID.previous)
						.setLabel(lang.var_previous)
						.setStyle(ButtonStyle.Secondary)
						.setDisabled(page === 0),
					new ButtonBuilder()
						.setCustomId(PENDING_ID.next)
						.setLabel(lang.var_next)
						.setStyle(ButtonStyle.Secondary)
						.setDisabled(page >= pages - 1)
				)
			);
	}
	const foot = [
		ended ? lang.verify_pending_expired : null,
		signature,
		pages > 1 ? pageLabel(lang, page, pages) : null
	].filter(Boolean);
	if (foot.length) {
		card.addSeparatorComponents(new SeparatorBuilder());
		card.addTextDisplayComponents(
			new TextDisplayBuilder().setContent(`-# ${foot.join(" · ")}`)
		);
	}
	return card;
}

/** One held member from `/verify pending`: their log card, its buttons, and a way back. */
export function pendingDecisionCard(
	lang: LanguageData,
	userId: string,
	username: string,
	hold: VerifyHold,
	roleId: string | null | undefined,
	signature: string | null
): ContainerBuilder {
	const options = verifyLogOptions(
		lang,
		holdLogDetails(userId, username, hold, roleId)
	);
	return buildLogCard(
		{
			...options,
			timestamp: hold.at,
			rows: [
				...(options.rows ?? []),
				new ActionRowBuilder<ButtonBuilder>().addComponents(
					new ButtonBuilder()
						.setCustomId(PENDING_ID.back)
						.setLabel(lang.verify_pending_back)
						.setStyle(ButtonStyle.Secondary)
				)
			]
		},
		signature
	);
}
