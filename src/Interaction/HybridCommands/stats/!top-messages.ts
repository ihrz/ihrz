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
import { Period } from "../../../core/modules/statsCommand.js";

// /stats top-messages [period] [limit]: the members with the most messages.
const PERIODS: Record<string, Period> = {
	daily: "1d",
	weekly: "7d",
	monthly: "30d"
};

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData,
		args?: string[]
	) => {
		if (
			!client.user ||
			!interaction.member ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const opts = client.func.method.options(interaction, args);
		const periodKey = opts.string("period", 0)?.toLowerCase() ?? null;
		// Prefix: an unreadable limit reads 0, which falls back to 10 below.
		const limit = opts.integer("limit", 1);
		const period = PERIODS[periodKey ?? ""] ?? "30d";
		const count = Math.min(
			15,
			Math.max(3, Number.isFinite(limit) && limit ? limit : 10)
		);

		const ctx = await client.modules.statsCommand.statsContext(
			client,
			interaction,
			lang
		);
		const views = await client.modules.statsCommand.topView(
			ctx,
			"messages",
			period,
			count
		);
		if (!views) {
			await client.modules.uiCard.sendCard(
				client,
				interaction,
				client.modules.uiCard.notice(
					"info",
					`${client.iHorizon_Emojis.AntiSpam_Stats} ${lang.stats_card_no_data}`
				)
			);
			return;
		}
		await client.modules.statsCommand.sendStatsCard(ctx, {
			title: lang.stats_title_top_messages,
			emoji: client.iHorizon_Emojis.AntiSpam_Crown,
			accent: 0x6c8bff,
			views
		});
	}
};
