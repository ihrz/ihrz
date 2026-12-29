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
	APIEmbedField,
	ButtonBuilder,
	ButtonStyle,
	ChatInputCommandInteraction,
	Client,
	ComponentType,
	EmbedBuilder,
	TextInputStyle
} from "discord.js";
import { LanguageData } from "../../../../types/languageData.js";
import logger from "../../../core/logger.js";

import { SubCommand } from "../../../../types/command.js";

// The message is shown twice in one embed field (source and preview): 1024 characters at most.
const MAX_MESSAGE_LENGTH = 500;
const MAX_FIELD_LENGTH = 1024;

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached">,
		lang: LanguageData
	) => {
		// Guard's Typing
		if (
			!interaction.member ||
			!client.user ||
			!interaction.user ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const path = `${interaction.guildId}.BLOGGER.message`;
		const guildLocal =
			(await client.db.get(`${interaction.guild.id}.GUILD.LANG.lang`)) ||
			"en-US";
		let articleMessage = (await client.db.get(path)) as string | null;

		const withPreview = (message: string) =>
			`\`\`\`${message}\`\`\`\n${client.func.method.generateCustomMessagePreview(
				message,
				{
					user: interaction.user,
					guild: interaction.guild!,
					guildLocal: guildLocal
				}
			)}`.substring(0, MAX_FIELD_LENGTH);

		const fields = (): APIEmbedField[] => [
			{
				name: lang.ranksSetMessage_help_embed_fields_custom_name,
				value: articleMessage
					? withPreview(articleMessage)
					: lang.ranksSetMessage_help_embed_fields_custom_name_empy
			},
			{
				name: lang.ranksSetMessage_help_embed_fields_default_name_empy,
				value: withPreview(lang.blogger_on_new_article_default_message)
			}
		];

		const helpEmbed = new EmbedBuilder()
			.setColor("#ffb3cc")
			.setTitle(lang.notifier_config_message_helpEmbed_title)
			.setDescription(lang.blogger_config_message_helpEmbed_desc)
			.setFields(fields());

		const buttons = new ActionRowBuilder<ButtonBuilder>().addComponents(
			new ButtonBuilder()
				.setCustomId("bloggerMessage-set-message")
				.setLabel(lang.ranksSetMessage_button_set_name)
				.setStyle(ButtonStyle.Primary),
			new ButtonBuilder()
				.setCustomId("bloggerMessage-default-message")
				.setLabel(lang.ranksSetMessage_buttom_del_name)
				.setStyle(ButtonStyle.Danger)
		);

		const message = await client.func.method.interactionSend(interaction, {
			embeds: [helpEmbed],
			components: [buttons]
		});

		const collector = message.createMessageComponentCollector({
			componentType: ComponentType.Button,
			time: 80_000
		});

		collector.on("collect", async (buttonInteraction) => {
			if (buttonInteraction.user.id !== interaction.user.id) {
				await buttonInteraction.reply({
					content: lang.help_not_for_you,
					flags: [1 << 6]
				});
				return;
			}

			try {
				if (
					buttonInteraction.customId === "bloggerMessage-set-message"
				) {
					const modalInteraction =
						await client.func.modalHelper.iHorizonModalResolve(
							{
								customId: "bloggerMessage-Modal",
								title: lang.notifier_config_message_awaiting_response,
								deferUpdate: false,
								fields: [
									{
										customId: "bloggerMessage-input",
										label: lang.notifier_config_message_embed_fields_notifyMessage,
										style: TextInputStyle.Paragraph,
										required: true,
										maxLength: MAX_MESSAGE_LENGTH,
										minLength: 2
									}
								]
							},
							buttonInteraction
						);

					if (!modalInteraction) return;

					articleMessage = modalInteraction.fields.getTextInputValue(
						"bloggerMessage-input"
					);
					await client.db.set(path, articleMessage);
					await modalInteraction.reply({
						content:
							lang.notifier_config_message_command_work_on_enable,
						flags: [1 << 6]
					});
				} else {
					articleMessage = null;
					await client.db.delete(path);
					await buttonInteraction.reply({
						content:
							lang.notifier_config_message_command_work_on_enable,
						flags: [1 << 6]
					});
				}

				await message.edit({ embeds: [helpEmbed.setFields(fields())] });
			} catch (e) {
				logger.err(e);
			}
		});

		collector.on("end", async () => {
			buttons.components.forEach((x) => {
				x.setDisabled(true);
			});
			await message.edit({ components: [buttons] });
		});
	}
};
