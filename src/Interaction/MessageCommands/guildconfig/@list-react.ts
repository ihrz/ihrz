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
	Client,
	Message,
	PermissionsBitField,
	ComponentType
} from "discord.js";

import { LanguageData } from "../../../../types/languageData.js";
import { Command } from "../../../../types/command.js";
import { DatabaseStructure } from "../../../../types/database_structure.js";
export const command: Command = {
	name: "list-react",
	aliases: ["react-list", "listreact", "reactlist"],

	description: "Show all specific messages saved to be react",
	description_localizations: {
		fr: "Afficher tous les messages spécifiques enregistrés pour être réagis",
		ja: "リアクション用に保存された全特定メッセージを表示",
		ru: "Показать сохраненные сообщения для реакций",
		"es-ES":
			"Mostrar todos los mensajes específicos guardados para reaccionar",
		ko: "반응하도록 저장된 메시지를 모두 보여줘요",
		uk: "Показати всі збережені повідомлення для реакцій",
		de: "Zeigt alle gespeicherten Nachrichten für Reaktionen",
		it: "Mostra tutti i messaggi salvati a cui reagire",
		"pt-BR": "Mostra todas as mensagens salvas para reagir",
		pl: "Pokazuje wszystkie zapisane wiadomości do reakcji"
	},

	thinking: false,
	category: "guildconfig",
	type: "PREFIX_IHORIZON_COMMAND",
	permission: PermissionsBitField.Flags.AddReactions,
	run: async (
		client: Client,
		interaction: Message<true>,
		lang: LanguageData
	) => {
		const all_specific_message: DatabaseStructure.DbGuildObject["REACT_MSG"] =
			(await client.db.get(`${interaction.guildId}.GUILD.REACT_MSG`)) ||
			{};

		let currentPage = 0;

		const pages: string[] = [];

		Object.entries(all_specific_message!).forEach(([key, value]) => {
			pages.push(
				lang.list_react_embed_msg
					.replace("${key}", key)
					.replace("${value}", value)
			);
		});

		if (pages.length === 0) {
			await interaction.reply({
				content: lang.list_react_nothing_found,
				allowedMentions: { repliedUser: false }
			});
			return;
		}

		const signature = await client.modules.uiCard.botSignature(
			client,
			interaction.guildId
		);
		const createEmbed = async () => {
			const container = client.modules.uiCard.buildCard({
				accent: client.modules.uiCard.ACCENT.info,
				emoji: client.iHorizon_Emojis.AntiSpam_Sparkles,
				title: lang.guildconfig_list_react_title,
				description: pages[currentPage],
				signature,
				footer: client.modules.uiCard.pageLabel(
					lang,
					currentPage,
					pages.length
				)
			});
			container.addActionRowComponents(
				row as ActionRowBuilder<ButtonBuilder>
			);
			return container;
		};

		const row = new ActionRowBuilder().addComponents(
			new ButtonBuilder()
				.setCustomId("previousPage")
				.setLabel("<<<")
				.setStyle(ButtonStyle.Secondary),
			new ButtonBuilder()
				.setCustomId("nextPage")
				.setLabel(">>>")
				.setStyle(ButtonStyle.Secondary)
		);

		const messageEmbed = await interaction.reply({
			...client.modules.uiCard.cardPayload(await createEmbed()),
			allowedMentions: { parse: [], repliedUser: false }
		} as never);

		const collector = messageEmbed.createMessageComponentCollector({
			filter: async (i) => {
				await i.deferUpdate();
				return interaction.author.id === i.user.id;
			},
			time: 60_000 * 16 // 16 minutes
		});

		collector.on("collect", async (interaction: { customId: string }) => {
			if (interaction.customId === "previousPage") {
				currentPage = (currentPage - 1 + pages.length) % pages.length;
			} else if (interaction.customId === "nextPage") {
				currentPage = (currentPage + 1) % pages.length;
			}

			messageEmbed
				.edit(
					client.modules.uiCard.cardPayload(
						await createEmbed()
					) as never
				)
				.catch(() => null);
		});

		collector.on("end", () => {
			row.components.forEach((component) => {
				if (
					client.func.typeGuards.isComponentBuilder(
						component,
						ComponentType.Button
					)
				) {
					(component as ButtonBuilder).setDisabled(true);
				}
			});
			(async () =>
				messageEmbed.edit(
					client.modules.uiCard.cardPayload(
						await createEmbed()
					) as never
				))().catch(() => null);
		});
	}
};
