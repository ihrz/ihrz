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

/*
 * Finding live roles and channels by NAME (ids never survive a restore) and
 * turning stored overwrites into live ones.
 */

import {
	OverwriteType,
	type Guild,
	type GuildBasedChannel,
	type Role
} from "discord.js";

import { compareIds } from "../capture/roles.js";
import { CHANNEL, isThreadType, type StoredOverwrite } from "../format.js";

/** Live roles, highest first. */
export function rolesHighestFirst(guild: Guild): Role[] {
	return [...guild.roles.cache.values()].sort(
		(a, b) => b.position - a.position || compareIds(a.id, b.id)
	);
}

/** Live channels that are not threads (and, unless asked, not categories). */
export function liveChannels(
	guild: Guild,
	options: { categories?: boolean } = {}
): GuildBasedChannel[] {
	return [...guild.channels.cache.values()].filter(
		(channel) =>
			!isThreadType(channel.type) &&
			(options.categories || channel.type !== CHANNEL.category)
	);
}

/** The first live channel with that name, of one of `types` when given. */
export function channelNamed(
	guild: Guild,
	name: string | null | undefined,
	types?: readonly number[],
	options: { categories?: boolean } = {}
): GuildBasedChannel | undefined {
	if (!name) return undefined;
	return liveChannels(guild, options).find(
		(channel) =>
			channel.name === name && (!types || types.includes(channel.type))
	);
}

/** The name of a live channel's category, or null. */
export function parentName(
	guild: Guild,
	channel: GuildBasedChannel
): string | null {
	const id = "parentId" in channel ? channel.parentId : null;
	return (id && guild.channels.cache.get(id)?.name) || null;
}

export interface LiveOverwrite {
	id: string;
	type: OverwriteType;
	allow: bigint;
	deny: bigint;
}

async function memberPresent(
	guild: Guild,
	userId: string,
	known: Map<string, boolean>
): Promise<boolean> {
	const cached = known.get(userId);
	if (cached !== undefined) return cached;
	const present =
		guild.members.cache.has(userId) ||
		Boolean(await guild.members.fetch(userId).catch(() => null));
	known.set(userId, present);
	return present;
}

/**
 * Live overwrites of one channel. A role entry takes the first live role
 * with that name this channel has not used yet (two roles sharing a name keep
 * two distinct overwrites); a member entry counts only if the member is on
 * the server. Anything that does not resolve is dropped.
 */
export async function resolveOverwrites(
	entries: readonly StoredOverwrite[],
	guild: Guild,
	known: Map<string, boolean> = new Map()
): Promise<LiveOverwrite[]> {
	const roles = rolesHighestFirst(guild);
	const used = new Set<string>();
	const resolved: LiveOverwrite[] = [];
	for (const entry of entries) {
		let allow: bigint;
		let deny: bigint;
		try {
			allow = BigInt(entry.allow);
			deny = BigInt(entry.deny);
		} catch {
			continue;
		}
		if (entry.userId) {
			if (await memberPresent(guild, entry.userId, known)) {
				resolved.push({
					id: entry.userId,
					type: OverwriteType.Member,
					allow,
					deny
				});
			}
			continue;
		}
		const role = roles.find(
			(candidate) =>
				candidate.name === entry.roleName && !used.has(candidate.id)
		);
		if (!role) continue;
		used.add(role.id);
		resolved.push({ id: role.id, type: OverwriteType.Role, allow, deny });
	}
	return resolved;
}
