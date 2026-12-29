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

/** New members get between this many seconds (default 150) to solve the captcha. */
const MIN_SECONDS = 30;
const MAX_SECONDS = 600;

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached">,
		lang: LanguageData
	) => {
		// Guard's Typing
		if (
			!interaction.member ||
			!client.user ||
			!interaction.user ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const seconds = interaction.options.getInteger("seconds");

		if (
			typeof seconds !== "number" ||
			!Number.isInteger(seconds) ||
			seconds < MIN_SECONDS ||
			seconds > MAX_SECONDS
		) {
			await client.func.method.interactionSend(interaction, {
				content: lang.security_captcha_timeout_invalid
			});
			return;
		}

		await client.db.set(
			`${interaction.guildId}.SECURITY.captchaTimeout`,
			seconds
		);

		await client.func.method.interactionSend(interaction, {
			content: lang.security_captcha_timeout_set
				.replace("${author}", interaction.user.toString())
				.replace("${seconds}", seconds.toString())
		});
	}
};
