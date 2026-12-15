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

import { Client, GuildMember, PartialGuildMember } from "discord.js";

import { BotEvent } from "../../../types/event.js";
import { checkSupportMember } from "../../core/modules/supportRole.js";

// The same tag change for a user discord.js did not know yet: no `userUpdate`
// then, only this event with a partial old member. A known member's tag
// change comes through `userUpdate` (supportTagModule.ts): their other
// updates (roles, nickname) say nothing about the tag.
export const event: BotEvent = {
	name: "guildMemberUpdate",
	run: async (
		client: Client,
		oldMember: GuildMember | PartialGuildMember,
		newMember: GuildMember
	) => {
		if (!oldMember.partial) return;
		await checkSupportMember(newMember.guild, newMember, {
			tagOnly: true
		});
	}
};
