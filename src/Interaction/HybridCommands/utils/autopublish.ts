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
	ApplicationCommandType,
	ButtonBuilder,
	ButtonInteraction,
	ButtonStyle,
	ChannelSelectMenuBuilder,
	ChannelType,
	ChatInputCommandInteraction,
	Client,
	ComponentType,
	Message,
	MessageFlags,
	PermissionFlagsBits
} from "discord.js";

import { LanguageData } from "../../../../types/languageData.js";
import { DatabaseStructure } from "../../../../types/database_structure.js";

import { Command } from "../../../../types/command.js";
import {
	ACCENT,
	botSignature,
	buildCard,
	sendCard
} from "../../../core/modules/uiCard.js";

// Standalone command (not a /utils subcommand): Discord caps a command at 25
// options, and /utils is already full. It still lives under the "utils"
// category so it appears with the other utility commands in /help.
export const command: Command = {
	name: "autopublish",

	aliases: ["autopub", "crosspost"],

	description:
		"Auto-publish (crosspost) new messages posted in announcement channels",
	description_localizations: {
		fr: "Publier automatiquement les nouveaux messages des salons d'annonces",
		ja: "アナウンスチャンネルの新しいメッセージを自動で公開（クロスポスト）",
		ru: "Автоматически публиковать новые сообщения в каналах объявлений",
		"es-ES":
			"Publicar automáticamente los nuevos mensajes en los canales de anuncios",
		ko: "공지 채널의 새 메시지를 자동으로 게시(크로스포스트)해요",
		uk: "Автоматично публікувати нові повідомлення в каналах оголошень",
		de: "Neue Nachrichten in Ankündigungskanälen automatisch veröffentlichen",
		it: "Pubblica automaticamente i nuovi messaggi nei canali degli annunci",
		"pt-BR":
			"Publica automaticamente as novas mensagens nos canais de anúncios",
		pl: "Automatycznie publikuj nowe wiadomości na kanałach ogłoszeń"
	},

	thinking: false,
	category: "utils",
	permission: PermissionFlagsBits.Administrator,
	type: ApplicationCommandType.ChatInput,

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

		const stored = (await client.db.get(
			`${interaction.guildId}.GUILD.AUTOPUBLISH`
		)) as DatabaseStructure.AutoPublishSchema | undefined;

		// Draft kept in memory and written only when the author saves.
		const config: DatabaseStructure.AutoPublishSchema = {
			enabled: stored?.enabled ?? false,
			channels: Array.isArray(stored?.channels)
				? [...stored.channels]
				: []
		};

		const e = client.iHorizon_Emojis;
		const signature = await botSignature(client, interaction.guildId);

		const channelSelectMenu = new ChannelSelectMenuBuilder()
			.setCustomId("utils-autopublish-channel-selecter")
			.setChannelTypes([ChannelType.GuildAnnouncement])
			.setMaxValues(25)
			.setMinValues(0);

		if (config.channels.length >= 1) {
			channelSelectMenu.setDefaultChannels(config.channels);
		}

		const toggleButton = new ButtonBuilder().setCustomId(
			"utils-autopublish-toggle-button"
		);

		const saveButton = new ButtonBuilder()
			.setCustomId("utils-autopublish-save-button")
			.setStyle(ButtonStyle.Primary)
			.setLabel(lang.utils_label_save)
			.setEmoji(e.Save_Clip);

		const comp =
			new ActionRowBuilder<ChannelSelectMenuBuilder>().addComponents(
				channelSelectMenu
			);
		const comp_1 = new ActionRowBuilder<ButtonBuilder>().addComponents(
			toggleButton,
			saveButton
		);

		// Once saved, only the (disabled) buttons stay under the card.
		let saved = false;

		function render() {
			toggleButton
				.setStyle(
					config.enabled ? ButtonStyle.Danger : ButtonStyle.Success
				)
				.setLabel(
					config.enabled
						? lang.autopublish_toggle_disable
						: lang.autopublish_toggle_enable
				)
				.setEmoji(config.enabled ? e.No : e.Yes);

			const container = buildCard({
				accent: config.enabled ? ACCENT.success : ACCENT.info,
				emoji: e.News,
				title: lang.autopublish_card_title,
				description: lang.autopublish_card_desc,
				fields: [
					{
						emoji: e.Ticket_Megaphone,
						label: lang.autopublish_field_status,
						value: config.enabled
							? `${e.Yes} ${lang.var_enabled}`
							: `${e.No} ${lang.var_disabled}`
					},
					{
						emoji: e.Ticket_Hash,
						label: lang.autopublish_field_channels,
						value:
							config.channels.map((x) => `<#${x}>`).join(", ") ||
							lang.setjoinroles_var_none
					}
				],
				signature
			});
			if (saved) {
				container.addActionRowComponents(comp_1);
			} else {
				container
					.addActionRowComponents(comp)
					.addActionRowComponents(comp_1);
			}
			return container;
		}

		const refresh = () =>
			og_response.edit({ components: [render()] }).catch(() => undefined);

		const og_response = await sendCard(client, interaction, render());

		const collector = og_response.createMessageComponentCollector({
			componentType: ComponentType.ChannelSelect,
			time: 240_000,
			filter: (i) => i.user.id === interaction.member?.user.id
		});

		const buttonCollector = og_response.createMessageComponentCollector({
			componentType: ComponentType.Button,
			time: 240_000,
			filter: (i) => i.user.id === interaction.member?.user.id
		});

		collector.on("collect", async (channelInteraction) => {
			await channelInteraction.deferUpdate();

			if (
				!channelInteraction.guild?.members.me?.permissions.has(
					PermissionFlagsBits.ManageMessages
				)
			) {
				// The panel is a Components V2 message: it cannot take a plain
				// text edit, so the warning goes in an ephemeral reply.
				await channelInteraction.followUp({
					content: lang.autopublish_var_perm_issue,
					flags: [MessageFlags.Ephemeral]
				});
				return;
			}

			config.channels = channelInteraction.values;
			await refresh();
		});

		buttonCollector.on(
			"collect",
			async (buttonInteraction: ButtonInteraction) => {
				await buttonInteraction.deferUpdate();

				if (
					buttonInteraction.customId ===
					"utils-autopublish-toggle-button"
				) {
					config.enabled = !config.enabled;
					await refresh();
					return;
				}

				if (
					buttonInteraction.customId ===
					"utils-autopublish-save-button"
				) {
					saveButton
						.setStyle(ButtonStyle.Success)
						.setEmoji(e.Yes)
						.setDisabled(true);
					toggleButton.setDisabled(true);
					saved = true;

					await refresh();

					await client.db.set(
						`${interaction.guildId}.GUILD.AUTOPUBLISH`,
						config
					);

					collector.stop();
					buttonCollector.stop();
				}
			}
		);

		collector.on("end", async () => {
			comp.components.forEach((x) => {
				x.setDisabled(true);
			});
			comp_1.components.forEach((x) => {
				x.setDisabled(true);
			});
			await refresh();
		});
	}
};
