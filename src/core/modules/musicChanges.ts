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
 * Tells HorizonGateway that a guild's music changed, so every dashboard and
 * Activity player open on it reads `music.state` again at once. They used to
 * learn about someone else's change at their next poll only (10 s): with
 * several people on the player, the queue lagged behind.
 *
 * Called from the central places a change goes through, whatever its source
 * (slash command, panel button, dashboard action, end of a track): the queue
 * watcher (tracks added, removed, shuffled), the player events (track start,
 * queue end, player created or destroyed) and the controls that change no
 * track (pause, resume, loop, volume). A burst (a playlist added, a skip)
 * sends one signal per guild.
 */

import { Client } from "discord.js";

const DEBOUNCE_MS = 100;

const pending = new Map<string, ReturnType<typeof setTimeout>>();

export function musicChanged(
	client: Client,
	guildId: string | null | undefined
): void {
	if (!guildId || pending.has(guildId)) return;
	const timer = setTimeout(() => {
		pending.delete(guildId);
		client.gatewayLink?.notifyMusic(guildId);
	}, DEBOUNCE_MS);
	timer.unref?.();
	pending.set(guildId, timer);
}

/**
 * Tests only: drop every pending debounce (the `pending` map is module-global,
 * so one test file's signals would otherwise leak into the next).
 */
export function __resetMusicChanges(): void {
	for (const timer of pending.values()) clearTimeout(timer);
	pending.clear();
}
