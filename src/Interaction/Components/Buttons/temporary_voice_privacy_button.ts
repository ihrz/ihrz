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
	ActionRowBuilder,
	ButtonInteraction,
	ComponentType,
	EmbedBuilder,
	GuildMember,
	StringSelectMenuBuilder
} from "discord.js";
import { tempTable } from "../../../Events/client/ready.ts";

export default async function handleButtonInteraction(
	interaction: ButtonInteraction<"cached">
) {
	const result = await interaction.client.db.get(
		`${interaction.guildId}.VOICE_INTERFACE.interface`
	);
	const lang = await interaction.client.func.getLanguageData(
		interaction.guildId
	);
	const member = interaction.member as GuildMember;
	const targetedChannel = member.voice.channel;
	const getChannelOwner = await tempTable.get(
		`CUSTOM_VOICE.${interaction.guildId}.${interaction.user.id}`
	);

	if (!getChannelOwner) return await interaction.deferUpdate();
	if (
		getChannelOwner !== targetedChannel?.id ||
		(interaction.channelId !== targetedChannel?.id &&
			interaction.channelId !== result?.channelId)
	) {
		return await interaction.deferUpdate();
	}

	if (!targetedChannel) {
		await interaction.deferUpdate();
		return;
	}

	const comp = new StringSelectMenuBuilder()
		.setCustomId("tempmorary_voice_privacy_menu")
		.setPlaceholder(lang.temporary_voice_privacy_menu_placeholder)
		.addOptions(
			{
				label: lang.temporary_voice_privacy_menu_lock_label,
				description: lang.temporary_voice_privacy_menu_lock_desc,
				emoji: interaction.client.iHorizon_Emojis.AntiSpam_Lock,
				value: "temporary_channel_lock_channel_menu"
			},
			{
				label: lang.temporary_voice_privacy_menu_unlock_label,
				description: lang.temporary_voice_privacy_menu_unlock_desc,
				emoji: interaction.client.iHorizon_Emojis.AntiSpam_Unlock,
				value: "temporary_channel_unlock_channel_menu"
			},
			{
				label: lang.temporary_voice_privacy_menu_invisible_label,
				description: lang.temporary_voice_privacy_menu_invisible_desc,
				emoji: interaction.client.iHorizon_Emojis.AntiSpam_EyeOff,
				value: "temporary_channel_invisible_channel_menu"
			},
			{
				label: lang.temporary_voice_privacy_menu_visible_label,
				description: lang.temporary_voice_privacy_menu_visible_desc,
				emoji: interaction.client.iHorizon_Emojis.AntiSpam_Eye,
				value: "temporary_channel_visible_channel_menu"
			},
			{
				label: lang.temporary_voice_privacy_menu_closechat_label,
				description: lang.temporary_voice_privacy_menu_closechat_desc,
				emoji: interaction.client.iHorizon_Emojis.AntiSpam_ChatOff,
				value: "temporary_channel_closechat_channel_menu"
			},
			{
				label: lang.temporary_voice_privacy_menu_openchat_label,
				description: lang.temporary_voice_privacy_menu_openchat_desc,
				emoji: interaction.client.iHorizon_Emojis.AntiSpam_Chat,
				value: "temporary_channel_openchat_channel_menu"
			}
		);

	const response = await interaction.reply({
		flags: [1 << 6],
		components: [
			new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(comp)
		]
	});

	const collector = interaction.channel?.createMessageComponentCollector({
		componentType: ComponentType.StringSelect,
		filter: (u) => u.user.id === interaction.user.id,
		time: 200_000
	});

	collector?.on("collect", async (i) => {
		const value = i.values[0];
		const action = comp.options.find(
			(option) => option.data.value === value
		)?.data.label;

		if (!action || !i.guild) return;

		const embed = new EmbedBuilder()
			.setDescription(lang.temporary_voice_title_embec)
			.setColor(2829617)
			.setImage(await client.func.bannerGenerator(interaction.guildId))
			.setFooter(
				await interaction.client.func.displayBotName.footerBuilder(
					interaction.guildId!
				)
			);

		switch (value) {
			case "temporary_channel_lock_channel_menu":
			case "temporary_channel_unlock_channel_menu":
				embed.setFields({
					name: `${action}`,
					value: `${value === "temporary_channel_lock_channel_menu" ? interaction.client.iHorizon_Emojis.AntiSpam_Lock : interaction.client.iHorizon_Emojis.AntiSpam_Unlock} **${lang.var_yes}**`,
					inline: true
				});
				targetedChannel?.permissionOverwrites.edit(
					i.guild?.roles.everyone.id,
					{
						Connect:
							value === "temporary_channel_lock_channel_menu"
								? false
								: true,
						Stream:
							value === "temporary_channel_lock_channel_menu"
								? false
								: true,
						Speak:
							value === "temporary_channel_lock_channel_menu"
								? false
								: true
					}
				);
				break;
			case "temporary_channel_invisible_channel_menu":
			case "temporary_channel_visible_channel_menu":
				embed.setFields({
					name: `${action}`,
					value: `${value === "temporary_channel_invisible_channel_menu" ? interaction.client.iHorizon_Emojis.AntiSpam_EyeOff : interaction.client.iHorizon_Emojis.AntiSpam_Eye} **${lang.var_yes}**`,
					inline: true
				});
				targetedChannel?.permissionOverwrites.edit(
					i.guild?.roles.everyone.id,
					{
						ViewChannel:
							value === "temporary_channel_invisible_channel_menu"
								? false
								: true
					}
				);
				break;
			case "temporary_channel_closechat_channel_menu":
			case "temporary_channel_openchat_channel_menu":
				embed.setFields({
					name: `${action}`,
					value: `${value === "temporary_channel_closechat_channel_menu" ? interaction.client.iHorizon_Emojis.AntiSpam_ChatOff : interaction.client.iHorizon_Emojis.AntiSpam_Chat} **${lang.var_yes}**`,
					inline: true
				});
				targetedChannel?.permissionOverwrites.edit(
					i.guild?.roles.everyone.id,
					{
						SendMessages:
							value === "temporary_channel_closechat_channel_menu"
								? false
								: true,
						AddReactions:
							value === "temporary_channel_closechat_channel_menu"
								? false
								: true,
						UseApplicationCommands:
							value === "temporary_channel_closechat_channel_menu"
								? false
								: true
					}
				);
				break;
		}

		await i.reply({
			embeds: [embed],
			files: [
				await interaction.client.func.displayBotName.footerAttachmentBuilder(
					interaction
				)
			],
			flags: [1 << 6]
		});
	});

	collector?.on("end", () => {
		response.delete();
	});
}
