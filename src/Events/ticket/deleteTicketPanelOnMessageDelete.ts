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

import { Client, Message, PartialMessage } from "discord.js";

import { BotEvent } from "../../../types/event.js";

/**
 * A deleted panel message: its link is removed, `GUILD.TICKET.{messageId}`
 * (old panels) and `GUILD.TICKET_PANEL.{messageId}` = code (v2 panels; the
 * panel itself, an object under its code, stays). Panels are the bot's
 * messages; an uncached (partial) message has no author, its id is enough.
 */
export async function forgetDeletedPanelMessage(
	client: Client,
	message: Pick<Message | PartialMessage, "id" | "guildId" | "author">
): Promise<void> {
	if (!message.guildId) return;
	if (message.author && message.author.id !== client.user?.id) return;

	const v1 = `${message.guildId}.GUILD.TICKET.${message.id}`;
	if (await client.db.get(v1)) await client.db.delete(v1);

	const link = `${message.guildId}.GUILD.TICKET_PANEL.${message.id}`;
	if (typeof (await client.db.get(link)) === "string")
		await client.db.delete(link);
}

export const event: BotEvent = {
	name: "messageDelete",
	run: async (client: Client, message: Message | PartialMessage) => {
		await forgetDeletedPanelMessage(client, message).catch(
			(err: unknown) => logger.warn(err)
		);
	}
};
