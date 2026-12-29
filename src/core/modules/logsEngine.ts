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
 * Server logs engine (moderation, roles and channel logs).
 *
 * Driven by the `guildAuditLogEntryCreate` gateway event, like the protection
 * engine: Discord pushes every audit log entry (executor, target, reason,
 * changes) in real time. These logs used to answer a gateway event (a member
 * leaving, a member update, a channel update) with a REST audit log fetch to
 * learn who did it: one request for every member who left, two for every
 * channel moved. Each entry is now turned into its log directly:
 *   1. entries that log nothing (other actions, the bot's own, no executor)
 *      are dropped before anything is read;
 *   2. the log channel is checked in the config cache first, so a server
 *      without that log costs no database round trip;
 *   3. the only REST call left is fetching a user Discord sent without a
 *      name (never seen by this shard), to show their name and avatar;
 *   4. the entries one change of a channel produces (its name, each
 *      permission overwrite) are gathered into one card.
 */

import {
	AuditLogEvent,
	Guild,
	GuildAuditLogsEntry,
	OverwriteType,
	PermissionsBitField,
	User,
	type PermissionsString
} from "discord.js";

import { LanguageData } from "../../../types/languageData.js";
import { logChannelPath, type LogType } from "../functions/logChannel.js";
import { changesOf, overwriteTarget, roleIdsOf } from "./auditEntry.js";
import { getCachedGuildValue } from "./guildConfigCache.js";
import { sendLogCard } from "./logCard.js";

const LOG_TYPE: Partial<Record<AuditLogEvent, LogType>> = {
	[AuditLogEvent.MemberKick]: "moderation",
	[AuditLogEvent.MemberBanAdd]: "moderation",
	[AuditLogEvent.MemberBanRemove]: "moderation",
	[AuditLogEvent.MemberRoleUpdate]: "roles",
	[AuditLogEvent.ChannelUpdate]: "channel",
	[AuditLogEvent.ChannelOverwriteCreate]: "channel",
	[AuditLogEvent.ChannelOverwriteUpdate]: "channel"
};

// One change of a channel (rename + several overwrites) arrives as several
// entries within a second: they are sent together once quiet, or after the
// max wait when they keep coming.
const CHANNEL_QUIET_MS = 1_500;
const CHANNEL_MAX_WAIT_MS = 5_000;
const CHANNEL_MAX_ENTRIES = 100;
const CHANNEL_CHANGES_MAX = 3_500;

/** Whether the server set a channel for `type` (cached read, no fetch). */
async function hasLogChannel(guild: Guild, type: LogType): Promise<boolean> {
	return !!(await getCachedGuildValue<string>(
		logChannelPath(guild.id, type)
	));
}

/** The log channel of `type`, or null when the server has none set. */
async function logChannelFor(guild: Guild, type: LogType) {
	// Most entries come from servers without this log: answered from the cache.
	if (!(await hasLogChannel(guild, type))) return null;
	return client.func.logChannel.getLogChannel(guild, type);
}

/** `user` with its name and avatar, fetched only when Discord sent its id alone. */
async function fullUser(
	user: unknown,
	id: string | null
): Promise<User | null> {
	const known = user instanceof User ? user : null;
	if (known && !known.partial) return known;
	const userId = known?.id ?? id;
	if (!userId) return null;
	return client.users.fetch(userId).catch(() => known);
}

function reasonBlock(lang: LanguageData, reason: string | null): string {
	return `**${lang.event_srvLogs_banAdd_fields_name}**\n${lang.event_srvLogs_banAdd_fields_value.replace(
		"{reason}",
		reason || lang.blacklist_var_no_reason
	)}`;
}

/* ------------------------------------------------------------------ */
/* Moderation: kick, ban, unban                                       */
/* ------------------------------------------------------------------ */

async function moderationLog(
	entry: GuildAuditLogsEntry,
	guild: Guild,
	executorId: string
): Promise<void> {
	const channel = await logChannelFor(guild, "moderation");
	if (!channel) return;
	const lang = await client.func.getLanguageData(guild.id);
	const targetId = entry.targetId ?? "";
	const target = await fullUser(entry.target, entry.targetId);
	const thumbnail = target?.displayAvatarURL() ?? null;
	const reason = reasonBlock(lang, entry.reason);

	if (entry.action === AuditLogEvent.MemberKick) {
		await sendLogCard(channel, {
			kind: "danger",
			emoji: client.iHorizon_Emojis.AntiSpam_Warn,
			title: lang.logs_kick_title,
			thumbnail,
			description: lang.event_srvLogs_guildMemberRemove_description
				.replace("${executorId}", executorId)
				.replace("${targetId}", targetId),
			blocks: [reason]
		});
	} else if (entry.action === AuditLogEvent.MemberBanAdd) {
		await sendLogCard(channel, {
			kind: "danger",
			emoji: client.iHorizon_Emojis.AntiSpam_Ban,
			title: lang.logs_ban_add_title,
			thumbnail,
			description: lang.event_srvLogs_banAdd_description
				.replace("${executorId}", executorId)
				.replace("${targetId}", targetId),
			blocks: [reason]
		});
	} else {
		await sendLogCard(channel, {
			kind: "success",
			emoji: client.iHorizon_Emojis.AntiSpam_Unban,
			title: lang.logs_ban_remove_title,
			thumbnail,
			description: lang.event_srvLogs_banRemove_description
				.replace("${executorId}", executorId)
				.replace("${targetUsername}", target?.username ?? targetId),
			blocks: [reason]
		});
	}
}

/* ------------------------------------------------------------------ */
/* Roles                                                              */
/* ------------------------------------------------------------------ */

async function rolesLog(
	entry: GuildAuditLogsEntry,
	guild: Guild,
	executorId: string
): Promise<void> {
	const changes = changesOf(entry);
	const added = roleIdsOf(changes, "$add");
	const removed = roleIdsOf(changes, "$remove");
	if (!added.length && !removed.length) return;

	const channel = await logChannelFor(guild, "roles");
	if (!channel) return;
	const lang = await client.func.getLanguageData(guild.id);
	const target = await fullUser(entry.target, entry.targetId);
	const username = target?.username ?? entry.targetId ?? "";
	const mentions = (ids: string[]) => ids.map((id) => `<@&${id}>`).toString();

	const lines: string[] = [];
	if (removed.length) {
		lines.push(
			lang.event_srvLogs_guildMemberUpdate_description
				.replace("${executorId}", executorId)
				.replace("${removedRoles}", mentions(removed))
				.replace("${oldMemberUserUsername}", username)
		);
	}
	if (added.length) {
		lines.push(
			lang.event_srvLogs_guildMemberUpdate_2_description
				.replace("${executorId}", executorId)
				.replace("${addedRoles}", mentions(added))
				.replace("${oldMemberUserUsername}", username)
		);
	}

	await sendLogCard(channel, {
		kind:
			removed.length && added.length
				? "edit"
				: removed.length
					? "danger"
					: "success",
		emoji: client.iHorizon_Emojis.AntiSpam_Roles,
		title: lang.logs_roles_update_title,
		thumbnail:
			target?.displayAvatarURL({
				extension: "png",
				forceStatic: false,
				size: 512
			}) ?? null,
		description: lines.join("\n")
	});
}

/* ------------------------------------------------------------------ */
/* Channels                                                           */
/* ------------------------------------------------------------------ */

interface ChannelBatch {
	guild: Guild;
	channelId: string;
	executorId: string;
	executor: unknown;
	entries: GuildAuditLogsEntry[];
	startedAt: number;
	timer?: ReturnType<typeof setTimeout>;
}

// guild:channel:executor -> entries waiting to be sent as one card.
const channelBatches = new Map<string, ChannelBatch>();

function permissionsOf(value: unknown): Set<PermissionsString> {
	try {
		return new Set(
			new PermissionsBitField(BigInt(String(value ?? 0))).toArray()
		);
	} catch {
		return new Set();
	}
}

function changeOf(entry: GuildAuditLogsEntry, key: string) {
	return changesOf(entry).find((change) => change.key === key);
}

/** What one channel entry changed, as lines of the card ("" = nothing to show). */
function channelLines(entry: GuildAuditLogsEntry, lang: LanguageData): string {
	if (entry.action === AuditLogEvent.ChannelUpdate) {
		const name = changeOf(entry, "name");
		return name?.new
			? lang.event_srvLogs_channelUpdate_field_name.replace(
					"${newChannelName}",
					String(name.new)
				)
			: "";
	}

	const overwrite = overwriteTarget(entry);
	if (!overwrite) return "";
	const target =
		overwrite.type === OverwriteType.Role
			? `<@&${overwrite.id}>`
			: `<@${overwrite.id}>`;
	const line = (template: string, perm: string) =>
		template.replace("${perm}", perm).replace("${target}", target);

	const allow = changeOf(entry, "allow");
	const deny = changeOf(entry, "deny");

	if (entry.action === AuditLogEvent.ChannelOverwriteCreate) {
		let out = lang.event_srvLogs_channelUpdate_perm_added.replace(
			"${target}",
			target
		);
		for (const perm of permissionsOf(allow?.new)) {
			out += line(lang.event_srvLogs_channelUpdate_enabled_for, perm);
		}
		for (const perm of permissionsOf(deny?.new)) {
			out += line(lang.event_srvLogs_channelUpdate_unallowed_for, perm);
		}
		return out;
	}

	// ChannelOverwriteUpdate: only the side that changed is in the entry.
	let out = "";
	if (allow) {
		const before = permissionsOf(allow.old);
		const after = permissionsOf(allow.new);
		for (const perm of before) {
			if (!after.has(perm))
				out += line(
					lang.event_srvLogs_channelUpdate_disabled_for,
					perm
				);
		}
		for (const perm of after) {
			if (!before.has(perm))
				out += line(lang.event_srvLogs_channelUpdate_enabled_for, perm);
		}
	}
	if (deny) {
		const before = permissionsOf(deny.old);
		const after = permissionsOf(deny.new);
		for (const perm of before) {
			if (!after.has(perm))
				out += line(lang.event_srvLogs_channelUpdate_allowed_for, perm);
		}
		for (const perm of after) {
			if (!before.has(perm))
				out += line(
					lang.event_srvLogs_channelUpdate_unallowed_for,
					perm
				);
		}
	}
	return out;
}

async function sendChannelBatch(batch: ChannelBatch): Promise<void> {
	const lang = await client.func.getLanguageData(batch.guild.id);
	let changes = batch.entries.map((e) => channelLines(e, lang)).join("");
	if (!changes) return;
	if (changes.length > CHANNEL_CHANGES_MAX) {
		changes = changes.substring(0, CHANNEL_CHANGES_MAX - 3) + "...";
	}

	const channel = await logChannelFor(batch.guild, "channel");
	if (!channel) return;
	const executor = await fullUser(batch.executor, batch.executorId);

	await sendLogCard(channel, {
		kind: "edit",
		emoji: client.iHorizon_Emojis.AntiSpam_Settings,
		title: lang.logs_channel_update_title,
		thumbnail: executor?.displayAvatarURL() ?? null,
		description: lang.event_srvLogs_channelUpdate_embed_desc.replace(
			"${newChannel}",
			`<#${batch.channelId}>`
		),
		fields: [
			{
				emoji: client.iHorizon_Emojis.AntiSpam_Member,
				label: lang.var_author,
				value: `<@${batch.executorId}>`
			}
		],
		blocks: [`**${lang.event_srvLogs_messageUpdate_footer_2}**\n${changes}`]
	});
}

function flushChannelBatch(key: string): Promise<void> {
	const batch = channelBatches.get(key);
	if (!batch) return Promise.resolve();
	channelBatches.delete(key);
	clearTimeout(batch.timer);
	return sendChannelBatch(batch).catch((error: unknown) => {
		logger.debug(
			`[Logs] ${batch.guild.id}: channel log failed: ${String(error)}`
		);
	});
}

async function channelLog(
	entry: GuildAuditLogsEntry,
	guild: Guild,
	executorId: string
): Promise<void> {
	const channelId = entry.targetId;
	if (!channelId) return;
	if (!(await hasLogChannel(guild, "channel"))) return;

	const key = `${guild.id}:${channelId}:${executorId}`;
	const now = Date.now();
	let batch = channelBatches.get(key);
	if (batch) {
		clearTimeout(batch.timer);
		if (batch.entries.length < CHANNEL_MAX_ENTRIES)
			batch.entries.push(entry);
	} else {
		batch = {
			guild,
			channelId,
			executorId,
			executor: entry.executor,
			entries: [entry],
			startedAt: now
		};
		channelBatches.set(key, batch);
	}
	const wait = Math.max(
		0,
		Math.min(CHANNEL_QUIET_MS, batch.startedAt + CHANNEL_MAX_WAIT_MS - now)
	);
	batch.timer = setTimeout(() => void flushChannelBatch(key), wait);
	batch.timer.unref?.();
}

/* ------------------------------------------------------------------ */
/* Entry point                                                        */
/* ------------------------------------------------------------------ */

export async function handleLogsEntry(
	entry: GuildAuditLogsEntry,
	guild: Guild
): Promise<void> {
	const type = LOG_TYPE[entry.action];
	if (!type) return;
	const executorId = entry.executorId;
	// The bot's own actions are logged where it takes them.
	if (!executorId || executorId === client.user?.id) return;

	try {
		if (type === "moderation")
			await moderationLog(entry, guild, executorId);
		else if (type === "roles") await rolesLog(entry, guild, executorId);
		else await channelLog(entry, guild, executorId);
	} catch (error) {
		logger.debug(
			`[Logs] ${guild.id}: entry ${entry.id} (action ${entry.action}) failed: ${String(error)}`
		);
	}
}

/** Sends every channel card still waiting (tests, shutdown). */
export async function flushChannelLogs(): Promise<void> {
	await Promise.all([...channelBatches.keys()].map(flushChannelBatch));
}
