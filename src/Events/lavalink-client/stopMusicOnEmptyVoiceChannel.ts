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

import { Client, VoiceState } from "discord.js";

import { BotEvent } from "../../../types/event.js";
import { markPaused } from "../../core/modules/trackClock.js";
import { musicChanged } from "../../core/modules/musicChanges.js";
import { refreshNowPlayingPanel } from "../../core/modules/nowPlayingPanel.js";
import {
	markAutoPaused,
	wasAutoPaused,
	clearAutoPause
} from "../../core/modules/autoPause.js";

/*
 * Pause the music when iHorizon is left ALONE in its voice channel, and resume
 * it when a human comes back. Immediate (no grace period). We only pause the
 * PLAYER — never disconnect — so a 24/7 session stays in voice and resumes on
 * its own when someone joins. A pause a person set by hand wins: we resume only
 * the pauses we made ourselves (`autoPause` flag, cleared by manual pause/resume
 * in musicControls and the now playing panel buttons).
 */
export const event: BotEvent = {
	name: "voiceStateUpdate",
	run: async (client: Client, oldState: VoiceState, newState: VoiceState) => {
		const guild = newState.guild ?? oldState.guild;
		if (!guild) return;

		const player = client.player.getPlayer(guild.id);
		if (!player?.voiceChannelId) return;

		// Only when the change touched the bot's own voice channel.
		const botChannelId = player.voiceChannelId;
		if (
			oldState.channelId !== botChannelId &&
			newState.channelId !== botChannelId
		) {
			return;
		}

		const channel = guild.members.me?.voice.channel;
		if (!channel || channel.id !== botChannelId) return;

		const humans = channel.members.filter((m) => !m.user.bot).size;

		try {
			if (humans === 0) {
				// Left alone: pause playback at once (idempotent; a pause already
				// set stays, we only take ownership of one WE make).
				if (player.playing && !player.paused) {
					await player.pause();
					markPaused(player, true);
					markAutoPaused(guild.id);
					musicChanged(client, guild.id);
					refreshNowPlayingPanel(guild.id);
				}
			} else if (player.paused && wasAutoPaused(guild.id)) {
				// A human is back and this is the pause WE made: resume.
				await player.resume();
				markPaused(player, false);
				clearAutoPause(guild.id);
				musicChanged(client, guild.id);
				refreshNowPlayingPanel(guild.id);
			}
		} catch (error) {
			clearAutoPause(guild.id);
			logger.err(
				`Alone auto-pause failed for guild ${guild.id}: ${error}`
			);
		}
	}
};
