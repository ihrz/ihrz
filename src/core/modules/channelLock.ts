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

import { ACCENT, botSignature, buildCard, sendCard } from "./uiCard.js";
import {
	BaseGuildTextChannel,
	ChannelType,
	ChatInputCommandInteraction,
	Client,
	Guild,
	Message,
	PermissionFlagsBits
} from "discord.js";
import { LanguageData } from "../../../types/languageData.js";
import { formatPermissionName } from "../commandExecutor.js";

type Interaction = ChatInputCommandInteraction<"cached"> | Message;

/**
 * Resolves the role argument of the lock commands: the role option for a
 * slash command, the first argument for a prefix command.
 */
function resolveRole(
	client: Client,
	interaction: Interaction,
	args?: string[]
) {
	return client.func.method.options(interaction, args).role("role", 0);
}

/**
 * The overwrite /lock and /unlock set for `targetId` (a role, @everyone by
 * default). Shared with the dashboard actions.
 */
export function applyChannelLock(
	channel: BaseGuildTextChannel,
	targetId: string,
	mode: "lock" | "unlock"
) {
	return channel.permissionOverwrites.edit(
		targetId,
		mode === "lock"
			? { SendMessages: false, Connect: false }
			: { SendMessages: null, Connect: null }
	);
}

export function sendChannelLockLog(
	guild: Guild,
	lang: LanguageData,
	mode: "lock" | "unlock",
	authorId: string,
	channelId: string
) {
	return guild.client.func.ihorizon_logs(
		{ guild },
		mode === "lock"
			? {
					title: lang.lock_logs_embed_title,
					description: lang.lock_logs_embed_description
						.replaceAll("${authorId}", authorId)
						.replaceAll("${channelId}", channelId)
				}
			: {
					title: lang.unlock_logs_embed_title,
					description: lang.unlock_logs_embed_description
						.replaceAll("${authorId}", authorId)
						.replaceAll("${channelId}", channelId)
				}
	);
}

/**
 * /lock-all and /unlock-all: SendMessages on every text channel, then the log. Returns how many channels it
 * tried and how many Discord refused (they used to be counted as done).
 */
export async function applyAllChannelsLock(
	guild: Guild,
	lang: LanguageData,
	targetId: string,
	mode: "lock" | "unlock",
	authorId: string
): Promise<{ channels: number; failed: number }> {
	const locking = mode === "lock";
	const edits = [...guild.channels.cache.values()]
		.filter((c) => c.type === ChannelType.GuildText)
		.map((c) =>
			// `edit`, not `create`: create replaces the whole overwrite, and a
			// private channel lost its ViewChannel deny (it became visible).
			c.permissionOverwrites.edit(targetId, {
				SendMessages: locking ? false : null
			})
		);
	const results = await Promise.allSettled(edits);
	const failed = results.filter((r) => r.status === "rejected").length;

	await guild.client.func.ihorizon_logs(
		{ guild },
		{
			title: locking
				? lang.lockall_logs_embed_title
				: lang.unlockall_logs_embed_title,
			description: (locking
				? lang.lockall_logs_embed_description
				: lang.unlockall_logs_embed_description
			).replaceAll("${authorId}", authorId)
		}
	);
	return { channels: edits.length, failed };
}

/**
 * Shared body of /lock and /unlock: lock denies SendMessages and Connect, unlock resets both to the default
 * (null). The edit is awaited: on success the log then the confirmation, on failure the missing permission is
 * named (lock used to log "locked" anyway, unlock threw).
 */
/** The confirmation card of a lock / unlock (one channel or the whole server). */
async function lockCard(
	client: Client,
	interaction: Interaction,
	lang: LanguageData,
	o: {
		locking: boolean;
		title: string;
		channelId: string | null;
		targetId: string;
		/** lock-all / unlock-all: channels Discord refused, out of `channels`. */
		failed?: { failed: number; channels: number };
	}
) {
	const e = client.iHorizon_Emojis;
	const guildId = interaction.guild!.id;
	return buildCard({
		accent: o.locking ? ACCENT.danger : ACCENT.success,
		emoji: o.locking ? e.AntiSpam_Lock : e.AntiSpam_Unban,
		title: o.title,
		fields: [
			o.channelId
				? {
						emoji: e.AntiSpam_Channels,
						label: lang.mod_label_channel,
						value: `<#${o.channelId}>`
					}
				: null,
			{
				emoji: e.AntiSpam_Roles,
				label: lang.mod_label_target,
				value:
					o.targetId === guildId ? "@everyone" : `<@&${o.targetId}>`
			},
			{
				emoji: e.AntiSpam_Shield,
				label: lang.mod_label_moderator,
				value: `<@${interaction.member!.user.id}>`
			},
			o.failed && o.failed.failed > 0
				? {
						emoji: e.AntiSpam_Warn,
						label: lang.lockall_failed_label,
						value: `${o.failed.failed} / ${o.failed.channels}`
					}
				: null
		],
		signature: await botSignature(client, guildId)
	});
}

export async function setChannelLock(
	client: Client,
	interaction: Interaction,
	lang: LanguageData,
	args: string[] | undefined,
	mode: "lock" | "unlock"
) {
	// Guard's Typing
	if (
		!client.user ||
		!interaction.member ||
		!interaction.guild ||
		!interaction.channel
	)
		return;

	const role = resolveRole(client, interaction, args);

	const channel = interaction.channel as BaseGuildTextChannel;
	if (!channel?.permissionOverwrites?.edit) {
		await client.func.method.interactionSend(interaction, {
			content: lang.setrankroles_command_error.replace(
				"${emoji_No}",
				client.iHorizon_Emojis.AntiSpam_Cross
			)
		});
		return;
	}

	const targetId = role?.id || interaction.guild.roles.everyone.id;

	const locking = mode === "lock";
	const done = await applyChannelLock(channel, targetId, mode)
		.then(() => true)
		.catch(() => false);
	if (!done) {
		await client.func.method.interactionSend(interaction, {
			content: lang.var_bot_missing_perm.replace(
				"{perm}",
				[
					PermissionFlagsBits.ManageChannels,
					PermissionFlagsBits.ManageRoles
				]
					.map((flag) => formatPermissionName(lang, flag))
					.join(", ")
			)
		});
		return;
	}

	await sendChannelLockLog(
		interaction.guild,
		lang,
		mode,
		interaction.member.user.id,
		interaction.channel.id
	);

	await sendCard(
		client,
		interaction,
		await lockCard(client, interaction, lang, {
			locking,
			title: locking ? lang.lock_card_title : lang.unlock_card_title,
			channelId: channel.id,
			targetId
		})
	);
}

/**
 * Shared body of /lock-all and /unlock-all: sets SendMessages on every text
 * channel of the guild (not awaited), logs, then confirms.
 */
export async function setAllChannelsLock(
	client: Client,
	interaction: Interaction,
	lang: LanguageData,
	args: string[] | undefined,
	mode: "lock" | "unlock"
) {
	// Guard's Typing
	if (
		!client.user ||
		!interaction.member ||
		!interaction.guild ||
		!interaction.channel
	)
		return;

	const role = resolveRole(client, interaction, args);
	const locking = mode === "lock";

	const targetId = role?.id || interaction.guild.roles.everyone.id;
	const result = await applyAllChannelsLock(
		interaction.guild,
		lang,
		targetId,
		mode,
		interaction.member.user.id
	);

	await sendCard(
		client,
		interaction,
		await lockCard(client, interaction, lang, {
			locking,
			title: locking
				? lang.lockall_card_title
				: lang.unlockall_card_title,
			channelId: null,
			targetId,
			failed: result
		})
	);
}
