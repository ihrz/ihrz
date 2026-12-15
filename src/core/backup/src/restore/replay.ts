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
 * What goes back inside a restored channel: its messages (through a
 * temporary webhook, under each author's name and avatar, nobody pinged),
 * its threads, and the posts of a forum. Messages are not counted in the
 * report: one that fails is logged and skipped. The webhook is deleted once
 * the channel is done.
 */

import {
	ChannelType,
	type AnyThreadChannel,
	type ForumChannel,
	type MediaChannel,
	type NewsChannel,
	type TextChannel,
	type ThreadAutoArchiveDuration,
	type Webhook
} from "discord.js";

import {
	isThreadType,
	type StoredMessage,
	type StoredTextChannel,
	type StoredThread
} from "../format.js";
import { FILE_MAX_BYTES, imageDataUri } from "../media.js";
import { REASON, type RestoreContext } from "./context.js";

/** Name of the temporary webhook messages are replayed through. */
export const REPLAY_WEBHOOK_NAME = "MessagesBackup";

const MAX_CONTENT = 2000;
const MAX_USERNAME = 80;
const ARCHIVE_DURATIONS: readonly number[] = [60, 1440, 4320, 10080];

type MessageTarget = TextChannel | NewsChannel | AnyThreadChannel;

const hasBody = (message: StoredMessage) =>
	Boolean(message.content || message.embeds.length || message.files.length);

/**
 * Messages to replay, oldest first: the empty ones dropped, then only the
 * newest `limit` (stored order is newest first).
 */
export function replayOrder(
	messages: readonly StoredMessage[],
	limit: number
): StoredMessage[] {
	const ordered = messages.filter(hasBody).reverse();
	return Number.isFinite(limit)
		? ordered.slice(Math.max(0, ordered.length - limit))
		: ordered;
}

export function archiveDuration(
	value: number | null | undefined
): ThreadAutoArchiveDuration | undefined {
	return typeof value === "number" && ARCHIVE_DURATIONS.includes(value)
		? (value as ThreadAutoArchiveDuration)
		: undefined;
}

/** Attachments downloaded again now; the ones that cannot be read are left out. */
async function filesOf(ctx: RestoreContext, message: StoredMessage) {
	const files: { attachment: Buffer; name: string }[] = [];
	for (const file of message.files) {
		const bytes = await ctx
			.download(file.attachment, FILE_MAX_BYTES)
			.catch(() => null);
		if (bytes?.length)
			files.push({ attachment: bytes, name: file.name || "file" });
	}
	return files;
}

let avatarCache: { url: string; data: string } | null = null;

/** The bot's avatar as a data URI for the webhook, kept once it was read. */
async function botAvatar(ctx: RestoreContext): Promise<string | undefined> {
	const url = ctx.guild.client?.user?.displayAvatarURL({
		extension: "png",
		size: 256
	});
	if (!url) return undefined;
	if (avatarCache?.url === url) return avatarCache.data;
	const bytes = await ctx.download(url).catch(() => null);
	if (!bytes?.length) return undefined;
	avatarCache = { url, data: imageDataUri(bytes) };
	return avatarCache.data;
}

async function openWebhook(
	ctx: RestoreContext,
	channel: TextChannel | NewsChannel | ForumChannel | MediaChannel
): Promise<Webhook | null> {
	try {
		return await channel.createWebhook({
			name: REPLAY_WEBHOOK_NAME,
			avatar: await botAvatar(ctx),
			reason: REASON
		});
	} catch (error) {
		logger.warn(
			`Backup restore: no webhook in channel ${channel.id}, messages skipped: ${error}`
		);
		return null;
	}
}

async function closeWebhook(webhook: Webhook | null) {
	if (!webhook) return;
	await webhook.delete(REASON).catch((error) => {
		logger.warn(
			`Backup restore: webhook ${webhook.id} left behind: ${error}`
		);
	});
}

/** Replays stored messages (newest first) into `target`, oldest first. */
export async function replayMessages(
	ctx: RestoreContext,
	webhook: Webhook,
	target: MessageTarget,
	messages: readonly StoredMessage[]
): Promise<void> {
	const threadId = isThreadType(target.type) ? target.id : undefined;
	for (const message of replayOrder(messages, ctx.messageLimit)) {
		try {
			const files = await filesOf(ctx, message);
			const content = message.content.slice(0, MAX_CONTENT) || undefined;
			if (!content && !message.embeds.length && !files.length) continue;
			const sent = await webhook.send({
				username: message.username.slice(0, MAX_USERNAME) || undefined,
				avatarURL: message.avatar || undefined,
				content,
				embeds: message.embeds,
				files,
				allowedMentions: ctx.allowedMentions,
				threadId
			});
			if (message.pinned) {
				await target.messages
					.pin(sent.id, REASON)
					.catch(() => undefined);
			}
		} catch (error) {
			logger.warn(
				`Backup restore: a message of ${target.id} skipped: ${error}`
			);
		}
	}
}

async function restoreThread(
	ctx: RestoreContext,
	channel: TextChannel | NewsChannel,
	stored: StoredThread,
	webhook: Webhook | null
) {
	const isPrivate = stored.type === ChannelType.PrivateThread;
	// A private thread must never come back public.
	if (isPrivate && channel.type !== ChannelType.GuildText) return;
	const base = {
		name: stored.name || "thread",
		autoArchiveDuration: archiveDuration(stored.autoArchiveDuration),
		...(stored.rateLimitPerUser
			? { rateLimitPerUser: stored.rateLimitPerUser }
			: {}),
		reason: REASON
	};
	try {
		const thread =
			isPrivate && channel.type === ChannelType.GuildText
				? await channel.threads.create({
						...base,
						type: ChannelType.PrivateThread,
						...(typeof stored.invitable === "boolean"
							? { invitable: stored.invitable }
							: {})
					})
				: await channel.threads.create(base);
		if (webhook)
			await replayMessages(ctx, webhook, thread, stored.messages);
		// After the messages: a message sent to an archived thread reopens it.
		if (stored.locked) await thread.setLocked(true, REASON);
		if (stored.archived) await thread.setArchived(true, REASON);
	} catch (error) {
		logger.warn(
			`Backup restore: thread "${stored.name}" skipped: ${error}`
		);
	}
}

/** Messages and threads of a text or announcement channel. */
export async function fillTextChannel(
	ctx: RestoreContext,
	stored: StoredTextChannel,
	channel: TextChannel | NewsChannel
): Promise<void> {
	const replay =
		ctx.messageLimit !== 0 &&
		(stored.messages.length > 0 ||
			stored.threads.some((t) => t.messages.length > 0));
	const webhook = replay ? await openWebhook(ctx, channel) : null;
	try {
		if (webhook)
			await replayMessages(ctx, webhook, channel, stored.messages);
		for (const thread of stored.threads) {
			await restoreThread(ctx, channel, thread, webhook);
		}
	} finally {
		await closeWebhook(webhook);
	}
}

/**
 * Posts of a forum or media channel: each starts with its first message that
 * has text, posted by the bot (a post cannot exist without one); the others
 * follow through the webhook. Without messages nothing can be posted.
 */
export async function fillForum(
	ctx: RestoreContext,
	stored: StoredTextChannel,
	forum: ForumChannel | MediaChannel
): Promise<void> {
	if (ctx.messageLimit === 0) return;
	const posts = stored.threads.filter((post) =>
		post.messages.some((message) => message.content.trim())
	);
	if (!posts.length) return;
	const webhook = await openWebhook(ctx, forum);
	try {
		for (const post of posts) {
			const starter = [...post.messages]
				.reverse()
				.find((message) => message.content.trim());
			if (!starter) continue;
			try {
				const thread = await forum.threads.create({
					name: post.name || "post",
					autoArchiveDuration: archiveDuration(
						post.autoArchiveDuration
					),
					message: {
						content: starter.content.slice(0, MAX_CONTENT),
						embeds: starter.embeds,
						files: await filesOf(ctx, starter),
						allowedMentions: { parse: [] }
					},
					reason: REASON
				});
				if (webhook) {
					await replayMessages(
						ctx,
						webhook,
						thread,
						post.messages.filter((message) => message !== starter)
					);
				}
			} catch (error) {
				logger.warn(
					`Backup restore: post "${post.name}" skipped: ${error}`
				);
			}
		}
	} finally {
		await closeWebhook(webhook);
	}
}
