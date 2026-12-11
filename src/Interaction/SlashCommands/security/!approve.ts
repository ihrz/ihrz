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
	approveMember,
	getVerifyConfig,
	giveVerifiedRole,
	notifyDecision,
	readMember,
	roleProblemText
} from "../../../core/modules/verification.js";
import { notice, sendCard } from "../../../core/modules/uiCard.js";

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached">,
		lang: LanguageData
	) => {
		const user = interaction.options.getUser("member", true);
		if (!(await readMember(interaction.guildId, user.id)))
			return sendCard(
				client,
				interaction,
				notice("danger", lang.verify_approve_unknown)
			);
		const config = await getVerifyConfig(client, interaction.guildId);
		const member = await interaction.guild.members
			.fetch(user.id)
			.catch(() => null);
		if (member && config) {
			const problem = await giveVerifiedRole(
				member,
				config,
				lang.verify_reason_approved
			);
			if (problem)
				return sendCard(
					client,
					interaction,
					notice(
						"danger",
						roleProblemText(lang, problem, config.roleId)
					)
				);
		}
		await approveMember(interaction.guildId, user.id, interaction.user.id);
		await notifyDecision(
			client,
			interaction.guild,
			config,
			lang,
			user.id,
			"approved"
		);
		return sendCard(
			client,
			interaction,
			notice(
				"success",
				lang.verify_approve_done.replace("${member}", user.toString())
			)
		);
	}
};
