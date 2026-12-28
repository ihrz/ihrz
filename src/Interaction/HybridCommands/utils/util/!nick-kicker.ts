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
	Message,
	MessageFlags,
	StringSelectMenuBuilder,
	StringSelectMenuOptionBuilder,
	ActionRowBuilder,
	ComponentType,
	TextInputStyle,
	StringSelectMenuInteraction,
	CacheType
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

		const baseData = ((await client.db.get(
			`${interaction.guild.id}.UTILS.NICK_KICKER`
		)) || {
			enabled: true,
			words: []
		}) as DatabaseStructure.NickKickerData;

		const e = client.iHorizon_Emojis;
		const signature = await client.modules.uiCard.botSignature(
			client,
			interaction.guildId
		);

		const selectMenu = new StringSelectMenuBuilder()
			.setCustomId("nick-kicker")
			.setPlaceholder(lang.ticket_panel_change_option_select_placeholder)
			.addOptions(
				new StringSelectMenuOptionBuilder()
					.setLabel(lang.rolesaver_embed_fields_1_name)
					.setValue("enable")
					.setDescription(lang.util_nick_kicker_enable_desc)
					.setEmoji(e.AntiSpam_Check),
				new StringSelectMenuOptionBuilder()
					.setLabel(lang.util_nick_kicker_disable)
					.setValue("disable")
					.setDescription(lang.util_nick_kicker_disable_desc)
					.setEmoji(e.AntiSpam_Cross),
				new StringSelectMenuOptionBuilder()
					.setLabel(lang.util_nick_kicker_add_word)
					.setValue("add")
					.setDescription(lang.util_nick_kicker_add_desc)
					.setEmoji(e.AntiSpam_Plus),
				new StringSelectMenuOptionBuilder()
					.setLabel(lang.util_nick_kicker_remove_word2)
					.setValue("remove")
					.setDescription(lang.util_nick_kicker_remove_desc)
					.setEmoji(e.AntiSpam_Minus)
			);

		const row =
			new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(
				selectMenu
			);

		/** The card, with `actions` (the main menu by default) inside it. */
		function render(
			actions: ActionRowBuilder<StringSelectMenuBuilder> = row,
			hint?: string
		) {
			return client.modules.uiCard
				.buildCard({
					accent: baseData.enabled
						? client.modules.uiCard.ACCENT.success
						: client.modules.uiCard.ACCENT.neutral,
					emoji: e.AntiSpam_Tag,
					title: lang.nick_kicker_card_title,
					description: lang.util_nick_kicker_embed_desc,
					fields: [
						{
							emoji: baseData.enabled
								? e.AntiSpam_Check
								: e.AntiSpam_Cross,
							label: lang.nick_kicker_label_status,
							value: baseData.enabled
								? lang.var_enabled
								: lang.var_disabled
						},
						{
							emoji: e.AntiSpam_Member,
							label: lang.nick_kicker_label_words,
							value:
								baseData.words.length === 0
									? lang.var_none
									: baseData.words
											.map((w) => `\`${w}\``)
											.join(", ")
						}
					],
					blocks: [hint && `-# ${hint}`],
					footer: `${baseData.words.length}/15`,
					signature
				})
				.addActionRowComponents(actions);
		}

		const ogInteraction = await client.modules.uiCard.sendCard(
			client,
			interaction,
			render()
		);

		const collector = ogInteraction.createMessageComponentCollector({
			time: 60_000 * 15,
			componentType: ComponentType.StringSelect
		});

		collector.on("collect", async (i) => {
			if (i.user.id !== interaction.member?.user.id) return;

			if (i.values[0] === "enable") {
				await i.deferUpdate();
				await EnableModule();
			} else if (i.values[0] === "disable") {
				await i.deferUpdate();
				await DisableModule();
			} else if (i.values[0] === "add") {
				await AddWord(i);
			} else if (i.values[0] === "remove") {
				await i.deferUpdate();
				await RemoveWord(i);
			} else if (i.values[0].startsWith("nick-kicker-remove")) {
				await i.deferUpdate();
				const word = i.values[0].split("-")[3];
				baseData.words = baseData.words.filter((w) => w !== word);
				await client.db.set(
					`${interaction.guild!.id}.UTILS.NICK_KICKER`,
					baseData
				);

				await ogInteraction.edit({ components: [render()] });
			}
		});

		async function EnableModule() {
			baseData.enabled = true;
			await client.db.set(
				`${interaction.guild!.id}.UTILS.NICK_KICKER`,
				baseData
			);

			await ogInteraction.edit({ components: [render()] });
		}

		async function DisableModule() {
			baseData.enabled = false;
			await client.db.set(
				`${interaction.guild!.id}.UTILS.NICK_KICKER`,
				baseData
			);

			await ogInteraction.edit({ components: [render()] });
		}

		async function AddWord(i: StringSelectMenuInteraction<CacheType>) {
			// if words are more than 15
			if (baseData.words.length >= 15) {
				await i.reply({
					content: lang.util_nick_kicker_words_max_15,
					flags: [1 << 6]
				});
				return;
			}

			const modal = await client.func.modalHelper.iHorizonModalResolve(
				{
					title: lang.util_nick_kicker_add_word,
					customId: "nick-kicker-add",
					deferUpdate: true,
					fields: [
						{
							customId: "word",
							label: client.func.helper.capitalizeFirstLetter(
								lang.util_nick_kicker_words
							),
							style: TextInputStyle.Short,
							required: true,
							maxLength: 20,
							minLength: 1
						}
					]
				},
				i
			);

			let word = modal?.fields.getTextInputValue("word") || lang.var_none;
			word = word.toLowerCase().substring(0, 20);
			baseData.words.push(word);
			await client.db.set(
				`${interaction.guild!.id}.UTILS.NICK_KICKER`,
				baseData
			);

			await ogInteraction.edit({ components: [render()] });
		}

		async function RemoveWord(i: StringSelectMenuInteraction<CacheType>) {
			// if there is no word to remove
			if (baseData.words.length === 0) {
				// A Components V2 message cannot take plain text: tell the
				// author in an ephemeral reply instead.
				await i.followUp({
					content: lang.util_nick_kicker_no_word_to_remove,
					flags: [MessageFlags.Ephemeral]
				});
				return;
			}

			// make select menu for remove word
			const selectMenu = new StringSelectMenuBuilder()
				.setCustomId("nick-kicker-remove")
				.setPlaceholder(lang.util_nick_kicker_select_to_remove)
				.addOptions(
					baseData.words.map((word) => {
						return new StringSelectMenuOptionBuilder()
							.setLabel(word)
							.setValue("nick-kicker-remove-" + word)
							.setDescription(lang.util_nick_kicker_remove_word)
							.setEmoji(e.AntiSpam_Minus);
					})
				);

			const removeRow =
				new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(
					selectMenu
				);

			await ogInteraction.edit({
				components: [
					render(removeRow, lang.util_nick_kicker_select_to_remove)
				]
			});
		}

		collector.on("end", async (_, reason) => {
			if (reason === "legit") return;
			selectMenu.setDisabled(true);
			await ogInteraction
				.edit({ components: [render()] })
				.catch(() => undefined);
		});
	}
};
