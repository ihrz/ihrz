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

const SHOWN = 20;

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached">,
		lang: LanguageData
	) => {
		const user = interaction.options.getUser("member", true);
		const member = await client.modules.verification.readMember(
			interaction.guildId,
			user.id
		);
		// A shared network keeps no record, only the hold.
		const hold = await client.modules.verification.readHold(
			interaction.guildId,
			user.id
		);
		if (!member && !hold)
			return client.modules.uiCard.sendCard(
				client,
				interaction,
				client.modules.uiCard.notice(
					"info",
					lang.verify_info_none.replace("${member}", user.toString())
				)
			);
		const ids = member?.matches ?? hold?.matches ?? [];
		const matches = ids.slice(0, SHOWN).map((id) => `<@${id}> \`${id}\``);
		if (ids.length > SHOWN)
			matches.push(
				lang.verify_log_more.replace(
					"${accountCount}",
					String(ids.length - SHOWN)
				)
			);
		return client.modules.uiCard.sendCard(
			client,
			interaction,
			client.modules.uiCard.buildCard({
				accent: client.modules.verification.VERIFY_ACCENT,
				emoji: client.iHorizon_Emojis.AuthRestore_Shield,
				title: lang.verify_info_title.replace(
					"${username}",
					user.username
				),
				fields: [
					member && {
						label: lang.verify_info_status,
						value: lang[`verify_status_${member.status}`]
					},
					member && {
						label: lang.verify_info_at,
						value: `<t:${Math.floor(member.at / 1000)}:R>`
					},
					member?.approvedBy
						? {
								label: lang.verify_info_approved_by,
								value: `<@${member.approvedBy}>`
							}
						: null,
					hold && {
						label: lang.verify_info_held,
						value: lang.verify_info_held_value
							.replace(
								"${reason}",
								client.modules.verificationDecisions.holdReasonText(
									lang,
									hold
								)
							)
							.replace(
								"${time}",
								`<t:${Math.floor(hold.at / 1000)}:R>`
							)
					},
					hold?.network
						? {
								label: lang.verify_log_network,
								value: lang[`verify_network_${hold.network}`]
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
