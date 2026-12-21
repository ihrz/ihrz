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
	TextChannel,
	Message
} from "discord.js";

import { LanguageData } from "../../../../types/languageData.js";
import * as apiUrlParser from "../../../core/functions/apiUrlParser.js";

async function VanityCodeAlreadyExist(
	AllVanityGuild: Record<string, { vanity?: string } | null | undefined>,
	code: string
): Promise<boolean> {
	// Without case: discord.wf resolves a code whatever the case typed, so two
	// codes differing only by case would be the same link.
	const wanted = code.toLowerCase();
	return Object.values(AllVanityGuild ?? {}).some(
		(entry) => entry?.vanity?.toLowerCase() === wanted
	);
}

import { SubCommand } from "../../../../types/command.js";
import { apiTable } from "../../../Events/client/ready.js";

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

		// Creating the invite and the external gateway call run before the
		// result is sent, so acknowledge the slash interaction up front
		// (interactionSend then edits it) to avoid 10062 Unknown interaction.
		if (client.func.method.isSlash(interaction)) {
			await interaction.deferReply().catch(() => undefined);
		}

		const opts = client.func.method.options(interaction, args);
		const VanityCode = opts.string("code", 0) as string;

		const get = await apiTable.get("VANITY");

		if (!client.func.method.isValidDiscordInviteCode(VanityCode)) {
			await client.func.method.interactionSend(interaction, {
				content: lang.util_vanity_generator_invalid_code.replace(
					"${VanityCode}",
					VanityCode
				)
			});
			return;
		}

		if (await VanityCodeAlreadyExist(get, VanityCode)) {
			await client.func.method.interactionSend(interaction, {
				content: lang.util_vanity_generator_already_claimed
			});
			return;
		}

		const guildInvite = await interaction.guild.invites.create(
			interaction.channel as TextChannel,
			{
				temporary: false,
				reason: "iHorizon - VanityGenerator",
				maxAge: 0
			}
		);

		const req = await fetch(
			apiUrlParser.HorizonGatewayInternal(
				apiUrlParser.GatewayMethod.CreateCustomVanity
			),
			{
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify({
					adminKey: client.config.api.apiToken,
					guildId: interaction.guildId,
					vanityCode: VanityCode,
					inviteCode: guildInvite.code
				})
			}
		);

		if (req.status !== 200) {
			await client.func.method.interactionSend(interaction, {
				content: lang.util_vanity_generator_command_err
			});
			return;
		}

		const res = await req.json();

		await client.func.method.interactionSend(interaction, {
			content: res.message
		});
		return;
	}
};
