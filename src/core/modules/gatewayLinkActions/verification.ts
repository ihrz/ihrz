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

// Dashboard actions of the anti-alt verification (`/verify …`): the members
// held for the staff, a member's record, the daily counts, and the staff's
// decisions. Decisions go through `decideHeld` (verificationDecisions.ts),
// the same path as the log card's buttons and `/verify pending`.

import { type Guild, PermissionFlagsBits } from "discord.js";

import type { DatabaseStructure } from "../../../../types/database_structure.js";
import {
	dayOf,
	emptyStatsDay,
	forgetMember,
	getVerifyConfig,
	listHolds,
	logChannelState,
	readHold,
	readMember,
	readStats,
	ROLE_PROBLEM_WHY,
	sendVerifyPanel,
	STAT_KEYS,
	statsDayOf
} from "../verification.js";
import {
	type DecideAction,
	type DecideRefusal,
	decideHeld,
	presentMembers
} from "../verificationDecisions.js";
import type { RoleProblem } from "../verification.js";
import { ActionContext, ActionGroup, fail } from "./types.js";

type VerifyHold = DatabaseStructure.VerifyHold;

const DAY = 86_400_000;
/** Holds per page of `verify.pending`. */
export const PENDING_ACTION_PAGE = 25;
/** Days of `verify.stats`, oldest first, today last. */
export const STATS_SHOWN_DAYS = 30;
/** Users fetched from Discord per call at most (the rest: the cache, or absent). */
export const USER_FETCHES_MAX = 50;

/** A hold as the dashboard gets it: no card, nothing kept for drawing them. */
export interface HoldWire {
	userId: string;
	at: number;
	reason: VerifyHold["reason"];
	network?: VerifyHold["network"];
	matches: string[];
	roleProblem?: VerifyHold["roleProblem"];
	inGuild: boolean;
}

export interface UserWire {
	username: string;
	globalName: string | null;
	avatarURL: string;
	inGuild: boolean;
	bot: boolean;
	/** One of the matches was banned when the member was held. */
	banned?: true;
}

export function holdWire(
	userId: string,
	hold: VerifyHold,
	inGuild: boolean
): HoldWire {
	const wire: HoldWire = {
		userId,
		at: hold.at,
		reason: hold.reason,
		matches: hold.matches ?? [],
		inGuild
	};
	if (hold.network) wire.network = hold.network;
	if (hold.roleProblem) wire.roleProblem = hold.roleProblem;
	return wire;
}

/** Names and avatars: the cache first, then 50 fetches at most; unknown ones are absent. */
async function usersOf(
	guild: Guild,
	ids: string[],
	present: Set<string> | null,
	banned: Set<string>
): Promise<Record<string, UserWire>> {
	const unique = [...new Set(ids)];
	const client = guild.client;
	const fetched = new Map(
		await Promise.all(
			unique
				.filter(
					(id) =>
						!guild.members.cache.has(id) &&
						!client.users.cache.has(id)
				)
				.slice(0, USER_FETCHES_MAX)
				.map(
					async (id) =>
						[
							id,
							await client.users.fetch(id).catch(() => null)
						] as const
				)
		)
	);
	const users: Record<string, UserWire> = {};
	for (const id of unique) {
		const member = guild.members.cache.get(id);
		const user =
			member?.user ?? client.users.cache.get(id) ?? fetched.get(id);
		if (!user) continue;
		const entry: UserWire = {
			username: user.username,
			globalName: user.globalName ?? null,
			avatarURL: (member ?? user).displayAvatarURL({ size: 64 }),
			inGuild: present ? present.has(id) : !!member,
			bot: !!user.bot
		};
		if (banned.has(id)) entry.banned = true;
		users[id] = entry;
	}
	return users;
}

const BOT_CANNOT: Record<Exclude<DecideAction, "approve">, string> = {
	kick: "the bot can't kick this member (role hierarchy or permission)",
	ban: "the bot can't ban this member (role hierarchy or permission)"
};

/** Why a decision was refused, for the dashboard (English, passed through). */
export function decideError(
	result: { code: DecideRefusal; problem?: RoleProblem },
	decision: DecideAction
): string {
	switch (result.code) {
		case "forbidden":
			return "forbidden: you lack the permission for this decision";
		case "above":
			return "forbidden: this member is not below your highest role";
		case "role_above":
			return "forbidden: the verified role is not below your highest role";
		case "remove_role_above":
			return "forbidden: the role taken away is not below your highest role";
		case "role_problem":
			return `the bot cannot give the verified role: ${ROLE_PROBLEM_WHY[result.problem ?? "missing"]}`;
		case "bot_cannot":
			return decision === "approve"
				? "the bot cannot give the verified role"
				: BOT_CANNOT[decision];
		case "left":
			return "the member left the server";
		case "not_held":
		case "already_decided":
			return "held member not found";
		case "busy":
			return "another decision on this member is in progress";
		case "failed":
			return decision === "kick"
				? "Discord refused the kick"
				: decision === "ban"
					? "Discord refused the ban"
					: "Discord refused the role";
	}
}

async function decided(ctx: ActionContext, decision: DecideAction) {
	const userId = ctx.params.id("userId");
	const result = await decideHeld(
		ctx.guild,
		ctx.actor,
		userId,
		decision,
		"dashboard"
	);
	if (!result.ok) return fail(decideError(result, decision));
	return result;
}

export const verificationActions: ActionGroup = {
	// The members held for the staff, newest first.
	"verify.pending": {
		read: true,
		command: "verify pending",
		run: async ({ client, guild, params }) => {
			const asked = params.int("page", { min: 0, max: 10_000, def: 0 });
			const all = await listHolds(guild.id);
			const pages = Math.max(
				1,
				Math.ceil(all.length / PENDING_ACTION_PAGE)
			);
			const page = Math.min(asked, pages - 1);
			const shown = all.slice(
				page * PENDING_ACTION_PAGE,
				(page + 1) * PENDING_ACTION_PAGE
			);
			const ids = [
				...shown.map(([id]) => id),
				...shown.flatMap(([, hold]) => hold.matches ?? [])
			];
			const present = await presentMembers(guild, [...new Set(ids)]);
			const config = await getVerifyConfig(client, guild.id);
			return {
				holds: shown.map(([id, hold]) =>
					holdWire(
						id,
						hold,
						present ? present.has(id) : guild.members.cache.has(id)
					)
				),
				total: all.length,
				page,
				pages,
				logChannel: await logChannelState(guild, config),
				users: await usersOf(
					guild,
					ids,
					present,
					new Set(shown.flatMap(([, hold]) => hold.banned ?? []))
				)
			};
		}
	},

	// One member: their record (never a print) and their hold.
	"verify.info": {
		read: true,
		command: "verify info",
		run: async ({ guild, params }) => {
			const userId = params.id("userId");
			const record = await readMember(guild.id, userId);
			const hold = await readHold(guild.id, userId);
			const ids = [
				userId,
				...new Set([
					...(record?.matches ?? []),
					...(hold?.matches ?? [])
				])
			];
			const present = await presentMembers(guild, ids);
			return {
				record: record
					? {
							status: record.status,
							at: record.at,
							matches: record.matches ?? [],
							...(record.approvedBy
								? { approvedBy: record.approvedBy }
								: {}),
							// Earlier connections still compared (how many, never the prints).
							older: record.older?.length ?? 0
						}
					: null,
				hold: hold
					? holdWire(
							userId,
							hold,
							present
								? present.has(userId)
								: guild.members.cache.has(userId)
						)
					: null,
				users: await usersOf(
					guild,
					ids,
					present,
					new Set(hold?.banned ?? [])
				)
			};
		}
	},

	// The last 30 days (oldest first, every day), their totals, and how many wait.
	"verify.stats": {
		read: true,
		command: "verify info",
		run: async ({ guild }) => {
			const stats = await readStats(guild.id);
			const now = Date.now();
			const days = Array.from({ length: STATS_SHOWN_DAYS }, (_, i) => {
				const day = dayOf(now - (STATS_SHOWN_DAYS - 1 - i) * DAY);
				return { day, ...statsDayOf(stats.days[day]) };
			});
			const totals = emptyStatsDay();
			for (const d of days)
				for (const key of STAT_KEYS) totals[key] += d[key];
			return {
				days,
				totals,
				pending: (await listHolds(guild.id)).length
			};
		}
	},

	"verify.approve": {
		command: "verify approve",
		run: async (ctx) => {
			const result = await decided(ctx, "approve");
			return {
				status: "approved",
				roleGiven: result.roleGiven,
				dmSent: result.dmSent
			};
		}
	},

	"verify.kick": {
		command: "mod kick",
		run: async (ctx) => {
			const result = await decided(ctx, "kick");
			return { status: "kicked", dmSent: result.dmSent };
		}
	},

	"verify.ban": {
		command: "mod ban",
		run: async (ctx) => {
			const result = await decided(ctx, "ban");
			return { status: "banned", dmSent: result.dmSent };
		}
	},

	// Like /verify forget (Administrator): everything kept about a member.
	"verify.forget": {
		command: "verify forget",
		run: async ({ guild, params }) => ({
			forgotten: await forgetMember(guild.id, params.id("userId"))
		})
	},

	// Like the panel's "Post the message again" (/verify panel, Administrator).
	"verify.panel-repost": {
		command: "verify panel",
		run: async ({ client, guild, actor, lang }) => {
			const config = await getVerifyConfig(client, guild.id);
			if (!config?.enabled || !config.roleId)
				return fail("the verification is off or has no role");
			const channelId = config.panel?.channelId ?? config.channelId;
			if (!channelId)
				return fail("no channel is set for the verification message");
			const channel = guild.channels.cache.get(channelId);
			if (!channel) return fail("channel not found");
			if (
				!channel
					.permissionsFor(actor)
					?.has([
						PermissionFlagsBits.ViewChannel,
						PermissionFlagsBits.SendMessages
					])
			)
				return fail(
					"forbidden: you cannot send messages in this channel"
				);
			try {
				return await sendVerifyPanel(client, guild, channelId, lang);
			} catch (error) {
				return fail(
					error === "verify_error_no_site"
						? "this bot has no verification site (VERIFY_URL)"
						: "the bot cannot post in that channel"
				);
			}
		}
	}
};
