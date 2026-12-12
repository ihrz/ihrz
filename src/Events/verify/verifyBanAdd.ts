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

import { Client, GuildBan } from "discord.js";
import { BotEvent } from "../../../types/event.js";
import { dropHold, markBanned } from "../../core/modules/verification.js";

// A ban marks the member's verification print: another account that verifies
// with it is a ban evasion (src/core/modules/verification.ts). A held member
// who is banned no longer waits for the staff.
export const event: BotEvent = {
	name: "guildBanAdd",
	run: async (client: Client, ban: GuildBan) => {
		await markBanned(ban.guild.id, ban.user.id, true).catch(() => null);
		await dropHold(ban.guild.id, ban.user.id).catch(() => null);
	}
};
