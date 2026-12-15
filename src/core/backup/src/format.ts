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
 * The stored backup document, as it sits in the `backups` table, and the
 * reading of every older shape of it.
 *
 * Pure on purpose (types only from discord.js): tests and tools read
 * documents without loading the bot.
 *
 * Two families of documents exist. Format 2 (`version: 2`, since
 * 2026-11-09) carries `components`, `incomplete` and the extra parts. Every
 * document without `version` is "legacy": no stickers, AutoMod rules or
 * events, member roles stored as ids, image fields that may be a bare hash.
 * `normalizeDocument` gives both the same shape for the restore without
 * ever writing anything back: the stored row stays as it was.
 */

import type { APIEmbed } from "discord.js";

import { normalizeComponents, type BackupComponent } from "./components.js";

/** The `version` written by this engine. */
export const CURRENT_FORMAT = 2;

/** Name kept when the server had none (it cannot happen on Discord, but a document must have one). */
export const UNKNOWN_SERVER_NAME = "Unknown Server";

/** One permission overwrite of a channel or category. */
export interface StoredOverwrite {
	/** Role overwrite: the role's name ("@everyone" for the default role). Member overwrite: "". */
	roleName: string;
	/** Member overwrites only; legacy documents stored role overwrites only. */
	userId?: string;
	/** Decimal string of the allowed permission bits. */
	allow: string;
	/** Decimal string of the denied permission bits. */
	deny: string;
}

export interface StoredAttachment {
	name: string;
	/** The CDN URL at capture time (signed: it expires after about a day). */
	attachment: string;
}

export interface StoredMessage {
	username: string;
	avatar: string;
	/** Discord's clean content: mentions written as plain text. */
	content: string;
	embeds: APIEmbed[];
	files: StoredAttachment[];
	pinned: boolean;
	/** ISO-8601, UTC. */
	sentAt: string;
}

export interface StoredThread {
	/** 10 announcement thread, 11 public thread, 12 private thread. */
	type: number;
	name: string;
	archived: boolean | null;
	autoArchiveDuration: number | null;
	locked: boolean | null;
	/** Private threads only; absent in legacy documents. */
	invitable?: boolean | null;
	rateLimitPerUser: number | null;
	/** Newest first. */
	messages: StoredMessage[];
}

export interface StoredForumTag {
	name: string;
	moderated: boolean;
	/** A Unicode emoji; null when there was none or it was a custom emoji. */
	emojiName: string | null;
}

export interface StoredForumSettings {
	availableTags: StoredForumTag[];
	defaultSortOrder: number | null;
	defaultForumLayout?: number;
	defaultReaction: string | null;
}

/** Which community channel of the server a channel was, if any. */
export type CommunityRole = "rules" | "publicUpdates" | "safetyAlerts";

/** Text (0), announcement (5), forum (15) and media (16) channels. */
export interface StoredTextChannel {
	type: number;
	name: string;
	/** The category's name, or null outside a category. */
	parent: string | null;
	permissions: StoredOverwrite[];
	nsfw: boolean;
	topic: string | null;
	rateLimitPerUser?: number;
	/** Informational (= type 5): the restore reads `type`. */
	isNews: boolean;
	defaultAutoArchiveDuration?: number;
	defaultThreadRateLimitPerUser?: number;
	/** Forum and media channels only. */
	forum?: StoredForumSettings;
	communityRole?: CommunityRole;
	/** Newest first; empty for forum and media channels (their posts are threads). */
	messages: StoredMessage[];
	threads: StoredThread[];
}

/** Voice (2) and stage (13) channels, and any other non-text type (stored as 2). */
export interface StoredVoiceChannel {
	type: number;
	name: string;
	parent: string | null;
	permissions: StoredOverwrite[];
	bitrate: number;
	userLimit: number;
	rtcRegion?: string | null;
	videoQualityMode?: number | null;
	nsfw?: boolean;
	rateLimitPerUser?: number | null;
}

export type StoredChannel = StoredTextChannel | StoredVoiceChannel;

export interface StoredCategory {
	name: string;
	permissions: StoredOverwrite[];
	/** Ordered by position. */
	children: StoredChannel[];
}

export interface StoredChannelTree {
	/** Ordered by position. */
	categories: StoredCategory[];
	/** Channels outside any category, ordered by position. */
	others: StoredChannel[];
}

export interface StoredRoleColors {
	primaryColor: number;
	secondaryColor: number | null;
	tertiaryColor: number | null;
}

export interface StoredRole {
	name: string;
	/** `#rrggbb`, lowercase; `#000000` is no colour. */
	color: string;
	/** Absent in legacy documents. */
	colors?: StoredRoleColors;
	hoist: boolean;
	/** Decimal string of the permission bits. */
	permissions: string;
	mentionable: boolean;
	/** Informational: the restore uses the array order (highest first). */
	position: number;
	isEveryone: boolean;
	unicodeEmoji?: string | null;
	/** PNG bytes of the uploaded icon, when it could be read. */
	iconBase64?: string;
}

export interface StoredBan {
	id: string;
	reason: string | null;
}

/** Exactly one of `base64` and `url` is set. */
export interface StoredEmoji {
	name: string;
	base64?: string;
	url?: string;
}

export interface StoredSticker {
	name: string;
	description: string | null;
	tags: string;
	/** 1 PNG, 2 APNG, 4 GIF (Lottie stickers are never stored). */
	format: number;
	base64: string;
}

export interface StoredTriggerMetadata {
	keywordFilter: string[];
	regexPatterns: string[];
	presets: number[];
	allowList: string[];
	mentionTotalLimit: number | null;
	mentionRaidProtectionEnabled: boolean;
}

export interface StoredAutoModAction {
	type: number;
	/** Alert channel name. */
	channel: string | null;
	durationSeconds?: number | null;
	customMessage?: string | null;
}

export interface StoredAutoModRule {
	name: string;
	eventType: number;
	triggerType: number;
	triggerMetadata: StoredTriggerMetadata;
	actions: StoredAutoModAction[];
	enabled: boolean;
	exemptRoles: string[];
	exemptChannels: string[];
}

export interface StoredEvent {
	name: string;
	description: string | null;
	/** Epoch ms; 0 when Discord gave none. */
	start: number;
	end: number | null;
	/** 1 stage, 2 voice, 3 external. */
	entityType: number;
	privacyLevel: number;
	channel: string | null;
	location: string | null;
}

export interface StoredMember {
	userId: string;
	username: string;
	discriminator: string;
	avatarUrl: string | null;
	joinedTimestamp: number | null;
	/** Absent in legacy documents. */
	nickname?: string | null;
	/** Role names (format 2); role ids in legacy documents. */
	roles: string[];
	bot: boolean;
}

export interface StoredWelcomeChannel {
	channel: string;
	description: string;
	emoji: string | null;
}

export interface StoredWelcomeScreen {
	enabled: boolean;
	description: string | null;
	channels: StoredWelcomeChannel[];
}

export interface StoredAfk {
	name: string;
	/** Seconds. */
	timeout: number;
}

export interface StoredWidget {
	enabled: boolean;
	channel: string | null;
}

/** A backup as stored, once read through `normalizeDocument`. */
export interface BackupDocument {
	/** 2 for documents written since 2026-11-09; absent in legacy ones. */
	version?: number;
	/** Parts read successfully: the only ones a load may restore (format 2). */
	components?: BackupComponent[];
	/** Parts selected that could not be read (format 2). */
	incomplete?: BackupComponent[];
	name: string;
	verificationLevel: number;
	explicitContentFilter: number;
	defaultMessageNotifications: number;
	afk: StoredAfk | null;
	widget: StoredWidget;
	channels: StoredChannelTree;
	roles: StoredRole[];
	bans: StoredBan[];
	emojis: StoredEmoji[];
	stickers: StoredSticker[];
	automod: StoredAutoModRule[];
	events: StoredEvent[];
	members: StoredMember[];
	createdTimestamp: number;
	guildID: string;
	id: string;

	// Written only with the settings part (format 2), except the images.
	description?: string | null;
	preferredLocale?: string;
	premiumProgressBarEnabled?: boolean;
	systemChannelFlags?: number;
	systemChannel?: string | null;
	rulesChannel?: string | null;
	publicUpdatesChannel?: string | null;
	safetyAlertsChannel?: string | null;
	/** A full URL, or a bare image hash in the 2025-08 to 2026-11 documents. */
	iconURL?: string;
	iconBase64?: string;
	splashURL?: string;
	splashBase64?: string;
	bannerURL?: string;
	bannerBase64?: string;
	welcomeScreen?: StoredWelcomeScreen;
}

/** What `fetchBackup` resolves. */
export interface FetchedBackup {
	id: string;
	/** Size of the stored JSON in KiB, 2 decimals. */
	size: number;
	data: BackupDocument;
}

/** Channel types as Discord numbers them. */
export const CHANNEL = {
	text: 0,
	voice: 2,
	category: 4,
	announcement: 5,
	announcementThread: 10,
	publicThread: 11,
	privateThread: 12,
	stage: 13,
	forum: 15,
	media: 16
} as const;

const TEXT_LIKE: readonly number[] = [
	CHANNEL.text,
	CHANNEL.announcement,
	CHANNEL.forum,
	CHANNEL.media
];
const THREADS: readonly number[] = [
	CHANNEL.announcementThread,
	CHANNEL.publicThread,
	CHANNEL.privateThread
];

export function isTextLikeType(type: number): boolean {
	return TEXT_LIKE.includes(type);
}

export function isThreadType(type: number): boolean {
	return THREADS.includes(type);
}

export function isTextLike(
	channel: StoredChannel
): channel is StoredTextChannel {
	return isTextLikeType(channel.type);
}

/** Format 2 documents gate the restore steps legacy documents cannot feed. */
export function isCurrentFormat(document: Pick<BackupDocument, "version">) {
	return Boolean(document.version);
}

/** Where an image of the document comes from. */
export type ImageSource =
	| { kind: "bytes"; base64: string }
	| { kind: "url"; url: string }
	/** A bare hash (2025-08 to 2026-11): nothing can be done with it. */
	| { kind: "hash" }
	/** The server had no such image. */
	| { kind: "none" };

export function imageSource(
	url: string | undefined,
	base64: string | undefined
): ImageSource {
	if (typeof base64 === "string" && base64.length > 0) {
		return { kind: "bytes", base64 };
	}
	if (typeof url === "string" && /^https?:\/\//i.test(url)) {
		return { kind: "url", url };
	}
	if (typeof url === "string" && url.length > 0) return { kind: "hash" };
	return { kind: "none" };
}

/** The counts shown in /backup list: threads are not channels here. */
export function backupStats(document: Pick<BackupDocument, "channels">): {
	categoryCount: number;
	channelCount: number;
} {
	const { categories, others } = document.channels;
	return {
		categoryCount: categories.length,
		channelCount:
			others.length +
			categories.reduce(
				(sum, category) => sum + category.children.length,
				0
			)
	};
}

// --- Reading -----------------------------------------------------------------

type Raw = Record<string, unknown>;

const isRecord = (value: unknown): value is Raw =>
	typeof value === "object" && value !== null && !Array.isArray(value);

const list = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);

const records = (value: unknown): Raw[] => list(value).filter(isRecord);

const text = (value: unknown, fallback = ""): string =>
	typeof value === "string" ? value : fallback;

const textOrNull = (value: unknown): string | null =>
	typeof value === "string" ? value : null;

const numberOr = <T>(value: unknown, fallback: T): number | T =>
	typeof value === "number" && Number.isFinite(value) ? value : fallback;

const strings = (value: unknown): string[] =>
	list(value).filter((v): v is string => typeof v === "string");

/** Permission bits as a decimal string, whatever way an older writer kept them. */
function bits(value: unknown): string {
	if (typeof value === "string" && /^\d+$/.test(value)) return value;
	if (
		typeof value === "number" &&
		Number.isSafeInteger(value) &&
		value >= 0
	) {
		return String(value);
	}
	if (typeof value === "bigint" && value >= 0n) return value.toString();
	return "0";
}

/** discord.js v13 named channel types with strings; every later writer used numbers. */
const NAMED_TYPES: Record<string, number> = {
	GUILD_TEXT: CHANNEL.text,
	text: CHANNEL.text,
	GUILD_VOICE: CHANNEL.voice,
	voice: CHANNEL.voice,
	GUILD_CATEGORY: CHANNEL.category,
	category: CHANNEL.category,
	GUILD_NEWS: CHANNEL.announcement,
	news: CHANNEL.announcement,
	GUILD_NEWS_THREAD: CHANNEL.announcementThread,
	GUILD_PUBLIC_THREAD: CHANNEL.publicThread,
	GUILD_PRIVATE_THREAD: CHANNEL.privateThread,
	GUILD_STAGE_VOICE: CHANNEL.stage,
	stage: CHANNEL.stage,
	GUILD_FORUM: CHANNEL.forum,
	GUILD_MEDIA: CHANNEL.media
};

function channelType(value: unknown, fallback: number): number {
	if (typeof value === "number" && Number.isInteger(value)) return value;
	if (typeof value === "string" && value in NAMED_TYPES) {
		return NAMED_TYPES[value];
	}
	return fallback;
}

function readOverwrites(value: unknown): StoredOverwrite[] {
	return records(value).map((raw) => {
		const overwrite: StoredOverwrite = {
			roleName: text(raw.roleName),
			allow: bits(raw.allow),
			deny: bits(raw.deny)
		};
		if (typeof raw.userId === "string" && raw.userId) {
			overwrite.userId = raw.userId;
		}
		return overwrite;
	});
}

function readMessages(value: unknown): StoredMessage[] {
	return records(value).map((raw) => ({
		username: text(raw.username),
		avatar: text(raw.avatar),
		content: text(raw.content),
		embeds: records(raw.embeds) as unknown as APIEmbed[],
		files: records(raw.files).flatMap((file) =>
			typeof file.attachment === "string"
				? [
						{
							name: text(file.name, "file"),
							attachment: file.attachment
						}
					]
				: []
		),
		pinned: raw.pinned === true,
		sentAt: text(raw.sentAt)
	}));
}

function readThreads(value: unknown): StoredThread[] {
	return records(value).map((raw) => {
		const thread: StoredThread = {
			type: channelType(raw.type, CHANNEL.publicThread),
			name: text(raw.name, "thread"),
			archived: typeof raw.archived === "boolean" ? raw.archived : null,
			autoArchiveDuration: numberOr(raw.autoArchiveDuration, null),
			locked: typeof raw.locked === "boolean" ? raw.locked : null,
			rateLimitPerUser: numberOr(raw.rateLimitPerUser, null),
			messages: readMessages(raw.messages)
		};
		if ("invitable" in raw) {
			thread.invitable =
				typeof raw.invitable === "boolean" ? raw.invitable : null;
		}
		return thread;
	});
}

function readForum(value: unknown): StoredForumSettings | undefined {
	if (!isRecord(value)) return undefined;
	const forum: StoredForumSettings = {
		availableTags: records(value.availableTags).map((tag) => ({
			name: text(tag.name),
			moderated: tag.moderated === true,
			emojiName: textOrNull(tag.emojiName)
		})),
		defaultSortOrder: numberOr(value.defaultSortOrder, null),
		defaultReaction: textOrNull(value.defaultReaction)
	};
	if (typeof value.defaultForumLayout === "number") {
		forum.defaultForumLayout = value.defaultForumLayout;
	}
	return forum;
}

const COMMUNITY_ROLES: readonly string[] = [
	"rules",
	"publicUpdates",
	"safetyAlerts"
];

/** Copies the optional keys that are present with the right type. */
function copyOptional<T extends object>(
	target: T,
	raw: Raw,
	keys: readonly (keyof T & string)[],
	type: "number" | "boolean" | "string"
) {
	for (const key of keys) {
		if (typeof raw[key] === type) {
			(target as Raw)[key] = raw[key];
		}
	}
}

function readChannel(raw: Raw, parent: string | null): StoredChannel {
	const looksVoice = "bitrate" in raw && !("messages" in raw);
	const type = channelType(
		raw.type,
		looksVoice ? CHANNEL.voice : CHANNEL.text
	);
	const base = {
		type,
		name: text(raw.name, "channel"),
		parent: typeof raw.parent === "string" ? raw.parent : parent,
		permissions: readOverwrites(raw.permissions)
	};

	if (!isTextLikeType(type)) {
		const voice: StoredVoiceChannel = {
			...base,
			bitrate: numberOr(raw.bitrate, 64_000),
			userLimit: numberOr(raw.userLimit, 0)
		};
		if ("rtcRegion" in raw) voice.rtcRegion = textOrNull(raw.rtcRegion);
		if ("videoQualityMode" in raw) {
			voice.videoQualityMode = numberOr(raw.videoQualityMode, null);
		}
		if (typeof raw.nsfw === "boolean") voice.nsfw = raw.nsfw;
		if ("rateLimitPerUser" in raw) {
			voice.rateLimitPerUser = numberOr(raw.rateLimitPerUser, null);
		}
		return voice;
	}

	const channel: StoredTextChannel = {
		...base,
		nsfw: raw.nsfw === true,
		topic: textOrNull(raw.topic),
		isNews: raw.isNews === true || type === CHANNEL.announcement,
		messages: readMessages(raw.messages),
		threads: readThreads(raw.threads)
	};
	copyOptional(
		channel,
		raw,
		[
			"rateLimitPerUser",
			"defaultAutoArchiveDuration",
			"defaultThreadRateLimitPerUser"
		],
		"number"
	);
	const forum = readForum(raw.forum);
	if (forum) channel.forum = forum;
	if (
		typeof raw.communityRole === "string" &&
		COMMUNITY_ROLES.includes(raw.communityRole)
	) {
		channel.communityRole = raw.communityRole as CommunityRole;
	}
	return channel;
}

function readChannelTree(value: unknown): StoredChannelTree {
	const raw = isRecord(value) ? value : {};
	return {
		categories: records(raw.categories).map((category) => {
			const name = text(category.name, "category");
			return {
				name,
				permissions: readOverwrites(category.permissions),
				children: records(category.children).map((child) =>
					readChannel(child, name)
				)
			};
		}),
		others: records(raw.others).map((channel) => readChannel(channel, null))
	};
}

function readRoles(value: unknown): StoredRole[] {
	return records(value).map((raw) => {
		const role: StoredRole = {
			name: text(raw.name),
			color: text(raw.color, "#000000"),
			hoist: raw.hoist === true,
			permissions: bits(raw.permissions),
			mentionable: raw.mentionable === true,
			position: numberOr(raw.position, 0),
			isEveryone: raw.isEveryone === true
		};
		if (
			isRecord(raw.colors) &&
			typeof raw.colors.primaryColor === "number"
		) {
			role.colors = {
				primaryColor: raw.colors.primaryColor,
				secondaryColor: numberOr(raw.colors.secondaryColor, null),
				tertiaryColor: numberOr(raw.colors.tertiaryColor, null)
			};
		}
		if ("unicodeEmoji" in raw)
			role.unicodeEmoji = textOrNull(raw.unicodeEmoji);
		if (typeof raw.iconBase64 === "string" && raw.iconBase64) {
			role.iconBase64 = raw.iconBase64;
		}
		return role;
	});
}

function readEmojis(value: unknown): StoredEmoji[] {
	return records(value).map((raw) => {
		const emoji: StoredEmoji = { name: text(raw.name, "emoji") };
		if (typeof raw.base64 === "string" && raw.base64)
			emoji.base64 = raw.base64;
		else if (typeof raw.url === "string" && raw.url) emoji.url = raw.url;
		return emoji;
	});
}

function readStickers(value: unknown): StoredSticker[] {
	return records(value).map((raw) => ({
		name: text(raw.name, "sticker"),
		description: textOrNull(raw.description),
		tags: text(raw.tags),
		format: numberOr(raw.format, 1),
		base64: text(raw.base64)
	}));
}

function readAutoMod(value: unknown): StoredAutoModRule[] {
	return records(value).map((raw) => {
		const meta = isRecord(raw.triggerMetadata) ? raw.triggerMetadata : {};
		return {
			name: text(raw.name, "rule"),
			eventType: numberOr(raw.eventType, 1),
			triggerType: numberOr(raw.triggerType, 1),
			triggerMetadata: {
				keywordFilter: strings(meta.keywordFilter),
				regexPatterns: strings(meta.regexPatterns),
				presets: list(meta.presets).filter(
					(v): v is number => typeof v === "number"
				),
				allowList: strings(meta.allowList),
				mentionTotalLimit: numberOr(meta.mentionTotalLimit, null),
				mentionRaidProtectionEnabled:
					meta.mentionRaidProtectionEnabled === true
			},
			actions: records(raw.actions).map((action) => {
				const out: StoredAutoModAction = {
					type: numberOr(action.type, 1),
					channel: textOrNull(action.channel)
				};
				if ("durationSeconds" in action) {
					out.durationSeconds = numberOr(
						action.durationSeconds,
						null
					);
				}
				if ("customMessage" in action) {
					out.customMessage = textOrNull(action.customMessage);
				}
				return out;
			}),
			enabled: raw.enabled !== false,
			exemptRoles: strings(raw.exemptRoles),
			exemptChannels: strings(raw.exemptChannels)
		};
	});
}

function readEvents(value: unknown): StoredEvent[] {
	return records(value).map((raw) => ({
		name: text(raw.name, "event"),
		description: textOrNull(raw.description),
		start: numberOr(raw.start, 0),
		end: numberOr(raw.end, null),
		entityType: numberOr(raw.entityType, 3),
		privacyLevel: numberOr(raw.privacyLevel, 2),
		channel: textOrNull(raw.channel),
		location: textOrNull(raw.location)
	}));
}

function readMembers(value: unknown): StoredMember[] {
	return records(value).flatMap((raw) => {
		if (typeof raw.userId !== "string" || !raw.userId) return [];
		const member: StoredMember = {
			userId: raw.userId,
			username: text(raw.username),
			discriminator: text(raw.discriminator, "0"),
			avatarUrl: textOrNull(raw.avatarUrl),
			joinedTimestamp: numberOr(raw.joinedTimestamp, null),
			roles: strings(raw.roles),
			bot: raw.bot === true
		};
		if ("nickname" in raw) member.nickname = textOrNull(raw.nickname);
		return [member];
	});
}

function readWelcomeScreen(value: unknown): StoredWelcomeScreen | undefined {
	if (!isRecord(value)) return undefined;
	return {
		enabled: value.enabled === true,
		description: textOrNull(value.description),
		channels: records(value.channels).map((entry) => ({
			channel: text(entry.channel),
			description: text(entry.description),
			emoji: textOrNull(entry.emoji)
		}))
	};
}

function readParts(value: unknown): BackupComponent[] | undefined {
	return Array.isArray(value)
		? normalizeComponents(strings(value))
		: undefined;
}

/**
 * Reads a stored document of any era into one shape, without changing what
 * it means: `version`, `components` and every optional key stay absent when
 * the stored row lacks them, so the restore can still tell a legacy document
 * apart. Missing lists become empty lists; values of the wrong type are
 * dropped. The input is never modified.
 */
export function normalizeDocument(stored: unknown): BackupDocument {
	if (!isRecord(stored)) {
		throw new TypeError("A backup document must be an object");
	}
	const afk =
		isRecord(stored.afk) && typeof stored.afk.name === "string"
			? {
					name: stored.afk.name,
					timeout: numberOr(stored.afk.timeout, 300)
				}
			: null;
	const widget = isRecord(stored.widget)
		? {
				enabled: stored.widget.enabled === true,
				channel: textOrNull(stored.widget.channel)
			}
		: { enabled: false, channel: null };

	const document: BackupDocument = {
		name: text(stored.name) || UNKNOWN_SERVER_NAME,
		verificationLevel: stored.verificationLevel as number,
		explicitContentFilter: stored.explicitContentFilter as number,
		defaultMessageNotifications:
			stored.defaultMessageNotifications as number,
		afk,
		widget,
		channels: readChannelTree(stored.channels),
		roles: readRoles(stored.roles),
		bans: records(stored.bans).flatMap((ban) =>
			typeof ban.id === "string" && ban.id
				? [{ id: ban.id, reason: textOrNull(ban.reason) }]
				: []
		),
		emojis: readEmojis(stored.emojis),
		stickers: readStickers(stored.stickers),
		automod: readAutoMod(stored.automod),
		events: readEvents(stored.events),
		members: readMembers(stored.members),
		createdTimestamp: numberOr(stored.createdTimestamp, 0),
		guildID: text(stored.guildID),
		id: text(stored.id)
	};

	if (typeof stored.version === "number") document.version = stored.version;
	const components = readParts(stored.components);
	if (components) document.components = components;
	const incomplete = readParts(stored.incomplete);
	if (incomplete) document.incomplete = incomplete;

	if ("description" in stored) {
		document.description = textOrNull(stored.description);
	}
	if ("systemChannel" in stored) {
		document.systemChannel = textOrNull(stored.systemChannel);
	}
	for (const key of [
		"rulesChannel",
		"publicUpdatesChannel",
		"safetyAlertsChannel"
	] as const) {
		if (key in stored) document[key] = textOrNull(stored[key]);
	}
	copyOptional(
		document,
		stored,
		[
			"preferredLocale",
			"iconURL",
			"iconBase64",
			"splashURL",
			"splashBase64",
			"bannerURL",
			"bannerBase64"
		],
		"string"
	);
	copyOptional(document, stored, ["premiumProgressBarEnabled"], "boolean");
	copyOptional(document, stored, ["systemChannelFlags"], "number");
	const welcomeScreen = readWelcomeScreen(stored.welcomeScreen);
	if (welcomeScreen) document.welcomeScreen = welcomeScreen;
	return document;
}
