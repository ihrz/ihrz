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

		const guild = interaction.guild;
		if (!guild.banner) {
			client.func.method.interactionSend(interaction, {
				content: lang.banner_guild_no_banner
			});
			return;
		}

		// Static links must force a still image, or animated banners stay GIFs.
		const url = (extension: "png" | "webp" | "gif") =>
			client.func.bannerURL(guild, {
				extension,
				size: 4096,
				forceStatic: extension !== "gif"
			});
		const formats = [
			`[PNG](${await url("png")})`,
			`[WEBP](${await url("webp")})`,
			guild.banner.startsWith("a_") ? `[GIF](${await url("gif")})` : null
		].filter(Boolean);

		await client.modules.uiCard.sendCard(
			client,
			interaction,
			client.modules.uiCard.buildCard({
				accent: client.modules.uiCard.ACCENT.neutral,
				emoji: client.iHorizon_Emojis.AntiSpam_Camera,
				title: lang.banner_card_guild_title.replace(
					"${guild}",
					guild.name
				),
				description: `-# ${lang.card_download} : ${formats.join(" · ")}`,
				thumbnail: guild.iconURL({ size: 256 }),
				images: [
					await client.func.bannerURL(guild, {
						size: 4096,
						forceStatic: false
					})
				],
				signature: await client.modules.uiCard.botSignature(
					client,
					guild.id
				)
			})
		);
		return;
	}
};
