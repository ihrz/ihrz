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
	ChatInputCommandInteraction,
	Client,
	Message,
	PermissionFlagsBits
} from "discord.js";

import { LanguageData } from "../../../../types/languageData.js";

import { SubCommand } from "../../../../types/command.js";
import { getGuildGiveaway } from "../../../core/modules/giveawaysManager.js";
import { formatPermissionName } from "../../../core/commandExecutor.js";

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
		const inputData = opts.string("giveaway-id", 0);

		const giveaway = await getGuildGiveaway(
			client,
			interaction.guildId!,
			inputData as string
		);

		if (!giveaway) {
			await client.func.method.interactionSend(interaction, {
				content: lang.reroll_dont_find_giveaway.replace(
					"{args}",
					inputData as string
				)
			});
			return;
		}

		if (!(await client.giveawaysManager.isEnded(inputData as string))) {
			await client.func.method.interactionSend(interaction, {
				content: lang.reroll_giveaway_not_over
			});
			return;
		}

		// "gone": its message was deleted, and so is the giveaway now. "unreadable": kept, iHorizon is told why.
		const status = await client.giveawaysManager
			.reroll(client, inputData as string)
			.catch(() => "error" as const);
		if (status !== "rerolled") {
			await client.func.method.interactionSend(interaction, {
				content:
					status === "gone"
						? lang.reroll_dont_find_giveaway.replace(
								"{args}",
								inputData as string
							)
						: status === "unreadable"
							? lang.reroll_message_unreadable.replace(
									"${permission}",
									formatPermissionName(
										lang,
										PermissionFlagsBits.ReadMessageHistory
									) ?? "ReadMessageHistory"
								)
							: lang.reroll_command_error
			});
			return;
		}

		await client.func.method.interactionSend(interaction, {
			content: lang.reroll_command_work
		});

		await client.func.ihorizon_logs(interaction, {
			title: lang.reroll_logs_embed_title,
			description: lang.reroll_logs_embed_description
				.replaceAll("${authorId}", interaction.member.user.id)
				.replaceAll("${messageId}", inputData as string)
		});

		return;
	}
};
