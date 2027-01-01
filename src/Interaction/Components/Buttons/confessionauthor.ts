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
	ButtonInteraction,
	MessageFlags,
	PermissionFlagsBits
} from "discord.js";

export default async function (interaction: ButtonInteraction<"cached">) {
	if (
		!interaction.memberPermissions.has(PermissionFlagsBits.ModerateMembers)
	) {
		const lang = await interaction.client.func.getLanguageData(
			interaction.guildId
		);

		await interaction.reply({
			content: lang.var_dont_have_perm.replace(
				"{perm}",
				"ModerateMembers"
			),
			flags: MessageFlags.Ephemeral
		});
		return;
	}

	const confessionAuthor = interaction.customId.split("%")[1];

	// The author may have left the guild: look the account up, not the member.
	const user = confessionAuthor
		? await interaction.client.users
				.fetch(confessionAuthor)
				.catch(() => null)
		: null;

	if (!user) {
		await interaction.reply({
			content: `❌`,
			flags: MessageFlags.Ephemeral
		});
		return;
	}

	const lang = await interaction.client.func.getLanguageData(
		interaction.guildId
	);
	const card = interaction.client.modules.uiCard.buildCard({
		accent: interaction.client.modules.uiCard.ACCENT.neutral,
		emoji: interaction.client.iHorizon_Emojis.AntiSpam_Member,
		title: lang.userinfo_button_label,
		thumbnail: user.displayAvatarURL({ forceStatic: false, size: 4096 }),
		description: `<@${user.id}>\n[${user.username}](${interaction.client.version.discord.baseUrl}/users/${user.id})`,
		signature: await interaction.client.modules.uiCard.botSignature(
			interaction.client,
			interaction.guildId
		)
	});

	await interaction.reply({
		...interaction.client.modules.uiCard.cardPayload(card),
		flags: [MessageFlags.Ephemeral, MessageFlags.IsComponentsV2]
	});
}
