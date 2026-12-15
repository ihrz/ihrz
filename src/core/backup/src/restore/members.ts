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
 * Members (format 2 only: legacy documents kept role ids, which mean nothing
 * once roles were restored). Each member still on the server gets back the
 * roles of the backup the bot can give, keeps the ones it cannot touch, and
 * gets its nickname back.
 */

import type { Collection, GuildMember } from "discord.js";

import { MAX_MEMBERS_RESTORED } from "../components.js";
import { isCurrentFormat } from "../format.js";
import { rolesHighestFirst } from "./lookup.js";
import { REASON, type RestoreContext } from "./context.js";

const sameSet = (a: readonly string[], b: readonly string[]) =>
	a.length === b.length && a.every((id) => b.includes(id));

export async function restoreMembers(ctx: RestoreContext): Promise<void> {
	const { guild, document: doc, tally } = ctx;
	if (!isCurrentFormat(doc) || !doc.members.length) return;

	const members: Collection<string, GuildMember> = await guild.members
		.fetch()
		.catch(() => guild.members.cache);
	const givable = rolesHighestFirst(guild).filter(
		(role) => role.id !== guild.id && !role.managed && role.editable
	);
	const roleNamed = (name: string) =>
		givable.find((role) => role.name === name);

	const present = doc.members
		.filter((stored) => members.has(stored.userId))
		.slice(0, MAX_MEMBERS_RESTORED);
	for (const stored of present) {
		const member = members.get(stored.userId) as GuildMember;
		await tally.step("members", `member ${stored.userId}`, async () => {
			const current = [...member.roles.cache.values()].filter(
				(role) => role.id !== guild.id
			);
			const kept = current
				.filter((role) => role.managed || !role.editable)
				.map((role) => role.id);
			const restored = stored.roles.flatMap((name) => {
				const role = roleNamed(name);
				return role ? [role.id] : [];
			});
			const next = [...new Set([...kept, ...restored])];
			if (
				!sameSet(
					next,
					current.map((role) => role.id)
				)
			) {
				await member.roles.set(next, REASON);
			}
			if (
				stored.nickname !== undefined &&
				member.manageable &&
				(member.nickname ?? null) !== stored.nickname
			) {
				await member.setNickname(stored.nickname, REASON);
			}
		});
	}
}
