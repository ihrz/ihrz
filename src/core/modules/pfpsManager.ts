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
	ActionRowBuilder,
	BaseGuildTextChannel,
	ButtonBuilder,
	ButtonStyle,
	Client,
	EmbedBuilder,
	Guild
} from "discord.js";
import { DatabaseStructure } from "../../../types/database_structure";
import { getCachedGuildValue } from "./guildConfigCache.js";

async function PfpsManager_Init(client: Client) {
	Refresh(client);

	setInterval(() => {
		Refresh(client);
	}, 45_000);
}

const MEMBER_FETCH_EVERY_MS = 10 * 60_000;
const lastMemberFetch = new Map<string, number>();

// A full member fetch is one request per 1000 members: refetching it every
// 45 s (the old heuristic) was the bot's biggest REST consumer. Members are
// never swept, so one fetch warms the cache for good and events keep it
// fresh; refresh at most once per 10 min per server, and only when the cache
// is incomplete.
async function fillMemberCache(guild: Guild): Promise<void> {
	const now = Date.now();
	if (
		guild.members.cache.size < guild.memberCount &&
		now - (lastMemberFetch.get(guild.id) ?? 0) > MEMBER_FETCH_EVERY_MS
	) {
		lastMemberFetch.set(guild.id, now);
		await guild.members.fetch().catch(() => null);
	}
}

async function Refresh(client: Client) {
	for (const guild of client.guilds.cache.values()) {
		// Only the sub-key is needed: never pull the whole guild document.
		const pfps = await getCachedGuildValue<
			DatabaseStructure.DbInId["PFPS"]
		>(`${guild.id}.PFPS`);
		if (!pfps) continue;
		if (pfps.disable) continue;
		if (!pfps.channel) continue;

		SendMessage(client, {
			guildId: guild.id,
			channelId: pfps.channel
		});
	}
}

const usr: Record<string, string> = {};
async function SendMessage(
	client: Client,
	data: { guildId: string; channelId: string }
) {
	const guild = await client.guilds.fetch(data.guildId).catch(() => null);
	const channel = await guild?.channels
		.fetch(data.channelId)
		.catch(() => null);

	if (!guild || !channel) return;

	await fillMemberCache(guild);

	let member = guild.members.cache.filter((user) => !user.user.bot).random();

	if (!member) return;

	const lang = await client.func.getLanguageData(guild.id);

	// Prevent the same before and after
	if (member.id === usr[data.guildId]) {
		const previousId = member.id;
		const other = guild.members.cache
			.filter((user) => !user.user.bot && user.id !== previousId)
			.random();
		if (!other) return;
		member = other;
	}
	usr[data.guildId] = member.id;

	const actRow: ActionRowBuilder<ButtonBuilder> = new ActionRowBuilder();
	const ebds = [];

	const username = member.user.globalName || member.user.username;

	if (member.avatarURL() !== null) {
		let extension: "png" | "gif" = "png"; // by default is png
		if (member.avatar?.startsWith("a_")) extension = "gif";

		actRow.addComponents(
			new ButtonBuilder()
				.setStyle(ButtonStyle.Link)
				.setURL(
					member
						.displayAvatarURL({ size: 4096, extension })
						.toString()
				)
				.setLabel(lang.pfps_download_guild_button)
		);

		ebds.push(
			new EmbedBuilder()
				.setColor("#a2add0")
				.setTitle(
					lang.pfps_embed_guild_title.replace(
						"${username}",
						username!
					)
				)
				.setImage(member.displayAvatarURL({ extension, size: 4096 }))
		);
	}

	let extension: "png" | "gif" = "png"; // by default is png
	if (member.user.avatar?.startsWith("a_")) extension = "gif";

	actRow.addComponents(
		new ButtonBuilder()
			.setStyle(ButtonStyle.Link)
			.setURL(member.user.displayAvatarURL({ extension, size: 4096 }))
			.setLabel(lang.pfps_download_user_button)
	);

	ebds.push(
		new EmbedBuilder()
			.setColor("#a2add0")
			.setTitle(
				lang.pfps_embed_user_title.replace("${username}", username!)
			)
			.setImage(member.user.displayAvatarURL({ extension, size: 4096 }))
			.setTimestamp()
			.setFooter(
				await client.func.displayBotName.footerBuilder(channel.guild.id)
			)
	);

	await (channel as BaseGuildTextChannel)
		.send({
			embeds: ebds,
			components: [actRow],
			files: [
				await client.func.displayBotName.footerAttachmentBuilder(
					channel.guild
				)
			]
		})
		.catch(() => null);
	return;
}

export { PfpsManager_Init };
