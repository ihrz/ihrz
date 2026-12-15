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

import { Client, PartialUser, User } from "discord.js";

import { BotEvent } from "../../../types/event.js";
import { onSupportTagChange } from "../../core/modules/supportRole.js";

// A member puts the server tag on, takes it off or hides it: Discord sends a
// member update, which discord.js turns into `userUpdate` for a user it knew
// (never into a presence update).
export const event: BotEvent = {
	name: "userUpdate",
	run: async (client: Client, oldUser: User | PartialUser, newUser: User) => {
		await onSupportTagChange(client, oldUser, newUser);
	}
};
