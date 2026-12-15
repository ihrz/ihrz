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

// A small fake server for the backup engine tests: roles, channels (with
// overwrites, threads and messages), emojis, stickers, bans, AutoMod rules,
// events and members, all in memory. Every change the engine makes is
// written to `journal`, in order, so a test can check what happened and
// when. Only what the engine reads is faked.

import { Collection } from "discord.js";

export const GUILD_ID = "1149857120345186304";
export const BOT_ID = "1000000000000000001";

let nextId = 2_000_000_000_000_000_000n;
export const newId = () => String(nextId++);

export interface FakeOverwrite {
	id: string;
	type: number;
	allow: { bitfield: bigint };
	deny: { bitfield: bigint };
}

export interface FakeMessage {
	id: string;
	author: { username: string; displayAvatarURL(): string };
	cleanContent: string;
	embeds: { toJSON(): unknown }[];
	attachments: Collection<string, { name: string; url: string }>;
	pinned: boolean;
	createdAt: Date;
}

export interface FakeRole {
	id: string;
	name: string;
	position: number;
	managed: boolean;
	editable: boolean;
	hoist: boolean;
	mentionable: boolean;
	permissions: { bitfield: bigint };
	colors: {
		primaryColor: number;
		secondaryColor: number | null;
		tertiaryColor: number | null;
	};
	unicodeEmoji: string | null;
	icon: string | null;
	iconURL(options?: unknown): string | null;
	edit(values: Record<string, unknown>): Promise<FakeRole>;
	delete(reason?: string): Promise<void>;
}

export interface FakeChannel {
	id: string;
	name: string;
	type: number;
	parentId: string | null;
	rawPosition: number;
	options: Record<string, unknown>;
	topic?: string | null;
	nsfw?: boolean;
	rateLimitPerUser?: number;
	bitrate?: number;
	userLimit?: number;
	rtcRegion?: string | null;
	videoQualityMode?: number | null;
	defaultAutoArchiveDuration?: number;
	defaultThreadRateLimitPerUser?: number;
	availableTags?: {
		name: string;
		moderated: boolean;
		emoji: { id: string | null; name: string | null } | null;
	}[];
	defaultSortOrder?: number | null;
	defaultForumLayout?: number;
	defaultReactionEmoji?: { id: string | null; name: string | null } | null;
	archived?: boolean;
	locked?: boolean;
	invitable?: boolean;
	autoArchiveDuration?: number;
	permissionOverwrites: {
		cache: Collection<string, FakeOverwrite>;
		set(list: unknown[], reason?: string): Promise<void>;
	};
	threads: {
		cache: Collection<string, FakeChannel>;
		create(options: Record<string, unknown>): Promise<FakeChannel>;
	};
	messages: {
		stored: FakeMessage[];
		pinned: string[];
		fail?: boolean;
		fetch(options: {
			limit: number;
			before?: string;
		}): Promise<Collection<string, FakeMessage>>;
		pin(id: string): Promise<void>;
	};
	webhooks: FakeWebhook[];
	createWebhook(options: Record<string, unknown>): Promise<FakeWebhook>;
	delete(reason?: string): Promise<void>;
	edit(options: Record<string, unknown>): Promise<FakeChannel>;
	setLocked(value: boolean): Promise<void>;
	setArchived(value: boolean): Promise<void>;
	isThread(): boolean;
}

export interface FakeWebhook {
	id: string;
	name: string;
	channelId: string;
	sent: Record<string, unknown>[];
	deleted: boolean;
	send(options: Record<string, unknown>): Promise<{ id: string }>;
	delete(reason?: string): Promise<void>;
}

export interface WorldOptions {
	features?: string[];
	premiumTier?: number;
	/** Channels Discord refuses to delete (community channels). */
	undeletable?: string[];
}

export function createWorld(options: WorldOptions = {}) {
	const journal: string[] = [];
	const log = (entry: string) => journal.push(entry);
	const undeletable = new Set(options.undeletable ?? []);

	const roles = new Collection<string, FakeRole>();
	const channels = new Collection<string, FakeChannel>();
	const emojis = new Collection<string, Record<string, unknown>>();
	const stickers = new Collection<string, Record<string, unknown>>();
	const bans = new Collection<
		string,
		{ user: { id: string }; reason: string | null }
	>();
	const rules = new Collection<string, Record<string, unknown>>();
	const events = new Collection<string, Record<string, unknown>>();
	const members = new Collection<string, Record<string, unknown>>();
	const guildWebhooks = new Collection<string, FakeWebhook>();

	function role(
		init: Partial<FakeRole> & { name: string; position: number }
	): FakeRole {
		const value: FakeRole = {
			id: init.id ?? newId(),
			managed: false,
			editable: true,
			hoist: false,
			mentionable: false,
			permissions: { bitfield: 0n },
			colors: {
				primaryColor: 0,
				secondaryColor: null,
				tertiaryColor: null
			},
			unicodeEmoji: null,
			icon: null,
			iconURL: () =>
				value.icon
					? `https://cdn.discordapp.com/role-icons/${value.id}/${value.icon}.png`
					: null,
			async edit(values) {
				log(
					`role.edit ${value.name}->${String(values.name ?? value.name)}`
				);
				applyRole(value, values);
				return value;
			},
			async delete() {
				log(`role.delete ${value.name}`);
				roles.delete(value.id);
			},
			...init
		};
		roles.set(value.id, value);
		return value;
	}

	function applyRole(target: FakeRole, values: Record<string, unknown>) {
		if (typeof values.name === "string") target.name = values.name;
		if (typeof values.hoist === "boolean") target.hoist = values.hoist;
		if (typeof values.mentionable === "boolean")
			target.mentionable = values.mentionable;
		if (typeof values.permissions === "bigint")
			target.permissions = { bitfield: values.permissions };
		const colors = values.colors as { primaryColor?: number } | undefined;
		if (colors && typeof colors.primaryColor === "number") {
			target.colors = {
				...target.colors,
				primaryColor: colors.primaryColor
			};
		}
		if (typeof values.unicodeEmoji === "string")
			target.unicodeEmoji = values.unicodeEmoji;
	}

	function webhookFor(channel: FakeChannel, name: string): FakeWebhook {
		const hook: FakeWebhook = {
			id: newId(),
			name,
			channelId: channel.id,
			sent: [],
			deleted: false,
			async send(payload) {
				hook.sent.push(payload);
				const target = payload.threadId
					? String(payload.threadId)
					: channel.id;
				log(`webhook.send ${target} ${String(payload.content ?? "")}`);
				return { id: newId() };
			},
			async delete() {
				hook.deleted = true;
				guildWebhooks.delete(hook.id);
				log(`webhook.delete ${channel.name}`);
			}
		};
		guildWebhooks.set(hook.id, hook);
		return hook;
	}

	function channel(
		init: Partial<FakeChannel> & { name: string; type: number }
	): FakeChannel {
		const value: FakeChannel = {
			id: init.id ?? newId(),
			parentId: null,
			rawPosition: channels.size,
			options: {},
			webhooks: [],
			permissionOverwrites: {
				cache: new Collection(),
				async set(list) {
					value.options.overwritesSet = list;
					log(`overwrites.set ${value.name}`);
				}
			},
			threads: {
				cache: new Collection(),
				async create(opts) {
					const thread = channel({
						name: String(opts.name),
						type: Number(opts.type ?? (value.type === 5 ? 10 : 11)),
						parentId: value.id,
						options: opts
					});
					value.threads.cache.set(thread.id, thread);
					log(`thread.create ${value.name}/${thread.name}`);
					return thread;
				}
			},
			messages: {
				stored: [],
				pinned: [],
				async fetch({ limit, before }) {
					if (value.messages.fail) throw new Error("Missing Access");
					const sorted = [...value.messages.stored].sort((a, b) =>
						BigInt(a.id) < BigInt(b.id) ? 1 : -1
					);
					const start = before
						? sorted.findIndex((m) => m.id === before) + 1
						: 0;
					return new Collection(
						sorted
							.slice(start, start + limit)
							.map((m) => [m.id, m] as const)
					);
				},
				async pin(id) {
					value.messages.pinned.push(id);
					log(`pin ${value.name}`);
				}
			},
			async createWebhook(opts) {
				const hook = webhookFor(value, String(opts.name));
				value.webhooks.push(hook);
				log(`webhook.create ${value.name}`);
				return hook;
			},
			async delete() {
				if (undeletable.has(value.id))
					throw new Error(
						"Cannot delete a channel required for community servers"
					);
				log(`channel.delete ${value.name}`);
				channels.delete(value.id);
			},
			async edit(opts) {
				log(
					`channel.edit ${value.name}->${String(opts.name ?? value.name)}`
				);
				if (typeof opts.name === "string") value.name = opts.name;
				if ("parent" in opts)
					value.parentId = (opts.parent as string | null) ?? null;
				return value;
			},
			async setLocked(locked) {
				value.locked = locked;
				log(`thread.lock ${value.name}`);
			},
			async setArchived(archived) {
				value.archived = archived;
				log(`thread.archive ${value.name}`);
			},
			isThread: () => [10, 11, 12].includes(value.type),
			...init
		};
		channels.set(value.id, value);
		return value;
	}

	const guild = {
		id: GUILD_ID,
		name: "Live Server",
		features: options.features ?? [],
		premiumTier: options.premiumTier ?? 0,
		verificationLevel: 1,
		explicitContentFilter: 0,
		defaultMessageNotifications: 0,
		description: null as string | null,
		preferredLocale: "en-US",
		premiumProgressBarEnabled: false,
		systemChannelFlags: { bitfield: 0 },
		systemChannelId: null as string | null,
		rulesChannelId: null as string | null,
		publicUpdatesChannelId: null as string | null,
		safetyAlertsChannelId: null as string | null,
		afkChannelId: null as string | null,
		afkTimeout: 300,
		widgetEnabled: false as boolean | null,
		widgetChannelId: null as string | null,
		icon: null as string | null,
		splash: null as string | null,
		banner: null as string | null,
		welcomeScreen: null as Record<string, unknown> | null,
		client: {
			user: {
				id: BOT_ID,
				displayAvatarURL: () =>
					"https://cdn.discordapp.com/avatars/bot.png"
			}
		},
		iconURL: () =>
			guild.icon
				? `https://cdn.discordapp.com/icons/${GUILD_ID}/${guild.icon}.webp?size=4096`
				: null,
		splashURL: () =>
			guild.splash
				? `https://cdn.discordapp.com/splashes/${GUILD_ID}/${guild.splash}.png?size=4096`
				: null,
		bannerURL: () =>
			guild.banner
				? `https://cdn.discordapp.com/banners/${GUILD_ID}/${guild.banner}.webp?size=4096`
				: null,
		async fetchWelcomeScreen() {
			if (!guild.welcomeScreen)
				throw new Error("Unknown Guild Welcome Screen");
			return guild.welcomeScreen;
		},
		roles: {
			cache: roles,
			async create(values: Record<string, unknown>) {
				const created = role({
					name: String(values.name),
					position: 1
				});
				// A new role goes right above @everyone: the others move up.
				for (const other of roles.values()) {
					if (other.id !== created.id && other.id !== GUILD_ID)
						other.position++;
				}
				applyRole(created, values);
				log(`role.create ${created.name}`);
				return created;
			},
			async fetch() {
				return roles;
			},
			async setPositions(changes: { role: string; position: number }[]) {
				for (const change of changes) {
					const target = roles.get(change.role);
					if (target) target.position = change.position;
				}
				log(
					`role.positions ${changes.map((c) => `${roles.get(c.role)?.name}:${c.position}`).join(",")}`
				);
			}
		},
		channels: {
			cache: channels,
			async create(opts: Record<string, unknown>) {
				const created = channel({
					name: String(opts.name),
					type: Number(opts.type ?? 0),
					parentId: (opts.parent as string | undefined) ?? null,
					options: opts
				});
				log(`channel.create ${created.name}`);
				return created;
			}
		},
		async fetchWebhooks() {
			return guildWebhooks;
		},
		emojis: {
			cache: emojis,
			async create(opts: Record<string, unknown>) {
				const created = {
					id: newId(),
					name: opts.name,
					attachment: opts.attachment
				};
				emojis.set(created.id, {
					...created,
					delete: async () => void emojis.delete(created.id)
				});
				log(`emoji.create ${String(opts.name)}`);
				return created;
			}
		},
		stickers: {
			async fetch() {
				return stickers;
			},
			async create(opts: Record<string, unknown>) {
				log(`sticker.create ${String(opts.name)}`);
				return { id: newId(), ...opts };
			}
		},
		bans: {
			async fetch(opts: { limit: number; after?: string }) {
				const sorted = [...bans.values()].sort((a, b) =>
					BigInt(a.user.id) < BigInt(b.user.id) ? -1 : 1
				);
				const start = opts.after
					? sorted.findIndex((b) => b.user.id === opts.after) + 1
					: 0;
				return new Collection(
					sorted
						.slice(start, start + opts.limit)
						.map((b) => [b.user.id, b] as const)
				);
			},
			async create(id: string, opts: { reason?: string }) {
				bans.set(id, { user: { id }, reason: opts.reason ?? null });
				log(`ban.create ${id} ${opts.reason ?? ""}`);
			},
			async remove(id: string) {
				bans.delete(id);
				log(`ban.remove ${id}`);
			}
		},
		autoModerationRules: {
			async fetch() {
				return rules;
			},
			async create(opts: Record<string, unknown>) {
				log(`automod.create ${String(opts.name)}`);
				return { id: newId(), ...opts };
			}
		},
		scheduledEvents: {
			async fetch() {
				return events;
			},
			async create(opts: Record<string, unknown>) {
				log(`event.create ${String(opts.name)}`);
				return { id: newId(), ...opts };
			}
		},
		members: {
			cache: members,
			async fetch(id?: string) {
				if (typeof id === "string") {
					const found = members.get(id);
					if (!found) throw new Error("Unknown Member");
					return found;
				}
				return members;
			}
		},
		setName: async (name: string) => void log(`setName ${name}`),
		setIcon: async (image: string | null) =>
			void log(`setIcon ${image ? image.slice(0, 22) : "null"}`),
		setSplash: async (image: string | null) =>
			void log(`setSplash ${image ? "image" : "null"}`),
		setBanner: async (image: string | null) =>
			void log(`setBanner ${image ? "image" : "null"}`),
		setVerificationLevel: async (level: number) =>
			void log(`setVerificationLevel ${level}`),
		setDefaultMessageNotifications: async (value: number) =>
			void log(`setDefaultMessageNotifications ${value}`),
		setExplicitContentFilter: async (value: number) =>
			void log(`setExplicitContentFilter ${value}`),
		edit: async (opts: Record<string, unknown>) =>
			void log(`edit description=${String(opts.description)}`),
		setPreferredLocale: async (locale: string) =>
			void log(`setPreferredLocale ${locale}`),
		setPremiumProgressBarEnabled: async (on: boolean) =>
			void log(`setPremiumProgressBarEnabled ${on}`),
		setSystemChannelFlags: async (flags: number) =>
			void log(`setSystemChannelFlags ${flags}`),
		setAFKChannel: async (id: string | null) =>
			void log(`setAFKChannel ${channels.get(id ?? "")?.name ?? "null"}`),
		setAFKTimeout: async (timeout: number) =>
			void log(`setAFKTimeout ${timeout}`),
		setWidgetSettings: async (opts: {
			enabled: boolean;
			channel: string | null;
		}) =>
			void log(
				`setWidgetSettings ${opts.enabled} ${channels.get(opts.channel ?? "")?.name ?? "null"}`
			),
		setSystemChannel: async (id: string | null) =>
			void log(
				`setSystemChannel ${channels.get(id ?? "")?.name ?? "null"}`
			),
		setRulesChannel: async (id: string) =>
			void log(`setRulesChannel ${channels.get(id)?.name}`),
		setPublicUpdatesChannel: async (id: string) =>
			void log(`setPublicUpdatesChannel ${channels.get(id)?.name}`),
		setSafetyAlertsChannel: async (id: string) =>
			void log(`setSafetyAlertsChannel ${channels.get(id)?.name}`),
		editWelcomeScreen: async (opts: {
			welcomeChannels: { channel: string }[];
		}) =>
			void log(
				`editWelcomeScreen ${opts.welcomeChannels.map((c) => channels.get(c.channel)?.name).join(",")}`
			)
	};

	const everyone = role({ id: GUILD_ID, name: "@everyone", position: 0 });

	function member(init: {
		id: string;
		username?: string;
		bot?: boolean;
		nickname?: string | null;
		roles?: FakeRole[];
		manageable?: boolean;
	}) {
		const held = new Collection<string, FakeRole>(
			[everyone, ...(init.roles ?? [])].map((r) => [r.id, r] as const)
		);
		const value = {
			id: init.id,
			user: {
				id: init.id,
				bot: init.bot ?? false,
				username: init.username ?? `user${init.id.slice(-3)}`,
				discriminator: "0",
				avatarURL: () => null
			},
			joinedTimestamp: 1_704_067_200_000,
			nickname: init.nickname ?? null,
			manageable: init.manageable ?? true,
			roles: {
				cache: held,
				async set(ids: string[]) {
					held.clear();
					held.set(everyone.id, everyone);
					for (const id of ids) {
						const r = roles.get(id);
						if (r) held.set(id, r);
					}
					log(
						`member.roles ${init.id} ${ids.map((id) => roles.get(id)?.name).join(",")}`
					);
				}
			},
			async setNickname(nickname: string | null) {
				value.nickname = nickname;
				log(`member.nickname ${init.id} ${nickname}`);
			}
		};
		members.set(init.id, value);
		return value;
	}

	function message(init: {
		id: string;
		username?: string;
		content?: string;
		pinned?: boolean;
		files?: { name: string; url: string }[];
		embeds?: unknown[];
	}): FakeMessage {
		return {
			id: init.id,
			author: {
				username: init.username ?? "mothlight",
				displayAvatarURL: () =>
					"https://cdn.discordapp.com/avatars/1/a.webp"
			},
			cleanContent: init.content ?? "",
			embeds: (init.embeds ?? []).map((e) => ({ toJSON: () => e })),
			attachments: new Collection(
				(init.files ?? []).map((f, i) => [String(i), f] as const)
			),
			pinned: init.pinned ?? false,
			createdAt: new Date(
				Number((BigInt(init.id) >> 22n) + 1_420_070_400_000n)
			)
		};
	}

	function overwrite(
		id: string,
		type: number,
		allow: bigint,
		deny: bigint
	): FakeOverwrite {
		return {
			id,
			type,
			allow: { bitfield: allow },
			deny: { bitfield: deny }
		};
	}

	return {
		guild,
		journal,
		roles,
		channels,
		emojis,
		stickers,
		bans,
		rules,
		events,
		members,
		guildWebhooks,
		everyone,
		role,
		channel,
		member,
		message,
		overwrite,
		/** Entries of the journal starting with `prefix`. */
		calls: (prefix: string) =>
			journal.filter((entry) => entry.startsWith(prefix)),
		/** Index of the first journal entry starting with `prefix` (-1 if none). */
		first: (prefix: string) =>
			journal.findIndex((entry) => entry.startsWith(prefix))
	};
}

export type World = ReturnType<typeof createWorld>;

/**
 * A table like the bot's: a dotted key is a path into the stored JSON
 * (`set("A.b", v)` writes field `b` of row `A`), `all()` lists the rows.
 */
export function pathTable() {
	const rows = new Map<string, unknown>();
	const walk = (key: string) => key.split(".");
	return {
		rows,
		async get(key: string) {
			const [row, ...path] = walk(key);
			let value: unknown = rows.get(row);
			for (const part of path) {
				if (!value || typeof value !== "object") return undefined;
				value = (value as Record<string, unknown>)[part];
			}
			return value === undefined ? undefined : structuredClone(value);
		},
		async set(key: string, value: unknown) {
			const [row, ...path] = walk(key);
			if (!path.length) {
				rows.set(row, structuredClone(value));
				return;
			}
			const root = (rows.get(row) as Record<string, unknown>) ?? {};
			let node = root;
			for (const part of path.slice(0, -1)) {
				node[part] ??= {};
				node = node[part] as Record<string, unknown>;
			}
			node[path[path.length - 1]] = structuredClone(value);
			rows.set(row, root);
		},
		async delete(key: string) {
			const [row, ...path] = walk(key);
			if (!path.length) {
				rows.delete(row);
				return;
			}
			let node = rows.get(row) as Record<string, unknown> | undefined;
			for (const part of path.slice(0, -1)) {
				node = node?.[part] as Record<string, unknown> | undefined;
			}
			if (node) delete node[path[path.length - 1]];
		},
		async has(key: string) {
			return (await this.get(key)) !== undefined;
		},
		async all() {
			return [...rows].map(([id, value]) => ({ id, value }));
		}
	};
}

/** A downloader that answers from a map of URL to bytes (null for the rest). */
export function fakeDownload(files: Record<string, Buffer> = {}) {
	const asked: string[] = [];
	const fn = async (url: string) => {
		asked.push(url);
		return files[url] ?? null;
	};
	return Object.assign(fn, { asked });
}

/** 1x1 PNG. */
export const PNG = Buffer.from(
	"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
	"base64"
);
/** Smallest GIF header. */
export const GIF = Buffer.from(
	"R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
	"base64"
);
