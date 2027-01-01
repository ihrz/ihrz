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

import { CaseList } from "../src/core/modules/ticketsManager.js";
import { AntiSpam } from "./antispam.js";
import { Platform } from "../src/core/StreamNotifier.js";
import { APIEmbed } from "discord.js";

export namespace DatabaseStructure {
	export interface DbTableJson {
		BACKUPS?: DbBackupsObject;
		EMBED?: DbEmbedObject;
		[key: string]: DbInId | DbBackupsObject | DbEmbedObject | undefined;
	}

	export interface DbEmbedObject {
		[code: string]: {
			embedOwner: string;
			embedSource: APIEmbed;
		};
	}

	export interface DbBackupsObject {
		[userId: string]: DbBackupsUserObject;
	}

	export interface DbBackupsUserObject {
		[backupId: string]: {
			guildName: string;
			categoryCount: number;
			channelCount: number;
			guildId?: string;
			createdTimestamp?: number;
			components?: string[];
			auto?: boolean;
		};
	}

	export interface BackupSchedule {
		ownerId: string;
		every: number;
		unit: "day" | "week" | "month";
		components: string[];
		nextRunAt: number;
		lastRunAt?: number | null;
		lastError?: "limit" | "failed" | null;
	}

	export type TicketData = Record<string, TicketUserData>;

	export type TicketUserData = Record<string, TicketChannelData>;

	// ---- Ticket transcripts (table `ticket_transcripts`, src/core/modules/ticketTranscripts.ts) ----
	// `{channelId}` = TicketTranscriptSchema, written when a ticket is closed or deleted (the latest wins);
	// `G_{guildId}` = string[] of the server's transcript channel ids (erased with the server's data).
	// `{clearId}` = TicketTranscriptSchema with reason "clear": the messages a /clear deleted (moderationOps.bulkClear).
	// Read by the gateway (transcript.ihorizon.org/<channelId>), after a dashboard login: participants, staff
	// roles, server managers and bot owners only.
	export interface TicketTranscriptUser {
		username: string;
		globalName: string | null;
		/** CDN path without extension: `avatars/{id}/{hash}` or `guilds/{g}/users/{id}/avatars/{hash}`. */
		avatar: string | null;
		bot: boolean;
		/** Bots only: verified by Discord (the check of its APP badge). Absent on older transcripts. */
		verified?: boolean;
		/** Highest coloured role, `#rrggbb`. */
		color: string | null;
	}

	export interface TicketTranscriptAttachment {
		name: string;
		url: string;
		contentType: string | null;
		size: number;
		width: number | null;
		height: number | null;
	}

	export interface TicketTranscriptMessage {
		id: string;
		authorId: string;
		/** discord.js MessageType (0 = default, 19 = reply…). */
		type: number;
		content: string;
		createdAt: number;
		editedAt: number | null;
		replyTo: string | null;
		attachments: TicketTranscriptAttachment[];
		/** APIEmbed[] (EmbedBuilder.toJSON()). */
		embeds: unknown[];
		stickers: { id: string; name: string; format: number }[];
	}

	export interface TicketTranscriptSchema {
		v: 1;
		guildId: string;
		guildName: string;
		guildIcon: string | null;
		/** The ticket's channel = the key. For a clear: the transcript's own id (a snowflake), the key too. */
		channelId: string;
		channelName: string;
		/** Who opened the ticket (TicketChannelData.author). For a clear: the moderator. */
		authorId: string;
		openedAt: number;
		closedAt: number;
		closedBy: string | null;
		/** "transcript" = exported by /ticket transcript while the ticket was open (closedAt = export time). */
		/** "clear" = messages deleted by /clear (or the dashboard's clear): no channel of its own, see channelId. */
		reason: "close" | "delete" | "transcript" | "clear";
		/** Author, everyone who wrote, members let into the channel. */
		participants: string[];
		/** Participants who could manage the ticket (Administrator or ManageChannels on it). */
		staff: string[];
		/** Roles let into the channel (@everyone excluded): their members may read the transcript. */
		staffRoles: string[];
		users: Record<string, TicketTranscriptUser>;
		roles: Record<string, { name: string; color: string | null }>;
		channels: Record<string, { name: string }>;
		messages: TicketTranscriptMessage[];
		/** More than 5000 messages: only the latest are kept. */
		truncated: boolean;
	}

	export interface TicketChannelData {
		channel: string;
		author: string;
		alive: boolean;
		/** Opened from a thread panel: `channel` is a private thread (absent: a text channel). */
		type?: "channel" | "thread";
		/** Thread ticket: its staff roles (kept in the thread whatever the author's member menu says). */
		staffRoles?: string[];
		/**
		 * Set by a close, removed by a reopen: a closed ticket does not stop its author from opening a new one.
		 * Absent on entries written before it existed: closed is then read from the channel (the author denied
		 * ViewChannel) or the thread (locked), ticketsManager.isTicketClosed.
		 */
		closed?: boolean;
	}

	export interface ProtectionRuleData {
		mode: string;
		sanction?: string;
	}

	export interface ProtectionData {
		[rule: string]: ProtectionRuleData | string | undefined;
		SANCTION?: string;
	}

	export interface RoleSaverData {
		[userId: string]: string[];
	}

	export interface RoleSaverSchema {
		enable?: boolean;
		timeout?: string;
		admin?: string;
	}

	export interface AllowListData {
		enable?: boolean;
		list?: {
			[x: string]: {
				allowed: boolean;
			};
		};
	}

	export interface SuggestSchema {
		channel: string;
		disable?: boolean;
		staffRole?: string | null;
	}

	export type SuggestionStatus =
		| "pending"
		| "reviewing"
		| "accepted"
		| "planned"
		| "implemented"
		| "denied";

	export interface Suggestion {
		author: string;
		msgId: string;
		replied?: boolean;
		threadId: string | null;
		status?: SuggestionStatus;
		votes?: Record<string, "up" | "down">;
		timestamp?: number;
	}

	export type SuggestionData = Record<string, Suggestion>;

	export interface VoiceData {
		staff_role?: string[];
		interface?: {
			channelId?: string;
			messageId?: string;
		};
		voice_channel?: string | undefined;
		voice_channel_category?: string | undefined;
		voice_channel_position?: "top" | "bottom";
		voice_channel_name?: string;
	}

	export interface GhostPingData {
		channels?: string[];
		active?: boolean;
	}

	export interface PunishPubSchema {
		amountMax?: number;
		punishementType?: string | null;
		state?: string;
	}

	export interface EconomyUserSchema {
		money?: number;
		bank?: number;
		daily?: number;
		monthly?: number;
		weekly?: number;
		work?: number;
		rob?: number;
		ownedRoles?: string[];
	}

	export interface InvitesUserData {
		BY?: {
			inviter: string;
			invite: string;
		};
		regular?: number;
		invites?: number;
		bonus?: number;
		leaves?: number;
	}

	export interface XpLevelingUserSchema {
		xp?: number;
		xptotal?: number;
		level?: number;
	}

	export interface ReactionRolesData {
		[messageId: string]: {
			[reaction: string]: {
				rolesID: string;
				reactionNAME: string;
				enable: boolean;
			};
		};
	}

	export interface SnipeData {
		[channelId: string]: {
			snipe: string;
			snipeUserInfoTag: string;
			snipeUserInfoPp: string;
			snipeTimestamp: number;
		};
	}

	export interface SecuritySchema {
		channel?: string;
		disable?: boolean;
		role?: string;
		role2?: string;
		/** Where each captcha is posted: `channel` (default) or a private thread per member. */
		captchaType?: "channel" | "thread";
		/** How long (seconds) a new member has to solve the captcha: 30..600, absent = 150. */
		captchaTimeout?: number;
	}

	export interface ConfessionSchema {
		panel?: {
			channelId: string;
			messageId: string;
		};
		disable?: boolean;
		ALL_CONFESSIONS?: Array<{
			code: string;
			userId?: string;
			timestamp?: number;
			private?: boolean;
			threadChannel?: string | null;
			messageId: string;
		}>;
		cooldown?: number;
		thread?: "yes" | "no";
		banned?: ConfessionBan[];
		/** The panel's "new confession" button. Absent fields = defaults (the translated default label, the bot's `Confession_Letter` emoji, secondary). */
		button?: {
			/** 1..80 characters. */
			label?: string | null;
			/** A unicode emoji, or a custom one as `<:name:id>` / `<a:name:id>` (an emoji the bot can use). */
			emoji?: string | null;
			style?: "primary" | "secondary" | "success" | "danger";
		};
		/** `EMBED.{code}` (metas) shown above the button instead of iHorizon's Components V2 card; missing/invalid code = the card. */
		embedId?: string | null;
	}

	export interface ConfessionBan {
		userId: string;
		code: string;
		moderatorId: string;
		timestamp: number;
	}

	export interface MemberCountSchema {
		member?: {
			name?: string;
			enable?: boolean;
			event?: string;
			channel?: string;
		};
		roles?: {
			name?: string;
			enable?: boolean;
			event?: "roles";
			channel?: string;
		};
		bot?: {
			name?: string;
			enable?: boolean;
			event?: string;
			channel?: string;
		};
		boost?: {
			name?: string;
			enable?: boolean;
			event?: string;
			channel?: string;
		};
		channel?: {
			name?: string;
			enable?: boolean;
			event?: string;
			channel?: string;
		};
		voice?: {
			name?: string;
			enable?: boolean;
			event?: string;
			channel?: string;
		};
		online?: {
			name?: string;
			enable?: boolean;
			event?: string;
			channel?: string;
		};
	}

	export interface StatsMessage {
		sentTimestamp: number;
		contentLength: number;
		channelId: string;
	}

	export interface StatsVoice {
		startTimestamp: number;
		endTimestamp: number;
		channelId: string;
	}

	export interface UserStats {
		messages?: StatsMessage[];
		voices?: StatsVoice[];
	}
	export interface GuildStats {
		USER?: {
			[userId: string]: UserStats;
		};
	}

	export interface NotifierUserSchema {
		/** YouTube channel id, Twitch login, Kick slug, Bluesky DID, Mastodon `user@instance` (StreamNotifier.resolveAuthor). */
		id_or_username: string;
		platform: Platform;
		/** This account's own channel; absent or null = NotifierSchema.channelId. */
		channelId?: string | null;
	}

	export interface NotifierLastNotifiedMedias {
		timestamp: string | number | Date;
		userId: string;
		mediaId: string;
	}

	export interface NotifierSchema {
		message?: string;
		users?: NotifierUserSchema[];
		lastMediaNotified?: NotifierLastNotifiedMedias[];
		channelId: string;
		timestamp: string;
	}

	export interface LastFMUserSchema {
		enabled?: boolean;
		username?: string;
		sessionKey?: string;
		connectedAt?: number;
	}

	export interface WarnSchema {
		archivingTimeout?: number;
		warnThreshold?: number;
		sanction?: "mute" | "kick" | "ban";
		punishment_time?: number;
	}

	export interface EconomyRole {
		price: number;
		boost?: number;
	}

	export interface EconomyModel {
		disabled?: boolean;
		buyableRoles?: Record<string, EconomyRole>;
		settings?: EconomySettings;
	}

	export interface EconomySettings {
		work: {
			cooldown: number;
		};

		rob: {
			cooldown: number;
		};

		daily: {
			cooldown: number;
			amount: number;
		};

		weekly: {
			cooldown: number;
			amount: number;
		};

		monthly: {
			cooldown: number;
			amount: number;
		};
	}

	export type OwnerSchema = Record<string, { owner: boolean }>;
	export type BlacklistSchema = Record<
		string,
		{
			reason: string;
			createdAt: string;
			owner: string;
			blacklisted: boolean;
		}
	>;

	export interface CounterSchema {
		config: "on" | "off";
		channelId: string;
	}

	export interface HoneypotSchema {
		enabled: boolean;
		channelId?: string;
		logsChannelId?: string;
		action: "kick" | "ban" | "none";
		messageId?: string;
		createdBy?: string;
		lastTriggeredAt?: number;
		/** Accounts this trap sanctioned (kick or ban that went through), shown on the trap message's button. Bot-owned. */
		caughtCount?: number;
		/** ms of the last sanction counted in `caughtCount`. Bot-owned. */
		lastSanctionedAt?: number;
	}

	export type CounterData = { userId: string; amount: number };

	export interface StickyChannelConfig {
		channelId: string;
		content?: string | null;
		embedId?: string | null;
		lastMessageId?: string | null;
		enabled: boolean;
	}

	export type StickySchema = Record<string, StickyChannelConfig>;

	export interface DbInId {
		USER?: DbGuildUserObject;
		GUILD?: DbGuildObject;
		PFPS?: {
			channel?: string;
			disable?: boolean;
		};
		TICKET_ALL?: TicketData;
		PROTECTION?: ProtectionData;
		ROLE_SAVER?: RoleSaverData;
		ALLOWLIST?: AllowListData;
		NOTIFIER?: NotifierSchema;
		SUGGEST?: SuggestSchema;
		SUGGESTION?: SuggestionData;
		ECONOMY?: EconomyModel;
		WARN?: WarnSchema;
		SECURITY?: SecuritySchema;
		CONFESSION?: ConfessionSchema;
		VOICE_INTERFACE?: VoiceData;
		UTILS?: UtilsData;
		STATS?: GuildStats;
		BLOGGER?: BloggerSchema;
		OWNER?: OwnerSchema;
		BLACKLIST?: BlacklistSchema;
		COUNTER?: CounterSchema;
		COUNTER_DATA?: CounterData;
		STICKY?: StickySchema;
		HONEYPOT?: HoneypotSchema;
		LOCKNAME?: Record<string, LockNameData>;
	}

	export interface UtilsRoleData {
		1?: string;
		2?: string;
		3?: string;
		4?: string;
		5?: string;
		6?: string;
		7?: string;
		8?: string;
		9?: string;
	}

	export interface PicOnlyConfig {
		threshold?: number;
		muteTime?: number;
		createThread?: "yes" | "no";
	}

	export interface LeashConfig {
		maxLeashedByUsers?: number;
		maxLeashTime?: number;
	}

	export type LeashData = { dom: string; sub: string; timestamp: number };

	export interface NickKickerData {
		enabled: boolean;
		words: string[];
	}

	export interface LockNameData {
		nick: string | null;
		lockedBy?: string;
		lockedAt?: number;
	}

	type renewChannelStructure = {
		timestamp: number;
		maxTime: number;
	};

	export type RoleLimitSchema = Record<string, number>;

	export interface NightMode {
		enabled?: boolean;
		time: number[];
		notify?: boolean;
		derankBot?: boolean;
		wlBots?: string[];
		utc: number;
		last_state: "started" | "ended";
		changed_roles?: string[];
	}

	export type Derogation = string;
	export interface UtilsData {
		LEASH?: LeashData[]; // yeah, bdsm ref lmao
		LEASH_CONFIFG?: LeashConfig;
		PERMS?: UtilsPermsData;
		COMMAND_LIMITS?: UtilsCommandLimitsData;
		USER_PERMS?: UtilsPermsUserData;
		unban_members?: string[];
		roles?: UtilsRoleData;
		wlRoles?: string[];
		picOnly?: string[];
		picOnlyConfig?: PicOnlyConfig;
		NICK_KICKER?: NickKickerData;
		renew_channel?: Record<string, renewChannelStructure>;
		ROLE_LIMIT?: RoleLimitSchema;
		autoFeur?: boolean;
		git_lines?: boolean;
		NIGHT_MODE: NightMode;
		DEROGATION: Derogation;
		antiExe?: "on" | "off";
		// Members server-muted by the talk mode (/util untalk and joining the
		// talk channel), unmuted as soon as they are in another channel.
		VOICE_TALK_MUTED?: Record<string, true>;
	}

	export type PermLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
	export type PermNone = 0;
	export type PermCommandLevel = PermLevel | PermNone | null;

	export type PermCommandData = {
		users: string[];
		roles: string[];
		level: PermCommandLevel;
	};

	export interface UtilsPermsData {
		[key: string]: PermLevel | PermCommandData;
	}

	export interface UtilsPermsUserData {
		[key: string]: PermLevel;
	}

	export interface CommandRateLimit {
		count: number;
		windowMs: number;
	}

	export interface UtilsCommandLimitsData {
		[key: string]: CommandRateLimit;
	}

	export interface DbGuildUserObject {
		[userId: string]: {
			INVITES?: InvitesUserData;
			ECONOMY?: EconomyUserSchema;
			REPORT?: {
				cooldown: number;
			};
			XP_LEVELING?: XpLevelingUserSchema;
			WARNS?: WarnsData[];
		};
	}

	export type WarnsData = {
		timestamp: number;
		reason: string;
		authorID: string;
		id: string;
		/** Private note for the staff (never sent to the member), 500 characters at most. */
		note?: string;
	};

	// ---- Warn settings (`{guildId}.GUILD.WARN_CONFIG`, src/core/modules/warnSystem.ts) ----
	// Written by /mod warnconfig and the dashboard (Moderation module); read when a warn is added and by
	// /mod warnlist. Rules are mirrored by the gateway (`dash_config/warn_config.rs`).
	export type WarnSanctionAction = "timeout" | "kick" | "ban";

	export interface WarnSanctionRule {
		/** Active warnings that trigger it (1..100, unique): applied once, when the count reaches it. */
		count: number;
		action: WarnSanctionAction;
		/** Timeout length in ms (1 minute..28 days), timeout only. */
		duration?: number;
	}

	export interface WarnConfigSchema {
		/** A warning stops counting after this many days (0 or absent = never), 365 at most. */
		expireDays?: number;
		/** 10 at most, sorted by count. */
		rules?: WarnSanctionRule[];
	}

	export interface JoinBannerOptions {
		backgroundURL: string;
		profilePictureRound: "hexProfileColor" | "status";
		message: string;
		textColour: string;
		textSize: string;
		avatarSize: string;
	}

	export interface AutomodRulePanelSchema {
		bypassRoles?: string[];
		logsChannel?: string;
	}

	export interface AutomodPanelSchema {
		spam?: AutomodRulePanelSchema;
		mass_mention?: AutomodRulePanelSchema;
		antipub?: AutomodRulePanelSchema;
		media?: AutomodRulePanelSchema;
		telegram?: AutomodRulePanelSchema;
	}

	export interface GuildConfigSchema {
		joinmessage?: string;
		joinbanner?: JoinBannerOptions;
		joinbannerStates?: string;
		join?: string;
		leave?: string;
		joindm?: string;
		joinroles?: string | string[];
		leavemessage?: string;
		joinEmbedId?: string | null;
		leaveEmbedId?: string | null;
		joinTextEnabled?: boolean;
		leaveTextEnabled?: boolean;
		joinComponentsEnabled?: boolean;
		leaveComponentsEnabled?: boolean;
		mass_mention?: string;
		antipub?: string;
		spam?: string;
		media?: boolean;
		telegram?: string;
		AUTOMOD_PANEL?: AutomodPanelSchema;
		hey_reaction?: boolean;
		rolesaver?: RoleSaverSchema;
		GHOST_PING: GhostPingData;
	}

	export interface BlockNewAccountSchema {
		state: boolean;
		req: number;
		maxJoin?: number;
	}

	export interface DbGuildBotObject {
		prefix?: string;
		botName?: string;
		botPFP?: string;
	}

	export interface DbGuildXpLeveling {
		message: string;
		disable?: "disable" | boolean;
		xpchannels?: string;
		bypassChannels?: string[];
		ranksRoles?: Record<string, string>;
	}

	export interface AuthRestoreSchema {
		channelId: string;
		messageId: string;
	}

	export interface DbGuildAutoReact {
		[channelId: string]: string | string[];
	}

	export type RoleReactData = {
		roleId: string;
		emoji?: string;
		desc?: string;
		label: string;
	}[];

	export interface TagInfo {
		embedId: string;
		createBy: string;
		createTimestamp: number;
		uses: number;
		lastUseTimestamp: number;
		lastUseBy: string | null;
		content?: string | null;
	}

	export interface GuildTagsStructure {
		storedTags?: Record<string, TagInfo>;
		whitelist_use?: string[];
		whitelist_create?: string[];
	}

	export interface BackupConfig {
		onlyOwner?: boolean;
	}

	/** What earns the support role: the custom status (`bio`), the server tag (`tag`), both of them (`both`), or one of the two (`either`). */
	export type SupportType = "bio" | "tag" | "both" | "either";

	export interface SupportSchema {
		input?: string | null;
		rolesId?: string;
		state?: string;
		type: SupportType;
	}

	export interface ServerLogs {
		roles?: string;
		moderation?: string;
		voice?: string;
		message?: string;
		boosts?: string;
		user?: string;
		antispam?: string;
		channel?: string;
		confession?: string;
	}

	export interface RanksRoles {
		roles: string;
		nicknames: string;
	}

	export interface PunishSchema {
		PUNISH_PUB?: PunishPubSchema;
	}

	export type ReactMessage = Record<string, string>;

	export interface LangSchema {
		lang: string;
	}

	export interface H247Schema {
		enabled: boolean;
		voiceChannelId: string;
	}

	// Voice handshake of the last H24/7 session. Persisted separately from
	// the "H247" document (rewritten wholesale on /h247 join), then replayed
	// after a fast restart to take the still-alive session over without any
	// visible reconnection.
	export interface H247TakeoverSchema {
		sessionId: string;
		token: string;
		endpoint: string;
		updatedAt: number;
	}

	// ---- Music settings (`{guildId}.GUILD.MUSIC`, table `json`) ----
	// Read when a player is created (src/core/functions/musicPlay.ts), written
	// by /volume used by a manager (src/core/modules/musicControls.ts) and by
	// the dashboard's music module.
	// DJ role + per-action grants (`{guildId}.GUILD.MUSIC.dj`). A member with
	// `roleId` may run each music action whose flag is true, even without being
	// the track requester or a server manager. Set by /music dj (Administrator)
	// and the dashboard; read by musicControls.ts `musicRights`.
	export interface MusicDjSchema {
		roleId: string | null;
		actions: {
			skip?: boolean;
			previous?: boolean;
			pause?: boolean;
			stop?: boolean;
			shuffle?: boolean;
			loop?: boolean;
			volume?: boolean;
			skipTo?: boolean;
			clear?: boolean;
			removeOthers?: boolean;
		};
	}

	export interface MusicSettingsSchema {
		/** Starting volume (0-100) for new players in this guild. Falls back to 75. */
		defaultVolume?: number;
		/** DJ role + per-action grants; absent or roleId null = no DJ. */
		dj?: MusicDjSchema;
	}

	export interface DbGuildObject {
		TAGS: GuildTagsStructure;
		BOT?: DbGuildBotObject;
		LANG?: LangSchema;
		WARN_CONFIG?: WarnConfigSchema;
		TICKET?: {
			[key: string]:
				DbTicketConfigurationObject | string | boolean | undefined;
			logs?: string;
			disable?: boolean;
			category?: string;
		};
		GUILD_CONFIG?: GuildConfigSchema;
		BLOCK_BOT?: boolean;
		MCOUNT?: MemberCountSchema;
		PUNISH?: PunishSchema;
		SERVER_LOGS?: ServerLogs;
		/** A forum used as a log channel: its post per log type (`{forumId: {type: threadId}}`), written by the bot (functions/logChannel.ts). */
		LOG_POSTS?: Record<string, Record<string, string>>;
		/** Thread tickets: threads' channel id → id of its summary button message (bot only). */
		TICKET_THREAD_HUB?: Record<string, string>;
		SUPPORT?: SupportSchema;
		XP_LEVELING?: DbGuildXpLeveling;
		AUTOREACT?: DbGuildAutoReact;
		REACTION_ROLES?: ReactionRolesData;
		RANK_ROLES?: RanksRoles;
		SNIPE?: SnipeData;
		REACT_MSG?: ReactMessage;
		BLOCK_NEW_ACCOUNT?: BlockNewAccountSchema;
		ANTISPAM?: AntiSpam.AntiSpamOptions;
		HONEYPOT?: HoneypotSchema;
		RESTORECORD?: AuthRestoreSchema;
		VERIFY?: VerifyConfig;
		ROLE_SELECT?: RoleReactData;
		BACKUP: BackupConfig;
		STARBOARD: StarboardConfigSchema;
		STARBOARD_DATA: StarboardDataSchema;
		SKULLBOARD: SkullboardConfigSchema;
		SKULLBOARD_DATA: StarboardDataSchema;
		TEMPROLE: TempRoleSchema;
		TEMPBAN: TempbanSchema;
		TTS?: TTSData;
		H247?: H247Schema;
		H247_TAKEOVER?: H247TakeoverSchema;
		MUSIC_APO?: MusicApoSchema;
		MUSIC?: MusicSettingsSchema;
		GOOGLE_FORMS?: GoogleFormsConfig;
		BOOST_MESSAGE?: BoostMessageSchema;
		GIVEAWAY_CONFIG?: GiveawayConfigSchema;
		APPEAL?: AppealServerSchema;
		AUTOPUBLISH?: AutoPublishSchema;
	}

	// ---- Appeal server for bans (`{guildId}.GUILD.APPEAL`, table `json`) ----
	// When enabled, a member banned by iHorizon on this server is DM'd an invite
	// to the appeal server (`serverId`, a guild iHorizon is in) right before the
	// ban. The bot creates and caches the invite itself
	// (src/core/modules/appealServer.ts); `invite` is that cache. Set with
	// `/guildconfig set appeal-server` (Administrator) and the dashboard module.
	// When `enabled` is false (the default), nothing is sent and no ban path is
	// affected.
	export interface AppealServerSchema {
		enabled: boolean;
		/** The appeal server the admin picked (a guild iHorizon shares). */
		serverId?: string;
		/** Invite URL to `serverId` cached by the bot (`<invite-host>/<code>`). */
		invite?: string;
	}

	// ---- Auto-publish (`{guildId}.GUILD.AUTOPUBLISH`, table `json`) ----
	// When enabled, every new message posted in one of the listed announcement
	// channels is automatically crossposted (published to the following
	// servers) by the bot (src/Events/guildconfig/autoPublish.ts). Set with
	// `/utils autopublish` (Administrator) and the dashboard module. When
	// `enabled` is false (the default), nothing is crossposted.
	export interface AutoPublishSchema {
		/** Master on/off. */
		enabled: boolean;
		/** Announcement-channel ids whose new messages are crossposted. */
		channels: string[];
	}

	// ---- Look of the giveaways (`{guildId}.GUILD.GIVEAWAY_CONFIG`, table `json`) ----
	// Written by `/gw config` (Administrator) and the dashboard, read when a
	// giveaway starts (src/core/modules/giveawayLook.ts), which keeps a copy
	// (`Giveaway.look`): a change applies to the giveaways started after it.
	// No gateway-link handler.
	export interface GiveawayConfigSchema {
		/**
		 * "embed" (default): iHorizon's embed. "custom": the server's saved
		 * embeds below. "card": iHorizon's Components V2 card.
		 */
		style?: "embed" | "custom" | "card";
		/** Style "custom", giveaway running: `EMBED.{code}`, with variables (`GIVEAWAY_VARS`). Null = iHorizon's embed. */
		runningEmbedId?: string | null;
		/** Style "custom", giveaway over: same format. Null = iHorizon's embed. */
		endedEmbedId?: string | null;
	}

	// ---- Boost message (`{guildId}.GUILD.BOOST_MESSAGE`, table `json`) ----
	// Written by `/guildconfig set boost-message` (Administrator,
	// src/Interaction/SlashCommands/guildconfig/boostMessagePanel.ts) and the
	// dashboard; read on demand by src/Events/guildconfig/boostMessage.ts
	// (`guildMemberUpdate`, same boost detection as the boost logs:
	// src/core/modules/boostMessage.ts::boostChange). No gateway-link handler.
	//
	// Variables replaced in `message` and in the embed's strings
	// (`BOOST_MESSAGE_VARS`): {memberMention}, {memberUsername},
	// {memberCount}, {guildName}, {createdAt}, {accountCreationTimestamp}
	// (as in the welcomer), {boostCount} (`guild.premiumSubscriptionCount`)
	// and {boostTier} (`guild.premiumTier`, 0–3).
	export interface BoostMessageSide {
		/** Off unless true. */
		enabled?: boolean;
		/** Text channel (or announcement) where the message is posted, the member mentioned; null/absent = no channel post. */
		channelId?: string | null;
		/** Also (or only) send it to the member in DM. */
		dm?: boolean;
		/** Text with variables (≤ 2000); null/empty = the translated default text. */
		message?: string | null;
		/** `EMBED.{code}` (metas, same as the welcomer's joinEmbedId); null = no embed. */
		embedId?: string | null;
		/** Send the text (default true); false = embed only (ignored if there is no embed). */
		textEnabled?: boolean;
	}

	export interface BoostMessageSchema {
		/** Sent when a member starts boosting the server. */
		boost?: BoostMessageSide;
		/** Sent when a member stops boosting the server. */
		unboost?: BoostMessageSide;
	}

	// ---- Google Forms (`{guildId}.GUILD.GOOGLE_FORMS`, src/core/modules/googleForms.ts) ----
	// Written by the dashboard (module "Google Forms", owner or Administrator); an
	// Apps Script in the form posts each response to the gateway
	// (`POST /api/ihorizon/v1/forms/{guildId}/{linkId}`, HMAC-signed), which stores
	// it (table `google_forms`) and pushes `guild.form.submitted` to the bot
	// (types/gateway_link.d.ts). No secret here: managers read this document (the
	// secret lives in the gateway's own table).
	export interface GoogleFormLink {
		/** 8 characters [a-z0-9], generated by the gateway. */
		id: string;
		/** 1..64, shown on the card and in the dashboard. */
		name: string;
		enabled: boolean;
		/** Where the card is posted (null = no card). */
		channelId: string | null;
		/** Role given to the identified member (null = none). Kept = roleIds[0] for older readers. */
		roleId: string | null;
		/** Roles given to the identified member (10 at most; on acceptance in review mode). Wins over roleId. */
		roleIds?: string[];
		/** Exact question title whose answer is a Discord user id (17-20 digits) or a username. */
		memberQuestion: string | null;
		/**
		 * Applications: the role is given only when a reviewer accepts (buttons on the card, or the dashboard).
		 * Absent or false: the role is given at once, as before.
		 */
		review?: boolean;
		/** Who may accept or refuse, besides administrators and the owner (null = them only). */
		reviewerRoleId?: string | null;
		/** Given when an application is refused (null = nothing more). Kept = refusedRoleIds[0]. */
		refusedRoleId?: string | null;
		/** Roles given when an application is refused (10 at most). Wins over refusedRoleId. */
		refusedRoleIds?: string[];
		/** Private message to the applicant with the decision (and the refusal reason). Absent = true. */
		notifyApplicant?: boolean;
		/**
		 * Applicants refused automatically: user ids (17-20 digits, deduplicated, 200 at most). The server's
		 * blacklist (`BLACKLIST`) and the bot's (`blacklist` table) count too (googleForms.applicantBlacklisted):
		 * in review mode the application is refused at once, otherwise no role is given. Absent = empty.
		 */
		blacklist?: string[];
		createdBy: string;
		/** Unix ms. */
		createdAt: number;
		updatedAt: number;
	}

	export interface GoogleFormsConfig {
		/** 10 at most. */
		links: GoogleFormLink[];
	}

	// Equalizer APO configs of a server (/music apo panel,
	// `{guildId}.MUSIC_APO`): up to five, one applied by default through
	// Wavyzon's `apo` plugin filter. Older servers stored a single
	// `{ config, name, by, at }`; musicApoState.migrate() reads both.
	export interface MusicApoConfig {
		id: string;
		name: string;
		/** Equalizer APO text, at most 15 KiB / 50 command lines. */
		config: string;
		by: string;
		at: number;
		updatedBy?: string;
		updatedAt?: number;
		/** Frozen configs can be applied but not renamed, replaced or deleted. */
		frozen: { by: string; at: number } | null;
	}

	export interface MusicApoSchema {
		enabled: boolean;
		/** Id of the config applied by default, or null. */
		active: string | null;
		configs: MusicApoConfig[];
	}

	// Public community server listed on bot.ihorizon.org (`BOT.community.servers`).
	export interface CommunityServer {
		name: string;
		avatar: string | null;
		members: number;
	}

	// One played track (`{guildId}.MUSIC_HISTORY.tracks`, newest last,
	// capped). Read by the dashboard; /history keeps using embed/buffer.
	export interface MusicHistoryTrack {
		at: number;
		requesterId: string | null;
		title: string;
		author: string | null;
		uri: string | null;
		artworkUrl: string | null;
		duration: number | null;
		source: string | null;
	}

	export type TempRoleSchema = Record<
		string,
		[{ roleId: string; time: number }]
	>;
	export type TempbanSchema = Record<
		string,
		{ reason: string; time: number }
	>;

	export interface TTSData {
		enabled: boolean;
		voiceChannelId: string;
		textChannelId: string;
		embedMessageId: string;
		lang: string;
	}

	export interface DbTicketConfigurationObject {
		author: string;
		used: boolean;
		selection?: CaseList[];
		panelName: string;
		channel: string;
		messageID: string;
	}

	export interface StarboardConfigSchema {
		enabled: "yes" | "no";
		threshold: number;
		createThread: boolean;
		channel: string;
	}

	export interface SkullboardConfigSchema {
		enabled: "yes" | "no";
		threshold: number;
		createThread: boolean;
		channel: string;
	}

	export type StarboardDataSchema = Array<StarboardData>;

	export interface StarboardData {
		channelId: string;
		messageId: string;
		number: string;
		author: string;
	}

	interface BloggerBlogSchema {
		id: string;
		rss: string;
		channelId: string;
	}

	interface BloggerSchema {
		enabled: boolean;
		/** Custom message of a new article; absent = the default one, in the server's language. */
		message?: string;
		blogs: BloggerBlogSchema[];
		lastArticleNotified: BloggerLastNotifiedArticles[];
	}

	interface BloggerLastNotifiedArticles {
		blogId: string;
		articleId: string;
		timestamp: string;
	}

	/**
	 * One previous name. `at` is in Unix ms, null when unknown; `unknown` is
	 * an old entry stored without its type. Old histories hold strings until
	 * they are loaded: read them with src/core/modules/prevnamesHistory.ts.
	 */
	export type PrevnameEntry =
		| {
				type: "username" | "displayname" | "unknown";
				name: string;
				at: number | null;
		  }
		| {
				type: "nickname";
				name: string;
				at: number | null;
				guild: { id: string | null; name: string };
		  };

	/**
	 * `prevnames` table, keyed by user id, oldest first. HorizonGateway's
	 * public API serves it as is, in `data`.
	 */
	export type PrevnamesHistory = PrevnameEntry[];

	/**
	 * `lyrics` table, keyed by ISRC: lyrics served by the Wavyzon node
	 * (lyrics.ovh). An entry that does not match this shape is refetched.
	 */
	export interface LyricsCacheEntry {
		/** Entry format version. */
		v: 1;
		/** Unix ms of the lookup. */
		fetchedAt: number;
		/** The lyrics; null when none were found (checked again later). */
		text: string | null;
		/** Who provided them ("lyrics.ovh"). */
		provider?: string;
		/** Source of the track they were looked up for. */
		sourceName?: string;
		/**
		 * Timed lines (synced lyrics, LRCLIB through the node); [] for plain
		 * lyrics. Absent on entries written before synced lyrics: those are
		 * asked again once.
		 */
		lines?: LyricsLine[];
	}

	/** A synced lyrics line: from `start` to `end`, in ms of the track. */
	export interface LyricsLine {
		start: number;
		end: number;
		text: string;
	}

	// Slash command logs, table `slash_logs` (src/core/modules/slashLogStore.ts).
	// Read by HorizonGateway (owner-only explorer). Keys have no dot: in
	// HorizonDB the first key segment is the stored document, so each hour
	// and each shard is its own row, written by that shard only.
	//   h{YYYYMMDDHH}_s{shard} -> SlashLogEntry[]   (UTC hour, oldest first)
	//   d{YYYYMMDD}_s{shard}   -> SlashLogDayStats  (UTC day)
	//   shards                 -> SlashLogShards
	// Kept 90 days (SLASH_LOG_RETENTION_DAYS).
	export interface SlashLogEntry {
		/** Unix ms. */
		at: number;
		guildId: string;
		guildName: string;
		channelId: string;
		channelName: string;
		userId: string;
		username: string;
		/** Full path without options: "music play", "ping", context menu name. */
		command: string;
		/**
		 * Slash: `name:"value"` pairs, sanitized (sanitizeInteractionOptionValue).
		 * Prefix: the arguments as typed after the command, 500 chars at most.
		 */
		options: string;
		/** "chat" (slash), "user" / "message" (context menus), "prefix" (message command). */
		type: "chat" | "user" | "message" | "prefix";
	}

	export interface SlashLogDayStats {
		total: number;
		/** Per UTC hour, 24 entries. */
		hours: number[];
		commands: Record<string, number>;
		guilds: Record<string, number>;
		users: Record<string, number>;
		/** Last known names of the ids above. */
		guildNames: Record<string, string>;
		userNames: Record<string, string>;
	}

	/** Shard ids that wrote logs, with their last write (Unix ms). */
	export type SlashLogShards = Record<string, number>;

	// Anti-alt verification (`GUILD.VERIFY`, src/core/modules/verification.ts).
	// A member opens the verification page (HorizonGateway, verify.ihorizon.org
	// in production), logs in with Discord, and the gateway turns their address
	// into a print: HMAC-SHA256(gateway secret, server id + address, IPv6 /64).
	// The address itself is never stored nor sent to the bot. A print is tied
	// to one server and cannot be reversed without the gateway's secret: the
	// bot compares prints within the server only.

	/** What happens to a member who shares a print with another account. */
	export type VerifyAction =
		| "allow" // verified anyway (the log says so)
		| "hold" // no role: the staff decide from the log card
		| "kick"
		| "ban";

	export interface VerifyConfig {
		enabled?: boolean;
		/** Given once verified: required to turn the verification on. */
		roleId?: string | null;
		/** Taken away once verified (an "unverified" role), optional. */
		removeRoleId?: string | null;
		/** Where verifications are logged, with the staff's buttons. */
		logChannelId?: string | null;
		/** Another account of the server verified from the same address. Default "hold". */
		altAction?: VerifyAction;
		/** An account banned from the server verified from the same address. Default "ban". */
		evasionAction?: Exclude<VerifyAction, "allow">;
		/**
		 * Verified from a shared network (Tor, a VPN, iCloud Private Relay, a
		 * hosting company: VerifySubmittedEvent.network). Its address is shared
		 * by many people: the print is never compared nor kept. Default "refuse":
		 * the page asks to turn the VPN off and verify again.
		 */
		vpnAction?: "refuse" | "hold" | "allow";
		/** DM the member when the staff approve, kick or ban them. Default true. */
		notifyMember?: boolean;
		/** Days a print is kept, 30..365 (default 365), then erased by itself. */
		retentionDays?: number;
		/** The verification also saves the member for AuthRestore (Discord scope guilds.join). */
		authRestore?: boolean;
		/** Where the panel goes (/verify panel, the dashboard). */
		channelId?: string | null;
		/** The posted panel: written by the bot only. */
		panel?: { channelId: string; messageId: string } | null;
	}

	// Table `verify`, no dot in keys (a dot is a path):
	//   P_{guildId}_{print}    -> VerifyPrint (accounts verified with this print)
	//   M_{guildId}_{userId}   -> VerifyMember
	//   D_{guildId}_{YYYYMMDD} -> string[] (members verified that UTC day, never empty)
	//   I_{guildId}            -> VerifyIndex
	//   H_{guildId}            -> VerifyHeldIndex (members waiting for the staff)
	//   S_{guildId}            -> VerifyStats (daily counts, no id)
	// Written by the bot only. Older than retentionDays: erased at boot, once a
	// day and at the server's next verification; everything is erased when the
	// bot leaves it. Members can't erase it themselves (/verify forget: staff).
	// Every H_ / S_ write of a server goes through the same in-process queue as
	// the rest of the server's verification data (a server lives on one shard).

	export interface VerifyPrint {
		/** userId -> when they verified with it, and since when they are banned. */
		accounts: Record<string, { at: number; banned?: number }>;
	}

	export type VerifyStatus =
		| "verified"
		| "alt" // shares its print with another account
		| "evasion" // shares it with a banned account
		| "approved"; // the staff let an alt or an evader in

	export interface VerifyMember {
		print: string;
		/** Last verification (ms) and its UTC day (YYYYMMDD). */
		at: number;
		day: string;
		status: VerifyStatus;
		/** The other accounts it shared its print with, at that time. */
		matches: string[];
		/** The staff member who approved it. */
		approvedBy?: string;
		/** Other connections they verified from (20 at most, newest first), still compared. */
		older?: { print: string; at: number }[];
	}

	export interface VerifyIndex {
		/** UTC days (YYYYMMDD) with a D_ list, oldest first. */
		days: string[];
	}

	/** Why a member waits for the staff. */
	export type VerifyHoldReason =
		| "alt" // altAction "hold"
		| "evasion" // evasionAction "hold"
		| "role" // let in, but the verified role could not be given
		| "network" // vpnAction "hold"
		| "action_failed"; // altAction / evasionAction kick or ban the bot could not do

	/**
	 * A member held for the staff (/verify pending, the dashboard, the log
	 * card's buttons). Removed when decided (approve, kick, ban, any path), when
	 * the member leaves or is banned, is forgotten, verifies again with an
	 * outcome that lets them in or out (verified, kicked, banned: a VPN refusal
	 * keeps it), is older than retentionDays, or when the bot leaves the server.
	 */
	export interface VerifyHold {
		/** When it was held (ms), the latest verification that held it. */
		at: number;
		reason: VerifyHoldReason;
		/** The shared network it came from (reason "network", or "role" through one). */
		network?: "tor" | "vpn" | "relay" | "hosting";
		/** The other accounts sharing the print, 10 at most. */
		matches: string[];
		/** reason "role": why the role was not given (verification.ts RoleProblem). */
		roleProblem?:
			| "missing"
			| "unmanageable"
			| "dangerous"
			| "permission"
			| "position"
			| "failed";
		/** Log cards with the staff's buttons, 5 at most, newest last. */
		cards: { channelId: string; messageId: string }[];
		// Kept to draw the log cards again once decided (bot only, never sent to the dashboard):
		/** The card's title: the member's status then, or "network". */
		status?: VerifyStatus | "network";
		/** Those of `matches` that were banned then. */
		banned?: string[];
		/** The gateway saves the member for AuthRestore (a held member is, when it is linked). */
		authRestore?: boolean;
	}

	export interface VerifyHeldIndex {
		/** userId -> hold, 500 at most per server (the oldest go first). */
		members: Record<string, VerifyHold>;
	}

	/** What happened on one UTC day: counts only, never an id. */
	export interface VerifyStatsDay {
		/** Verifications let in (role given). */
		verified: number;
		/** Verifications held for the staff. */
		held: number;
		/** Kicked, automatically or by the staff. */
		kicked: number;
		/** Banned, automatically or by the staff. */
		banned: number;
		/** Refused for a shared network (vpnAction "refuse"). */
		vpn: number;
		/** Held members the staff let in. */
		approved: number;
	}

	export interface VerifyStats {
		/** YYYYMMDD (UTC) -> counts, the last 90 days. */
		days: Record<string, VerifyStatsDay>;
	}

	// Release DMs to the server owners, table `metas`
	// (src/core/modules/releaseNotifier.ts). `{v}` = the version, dots turned
	// into dashes (`2026-12-1`):
	//   newsletter_lock_{v}         -> one runner per version (NewsletterLock, in releaseNotifier.ts)
	//   newsletter_claim_{v}.{id}   -> true (claimed before the DM is sent)
	//   newsletter_fail_{v}.{id}    -> { code, at } (DMs closed: never retried)
	//   newsletter_bl.{id}          -> true (unsubscribed from these DMs)
	//   newsletter_status           -> NewsletterStatus (the dashboard's live view)
	//   deploy_status               -> DeployStatus (rolling-deploy watcher, hot-reload Tier 1)

	/**
	 * Live state of the production-branch deploy watcher (hot-reload Tier 1,
	 * guide/HOT_RELOAD_ROLLING_DEPLOY.md), written by the ShardingManager around
	 * a rolling restart. Read by the gateway for the dashboard (bot owners).
	 */
	export interface DeployStatus {
		state: "idle" | "deploying" | "ok" | "failed";
		/**
		 * How this deploy was applied: "soft" = in-process hot-swap, shards kept
		 * running (Tier 2, source mode only); "hard" = rolling shard respawn
		 * (Tier 1). Absent on deploys recorded before this field existed.
		 */
		mode?: "soft" | "hard";
		/** Short SHA before / after this deploy. */
		from: string | null;
		to: string | null;
		startedAt: number | null;
		finishedAt: number | null;
		durationMs: number | null;
		/** Shards respawned / total for this deploy. */
		shards: { respawned: number; total: number } | null;
		error: string | null;
		/** Recent deploys, most recent first. */
		history: DeployRun[];
	}

	export interface DeployRun {
		at: number;
		from: string;
		to: string;
		ok: boolean;
		durationMs: number;
		/** "soft" (in-process hot-swap) or "hard" (rolling respawn). */
		mode?: "soft" | "hard";
		error?: string;
	}

	export type NewsletterPhase =
		| "collecting" // reading the servers and their owners
		| "waiting-shards" // the other shards are still starting
		| "sending"
		| "backoff" // a transient error: waiting before the next DM
		| "finished"
		| "aborted"; // too many transient errors in a row: a later boot resumes

	export type NewsletterOutcome =
		| "sent"
		| "blocked" // DMs closed, bot blocked, unknown user
		| "transient" // 429, 5xx, network: retried on a later boot
		| "unsubscribed";

	export interface NewsletterRecentDm {
		at: number;
		userId: string;
		outcome: NewsletterOutcome;
		/** Discord error code or HTTP status of a failed DM. */
		code: string | null;
		/** Language of the DM and of its PDF. */
		lang: "en" | "fr" | null;
	}

	/** One start of the notifier, kept once it ends. */
	export interface NewsletterRun {
		version: string;
		startedAt: number;
		finishedAt: number;
		owners: number;
		queue: number;
		sent: number;
		failed: number;
		skipped: number;
		transient: number;
		unsubscribed: number;
		/** Owners still to DM by a later boot (transient errors included). */
		remaining: number;
		aborted: boolean;
	}

	/**
	 * The live state of the release DMs, written by the runner only (the
	 * process holding `newsletter_lock_{v}`), after each DM and each change of
	 * phase, and every minute while it runs. Read by the gateway for the
	 * dashboard (Settings › Release notes, bot owners).
	 */
	export interface NewsletterStatus {
		version: string;
		previous: string | null;
		/** Process id of the runner: another process never writes over a live one. */
		runner: string;
		phase: NewsletterPhase;
		/** First start of this version (kept across restarts). */
		startedAt: number;
		/** This start. */
		runStartedAt: number;
		updatedAt: number;
		finishedAt: number | null;
		guilds: number;
		/** Unique server owners. */
		owners: number;
		/** Owners already handled by an earlier start of this version. */
		alreadyDone: number;
		/** Owners this start goes through, and how many it went through. */
		queue: number;
		processed: number;
		sent: number;
		failed: number;
		/** Already handled meanwhile, or unsubscribed. */
		skipped: number;
		transient: number;
		unsubscribed: number;
		/** Estimated end of this start, at the notifier's pace. */
		etaAt: number | null;
		/** Time between two DMs (anti-spam pace). */
		paceMs: number;
		backoffUntil: number | null;
		shardWait: { attempt: number; max: number } | null;
		/** Languages whose changelog PDF is attached ("en", "fr"). */
		pdfs: string[];
		/** At the end: owners left for a later boot. */
		remaining: number | null;
		/** Newest first, 25 at most. */
		recent: NewsletterRecentDm[];
		/** Ended starts, newest first, 10 at most. */
		history: NewsletterRun[];
	}

	// Music library of each user, table `music_library`
	// (src/core/modules/musicLibrary.ts). Keys never hold a dot (a dot is a
	// path): `PL_{userId}`, `PT_{userId}_{playlistId}`,
	// `PP_{userId}_{playlistId}_{page}`, `FI_{userId}`, `FP_{userId}_{page}`,
	// `SHARE_{shareId}`.

	/** A track kept in a library: enough to play it again without a search. */
	export interface LibraryTrack {
		// `${sourceName}:${identifier}`: one track once in a list.
		key: string;
		// Lavalink encoded track (rebuilt with ManagerUtils.buildTrack).
		encoded: string;
		identifier: string;
		title: string;
		author: string;
		uri: string | null;
		artworkUrl: string | null;
		// ms (0 for a stream)
		duration: number;
		isStream: boolean;
		isSeekable: boolean;
		sourceName: string;
		isrc: string | null;
		// When it was added (Unix ms).
		at: number;
	}

	/** One playlist, as listed (its tracks: `PT_{userId}_{id}` and its pages). */
	export interface LibraryPlaylist {
		// 8 lowercase hex characters
		id: string;
		// 1 to 50 characters
		name: string;
		createdAt: number;
		updatedAt: number;
		// Up to 10000 tracks.
		count: number;
		// Total duration (ms, streams count 0).
		duration: number;
		// Artwork of its first track.
		cover: string | null;
		// Up to 4 different artworks of its first tracks (the cover mosaic);
		// filled on the next write, or by the first read of the library.
		covers?: string[];
		// Set while the playlist has a public link (`SHARE_{shareId}`).
		shareId?: string | null;
	}

	/**
	 * `SHARE_{shareId}` (12 letters and digits): a playlist shown publicly,
	 * read by HorizonGateway for `music.ihorizon.org/playlist/{shareId}`. It
	 * counts only while the playlist still holds the same `shareId`.
	 */
	export interface LibraryShare {
		userId: string;
		playlistId: string;
	}

	/** `PL_{userId}`: up to 20 playlists, in the user's order. */
	export interface LibraryPlaylists {
		playlists: LibraryPlaylist[];
	}

	/**
	 * `PT_{userId}_{playlistId}`: a playlist's tracks (up to 10000), in the
	 * playlist's order, in pages of up to 250 keys (40 pages at most); page n's
	 * tracks are `PP_{userId}_{playlistId}_{n}` (`LibraryTrack[]`, same order).
	 * A page in the middle may be empty (removals), never one at the end.
	 * Older form, still read: `PT_` is the `LibraryTrack[]` itself (up to 400),
	 * rewritten as pages by the next write.
	 */
	export interface LibraryPlaylistIndex {
		pages: string[][];
	}

	/**
	 * `FI_{userId}`: the liked tracks (up to 5000), oldest first, in pages of
	 * 250 keys; page n's tracks are `FP_{userId}_{n}`, in the same order.
	 */
	export interface LibraryFavoritesIndex {
		pages: string[][];
	}

	// Music resume, table `music_resume` (src/core/modules/musicResume.ts).
	// One document per guild, key `{guildId}`, no dot in the key. Written by
	// the bot while music is playing (throttled) and read once at boot to put
	// the music back after a bot restart (graceful or crash), for every active
	// session, not only H24/7. The bot is the only writer and reader; the
	// gateway and the dashboard never touch it, because `voice.token` is a
	// runtime secret of the live voice session.

	/** A track kept to resume a session: the same shape as a library track. */
	export type MusicResumeTrack = LibraryTrack;

	/** The music of one guild, captured to be put back after a restart. */
	export interface MusicResumeSchema {
		// Where iHorizon was playing.
		voiceChannelId: string;
		// Where the player posts its notices (null: the voice channel is used).
		textChannelId: string | null;
		// Legacy field, always null now: restore always re-opens the voice
		// connection from scratch (a restart invalidates the old token), so no
		// live voice token is kept here.
		voice: {
			sessionId: string;
			token: string;
			endpoint: string;
			channelId: string;
		} | null;
		// The track playing and its position (ms), caught up with `at` on boot.
		current: { track: MusicResumeTrack; positionMs: number } | null;
		// The upcoming tracks, encoded (2000 at most).
		queue: MusicResumeTrack[];
		// Lavalink volume, pause and loop mode.
		volume: number;
		paused: boolean;
		repeatMode: "off" | "track" | "queue";
		// When this checkpoint was taken (Unix ms): staleness and catch-up.
		at: number;
	}

	// Remembered text searches, table `music_search`
	// (src/core/modules/musicSearchCache.ts), shared by every shard. Keys
	// never hold a dot: `Q_{sha1(q + "|" + source)}` (a record) and
	// `B_{source}_{hex of the UTF-8 of q's first 2 characters}` (the fuzzy
	// index). No user id is stored.

	/** A track as the node returned it (rebuilt with ManagerUtils.buildTrack). */
	export interface MusicSearchTrack {
		encoded: string;
		info: {
			identifier: string;
			title: string;
			author: string;
			// ms
			length: number;
			artworkUrl: string | null;
			uri: string | null;
			sourceName: string;
			isSeekable: boolean;
			isStream: boolean;
			isrc: string | null;
		};
		pluginInfo: Record<string, unknown>;
	}

	/** `Q_…`: the answer to a normalized text query, trusted 14 days after `at`. */
	export interface MusicSearchRecord {
		// Normalized query (lowercase, NFKC, no punctuation or "(official video)").
		q: string;
		// Last raw query that saved it (≤ 200 characters).
		raw: string;
		// Search pipeline: "auto" (play) or "suggest" (autocomplete, dashboard).
		source: "auto" | "suggest";
		// First results (5 for "auto", 10 for "suggest").
		tracks: MusicSearchTrack[];
		loadType: "search" | "track";
		// When the node answered (Unix ms): the record expires 14 days later.
		at: number;
		// Times it answered instead of the node (counted at most once per
		// hour per shard).
		hits: number;
		// Last counted hit (Unix ms).
		lastHit?: number;
	}

	/** `B_…`: normalized queries sharing a prefix, most recently used first (≤ 500). */
	export interface MusicSearchBucket {
		entries: Array<{ q: string; at: number }>;
	}

	// Google Forms responses, table `google_forms` (written by the gateway in
	// this format, erased by the bot when it leaves the server:
	// src/core/modules/googleForms.ts::deleteGuildForms). Keys never hold a dot:
	// `S_{guildId}_{linkId}` (GoogleFormStats) and `R_{guildId}_{linkId}_{n}`
	// (a page of GoogleFormResponse). Test responses are never stored.

	export interface GoogleFormQuestionStats {
		/** "choice": MULTIPLE_CHOICE, CHECKBOX, LIST, SCALE, GRID…; "text": the rest. */
		kind: "choice" | "text";
		/** Responses that answered it. */
		answered: number;
		/** Choice questions: count per answer, 50 distinct answers at most (others summed under "…"). */
		counts?: Record<string, number>;
	}

	/**
	 * `V_{guildId}_{linkId}` = { [reviewId]: GoogleFormReview }: the applications of a link in review mode.
	 * Written by the BOT only (googleForms.ts: on a response, then on a decision — card buttons or the
	 * dashboard's `guild.form.review`); the gateway reads it for the dashboard. 500 entries at most (the oldest
	 * decided ones go first). Erased with the link's data when the bot leaves the server.
	 */
	export interface GoogleFormReview {
		/** Google's response id (GoogleFormResponse.responseId). */
		responseId: string;
		/** The applicant the bot identified, null if none. */
		memberId: string | null;
		status: "pending" | "accepted" | "refused";
		/** Unix ms: when the response came in. */
		at: number;
		decidedBy?: string;
		/** The reviewer's name on the server at the time (shown in the dashboard without a profile lookup). */
		decidedByName?: string;
		decidedAt?: number;
		/** Refusal reason (≤ 1000), sent to the applicant. */
		reason?: string | null;
		/** The card with the buttons, when one was posted. */
		channelId?: string | null;
		messageId?: string | null;
		/**
		 * Refused at once by the bot (decidedBy = the bot): the blacklist the applicant was on (the link's own
		 * list, the server's, the bot's). The applicant is never told why.
		 */
		blacklist?: "form" | "server" | "bot";
	}

	/** `S_{guildId}_{linkId}`. */
	export interface GoogleFormStats {
		total: number;
		/** Unix ms of the last response, null before the first one. */
		lastAt: number | null;
		/** Responses per UTC day (`YYYYMMDD`), last 90 days only. */
		byDay: Record<string, number>;
		/** Keyed by question title. */
		questions: Record<string, GoogleFormQuestionStats>;
		/** Last 200 responseIds (dedupe). */
		seen: string[];
		/** Keys of the response pages (`R_…`), newest first, 10 at most. */
		pages: string[];
		/**
		 * Submissions of this link the gateway refused, per reason (absent
		 * until the first one): link switched off, bad or expired signature
		 * (e.g. a script with an old secret), more than 60 per minute, body too
		 * big or malformed. Unknown links are not counted.
		 */
		refused?: Partial<
			Record<"disabled" | "signature" | "rateLimited" | "invalid", number>
		>;
		/** Unix ms of the last refused submission. */
		lastRefusedAt?: number;
		/**
		 * Unix ms of the last signed check sent by the script's `install()`
		 * (written by the gateway, read by the dashboard's setup steps; never a
		 * response, nothing is posted).
		 */
		installedAt?: number;
	}

	/** One stored response; a page `R_…` holds 50 at most, newest last, 90 days at most. */
	export interface GoogleFormResponse {
		/** Unix ms. */
		at: number;
		responseId: string;
		answers: Array<{ question: string; answer: string | string[] }>;
		/** The member the bot identified (ack of `guild.form.submitted`), else null. */
		memberId: string | null;
		/**
		 * "found" (memberId set), "not_found" (looked up, nobody matched),
		 * "no_question" (the link has no member question), "unknown" (no ack
		 * in time: bot offline, late or failing). Absent on older records.
		 */
		memberStatus?: "found" | "not_found" | "no_question" | "unknown";
		/**
		 * The applicant was on a blacklist (the link's own list, the server's,
		 * or iHorizon's global one). Written by the gateway from the submit
		 * ack's `autoRefused` (dash_gforms::set_member); read by the dashboard
		 * to list these responses apart. Absent (never `false`) otherwise.
		 */
		blacklisted?: boolean;
	}
}
