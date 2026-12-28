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
	APIEmbed,
	ActionRowBuilder,
	AttachmentBuilder,
	BaseGuildTextChannel,
	ButtonBuilder,
	ButtonStyle,
	Client,
	ContainerBuilder,
	Guild,
	Message,
	MessageFlags,
	SectionBuilder,
	SeparatorBuilder,
	SeparatorSpacingSize,
	SnowflakeUtil,
	TextDisplayBuilder,
	ThumbnailBuilder,
	escapeMarkdown
} from "discord.js";

import { LanguageData } from "../../../types/languageData.js";
import { DatabaseStructure } from "../../../types/database_structure.js";
import { metasTable } from "../../Events/client/ready.js";
import { readSavedEmbed } from "../functions/embedHelper.js";
import { botSignature } from "./uiCard.js";

const CONFESSION_AUTHOR_RETENTION_MS = 90 * 24 * 60 * 60 * 1000;
const CONFESSION_MAX_STORED = 2000;

/** The confession cards' accent; grey while confessions are turned off. */
export const CONFESSION_ACCENT = 0xff05aa;
const CONFESSION_ACCENT_OFF = 0x4f545c;
export const CONFESSION_DEFAULT_COOLDOWN = "5min";
/** Room left for a confession's text once escaped (a card holds 4000 characters in all). */
const CONFESSION_TEXT_MAX = 3500;

export type ConfessionButtonStyle = NonNullable<
	NonNullable<DatabaseStructure.ConfessionSchema["button"]>["style"]
>;

export const CONFESSION_BUTTON_STYLES: readonly ConfessionButtonStyle[] = [
	"primary",
	"secondary",
	"success",
	"danger"
];
export const CONFESSION_LABEL_MAX = 80;
export const CONFESSION_EMOJI_MAX = 64;

const BUTTON_STYLE: Record<ConfessionButtonStyle, ButtonStyle> = {
	primary: ButtonStyle.Primary,
	secondary: ButtonStyle.Secondary,
	success: ButtonStyle.Success,
	danger: ButtonStyle.Danger
};

const CUSTOM_EMOJI = /^<(a?):([A-Za-z0-9_]{2,32}):(\d{17,20})>$/;
// Pictographs, flags (regional indicators), keycaps, joined by ZWJ and
// variation selectors / skin tones: one or a few emojis, nothing else.
const UNICODE_EMOJI =
	/^(?:\p{Extended_Pictographic}|\p{Emoji_Component}|\u200D|\uFE0F|\u20E3)+$/u;
const PICTOGRAPHIC = /\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20E3/u;

export interface CustomEmoji {
	animated: boolean;
	name: string;
	id: string;
}

/** `<:name:id>` / `<a:name:id>`, or null. */
export function parseCustomEmoji(value: unknown): CustomEmoji | null {
	if (typeof value !== "string") return null;
	const match = CUSTOM_EMOJI.exec(value);
	return match
		? { animated: match[1] === "a", name: match[2], id: match[3] }
		: null;
}

/** A unicode emoji (≤ 64 characters) or a custom emoji written as `<:name:id>`. */
export function isValidButtonEmoji(value: unknown): value is string {
	if (
		typeof value !== "string" ||
		!value ||
		value.length > CONFESSION_EMOJI_MAX
	)
		return false;
	if (parseCustomEmoji(value)) return true;
	return UNICODE_EMOJI.test(value) && PICTOGRAPHIC.test(value);
}

/** The bot can put a custom emoji on a button: one of the guild's or one of its own. */
export function botCanUseEmoji(
	client: Client,
	guild: Guild | null | undefined,
	id: string
): boolean {
	return (
		!!guild?.emojis.cache.has(id) ||
		!!client.application?.emojis.cache.has(id)
	);
}

export interface ConfessionButtonLook {
	label: string;
	/** Unicode text or a parsed custom emoji, null = no emoji. */
	emoji: string | CustomEmoji | null;
	style: ConfessionButtonStyle;
}

/**
 * The button as it is sent: a missing or bad label is the default one, a bad
 * style is "secondary", a bad emoji (or a custom one the bot cannot use) is
 * dropped so posting the panel never fails. No emoji chosen: `defaultEmoji`
 * (the bot's own, so it is not checked).
 */
export function normalizeConfessionButton(
	button: DatabaseStructure.ConfessionSchema["button"] | null | undefined,
	defaultLabel: string,
	canUseEmoji: (id: string) => boolean = () => false,
	defaultEmoji?: string | null
): ConfessionButtonLook {
	const rawLabel =
		typeof button?.label === "string" ? button.label.trim() : "";
	const label =
		rawLabel.length >= 1 && rawLabel.length <= CONFESSION_LABEL_MAX
			? rawLabel
			: defaultLabel;
	const style = CONFESSION_BUTTON_STYLES.includes(
		button?.style as ConfessionButtonStyle
	)
		? (button!.style as ConfessionButtonStyle)
		: "secondary";

	let emoji: ConfessionButtonLook["emoji"] = null;
	const rawEmoji =
		typeof button?.emoji === "string" ? button.emoji.trim() : "";
	if (isValidButtonEmoji(rawEmoji)) {
		const custom = parseCustomEmoji(rawEmoji);
		if (!custom) emoji = rawEmoji;
		else if (canUseEmoji(custom.id)) emoji = custom;
	} else if (!rawEmoji) {
		emoji = parseCustomEmoji(defaultEmoji);
	}

	return { label, emoji, style };
}

/** The look as Discord text, for previews: `<:name:id>` or the unicode emoji. */
export function emojiText(emoji: ConfessionButtonLook["emoji"]): string {
	if (!emoji) return "";
	if (typeof emoji === "string") return emoji;
	return `<${emoji.animated ? "a" : ""}:${emoji.name}:${emoji.id}>`;
}

export function confessionButton(look: ConfessionButtonLook): ButtonBuilder {
	const button = new ButtonBuilder()
		.setStyle(BUTTON_STYLE[look.style])
		.setLabel(look.label)
		.setCustomId("new-confession-button");
	if (look.emoji) button.setEmoji(look.emoji);
	return button;
}

export interface ConfessionPanelPayload {
	/** iHorizon's Components V2 card; false: a server's saved embed with the button. */
	v2: boolean;
	message: {
		components: (ContainerBuilder | ActionRowBuilder<ButtonBuilder>)[];
		embeds?: APIEmbed[];
		flags?: MessageFlags.IsComponentsV2[];
	};
}

type MetaReader = (key: string) => Promise<unknown>;

function text(content: string): TextDisplayBuilder {
	return new TextDisplayBuilder().setContent(content);
}

/**
 * The confession panel: iHorizon's card (what confessions are, how anonymous
 * they are, replies, cooldown), or the embed saved under `config.embedId`
 * when it still exists. Either way, the "new confession" button with the
 * stored label / emoji / style, greyed out while confessions are turned off.
 */
export async function confessionPanelPayload(
	client: Client,
	guild: Guild,
	config: DatabaseStructure.ConfessionSchema | null | undefined,
	lang: LanguageData,
	readMeta: MetaReader = (key) => metasTable.get(key)
): Promise<ConfessionPanelPayload> {
	const emojis = client.iHorizon_Emojis;
	const open = !config?.disable;
	const look = normalizeConfessionButton(
		config?.button,
		lang.confession_panel_button_default_label,
		(id) => botCanUseEmoji(client, guild, id),
		emojis.Confession_Letter
	);
	const row = new ActionRowBuilder<ButtonBuilder>().addComponents(
		confessionButton(look).setDisabled(!open)
	);

	const saved = config?.embedId
		? await readSavedEmbed(config.embedId, readMeta).catch(() => null)
		: null;
	if (saved) {
		return {
			v2: false,
			message: { embeds: [saved.embedSource], components: [row] }
		};
	}

	const cooldown = client.timeCalculator.to_beautiful_string(
		config?.cooldown ||
			client.timeCalculator.to_ms(CONFESSION_DEFAULT_COOLDOWN),
		lang
	);
	const points = [
		`${emojis.Confession_Anonymous} ${lang.confession_card_anonymous}`,
		`${emojis.Confession_Lock} ${lang.confession_card_logs}`,
		config?.thread === "yes"
			? `${emojis.Confession_Thread} ${lang.confession_card_thread}`
			: null,
		`${emojis.Confession_Timer} ${lang.confession_card_cooldown.replace("${time}", cooldown)}`
	].filter((line): line is string => !!line);

	const container = new ContainerBuilder()
		.setAccentColor(open ? CONFESSION_ACCENT : CONFESSION_ACCENT_OFF)
		.addTextDisplayComponents(
			text(
				`## ${emojis.Confession_Letter} ${lang.confession_card_title}\n${lang.confession_card_text}`
			)
		)
		.addSeparatorComponents(
			new SeparatorBuilder().setSpacing(SeparatorSpacingSize.Large)
		)
		.addTextDisplayComponents(text(points.join("\n")));
	if (!open) {
		container.addTextDisplayComponents(
			text(`${emojis.AntiSpam_Cross} **${lang.confession_card_paused}**`)
		);
	}
	container
		.addSeparatorComponents(
			new SeparatorBuilder().setSpacing(SeparatorSpacingSize.Small)
		)
		.addActionRowComponents(row)
		.addTextDisplayComponents(
			text(`-# ${await botSignature(client, guild.id)}`)
		);

	return {
		v2: true,
		message: {
			components: [container],
			flags: [MessageFlags.IsComponentsV2]
		}
	};
}

// Posts the confession panel (stored appearance), shared by /confession
// panel and the dashboard. The caller stores `GUILD.CONFESSION.panel` from
// the returned message.
export async function sendConfessionPanel(
	client: Client,
	channel: BaseGuildTextChannel,
	lang: LanguageData,
	config: DatabaseStructure.ConfessionSchema | null | undefined
): Promise<Message> {
	const payload = await confessionPanelPayload(
		client,
		channel.guild,
		config,
		lang
	);
	return channel.send({
		...payload.message,
		allowedMentions: { parse: [] },
		enforceNonce: true,
		nonce: SnowflakeUtil.generate().toString()
	});
}

async function fetchPanelMessage(
	client: Client,
	guild: Guild,
	panel: DatabaseStructure.ConfessionSchema["panel"] | null | undefined
): Promise<Message | null> {
	if (!panel?.channelId || !panel.messageId) return null;
	const channel = guild.channels.cache.get(panel.channelId);
	if (!channel || !channel.isTextBased()) return null;
	const message = await channel.messages
		.fetch(panel.messageId)
		.catch(() => null);
	if (!message || !client.user || message.author.id !== client.user.id)
		return null;
	return message;
}

/**
 * Shows the stored appearance on the posted panel (`GUILD.CONFESSION.panel`):
 * edited in place, or posted again in the same channel when it changes
 * between a card and an embed (Discord turns neither into the other). False
 * when there is no panel, it was deleted, it is not the bot's message or the
 * change failed; never throws.
 */
export async function refreshConfessionPanel(
	client: Client,
	guild: Guild,
	readMeta?: MetaReader
): Promise<boolean> {
	try {
		const path = `${guild.id}.GUILD.CONFESSION`;
		const config = (await client.db.get(
			path
		)) as DatabaseStructure.ConfessionSchema | null;
		const message = await fetchPanelMessage(client, guild, config?.panel);
		if (!message) return false;

		const lang = await client.func.getLanguageData(guild.id);
		const payload = await confessionPanelPayload(
			client,
			guild,
			config,
			lang,
			readMeta
		);

		const isCard = message.flags?.has(MessageFlags.IsComponentsV2) ?? false;
		if (isCard === payload.v2) {
			return await message
				.edit({
					...payload.message,
					attachments: [],
					allowedMentions: { parse: [] }
				})
				.then(() => true)
				.catch(() => false);
		}

		if (!message.channel.isSendable()) return false;
		const posted = await message.channel
			.send({
				...payload.message,
				allowedMentions: { parse: [] },
				enforceNonce: true,
				nonce: SnowflakeUtil.generate().toString()
			})
			.catch(() => null);
		if (!posted) return false;
		await client.db.set(`${path}.panel`, {
			channelId: posted.channelId,
			messageId: posted.id
		});
		await message.delete().catch(() => undefined);
		return true;
	} catch {
		return false;
	}
}

/**
 * A confession's text as it was typed: no markdown, links already masked by
 * the caller, mentions shown as written (never a ping, never a name), in a
 * quote that runs to the end of its text display.
 */
export function confessionQuote(raw: string): string {
	let safe = escapeMarkdown(raw, {
		heading: true,
		bulletedList: true,
		numberedList: true,
		maskedLink: true
	})
		.replace(/^-#/gm, "\\-#")
		.replace(/<(@[!&]?|#|\/)/g, "\\<$1");
	if (safe.length > CONFESSION_TEXT_MAX)
		safe = `${safe.slice(0, CONFESSION_TEXT_MAX - 1)}…`;
	return `>>> ${safe}`;
}

export interface ConfessionCardOptions {
	code: string;
	text: string;
	/** Null: anonymous. `avatar`: a snapshot, sent as an attachment. */
	author: { id: string; avatar?: Buffer | null } | null;
	/** Adds the "respond anonymously" button (discussion threads on). */
	thread: boolean;
	at: number;
}

/** A posted confession: Components V2 card, mentions never ping. */
export function confessionCard(
	client: Client,
	lang: LanguageData,
	o: ConfessionCardOptions
) {
	const emojis = client.iHorizon_Emojis;
	const head = text(
		`### ${emojis.Confession_Letter} ${lang.help_confession_fields} #${o.code}\n${confessionQuote(o.text)}`
	);
	const container = new ContainerBuilder().setAccentColor(CONFESSION_ACCENT);
	const files: AttachmentBuilder[] = [];
	if (o.author?.avatar) {
		files.push(
			new AttachmentBuilder(o.author.avatar, {
				name: "confession_author.png"
			})
		);
		container.addSectionComponents(
			new SectionBuilder()
				.addTextDisplayComponents(head)
				.setThumbnailAccessory(
					new ThumbnailBuilder().setURL(
						"attachment://confession_author.png"
					)
				)
		);
	} else {
		container.addTextDisplayComponents(head);
	}

	const by = o.author
		? `${emojis.Confession_Signed} ${lang.confession_card_signed.replace("${author}", `<@${o.author.id}>`)}`
		: `${emojis.Confession_Anonymous} ${lang.confession_card_unsigned}`;
	container
		.addSeparatorComponents(
			new SeparatorBuilder()
				.setDivider(false)
				.setSpacing(SeparatorSpacingSize.Small)
		)
		.addTextDisplayComponents(
			text(`-# ${by} · <t:${Math.floor(o.at / 1000)}:R>`)
		);

	if (o.thread) {
		const reply = new ButtonBuilder()
			.setStyle(ButtonStyle.Secondary)
			.setLabel(lang.confession_channel_button_name)
			.setCustomId(`confessionres%${o.code}`);
		if (emojis.Confession_Reply) reply.setEmoji(emojis.Confession_Reply);
		container.addActionRowComponents(
			new ActionRowBuilder<ButtonBuilder>().addComponents(reply)
		);
	}

	return {
		components: [container],
		files,
		flags: [MessageFlags.IsComponentsV2] as const,
		allowedMentions: { parse: [] }
	};
}

/** An anonymous answer in a confession's thread. */
export function confessionReplyCard(
	client: Client,
	lang: LanguageData,
	raw: string,
	at: number
) {
	const emojis = client.iHorizon_Emojis;
	return {
		components: [
			new ContainerBuilder()
				.setAccentColor(CONFESSION_ACCENT)
				.addTextDisplayComponents(
					text(
						`-# ${emojis.Confession_Reply} ${lang.confession_reply_card} · <t:${Math.floor(at / 1000)}:R>\n${confessionQuote(raw)}`
					)
				)
		],
		flags: [MessageFlags.IsComponentsV2] as const,
		allowedMentions: { parse: [] }
	};
}

/** Deletes a previous panel message if it is still there and the bot's. */
export async function deleteConfessionPanelMessage(
	client: Client,
	guild: Guild,
	panel: DatabaseStructure.ConfessionSchema["panel"] | null | undefined
): Promise<void> {
	const message = await fetchPanelMessage(client, guild, panel).catch(
		() => null
	);
	await message?.delete().catch(() => undefined);
}

export function isConfessionBanned(
	config: DatabaseStructure.ConfessionSchema | null | undefined,
	userId: string
): boolean {
	return config?.banned?.some((ban) => ban.userId === userId) ?? false;
}

export type ConfessionEntry = NonNullable<
	DatabaseStructure.ConfessionSchema["ALL_CONFESSIONS"]
>[number];

/** Only the stored fields: an older entry also kept the confession's text. */
function storedEntry(entry: ConfessionEntry): ConfessionEntry {
	const kept: ConfessionEntry = {
		code: entry.code,
		messageId: entry.messageId
	};
	if (typeof entry.userId === "string") kept.userId = entry.userId;
	if (typeof entry.timestamp === "number") kept.timestamp = entry.timestamp;
	if (typeof entry.private === "boolean") kept.private = entry.private;
	if (entry.threadChannel !== undefined)
		kept.threadChannel = entry.threadChannel;
	return kept;
}

/**
 * The stored confessions (`GUILD.CONFESSION.ALL_CONFESSIONS`) as a list. A
 * value that is not an array (an object of entries, left by an older version
 * or a hand edit) is read as its entries in time order; entries without a
 * code or a message id are skipped.
 */
export function confessionList(value: unknown): ConfessionEntry[] {
	const isArray = Array.isArray(value);
	const raw: unknown[] = isArray
		? value
		: value && typeof value === "object"
			? Object.values(value)
			: [];
	const list = raw
		.filter(
			(entry): entry is ConfessionEntry =>
				!!entry &&
				typeof entry === "object" &&
				typeof (entry as ConfessionEntry).code === "string" &&
				typeof (entry as ConfessionEntry).messageId === "string"
		)
		.map(storedEntry);
	return isArray
		? list
		: list.sort((a, b) => (a.timestamp ?? 0) - (b.timestamp ?? 0));
}

/**
 * Rewrites a stored list that is not an array, which `push` refuses: before
 * this, a new confession was posted but never recorded, and the panel was
 * not posted again under it.
 */
export async function repairConfessionList(
	client: Client,
	guildId: string
): Promise<void> {
	const path = `${guildId}.GUILD.CONFESSION.ALL_CONFESSIONS`;
	const value = await client.db.get(path);
	if (value === null || value === undefined || Array.isArray(value)) return;
	const list = confessionList(value);
	await client.db.set(path, list);
	logger.warn(
		`[Confession] ${guildId}: the stored list was not an array, rewritten with ${list.length} entries`
	);
}

// Forgets the author of old confessions and caps the stored list, which is
// read back in full on every click.
export async function pruneConfessions(
	client: Client,
	guildId: string
): Promise<void> {
	const path = `${guildId}.GUILD.CONFESSION.ALL_CONFESSIONS`;
	const stored = await client.db.get(path);
	if (!stored) return;
	const list = confessionList(stored);

	const cutoff = Date.now() - CONFESSION_AUTHOR_RETENTION_MS;
	let changed = !Array.isArray(stored) || list.length > CONFESSION_MAX_STORED;
	const kept = list.slice(-CONFESSION_MAX_STORED).map((entry) => {
		if (!entry.userId || !entry.timestamp || entry.timestamp >= cutoff)
			return entry;

		changed = true;
		const { userId, ...anonymous } = entry;
		void userId; // dropped on purpose: the author is forgotten
		return anonymous;
	});

	if (changed) await client.db.set(path, kept);
}
