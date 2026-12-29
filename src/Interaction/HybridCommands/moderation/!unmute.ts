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
	Client,
	ChatInputCommandInteraction,
	GuildMember,
	Message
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
		// Guard's Typing
		if (
			!client.user ||
			!interaction.member ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const opts = client.func.method.options(interaction, args);
		const tomute = opts.member("user", 0) as GuildMember | null;

		if (!tomute) return;

		const result = await client.modules.moderationOps.unmuteMember(
			interaction.member as GuildMember,
			tomute,
			lang
		);

		if (!result.ok) {
			const e = client.iHorizon_Emojis;
			const content = {
				bot_missing_permission:
					lang.unmute_i_dont_have_permission.replace(
						"${emoji_No}",
						e.AntiSpam_Cross
					),
				self: lang.unmute_attempt_mute_your_self.replace(
					"${emoji_No}",
					e.AntiSpam_Cross
				),
				target_above_author: lang.moderation_target_higher_role.replace(
					"${member}",
					tomute.toString()
				),
				not_muted: lang.unmute_not_muted,
				failed: lang.setrankroles_command_error.replace(
					"${emoji_No}",
					e.AntiSpam_Cross
				)
			}[result.code];
			await client.func.method.interactionSend(interaction, { content });
			return;
		}

		const e = client.iHorizon_Emojis;
		await client.modules.uiCard.sendCard(
			client,
			interaction,
			client.modules.uiCard.buildCard({
				accent: client.modules.uiCard.ACCENT.success,
				emoji: e.AntiSpam_Unban,
				title: lang.unmute_card_title,
				thumbnail: tomute.displayAvatarURL({ size: 128 }),
				fields: [
					{
						emoji: e.AntiSpam_Member,
						label: lang.utils_label_member,
						value: `${tomute} (\`${tomute.id}\`)`
					},
					{
						emoji: e.AntiSpam_Shield,
						label: lang.mod_label_moderator,
						value: interaction.member.toString()
					}
				],
				signature: await client.modules.uiCard.botSignature(
					client,
					interaction.guildId
				)
			})
		);
	}
};
