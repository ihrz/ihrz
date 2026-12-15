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
 * Members and scheduled events. Members: the full list (Guild Members
 * intent), bots left out, roles by NAME without @everyone and managed roles.
 * Events: what a restore can create again (no recurrence, image or status).
 */

import type { Guild } from "discord.js";

import type { StoredEvent, StoredMember } from "../format.js";

export async function captureMembers(guild: Guild): Promise<StoredMember[]> {
	const members = await guild.members.fetch();
	return [...members.values()]
		.filter((member) => !member.user.bot)
		.map((member) => ({
			userId: member.id,
			username: member.user.username,
			discriminator: member.user.discriminator,
			avatarUrl: member.user.avatarURL(),
			joinedTimestamp: member.joinedTimestamp ?? null,
			nickname: member.nickname ?? null,
			roles: [...member.roles.cache.values()]
				.filter((role) => role.id !== guild.id && !role.managed)
				.map((role) => role.name),
			bot: false
		}));
}

export async function captureEvents(guild: Guild): Promise<StoredEvent[]> {
	const events = await guild.scheduledEvents.fetch();
	return [...events.values()].map((event) => ({
		name: event.name,
		description: event.description ?? null,
		start: event.scheduledStartTimestamp ?? 0,
		end: event.scheduledEndTimestamp ?? null,
		entityType: event.entityType,
		privacyLevel: event.privacyLevel,
		channel: event.channelId
			? (guild.channels.cache.get(event.channelId)?.name ?? null)
			: null,
		location: event.entityMetadata?.location ?? null
	}));
}
