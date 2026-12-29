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
		const opts = client.func.method.options(interaction, args);
		const user = await opts.user("user", 0);

		if (!user) {
			await client.func.method.interactionSend(interaction, {
				content: lang.baninfo_user_not_found
			});
			return;
		}

		const info = interaction.guild
			? await client.modules.moderationOps.getBanInfo(
					interaction.guild,
					user.id
				)
			: null;

		if (!info) {
			await client.func.method.interactionSend(interaction, {
				content: lang.baninfo_not_banned
			});
			return;
		}

		const ban_info = info.ban;
		const e = client.iHorizon_Emojis;
		const bannedAt = info.bannedAt
			? Math.floor(info.bannedAt / 1000)
			: null;
		const executor = info.executor;

		await client.modules.uiCard.sendCard(
			client,
			interaction,
			client.modules.uiCard.buildCard({
				accent: client.modules.uiCard.ACCENT.danger,
				emoji: e.AntiSpam_Ban,
				title: lang.baninfo_card_title.replace(
					"${user}",
					user.displayName
				),
				thumbnail: user.displayAvatarURL({
					forceStatic: false,
					size: 256
				}),
				fields: [
					{
						emoji: e.AntiSpam_Member,
						label: lang.utils_label_member,
						value: `${user} (\`${user.id}\`)`
					},
					{
						emoji: e.AntiSpam_Schedule,
						label: lang.var_ban_date,
						value: bannedAt
							? `<t:${bannedAt}:D> · <t:${bannedAt}:R>`
							: lang.var_unknown
					},
					{
						emoji: e.AntiSpam_Shield,
						label: lang.var_banned_by,
						value: executor
							? `<@${executor.id}> (\`${executor.tag}\`)`
							: lang.var_unknown
					},
					{
						emoji: e.AntiSpam_Paper,
						label: lang.var_reason,
						value: ban_info.reason || lang.blacklist_var_no_reason
					}
				],
				signature: await client.modules.uiCard.botSignature(
					client,
					interaction.guildId
				)
			})
		);
		return;
	}
};
