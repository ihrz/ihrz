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
	Client,
	ClientUser,
	Message,
	MessageFlags,
	PermissionFlagsBits
} from "discord.js";

import { BotEvent } from "../../../types/event.js";
import { DatabaseStructure } from "../../../types/database_structure.js";
import { getCachedGuildValue } from "../../core/modules/guildConfigCache.js";

export const event: BotEvent = {
	name: "messageCreate",
	run: async (client: Client, message: Message) => {
		// Runs on EVERY message: bail out on the cheapest, strongest filter
		// first. Only announcement channels can ever be crossposted, so skip
		// the config read for everything else.
		if (!message.guild || !message.channel) return;
		if (message.channel.type !== ChannelType.GuildAnnouncement) return;
		// Webhook posts cannot be crossposted and system messages are not
		// user content.
		if (message.webhookId || message.system) return;

		const config = await getCachedGuildValue<
			NonNullable<DatabaseStructure.DbGuildObject["AUTOPUBLISH"]>
		>(`${message.guildId}.GUILD.AUTOPUBLISH`);

		if (
			!config?.enabled ||
			!Array.isArray(config.channels) ||
			!config.channels.includes(message.channelId)
		)
			return;

		// Already published (e.g. by another path): nothing to do.
		if (message.flags.has(MessageFlags.Crossposted)) return;

		// The bot needs Manage Messages in the channel to publish someone
		// else's message.
		if (
			!message.channel
				.permissionsFor(client.user as ClientUser)
				?.has(PermissionFlagsBits.ManageMessages)
		)
			return;

		// `crosspostable` already checks the channel type, the Crossposted
		// flag, the message type and the bot's permissions: never throw into
		// the event loop.
		if (!message.crosspostable) return;

		try {
			await message.crosspost();
		} catch (error) {
			logger.err(
				`[autoPublish] failed to crosspost ${message.id} in ${message.channelId}: ${error}`
			);
		}
	}
};
