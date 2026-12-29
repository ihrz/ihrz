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
	Message,
	User
} from "discord.js";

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
		const user: User =
			(await opts.user("user", 0)) ||
			client.func.method.authorOf(interaction);
		const entry = opts.longString("comment", 1);
		const messageArgs = entry!.split(" ");

		if (messageArgs.length < 1) {
			await client.func.method.interactionSend(interaction, {
				content: lang.fun_var_good_sentence
			});
			return;
		}

		let username = user.globalName || user.displayName || user.username;

		if (username && username.length > 15) {
			username = username.substring(0, 15);
		}

		const randomLikes = client.func.random.secureRandomInt(1, 90_000);
		const randomRetweets = client.func.random.secureRandomInt(1, 50_000);
		const randomReplies = client.func.random.secureRandomInt(1, 10_000);
		const randomViews = client.func.random.secureRandomInt(1_000, 500_000);

		const img = await client.modules.socialCards.renderTweet({
			displayName: client.func.sanitizer.sanitizing(username),
			handle: `@${client.func.sanitizer.sanitizing(user.username)}`,
			avatar:
				(await client.func.image64.image64(
					user.displayAvatarURL({ extension: "png", size: 128 })
				)) ?? null,
			content: client.func.sanitizer.sanitizing(messageArgs.join(" ")),
			ago: "2h",
			replies: client.func.numberBeautifuer(randomReplies),
			retweets: client.func.numberBeautifuer(randomRetweets),
			likes: client.func.numberBeautifuer(randomLikes),
			views: client.func.numberBeautifuer(randomViews)
		});

		const imgs = new AttachmentBuilder(img, { name: "twitter.png" });

		await client.modules.uiCard.sendCardWithFiles(
			client,
			interaction,
			[imgs],
			client.modules.uiCard.buildCard({
				accent: client.modules.uiCard.ACCENT.neutral,
				emoji: client.iHorizon_Emojis.AntiSpam_Sparkles,
				title: lang.tweet_card_title.replace("${user}", username),
				images: ["attachment://twitter.png"],
				signature: await client.modules.uiCard.botSignature(
					client,
					interaction.guildId
				)
			})
		);
		return;
	}
};
