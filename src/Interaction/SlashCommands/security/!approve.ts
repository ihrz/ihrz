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
import { getVerifyConfig } from "../../../core/modules/verification.js";
import {
	decideHeld,
	decideRefusalText
} from "../../../core/modules/verificationDecisions.js";
import { notice, sendCard } from "../../../core/modules/uiCard.js";

// /verify approve: a held member (shared networks included) or a stored
// alternate account, through the same decision as the cards' buttons.
export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached">,
		lang: LanguageData
	) => {
		const user = interaction.options.getUser("member", true);
		const result = await decideHeld(
			interaction.guild,
			interaction.member,
			user.id,
			"approve",
			"command"
		);
		if (result.ok)
			return sendCard(
				client,
				interaction,
				notice(
					"success",
					lang.verify_approve_done.replace(
						"${member}",
						user.toString()
					)
				)
			);
		const config = await getVerifyConfig(client, interaction.guildId);
		return sendCard(
			client,
			interaction,
			notice(
				"danger",
				result.code === "not_held"
					? lang.verify_approve_unknown
					: decideRefusalText(lang, result, config?.roleId)
			)
		);
	}
};
