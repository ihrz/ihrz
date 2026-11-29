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
	BaseGuildTextChannel,
	ChatInputCommandInteraction,
	Client,
	Message
} from "discord.js";

import {
	denyUnlessTicketStaff,
	findTicketByChannel,
	renameTicketChannel
} from "../../../core/modules/ticketsManager.js";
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
			!interaction.member ||
			!client.user ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const opts = client.func.method.options(interaction, args);
		const name = opts.longString("name", 0)!;

		if (
			!(await client.func.method.isTicketChannel(
				interaction.channel as BaseGuildTextChannel
			))
		) {
			await client.func.method.interactionSend(interaction, {
				content: lang.delete_not_in_ticket
			});
			return;
		}
		const ticket = await findTicketByChannel(
			client,
			interaction.guildId!,
			interaction.channel.id
		);
		if (
			!(await denyUnlessTicketStaff(
				interaction,
				ticket?.data.author,
				lang,
				{ command: "ticket rename" }
			))
		)
			return;

		const renamed = await renameTicketChannel(
			interaction.channel as BaseGuildTextChannel,
			name
		);
		await client.func.method.interactionSend(interaction, {
			content: renamed ? lang.ticket_rename_ok : lang.ticket_rename_error
		});
	}
};
