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
	BaseGuildTextChannel,
	ChannelType,
	ChatInputCommandInteraction,
	Client,
	Message
} from "discord.js";

import { LanguageData } from "../../../../types/languageData.js";
import { DatabaseStructure } from "../../../../types/database_structure.js";
import { SubCommand } from "../../../../types/command.js";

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

		let channel: BaseGuildTextChannel | null = null;
		let stickyMessage: string | null = null;

		const opts = client.func.method.options(interaction, args);
		channel = (await opts.channel(
			"channel",
			0
		)) as BaseGuildTextChannel | null;
		stickyMessage = opts.longString("message", 1, true);

		if (!channel || channel.type !== ChannelType.GuildText) {
			await client.func.method.interactionSend(interaction, {
				content: lang.sticky_channel_command_error.replace(
					"${author}",
					interaction.member.user.toString()
				)
			});
			return;
		}

		if (!stickyMessage?.trim()) {
			await client.func.method.interactionSend(interaction, {
				content: lang.sticky_text_command_missing_message.replace(
					"${author}",
					interaction.member.user.toString()
				)
			});
			return;
		}

		const previousConfig =
			await client.modules.stickyMessageManager.getStickyChannelConfig(
				client,
				interaction.guildId!,
				channel.id
			);

		const stickyData: DatabaseStructure.StickyChannelConfig = {
			channelId: channel.id,
			content: stickyMessage,
			embedId: null,
			lastMessageId: previousConfig?.lastMessageId || null,
			enabled: true
		};

		await client.db.set(
			client.modules.stickyMessageManager.getStickyChannelPath(
				interaction.guildId!,
				channel.id
			),
			stickyData
		);
		await client.modules.stickyMessageManager.queueStickyChannelRefresh(
			client,
			channel
		);

		await client.func.method.interactionSend(interaction, {
			content: lang.sticky_text_command_work
				.replace("${emoji_Yes}", client.iHorizon_Emojis.AntiSpam_Check)
				.replace("${author}", interaction.member.user.toString())
				.replace("${channel}", channel.toString())
		});
	}
};
