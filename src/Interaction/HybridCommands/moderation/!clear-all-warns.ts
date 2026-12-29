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

import { Client, ChatInputCommandInteraction, Message } from "discord.js";

import { LanguageData } from "../../../../types/languageData.js";

import { DatabaseStructure } from "../../../../types/database_structure.js";
import { SubCommand } from "../../../../types/command.js";

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData
	) => {
		// Guard's Typing
		if (
			!client.user ||
			!interaction.member ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const DbData = (await client.db.get(
			`${interaction.guild?.id}.USER`
		)) as DatabaseStructure.DbGuildUserObject | null;

		const response = await client.func.awaitingResponse(interaction, {
			content: lang.clear_allwarns_confirmation_message,
			noButton: lang.resetallinvites_no_button,
			yesButton: lang.resetallinvites_yes_button,
			dangerAction: true
		});

		if (response) {
			let count = 0;
			let members = 0;
			for (const entries in DbData) {
				const warns = DbData?.[entries]?.WARNS;
				if (Array.isArray(warns) && warns.length > 0) {
					count += warns.length;
					members++;
				}
				await client.db.delete(
					`${interaction.guild?.id}.USER.${entries}.WARNS`
				);
			}

			const e = client.iHorizon_Emojis;
			const card = client.modules.uiCard.buildCard({
				accent: client.modules.uiCard.ACCENT.success,
				emoji: e.AntiSpam_Check,
				title: lang.clear_allwarns_card_title,
				description: lang.clear_allwarns_command_ok,
				fields: [
					{
						emoji: e.AntiSpam_Shield,
						label: lang.mod_label_moderator,
						value: interaction.member.toString()
					}
				],
				signature: await client.modules.uiCard.botSignature(
					client,
					interaction.guildId
				)
			});
			// The confirmation prompt is a plain message, which can't become a
			// Components V2 card on edit (Discord refuses its content): the
			// card follows it instead.
			if (client.func.method.isSlash(interaction)) {
				await interaction.followUp(
					client.modules.uiCard.cardPayload(card)
				);
			} else {
				await client.modules.uiCard.sendCard(client, interaction, card);
			}
			if (count > 0)
				await client.modules.warnSystem.sendWarnsClearedLog(
					interaction.guild,
					interaction.member.toString(),
					{ count, members },
					lang
				);
		} else {
			await client.func.method.interactionSend(interaction, {
				content: lang.setjoinroles_action_canceled,
				components: []
			});
		}
		return;
	}
};
