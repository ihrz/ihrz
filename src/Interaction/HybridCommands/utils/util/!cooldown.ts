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
	Message,
	PermissionFlagsBits
} from "discord.js";

import { LanguageData } from "../../../../../types/languageData.js";
import { SubCommand } from "../../../../../types/command.js";
import { formatPermissionName } from "../../../../core/commandExecutor.js";

const timeConversion: Record<string, string> = {
	"0": "0",
	"5s": "5",
	"10s": "10",
	"15s": "15",
	"30s": "30",
	"1m": "60",
	"2m": "120",
	"5m": "300",
	"10m": "600",
	"15m": "900",
	"30m": "1800",
	"1h": "3600",
	"2h": "7200",
	"6h": "21600"
};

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
		const duration = opts.string("duration", 0, true);

		const channel = interaction.channel;
		const duration_in_string = client.timeCalculator.to_beautiful_string(
			duration,
			lang
		);

		// Manage Channels on the bot's roles is checked before the command runs (botPermission); this channel can
		// still take it away: the edit is awaited and a refusal says so (it used to answer success anyway).
		const done = await (channel as BaseGuildTextChannel)
			.setRateLimitPerUser(
				Number(timeConversion[duration]),
				"Slow command executed by " + interaction.member.user.id
			)
			.then(
				() => true,
				() => false
			);
		if (!done) {
			return await client.func.method.interactionSend(interaction, {
				content: lang.var_bot_missing_perm.replace(
					"{perm}",
					formatPermissionName(
						lang,
						PermissionFlagsBits.ManageChannels
					) ?? "ManageChannels"
				)
			});
		}

		await client.func.method.interactionSend(interaction, {
			content: lang.util_cooldown_command_ok.replace(
				"${duration_in_string}",
				duration_in_string
			)
		});
	}
};
