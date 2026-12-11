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
	type GuildBasedChannel,
	type Message,
	type MessageCreateOptions,
	type MessageEditOptions,
	type MessageReplyOptions,
	PermissionFlagsBits,
	RESTJSONErrorCodes
} from "discord.js";

import { hasErrorName, isDiscordApiError } from "../functions/typeGuards.js";

/**
 * A prefix command that can't be answered in its channel: the author was told
 * in DM what iHorizon is missing there. Expected on servers that restrict the
 * bot, so the executor doesn't report it as a crash.
 */
export class CannotAnswerError extends Error {
	constructor(cause: unknown) {
		super("iHorizon can't answer in this channel", { cause });
		this.name = "CannotAnswerError";
	}
}

export const isCannotAnswerError = (error: unknown): boolean =>
	hasErrorName(error, "CannotAnswerError");

// Discord refused the message because of the channel, not because of what it holds.
const CHANNEL_REFUSALS = new Set<number>([
	RESTJSONErrorCodes.MissingAccess,
	RESTJSONErrorCodes.MissingPermissions,
	RESTJSONErrorCodes.CannotReplyWithoutPermissionToReadMessageHistory
]);

const isChannelRefusal = (error: unknown): boolean =>
	isDiscordApiError(error) &&
	typeof error.code === "number" &&
	CHANNEL_REFUSALS.has(error.code);

// One DM per author and channel every 10 minutes: a member retrying the
// command shouldn't get a DM each time.
const TOLD_FOR_MS = 10 * 60 * 1000;
const told = new Map<string, number>();

function permissionsMissing(channel: GuildBasedChannel, message: Message) {
	const me = message.guild?.members.me;
	const permissions = me ? channel.permissionsFor(me) : null;
	const needed = [
		PermissionFlagsBits.ViewChannel,
		channel.isThread()
			? PermissionFlagsBits.SendMessagesInThreads
			: PermissionFlagsBits.SendMessages,
		PermissionFlagsBits.ReadMessageHistory
	];
	const missing = permissions
		? needed.filter((flag) => !permissions.has(flag))
		: [];
	// Discord said no although the permissions look right (an override we
	// can't see, a locked thread): name all of them.
	return missing.length ? missing : needed;
}

const PERMISSION_KEYS = new Map<bigint, string>([
	[PermissionFlagsBits.ViewChannel, "perm_viewchannel_name"],
	[PermissionFlagsBits.SendMessages, "perm_sendmessages_name"],
	[
		PermissionFlagsBits.SendMessagesInThreads,
		"perm_sendmessagesinthreads_name"
	],
	[PermissionFlagsBits.ReadMessageHistory, "perm_readmessagehistory_name"]
]);

async function tellAuthor(message: Message): Promise<void> {
	const key = `${message.author.id}:${message.channelId}`;
	const now = Date.now();
	if ((told.get(key) ?? 0) > now - TOLD_FOR_MS) return;
	told.set(key, now);
	if (told.size > 5000) {
		for (const [k, at] of told) if (at <= now - TOLD_FOR_MS) told.delete(k);
	}

	const lang = await message.client.func.getLanguageData(message.guildId);
	const channel = message.guild
		? (message.channel as GuildBasedChannel)
		: null;
	const permissions = channel
		? permissionsMissing(channel, message)
				.map((flag) => {
					const name = PERMISSION_KEYS.get(flag) as keyof typeof lang;
					return `**${lang[name]}**`;
				})
				.join(", ")
		: "";
	await message.author
		.send({
			content: lang.command_cannot_answer_dm
				.replace("${channel}", `<#${message.channelId}>`)
				.replace("${guildName}", message.guild?.name ?? "")
				.replace("${permissions}", permissions),
			allowedMentions: { parse: [] }
		})
		.catch(() => {});
}

/**
 * Answers a prefix command. The reply needs Read Message History and the
 * command's message (deleted meanwhile, it isn't referenced); without them the
 * answer is sent to the channel. If iHorizon can't write there at all, the
 * author is told in DM and `CannotAnswerError` is thrown. Any other refusal
 * (what we sent is wrong) is thrown as it is.
 */
export async function answerPrefixCommand(
	message: Message,
	options: MessageReplyOptions
): Promise<Message> {
	try {
		return await message.reply({ ...options, failIfNotExists: false });
	} catch (error) {
		// Only a message of the bot can be edited.
		if (message.author.id === message.client.user.id) {
			return await message.edit(options as MessageEditOptions);
		}
		if (!isChannelRefusal(error)) throw error;
	}

	const { failIfNotExists: _unused, ...rest } = options;
	try {
		if (!message.channel.isSendable()) throw new CannotAnswerError(null);
		return await message.channel.send(rest as MessageCreateOptions);
	} catch (error) {
		if (!isChannelRefusal(error) && !isCannotAnswerError(error))
			throw error;
		await tellAuthor(message);
		throw new CannotAnswerError(error);
	}
}
