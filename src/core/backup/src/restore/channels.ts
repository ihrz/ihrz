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
 * The channels part, and the permissions-only pass used when the
 * permissions are restored without the channels.
 *
 * Overwrites are given AT CREATION: a private channel is never public, even
 * for a moment. A community channel Discord refused to delete during the
 * clear is reused and edited instead of created.
 */

import {
	ChannelType,
	GuildFeature,
	type CategoryChannel,
	type GuildBasedChannel,
	type GuildChannelCreateOptions
} from "discord.js";

import {
	CHANNEL,
	isTextLike,
	isThreadType,
	type CommunityRole,
	type StoredChannel,
	type StoredOverwrite
} from "../format.js";
import { archiveDuration, fillForum, fillTextChannel } from "./replay.js";
import { parentName, resolveOverwrites } from "./lookup.js";
import { REASON, type RestoreContext } from "./context.js";

/** Highest voice bitrate per boost tier (0 to 3). */
const VOICE_BITRATE_CAP = [96_000, 128_000, 256_000, 384_000];
const STAGE_BITRATE_CAP = 64_000;
const MIN_BITRATE = 8_000;
const MAX_VOICE_USER_LIMIT = 99;

const COMMUNITY_ONLY: Record<number, number> = {
	[CHANNEL.announcement]: CHANNEL.text,
	[CHANNEL.forum]: CHANNEL.text,
	[CHANNEL.media]: CHANNEL.text,
	[CHANNEL.stage]: CHANNEL.voice
};

/** The type to create: Community-only types fall back to text or voice elsewhere. */
export function targetType(storedType: number, community: boolean): number {
	if (!community && storedType in COMMUNITY_ONLY)
		return COMMUNITY_ONLY[storedType];
	if (
		[
			CHANNEL.text,
			CHANNEL.voice,
			CHANNEL.announcement,
			CHANNEL.stage,
			CHANNEL.forum,
			CHANNEL.media
		].includes(storedType as never)
	) {
		return storedType;
	}
	return CHANNEL.text;
}

async function overwritesFor(
	ctx: RestoreContext,
	entries: readonly StoredOverwrite[]
) {
	if (!ctx.parts.has("permissions")) return [];
	return resolveOverwrites(entries, ctx.guild, ctx.memberPresence);
}

/** Everything a channel is created with, given the target server. */
export async function creationOptions(
	ctx: RestoreContext,
	stored: StoredChannel,
	parent: CategoryChannel | null
): Promise<GuildChannelCreateOptions> {
	const { guild } = ctx;
	const community = guild.features.includes(GuildFeature.Community);
	const type = targetType(stored.type, community);
	const options: GuildChannelCreateOptions & Record<string, unknown> = {
		name: stored.name,
		type: type as GuildChannelCreateOptions["type"],
		permissionOverwrites: await overwritesFor(ctx, stored.permissions),
		reason: REASON
	};
	if (parent) options.parent = parent.id;

	if (!isTextLike(stored)) {
		const cap =
			type === CHANNEL.stage
				? STAGE_BITRATE_CAP
				: (VOICE_BITRATE_CAP[guild.premiumTier] ??
					VOICE_BITRATE_CAP[0]);
		options.bitrate = Math.max(MIN_BITRATE, Math.min(stored.bitrate, cap));
		if (
			type === CHANNEL.voice &&
			stored.userLimit >= 0 &&
			stored.userLimit <= MAX_VOICE_USER_LIMIT
		) {
			options.userLimit = stored.userLimit;
		}
		if (typeof stored.rtcRegion === "string")
			options.rtcRegion = stored.rtcRegion;
		if (typeof stored.videoQualityMode === "number") {
			options.videoQualityMode = stored.videoQualityMode;
		}
		if (typeof stored.nsfw === "boolean") options.nsfw = stored.nsfw;
		if (typeof stored.rateLimitPerUser === "number") {
			options.rateLimitPerUser = stored.rateLimitPerUser;
		}
		return options;
	}

	if (stored.topic) options.topic = stored.topic;
	options.nsfw = stored.nsfw;
	if (
		type !== CHANNEL.announcement &&
		typeof stored.rateLimitPerUser === "number"
	) {
		options.rateLimitPerUser = stored.rateLimitPerUser;
	}
	const archive = archiveDuration(stored.defaultAutoArchiveDuration);
	if (archive) options.defaultAutoArchiveDuration = archive;
	if (typeof stored.defaultThreadRateLimitPerUser === "number") {
		options.defaultThreadRateLimitPerUser =
			stored.defaultThreadRateLimitPerUser;
	}
	if ((type === CHANNEL.forum || type === CHANNEL.media) && stored.forum) {
		const forum = stored.forum;
		options.availableTags = forum.availableTags.map((tag) => ({
			name: tag.name,
			moderated: tag.moderated,
			emoji: tag.emojiName ? { id: null, name: tag.emojiName } : null
		}));
		if (typeof forum.defaultSortOrder === "number") {
			options.defaultSortOrder = forum.defaultSortOrder;
		}
		if (
			type === CHANNEL.forum &&
			typeof forum.defaultForumLayout === "number"
		) {
			options.defaultForumLayout = forum.defaultForumLayout;
		}
		if (forum.defaultReaction) {
			options.defaultReactionEmoji = {
				id: null,
				name: forum.defaultReaction
			};
		}
	}
	return options;
}

/** A live community channel that survived the clear, if this role has one. */
function survivingCommunityChannel(
	ctx: RestoreContext,
	role: CommunityRole,
	reused: Set<string>
): GuildBasedChannel | undefined {
	const { guild } = ctx;
	const id = {
		rules: guild.rulesChannelId,
		publicUpdates: guild.publicUpdatesChannelId,
		safetyAlerts: guild.safetyAlertsChannelId
	}[role];
	if (!id || reused.has(id)) return undefined;
	return guild.channels.cache.get(id);
}

async function restoreChannel(
	ctx: RestoreContext,
	stored: StoredChannel,
	parent: CategoryChannel | null,
	reused: Set<string>
) {
	const label = `channel ${stored.name}`;
	const survivor =
		isTextLike(stored) && stored.communityRole
			? survivingCommunityChannel(ctx, stored.communityRole, reused)
			: undefined;
	if (survivor && "permissionOverwrites" in survivor) {
		reused.add(survivor.id);
		await ctx.tally.step("channels", label, async () => {
			await survivor.edit({
				name: stored.name,
				parent: parent?.id ?? null,
				reason: REASON
			});
			if (ctx.parts.has("permissions")) {
				await survivor.permissionOverwrites.set(
					await resolveOverwrites(
						stored.permissions,
						ctx.guild,
						ctx.memberPresence
					),
					REASON
				);
			}
		});
		return;
	}

	const created = await ctx.tally.produce<GuildBasedChannel>(
		"channels",
		label,
		async () =>
			ctx.guild.channels.create(
				await creationOptions(ctx, stored, parent)
			)
	);
	if (!created || !isTextLike(stored)) return;
	// What the channel became decides what goes in it (a forum may have become
	// text). Queued: messages are replayed once the whole server is rebuilt.
	if (
		created.type === ChannelType.GuildText ||
		created.type === ChannelType.GuildAnnouncement
	) {
		const channel = created;
		ctx.replays.push(() => fillTextChannel(ctx, stored, channel));
	} else if (
		created.type === ChannelType.GuildForum ||
		created.type === ChannelType.GuildMedia
	) {
		const forum = created;
		ctx.replays.push(() => fillForum(ctx, stored, forum));
	}
}

export async function restoreChannels(ctx: RestoreContext): Promise<void> {
	const { tally, document: doc } = ctx;
	const reused = new Set<string>();
	for (const category of doc.channels.categories) {
		const parent =
			(await tally.produce(
				"channels",
				`category ${category.name}`,
				async () =>
					ctx.guild.channels.create({
						name: category.name,
						type: ChannelType.GuildCategory,
						permissionOverwrites: await overwritesFor(
							ctx,
							category.permissions
						),
						reason: REASON
					})
			)) ?? null;
		// A category that failed: its channels are created outside any category.
		for (const child of category.children) {
			await restoreChannel(ctx, child, parent, reused);
		}
	}
	for (const channel of doc.channels.others) {
		await restoreChannel(ctx, channel, null, reused);
	}
}

/**
 * Permissions without channels: nothing is created or deleted. Each stored
 * channel gives its overwrites to the live channel with the same name, the
 * same type and the same category name; a name alone would let two "chat"
 * channels swap their access. Entries without such a channel are skipped.
 */
export async function restorePermissionsOnly(
	ctx: RestoreContext
): Promise<void> {
	const { guild, document: doc, tally } = ctx;
	const entries = [
		...doc.channels.categories.map((category) => ({
			name: category.name,
			type: CHANNEL.category as number,
			parent: null as string | null,
			permissions: category.permissions
		})),
		...doc.channels.categories.flatMap((category) =>
			category.children.map((child) => ({
				name: child.name,
				type: child.type,
				parent: category.name as string | null,
				permissions: child.permissions
			}))
		),
		...doc.channels.others.map((channel) => ({
			name: channel.name,
			type: channel.type,
			parent: null as string | null,
			permissions: channel.permissions
		}))
	];
	const used = new Set<string>();
	const live = () =>
		[...guild.channels.cache.values()].filter(
			(channel) => !isThreadType(channel.type) && !used.has(channel.id)
		);
	for (const entry of entries) {
		const same = (type: number) =>
			live().find(
				(channel) =>
					channel.name === entry.name &&
					channel.type === type &&
					parentName(guild, channel) === entry.parent
			);
		// The same type first; else what a restore on a server without
		// Community made of it (a forum restored there became a text channel).
		const fallback = targetType(entry.type, false);
		const match =
			same(entry.type) ??
			(fallback !== entry.type ? same(fallback) : undefined);
		if (!match || !("permissionOverwrites" in match)) continue;
		const target = match;
		used.add(target.id);
		await tally.step(
			"permissions",
			`permissions of ${entry.name}`,
			async () =>
				target.permissionOverwrites.set(
					await resolveOverwrites(
						entry.permissions,
						guild,
						ctx.memberPresence
					),
					REASON
				)
		);
	}
}
