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
 * Scheduled events. Discord refuses a start in the past, and an event the
 * server already has (same name, same start) is not created twice: both
 * are skipped without being counted.
 */

import {
	GuildScheduledEventEntityType,
	type GuildScheduledEventCreateOptions
} from "discord.js";

import { CHANNEL } from "../format.js";
import { channelNamed } from "./lookup.js";
import { REASON, type RestoreContext } from "./context.js";

export async function restoreEvents(ctx: RestoreContext): Promise<void> {
	const { guild, document: doc, tally } = ctx;
	const live = await guild.scheduledEvents.fetch().catch(() => null);
	const existing = live ? [...live.values()] : [];

	for (const event of doc.events) {
		if (event.start <= ctx.now()) continue;
		if (
			existing.some(
				(current) =>
					current.name === event.name &&
					current.scheduledStartTimestamp === event.start
			)
		) {
			continue;
		}
		await tally.step("events", `event ${event.name}`, () => {
			const external =
				event.entityType === GuildScheduledEventEntityType.External;
			const options: GuildScheduledEventCreateOptions = {
				name: event.name,
				scheduledStartTime: event.start,
				privacyLevel: event.privacyLevel,
				entityType: event.entityType,
				reason: REASON
			};
			if (event.description) options.description = event.description;
			if (event.end !== null) options.scheduledEndTime = event.end;
			if (external) {
				options.entityMetadata = { location: event.location ?? "" };
			} else {
				const type =
					event.entityType ===
					GuildScheduledEventEntityType.StageInstance
						? CHANNEL.stage
						: CHANNEL.voice;
				const channel =
					channelNamed(guild, event.channel, [type]) ??
					channelNamed(guild, event.channel, [
						CHANNEL.voice,
						CHANNEL.stage
					]);
				if (channel) options.channel = channel.id;
			}
			return guild.scheduledEvents.create(options);
		});
	}
}
