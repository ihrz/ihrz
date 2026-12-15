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
 * Before a restore, only what is about to be put back is removed, one
 * deletion at a time: a refusal is logged and skipped.
 *
 * Roles are never wiped: a role created again gets a new id and leaves
 * every member. Only roles the backup does not have are deleted (counting
 * duplicates), and only when the channels are rebuilt too; a roles-only
 * restore edits the roles in place. @everyone, managed roles and roles above
 * the bot always stay.
 */

import type { Guild, Role } from "discord.js";

import { surplusRoleNames, type BackupComponent } from "../components.js";
import { fetchAllBans } from "../capture/moderation.js";
import { CHANNEL, isThreadType, type BackupDocument } from "../format.js";
import { REASON } from "./context.js";

async function each<T>(
	items: Iterable<T>,
	label: (item: T) => string,
	remove: (item: T) => Promise<unknown>
) {
	for (const item of items) {
		try {
			await remove(item);
		} catch (error) {
			logger.warn(`Backup clear: ${label(item)} kept: ${error}`);
		}
	}
}

/** Roles to delete: the lowest copies of each name the backup has fewer of. */
export function rolesToDelete(
	guild: Guild,
	document: Pick<BackupDocument, "roles">
): Role[] {
	const candidates = [...guild.roles.cache.values()]
		.filter((role) => role.id !== guild.id && !role.managed)
		.sort((a, b) => a.position - b.position);
	const wanted = document.roles
		.filter((role) => !role.isEveryone)
		.map((role) => role.name);
	const remaining = [...candidates];
	const doomed: Role[] = [];
	for (const name of surplusRoleNames(
		candidates.map((role) => role.name),
		wanted
	)) {
		const index = remaining.findIndex((role) => role.name === name);
		if (index < 0) continue;
		const [role] = remaining.splice(index, 1);
		if (role.editable) doomed.push(role);
	}
	return doomed;
}

export async function clearBeforeRestore(
	guild: Guild,
	parts: Iterable<BackupComponent>,
	document: Pick<BackupDocument, "roles">
): Promise<void> {
	const restoring = new Set(parts);

	if (restoring.has("roles") && restoring.has("channels")) {
		await each(
			rolesToDelete(guild, document),
			(role) => `role ${role.id}`,
			(role) => role.delete(REASON)
		);
	}

	if (restoring.has("channels")) {
		const channels = [...guild.channels.cache.values()];
		// Threads first: deleting a channel takes its threads with it.
		const ordered = [
			...channels.filter((channel) => isThreadType(channel.type)),
			...channels.filter(
				(channel) =>
					!isThreadType(channel.type) &&
					channel.type !== CHANNEL.category
			),
			...channels.filter((channel) => channel.type === CHANNEL.category)
		];
		// The rules and public updates channels of a Community server refuse
		// to go: they stay, and the restore reuses them.
		await each(
			ordered,
			(channel) => `channel ${channel.id}`,
			(channel) => channel.delete(REASON)
		);
		const webhooks = await guild.fetchWebhooks().catch((error) => {
			logger.warn(`Backup clear: webhooks unreadable: ${error}`);
			return null;
		});
		if (webhooks) {
			await each(
				webhooks.values(),
				(hook) => `webhook ${hook.id}`,
				(hook) => hook.delete(REASON)
			);
		}
	}

	if (restoring.has("emojis")) {
		await each(
			[...guild.emojis.cache.values()],
			(emoji) => `emoji ${emoji.id}`,
			(emoji) => emoji.delete(REASON)
		);
	}

	if (restoring.has("stickers")) {
		const stickers = await guild.stickers.fetch().catch((error) => {
			logger.warn(`Backup clear: stickers unreadable: ${error}`);
			return null;
		});
		if (stickers) {
			await each(
				stickers.values(),
				(sticker) => `sticker ${sticker.id}`,
				(sticker) => sticker.delete(REASON)
			);
		}
	}

	if (restoring.has("automod")) {
		const rules = await guild.autoModerationRules.fetch().catch((error) => {
			logger.warn(`Backup clear: AutoMod rules unreadable: ${error}`);
			return null;
		});
		if (rules) {
			await each(
				rules.values(),
				(rule) => `AutoMod rule ${rule.id}`,
				(rule) => rule.delete(REASON)
			);
		}
	}

	if (restoring.has("bans")) {
		const bans = await fetchAllBans(guild).catch((error) => {
			logger.warn(`Backup clear: bans unreadable: ${error}`);
			return [];
		});
		await each(
			bans,
			(ban) => `ban ${ban.user.id}`,
			(ban) => guild.bans.remove(ban.user.id, REASON)
		);
	}
}
