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

import { LanguageData } from "../../../../../types/languageData.js";
import { DatabaseStructure } from "../../../../../types/database_structure.js";

import { SubCommand } from "../../../../../types/command.js";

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
		const signature = await client.modules.uiCard.botSignature(
			client,
			interaction.guildId
		);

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
			.setEmoji(e.AntiSpam_Save);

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
				.setEmoji(config.enabled ? e.AntiSpam_Cross : e.AntiSpam_Check);

			const container = client.modules.uiCard.buildCard({
				accent: config.enabled
					? client.modules.uiCard.ACCENT.success
					: client.modules.uiCard.ACCENT.info,
				emoji: e.News,
				title: lang.autopublish_card_title,
				description: lang.autopublish_card_desc,
				fields: [
					{
						emoji: e.Ticket_Megaphone,
						label: lang.autopublish_field_status,
						value: config.enabled
							? `${e.AntiSpam_Check} ${lang.var_enabled}`
							: `${e.AntiSpam_Cross} ${lang.var_disabled}`
					},
					{
						emoji: e.AntiSpam_Channels,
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

		const og_response = await client.modules.uiCard.sendCard(
			client,
			interaction,
			render()
		);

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
						.setEmoji(e.AntiSpam_Check)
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
