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

import { ChatInputCommandInteraction, Client, Message } from "discord.js";

import { LanguageData } from "../../../../types/languageData.js";
import { SubCommand } from "../../../../types/command.js";

/** `▰▰▰▱▱▱▱▱▱▱`, ten steps. */
function meter(value: number, max: number): string {
	const filled = Math.max(0, Math.min(10, Math.round((value / max) * 10)));
	return `\`${"▰".repeat(filled)}${"▱".repeat(10 - filled)}\``;
}

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData,
		args?: string[]
	) => {
		// Nombre entre 0 et 100
		const random = client.func.random.secureRandomInt(0, 99);

		// The picked user, or who ran the command (no member outside a server)
		const user =
			(await client.func.method
				.options(interaction, args)
				.user("user", 0)) || client.func.method.authorOf(interaction);

		await client.modules.uiCard.sendCard(
			client,
			interaction,
			client.modules.uiCard.buildCard({
				accent: client.modules.uiCard.ACCENT.neutral,
				emoji: client.iHorizon_Emojis.AntiSpam_Sparkles,
				title: lang.fun_card_trans_title,
				fields: [
					{ label: lang.utils_label_member, value: user.toString() },
					{
						label: lang.fun_label_score,
						value: `${meter(random, 100)} **${random}%**`
					}
				],
				signature: await client.modules.uiCard.botSignature(
					client,
					interaction.guildId
				)
			})
		);
	}
};
