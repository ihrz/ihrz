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

/**
 * The supporter role (`GUILD.SUPPORT`, set by /support and the dashboard):
 * given while a member's custom status holds the keyword (or the server's
 * vanity code) and/or they wear the server tag, removed when they stop.
 *
 * Checked:
 * - on every status change (Events/utils/supportModule.ts);
 * - when a member puts the tag on, takes it off or hides it. Discord sends a
 *   member update carrying the user, never a presence update: discord.js
 *   emits `userUpdate` when it knew the user (supportTagModule.ts), else
 *   `guildMemberUpdate` with a partial old member (supportMemberModule.ts);
 * - on arrival (supportJoinModule.ts);
 * - for the whole server when the module is set up or changed (/support,
 *   dashboard), and on every server of the shard after a start and once a day
 *   (`sweepSupportRoles`): a tag changed while the bot was away.
 * The tag is read for every member, online or not. A status can only be read
 * while the member is online: offline or invisible, what depends on it is
 * left as is.
 */
import {
	ActivityType,
	Client,
	Guild,
	GuildMember,
	PartialUser,
	Presence,
	User
} from "discord.js";

import { DatabaseStructure } from "../../../types/database_structure.js";
import { getCachedGuildValue } from "./guildConfigCache.js";
import {
	ROLE_PROBLEM_WHY,
	type RoleProblem,
	roleProblem
} from "./verification.js";

type SupportConfig = DatabaseStructure.SupportSchema;
type SupportType = DatabaseStructure.SupportType;

/** What a check did to the member's role. */
export type SupportResult = "added" | "removed" | null;

const REASON = "[Support] Module";
/** A role problem or a refusal is logged once per server in this time. */
const WARN_INTERVAL_MS = 30 * 60_000;
/**
 * How long the bot trusts what it just did: discord.js updates a member's
 * roles only when Discord's member update arrives, so a check made meanwhile
 * (the same change often comes as two events) would give the role twice.
 */
const RECENT_MS = 60_000;
/** First sweep after a start, then one a day. */
export const SUPPORT_SWEEP_DELAY_MS = 10 * 60_000;
export const SUPPORT_SWEEP_INTERVAL_MS = 86_400_000;

const readsTag = (type: SupportType) => type !== "bio";
const readsStatus = (type: SupportType) => type !== "tag";
const typeOf = (config: SupportConfig): SupportType => config.type ?? "bio";

/** An empty needle would match every status, so it never counts. */
export function bioMatches(
	bio: string | null | undefined,
	input: string | null | undefined,
	vanity: string | null | undefined
): boolean {
	const text = bio?.toLowerCase() ?? "";
	return [input, vanity].some(
		(needle) => !!needle?.trim() && text.includes(needle.toLowerCase())
	);
}

/**
 * Whether the user shows THIS server's tag on their profile. Discord keeps the
 * server's id when the member hides the tag (`identityEnabled` false) and
 * clears it to null when the server loses its tag: only `true` counts.
 */
export function wearsServerTag(
	user: Pick<User, "primaryGuild"> | null | undefined,
	guildId: string
): boolean {
	const primary = user?.primaryGuild;
	return (
		primary?.identityEnabled === true && primary.identityGuildId === guildId
	);
}

/**
 * Whether a member earns the role, from what the module asks for. `bio` is
 * null when the status can't be read (offline): the answer is then null
 * unless the tag alone decides.
 */
export function supportQualifies(
	type: SupportType,
	bio: boolean | null,
	tag: boolean
): boolean | null {
	switch (type) {
		case "tag":
			return tag;
		case "both":
			return tag ? bio : false;
		case "either":
			return tag ? true : bio;
		default:
			return bio;
	}
}

/** Whether the custom status matches; null when it can't be read. */
export function statusMatches(
	guild: Guild,
	presence: Presence | null | undefined,
	config: SupportConfig
): boolean | null {
	if (
		!presence ||
		presence.status === "offline" ||
		presence.status === "invisible"
	)
		return null;
	// Wherever it is in the list (a game played first used to hide it).
	const status =
		presence.activities.find((a) => a.type === ActivityType.Custom)
			?.state ?? null;
	return bioMatches(status, config.input, guild.vanityURLCode);
}

/**
 * Why the bot can't give or take the role, null when it can. Its permissions
 * are not judged: the dashboard lets a sensitive role be picked with a
 * warning, and /support never refused one.
 */
export function supportRoleProblem(
	guild: Guild,
	roleId: string | null | undefined
): RoleProblem | null {
	return roleProblem(guild, roleId, false);
}

const warnedAt = new WeakMap<Guild, Map<string, number>>();

/** A role the bot can't manage is logged, at most once per server and interval. */
function warnOnce(guild: Guild, kind: string, message: string): void {
	let kinds = warnedAt.get(guild);
	if (!kinds) warnedAt.set(guild, (kinds = new Map()));
	const now = Date.now();
	if (now - (kinds.get(kind) ?? 0) < WARN_INTERVAL_MS) return;
	kinds.set(kind, now);
	logger.warn(`[Support] guild ${guild.id}: ${message}`);
}

function reportProblem(guild: Guild, roleId: string, problem: RoleProblem) {
	warnOnce(
		guild,
		problem,
		`the supporter role ${roleId} can't be given: ${ROLE_PROBLEM_WHY[problem]}`
	);
}

// One check at a time per member: the same change often comes as two events.
const queues = new Map<string, Promise<unknown>>();
function inMember<T>(key: string, fn: () => Promise<T>): Promise<T> {
	const previous = queues.get(key) ?? Promise.resolve();
	const next = previous.then(fn, fn);
	const settled = next.catch(() => undefined);
	queues.set(key, settled);
	void settled.finally(() => {
		if (queues.get(key) === settled) queues.delete(key);
	});
	return next;
}

// What the bot just did to a member (the cached member object, which
// discord.js keeps and patches).
const recent = new WeakMap<
	GuildMember,
	{ roleId: string; has: boolean; at: number }
>();

function holdsRole(member: GuildMember, roleId: string): boolean {
	const known = recent.get(member);
	if (known?.roleId === roleId && Date.now() - known.at < RECENT_MS)
		return known.has;
	return member.roles.cache.has(roleId);
}

/** The member as Discord has it now (roles and profile), or null. */
function freshMember(guild: Guild, id: string): Promise<GuildMember | null> {
	return guild.members.fetch({ user: id, force: true }).catch(() => null);
}

async function decide(
	guild: Guild,
	member: GuildMember,
	presence: Presence | null,
	config: SupportConfig
): Promise<SupportResult> {
	const roleId = config.rolesId;
	if (!roleId || member.user.bot) return null;
	const problem = supportRoleProblem(guild, roleId);
	if (problem) {
		reportProblem(guild, roleId, problem);
		return null;
	}
	const type = typeOf(config);

	// A member or user known by id only (a presence seen first) has no roles
	// and no profile yet: never decide from that.
	let current: GuildMember | null = member;
	if (current.partial || (readsTag(type) && current.user.partial))
		current = await freshMember(guild, member.id);
	if (!current) return null;

	const bio = readsStatus(type)
		? statusMatches(guild, presence, config)
		: false;
	let tag = readsTag(type) && wearsServerTag(current.user, guild.id);
	let wanted = supportQualifies(type, bio, tag);
	if (wanted === null) return null;

	if (wanted === holdsRole(current, roleId)) return null;

	// The role is about to go because of the tag: the cached profile may be
	// older than Discord's, so ask Discord first (one request per removal).
	if (!wanted && readsTag(type) && !tag) {
		current = await freshMember(guild, member.id);
		if (!current) return null;
		tag = wearsServerTag(current.user, guild.id);
		wanted = supportQualifies(type, bio, tag);
		if (wanted === null || wanted === current.roles.cache.has(roleId))
			return null;
	}

	try {
		if (wanted) await current.roles.add(roleId, REASON);
		else await current.roles.remove(roleId, REASON);
	} catch (error) {
		warnOnce(
			guild,
			"refused",
			`Discord refused to ${wanted ? "give" : "remove"} the supporter role ${roleId} (user ${member.id}): ${String(error)}`
		);
		return null;
	}
	recent.set(current, { roleId, has: wanted, at: Date.now() });
	return wanted ? "added" : "removed";
}

/**
 * Gives or removes the role for one member, from their profile (tag) and
 * their presence (status; null when unknown). One check at a time per member.
 */
export function applySupportRole(
	guild: Guild,
	member: GuildMember,
	presence: Presence | null,
	config: SupportConfig
): Promise<SupportResult> {
	return inMember(`${guild.id}:${member.id}`, () =>
		decide(guild, member, presence, config)
	);
}

/**
 * One member of a server after something about them changed (their tag, their
 * arrival). `tagOnly`: only the tag changed, a status-only module has nothing
 * to do. Never throws: a failure is logged.
 */
export async function checkSupportMember(
	guild: Guild,
	memberOrId: GuildMember | string,
	o: { tagOnly?: boolean } = {}
): Promise<SupportResult> {
	const userId = typeof memberOrId === "string" ? memberOrId : memberOrId.id;
	try {
		const config = await getCachedGuildValue<SupportConfig>(
			`${guild.id}.GUILD.SUPPORT`
		);
		if (!config?.rolesId) return null;
		if (o.tagOnly && !readsTag(typeOf(config))) return null;
		const member =
			typeof memberOrId === "string"
				? (guild.members.cache.get(memberOrId) ??
					(await guild.members.fetch(memberOrId).catch(() => null)))
				: memberOrId;
		if (!member || member.user.bot) return null;
		return await applySupportRole(
			guild,
			member,
			guild.presences.cache.get(member.id) ?? null,
			config
		);
	} catch (error) {
		logger.warn(
			`Support role check failed for guild ${guild.id}, user ${userId}: ${String(error)}`
		);
		return null;
	}
}

/**
 * The servers a profile change concerns: those whose tag the user put on,
 * took off or hid. Nothing when only the tag's text or badge changed.
 */
export function tagChangedGuilds(
	oldUser: Pick<User, "primaryGuild"> | null | undefined,
	newUser: Pick<User, "primaryGuild">
): string[] {
	const before = oldUser?.primaryGuild ?? null;
	const after = newUser.primaryGuild ?? null;
	if (
		before?.identityGuildId === after?.identityGuildId &&
		before?.identityEnabled === after?.identityEnabled
	)
		return [];
	return [
		...new Set(
			[before?.identityGuildId, after?.identityGuildId].filter(
				(id): id is string => !!id
			)
		)
	];
}

/** `userUpdate`: the tag changed, each server of this shard it concerns is checked. */
export async function onSupportTagChange(
	client: Client,
	oldUser: User | PartialUser | null,
	newUser: User
): Promise<void> {
	if (newUser.bot) return;
	for (const guildId of tagChangedGuilds(oldUser, newUser)) {
		// Another shard's server, or one the bot is not in.
		const guild = client.guilds.cache.get(guildId);
		if (!guild) continue;
		await checkSupportMember(guild, newUser.id, { tagOnly: true });
	}
}

/**
 * Applies the module to the whole server (setup, change, sweep). With a tag
 * condition every member is read, online or not; a status-only module reads
 * the members online (nobody else has a status to read).
 */
export async function refreshSupportRoles(
	guild: Guild,
	config: SupportConfig | null
): Promise<number> {
	if (!config?.rolesId) return 0;
	const problem = supportRoleProblem(guild, config.rolesId);
	if (problem) {
		reportProblem(guild, config.rolesId, problem);
		return 0;
	}

	let members: GuildMember[];
	if (readsTag(typeOf(config))) {
		const all = await guild.members.fetch().catch((error: unknown) => {
			logger.warn(
				`Support role refresh: members of guild ${guild.id} not fetched, cached ones used: ${String(error)}`
			);
			return guild.members.cache;
		});
		members = [...all.values()];
	} else {
		members = [];
		for (const presence of [...guild.presences.cache.values()]) {
			const member =
				guild.members.cache.get(presence.userId) ??
				(await guild.members.fetch(presence.userId).catch(() => null));
			if (member) members.push(member);
		}
	}

	let changed = 0;
	for (const member of members) {
		if (member.user.bot) continue;
		const result = await applySupportRole(
			guild,
			member,
			guild.presences.cache.get(member.id) ?? null,
			config
		).catch((error: unknown) => {
			logger.warn(
				`Support role refresh failed for guild ${guild.id}, user ${member.id}: ${String(error)}`
			);
			return null;
		});
		if (result) changed++;
	}
	return changed;
}

/**
 * Every server of this shard whose module reads the tag, one after the other:
 * a tag put on or taken off while the bot was away (restart, lost session).
 */
export async function sweepSupportRoles(client: Client): Promise<number> {
	let changed = 0;
	for (const guild of [...client.guilds.cache.values()]) {
		try {
			// Only the sub-key: never the whole guild document.
			const config = (await client.db.get(
				`${guild.id}.GUILD.SUPPORT`
			)) as SupportConfig | null;
			if (!config?.rolesId || !readsTag(typeOf(config))) continue;
			changed += await refreshSupportRoles(guild, config);
		} catch (error) {
			logger.warn(
				`Support role sweep failed for guild ${guild.id}: ${String(error)}`
			);
		}
	}
	return changed;
}
