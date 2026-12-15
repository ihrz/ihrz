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
 * Roles are matched by NAME and edited, never deleted and created again:
 * their ids, the members who hold them and every setting that points at
 * them survive. Missing roles are created. Then the order is put back using
 * only the positions the restored roles already hold, so roles the restore
 * did not touch (managed, above the bot, not in the backup) keep theirs.
 */

import {
	GuildFeature,
	type RoleColorsEditResolvable,
	type RoleCreateOptions,
	type RoleEditOptions
} from "discord.js";

import { reorderedPositions } from "../components.js";
import type { StoredRole } from "../format.js";
import { imageDataUri } from "../media.js";
import { rolesHighestFirst } from "./lookup.js";
import { REASON, type RestoreContext } from "./context.js";

const hexColor = (value: string): number => {
	const parsed = Number.parseInt(value.replace(/^#/, ""), 16);
	return Number.isFinite(parsed) ? parsed : 0;
};

/** What a role create or edit sends, given the target server's features. */
export function roleValues(
	stored: StoredRole,
	features: ReadonlySet<string>
): RoleEditOptions {
	const colors: RoleColorsEditResolvable = {
		primaryColor: stored.colors?.primaryColor ?? hexColor(stored.color)
	};
	if (features.has(GuildFeature.EnhancedRoleColors)) {
		if (stored.colors?.secondaryColor) {
			colors.secondaryColor = stored.colors.secondaryColor;
		}
		if (stored.colors?.tertiaryColor) {
			colors.tertiaryColor = stored.colors.tertiaryColor;
		}
	}
	const values: RoleEditOptions = {
		name: stored.name,
		colors,
		hoist: stored.hoist,
		permissions: BigInt(stored.permissions),
		mentionable: stored.mentionable,
		reason: REASON
	};
	// Nothing is sent to clear an icon: a backup without one may only have failed to read it.
	if (features.has(GuildFeature.RoleIcons)) {
		if (stored.iconBase64) {
			values.icon = imageDataUri(
				Buffer.from(stored.iconBase64, "base64")
			);
		}
		if (stored.unicodeEmoji) values.unicodeEmoji = stored.unicodeEmoji;
	}
	return values;
}

export async function restoreRoles(ctx: RestoreContext): Promise<void> {
	const { guild, document: doc, tally } = ctx;
	const features = new Set<string>(guild.features);
	const matched = new Set<string>();
	/** Roles edited or created, in stored order (highest first). */
	const placed: string[] = [];

	for (const stored of doc.roles) {
		if (stored.isEveryone) {
			await tally.step("roles", "role @everyone", async () => {
				const everyone = guild.roles.cache.get(guild.id);
				if (!everyone) throw new Error("@everyone not found");
				return everyone.edit({
					permissions: BigInt(stored.permissions),
					mentionable: stored.mentionable,
					reason: REASON
				});
			});
			continue;
		}

		const live = rolesHighestFirst(guild).find(
			(role) =>
				role.id !== guild.id &&
				!role.managed &&
				!matched.has(role.id) &&
				role.name === stored.name
		);
		if (live) matched.add(live.id);
		const label = `role ${stored.name}`;

		if (live && !live.editable) {
			// Above the bot: left as it is, which is what the restore promises.
			await tally.step("roles", label, async () => undefined);
			continue;
		}
		const role = await tally.produce("roles", label, async () =>
			live
				? live.edit(roleValues(stored, features))
				: guild.roles.create(
						roleValues(stored, features) as RoleCreateOptions
					)
		);
		if (role) placed.push(role.id);
	}

	if (placed.length < 2) return;
	// Positions move under every creation: read them fresh.
	await guild.roles.fetch().catch(() => null);
	const changes = reorderedPositions(
		[...guild.roles.cache.values()].map((role) => ({
			id: role.id,
			position: role.position
		})),
		placed
	);
	if (changes.length) {
		await tally.step("roles", "role order", () =>
			guild.roles.setPositions(changes)
		);
	}
}
