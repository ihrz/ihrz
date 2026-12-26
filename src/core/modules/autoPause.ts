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

/*
 * Which guilds iHorizon paused on its own because it was left alone in the
 * voice channel (stopMusicOnEmptyVoiceChannel). The flag lets that handler
 * resume only the pauses IT made when a human comes back, and lets a manual
 * pause/resume (musicControls, the now playing panel buttons) win by clearing
 * it — so a pause a person set is never undone by someone rejoining.
 */

const autoPaused = new Set<string>();

/** iHorizon paused this guild's music because it was left alone. */
export function markAutoPaused(guildId: string): void {
	autoPaused.add(guildId);
}

/** True while the current pause is one iHorizon made on its own (left alone). */
export function wasAutoPaused(guildId: string): boolean {
	return autoPaused.has(guildId);
}

/** Forget it: a human came back, or someone paused/resumed by hand. */
export function clearAutoPause(guildId: string): void {
	autoPaused.delete(guildId);
}
