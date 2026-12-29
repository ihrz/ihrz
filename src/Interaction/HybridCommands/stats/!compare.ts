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

import { ChatInputCommandInteraction, Client, Message, User } from "discord.js";

import { LanguageData } from "../../../../types/languageData.js";
import { SubCommand } from "../../../../types/command.js";

// /stats compare user1 user2: two members side by side over 30 days.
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
		const a: User | null = (await opts.user("user1", 0)) ?? null;
		const b: User | null = (await opts.user("user2", 1)) ?? null;
		if (!a || !b || a.id === b.id) {
			await client.modules.uiCard.sendCard(
				client,
				interaction,
				client.modules.uiCard.notice(
					"warning",
					`${client.iHorizon_Emojis.AntiSpam_Warn} ${lang.stats_compare_same}`
				)
			);
			return;
		}

		const ctx = await client.modules.statsCommand.statsContext(
			client,
			interaction,
			lang
		);
		const views = await client.modules.statsCommand.compareView(
			ctx,
			a.id,
			b.id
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
		const name = (u: User) =>
			interaction.guild!.members.cache.get(u.id)?.displayName ??
			u.displayName;
		await client.modules.statsCommand.sendStatsCard(ctx, {
			title: lang.stats_title_compare
				.replace("${a}", name(a))
				.replace("${b}", name(b)),
			emoji: client.iHorizon_Emojis.AntiSpam_Stats,
			views
		});
	}
};
