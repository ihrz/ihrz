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
import { axios } from "../../../../core/functions/axios.js";
import {
	bannerDataUri,
	resetGuildBotBanner
} from "../../../../core/functions/customProfileHelper.js";

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData,
		args?: string[]
	) => {
		// Guard's Typing
		if (
			!interaction.member ||
			!client.user ||
			!interaction.member.user ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const opts = client.func.method.options(interaction, args);
		const action = opts.string("action", 0);
		const banner = opts.attachment("banner")!;

		if (action === "reset") {
			await client.func.method.interactionSend(interaction, {
				content: lang.custom_banner_reset
			});
			await resetGuildBotBanner(interaction.guild);

			return;
		} else if (banner && client.func.validImageType(banner.contentType)) {
			// Discord refuses a banner over 10 MiB; stop here with a clear
			// message instead of letting the API reject the upload.
			if (banner.size > 10 * 1024 * 1024) {
				await client.func.method.interactionSend(interaction, {
					content: lang.p_attachment_too_large.replace(
						"${emoji_No}",
						client.iHorizon_Emojis.No
					)
				});
				return;
			}
			const fileBuffer = (
				await axios.get(banner.url!, { responseType: "arrayBuffer" })
			).data;
			await client.func.customProfileHelper.changeGuildBotBanner(
				interaction.guild,
				bannerDataUri(Buffer.from(fileBuffer))
			);

			const x = await client.func.bannerURL(
				interaction.guild.members.me!,
				{ size: 4096 }
			);

			await client.func.method.interactionSend(interaction, {
				content: lang.custom_banner_set
					.replace("${emoji_Yes}", client.iHorizon_Emojis.Yes)
					.replace("${emoji_Crown}", client.iHorizon_Emojis.Crown)
					.replace("${x}", String(x))
			});
			return;
		} else {
			await client.func.method.interactionSend(interaction, {
				content: lang.guildconfig_setbot_footeravatar_incorect
			});
			return;
		}
	}
};
