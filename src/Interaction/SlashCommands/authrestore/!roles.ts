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

import { ChatInputCommandInteraction, Client } from "discord.js";
import {
	AUTHRESTORE_ACCENT,
	changeRoleAuthRestore,
	getGuildDataPerSecretCode
} from "../../../core/functions/authRestoreHelper.js";
import {
	botSignature,
	buildCard,
	cardPayload
} from "../../../core/modules/uiCard.js";
import { LanguageData } from "../../../../types/languageData.js";

import { SubCommand } from "../../../../types/command.js";

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached">,
		lang: LanguageData
	) => {
		if (
			!interaction.member ||
			!client.user ||
			!interaction.user ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const secretCode = interaction.options.getString("key")!;
		const role = interaction.options.getRole("roles")!;

		const data = await getGuildDataPerSecretCode(secretCode);

		// The key must be the one of this server, not of any server.
		if (!data || data.id !== interaction.guildId)
			return client.func.method.interactionSend(interaction, {
				content: lang.rc_key_doesnt_exist
					.replace("${emoji_No}", client.iHorizon_Emojis.No)
					.replace("${secretCode}", secretCode),
				flags: [1 << 6]
			});

		await changeRoleAuthRestore({
			guildId: interaction.guildId!,
			apiToken: client.config.api.apiToken,
			roleId: role.id
		});

		await client.func.method.interactionSend(
			interaction,
			cardPayload(
				buildCard({
					accent: AUTHRESTORE_ACCENT,
					emoji: client.iHorizon_Emojis.AuthRestore_Verified,
					title: lang.rc_card_role_title,
					description: lang.rc_card_role_changed.replace(
						"${role}",
						role.toString()
					),
					signature: await botSignature(client, interaction.guildId)
				})
			) as never
		);
		return;
	}
};
