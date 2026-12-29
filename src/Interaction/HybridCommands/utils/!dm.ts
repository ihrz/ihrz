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
	ActionRowBuilder,
	ButtonBuilder,
	ButtonStyle,
	ChatInputCommandInteraction,
	Client,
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

		const opts = client.func.method.options(interaction, args);
		const isPrivate = opts.string("private", 0) === "yes" ? true : false;
		const targetMember = opts.member("member", 1)!;
		const msg = opts.longString("message", 2)!;

		const buttons = [
			new ButtonBuilder()
				.setCustomId("forgot-my-name")
				.setStyle(ButtonStyle.Secondary)
				.setLabel(
					lang.dm_message_from
						.replace("${guild}", interaction.guild.name)
						.slice(0, 80)
				)
				.setDisabled(true)
		];

		if (isPrivate === false) {
			buttons.push(
				new ButtonBuilder()
					.setCustomId("forgot-my-name2")
					.setStyle(ButtonStyle.Secondary)
					.setLabel(
						lang.dm_message_by
							.replace(
								"${user}",
								interaction.member.user.username
							)
							.slice(0, 80)
					)
					.setDisabled(true)
			);
		}

		await targetMember
			?.send({
				content: msg,
				components: [
					new ActionRowBuilder<ButtonBuilder>().addComponents(buttons)
				]
			})
			.then(async () => {
				await client.func.method.interactionSend(interaction, {
					content: lang.utils_dm
						.replace(
							"${emoji_Yes}",
							client.iHorizon_Emojis.AntiSpam_Check
						)
						.replace("${targetMember}", targetMember.toString())
						.replace(
							"${emoji_Yes}",
							client.iHorizon_Emojis.AntiSpam_Check
						)
				});
			})
			.catch(async () => {
				await client.func.method.interactionSend(interaction, {
					content: lang.utils_dm
						.replace(
							"${emoji_Yes}",
							client.iHorizon_Emojis.AntiSpam_Check
						)
						.replace("${targetMember}", targetMember.toString())
						.replace(
							"${emoji_Yes}",
							client.iHorizon_Emojis.AntiSpam_Check
						)
				});

				await client.func.method.interactionSend(interaction, {
					content: lang.utils_dm_cant
						.replace(
							"${emoji_No}",
							client.iHorizon_Emojis.AntiSpam_Cross
						)
						.replace("${targetMember}", targetMember.toString())
				});
			});

		return;
	}
};
