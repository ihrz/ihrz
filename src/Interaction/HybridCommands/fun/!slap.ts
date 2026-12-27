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

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData,
		args?: string[]
	) => {
		const opts = client.func.method.options(interaction, args);
		const slap = (await opts.user("user", 0)) as User;
		const user = client.func.method.authorOf(interaction);

		const url = client.func.apiUrlParser.assetsFinder(
			client.assets,
			"slap"
		);

		client.func.axios.axios
			.get(url)
			.then(async () => {
				// hug, kiss and slap share one look: same card, own words and gif.
				await client.modules.uiCard.sendCard(
					client,
					interaction,
					client.modules.uiCard.buildCard({
						accent: client.modules.uiCard.ACCENT.neutral,
						emoji: client.iHorizon_Emojis.Grimacing,
						title: lang.slap_card_title,
						description: lang.slap_card_desc
							.replace("${author}", `<@${user.id}>`)
							.replace("${target}", `<@${slap?.id as string}>`),
						images: [url],
						signature: await client.modules.uiCard.botSignature(
							client,
							interaction.guildId
						)
					})
				);
				return;
			})
			.catch(async () => {
				await client.func.method.interactionSend(interaction, {
					content: lang.fun_var_down_api
				});
			});
	}
};
