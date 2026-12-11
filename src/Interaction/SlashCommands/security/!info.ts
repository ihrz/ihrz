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

import { ChatInputCommandInteraction, Client } from "discord.js";
import { LanguageData } from "../../../../types/languageData.js";
import { SubCommand } from "../../../../types/command.js";
import {
	readMember,
	VERIFY_ACCENT
} from "../../../core/modules/verification.js";
import { buildCard, notice, sendCard } from "../../../core/modules/uiCard.js";

const SHOWN = 20;

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached">,
		lang: LanguageData
	) => {
		const user = interaction.options.getUser("member", true);
		const member = await readMember(interaction.guildId, user.id);
		if (!member)
			return sendCard(
				client,
				interaction,
				notice(
					"info",
					lang.verify_info_none.replace("${member}", user.toString())
				)
			);
		const matches = member.matches
			.slice(0, SHOWN)
			.map((id) => `<@${id}> \`${id}\``);
		if (member.matches.length > SHOWN)
			matches.push(
				lang.verify_log_more.replace(
					"${accountCount}",
					String(member.matches.length - SHOWN)
				)
			);
		return sendCard(
			client,
			interaction,
			buildCard({
				accent: VERIFY_ACCENT,
				emoji: client.iHorizon_Emojis.AuthRestore_Shield,
				title: lang.verify_info_title.replace(
					"${username}",
					user.username
				),
				fields: [
					{
						label: lang.verify_info_status,
						value: lang[`verify_status_${member.status}`]
					},
					{
						label: lang.verify_info_at,
						value: `<t:${Math.floor(member.at / 1000)}:R>`
					},
					member.approvedBy
						? {
								label: lang.verify_info_approved_by,
								value: `<@${member.approvedBy}>`
							}
						: null
				],
				blocks: [
					matches.length
						? `**${lang.verify_log_matches}**\n${matches.join("\n")}`
						: lang.verify_info_no_match
				]
			})
		);
	}
};
