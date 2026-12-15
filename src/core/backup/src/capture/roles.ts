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
 * The roles part: every role but those a bot or an integration manages,
 * highest first (so @everyone comes last). The restore matches roles by
 * name and edits them; it never relies on these positions.
 */

import type { Guild, Role } from "discord.js";

import type { StoredRole } from "../format.js";
import { downloadBase64, type Download } from "../media.js";

/** Snowflakes compared as numbers, without parsing them. */
export function compareIds(a: string, b: string): number {
	if (a.length !== b.length) return a.length - b.length;
	return a < b ? -1 : a > b ? 1 : 0;
}

/** Highest first; equal positions keep Discord's tie order (lower id first). */
export function byPositionDesc(a: Role, b: Role): number {
	if (a.position !== b.position) return b.position - a.position;
	return compareIds(a.id, b.id);
}

const hex = (color: number) => `#${color.toString(16).padStart(6, "0")}`;

async function storeRole(
	guild: Guild,
	role: Role,
	options: { saveImages: boolean; download: Download }
): Promise<StoredRole> {
	const primary = role.colors?.primaryColor ?? role.color ?? 0;
	const stored: StoredRole = {
		name: role.name,
		color: hex(primary),
		colors: {
			primaryColor: primary,
			secondaryColor: role.colors?.secondaryColor ?? null,
			tertiaryColor: role.colors?.tertiaryColor ?? null
		},
		hoist: role.hoist,
		permissions: role.permissions.bitfield.toString(),
		mentionable: role.mentionable,
		position: role.position,
		isEveryone: role.id === guild.id,
		unicodeEmoji: role.unicodeEmoji ?? null
	};
	if (role.icon && options.saveImages) {
		const url = role.iconURL({ extension: "png", size: 256 });
		const bytes = url
			? await downloadBase64(options.download, url)
			: undefined;
		// The role is still worth keeping without its icon.
		if (bytes) stored.iconBase64 = bytes;
		else
			logger.warn(
				`Backup: the icon of role ${role.id} could not be downloaded`
			);
	}
	return stored;
}

export async function captureRoles(
	guild: Guild,
	options: { saveImages: boolean; download: Download }
): Promise<StoredRole[]> {
	const roles = [...guild.roles.cache.values()]
		.filter((role) => !role.managed)
		.sort(byPositionDesc);
	return Promise.all(roles.map((role) => storeRole(guild, role, options)));
}
