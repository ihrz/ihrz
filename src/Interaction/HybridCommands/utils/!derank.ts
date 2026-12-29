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

		// Slash: the option only; prefix: falls back to the author.
		const member =
			client.func.method.options(interaction, args).member("member", 0) ||
			(client.func.method.isMessage(interaction)
				? interaction.member
				: null);

		if (!member) {
			await client.func.method.interactionSend(interaction, {
				content: lang.perm_list_no_user
			});
			return;
		}

		const plan = client.modules.moderationOps.derankPlan(
			interaction.member as GuildMember,
			member
		);

		if (!plan.ok) {
			await client.func.method.interactionSend(interaction, {
				content:
					plan.code === "target_above_author"
						? lang.utils_delrole_highter_or_egal_roles_msg.replace(
								"${emoji_Stop}",
								client.iHorizon_Emojis.AntiSpam_Cross
							)
						: lang.derank_no_role
			});
			return;
		}
		const rolesToRemove = plan.roles;

		// Send immediate response
		await client.modules.uiCard.sendCard(
			client,
			interaction,
			client.modules.uiCard.notice(
				"info",
				`${client.iHorizon_Emojis.Discord_Loading} ${lang.derank_card_progress
					.replace("${count}", rolesToRemove.length.toString())
					.replace("${member}", member.toString())}`
			)
		);

		// Process role removal in batches asynchronously
		setImmediate(() =>
			client.modules.moderationOps
				.derankRun(member, rolesToRemove)
				.then(async ({ removed: good, failed: bad }) => {
					// Send final result when processing is complete
					const emojis = client.iHorizon_Emojis;
					await client.modules.uiCard.sendCard(
						client,
						interaction,
						client.modules.uiCard.buildCard({
							accent:
								bad > 0
									? client.modules.uiCard.ACCENT.warning
									: client.modules.uiCard.ACCENT.success,
							emoji: emojis.AntiSpam_Minus,
							title: lang.derank_card_title,
							thumbnail: member.displayAvatarURL({ size: 256 }),
							fields: [
								{
									emoji: emojis.AntiSpam_Member,
									label: lang.utils_label_member,
									value: member.toString()
								},
								{
									emoji: emojis.AntiSpam_Check,
									label: lang.derank_label_removed,
									value: `\`${good}\``
								},
								bad > 0 && {
									emoji: emojis.AntiSpam_Cross,
									label: lang.utils_label_failed,
									value: `\`${bad}\``
								},
								{
									emoji: emojis.AntiSpam_Crown,
									label: lang.utils_label_by,
									value: interaction.member!.toString()
								}
							],
							signature: await client.modules.uiCard.botSignature(
								client,
								interaction.guildId
							)
						})
					);
				})
		);
	}
};
