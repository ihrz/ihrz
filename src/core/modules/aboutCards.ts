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

// /about in Components V2: one card with four tabs (overview, system, latency,
// updates) and the links every tab keeps (invite, dashboard, docs, support).
// The tabs replaced /botinfo, /status, /ping, /invite and +updates: their
// prefix names still work and open the matching tab (ABOUT_ALIASES).

import os from "node:os";
import path from "node:path";

import {
	ActionRowBuilder,
	ButtonBuilder,
	ButtonStyle,
	Client,
	ContainerBuilder,
	time
} from "discord.js";

import { LanguageData } from "../../../types/languageData.js";
import type { ShardStats } from "../functions/shard_helper.js";
import { ping } from "../ping/index.js";
import { DASHBOARD_URL, DOCS_URL, SUPPORT_URL } from "./guildWelcome.js";
import { ACCENT, buildCard, CardField } from "./uiCard.js";
import { discord } from "../../version.js";

export type AboutTab = "overview" | "system" | "latency" | "updates";

export const ABOUT_TABS: readonly AboutTab[] = [
	"overview",
	"system",
	"latency",
	"updates"
];

/** Prefix names of the commands /about replaced, and the tab each one opens. */
export const ABOUT_ALIASES: Readonly<Record<string, AboutTab>> = {
	botinfo: "overview",
	bi: "overview",
	invite: "overview",
	inviteme: "overview",
	oauth: "overview",
	status: "system",
	server: "system",
	ping: "latency",
	pong: "latency",
	speed: "latency",
	vitesse: "latency",
	latency: "latency",
	updates: "updates",
	update: "updates",
	changes: "updates",
	changelog: "updates",
	version: "updates"
};

export const ABOUT_ID = {
	tab: "about-tab-",
	measure: "about-measure",
	changelog: "about-changelog"
} as const;

/** The bot's creation (13 September 2020), in Unix seconds. */
const CREATED_AT = 1600042320;

/** Brand names, shown as they are in every language. */
const HOSTS = [
	{ label: "Discord", host: discord.baseHost },
	{ label: "Cloudflare", host: "cloudflare.com" },
	{ label: "Google", host: "google.com" }
] as const;
const WEBSITE_HOST = "bot.ihorizon.org";

export interface Latency {
	/** Discord gateway heartbeat, -1 before the first one. */
	gateway: number;
	/** One per HOSTS entry; null when the host did not answer. */
	hosts: (number | null)[];
	website: number | null;
}

/** Every host at once (the old /ping measured them one after the other). */
export async function measureLatency(client: Client): Promise<Latency> {
	const once = (host: string) =>
		ping(host)
			.then((result) =>
				result.alive && Number.isFinite(Number(result.time))
					? Math.round(Number(result.time))
					: null
			)
			.catch(() => null);
	const [website, ...hosts] = await Promise.all([
		once(WEBSITE_HOST),
		...HOSTS.map((h) => once(h.host))
	]);
	return { gateway: client.ws.ping, hosts, website };
}

/** The changelog PDF of the running version, in the guild's language when there is one. */
export async function changelogPdf(
	client: Client,
	guildId: string
): Promise<string | null> {
	const version = client.version.version;
	const guildLang = (await client.db.get(`${guildId}.GUILD.LANG.lang`)) as
		string | null;
	const first = guildLang?.startsWith("fr") ? "fr" : "en";
	for (const code of [first, first === "fr" ? "en" : "fr"]) {
		const file = path.join(
			process.cwd(),
			"changelogs",
			code,
			version,
			`CHANGELOG_${code.toUpperCase()}_${version}.pdf`
		);
		if (await Bun.file(file).exists()) return file;
	}
	return null;
}

export function inviteUrl(client: Client): string {
	return `${client.version.discord.baseUrl}/oauth2/authorize?client_id=${client.user?.id}&permissions=8&scope=bot`;
}

export interface AboutContext {
	client: Client;
	lang: LanguageData;
	guildId: string;
	/** The shard this guild is on. */
	shardId: number;
	shardCount: number;
	botName: string;
	signature: string;
	/** `attachment://…` of the bot's avatar. */
	avatar: string;
	stats: ShardStats;
	/** Null while it is being measured. */
	latency: Latency | null;
	hasChangelog: boolean;
	/** The author gets the release DMs (not on the newsletter blacklist). */
	newsletterOn: boolean;
}

const count = (n: number) => n.toLocaleString("en-US");

let distro: Promise<string | null> | null = null;

/** The Linux distribution (`PRETTY_NAME` of /etc/os-release), read once. */
function distribution(): Promise<string | null> {
	distro ??= Bun.file("/etc/os-release")
		.text()
		.then(
			(text) =>
				text
					.match(/^PRETTY_NAME=(.*)$/m)?.[1]
					?.trim()
					.replace(/^["']|["']$/g, "") || null
		)
		.catch(() => null);
	return distro;
}

/** "NixOS 27.05 (Axolotl) · Linux 7.3.6": the distribution, then the kernel. */
async function systemName(): Promise<string> {
	const kernel = `${getOS()?.name ?? os.type()} ${os.release()}`;
	const name = process.platform === "linux" ? await distribution() : null;
	return name ? `${name} · ${kernel}` : kernel;
}

function ms(value: number | null, lang: LanguageData): string {
	return value === null || value < 0
		? `**${lang.about_latency_down}**`
		: `\`${value} ms\``;
}

function link(label: string, url: string, emoji: string): ButtonBuilder {
	return new ButtonBuilder()
		.setStyle(ButtonStyle.Link)
		.setLabel(label)
		.setURL(url)
		.setEmoji(emoji);
}

/** Header, the tab's fields and blocks, then the tab row and the links. */
function card(
	ctx: AboutContext,
	tab: AboutTab,
	fields: (CardField | undefined)[],
	blocks: string[] = []
): ContainerBuilder {
	const { client, lang } = ctx;
	const e = client.iHorizon_Emojis;
	const icons: Record<AboutTab, string> = {
		overview: e.AntiSpam_Home,
		system: e.AntiSpam_Server,
		latency: e.AntiSpam_Webhook,
		updates: e.News
	};
	return buildCard({
		accent: ACCENT.neutral,
		emoji: e.Logo,
		title: ctx.botName,
		description: lang.about_tagline.replace("${botName}", ctx.botName),
		thumbnail: ctx.avatar,
		fields,
		blocks,
		signature: ctx.signature
	})
		.addActionRowComponents(
			new ActionRowBuilder<ButtonBuilder>().addComponents(
				ABOUT_TABS.map((t) =>
					new ButtonBuilder()
						.setCustomId(`${ABOUT_ID.tab}${t}`)
						.setLabel(lang[`about_tab_${t}`])
						.setEmoji(icons[t])
						.setStyle(
							t === tab
								? ButtonStyle.Primary
								: ButtonStyle.Secondary
						)
						.setDisabled(t === tab)
				)
			)
		)
		.addActionRowComponents(
			new ActionRowBuilder<ButtonBuilder>().addComponents(
				link(lang.about_btn_invite, inviteUrl(client), e.AntiSpam_Plus),
				link(
					lang.welcome_btn_dashboard,
					DASHBOARD_URL,
					e.AntiSpam_Home
				),
				link(lang.guild_create_btn_docs, DOCS_URL, e.AntiSpam_Docs),
				link(lang.guild_create_btn_support, SUPPORT_URL, e.Logo)
			)
		);
}

function overviewCard(ctx: AboutContext): ContainerBuilder {
	const { client, lang } = ctx;
	const e = client.iHorizon_Emojis;
	const fields: CardField[] = [
		{
			emoji: e.AntiSpam_Server,
			label: lang.about_servers,
			value: `**${count(ctx.stats.guilds)}**`
		},
		{
			emoji: e.Backup_Members,
			label: lang.about_members,
			value: `**${count(ctx.stats.users)}**`
		},
		{
			emoji: e.Backup_Channels,
			label: lang.about_channels,
			value: count(ctx.stats.channels)
		},
		{
			emoji: e.AntiSpam_Stats,
			label: lang.about_shards,
			value: lang.about_shards_value
				.replace("${shardCount}", String(ctx.shardCount))
				.replace("${shardId}", String(ctx.shardId))
		},
		{
			emoji: e.AntiSpam_Schedule,
			label: lang.about_created,
			value: `${time(CREATED_AT, "D")} (${time(CREATED_AT, "R")})`
		},
		{
			emoji: e.AntiSpam_Crown,
			label: lang.about_creator,
			value: client.creator?.toString() ?? ""
		},
		{
			emoji: e.AntiSpam_Settings,
			label: lang.about_library,
			value: `discord.js \`${client.version.djs}\` · Bun \`${Bun.version}\``
		}
	];
	return card(ctx, "overview", fields, [
		`${e.AntiSpam_Plus} ${lang.about_invite_text.replace("${botName}", ctx.botName)}`
	]);
}

/** "[name](url) · [place](its link, else Google Maps)" from HOSTER_* in the .env; undefined when unset. */
function hosterLine(client: Client): string | undefined {
	const hoster = client.config.hoster;
	if (!hoster) return undefined;
	const web = (url: string | undefined) =>
		url && /^https?:\/\//.test(url) ? url : null;
	const site = web(hoster.url);
	const name = site ? `[${hoster.name}](${site})` : hoster.name;
	if (!hoster.location) return name;
	const place =
		web(hoster.locationUrl) ??
		`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hoster.location)}`;
	return `${name} · [${hoster.location}](${place})`;
}

async function systemCard(ctx: AboutContext): Promise<ContainerBuilder> {
	const { client, lang } = ctx;
	const e = client.iHorizon_Emojis;
	const memory = await client.func.os_utils.getMemoryInfo();
	const nice = client.func.os_utils.niceBytes;
	const cpu = os.cpus()[0]?.model?.trim();
	const system = getOS();
	const now = Date.now();
	const hoster = hosterLine(client);
	const fields: (CardField | undefined)[] = [
		hoster
			? { emoji: e.Hoster, label: lang.about_hoster, value: hoster }
			: undefined,
		{
			emoji: e.AntiSpam_Settings,
			label: lang.about_cpu,
			value: cpu ? `${cpu} (${os.machine()})` : os.machine()
		},
		{
			emoji: e.Memory,
			label: lang.about_memory,
			value: `${nice(memory.MemTotal - memory.MemAvailable)}/${nice(memory.MemTotal)}`
		},
		{
			emoji: system?.emojis ?? e.AntiSpam_Settings,
			label: lang.about_os,
			value: await systemName()
		},
		{
			emoji: e.AntiSpam_Timer,
			label: lang.about_machine_started,
			value: time(new Date(now - os.uptime() * 1000), "R")
		},
		{
			emoji: e.AntiSpam_Timer,
			label: lang.about_bot_started,
			value: time(new Date(now - process.uptime() * 1000), "R")
		},
		{
			emoji: e.Logo,
			label: lang.about_version,
			value: `[\`${client.version.version}\`](${client.version.git_commit_url})`
		},
		{ emoji: e.Bun, label: lang.about_bun, value: `\`${Bun.version}\`` }
	];
	return card(ctx, "system", fields);
}

function latencyCard(ctx: AboutContext): ContainerBuilder {
	const { client, lang, latency } = ctx;
	const e = client.iHorizon_Emojis;
	const loading = e.Discord_Loading;
	// The average counts the gateway too, once its first heartbeat is known.
	const measured = latency
		? [latency.gateway, latency.website, ...latency.hosts].filter(
				(v): v is number => v !== null && v >= 0
			)
		: [];
	const average = measured.length
		? Math.round(measured.reduce((a, b) => a + b, 0) / measured.length)
		: null;
	const fields: CardField[] = [
		{
			emoji: e.AntiSpam_Webhook,
			label: lang.about_latency_gateway,
			value: latency ? ms(latency.gateway, lang) : loading
		},
		...HOSTS.map((h, i) => ({
			emoji: e.AntiSpam_Link,
			label: h.label,
			value: latency ? ms(latency.hosts[i] ?? null, lang) : loading
		})),
		{
			emoji: e.Logo,
			label: lang.about_latency_website,
			value: latency ? ms(latency.website, lang) : loading
		},
		{
			emoji: e.AntiSpam_Pointer,
			label: lang.about_latency_average,
			value: latency ? ms(average, lang) : loading
		}
	];
	const container = card(ctx, "latency", fields, [
		latency
			? lang.about_latency_text.replace("${botName}", ctx.botName)
			: `${loading} ${lang.about_latency_measuring}`
	]);
	return container.addActionRowComponents(
		new ActionRowBuilder<ButtonBuilder>().addComponents(
			new ButtonBuilder()
				.setCustomId(ABOUT_ID.measure)
				.setLabel(lang.about_latency_again)
				.setEmoji(e.AntiSpam_Webhook)
				.setStyle(ButtonStyle.Secondary)
				.setDisabled(!latency)
		)
	);
}

function updatesCard(ctx: AboutContext): ContainerBuilder {
	const { client, lang } = ctx;
	const e = client.iHorizon_Emojis;
	const v = client.version;
	const fields: CardField[] = [
		{
			emoji: e.AntiSpam_Sparkles,
			label: lang.about_release,
			value: `\`${v.version}\``
		},
		{
			emoji: e.GitLab_Logo,
			label: lang.about_commit,
			value: `[\`${v.short_commit_hex}\`](${v.git_commit_url})`
		},
		{
			emoji: e.AntiSpam_Pages,
			label: lang.about_branch,
			value: `\`${v.env}\``
		}
	];
	const container = card(ctx, "updates", fields, [lang.about_updates_text]);
	container.addActionRowComponents(
		new ActionRowBuilder<ButtonBuilder>().addComponents(
			link("GitLab", v.git_remote, e.GitLab_Logo),
			link(
				lang.about_btn_releases,
				`${v.git_remote}/-/releases/${v.version}`,
				e.AntiSpam_Sparkles
			),
			link(lang.about_btn_commit, v.git_commit_url, e.AntiSpam_Link)
		)
	);
	const actions: ButtonBuilder[] = [];
	if (ctx.hasChangelog) {
		actions.push(
			new ButtonBuilder()
				.setCustomId(ABOUT_ID.changelog)
				.setLabel(lang.about_btn_changelog)
				.setEmoji(e.AntiSpam_Paper)
				.setStyle(ButtonStyle.Secondary)
		);
	}
	// Answered by the newsletter-toggle button, wherever it is posted.
	actions.push(
		new ButtonBuilder()
			.setCustomId(`newsletter-toggle%${ctx.guildId}`)
			.setLabel(
				ctx.newsletterOn
					? lang.newsletter_btn_unsubscribe
					: lang.newsletter_btn_subscribe
			)
			.setEmoji(e.Notification_Bell)
			.setStyle(
				ctx.newsletterOn ? ButtonStyle.Danger : ButtonStyle.Primary
			)
	);
	return container.addActionRowComponents(
		new ActionRowBuilder<ButtonBuilder>().addComponents(actions)
	);
}

export async function aboutCard(
	ctx: AboutContext,
	tab: AboutTab
): Promise<ContainerBuilder> {
	switch (tab) {
		case "system":
			return systemCard(ctx);
		case "latency":
			return latencyCard(ctx);
		case "updates":
			return updatesCard(ctx);
		default:
			return overviewCard(ctx);
	}
}

/**
 * The card once its time is up: the tabs and the card's own buttons off, the
 * links kept (they work forever).
 */
export function disableButtons(container: ContainerBuilder): ContainerBuilder {
	for (const component of container.components) {
		if (!(component instanceof ActionRowBuilder)) continue;
		for (const button of component.components) {
			if (button instanceof ButtonBuilder && "custom_id" in button.data) {
				button.setDisabled(true);
			}
		}
	}
	return container;
}
