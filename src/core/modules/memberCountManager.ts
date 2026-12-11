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

import { ChannelType, type Guild, VoiceBasedChannel } from "discord.js";
import { DatabaseStructure } from "../../../types/database_structure.js";
import formatNumber from "../functions/numberBeautifuer.js";
import logger from "../logger.js";

type memberCountData = {
	guildId: string;
	data: DatabaseStructure.MemberCountSchema | undefined;
}[];

export type CounterKey = keyof DatabaseStructure.MemberCountSchema;

/** Every counter, in the order shown, with the placeholder its name holds. */
export const COUNTERS = [
	{ key: "member", placeholder: "{MemberCount}" },
	{ key: "online", placeholder: "{OnlineCount}" },
	{ key: "bot", placeholder: "{BotCount}" },
	{ key: "voice", placeholder: "{VoiceCount}" },
	{ key: "boost", placeholder: "{BoostCount}" },
	{ key: "roles", placeholder: "{RolesCount}" },
	{ key: "channel", placeholder: "{ChannelCount}" }
] as const satisfies readonly { key: CounterKey; placeholder: string }[];

/** What each counter shows right now (members, bots and presences from the cache). */
export function guildCounts(guild: Guild): Record<CounterKey, string> {
	const online = guild.members.cache.filter(
		(member) =>
			member.presence?.status === "online" ||
			member.presence?.status === "idle" ||
			member.presence?.status === "dnd"
	).size;
	let voice = 0;
	for (const channel of guild.channels.cache.values()) {
		if (
			(channel.type === ChannelType.GuildVoice ||
				channel.type === ChannelType.GuildStageVoice) &&
			"members" in channel
		)
			voice += (channel as VoiceBasedChannel).members?.size ?? 0;
	}
	return {
		member: String(formatNumber(guild.memberCount)),
		online: String(online),
		bot: String(guild.members.cache.filter((m) => m.user.bot).size),
		voice: String(voice),
		boost: String(guild.premiumSubscriptionCount || 0),
		roles: String(guild.roles.cache.size),
		channel: String(guild.channels.cache.size)
	};
}

/** The channel's name: the first `{…Count}` of the template becomes the number. */
export function counterName(template: string, count: string): string {
	return template
		.replace(/{\w+Count}/, count)
		.replace(/{\w+count}/, count)
		.slice(0, 100);
}

class MemberCountModule {
	async init() {
		this.Refresh(await this.GetMemberCountData());
		setInterval(async () => {
			this.Refresh(await this.GetMemberCountData());
		}, 60_000 * 5);
	}

	// Immediate refresh of one guild (dashboard change) instead of waiting
	// for the 5 min tick.
	async refreshGuild(guildId: string, keys?: string[]) {
		const data = await client.db.get<
			DatabaseStructure.DbGuildObject["MCOUNT"]
		>(`${guildId}.GUILD.MCOUNT`);
		if (data) await this.Refresh([{ guildId, data }], keys);
	}

	private async GetMemberCountData(): Promise<memberCountData> {
		const result: memberCountData = [];

		for (const guild of client.guilds.cache.values()) {
			// Only the sub-key is needed: never pull the whole guild document.
			const data = await client.db.get<
				DatabaseStructure.DbGuildObject["MCOUNT"]
			>(`${guild.id}.GUILD.MCOUNT`);
			if (data) result.push({ guildId: guild.id, data });
		}

		return result;
	}

	private async Refresh(memberCountData: memberCountData, only?: string[]) {
		for (const guildObject of memberCountData) {
			try {
				const guild = await client.guilds
					.fetch(guildObject.guildId)
					.catch(() => null);
				if (!guild) continue;

				const baseData = guildObject.data;
				if (!baseData) continue;
				const counts = guildCounts(guild);

				for (const { key } of COUNTERS) {
					if (only && !only.includes(key)) continue;
					const data = baseData[key];
					// Counters the dashboard leaves empty (`{}`) or disabled.
					if (!data?.enable || !data.channel || !data.name) continue;
					const channel = await guild.channels
						.fetch(data.channel)
						.catch(() => null);
					if (!channel || !("setName" in channel)) continue;
					const name = counterName(data.name, counts[key]);
					// Discord allows two renames per 10 minutes: an unchanged
					// name is not sent, a real change goes through sooner.
					if (channel.name !== name) await channel.setName(name);
				}
			} catch (error) {
				logger.err("Error handling guildMemberAdd event:" + error);
			}
		}
	}
}

export { MemberCountModule };
