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
	Message,
	GuildMember
} from "discord.js";

import { LanguageData } from "../../../../../types/languageData.js";
import { SubCommand } from "../../../../../types/command.js";
import {
	ACCENT,
	buildCard,
	sendCard
} from "../../../../core/modules/uiCard.js";

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData,
		args?: string[]
	) => {
		if (
			!client.user ||
			!interaction.member ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const opts = client.func.method.options(interaction, args);
		const target = opts.member("member", 0);
		// Without a member: the list of who may talk in the frozen voice channel.
		const named = client.func.method.isMessage(interaction)
			? !!args?.[0]
			: !!interaction.options.get("member");

		if (!target && named) {
			await client.func.method.interactionSend(interaction, {
				content: lang.util_wlvc_no_member
			});
			return;
		}

		const baseData = (await client.db.get(
			`${interaction.guildId}.UTILS.VOICE_FREEZE`
		)) as {
			channelId?: string;
			allowedUsers?: string[];
			enabledBy?: string;
			createdAt?: number;
		} | null;

		if (!baseData?.channelId) {
			await client.func.method.interactionSend(interaction, {
				content: lang.util_wlvc_no_freeze
			});
			return;
		}

		if (!target) {
			const allowed = baseData.allowedUsers ?? [];
			await sendCard(
				client,
				interaction,
				buildCard({
					accent: ACCENT.info,
					emoji: client.iHorizon_Emojis.Micro,
					title: lang.util_wlvc_list_title,
					description: lang.util_wlvc_list_desc.replace(
						"${channel}",
						`<#${baseData.channelId}>`
					),
					fields: [
						!!baseData.enabledBy && {
							label: lang.util_wlvc_list_by,
							value: `<@${baseData.enabledBy}>${
								baseData.createdAt
									? ` · <t:${Math.floor(baseData.createdAt / 1000)}:R>`
									: ""
							}`
						},
						{
							label: lang.util_wlvc_list_count,
							value: String(allowed.length)
						}
					],
					blocks: [
						allowed.length
							? allowed
									.map((id, i) => `\`${i + 1}\` <@${id}>`)
									.join("\n")
							: lang.util_wlvc_list_empty
					]
				})
			);
			return;
		}

		const allowedUsers = Array.from(
			new Set([...(baseData.allowedUsers || []), target.id])
		);

		await client.db.set(`${interaction.guildId}.UTILS.VOICE_FREEZE`, {
			...baseData,
			allowedUsers
		});

		await client.func.ihorizon_logs(interaction, {
			title: lang.util_wlvc_logs_title,
			description: lang.util_wlvc_logs_description
				.replace(
					"${author}",
					(interaction.member as GuildMember).user.toString()
				)
				.replace("${member}", target.toString())
		});

		await client.func.method.interactionSend(interaction, {
			content: lang.util_wlvc_command_work.replace(
				"${member}",
				target.toString()
			)
		});
		return;
	}
};
