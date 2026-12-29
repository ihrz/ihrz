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
	Message
} from "discord.js";

import logger from "../../../core/logger.js";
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
			!client.user ||
			!interaction.member ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const opts = client.func.method.options(interaction, args);
		const channel = await opts.voiceChannel("channel", 0);

		if (!channel || channel.type !== ChannelType.GuildVoice) {
			await client.modules.uiCard.sendCard(
				client,
				interaction,
				client.modules.uiCard.notice(
					"danger",
					lang.h247_join_invalid_channel.replace(
						"${emoji_No}",
						client.iHorizon_Emojis.AntiSpam_Cross
					)
				)
			);
			return;
		}

		const existing = await client.modules.h247Manager.getH247Data(
			client,
			interaction.guild.id
		);

		if (existing?.enabled && existing.voiceChannelId === channel.id) {
			await client.modules.uiCard.sendCard(
				client,
				interaction,
				client.modules.uiCard.notice(
					"danger",
					lang.h247_join_already_active
						.replace("${voiceChannel}", channel.toString())
						.replace(
							"${emoji_No}",
							client.iHorizon_Emojis.AntiSpam_Cross
						)
				)
			);
			return;
		}

		const player = client.player.getPlayer(interaction.guild.id);

		// Paused music still holds the voice channel.
		if (client.modules.audioNode.musicInUse(player)) {
			await client.modules.uiCard.sendCard(
				client,
				interaction,
				client.modules.uiCard.notice(
					"danger",
					lang.h247_join_music_playing.replace(
						"${emoji_No}",
						client.iHorizon_Emojis.AntiSpam_Cross
					)
				)
			);
			return;
		}

		const ttsData = await client.modules.ttsManager.getTTSData(
			client,
			interaction.guild.id
		);

		if (ttsData?.enabled && ttsData.voiceChannelId !== channel.id) {
			await client.modules.uiCard.sendCard(
				client,
				interaction,
				client.modules.uiCard.notice(
					"danger",
					lang.h247_join_tts_active.replace(
						"${emoji_No}",
						client.iHorizon_Emojis.AntiSpam_Cross
					)
				)
			);
			return;
		}

		try {
			// When TTS runs on the same channel, its player owns the voice
			// connection: adopt it instead of destroying it.
			const keepTTSConnection = !!ttsData?.enabled;

			if (player && !keepTTSConnection) {
				await player.destroy().catch(() => {});
			}

			const joined =
				await client.modules.h247Manager.joinH247VoiceChannel(
					interaction.guild,
					channel.id
				);

			if (!joined) {
				await client.modules.uiCard.sendCard(
					client,
					interaction,
					client.modules.uiCard.notice(
						"danger",
						lang.h247_join_error.replace(
							"${emoji_No}",
							client.iHorizon_Emojis.AntiSpam_Cross
						)
					)
				);
				return;
			}

			await client.modules.h247Manager.setH247Data(
				client,
				interaction.guild.id,
				{
					enabled: true,
					voiceChannelId: channel.id
				}
			);

			await client.modules.uiCard.sendCard(
				client,
				interaction,
				client.modules.uiCard.notice(
					"success",
					lang.h247_joined
						.replace("${voiceChannel}", channel.toString())
						.replace(
							"${emoji_Yes}",
							client.iHorizon_Emojis.AntiSpam_Check
						)
				)
			);
		} catch (error) {
			logger.err(
				`H247 join error in guild ${interaction.guild.id}: ${error}`
			);
			await client.modules.uiCard.sendCard(
				client,
				interaction,
				client.modules.uiCard.notice(
					"danger",
					lang.h247_join_error.replace(
						"${emoji_No}",
						client.iHorizon_Emojis.AntiSpam_Cross
					)
				)
			);
		}
	}
};
