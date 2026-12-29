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

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData,
		args?: string[]
	) => {
		if (
			!interaction.member ||
			!client.user ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const opts = client.func.method.options(interaction, args);
		const state = (opts.string("state", 0, true) ?? "").toLowerCase();
		const disable =
			state === "disable" ||
			state === "off" ||
			state === "false" ||
			state === "0";

		if (disable) {
			await client.db.set(
				`${interaction.guildId}.GUILD.GUILD_CONFIG.aiAssistantDisabled`,
				true
			);
		} else {
			await client.db.delete(
				`${interaction.guildId}.GUILD.GUILD_CONFIG.aiAssistantDisabled`
			);
		}

		await client.modules.uiCard.sendCard(
			client,
			interaction,
			client.modules.uiCard.notice(
				"success",
				disable
					? lang.guildconfig_ai_assistant_disabled
					: lang.guildconfig_ai_assistant_enabled
			)
		);
	}
};
