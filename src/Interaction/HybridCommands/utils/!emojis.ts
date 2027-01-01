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

import { Client, ChatInputCommandInteraction, Message } from "discord.js";

import { LanguageData } from "../../../../types/languageData.js";

import { SubCommand } from "../../../../types/command.js";
import { sleep } from "bun";

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData,
		args?: string[]
	) => {
		// Guard's Typing
		if (
			!client.user ||
			!interaction.member ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		// Cloning each emoji hits the Discord API and the loop sleeps 6s between
		// them, so a slash interaction must be acknowledged right away (a prefix
		// message needs none); otherwise the final card replies past the 3s
		// window and Discord answers 10062 Unknown interaction.
		if (client.func.method.isSlash(interaction)) {
			await interaction.deferReply().catch(() => undefined);
		}

		const str =
			client.func.method
				.options(interaction, args)
				.longString("emojis", 0)
				?.split(" ") ?? [];

		let cnt: number = 0;
		let nemj: string = "";

		for (const emoji of str) {
			const match = emoji.match(/:(\w+):(\d+)>/);
			if (match) {
				const isAnimated = emoji.startsWith("<a:");

				await interaction.guild?.emojis
					.create({
						attachment: `${interaction.client.version.discord.cdnUrl}/emojis/${match[2]}.${isAnimated ? "gif" : "png"}`,
						name: match[1]
					})
					.then((emoji) => {
						client.func.method.channelSend(
							interaction,
							lang.emoji_send_new_emoji
								.replace("${emojiName}", emoji.name!)
								.replace("${emoji}", emoji.toString())
						);

						cnt++;
						nemj += `<${isAnimated ? "a:" : ":"}${emoji.name}:${emoji.id}>`;
					})
					.catch(() => {
						client.func.method.channelSend(
							interaction,
							lang.emoji_send_err_emoji.replace(
								"${emojiName}",
								emoji
							)
						);
					});

				await sleep(6000);
			}
		}

		await client.modules.uiCard
			.sendCard(
				client,
				interaction,
				client.modules.uiCard.buildCard({
					accent: cnt
						? client.modules.uiCard.ACCENT.success
						: client.modules.uiCard.ACCENT.warning,
					emoji: client.iHorizon_Emojis.AntiSpam_Sparkles,
					title: lang.emoji_card_title,
					description: `-# ${lang.emoji_card_count
						.replace("${count}", cnt.toString())
						.replace("${guild}", interaction.guild.name)}`,
					thumbnail: interaction.guild.iconURL({ size: 128 }),
					blocks: [nemj],
					signature: await client.modules.uiCard.botSignature(
						client,
						interaction.guildId
					)
				})
			)
			.catch(() => undefined);
		return;
	}
};
