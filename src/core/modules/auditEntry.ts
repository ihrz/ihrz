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
 * Reading a `GuildAuditLogsEntry` the way Discord sends it through
 * `guildAuditLogEntryCreate`: shared by the protection engine and the logs
 * engine, which both work from the entry alone (no REST audit log fetch).
 */

import {
	AuditLogOptionsType,
	GuildAuditLogsEntry,
	GuildMember,
	OverwriteType,
	Role
} from "discord.js";
import { isGuildMember, isRole } from "../functions/typeGuards.js";

/** One changed field of an entry, raw (snake_case keys, API values). */
export type AuditChange = { key: string; old?: unknown; new?: unknown };

export function changesOf(entry: GuildAuditLogsEntry): AuditChange[] {
	return entry.changes as unknown as AuditChange[];
}

/** The role ids a `MemberRoleUpdate` entry added (`$add`) or removed (`$remove`). */
export function roleIdsOf(
	changes: AuditChange[],
	key: "$add" | "$remove"
): string[] {
	return changes
		.filter((change) => change.key === key)
		.flatMap((change) => (change.new as { id: string }[] | undefined) ?? [])
		.map((role) => role.id);
}

/** The role or member a `ChannelOverwrite*` entry is about. */
export function overwriteTarget(
	entry: GuildAuditLogsEntry
): { id: string; type: OverwriteType } | null {
	const extra = entry.extra as
		Role | GuildMember | { id?: string; type?: AuditLogOptionsType } | null;
	if (!extra?.id) return null;
	if (isRole(extra)) return { id: extra.id, type: OverwriteType.Role };
	if (isGuildMember(extra))
		return { id: extra.id, type: OverwriteType.Member };
	return {
		id: extra.id,
		type:
			extra.type === AuditLogOptionsType.Member
				? OverwriteType.Member
				: OverwriteType.Role
	};
}
