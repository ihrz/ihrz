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
	ChannelType,
	ChatInputCommandInteraction,
	Client,
	PermissionFlagsBits
} from "discord.js";
import { LanguageData } from "../../../../types/languageData.js";

import { SubCommand } from "../../../../types/command.js";
import { DatabaseStructure } from "../../../../types/database_structure.js";

/** What a new member needs on the channel to answer in a private thread. */
const MEMBER_PERMISSIONS = [
	"ViewChannel",
	"ReadMessageHistory",
	"SendMessagesInThreads"
] as const satisfies readonly (keyof typeof PermissionFlagsBits)[];

const listed = (names: readonly string[]) =>
	names.map((name) => `\`${name}\``).join(", ");

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached">,
		lang: LanguageData
	) => {
		// Guard's Typing
		if (
			!interaction.member ||
			!client.user ||
			!interaction.user ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const key = `${interaction.guildId}.SECURITY`;

		if (interaction.options.getString("mode") !== "thread") {
			await client.db.set(`${key}.captchaType`, "channel");
			await client.func.method.interactionSend(interaction, {
				content: lang.security_captcha_mode_channel.replace(
					"${author}",
					interaction.user.toString()
				)
			});
			return;
		}

		const config = (await client.db.get(
			key
		)) as DatabaseStructure.SecuritySchema | null;
		const channel = interaction.guild.channels.cache.get(
			config?.channel ?? ""
		);
		if (channel?.type !== ChannelType.GuildText) {
			await client.func.method.interactionSend(interaction, {
				content: lang.security_captcha_mode_no_channel
			});
			return;
		}

		const missing =
			client.modules.ticketThreads.missingThreadPermissions(channel);
		if (missing.length > 0) {
			await client.func.method.interactionSend(interaction, {
				content: lang.security_captcha_mode_bot_missing_perms
					.replace("${channel}", channel.toString())
					.replace("${permissions}", listed(missing))
			});
			return;
		}

		await client.db.set(`${key}.captchaType`, "thread");

		const lines = [
			lang.security_captcha_mode_thread
				.replace("${author}", interaction.user.toString())
				.replace("${channel}", channel.toString())
		];
		// A new member has @everyone, plus the role the captcha removes.
		const roles = [interaction.guild.id, config?.role2 ?? ""]
			.map((id) => interaction.guild.roles.cache.get(id))
			.filter((role) => !!role);
		const blocked = MEMBER_PERMISSIONS.filter(
			(name) =>
				!roles.some((role) =>
					channel.permissionsFor(role).has(PermissionFlagsBits[name])
				)
		);
		if (blocked.length > 0)
			lines.push(
				lang.security_captcha_mode_members_missing_perms
					.replace("${channel}", channel.toString())
					.replace("${permissions}", listed(blocked))
			);

		await client.func.method.interactionSend(interaction, {
			content: lines.join("\n")
		});
	}
};
