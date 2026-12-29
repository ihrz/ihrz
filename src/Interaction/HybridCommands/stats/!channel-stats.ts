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

import {
	ChannelType,
	ChatInputCommandInteraction,
	Client,
	Message
} from "discord.js";

import { LanguageData } from "../../../../types/languageData.js";
import { SubCommand } from "../../../../types/command.js";

// /stats channel-stats [channel]: one text or voice channel (overview, rhythm).
export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData,
		args?: string[]
	) => {
		if (
			!client.user ||
			!interaction.member ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const picked = await client.func.method
			.options(interaction, args)
			.channel("channel", 0);
		const channel = picked ?? interaction.channel;
		const allowed = [
			ChannelType.GuildText,
			ChannelType.GuildAnnouncement,
			ChannelType.GuildVoice,
			ChannelType.GuildStageVoice,
			ChannelType.PublicThread,
			ChannelType.PrivateThread
		];
		if (
			!channel ||
			!("type" in channel) ||
			!allowed.includes(channel.type)
		) {
			await client.modules.uiCard.sendCard(
				client,
				interaction,
				client.modules.uiCard.notice(
					"danger",
					`${client.iHorizon_Emojis.AntiSpam_Cross} ${lang.stats_wrong_channel}`
				)
			);
			return;
		}

		const ctx = await client.modules.statsCommand.statsContext(
			client,
			interaction,
			lang
		);
		const views = await client.modules.statsCommand.channelViews(
			ctx,
			channel.id
		);
		if (!views) {
			await client.modules.uiCard.sendCard(
				client,
				interaction,
				client.modules.uiCard.notice(
					"info",
					`${client.iHorizon_Emojis.AntiSpam_Channels} ${lang.stats_card_no_data}`
				)
			);
			return;
		}
		await client.modules.statsCommand.sendStatsCard(ctx, {
			title: lang.stats_title_channel.replace(
				"${channel}",
				`#${"name" in channel ? channel.name : channel.id}`
			),
			emoji:
				channel.type === ChannelType.GuildVoice ||
				channel.type === ChannelType.GuildStageVoice
					? client.iHorizon_Emojis.AntiSpam_Voice
					: client.iHorizon_Emojis.AntiSpam_Channels,
			views
		});
	}
};
