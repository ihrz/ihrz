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
	ChatInputCommandInteraction,
	Client,
	ColorResolvable,
	ComponentType,
	EmbedBuilder,
	Message
} from "discord.js";

import { LanguageData } from "../../../../types/languageData.js";

import { SubCommand } from "../../../../types/command.js";
import { profilTable } from "../../../Events/client/ready.js";

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData
	) => {
		const birthday = (await profilTable.get(
			`${interaction.member?.user.id}.birthday`
		)) || {
			day: null,
			month: null,
			year: null
		};

		const buttons = [
			new ButtonBuilder()
				.setStyle(ButtonStyle.Secondary)
				.setLabel(lang.profil_birthday_month_button_label)
				.setEmoji(client.iHorizon_Emojis.AntiSpam_Schedule)
				.setCustomId("set_month"),
			new ButtonBuilder()
				.setStyle(ButtonStyle.Secondary)
				.setLabel(lang.profil_birthday_day_button_label)
				.setEmoji(client.iHorizon_Emojis.AntiSpam_Schedule)
				.setCustomId("set_day"),
			new ButtonBuilder()
				.setStyle(ButtonStyle.Secondary)
				.setLabel(lang.profil_birthday_year_button_label)
				.setEmoji(client.iHorizon_Emojis.AntiSpam_Schedule)
				.setCustomId("set_year"),
			new ButtonBuilder()
				.setStyle(ButtonStyle.Success)
				.setLabel(lang.var_confirm)
				.setEmoji(client.iHorizon_Emojis.AntiSpam_Check)
				.setCustomId("set_confirm")
		];

		// function to generate random color in hex format
		function randomColor() {
			return (
				"#" +
				client.func.random.secureRandomInt(0, 16777214).toString(16)
			);
		}

		const introduction = lang.profil_birthday_embed_introduction
			.replaceAll(
				"${emoji_Sparkles}",
				client.iHorizon_Emojis.AntiSpam_Sparkles
			)
			.replace("${emoji_Crown}", client.iHorizon_Emojis.AntiSpam_Crown)
			.replace("${author}", interaction.member?.toString() as string);

		// function to get the current birthday
		function getBirthdayString(): string {
			return lang.profil_birthday_embed_current_birthday
				.replace("${emoji_Pin}", client.iHorizon_Emojis.AntiSpam_Pin)
				.replace("${birthdayMonth}", birthday.month)
				.replace("${birthdayDay}", birthday.day)
				.replace("${birthdayYear}", birthday.year);
		}

		const embed = new EmbedBuilder()
			.setColor("#0092cc")
			.setTitle(lang.profil_birthday_embed_title)
			.setThumbnail(
				(interaction.member?.displayAvatarURL() ||
					interaction.member?.user.displayAvatarURL()) as string
			)
			.setDescription(introduction + getBirthdayString())
			.setFooter(
				await client.func.displayBotName.footerBuilder(
					interaction.guildId!
				)
			);

		const og_interaction = await client.func.method.interactionSend(
			interaction,
			{
				embeds: [embed],
				components: [
					new ActionRowBuilder<ButtonBuilder>().addComponents(buttons)
				],
				files: [
					await client.func.displayBotName.footerAttachmentBuilder(
						interaction
					)
				]
			}
		);

		// loop to change the color of the embed every 5 seconds
		const cool_loop = setInterval(() => {
			try {
				if (!og_interaction) return;

				embed.setColor(randomColor() as ColorResolvable);
				og_interaction.edit({ embeds: [embed] }).catch(() => false);
			} catch {
				// best effort: a failed colour tick is ignored.
			}
		}, 3500);

		const collector = og_interaction.createMessageComponentCollector({
			time: 1_800_000,
			componentType: ComponentType.Button
		});

		collector.on("collect", async (buttonInteraction) => {
			// check if the user is the same as the one who initiated the command
			if (buttonInteraction.user.id !== interaction.member?.user.id) {
				await buttonInteraction.reply({
					content: lang.help_not_for_you,
					flags: [1 << 6]
				});
				return;
			}

			// get the wanted value
			const value = buttonInteraction.customId.split("_")[1];

			switch (value) {
				case "month":
					set_month(buttonInteraction);
					break;
				case "day":
					set_day(buttonInteraction);
					break;
				case "year":
					set_year(buttonInteraction);
					break;
				case "confirm":
					// send a confirmation message
					await buttonInteraction.reply({
						content: lang.ticket_panel_saved_conf,
						flags: [1 << 6]
					});
					// stop the collector
					collector.stop();
					break;
			}
		});

		collector.on("end", async () => {
			// update the embed
			embed.setDescription(introduction + getBirthdayString());

			// disable the buttons
			buttons.forEach((button) => button.setDisabled(true));

			// edit the message
			await og_interaction.edit({
				embeds: [embed],
				components: [
					new ActionRowBuilder<ButtonBuilder>().addComponents(buttons)
				]
			});

			// clear the interval
			clearInterval(cool_loop);
		});

		async function set_year(buttonInteraction: ButtonInteraction) {
			// create a modal to get the year
			const modal = await client.func.modalHelper.iHorizonModalResolve(
				{
					title: lang.profil_birthday_modal1_title,
					customId: "set_year",
					deferUpdate: false,
					fields: [
						{
							customId: "year",
							label: lang.profil_birthday_modal1_fields1_label,
							style: 1,
							required: true,
							maxLength: 4,
							minLength: 4
						}
					]
				},
				buttonInteraction
			);

			if (!modal) return;

			// get the year
			const year = modal.fields.getTextInputValue("year");

			// check if the year is valid
			if (
				Number.isNaN(parseInt(year)) ||
				parseInt(year) > new Date().getFullYear() ||
				parseInt(year) < 1900
			) {
				await modal.reply({
					content: lang.profil_birthday_invalid_year,
					flags: [1 << 6]
				});
				return;
			}

			// check if the year is already set
			if (birthday.year === year) {
				await modal.reply({
					content: lang.profil_birthday_year_already_set,
					flags: [1 << 6]
				});
				return;
			}

			// set the year
			await profilTable.set(
				`${buttonInteraction.user.id}.birthday.year`,
				year
			);
			birthday.year = year;

			// send a confirmation message
			await modal.reply({
				content: lang.profil_birthday_year_set,
				flags: [1 << 6]
			});

			// update the embed
			embed.setDescription(introduction + getBirthdayString());

			await og_interaction.edit({ embeds: [embed] });

			return;
		}

		async function set_month(buttonInteraction: ButtonInteraction) {
			// create a modal to get the month
			const modal = await client.func.modalHelper.iHorizonModalResolve(
				{
					title: lang.profil_birthday_modal2_title,
					customId: "set_month",
					deferUpdate: false,
					fields: [
						{
							customId: "month",
							label: lang.profil_birthday_modal2_fields1_label,
							style: 1,
							required: true,
							maxLength: 2,
							minLength: 1
						}
					]
				},
				buttonInteraction
			);

			if (!modal) return;

			// get the month
			// "5" is May: stored as "05", the two-digit format it always had.
			const month = modal.fields
				.getTextInputValue("month")
				.trim()
				.padStart(2, "0");

			// check if the month is valid
			if (
				Number.isNaN(parseInt(month)) ||
				parseInt(month) > 12 ||
				parseInt(month) < 1
			) {
				await modal.reply({
					content: lang.profil_birthday_invalid_month,
					flags: [1 << 6]
				});
				return;
			}

			// check if the month is already set
			if (birthday.month === month) {
				await modal.reply({
					content: lang.profil_birthday_month_already_set,
					flags: [1 << 6]
				});
				return;
			}

			// set the month
			await profilTable.set(
				`${buttonInteraction.user.id}.birthday.month`,
				month
			);
			birthday.month = month;

			// send a confirmation message
			await modal.reply({
				content: lang.profil_birthday_month_set,
				flags: [1 << 6]
			});

			// update the embed
			embed.setDescription(introduction + getBirthdayString());

			await og_interaction.edit({ embeds: [embed] });

			return;
		}

		async function set_day(buttonInteraction: ButtonInteraction) {
			// create a modal to get the day
			const modal = await client.func.modalHelper.iHorizonModalResolve(
				{
					title: lang.profil_birthday_modal3_title,
					customId: "set_day",
					deferUpdate: false,
					fields: [
						{
							customId: "day",
							label: lang.profil_birthday_modal3_fields1_label,
							style: 1,
							required: true,
							maxLength: 2,
							minLength: 1
						}
					]
				},
				buttonInteraction
			);

			if (!modal) return;

			// get the day
			const day = modal.fields
				.getTextInputValue("day")
				.trim()
				.padStart(2, "0");

			// check if the day is valid
			if (
				Number.isNaN(parseInt(day)) ||
				parseInt(day) > 31 ||
				parseInt(day) < 1
			) {
				await modal.reply({
					content: lang.profil_birthday_invalid_day,
					flags: [1 << 6]
				});
				return;
			}

			// check if the day is already set
			if (birthday.day === day) {
				await modal.reply({
					content: lang.profil_birthday_day_already_set,
					flags: [1 << 6]
				});
				return;
			}

			// set the day
			await profilTable.set(
				`${buttonInteraction.user.id}.birthday.day`,
				day
			);
			birthday.day = day;

			// send a confirmation message
			await modal.reply({
				content: lang.profil_birthday_day_set,
				flags: [1 << 6]
			});

			// update the embed
			embed.setDescription(introduction + getBirthdayString());

			await og_interaction.edit({ embeds: [embed] });

			return;
		}
	}
};
