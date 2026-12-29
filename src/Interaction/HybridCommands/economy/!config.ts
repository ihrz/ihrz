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
			!interaction.member ||
			!client.user ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const opts = client.func.method.options(interaction, args);
		const state = opts.longString("action", 0) as string;

		const current_state = await client.db.get(
			`${interaction.guildId}.ECONOMY.disabled`
		);

		if (state === "on") {
			if (!current_state) {
				await client.func.method.interactionSend(interaction, {
					content: lang.economy_disable_already_enable.replace(
						"${authorId}",
						interaction.member.user.id
					)
				});
				return;
			}

			await client.db.set(
				`${interaction.guildId}.ECONOMY.disabled`,
				false
			);

			await client.modules.uiCard.sendCard(
				client,
				interaction,
				client.modules.uiCard.notice(
					"success",
					`${client.iHorizon_Emojis.AntiSpam_Check} ${lang.economy_disable_set_enable.replace(
						"${authorId}",
						interaction.member.user.id
					)}`
				)
			);
			await client.func.economyLogs.config(
				interaction.guild,
				interaction.member.user.id,
				"on",
				lang
			);
		} else if (state === "off") {
			if (current_state) {
				await client.func.method.interactionSend(interaction, {
					content: lang.economy_disable_already_disable.replace(
						"${authorId}",
						interaction.member.user.id
					)
				});
				return;
			}

			await client.db.set(
				`${interaction.guildId}.ECONOMY.disabled`,
				true
			);

			await client.modules.uiCard.sendCard(
				client,
				interaction,
				client.modules.uiCard.notice(
					"success",
					`${client.iHorizon_Emojis.AntiSpam_Check} ${lang.economy_disable_set_disable.replace(
						"${authorId}",
						interaction.member.user.id
					)}`
				)
			);

			await client.func.economyLogs.config(
				interaction.guild,
				interaction.member.user.id,
				"off",
				lang
			);
		}

		await client.func.ihorizon_logs(interaction, {
			title: lang.economy_disable_logs_embed_title,
			description: lang.economy_disable_logs_embed_desc
				.replaceAll("${authorId}", interaction.member.user.id)
				.replace("${state}", state)
		});
	}
};
