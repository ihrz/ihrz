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
	Client,
	ChatInputCommandInteraction,
	VoiceChannel,
	Message
} from "discord.js";

import { LanguageData } from "../../../../types/languageData.js";

import { SubCommand } from "../../../../types/command.js";

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData,
		args?: string[]
	) => {
		// Guard's Typing
		if (
			!client.user ||
			!interaction.member ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const allChannel =
			client.modules.memberToolsManager.massMoveSourceChannels(
				interaction.guild
			);

		const opts = client.func.method.options(interaction, args);
		const fromChannel = await opts.voiceChannel("from", 0);
		const toChannel = await opts.voiceChannel("channel", 1);

		if (toChannel === null) return;

		await client.modules.uiCard.sendCard(
			client,
			interaction,
			client.modules.uiCard.notice(
				"info",
				client.iHorizon_Emojis.Discord_Loading
			)
		);

		const { moved: movedCount, failed: errorCount } =
			await client.modules.memberToolsManager.moveMembers(
				client.modules.memberToolsManager.membersOfChannels(
					fromChannel ? [fromChannel] : allChannel
				),
				() => toChannel as VoiceChannel
			);

		const emojis = client.iHorizon_Emojis;
		await client.modules.uiCard.sendCard(
			client,
			interaction,
			client.modules.uiCard.buildCard({
				accent:
					errorCount > 0
						? client.modules.uiCard.ACCENT.warning
						: client.modules.uiCard.ACCENT.success,
				emoji: emojis.AntiSpam_Voice,
				title: lang.massmove_card_title,
				thumbnail: interaction.guild.iconURL(),
				fields: [
					{
						emoji: emojis.AntiSpam_Voice,
						label: lang.utils_label_from,
						value:
							fromChannel?.toString() ||
							allChannel.map((x) => x.toString()).join(", ")
					},
					{
						emoji: emojis.AntiSpam_Transfer,
						label: lang.utils_label_to,
						value: toChannel.toString()
					},
					{
						emoji: emojis.AntiSpam_Check,
						label: lang.utils_label_moved,
						value: `\`${movedCount}\``
					},
					{
						emoji: emojis.AntiSpam_Cross,
						label: lang.utils_label_failed,
						value: `\`${errorCount}\``
					},
					{
						emoji: emojis.AntiSpam_Crown,
						label: lang.utils_label_by,
						value: interaction.member.toString()
					}
				],
				signature: await client.modules.uiCard.botSignature(
					client,
					interaction.guildId
				)
			})
		);
	}
};
