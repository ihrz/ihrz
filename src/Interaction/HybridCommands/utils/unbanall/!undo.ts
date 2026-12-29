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

import { ChatInputCommandInteraction, Client, Message } from "discord.js";
import { LanguageData } from "../../../../../types/languageData.js";

import { SubCommand } from "../../../../../types/command.js";

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData
	) => {
		// Guard's Typing
		if (
			!interaction.member ||
			!client.user ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const e = client.iHorizon_Emojis;
		const guild = interaction.guild;

		const result = await client.modules.moderationOps.undoUnbanAll(guild, {
			onStart: (total) =>
				client.modules.uiCard.sendCard(
					client,
					interaction,
					client.modules.uiCard.notice(
						"info",
						`${e.Discord_Loading} ${lang.unbanall_card_undo_progress.replace(
							"${count}",
							total.toString()
						)}`
					)
				),
			onDone: async (r) => {
				await client.modules.uiCard.sendCard(
					client,
					interaction,
					client.modules.uiCard.buildCard({
						accent: client.modules.uiCard.ACCENT.danger,
						emoji: e.AntiSpam_Ban,
						title: lang.unbanall_card_undo_title,
						thumbnail: guild.iconURL({ size: 128 }),
						fields: [
							{
								emoji: e.AntiSpam_Check,
								label: lang.unbanall_label_banned,
								value: `\`${r.banned}\``
							},
							{
								emoji: e.AntiSpam_Cross,
								label: lang.unbanall_label_failed,
								value: `\`${r.failed}\``
							}
						],
						signature: await client.modules.uiCard.botSignature(
							client,
							interaction.guildId
						)
					})
				);
			}
		});

		if (!result.ok) {
			await client.func.method.interactionSend(interaction, {
				content:
					result.code === "busy"
						? lang.action_mass_job_running
						: lang.unbanall_undo_command_err
			});
			return;
		}

		return;
	}
};
