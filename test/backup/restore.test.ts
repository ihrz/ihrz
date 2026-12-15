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

import { normalizeDocument } from "../../src/core/backup/src/format.ts";
import { makeDownload } from "../../src/core/backup/src/media.ts";
import { roleValues } from "../../src/core/backup/src/restore/roles.ts";
import {
	RESTORE_STAGES,
	restoreDocument,
	type RestoreOptions
} from "../../src/core/backup/src/restore/run.ts";
import { forkEra, formatTwo, npmEra, vendoredEra } from "./fixtures.ts";
import { createWorld, fakeDownload, PNG, type World } from "./world.ts";

const NOW = 1_796_983_200_000;
const ALL_FEATURES = [
	"COMMUNITY",
	"BANNER",
	"INVITE_SPLASH",
	"ROLE_ICONS",
	"ENHANCED_ROLE_COLORS"
];

function restore(
	w: World,
	stored: unknown,
	options: RestoreOptions = {},
	download = fakeDownload()
) {
	return restoreDocument(
		w.guild as never,
		normalizeDocument(stored),
		options,
		{
			download,
			now: () => NOW
		}
	);
}

/** A live Community server about to receive the format 2 fixture. */
function communityServer() {
	const LIVE_RULES = "1300000000000000001";
	const w = createWorld({
		features: ALL_FEATURES,
		undeletable: [LIVE_RULES]
	});
	const members = w.role({ name: "Members", position: 1 });
	const extra = w.role({ name: "Extra", position: 2 });
	const booster = w.role({
		name: "Server Booster",
		position: 3,
		managed: true
	});
	w.role({ name: "iHorizon", position: 6, managed: true });
	const oldChat = w.channel({ name: "old-chat", type: 0 });
	const liveRules = w.channel({
		id: LIVE_RULES,
		name: "rules-live",
		type: 0
	});
	w.guild.rulesChannelId = liveRules.id;
	const moth = w.member({
		id: "301234567890123456",
		roles: [booster],
		nickname: null
	});
	return { w, members, extra, booster, oldChat, liveRules, moth };
}

describe("restore stages", () => {
	test("run in the documented order", () => {
		expect(RESTORE_STAGES.map((stage) => stage.part)).toEqual([
			"settings",
			"roles",
			"channels",
			"permissions",
			"settings",
			"emojis",
			"stickers",
			"bans",
			"automod",
			"events",
			"members"
		]);
	});

	test("a full restore clears first, then follows the stage order", async () => {
		const { w } = communityServer();
		const report = await restore(w, formatTwo());
		const order = [
			"role.delete Extra",
			"channel.delete old-chat",
			"setName Lantern Hollow",
			"role.create Lamplighters",
			"role.edit @everyone",
			"channel.create Information",
			"setAFKChannel Snoozing",
			"emoji.create",
			"sticker.create",
			"ban.create",
			"automod.create",
			"event.create",
			"member.roles"
		].map((prefix) => w.first(prefix));
		expect(order.every((index) => index >= 0)).toBe(true);
		expect([...order].sort((a, b) => a - b)).toEqual(order);
		expect(Object.keys(report).sort()).toEqual(
			[
				"automod",
				"bans",
				"channels",
				"emojis",
				"events",
				"members",
				"roles",
				"settings",
				"stickers"
			].sort()
		);
		expect(report.messages).toBeUndefined();
		expect(report.permissions).toBeUndefined();
	});
});

describe("restoring a format 2 document", () => {
	test("roles are edited by name, created when missing, and ordered", async () => {
		const { w, members, extra, booster } = communityServer();
		const report = await restore(w, formatTwo(), {
			components: ["roles", "channels"]
		});
		// Same id: the live role was edited, not created again.
		expect(w.roles.get(members.id)?.name).toBe("Members");
		expect(w.calls("role.create").map((c) => c.slice(12))).toEqual([
			"Lamplighters",
			"Muted"
		]);
		expect(w.roles.has(extra.id)).toBe(false);
		expect(w.roles.has(booster.id)).toBe(true);
		expect(w.everyone.permissions.bitfield).toBe(1071698660929n);
		const byName = (name: string) =>
			[...w.roles.values()].find((r) => r.name === name)!;
		expect(byName("Lamplighters").position).toBeGreaterThan(
			byName("Members").position
		);
		expect(byName("Members").position).toBeGreaterThan(
			byName("Muted").position
		);
		// The managed roles kept their place above everything restored.
		expect(byName("iHorizon").position).toBeGreaterThan(
			byName("Lamplighters").position
		);
		expect(report.roles).toEqual({ ok: 5, failed: 0 });
	});

	test("a role above the bot is left as it is and counted", async () => {
		const w = createWorld();
		const high = w.role({
			name: "Lamplighters",
			position: 9,
			editable: false
		});
		const report = await restore(w, formatTwo(), { components: ["roles"] });
		expect(w.calls(`role.edit Lamplighters`)).toEqual([]);
		expect(high.permissions.bitfield).toBe(0n);
		expect(report.roles?.failed).toBe(0);
	});

	test("enhanced colours and icons only where the server has them", () => {
		const doc = normalizeDocument(formatTwo());
		const plain = roleValues(doc.roles[0], new Set());
		expect(plain.colors).toEqual({ primaryColor: 16098851 });
		expect(plain.icon).toBeUndefined();
		const rich = roleValues(
			doc.roles[0],
			new Set(["ENHANCED_ROLE_COLORS", "ROLE_ICONS"])
		);
		expect(rich.colors).toEqual({
			primaryColor: 16098851,
			secondaryColor: 16766720
		});
		expect(String(rich.icon)).toStartWith("data:image/png;base64,");
		expect(
			roleValues(doc.roles[1], new Set(["ROLE_ICONS"])).unicodeEmoji
		).toBe("🌙");
		expect(roleValues(doc.roles[0], new Set()).permissions).toBe(
			1099511627775n
		);
	});

	test("channels come back with their overwrites, settings and content", async () => {
		const { w, liveRules } = communityServer();
		w.member({ id: "412345678901234567" });
		const download = fakeDownload({
			"https://cdn.discordapp.com/attachments/1/2/poster.png": PNG
		});
		const report = await restore(w, formatTwo(), {}, download);
		const named = (name: string) =>
			[...w.channels.values()].filter((c) => c.name === name);

		// The undeletable rules channel is reused, not created again.
		expect(w.channels.has(liveRules.id)).toBe(true);
		expect(liveRules.name).toBe("rules");
		expect(w.calls("channel.create rules")).toEqual([]);
		expect(liveRules.options.overwritesSet).toEqual([
			{ id: w.everyone.id, type: 0, allow: 66560n, deny: 2048n }
		]);

		// Overwrites at creation: roles by name, members only when present.
		const general = named("general")[0];
		const muted = [...w.roles.values()].find((r) => r.name === "Muted")!;
		expect(general.options.permissionOverwrites).toEqual([
			{ id: muted.id, type: 0, allow: 0n, deny: 2048n },
			{ id: "412345678901234567", type: 1, allow: 0n, deny: 3072n }
		]);
		expect(general.options.rateLimitPerUser).toBe(5);
		expect(general.parentId).toBe(named("Community")[0].id);

		// Bitrate capped by the boost tier.
		expect(named("Lounge")[0].options.bitrate).toBe(96000);

		// Forum keeps its type and settings.
		const forum = named("help-desk")[0];
		expect(forum.type).toBe(15);
		expect(forum.options.availableTags).toEqual([
			{
				name: "Solved",
				moderated: true,
				emoji: { id: null, name: "✅" }
			},
			{ name: "Bug", moderated: false, emoji: null }
		]);
		expect(forum.options.defaultReactionEmoji).toEqual({
			id: null,
			name: "👍"
		});
		expect(forum.options.defaultForumLayout).toBe(1);

		// Messages: oldest first, attachments fetched again, pins restored.
		const hook = general.webhooks[0];
		expect(hook.name).toBe("MessagesBackup");
		expect(hook.sent.map((m) => m.content)).toEqual([
			"@mothlight can we do a horror one?",
			"Movie list is in the thread below.",
			"Vote with reactions!"
		]);
		expect(hook.sent[0].allowedMentions).toEqual({ parse: [] });
		expect((hook.sent[0].files as unknown[]).length).toBe(1);
		expect(hook.sent[1].username).toBe("mothlight");
		expect(general.messages.pinned).toHaveLength(1);
		const thread = named("Movie night picks")[0];
		expect(hook.sent[2].threadId).toBe(thread.id);

		// The forum post starts with its oldest text message, posted by the bot.
		const post = named("Bot not responding")[0];
		expect((post.options.message as { content: string }).content).toBe(
			"The music bot ignores my commands."
		);
		expect(forum.webhooks[0].sent.map((m) => m.content)).toEqual([
			"Fixed, it was missing the Send Messages permission."
		]);

		// Every replay webhook is gone afterwards.
		expect(
			[...w.channels.values()]
				.flatMap((c) => c.webhooks)
				.every((h) => h.deleted)
		).toBe(true);
		expect(w.guildWebhooks.size).toBe(0);
		expect(report.channels?.failed).toBe(0);
	});

	test("settings that point at channels are set once they exist", async () => {
		const { w } = communityServer();
		await restore(w, formatTwo());
		expect(w.calls("setAFKChannel")).toEqual(["setAFKChannel Snoozing"]);
		expect(w.calls("setAFKTimeout")).toEqual(["setAFKTimeout 900"]);
		expect(w.calls("setWidgetSettings")).toEqual([
			"setWidgetSettings true welcome"
		]);
		expect(w.calls("setSystemChannel ")).toEqual([
			"setSystemChannel welcome"
		]);
		expect(w.calls("setRulesChannel")).toEqual(["setRulesChannel rules"]);
		expect(w.calls("setPublicUpdatesChannel")).toEqual([
			"setPublicUpdatesChannel welcome"
		]);
		expect(w.calls("setSafetyAlertsChannel")).toEqual([
			"setSafetyAlertsChannel welcome"
		]);
		// The entry whose channel is gone is dropped.
		expect(w.calls("editWelcomeScreen")).toEqual([
			"editWelcomeScreen rules"
		]);
		// Format 2 settings, one call each.
		expect(
			w.calls("edit description=A cozy server for night owls.")
		).toHaveLength(1);
		expect(w.calls("setPreferredLocale en-US")).toHaveLength(1);
		expect(w.calls("setPremiumProgressBarEnabled true")).toHaveLength(1);
		expect(w.calls("setSystemChannelFlags 5")).toHaveLength(1);
		expect(w.calls("setIcon data:image/png;base64")).toHaveLength(1);
		// No splash nor banner in the backup: removed.
		expect(w.calls("setSplash null")).toHaveLength(1);
		expect(w.calls("setBanner null")).toHaveLength(1);
	});

	test("events skip the past, members get their roles and nickname back", async () => {
		const { w, booster, moth } = communityServer();
		const report = await restore(w, formatTwo());
		expect(w.calls("event.create")).toEqual([
			"event.create Winter movie night"
		]);
		expect(report.events).toEqual({ ok: 1, failed: 0 });
		expect(w.calls("member.roles")).toEqual([
			`member.roles 301234567890123456 Server Booster,Lamplighters,Members`
		]);
		expect(moth.roles.cache.has(booster.id)).toBe(true);
		expect(moth.nickname).toBe("Moth");
		// The other stored member is not on the server.
		expect(report.members).toEqual({ ok: 1, failed: 0 });
		expect(w.calls("ban.create")).toEqual([
			"ban.create 1101934460837425152 Raid account",
			"ban.create 998877665544332211 [Backup System]"
		]);
		expect(w.calls("emoji.create")).toEqual(["emoji.create lantern"]);
		// The emoji kept as a URL could not be downloaded here.
		expect(report.emojis).toEqual({ ok: 1, failed: 1 });
	});

	test("only the newest N messages when a limit is given", async () => {
		const { w } = communityServer();
		await restore(w, formatTwo(), { maxMessagesPerChannel: 1 });
		const general = [...w.channels.values()].find(
			(c) => c.name === "general"
		)!;
		expect(general.webhooks[0].sent.map((m) => m.content)).toEqual([
			"Movie list is in the thread below.",
			"Vote with reactions!"
		]);
	});

	test("by default, only the newest 20 messages of a channel are reposted", async () => {
		const { w } = communityServer();
		const doc = formatTwo() as {
			channels: {
				categories: { children: Record<string, unknown>[] }[];
				others: Record<string, unknown>[];
			};
		};
		const stored = [
			...doc.channels.categories.flatMap((c) => c.children),
			...doc.channels.others
		].find((c) => c.name === "general")!;
		const sample = (stored.messages as Record<string, unknown>[])[0];
		// Stored newest first, like a capture.
		stored.messages = Array.from({ length: 30 }, (_, i) => ({
			...sample,
			pinned: false,
			content: `message ${30 - i}`
		}));
		stored.threads = [];
		await restore(w, doc);
		const general = [...w.channels.values()].find(
			(c) => c.name === "general"
		)!;
		const sent = general.webhooks[0].sent.map((m) => m.content);
		expect(sent).toHaveLength(20);
		expect(sent[0]).toBe("message 11");
		expect(sent[19]).toBe("message 30");
	});

	test("messages are reposted last, once the whole server is rebuilt", async () => {
		const { w } = communityServer();
		await restore(w, formatTwo());
		const firstSend = w.first("webhook.send");
		expect(firstSend).toBeGreaterThan(-1);
		const lastCreate = w.journal.reduce(
			(last, entry, index) =>
				entry.startsWith("channel.create") ? index : last,
			-1
		);
		expect(lastCreate).toBeGreaterThan(-1);
		expect(firstSend).toBeGreaterThan(lastCreate);
		for (const stage of [
			"emoji.create",
			"ban.create",
			"automod.create",
			"event.create",
			"member.roles"
		]) {
			expect(firstSend).toBeGreaterThan(w.first(stage));
		}
	});

	test("without messages, channels are rebuilt empty and posts are skipped", async () => {
		const { w } = communityServer();
		await restore(w, formatTwo(), { components: ["channels"] });
		expect(w.calls("webhook.create")).toEqual([]);
		expect(w.calls("thread.create general/Movie night picks")).toHaveLength(
			1
		);
		expect(w.calls("thread.create help-desk")).toEqual([]);
	});
});

describe("defect fixes", () => {
	test("a missing AFK channel is not cleared", async () => {
		const w = createWorld({ features: ["COMMUNITY"] });
		const report = await restore(w, formatTwo(), {
			components: ["settings"]
		});
		expect(w.calls("setAFKChannel")).toEqual([]);
		expect(w.calls("setAFKTimeout")).toEqual(["setAFKTimeout 900"]);
		expect(report.settings?.failed).toBe(0);
	});

	test("a hung download gives up at the deadline", async () => {
		const never = makeDownload(() => new Promise(() => undefined), 50);
		const started = Date.now();
		expect(await never("https://cdn.discordapp.com/a.png")).toBeNull();
		const stalled = makeDownload(
			async () => new Response(new ReadableStream({ start() {} })),
			50
		);
		expect(await stalled("https://cdn.discordapp.com/b.png")).toBeNull();
		expect(Date.now() - started).toBeLessThan(2000);
	});

	test("downloads refuse non-2xx, oversize and non-http URLs", async () => {
		let asked = 0;
		const fetcher = async (url: string) => {
			asked++;
			return url.endsWith("404")
				? new Response("no", { status: 404 })
				: new Response(PNG);
		};
		const download = makeDownload(fetcher, 1000);
		expect(await download("https://x.test/404")).toBeNull();
		expect(await download("https://x.test/ok", 4)).toBeNull();
		expect((await download("https://x.test/ok"))?.equals(PNG)).toBe(true);
		expect(await download("/etc/passwd")).toBeNull();
		expect(await download("a3f2c9b1e7d6")).toBeNull();
		expect(asked).toBe(3);
	});
});

describe("restoring legacy documents", () => {
	test("the npm era (2023)", async () => {
		const w = createWorld();
		const download = fakeDownload({ [npmEra.emojis[0].url]: PNG });
		const report = await restore(w, structuredClone(npmEra), {}, download);

		expect(w.calls("setIcon data:image/png;base64")).toHaveLength(1);
		// Format 2 only settings are not touched.
		for (const call of [
			"edit description",
			"setPreferredLocale",
			"setPremiumProgressBarEnabled",
			"setSystemChannelFlags",
			"setSystemChannel ",
			"setExplicitContentFilter"
		]) {
			expect(w.calls(call)).toEqual([]);
		}
		const lamp = [...w.roles.values()].find(
			(r) => r.name === "Lamplighters"
		)!;
		expect(lamp.colors.primaryColor).toBe(0xf5a623);
		const info = [...w.channels.values()].find(
			(c) => c.name === "Information"
		)!;
		expect(info.options.permissionOverwrites).toEqual([
			{ id: w.everyone.id, type: 0, allow: 1024n, deny: 2048n },
			{ id: lamp.id, type: 0, allow: 2048n, deny: 0n }
		]);
		const rules = [...w.channels.values()].find((c) => c.name === "rules")!;
		expect(rules.webhooks[0].sent.map((m) => m.content)).toEqual([
			"first rule",
			"second rule",
			"a question"
		]);
		expect(rules.messages.pinned).toHaveLength(1);
		const thread = [...w.channels.values()].find(
			(c) => c.name === "Questions"
		)!;
		expect(thread.archived).toBe(true);
		expect(w.first("thread.archive Questions")).toBeGreaterThan(
			w.first(`webhook.send ${thread.id}`)
		);
		expect(rules.webhooks[0].deleted).toBe(true);
		expect(w.calls("setAFKChannel")).toEqual(["setAFKChannel Snoozing"]);
		expect(w.calls("emoji.create")).toEqual(["emoji.create lantern"]);
		expect(report).toEqual({
			settings: { ok: 6, failed: 0 },
			roles: { ok: 2, failed: 0 },
			channels: { ok: 3, failed: 0 },
			emojis: { ok: 1, failed: 0 },
			bans: { ok: 1, failed: 0 }
		});
	});

	test("the fork era (2024-01 to 2025-08)", async () => {
		const w = createWorld();
		const member = w.member({ id: "412345678901234567" });
		const download = fakeDownload({ [forkEra.iconURL]: PNG });
		const report = await restore(w, structuredClone(forkEra), {}, download);

		expect(w.calls("setIcon data:image/png;base64")).toHaveLength(1);
		// No afk at all: nothing touched.
		expect(w.calls("setAFK")).toEqual([]);
		expect(w.calls("setWidgetSettings")).toEqual([
			"setWidgetSettings true general"
		]);
		// A forum on a server without Community becomes text, and gets its stored messages.
		const helpDesk = [...w.channels.values()].find(
			(c) => c.name === "help-desk"
		)!;
		expect(helpDesk.type).toBe(0);
		expect(helpDesk.webhooks[0].sent.map((m) => m.content)).toEqual([
			"posted straight into the forum"
		]);
		// A private thread stays private in a plain text channel.
		const secret = [...w.channels.values()].find(
			(c) => c.name === "Secret"
		)!;
		expect(secret.type).toBe(12);
		expect("invitable" in secret.options).toBe(false);
		expect(secret.locked).toBe(true);
		// Member role ids mean nothing after a restore: the stage runs and does nothing.
		expect(w.calls("member.")).toEqual([]);
		expect(member.roles.cache.size).toBe(1);
		expect(report.members).toEqual({ ok: 0, failed: 0 });
		expect(report.settings).toEqual({ ok: 5, failed: 0 });
	});

	test("the fork era with an icon that cannot be downloaded any more", async () => {
		const w = createWorld();
		const report = await restore(w, structuredClone(forkEra), {
			components: ["settings"]
		});
		expect(w.calls("setIcon")).toEqual([]);
		expect(report.settings).toEqual({ ok: 4, failed: 1 });
	});

	test("the vendored era (2025-08 to 2026-11)", async () => {
		const w = createWorld({ features: ["BANNER", "INVITE_SPLASH"] });
		const report = await restore(w, structuredClone(vendoredEra));

		// Bare hashes: left alone, not counted. Bytes win over a hash.
		expect(w.calls("setIcon")).toEqual([]);
		expect(w.calls("setSplash")).toEqual([]);
		expect(w.calls("setBanner image")).toHaveLength(1);
		// A stage outside Community becomes voice.
		const hall = [...w.channels.values()].find(
			(c) => c.name === "Town Hall"
		)!;
		expect(hall.type).toBe(2);
		expect(hall.options.bitrate).toBe(64000);
		expect(hall.options.userLimit).toBe(0);
		// The widget names a channel the tree never had.
		expect(w.calls("setWidgetSettings")).toEqual([
			"setWidgetSettings true null"
		]);
		expect(w.calls("setAFK")).toEqual([]);
		expect(w.calls("emoji.create")).toEqual(["emoji.create glade"]);
		expect(report.settings).toEqual({ ok: 5, failed: 0 });
	});
});

describe("permissions without channels", () => {
	test("a forum restored as text on a server without Community still matches", async () => {
		const w = createWorld();
		const helpDesk = w.channel({ name: "help-desk", type: 0 });
		const report = await restore(w, structuredClone(forkEra), {
			components: ["permissions"]
		});
		expect(helpDesk.options.overwritesSet).toEqual([]);
		expect(report).toEqual({ permissions: { ok: 1, failed: 0 } });
	});

	test("only the channel with the same name, type and category gets them", async () => {
		const w = createWorld();
		const muted = w.role({ name: "Muted", position: 1 });
		const other = w.channel({ name: "Other", type: 4 });
		const inOther = w.channel({
			name: "general",
			type: 0,
			parentId: other.id
		});
		const voice = w.channel({ name: "general", type: 2 });
		const target = w.channel({ name: "general", type: 0 });
		const report = await restore(w, structuredClone(forkEra), {
			components: ["permissions"]
		});

		expect(target.options.overwritesSet).toEqual([
			{ id: muted.id, type: 0, allow: 0n, deny: 2048n }
		]);
		expect(inOther.options.overwritesSet).toBeUndefined();
		expect(voice.options.overwritesSet).toBeUndefined();
		expect(w.calls("channel.create")).toEqual([]);
		expect(w.calls("channel.delete")).toEqual([]);
		// help-desk has no live match: skipped, not counted.
		expect(report).toEqual({ permissions: { ok: 1, failed: 0 } });
	});
});
