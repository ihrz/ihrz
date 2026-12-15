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
 * The channel tree, shared by three parts: channels (names, types,
 * settings), permissions (the overwrites) and messages. With permissions
 * alone the tree is still read, because the permissions-only restore finds
 * each channel by name, type and category.
 *
 * Order: categories by position, each with its children by position, then
 * the channels outside any category. Threads live inside their channel.
 */

import {
	ChannelType,
	OverwriteType,
	type AnyThreadChannel,
	type Guild,
	type Message,
	type NonThreadGuildBasedChannel
} from "discord.js";

import {
	CHANNEL,
	isThreadType,
	type CommunityRole,
	type StoredChannel,
	type StoredChannelTree,
	type StoredMessage,
	type StoredOverwrite,
	type StoredTextChannel,
	type StoredThread,
	type StoredVoiceChannel
} from "../format.js";
import { compareIds } from "./roles.js";

/** Discord's page size for message reads. */
const MESSAGE_PAGE = 100;

export interface TreeOptions {
	/** Read the overwrites (permissions part); otherwise every list is empty. */
	overwrites: boolean;
	/** Messages kept per channel and per thread; 0 reads none. */
	messageLimit: number;
}

export interface CapturedTree {
	tree: StoredChannelTree;
	/** A channel or thread whose messages could not be read (it got an empty list). */
	messagesFailed: boolean;
}

type Positioned = { rawPosition: number; id: string };

const byPosition = (a: Positioned, b: Positioned) =>
	a.rawPosition - b.rawPosition || compareIds(a.id, b.id);

export function captureOverwrites(
	guild: Guild,
	channel: NonThreadGuildBasedChannel
): StoredOverwrite[] {
	const stored: StoredOverwrite[] = [];
	for (const overwrite of channel.permissionOverwrites.cache.values()) {
		const allow = overwrite.allow.bitfield.toString();
		const deny = overwrite.deny.bitfield.toString();
		if (overwrite.type === OverwriteType.Member) {
			stored.push({ roleName: "", userId: overwrite.id, allow, deny });
			continue;
		}
		const role = guild.roles.cache.get(overwrite.id);
		// A role Discord no longer knows cannot be found by name again.
		if (!role) continue;
		stored.push({
			roleName: role.id === guild.id ? "@everyone" : role.name,
			allow,
			deny
		});
	}
	return stored;
}

function storeMessage(message: Message): StoredMessage {
	return {
		username: message.author.username,
		avatar: message.author.displayAvatarURL(),
		content: message.cleanContent,
		embeds: message.embeds.map((embed) => embed.toJSON()),
		files: [...message.attachments.values()].map((file) => ({
			name: file.name,
			attachment: file.url
		})),
		pinned: message.pinned,
		sentAt: message.createdAt.toISOString()
	};
}

type MessageSource = {
	messages: {
		fetch(options: {
			limit: number;
			before?: string;
			cache?: boolean;
		}): Promise<{
			size: number;
			values(): Iterable<Message>;
			keys(): Iterable<string>;
		}>;
	};
};

/** The newest `limit` messages, newest first, page after page. */
export async function readMessages(
	source: MessageSource,
	limit: number
): Promise<StoredMessage[]> {
	const read: Message[] = [];
	let before: string | undefined;
	while (read.length < limit) {
		const wanted = Math.min(MESSAGE_PAGE, limit - read.length);
		const page = await source.messages.fetch({
			limit: wanted,
			before,
			cache: false
		});
		if (!page.size) break;
		for (const message of page.values()) {
			if (message.author) read.push(message);
		}
		before = [...page.keys()].at(-1);
		if (page.size < wanted || !before) break;
	}
	return read
		.sort((a, b) => compareIds(b.id, a.id))
		.slice(0, limit)
		.map(storeMessage);
}

interface Walk {
	guild: Guild;
	options: TreeOptions;
	messagesFailed: boolean;
}

async function messagesOf(
	walk: Walk,
	source: MessageSource,
	label: string
): Promise<StoredMessage[]> {
	if (walk.options.messageLimit <= 0) return [];
	try {
		return await readMessages(source, walk.options.messageLimit);
	} catch (error) {
		walk.messagesFailed = true;
		logger.warn(`Backup: messages of ${label} could not be read: ${error}`);
		return [];
	}
}

async function storeThread(
	walk: Walk,
	thread: AnyThreadChannel
): Promise<StoredThread> {
	return {
		type: thread.type,
		name: thread.name,
		archived: thread.archived ?? null,
		autoArchiveDuration: thread.autoArchiveDuration ?? null,
		locked: thread.locked ?? null,
		invitable:
			thread.type === ChannelType.PrivateThread
				? (thread.invitable ?? null)
				: null,
		rateLimitPerUser: thread.rateLimitPerUser ?? null,
		messages: await messagesOf(walk, thread, `thread ${thread.id}`)
	};
}

function communityRoleOf(
	guild: Guild,
	channelId: string
): CommunityRole | undefined {
	if (channelId === guild.rulesChannelId) return "rules";
	if (channelId === guild.publicUpdatesChannelId) return "publicUpdates";
	if (channelId === guild.safetyAlertsChannelId) return "safetyAlerts";
	return undefined;
}

async function storeChannel(
	walk: Walk,
	channel: NonThreadGuildBasedChannel,
	parent: string | null
): Promise<StoredChannel> {
	const { guild, options } = walk;
	const permissions = options.overwrites
		? captureOverwrites(guild, channel)
		: [];

	switch (channel.type) {
		case ChannelType.GuildText:
		case ChannelType.GuildAnnouncement:
		case ChannelType.GuildForum:
		case ChannelType.GuildMedia: {
			const stored: StoredTextChannel = {
				type: channel.type,
				name: channel.name,
				nsfw: channel.nsfw,
				rateLimitPerUser: channel.rateLimitPerUser ?? 0,
				parent,
				topic: channel.topic ?? null,
				permissions,
				// Forum and media content lives in their posts (threads).
				messages:
					channel.type === ChannelType.GuildText ||
					channel.type === ChannelType.GuildAnnouncement
						? await messagesOf(
								walk,
								channel,
								`channel ${channel.id}`
							)
						: [],
				isNews: channel.type === ChannelType.GuildAnnouncement,
				threads: []
			};
			if (typeof channel.defaultAutoArchiveDuration === "number") {
				stored.defaultAutoArchiveDuration =
					channel.defaultAutoArchiveDuration;
			}
			if (typeof channel.defaultThreadRateLimitPerUser === "number") {
				stored.defaultThreadRateLimitPerUser =
					channel.defaultThreadRateLimitPerUser;
			}
			if (
				channel.type === ChannelType.GuildForum ||
				channel.type === ChannelType.GuildMedia
			) {
				stored.forum = {
					availableTags: channel.availableTags.map((tag) => ({
						name: tag.name,
						moderated: tag.moderated,
						emojiName:
							tag.emoji && !tag.emoji.id ? tag.emoji.name : null
					})),
					defaultSortOrder: channel.defaultSortOrder ?? null,
					defaultReaction:
						channel.defaultReactionEmoji &&
						!channel.defaultReactionEmoji.id
							? channel.defaultReactionEmoji.name
							: null
				};
				if (
					channel.type === ChannelType.GuildForum &&
					typeof channel.defaultForumLayout === "number"
				) {
					stored.forum.defaultForumLayout =
						channel.defaultForumLayout;
				}
			}
			const role = communityRoleOf(guild, channel.id);
			if (role) stored.communityRole = role;
			const threads = [...channel.threads.cache.values()].sort((a, b) =>
				compareIds(a.id, b.id)
			);
			for (const thread of threads) {
				stored.threads.push(await storeThread(walk, thread));
			}
			return stored;
		}
		case ChannelType.GuildVoice:
		case ChannelType.GuildStageVoice:
			return {
				type: channel.type,
				name: channel.name,
				bitrate: channel.bitrate,
				userLimit: channel.userLimit,
				parent,
				permissions,
				rtcRegion: channel.rtcRegion ?? null,
				videoQualityMode: channel.videoQualityMode ?? null,
				nsfw: channel.nsfw,
				rateLimitPerUser: channel.rateLimitPerUser ?? null
			} satisfies StoredVoiceChannel;
		default:
			// Any other type (a directory channel) is kept as a voice channel.
			return {
				type: CHANNEL.voice,
				name: channel.name,
				bitrate: 64_000,
				userLimit: 0,
				parent,
				permissions,
				rtcRegion: null,
				videoQualityMode: null,
				nsfw: false,
				rateLimitPerUser: null
			} satisfies StoredVoiceChannel;
	}
}

export async function captureChannelTree(
	guild: Guild,
	options: TreeOptions
): Promise<CapturedTree> {
	const walk: Walk = { guild, options, messagesFailed: false };
	const channels = [...guild.channels.cache.values()].filter(
		(channel): channel is NonThreadGuildBasedChannel =>
			!isThreadType(channel.type)
	);
	const categories = channels
		.filter((channel) => channel.type === ChannelType.GuildCategory)
		.sort(byPosition);
	const categoryIds = new Set(categories.map((category) => category.id));

	const tree: StoredChannelTree = { categories: [], others: [] };
	for (const category of categories) {
		const children = channels
			.filter(
				(channel) =>
					channel.type !== ChannelType.GuildCategory &&
					channel.parentId === category.id
			)
			.sort(byPosition);
		const stored = {
			name: category.name,
			permissions: options.overwrites
				? captureOverwrites(guild, category)
				: [],
			children: [] as StoredChannel[]
		};
		for (const child of children) {
			stored.children.push(
				await storeChannel(walk, child, category.name)
			);
		}
		tree.categories.push(stored);
	}
	const others = channels
		.filter(
			(channel) =>
				channel.type !== ChannelType.GuildCategory &&
				(!channel.parentId || !categoryIds.has(channel.parentId))
		)
		.sort(byPosition);
	for (const channel of others) {
		tree.others.push(await storeChannel(walk, channel, null));
	}
	return { tree, messagesFailed: walk.messagesFailed };
}
