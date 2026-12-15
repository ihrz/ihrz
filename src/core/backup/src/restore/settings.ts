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
 * The settings part, in two halves around the channels: what needs no
 * channel goes first, what points at a channel goes once the channels
 * exist. One Discord call per setting, so one refusal loses only itself.
 */

import {
	GuildFeature,
	type GuildDefaultMessageNotifications,
	type GuildExplicitContentFilter,
	type GuildVerificationLevel,
	type Locale,
	type TextChannel
} from "discord.js";

import { CHANNEL, imageSource, isCurrentFormat } from "../format.js";
import { imageDataUri } from "../media.js";
import { channelNamed } from "./lookup.js";
import { REASON, type RestoreContext } from "./context.js";

const isLevel = (value: unknown): value is number =>
	typeof value === "number" && Number.isInteger(value) && value >= 0;

/**
 * A server image from the document: its bytes, else its URL downloaded now,
 * else nothing (the backed-up server had none: the image is removed). A bare
 * hash of an older document cannot be used: the image is left alone and
 * nothing is counted.
 */
async function applyImage(
	ctx: RestoreContext,
	label: string,
	url: string | undefined,
	base64: string | undefined,
	apply: (image: string | null) => Promise<unknown>
) {
	const source = imageSource(url, base64);
	if (source.kind === "hash") return;
	await ctx.tally.step("settings", label, async () => {
		if (source.kind === "none") return apply(null);
		const bytes =
			source.kind === "bytes"
				? Buffer.from(source.base64, "base64")
				: await ctx.download(source.url);
		if (!bytes?.length)
			throw new Error("the image could not be downloaded");
		return apply(imageDataUri(bytes));
	});
}

/** First half: name, images, levels and the plain settings of format 2. */
export async function restoreGuildSettings(ctx: RestoreContext): Promise<void> {
	const { guild, document: doc, tally } = ctx;
	const features = new Set<string>(guild.features);
	const community = features.has(GuildFeature.Community);

	await tally.step("settings", "server name", () =>
		guild.setName(doc.name, REASON)
	);
	await applyImage(ctx, "server icon", doc.iconURL, doc.iconBase64, (image) =>
		guild.setIcon(image, REASON)
	);
	if (features.has(GuildFeature.InviteSplash)) {
		await applyImage(
			ctx,
			"invite background",
			doc.splashURL,
			doc.splashBase64,
			(image) => guild.setSplash(image, REASON)
		);
	}
	if (features.has(GuildFeature.Banner)) {
		await applyImage(
			ctx,
			"server banner",
			doc.bannerURL,
			doc.bannerBase64,
			(image) => guild.setBanner(image, REASON)
		);
	}
	if (isLevel(doc.verificationLevel)) {
		await tally.step("settings", "verification level", () =>
			guild.setVerificationLevel(
				doc.verificationLevel as GuildVerificationLevel,
				REASON
			)
		);
	}
	if (isLevel(doc.defaultMessageNotifications)) {
		await tally.step("settings", "default notifications", () =>
			guild.setDefaultMessageNotifications(
				doc.defaultMessageNotifications as GuildDefaultMessageNotifications,
				REASON
			)
		);
	}
	// Discord keeps the filter at its strictest on Community servers otherwise.
	if (community && isLevel(doc.explicitContentFilter)) {
		await tally.step("settings", "explicit content filter", () =>
			guild.setExplicitContentFilter(
				doc.explicitContentFilter as GuildExplicitContentFilter,
				REASON
			)
		);
	}

	if (!isCurrentFormat(doc)) return;
	if (community && doc.description !== undefined) {
		await tally.step("settings", "description", () =>
			guild.edit({ description: doc.description ?? null, reason: REASON })
		);
	}
	if (community && doc.preferredLocale) {
		await tally.step("settings", "preferred locale", () =>
			guild.setPreferredLocale(doc.preferredLocale as Locale, REASON)
		);
	}
	if (typeof doc.premiumProgressBarEnabled === "boolean") {
		await tally.step("settings", "boost progress bar", () =>
			guild.setPremiumProgressBarEnabled(
				doc.premiumProgressBarEnabled,
				REASON
			)
		);
	}
	if (isLevel(doc.systemChannelFlags)) {
		await tally.step("settings", "system channel flags", () =>
			guild.setSystemChannelFlags(
				doc.systemChannelFlags as number,
				REASON
			)
		);
	}
}

/** Second half: AFK, widget, system and community channels, welcome screen. */
export async function restoreChannelSettings(
	ctx: RestoreContext
): Promise<void> {
	const { guild, document: doc, tally } = ctx;
	const textChannel = (name: string | null | undefined) =>
		channelNamed(guild, name, [CHANNEL.text]) as TextChannel | undefined;

	if (doc.afk) {
		const afk = doc.afk;
		const channel = channelNamed(guild, afk.name, [CHANNEL.voice]);
		// Missing: the current AFK channel stays (it used to be cleared).
		if (channel) {
			await tally.step("settings", "AFK channel", () =>
				guild.setAFKChannel(channel.id, REASON)
			);
		} else {
			logger.warn(
				`Backup restore: AFK channel "${afk.name}" not found, kept as is`
			);
		}
		await tally.step("settings", "AFK timeout", () =>
			guild.setAFKTimeout(afk.timeout, REASON)
		);
	}

	if (doc.widget.enabled || doc.widget.channel) {
		await tally.step("settings", "widget", () =>
			guild.setWidgetSettings(
				{
					enabled: doc.widget.enabled,
					channel: channelNamed(guild, doc.widget.channel)?.id ?? null
				},
				REASON
			)
		);
	}

	if (doc.systemChannel !== undefined) {
		await tally.step("settings", "system channel", () =>
			guild.setSystemChannel(
				textChannel(doc.systemChannel)?.id ?? null,
				REASON
			)
		);
	}

	if (!guild.features.includes(GuildFeature.Community)) return;

	const community = [
		[
			"rules channel",
			doc.rulesChannel,
			(id: string) => guild.setRulesChannel(id, REASON)
		],
		[
			"public updates channel",
			doc.publicUpdatesChannel,
			(id: string) => guild.setPublicUpdatesChannel(id, REASON)
		],
		[
			"safety alerts channel",
			doc.safetyAlertsChannel,
			(id: string) => guild.setSafetyAlertsChannel(id, REASON)
		]
	] as const;
	for (const [label, name, apply] of community) {
		const channel = textChannel(name);
		if (channel)
			await tally.step("settings", label, () => apply(channel.id));
	}

	const screen = doc.welcomeScreen;
	if (screen) {
		await tally.step("settings", "welcome screen", () => {
			const welcomeChannels = screen.channels.flatMap((entry) => {
				const channel = channelNamed(guild, entry.channel);
				if (!channel) return [];
				return [
					{
						channel: channel.id,
						description: entry.description,
						...(entry.emoji ? { emoji: entry.emoji } : {})
					}
				];
			});
			return guild.editWelcomeScreen({
				enabled: screen.enabled,
				...(screen.description !== null
					? { description: screen.description }
					: {}),
				welcomeChannels
			});
		});
	}
}
