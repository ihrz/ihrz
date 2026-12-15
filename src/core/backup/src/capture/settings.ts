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
 * The settings part: everything of the server itself that is not a list.
 * Channels are kept by NAME (ids do not survive a restore). Images are kept
 * as their URL plus their bytes; a failed download leaves the bytes out
 * without failing the part.
 */

import { GuildFeature, type Guild } from "discord.js";

import type { BackupDocument, StoredWelcomeScreen } from "../format.js";
import { downloadBase64, type Download } from "../media.js";

export type CapturedSettings = Pick<
	BackupDocument,
	| "afk"
	| "widget"
	| "description"
	| "preferredLocale"
	| "premiumProgressBarEnabled"
	| "systemChannelFlags"
	| "systemChannel"
	| "rulesChannel"
	| "publicUpdatesChannel"
	| "safetyAlertsChannel"
	| "iconURL"
	| "iconBase64"
	| "splashURL"
	| "splashBase64"
	| "bannerURL"
	| "bannerBase64"
	| "welcomeScreen"
>;

const channelName = (guild: Guild, id: string | null): string | null =>
	(id && guild.channels.cache.get(id)?.name) || null;

async function welcomeScreenOf(
	guild: Guild
): Promise<StoredWelcomeScreen | undefined> {
	// Not every Community server has one: a refused fetch is not a failure.
	const screen = await guild.fetchWelcomeScreen().catch(() => null);
	if (!screen) return undefined;
	return {
		enabled: screen.enabled,
		description: screen.description ?? null,
		channels: [...screen.welcomeChannels.values()].map((entry) => ({
			channel: channelName(guild, entry.channelId) ?? "",
			description: entry.description ?? "",
			// A custom emoji may not exist on the server a backup goes to.
			emoji: entry.emoji.id ? null : (entry.emoji.name ?? null)
		}))
	};
}

export async function captureSettings(
	guild: Guild,
	options: { saveImages: boolean; download: Download }
): Promise<CapturedSettings> {
	const settings: CapturedSettings = {
		description: guild.description ?? null,
		preferredLocale: guild.preferredLocale,
		premiumProgressBarEnabled: guild.premiumProgressBarEnabled,
		systemChannelFlags: guild.systemChannelFlags.bitfield,
		systemChannel: channelName(guild, guild.systemChannelId),
		rulesChannel: channelName(guild, guild.rulesChannelId),
		publicUpdatesChannel: channelName(guild, guild.publicUpdatesChannelId),
		safetyAlertsChannel: channelName(guild, guild.safetyAlertsChannelId),
		afk: guild.afkChannelId
			? {
					name: channelName(guild, guild.afkChannelId) ?? "",
					timeout: guild.afkTimeout
				}
			: null,
		widget: {
			enabled: guild.widgetEnabled === true,
			channel: channelName(guild, guild.widgetChannelId)
		}
	};
	if (settings.afk && !settings.afk.name) settings.afk = null;

	const images = [
		["icon", guild.iconURL({ size: 4096 })],
		["splash", guild.splashURL({ extension: "png", size: 4096 })],
		["banner", guild.bannerURL({ size: 4096 })]
	] as const;
	for (const [kind, url] of images) {
		if (!url) continue;
		settings[`${kind}URL`] = url;
		if (!options.saveImages) continue;
		const bytes = await downloadBase64(options.download, url);
		if (bytes) settings[`${kind}Base64`] = bytes;
		else
			logger.warn(
				`Backup: the ${kind} of ${guild.id} could not be downloaded`
			);
	}

	if (guild.features.includes(GuildFeature.Community)) {
		const screen = await welcomeScreenOf(guild);
		if (screen) settings.welcomeScreen = screen;
	}
	return settings;
}
