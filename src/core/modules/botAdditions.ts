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
 * Who added a bot, from the `BotAdd` audit log entries Discord pushes
 * (`guildAuditLogEntryCreate`). The bot blocker (`Events/guildconfig/blockBot.ts`)
 * waits here for the entry of the bot that just joined, whichever of the member
 * add and the entry arrives first, instead of fetching the audit log over REST.
 */

import { AuditLogEvent, Guild, GuildAuditLogsEntry } from "discord.js";
import { ExpiringStore } from "./expiringStore.js";

const ENTRY_TTL_MS = 60_000;
/** How long the blocker waits for the entry (under `memberArrival`'s hold cap). */
export const BOT_ADDER_WAIT_MS = 5_000;

// guild:bot -> id of whoever added it.
const adders = new ExpiringStore<string>(ENTRY_TTL_MS);

setInterval(() => adders.sweep(Date.now()), ENTRY_TTL_MS).unref();

export function rememberBotAddition(
	entry: GuildAuditLogsEntry,
	guild: Guild
): void {
	if (entry.action !== AuditLogEvent.BotAdd) return;
	if (!entry.targetId || !entry.executorId) return;
	adders.set(`${guild.id}:${entry.targetId}`, entry.executorId);
}

/** Who added `botId` to `guildId`, or undefined when no entry came in time. */
export function whoAddedBot(
	guildId: string,
	botId: string,
	timeoutMs: number = BOT_ADDER_WAIT_MS
): Promise<string | undefined> {
	return adders.wait(`${guildId}:${botId}`, timeoutMs);
}
