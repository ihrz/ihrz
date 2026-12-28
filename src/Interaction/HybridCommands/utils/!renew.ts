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

import { LanguageData } from "../../../../types/languageData.js";

import { SubCommand } from "../../../../types/command.js";

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData
	) => {
		// Guard's Typing
		if (
			!client.user ||
			!interaction.member ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		// This deletes the current channel, so a public deferred reply would be
		// deleted with it: acknowledge ephemerally (it survives the deletion)
		// before the clone/delete to avoid 10062 Unknown interaction.
		if (client.func.method.isSlash(interaction)) {
			await interaction
				.deferReply({ ephemeral: true })
				.catch(() => undefined);
		}

		let channel = interaction.channel as BaseGuildTextChannel;

		try {
			if (!interaction.guild.channels.cache.get(channel.id)) {
				channel = (await interaction.guild.channels.fetch(
					channel.id
				)) as BaseGuildTextChannel;
			}

			if (!channel.deletable) {
				await client.func.method.interactionSend(interaction, {
					content: lang.renew_dont_have_permission
				});
				return;
			}

			const here = await channel.clone({
				name: channel.name,
				parent: channel.parent,
				permissionOverwrites: channel.permissionOverwrites.cache!,
				topic: (channel as BaseGuildTextChannel).topic!,
				nsfw: channel.nsfw,
				rateLimitPerUser: channel.rateLimitPerUser!,
				reason: `Channel re-create by ${interaction.member.user} (${interaction.member.user.id})`,
				position: channel.rawPosition
			});

			// Both are side effects of the renew: awaited, and a refusal never fails it (they were unhandled).
			if (channel.guild.systemChannel?.id === channel.id)
				await channel.guild.setSystemChannel(here.id).catch(() => null);

			await channel.delete();

			await here
				.send({
					content: lang.renew_channel_send_success.replaceAll(
						"${author}",
						interaction.member.user.toString()
					)
				})
				.catch(() => null);

			if (client.func.method.isSlash(interaction)) {
				await interaction
					.editReply({
						content: `${client.iHorizon_Emojis.AntiSpam_Check}`
					})
					.catch(() => undefined);
			}
			return;
		} catch {
			// The clone/delete can run past the 3s window before throwing, so a
			// failed reply here must not crash the command (10062).
			await client.func.method
				.interactionSend(interaction, {
					content: lang.renew_dont_have_permission
				})
				.catch(() => undefined);
			return;
		}
	}
};
