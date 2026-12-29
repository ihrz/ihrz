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
	ApplicationCommandType,
	AttachmentBuilder,
	ChatInputCommandInteraction,
	Client,
	ContainerBuilder,
	Message
} from "discord.js";

import { Command } from "../../../../types/command.js";
import { LanguageData } from "../../../../types/languageData.js";
import { authorOf } from "../../../core/functions/method/source.js";
import type {
	ShardGuildSample,
	ShardProbe
} from "../../../core/functions/shard_helper.js";
import {
	formatBytes,
	formatDuration,
	renderShardInfoCard,
	ShardState,
	ShardTotals,
	stateOf,
	summarizeShards
} from "../../../core/modules/shardInfoCard.js";
import {
	ACCENT,
	botSignature,
	buildCard,
	CardField,
	pageLabel,
	sendPaginatedCard
} from "../../../core/modules/uiCard.js";

// /shards: a first page with every shard at once (the shard card image and
// the totals), then one page per shard. Public: no server name or id is shown,
// except to the bot owners, who also get the diagnostics +shardinfo had
// (process, member data, servers with incomplete data).

const OVERVIEW_IMAGE = "shards.png";

const STATE_ACCENT: Record<ShardState, number> = {
	online: ACCENT.success,
	starting: ACCENT.warning,
	offline: ACCENT.danger
};

interface ShardsContext {
	client: Client;
	lang: LanguageData;
	probes: ShardProbe[];
	totals: ShardTotals;
	/** The shard this server is on. */
	here: number;
	botName: string;
	signature: string;
	hasImage: boolean;
	/** Bot owners: diagnostics with server names. */
	owner: boolean;
}

const count = (n: number) => n.toLocaleString("en-US");

function stateEmoji(client: Client, state: ShardState): string {
	const e = client.iHorizon_Emojis;
	return state === "online"
		? e.Online
		: state === "starting"
			? e.Idle
			: e.DND;
}

function ownerBlock(ctx: ShardsContext): string {
	const { lang, totals } = ctx;
	const answered = ctx.probes.flatMap((p) => (p.data ? [p.data] : []));
	const lines = [
		`### ${lang.shardinfo_title}`,
		lang.shardinfo_location
			.replace("${shardId}", String(ctx.here))
			.replace("${handlerShardId}", String(ctx.client.shard?.ids[0] ?? 0))
			.replace("${pid}", String(process.pid)),
		lang.shardinfo_member_data
			.replace("${exactCount}", count(totals.exactMembers))
			.replace("${approximateCount}", count(totals.approximateMembers))
			.replace("${missingCount}", count(totals.missingMembers))
	];
	if (totals.offlineIds.length > 0) {
		lines.push(
			lang.shardinfo_offline_shards.replace(
				"${shards}",
				totals.offlineIds.join(", ")
			)
		);
	}
	const section = (title: string, guilds: ShardGuildSample[]) => {
		if (guilds.length === 0) return;
		lines.push(
			`**${title}**`,
			...guilds.slice(0, 3).map((g) => `- ${g.name} (${g.id})`)
		);
	};
	section(
		lang.shardinfo_section_unavailable,
		answered.flatMap((d) => d.samples.unavailable)
	);
	section(
		lang.shardinfo_section_approximate,
		answered.flatMap((d) => d.samples.approximate)
	);
	section(
		lang.shardinfo_section_missing,
		answered.flatMap((d) => d.samples.missing)
	);
	return lines.join("\n");
}

function overviewPage(ctx: ShardsContext, pages: number): ContainerBuilder {
	const { client, lang, totals } = ctx;
	const e = client.iHorizon_Emojis;
	const overall: ShardState =
		totals.onlineCount === totals.shardCount
			? "online"
			: totals.offlineIds.length > 0
				? "offline"
				: "starting";
	const fields: CardField[] = [
		{
			emoji: stateEmoji(client, overall),
			label: lang.shards_state,
			value: `**${lang.shardinfo_card_pill
				.replace("${onlineCount}", String(totals.onlineCount))
				.replace("${shardCount}", String(totals.shardCount))}**`
		},
		{
			emoji: e.AntiSpam_Server,
			label: lang.shardinfo_card_servers,
			value: `**${count(totals.guilds)}**`
		},
		{
			emoji: e.Backup_Members,
			label: lang.shardinfo_card_members,
			value: `**${count(totals.members)}**`
		},
		{
			emoji: e.AntiSpam_Webhook,
			label: lang.shardinfo_card_ping,
			value:
				totals.averagePing === null
					? "-"
					: `\`${totals.averagePing} ms\``
		},
		{
			emoji: e.Memory,
			label: lang.shardinfo_card_memory,
			value: formatBytes(totals.rss)
		}
	];
	return buildCard({
		accent: STATE_ACCENT[overall],
		emoji: e.AntiSpam_Stats,
		title: lang.shards_title,
		description: lang.shards_description
			.replace("${botName}", ctx.botName)
			.replace("${shardCount}", String(totals.shardCount)),
		images: ctx.hasImage ? [`attachment://${OVERVIEW_IMAGE}`] : [],
		fields,
		blocks: [
			`${e.AntiSpam_Pin} ${lang.shards_here.replace("${shardId}", String(ctx.here))}\n-# ${lang.shards_browse}`,
			ctx.owner && ownerBlock(ctx)
		],
		signature: ctx.signature,
		footer: pageLabel(lang, 0, pages)
	});
}

function shardPage(
	ctx: ShardsContext,
	probe: ShardProbe,
	page: number,
	pages: number
): ContainerBuilder {
	const { client, lang, totals } = ctx;
	const e = client.iHorizon_Emojis;
	const state = stateOf(probe);
	const data = probe.data;
	const status = [`**${lang[`shardinfo_card_state_${state}`]}**`];
	if (probe.id === ctx.here)
		status.push(`${e.AntiSpam_Pin} ${lang.shards_this_server}`);

	const fields: CardField[] = data
		? [
				{
					emoji: e.AntiSpam_Webhook,
					label: lang.shardinfo_card_shard_ping,
					value: data.ping < 0 ? "-" : `\`${data.ping} ms\``
				},
				{
					emoji: e.AntiSpam_Server,
					label: lang.shardinfo_card_servers,
					value: [
						`**${count(data.guilds)}**`,
						totals.guilds > 0 &&
							`(${lang.shards_share.replace(
								"${percent}",
								String(
									Math.round(
										(data.guilds / totals.guilds) * 100
									)
								)
							)})`,
						data.unavailable > 0 &&
							`· ${lang.shardinfo_card_servers_detail.replace(
								"${unavailableCount}",
								count(data.unavailable)
							)}`
					]
						.filter(Boolean)
						.join(" ")
				},
				{
					emoji: e.Backup_Members,
					label: lang.shardinfo_card_members,
					value: count(data.members)
				},
				{
					emoji: e.Backup_Channels,
					label: lang.shardinfo_card_channels,
					value: count(data.channels)
				},
				{
					emoji: e.AntiSpam_Voice,
					label: lang.shardinfo_card_voice,
					value: count(data.voice)
				},
				{
					emoji: e.Memory,
					label: lang.shardinfo_card_memory,
					value: formatBytes(data.rss)
				},
				{
					emoji: e.AntiSpam_Timer,
					label: lang.shardinfo_card_uptime,
					value: formatDuration(data.uptime, lang)
				}
			]
		: [];

	return buildCard({
		accent: STATE_ACCENT[state],
		emoji: stateEmoji(client, state),
		title: lang.shardinfo_card_shard.replace(
			"${shardId}",
			String(probe.id)
		),
		description: status.join(" · "),
		fields,
		blocks: [!data && lang.shards_offline],
		signature: ctx.signature,
		footer: pageLabel(lang, page, pages)
	});
}

export const command: Command = {
	name: "shards",

	description:
		"See every shard of the bot: state, ping, servers and members!",
	description_localizations: {
		fr: "Voir chaque shard du bot : état, ping, serveurs et membres !",
		ja: "ボットの各シャードを表示：状態、Ping、サーバー、メンバー！",
		ru: "Каждый шард бота: состояние, пинг, серверы и участники!",
		"es-ES":
			"Mira cada shard del bot: estado, ping, servidores y miembros.",
		ko: "봇의 모든 샤드 보기: 상태, 핑, 서버, 멤버!",
		uk: "Кожен шард бота: стан, пінг, сервери й учасники!",
		de: "Alle Shards des Bots: Zustand, Ping, Server und Mitglieder!",
		it: "Ogni shard del bot: stato, ping, server e membri!",
		"pt-BR": "Veja cada shard do bot: estado, ping, servidores e membros!",
		pl: "Każdy shard bota: stan, ping, serwery i członkowie!"
	},

	aliases: ["shard"],

	category: "bot",
	thinking: true,
	cooldown: 10_000,
	type: ApplicationCommandType.ChatInput,
	permission: null,
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData
	) => {
		// Guard's Typing
		if (
			!client.user ||
			!interaction.member ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const probes =
			await client.func.shard_helper.collectShardProbes(client);
		const here = interaction.guild.shardId;
		const avatarUrl = client.user.displayAvatarURL({
			extension: "png",
			size: 256
		});
		const avatar =
			(await client.func.image64.image64(avatarUrl).catch(() => null)) ??
			null;
		const [image, signature, owner] = await Promise.all([
			renderShardInfoCard(probes, here, process.pid, lang, avatar).catch(
				() => null
			),
			botSignature(client, interaction.guild.id),
			client.func.ownerHelper.isBotOwner(authorOf(interaction).id)
		]);

		const ctx: ShardsContext = {
			client,
			lang,
			probes,
			totals: summarizeShards(probes),
			here,
			botName: client.user.username,
			signature,
			hasImage: image !== null,
			owner
		};
		const pages = probes.length + 1;

		await sendPaginatedCard({
			client,
			interaction,
			lang,
			pages,
			render: (page) =>
				page === 0
					? overviewPage(ctx, pages)
					: shardPage(ctx, probes[page - 1]!, page, pages),
			pageFiles: (page) =>
				page === 0 && image
					? [new AttachmentBuilder(image, { name: OVERVIEW_IMAGE })]
					: []
		});
	}
};
