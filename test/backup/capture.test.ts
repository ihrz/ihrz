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

import { describe, expect, test } from "bun:test";
import { Collection } from "discord.js";

import { BACKUP_COMPONENTS } from "../../src/core/backup/src/components.ts";
import { captureGuild } from "../../src/core/backup/src/capture/guild.ts";
import { normalizeDocument } from "../../src/core/backup/src/format.ts";
import { createWorld, fakeDownload, GIF, PNG, newId } from "./world.ts";

const USER = "412345678901234567";

function emoji(id: string, name: string, animated: boolean) {
	return {
		id,
		name,
		animated,
		imageURL: (o: { extension: string; size?: number }) =>
			`https://cdn.discordapp.com/emojis/${id}.${o.extension}${o.size ? `?size=${o.size}` : ""}`
	};
}

/** A Community server with one of everything. */
function server() {
	const w = createWorld({ features: ["COMMUNITY"] });
	const { guild } = w;
	guild.name = "Lantern Hollow";
	guild.verificationLevel = 2;
	guild.explicitContentFilter = 2;
	guild.defaultMessageNotifications = 1;
	guild.description = "A cozy server.";
	guild.premiumProgressBarEnabled = true;
	guild.systemChannelFlags = { bitfield: 5 };
	guild.icon = "abc";
	guild.banner = "def";

	w.everyone.permissions = { bitfield: 1071698660929n };
	const lamp = w.role({
		name: "Lamplighters",
		position: 3,
		permissions: { bitfield: 1099511627775n },
		hoist: true
	});
	lamp.colors = {
		primaryColor: 0xf5a623,
		secondaryColor: 16766720,
		tertiaryColor: null
	};
	lamp.icon = "iconhash";
	const muted = w.role({ name: "Muted", position: 2 });
	const members = w.role({
		name: "Members",
		position: 1,
		unicodeEmoji: "🌙"
	});
	const bot = w.role({ name: "iHorizon", position: 4, managed: true });

	const info = w.channel({ name: "Information", type: 4, rawPosition: 0 });
	const staff = w.channel({ name: "Staff", type: 4, rawPosition: 5 });
	const rules = w.channel({
		name: "rules",
		type: 0,
		parentId: info.id,
		rawPosition: 2,
		topic: "Read this.",
		nsfw: false,
		rateLimitPerUser: 0,
		defaultAutoArchiveDuration: 1440
	});
	const news = w.channel({
		name: "announcements",
		type: 5,
		parentId: info.id,
		rawPosition: 1,
		topic: null,
		nsfw: false,
		rateLimitPerUser: 0
	});
	const forum = w.channel({
		name: "help-desk",
		type: 15,
		parentId: info.id,
		rawPosition: 3,
		topic: "One post per problem.",
		nsfw: false,
		rateLimitPerUser: 0,
		availableTags: [
			{
				name: "Solved",
				moderated: true,
				emoji: { id: null, name: "✅" }
			},
			{ name: "Bug", moderated: false, emoji: { id: "555", name: "bug" } }
		],
		defaultSortOrder: 0,
		defaultForumLayout: 1,
		defaultReactionEmoji: { id: null, name: "👍" },
		defaultThreadRateLimitPerUser: 0
	});
	const modlog = w.channel({
		name: "mod-log",
		type: 0,
		parentId: staff.id,
		rawPosition: 6,
		topic: null,
		nsfw: false,
		rateLimitPerUser: 0
	});
	const lounge = w.channel({
		name: "Lounge",
		type: 2,
		rawPosition: 9,
		bitrate: 64000,
		userLimit: 0,
		rtcRegion: null,
		videoQualityMode: 1,
		nsfw: false,
		rateLimitPerUser: 0
	});
	w.channel({
		name: "Town Hall",
		type: 13,
		rawPosition: 8,
		bitrate: 64000,
		userLimit: 10000,
		rtcRegion: "rotterdam",
		videoQualityMode: null,
		nsfw: false,
		rateLimitPerUser: 0
	});
	w.channel({ name: "directory", type: 14, rawPosition: 10 });

	guild.rulesChannelId = rules.id;
	guild.systemChannelId = news.id;
	guild.afkChannelId = lounge.id;
	guild.afkTimeout = 900;
	guild.widgetEnabled = true;
	guild.widgetChannelId = rules.id;
	guild.welcomeScreen = {
		enabled: true,
		description: "Pull up a chair.",
		welcomeChannels: new Collection([
			[
				"1",
				{
					channelId: rules.id,
					description: "Start here",
					emoji: { id: null, name: "📜" }
				}
			],
			[
				"2",
				{
					channelId: news.id,
					description: "",
					emoji: { id: "77", name: "custom" }
				}
			]
		])
	};

	rules.permissionOverwrites.cache.set(
		w.everyone.id,
		w.overwrite(w.everyone.id, 0, 1024n, 2048n)
	);
	rules.permissionOverwrites.cache.set(USER, w.overwrite(USER, 1, 0n, 3072n));
	rules.permissionOverwrites.cache.set("999", w.overwrite("999", 0, 1n, 0n));
	rules.permissionOverwrites.cache.set(
		bot.id,
		w.overwrite(bot.id, 0, 8n, 0n)
	);
	info.permissionOverwrites.cache.set(
		lamp.id,
		w.overwrite(lamp.id, 0, 2048n, 0n)
	);

	rules.messages.stored = [
		w.message({
			id: "1180000000000000001",
			content: "first",
			pinned: true
		}),
		w.message({
			id: "1180000000000000003",
			content: "third",
			embeds: [{ type: "rich", title: "T" }]
		}),
		w.message({
			id: "1180000000000000002",
			content: "",
			files: [
				{
					name: "poster.png",
					url: "https://cdn.discordapp.com/attachments/1/2/poster.png"
				}
			]
		})
	];
	const secret = w.channel({
		name: "Appeal 42",
		type: 12,
		parentId: rules.id,
		archived: true,
		locked: true,
		invitable: false,
		autoArchiveDuration: 1440,
		rateLimitPerUser: 0
	});
	secret.messages.stored = [
		w.message({ id: "1180000000000000010", content: "appeal" })
	];
	rules.threads.cache.set(secret.id, secret);
	const post = w.channel({
		name: "Bot not responding",
		type: 11,
		parentId: forum.id,
		archived: false,
		locked: false,
		autoArchiveDuration: 4320,
		rateLimitPerUser: 0
	});
	post.messages.stored = [
		w.message({ id: "1180000000000000020", content: "help" })
	];
	forum.threads.cache.set(post.id, post);

	w.emojis.set("11", emoji("11", "lantern", false));
	w.emojis.set("12", emoji("12", "wave", true));
	w.stickers.set("21", {
		id: "21",
		name: "Moth",
		description: "Our mascot",
		tags: "butterfly",
		format: 1,
		url: "https://media.discordapp.net/stickers/21.png"
	});
	w.stickers.set("22", {
		id: "22",
		name: "Lottie",
		description: null,
		tags: "",
		format: 3,
		url: "https://media.discordapp.net/stickers/22.json"
	});
	w.bans.set("1101934460837425152", {
		user: { id: "1101934460837425152" },
		reason: "Raid account"
	});
	w.bans.set("998877665544332211", {
		user: { id: "998877665544332211" },
		reason: null
	});
	w.rules.set("31", {
		id: "31",
		name: "Block invite links",
		eventType: 1,
		triggerType: 1,
		triggerMetadata: {
			keywordFilter: ["*discord.gg/*"],
			regexPatterns: [],
			presets: [],
			allowList: [],
			mentionTotalLimit: null,
			mentionRaidProtectionEnabled: false
		},
		actions: [
			{
				type: 2,
				metadata: {
					channelId: modlog.id,
					durationSeconds: null,
					customMessage: null
				}
			}
		],
		enabled: true,
		exemptRoles: new Collection([
			[lamp.id, lamp],
			["404", undefined]
		]),
		exemptChannels: new Collection([[news.id, news]])
	});
	w.events.set("41", {
		id: "41",
		name: "Movie night",
		description: null,
		scheduledStartTimestamp: 4_102_444_800_000,
		scheduledEndTimestamp: null,
		entityType: 2,
		privacyLevel: 2,
		channelId: lounge.id,
		entityMetadata: null
	});
	w.member({
		id: USER,
		username: "ember.fox",
		nickname: "Ember",
		roles: [members, bot]
	});
	w.member({ id: "500000000000000005", username: "somebot", bot: true });

	const files = fakeDownload({
		"https://cdn.discordapp.com/icons/1149857120345186304/abc.webp?size=4096":
			PNG,
		[`https://cdn.discordapp.com/role-icons/${lamp.id}/iconhash.png`]: PNG,
		"https://cdn.discordapp.com/emojis/11.webp?size=4096": PNG,
		"https://cdn.discordapp.com/emojis/12.gif": GIF,
		"https://media.discordapp.net/stickers/21.png": PNG
	});
	return { w, files, rules, forum, secret, muted };
}

const deps = (download: ReturnType<typeof fakeDownload>) => ({
	download,
	now: () => 1_796_983_200_000
});

describe("capturing a server", () => {
	test("produces the documented format 2 document", async () => {
		const { w, files } = server();
		const doc = await captureGuild(
			w.guild as never,
			{
				components: [...BACKUP_COMPONENTS],
				backupID: "1580886864691200000"
			},
			deps(files)
		);

		expect(doc.version).toBe(2);
		expect(doc.id).toBe("1580886864691200000");
		expect(doc.guildID).toBe(w.guild.id);
		expect(doc.createdTimestamp).toBe(1_796_983_200_000);
		expect(doc.components).toEqual([...BACKUP_COMPONENTS]);
		expect(doc.incomplete).toEqual([]);
		expect(doc.name).toBe("Lantern Hollow");
		expect([
			doc.verificationLevel,
			doc.explicitContentFilter,
			doc.defaultMessageNotifications
		]).toEqual([2, 2, 1]);

		// Settings: channels by name, images as URL plus bytes.
		expect(doc.afk).toEqual({ name: "Lounge", timeout: 900 });
		expect(doc.widget).toEqual({ enabled: true, channel: "rules" });
		expect(doc.systemChannel).toBe("announcements");
		expect(doc.rulesChannel).toBe("rules");
		expect(doc.publicUpdatesChannel).toBeNull();
		expect(doc.systemChannelFlags).toBe(5);
		expect(doc.description).toBe("A cozy server.");
		expect(doc.iconBase64).toBe(PNG.toString("base64"));
		expect(doc.bannerURL).toContain("def");
		expect(doc.bannerBase64).toBeUndefined();
		expect(doc.welcomeScreen).toEqual({
			enabled: true,
			description: "Pull up a chair.",
			channels: [
				{ channel: "rules", description: "Start here", emoji: "📜" },
				{ channel: "announcements", description: "", emoji: null }
			]
		});

		// Roles: highest first, managed left out, @everyone last, decimal permissions.
		expect(doc.roles.map((r) => r.name)).toEqual([
			"Lamplighters",
			"Muted",
			"Members",
			"@everyone"
		]);
		expect(doc.roles[0]).toEqual({
			name: "Lamplighters",
			color: "#f5a623",
			colors: {
				primaryColor: 0xf5a623,
				secondaryColor: 16766720,
				tertiaryColor: null
			},
			hoist: true,
			permissions: "1099511627775",
			mentionable: false,
			position: 3,
			isEveryone: false,
			unicodeEmoji: null,
			iconBase64: PNG.toString("base64")
		});
		expect(doc.roles[2].unicodeEmoji).toBe("🌙");
		expect(doc.roles[3]).toMatchObject({
			isEveryone: true,
			permissions: "1071698660929",
			color: "#000000"
		});
		expect("iconBase64" in doc.roles[1]).toBe(false);

		// Channel tree: categories by position, children by position, others last.
		expect(doc.channels.categories.map((c) => c.name)).toEqual([
			"Information",
			"Staff"
		]);
		const [information, staff] = doc.channels.categories;
		expect(information.permissions).toEqual([
			{ roleName: "Lamplighters", allow: "2048", deny: "0" }
		]);
		expect(information.children.map((c) => c.name)).toEqual([
			"announcements",
			"rules",
			"help-desk"
		]);
		expect(staff.children.map((c) => [c.name, c.parent])).toEqual([
			["mod-log", "Staff"]
		]);
		expect(doc.channels.others.map((c) => [c.name, c.type])).toEqual([
			["Town Hall", 13],
			["Lounge", 2],
			["directory", 2]
		]);

		const rules = information.children[1] as unknown as Record<
			string,
			unknown
		> & {
			messages: { content: string }[];
			threads: Record<string, unknown>[];
		};
		expect(rules.communityRole).toBe("rules");
		expect(rules.isNews).toBe(false);
		expect(rules.parent).toBe("Information");
		expect(rules.permissions).toEqual([
			{ roleName: "@everyone", allow: "1024", deny: "2048" },
			{ roleName: "", userId: USER, allow: "0", deny: "3072" },
			{ roleName: "iHorizon", allow: "8", deny: "0" }
		]);
		// Newest first.
		expect(rules.messages.map((m) => m.content)).toEqual([
			"third",
			"",
			"first"
		]);
		expect(rules.messages[1]).toMatchObject({
			files: [
				{
					name: "poster.png",
					attachment:
						"https://cdn.discordapp.com/attachments/1/2/poster.png"
				}
			]
		});
		expect(rules.messages[2]).toMatchObject({
			pinned: true,
			username: "mothlight"
		});
		expect(
			(rules.messages[2] as unknown as { sentAt: string }).sentAt
		).toMatch(/^\d{4}-\d\d-\d\dT.*Z$/);
		expect(rules.messages[0]).toMatchObject({
			embeds: [{ type: "rich", title: "T" }]
		});
		expect(rules.threads).toEqual([
			{
				type: 12,
				name: "Appeal 42",
				archived: true,
				autoArchiveDuration: 1440,
				locked: true,
				invitable: false,
				rateLimitPerUser: 0,
				messages: [expect.objectContaining({ content: "appeal" })]
			}
		]);
		expect(information.children[0]).toMatchObject({
			type: 5,
			isNews: true
		});

		const forum = information.children[2] as unknown as Record<
			string,
			unknown
		>;
		expect(forum.messages).toEqual([]);
		expect(forum.forum).toEqual({
			availableTags: [
				{ name: "Solved", moderated: true, emojiName: "✅" },
				{ name: "Bug", moderated: false, emojiName: null }
			],
			defaultSortOrder: 0,
			defaultForumLayout: 1,
			defaultReaction: "👍"
		});
		expect(
			(forum.threads as { messages: unknown[] }[])[0].messages
		).toHaveLength(1);

		expect(doc.channels.others[1]).toEqual({
			type: 2,
			name: "Lounge",
			bitrate: 64000,
			userLimit: 0,
			parent: null,
			permissions: [],
			rtcRegion: null,
			videoQualityMode: 1,
			nsfw: false,
			rateLimitPerUser: 0
		});

		// The other parts.
		// In Discord's order (by user id).
		expect(doc.bans).toEqual([
			{ id: "998877665544332211", reason: null },
			{ id: "1101934460837425152", reason: "Raid account" }
		]);
		expect(doc.stickers).toEqual([
			{
				name: "Moth",
				description: "Our mascot",
				tags: "butterfly",
				format: 1,
				base64: PNG.toString("base64")
			}
		]);
		expect(doc.automod[0]).toMatchObject({
			name: "Block invite links",
			actions: [
				{
					type: 2,
					channel: "mod-log",
					durationSeconds: null,
					customMessage: null
				}
			],
			exemptRoles: ["Lamplighters"],
			exemptChannels: ["announcements"]
		});
		expect(doc.automod[0].triggerMetadata).toEqual({
			keywordFilter: ["*discord.gg/*"],
			regexPatterns: [],
			presets: [],
			allowList: [],
			mentionTotalLimit: null,
			mentionRaidProtectionEnabled: false
		});
		expect(doc.events).toEqual([
			{
				name: "Movie night",
				description: null,
				start: 4_102_444_800_000,
				end: null,
				entityType: 2,
				privacyLevel: 2,
				channel: "Lounge",
				location: null
			}
		]);
		expect(doc.members).toEqual([
			{
				userId: USER,
				username: "ember.fox",
				discriminator: "0",
				avatarUrl: null,
				joinedTimestamp: 1_704_067_200_000,
				nickname: "Ember",
				roles: ["Members"],
				bot: false
			}
		]);
		// What the capture writes reads back unchanged.
		expect(normalizeDocument(JSON.parse(JSON.stringify(doc)))).toEqual(
			JSON.parse(JSON.stringify(doc))
		);
	});

	test("animated emojis are kept animated (GIF), static ones as WebP", async () => {
		const { w, files } = server();
		const doc = await captureGuild(
			w.guild as never,
			{ components: ["emojis"] },
			deps(files)
		);
		expect(files.asked).toContain(
			"https://cdn.discordapp.com/emojis/12.gif"
		);
		expect(files.asked).toContain(
			"https://cdn.discordapp.com/emojis/11.webp?size=4096"
		);
		expect(doc.emojis).toEqual([
			{ name: "lantern", base64: PNG.toString("base64") },
			{ name: "wave", base64: GIF.toString("base64") }
		]);
	});

	test("an emoji that cannot be downloaded keeps its URL", async () => {
		const { w } = server();
		const doc = await captureGuild(
			w.guild as never,
			{ components: ["emojis"] },
			deps(fakeDownload())
		);
		expect(doc.emojis[1]).toEqual({
			name: "wave",
			url: "https://cdn.discordapp.com/emojis/12.gif"
		});
		expect(doc.components).toEqual(["emojis"]);
	});

	test("a sticker that cannot be read fails the whole part", async () => {
		const { w } = server();
		const doc = await captureGuild(
			w.guild as never,
			{ components: ["stickers", "bans"] },
			deps(fakeDownload())
		);
		expect(doc.components).toEqual(["bans"]);
		expect(doc.incomplete).toEqual(["stickers"]);
		expect(doc.stickers).toEqual([]);
	});

	test("permissions alone still read the tree, with overwrites", async () => {
		const { w, files } = server();
		const doc = await captureGuild(
			w.guild as never,
			{ components: ["permissions"] },
			deps(files)
		);
		expect(doc.components).toEqual(["permissions"]);
		expect(doc.channels.categories[0].children[1].permissions).toHaveLength(
			3
		);
		expect(
			(doc.channels.categories[0].children[1] as { messages: unknown[] })
				.messages
		).toEqual([]);
	});

	test("channels without permissions keep empty overwrite lists", async () => {
		const { w, files } = server();
		const doc = await captureGuild(
			w.guild as never,
			{ components: ["channels"] },
			deps(files)
		);
		expect(
			doc.channels.categories.every((c) => c.permissions.length === 0)
		).toBe(true);
		expect(
			doc.channels.categories[0].children.every(
				(c) => c.permissions.length === 0
			)
		).toBe(true);
		// Messages were not asked for.
		expect(
			(doc.channels.categories[0].children[1] as { messages: unknown[] })
				.messages
		).toEqual([]);
		// Settings were not asked for: their keys stay out.
		expect("systemChannel" in doc).toBe(false);
		expect(doc.afk).toBeNull();
	});

	test("unreadable messages fail only the messages part", async () => {
		const { w, files, rules } = server();
		rules.messages.fail = true;
		const doc = await captureGuild(
			w.guild as never,
			{ components: ["messages"] },
			deps(files)
		);
		expect(doc.components).toEqual(["channels"]);
		expect(doc.incomplete).toEqual(["messages"]);
		expect(
			doc.channels.categories[0].children.map((c) => c.name)
		).toContain("rules");
	});

	test("messages are capped per channel, newest kept", async () => {
		const { w, files, rules } = server();
		rules.messages.stored = Array.from({ length: 7 }, (_, i) =>
			w.message({
				id: String(1180000000000000100n + BigInt(i)),
				content: `m${i}`
			})
		);
		const doc = await captureGuild(
			w.guild as never,
			{ components: ["messages"], maxMessagesPerChannel: 3 },
			deps(files)
		);
		const stored = doc.channels.categories[0].children[1] as {
			messages: { content: string }[];
		};
		expect(stored.messages.map((m) => m.content)).toEqual([
			"m6",
			"m5",
			"m4"
		]);
	});

	test("more than one page of bans is read", async () => {
		const { w } = server();
		w.bans.clear();
		for (let i = 0; i < 1500; i++) {
			const id = String(1_000_000_000_000_000_000n + BigInt(i));
			w.bans.set(id, { user: { id }, reason: null });
		}
		const doc = await captureGuild(
			w.guild as never,
			{ components: ["bans"] },
			deps(fakeDownload())
		);
		expect(doc.bans).toHaveLength(1500);
	});

	test("a fresh id is a decimal snowflake", async () => {
		const { w } = server();
		const doc = await captureGuild(
			w.guild as never,
			{ components: ["bans"] },
			deps(fakeDownload())
		);
		expect(doc.id).toMatch(/^\d{17,20}$/);
		expect(newId()).toMatch(/^\d+$/);
	});
});
