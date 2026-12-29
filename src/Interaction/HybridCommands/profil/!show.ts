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
	ChatInputCommandInteraction,
	Client,
	EmbedBuilder,
	Message,
	time
} from "discord.js";
import { LanguageData } from "../../../../types/languageData.js";

import { SubCommand } from "../../../../types/command.js";
import { profilTable, dashboardTable } from "../../../Events/client/ready.js";

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData,
		args?: string[]
	) => {
		const opts = client.func.method.options(interaction, args);
		const member =
			(await opts.user("user", 0)) ||
			client.func.method.authorOf(interaction);

		let description = await profilTable.get(`${member.id}.desc`);
		if (!description) description = lang.profil_not_description_set;

		let level = await client.db.get(
			`${interaction.guildId}.USER.${member.id}.XP_LEVELING.level`
		);
		if (!level) level = 0;

		let balance = await client.db.get(
			`${interaction.guildId}.USER.${member.id}.ECONOMY.money`
		);
		if (!balance) balance = 0;

		let age = await profilTable.get(`${member.id}.age`);
		if (!age) age = lang.profil_unknown;

		let gender = await profilTable.get(`${member.id}.gender`);

		if (
			(await client.db.get(`${interaction.guildId}.GUILD.LANG.lang`)) ===
			"fr-ME"
		) {
			if (gender === "♀ Female") gender = "une grosse teuch";
			if (gender === "♂ Male") gender = "une belle bite wAllah";
			if (gender === "⚧ Non-binary") gender = "jsp";
		}
		if (!gender) gender = lang.profil_unknown;

		let pronoun = await profilTable.get(`${member.id}.pronoun`);
		if (!pronoun) pronoun = lang.profil_unknown;

		let birthday = await profilTable.get(`${member.id}.birthday`);
		if (!birthday) {
			birthday = lang.profil_unknown;
		} else {
			// convert birthday to timestamp and transform timestamp to discord timestamp
			birthday = time(
				new Date(
					new Date().getFullYear(),
					parseInt(birthday.month) - 1,
					parseInt(birthday.day)
				),
				"R"
			);
		}

		const profil = new EmbedBuilder()
			.setTitle(
				lang.profil_embed_title
					.replaceAll("${memberTag}", member.username)
					.replace(
						"${emoji_Pin}",
						client.iHorizon_Emojis.AntiSpam_Pin
					)
			)
			.setDescription(`\`${description}\``)
			.addFields(
				{
					name: lang.profil_embed_fields_nickname,
					value: member.username,
					inline: false
				},
				{
					name: lang.profil_embed_fields_money,
					value: balance + lang.profil_embed_fields_money_value,
					inline: false
				},
				{
					name: lang.profil_embed_fields_xplevels,
					value: level + lang.profil_embed_fields_xplevels_value,
					inline: false
				},
				{
					name: lang.profil_embed_fields_age,
					value: age + lang.profil_embed_fields_age_value,
					inline: false
				},
				{
					name: lang.profil_embed_fields_gender,
					value: gender,
					inline: false
				},
				{
					name: lang.profil_embed_fields_pronouns,
					value: pronoun.replace("-", "/"),
					inline: false
				},
				{
					name: lang.profil_embed_fields_birthdate,
					value: birthday,
					inline: false
				}
			)
			.setColor("#ffa550")
			.setThumbnail(
				member.displayAvatarURL({ extension: "png", size: 1024 })
			)
			.setTimestamp()
			.setFooter(
				await client.func.displayBotName.footerBuilder(
					interaction.guildId!
				)
			);

		const embeds = [profil];

		// Nudge toward the public profile card, but only on the viewer's own
		// profile (it invites them to claim THEIR shareable card) AND only when
		// they don't already have one. The card lives on the dashboard; its state
		// is in the gateway-owned `dashboard` table, where PUBLIC_PROFILE.{userId}
		// exists once the user has set up their card (read-only here). A read
		// error falls back to showing the nudge (the original behaviour).
		if (member.id === client.func.method.authorOf(interaction).id) {
			let hasPublicCard = false;
			try {
				hasPublicCard = Boolean(
					await dashboardTable.get(`PUBLIC_PROFILE.${member.id}`)
				);
			} catch {
				hasPublicCard = false;
			}

			if (!hasPublicCard) {
				const publicCard = new EmbedBuilder()
					.setColor("#8b5cf6")
					.setTitle(lang.profil_public_card_title)
					.setDescription(
						lang.profil_public_card_description.replaceAll(
							"${username}",
							member.username
						)
					);

				embeds.push(publicCard);
			}
		}

		await client.func.method.interactionSend(interaction, {
			embeds,
			files: [
				await client.func.displayBotName.footerAttachmentBuilder(
					interaction
				)
			]
		});
		return;
	}
};
