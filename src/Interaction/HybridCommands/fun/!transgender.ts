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

import {
	AttachmentBuilder,
	ChatInputCommandInteraction,
	Client,
	Message
} from "discord.js";

import { AxiosResponse } from "../../../core/functions/axios.js";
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
		const member1 =
			(await opts.user("user", 0)) ||
			client.func.method.authorOf(interaction);

		const link = `https://some-random-api.com/canvas/misc/transgender?avatar=${encodeURIComponent(member1.displayAvatarURL({ extension: "png", size: 1024 }))}`;

		const response: AxiosResponse = await client.func.axios.axios.get(
			link,
			{
				responseType: "arrayBuffer"
			}
		);
		const imgs = new AttachmentBuilder(
			Buffer.from(response.data, "base64"),
			{ name: "transgender.png" }
		);

		await client.modules.uiCard.sendCardWithFiles(
			client,
			interaction,
			[imgs],
			client.modules.uiCard.buildCard({
				accent: client.modules.uiCard.ACCENT.neutral,
				emoji: client.iHorizon_Emojis.AntiSpam_Sparkles,
				title: lang.fun_card_transgender_title,
				description: member1.toString(),
				images: ["attachment://transgender.png"],
				signature: await client.modules.uiCard.botSignature(
					client,
					interaction.guildId
				)
			})
		);
		return;
	}
};
