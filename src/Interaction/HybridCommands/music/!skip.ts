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
	GuildMember,
	Message
} from "discord.js";

import { LanguageData } from "../../../../types/languageData.js";
import logger from "../../../core/logger.js";
import { SubCommand } from "../../../../types/command.js";
import { skipMusic } from "../../../core/modules/musicControls.js";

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

		try {
			const result = await skipMusic(
				client,
				interaction.member as GuildMember,
				lang,
				interaction.channelId
			);
			if (!result.ok) {
				const content = {
					not_in_voice: lang.skip_not_in_voice_channel.replace(
						"${emoji_Warning_Icon}",
						client.iHorizon_Emojis.Warning_Icon
					),
					nothing_playing: lang.skip_nothing_playing,
					not_same_channel: lang.music_cannot.replace(
						"${emoji_No}",
						client.iHorizon_Emojis.No
					),
					audio_unavailable: lang.music_audio_unavailable,
					requester_only: lang.music_requester_only.replace(
						"${emoji_No}",
						client.iHorizon_Emojis.No
					),
					manager_only: lang.music_manager_only.replace(
						"${emoji_No}",
						client.iHorizon_Emojis.No
					),
					not_enough_tracks: null
				}[result.reason];
				if (content) {
					await client.func.method.interactionSend(interaction, {
						content
					});
				}
				return;
			}

			// The track that was skipped: `next` is the one playing now.
			await client.func.method.interactionSend(interaction, {
				content: lang.skip_command_work.replace(
					"{queue}",
					result.skipped
				)
			});
		} catch (error) {
			logger.err(error);
		}
	}
};
