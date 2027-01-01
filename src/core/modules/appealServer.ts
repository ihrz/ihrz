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

import { ChannelType, Client, Guild, PermissionsBitField } from "discord.js";

import { DatabaseStructure } from "../../../types/database_structure.js";
import { LanguageData } from "../../../types/languageData.js";

const CONFIG_KEY = (guildId: string): string => `${guildId}.GUILD.APPEAL`;

// A resolved invite is kept in memory so a raid (many bans in a row) does not
// create one per ban. The appeal server rarely changes, so an hour is plenty.
const INVITE_TTL = 60 * 60 * 1000;
const inviteCache = new Map<string, { url: string; at: number }>();

async function readConfig(
	client: Client,
	guildId: string
): Promise<DatabaseStructure.AppealServerSchema | null> {
	const config = (await client.db
		.get(CONFIG_KEY(guildId))
		.catch(() => null)) as DatabaseStructure.AppealServerSchema | null;
	if (!config || !config.enabled || !config.serverId) return null;
	return config;
}

// A permanent invite to the appeal guild. Reuses the in-memory cache, then
// creates a fresh one in the first channel the bot can, then the guild's
// vanity. `null` when iHorizon can't produce any (not in the guild, no rights).
export async function resolveAppealInvite(
	client: Client,
	appealGuildId: string
): Promise<string | null> {
	const cached = inviteCache.get(appealGuildId);
	if (cached && Date.now() - cached.at < INVITE_TTL) return cached.url;

	const guild = client.guilds.cache.get(appealGuildId);
	if (!guild) return null;

	const url = await createAppealInvite(guild);
	if (url) inviteCache.set(appealGuildId, { url, at: Date.now() });
	return url;
}

async function createAppealInvite(guild: Guild): Promise<string | null> {
	const me = guild.members.me;
	const vanity = guild.vanityURLCode
		? `${client.version.discord.inviteHost}/${guild.vanityURLCode}`
		: null;
	if (!me?.permissions.has(PermissionsBitField.Flags.CreateInstantInvite))
		return vanity;

	const channel =
		guild.channels.cache.find(
			(c) =>
				(c.type === ChannelType.GuildText ||
					c.type === ChannelType.GuildAnnouncement) &&
				c
					.permissionsFor(me)
					?.has(PermissionsBitField.Flags.CreateInstantInvite) ===
					true
		) ??
		guild.systemChannel ??
		guild.rulesChannel ??
		null;
	if (!channel || !("createInvite" in channel)) return vanity;

	try {
		const invite = await channel.createInvite({
			maxAge: 0,
			maxUses: 0,
			unique: false,
			reason: "iHorizon appeal server invite"
		});
		return `${client.version.discord.inviteHost}/${invite.code}`;
	} catch {
		return vanity;
	}
}

// The invite shown to a banned member, refreshed in config so a later ban can
// reuse it even if iHorizon leaves the appeal server. `null` when the feature
// is off or no invite could be produced.
async function appealInviteFor(
	client: Client,
	guildId: string
): Promise<string | null> {
	const config = await readConfig(client, guildId);
	if (!config) return null;

	const url = await resolveAppealInvite(client, config.serverId as string);
	if (!url) return config.invite ?? null;

	if (config.invite !== url) {
		await client.db
			.set(CONFIG_KEY(guildId), { ...config, invite: url })
			.catch(() => {});
	}
	return url;
}

// Appended to an existing ban DM (so the member keeps the moderator's reason
// and gets the appeal link in the same message). Empty when the feature is off.
export async function appealDmLine(
	guild: Guild,
	lang: LanguageData
): Promise<string> {
	const url = await appealInviteFor(guild.client, guild.id);
	if (!url) return "";
	return "\n\n" + lang.appeal_server_ban_dm.replace("${invite}", url);
}

// A stand-alone DM for ban paths that do not message the member themselves
// (automod, protection, honeypot…). No-op when the feature is off, so those
// paths send nothing new unless an admin set an appeal server.
export async function notifyAppeal(
	guild: Guild,
	userId: string,
	lang: LanguageData
): Promise<void> {
	const url = await appealInviteFor(guild.client, guild.id);
	if (!url) return;
	const user = await guild.client.users.fetch(userId).catch(() => null);
	if (!user) return;
	await user
		.send({
			content: lang.appeal_server_ban_dm_standalone
				.replace("${guildName}", guild.name)
				.replace("${invite}", url)
		})
		.catch(() => {});
}
