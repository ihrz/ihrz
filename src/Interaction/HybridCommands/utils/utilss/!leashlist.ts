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

import { LanguageData } from "../../../../../types/languageData.js";

import { SubCommand } from "../../../../../types/command.js";

const PER_PAGE = 10;

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData
	) => {
		// Guard's Typing
		if (
			!client.user ||
			!interaction.member ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const { maxLeashTime } =
			await client.modules.memberToolsManager.getLeashConfig(
				client,
				interaction.guild.id
			);
		const fetchedData = await client.modules.memberToolsManager.getLeashes(
			client,
			interaction.guild.id
		);
		const activeLeashes = client.modules.memberToolsManager.activeLeashes(
			fetchedData,
			maxLeashTime
		);

		if (activeLeashes.length !== fetchedData.length) {
			await client.db.set(
				`${interaction.guildId}.UTILS.LEASH`,
				activeLeashes
			);
		}

		if (activeLeashes.length === 0) {
			await client.func.method.interactionSend(interaction, {
				content: lang.util_leashlist_no_data.replace(
					"${emoji_No}",
					client.iHorizon_Emojis.AntiSpam_Cross
				)
			});
			return;
		}

		const e = client.iHorizon_Emojis;
		const pages = Math.ceil(activeLeashes.length / PER_PAGE);
		const signature = await client.modules.uiCard.botSignature(
			client,
			interaction.guildId
		);

		await client.modules.uiCard.sendPaginatedCard({
			client,
			interaction,
			lang,
			pages,
			timeoutMs: 60_000 * 15,
			render: (page) =>
				client.modules.uiCard.buildCard({
					accent: client.modules.uiCard.ACCENT.info,
					emoji: e.AntiSpam_Link,
					title: lang.util_leashlist_embed_title,
					description: `-# ${lang.util_leashlist_card_count.replace("${count}", String(activeLeashes.length))}`,
					blocks: [
						activeLeashes
							.slice(page * PER_PAGE, (page + 1) * PER_PAGE)
							.map((leash) => {
								const expires = Math.floor(
									(leash.timestamp + maxLeashTime) / 1000
								);
								return `<@${leash.dom}> → <@${leash.sub}>\n-# ${lang.util_leashlist_card_expires} <t:${expires}:R>`;
							})
							.join("\n")
					],
					footer: client.modules.uiCard.pageLabel(lang, page, pages),
					signature
				})
		});
	}
};
