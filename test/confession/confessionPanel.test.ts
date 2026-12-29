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

import { describe, expect, mock, test } from "bun:test";
import { ButtonStyle, MessageFlags, MessageFlagsBitField } from "discord.js";

import { readyTables } from "../readyTables.ts";

mock.module("../../src/Events/client/ready.js", () => readyTables());

const {
	confessionCard,
	confessionList,
	confessionPanelPayload,
	confessionQuote,
	confessionReplyCard,
	isValidButtonEmoji,
	normalizeConfessionButton,
	parseCustomEmoji,
	pruneConfessions,
	refreshConfessionPanel,
	repairConfessionList
} = await import("../../src/core/modules/confessionManager.ts");

const ID = "123456789012345678";
const LETTER = "423456789012345678";
const lang = {
	confession_panel_button_default_label: "Confess",
	confession_card_title: "Anonymous confessions",
	confession_card_text: "Say it here.",
	confession_card_anonymous: "**Anonymous by default**",
	confession_card_logs: "**Moderated**",
	confession_card_thread: "**Replies**",
	confession_card_cooldown: "**Cooldown**: ${time}",
	confession_card_paused: "Turned off",
	confession_card_signed: "Signed by ${author}",
	confession_card_unsigned: "Anonymous",
	confession_reply_card: "Anonymous reply",
	confession_channel_button_name: "Respond",
	help_confession_fields: "Confession"
} as never;

const emojis = {
	Confession_Letter: `<:iHorizon_Confession_Letter:${LETTER}>`,
	Confession_Anonymous: ":anon:",
	Confession_Lock: ":lock:",
	Confession_Thread: ":thread:",
	Confession_Reply: "<:iHorizon_Confession_Reply:523456789012345678>",
	Confession_Signed: ":quill:",
	Confession_Timer: ":timer:",
	No: ":no:",
	AntiSpam_Cross: ":no:"
};

const embeds: Record<string, unknown> = {
	"EMBED.RULES": { embedOwner: "1", embedSource: { title: "Rules" } }
};
const readMeta = async (key: string) => embeds[key] ?? null;

const writes: Record<string, unknown> = {};

function fakeClient(config: unknown = null, botId = "999") {
	return {
		user: { id: botId },
		iHorizon_Emojis: emojis,
		timeCalculator: {
			to_ms: () => 300_000,
			to_beautiful_string: () => "5 minutes"
		},
		application: {
			emojis: { cache: new Map([["223456789012345678", {}]]) }
		},
		db: {
			get: async () => config,
			set: async (key: string, value: unknown) => {
				writes[key] = value;
			}
		},
		func: {
			getLanguageData: async () => lang,
			displayBotName: {
				footerBuilder: async () => ({
					text: "iHorizon",
					iconURL: "attachment://footer_icon.png"
				}),
				footerAttachmentBuilder: async () => ({
					attachment: "https://cdn/avatar.png",
					name: "footer_icon.png"
				})
			}
		}
	} as never;
}

function fakeGuild(channels: Record<string, unknown> = {}) {
	return {
		id: "42",
		emojis: { cache: new Map([[ID, {}]]) },
		channels: { cache: new Map(Object.entries(channels)) }
	} as never;
}

describe("isValidButtonEmoji", () => {
	test("unicode emojis, flags, keycaps and ZWJ sequences", () => {
		for (const e of ["😀", "❤️", "🇫🇷", "1️⃣", "👩‍💻", "👍🏽"])
			expect(isValidButtonEmoji(e)).toBe(true);
	});

	test("custom emojis written as <:name:id> / <a:name:id>", () => {
		expect(isValidButtonEmoji(`<:heart:${ID}>`)).toBe(true);
		expect(isValidButtonEmoji(`<a:dance_2:${ID}>`)).toBe(true);
		expect(parseCustomEmoji(`<a:dance_2:${ID}>`)).toEqual({
			animated: true,
			name: "dance_2",
			id: ID
		});
	});

	test("text, digits, broken custom emojis and long strings are refused", () => {
		for (const e of [
			"",
			"hi",
			"1",
			"#",
			"😀 hi",
			`<:x:${ID}>`,
			"<:heart:123>",
			`:heart:${ID}`,
			"😀".repeat(40),
			null,
			42
		])
			expect(isValidButtonEmoji(e)).toBe(false);
	});
});

describe("normalizeConfessionButton", () => {
	test("absent button: default label, no emoji, secondary", () => {
		expect(normalizeConfessionButton(undefined, "Confess")).toEqual({
			label: "Confess",
			emoji: null,
			style: "secondary"
		});
	});

	test("label trimmed, empty or too long falls back to the default", () => {
		expect(
			normalizeConfessionButton({ label: "  Speak  " }, "Confess").label
		).toBe("Speak");
		expect(
			normalizeConfessionButton({ label: "   " }, "Confess").label
		).toBe("Confess");
		expect(
			normalizeConfessionButton({ label: "x".repeat(81) }, "Confess")
				.label
		).toBe("Confess");
		expect(
			normalizeConfessionButton({ label: "x".repeat(80) }, "Confess")
				.label
		).toBe("x".repeat(80));
	});

	test("the four styles are kept, anything else is secondary", () => {
		for (const style of [
			"primary",
			"secondary",
			"success",
			"danger"
		] as const)
			expect(normalizeConfessionButton({ style }, "C").style).toBe(style);
		expect(
			normalizeConfessionButton({ style: "link" as never }, "C").style
		).toBe("secondary");
	});

	test("a custom emoji the bot cannot use is dropped, a usable one is kept", () => {
		const emoji = `<:heart:${ID}>`;
		expect(normalizeConfessionButton({ emoji }, "C").emoji).toBeNull();
		expect(
			normalizeConfessionButton({ emoji }, "C", (id) => id === ID).emoji
		).toEqual({ animated: false, name: "heart", id: ID });
		expect(normalizeConfessionButton({ emoji: "🔥" }, "C").emoji).toBe(
			"🔥"
		);
		expect(
			normalizeConfessionButton({ emoji: "nope" }, "C").emoji
		).toBeNull();
	});

	test("no emoji chosen: the default one; a refused emoji is never replaced by it", () => {
		const fallback = `<:letter:${LETTER}>`;
		expect(
			normalizeConfessionButton({}, "C", undefined, fallback).emoji
		).toEqual({ animated: false, name: "letter", id: LETTER });
		expect(
			normalizeConfessionButton({ emoji: "🔥" }, "C", undefined, fallback)
				.emoji
		).toBe("🔥");
		expect(
			normalizeConfessionButton(
				{ emoji: `<:gone:${ID}>` },
				"C",
				() => false,
				fallback
			).emoji
		).toBeNull();
		expect(
			normalizeConfessionButton({}, "C", undefined, undefined).emoji
		).toBeNull();
	});
});

type Json = {
	type: number;
	content?: string;
	components?: Json[];
	accessory?: Json;
	disabled?: boolean;
	label?: string;
	style?: number;
	custom_id?: string;
	emoji?: { id?: string; name?: string };
	media?: { url: string };
};

/** Every component of a message, depth first. */
function flat(list: Json[]): Json[] {
	return list.flatMap((c) => [
		c,
		...flat(c.components ?? []),
		...(c.accessory ? [c.accessory] : [])
	]);
}
const json = (components: { toJSON(): unknown }[]) =>
	components.map((c) => c.toJSON() as Json);
const textOf = (components: { toJSON(): unknown }[]) =>
	flat(json(components))
		.filter((c) => c.type === 10)
		.map((c) => c.content)
		.join("\n");

describe("confessionPanelPayload", () => {
	const button = (p: Awaited<ReturnType<typeof confessionPanelPayload>>) =>
		flat(json(p.message.components)).find((c) => c.type === 2)!;

	test("iHorizon's card with the default button", async () => {
		const payload = await confessionPanelPayload(
			fakeClient(),
			fakeGuild(),
			null,
			lang,
			readMeta
		);
		expect(payload.v2).toBe(true);
		expect(payload.message.flags).toEqual([MessageFlags.IsComponentsV2]);
		expect(payload.message.embeds).toBeUndefined();
		const text = textOf(payload.message.components);
		expect(text).toContain(
			`## ${emojis.Confession_Letter} Anonymous confessions`
		);
		expect(text).toContain(":anon: **Anonymous by default**");
		expect(text).toContain(":lock: **Moderated**");
		expect(text).toContain(":timer: **Cooldown**: 5 minutes");
		expect(text).not.toContain("**Replies**");
		expect(text).not.toContain("Turned off");
		expect(text).toContain("-# iHorizon");
		expect(button(payload)).toMatchObject({
			label: "Confess",
			style: ButtonStyle.Secondary,
			custom_id: "new-confession-button",
			emoji: { id: LETTER }
		});
		expect(button(payload).disabled).toBeFalsy();
	});

	test("threads on: the replies line; turned off: said so, button greyed out", async () => {
		const threads = await confessionPanelPayload(
			fakeClient(),
			fakeGuild(),
			{ thread: "yes" },
			lang,
			readMeta
		);
		expect(textOf(threads.message.components)).toContain(
			":thread: **Replies**"
		);
		const off = await confessionPanelPayload(
			fakeClient(),
			fakeGuild(),
			{ disable: true, embedId: "RULES" },
			lang,
			readMeta
		);
		expect(button(off).disabled).toBe(true);
		const offCard = await confessionPanelPayload(
			fakeClient(),
			fakeGuild(),
			{ disable: true },
			lang,
			readMeta
		);
		expect(textOf(offCard.message.components)).toContain(
			":no: **Turned off**"
		);
		expect(button(offCard).disabled).toBe(true);
	});

	test("embed code and customised button", async () => {
		const payload = await confessionPanelPayload(
			fakeClient(),
			fakeGuild(),
			{
				embedId: "RULES",
				button: {
					label: "Tell us",
					emoji: `<a:wave:${ID}>`,
					style: "danger"
				}
			},
			lang,
			readMeta
		);
		expect(payload.v2).toBe(false);
		expect(payload.message.embeds).toEqual([{ title: "Rules" }]);
		expect(payload.message.flags).toBeUndefined();
		expect(button(payload)).toMatchObject({
			label: "Tell us",
			style: ButtonStyle.Danger,
			emoji: { id: ID, name: "wave" }
		});
	});

	test("an application emoji is usable, an unknown one is dropped", async () => {
		const app = await confessionPanelPayload(
			fakeClient(),
			fakeGuild(),
			{ button: { emoji: "<:bot:223456789012345678>" } },
			lang,
			readMeta
		);
		expect(button(app).emoji?.id).toBe("223456789012345678");
		const unknown = await confessionPanelPayload(
			fakeClient(),
			fakeGuild(),
			{
				button: {
					emoji: "<:gone:323456789012345678>",
					style: "success"
				}
			},
			lang,
			readMeta
		);
		expect(button(unknown).emoji).toBeUndefined();
		expect(button(unknown).style).toBe(ButtonStyle.Success);
	});

	test("deleted or invalid embed code: iHorizon's card", async () => {
		for (const embedId of ["GONE", "RULES.embedSource", ""]) {
			const payload = await confessionPanelPayload(
				fakeClient(),
				fakeGuild(),
				{ embedId },
				lang,
				readMeta
			);
			expect(payload.v2).toBe(true);
			expect(textOf(payload.message.components)).toContain(
				"Anonymous confessions"
			);
		}
	});
});

describe("confession cards", () => {
	test("the text is shown as typed: no markdown, mentions never become names", () => {
		const quote = confessionQuote(
			"**bold** _it_ <@123456789012345678> <#123> </ban:1>\n# title\n-# small\n- item"
		);
		expect(quote.startsWith(">>> ")).toBe(true);
		expect(quote).toContain("\\*\\*bold\\*\\*");
		expect(quote).toContain("\\<@123456789012345678>");
		expect(quote).toContain("\\<#123>");
		expect(quote).toContain("\\</ban:1>");
		expect(quote).toContain("\\# title");
		expect(quote).toContain("\\-# small");
		expect(confessionQuote("x".repeat(5000)).length).toBeLessThanOrEqual(
			3504
		);
	});

	test("anonymous confession: no author, no file, the reply button with threads", () => {
		const card = confessionCard(fakeClient(), lang, {
			code: "abc123",
			text: "hello",
			author: null,
			thread: true,
			at: 1_700_000_000_000
		});
		expect(card.flags).toEqual([MessageFlags.IsComponentsV2]);
		expect(card.allowedMentions).toEqual({ parse: [] });
		expect(card.files).toEqual([]);
		const text = textOf(card.components);
		expect(text).toContain(
			`### ${emojis.Confession_Letter} Confession #abc123`
		);
		expect(text).toContain(">>> hello");
		expect(text).toContain("-# :anon: Anonymous · <t:1700000000:R>");
		const reply = flat(json(card.components)).find((c) => c.type === 2)!;
		expect(reply).toMatchObject({
			label: "Respond",
			custom_id: "confessionres%abc123",
			emoji: { id: "523456789012345678" }
		});
		const noThread = confessionCard(fakeClient(), lang, {
			code: "abc123",
			text: "hello",
			author: null,
			thread: false,
			at: 0
		});
		expect(flat(json(noThread.components)).some((c) => c.type === 2)).toBe(
			false
		);
	});

	test("signed confession: the author's mention and the avatar snapshot", () => {
		const card = confessionCard(fakeClient(), lang, {
			code: "abc123",
			text: "hello",
			author: { id: "111", avatar: Buffer.from("png") },
			thread: false,
			at: 0
		});
		expect(card.files).toHaveLength(1);
		expect(card.files[0].name).toBe("confession_author.png");
		const parts = flat(json(card.components));
		expect(parts.find((c) => c.type === 11)?.media?.url).toBe(
			"attachment://confession_author.png"
		);
		expect(textOf(card.components)).toContain(":quill: Signed by <@111>");
	});

	test("an anonymous reply", () => {
		const card = confessionReplyCard(fakeClient(), lang, "<@1> hi", 0);
		expect(card.flags).toEqual([MessageFlags.IsComponentsV2]);
		const text = textOf(card.components);
		expect(text).toContain("Anonymous reply");
		expect(text).toContain(">>> \\<@1> hi");
	});
});

describe("refreshConfessionPanel", () => {
	const panel = { panel: { channelId: "10", messageId: "20" } };

	test("no panel stored: false", async () => {
		expect(
			await refreshConfessionPanel(fakeClient({}), fakeGuild(), readMeta)
		).toBe(false);
	});

	test("deleted panel message: false, never throws", async () => {
		const channel = {
			isTextBased: () => true,
			messages: {
				fetch: async () => {
					throw new Error("Unknown Message");
				}
			}
		};
		expect(
			await refreshConfessionPanel(
				fakeClient(panel),
				fakeGuild({ "10": channel }),
				readMeta
			)
		).toBe(false);
	});

	test("deleted channel: false", async () => {
		expect(
			await refreshConfessionPanel(
				fakeClient(panel),
				fakeGuild(),
				readMeta
			)
		).toBe(false);
	});

	test("a message that is not the bot's is left alone", async () => {
		let edited = false;
		const channel = {
			isTextBased: () => true,
			messages: {
				fetch: async () => ({
					author: { id: "someone" },
					edit: async () => {
						edited = true;
					}
				})
			}
		};
		expect(
			await refreshConfessionPanel(
				fakeClient(panel),
				fakeGuild({ "10": channel }),
				readMeta
			)
		).toBe(false);
		expect(edited).toBe(false);
	});

	test("the bot's panel is edited in place with the stored look", async () => {
		let sent: { components?: { toJSON(): unknown }[] } | null = null;
		const channel = {
			isTextBased: () => true,
			messages: {
				fetch: async () => ({
					author: { id: "999" },
					flags: new MessageFlagsBitField(
						MessageFlags.IsComponentsV2
					),
					edit: async (options: typeof sent) => {
						sent = options;
					}
				})
			}
		};
		expect(
			await refreshConfessionPanel(
				fakeClient({
					...panel,
					button: { label: "Go", style: "success" }
				}),
				fakeGuild({ "10": channel }),
				readMeta
			)
		).toBe(true);
		expect(
			flat(json(sent!.components!)).find((c) => c.type === 2)
		).toMatchObject({
			label: "Go",
			style: ButtonStyle.Success
		});
	});

	test("an embed panel becoming a card is posted again, the old one deleted", async () => {
		let edited = false;
		let deleted = false;
		let posted: { flags?: unknown } | null = null;
		const old = {
			author: { id: "999" },
			flags: new MessageFlagsBitField(0),
			channel: {
				isSendable: () => true,
				send: async (options: { flags?: unknown }) => {
					posted = options;
					return { id: "21", channelId: "10" };
				}
			},
			edit: async () => {
				edited = true;
			},
			delete: async () => {
				deleted = true;
			}
		};
		const channel = {
			isTextBased: () => true,
			messages: { fetch: async () => old }
		};
		expect(
			await refreshConfessionPanel(
				fakeClient(panel),
				fakeGuild({ "10": channel }),
				readMeta
			)
		).toBe(true);
		expect(edited).toBe(false);
		expect(posted!.flags).toEqual([MessageFlags.IsComponentsV2]);
		expect(writes["42.GUILD.CONFESSION.panel"]).toEqual({
			channelId: "10",
			messageId: "21"
		});
		expect(deleted).toBe(true);
	});
});

describe("stored confession list", () => {
	const old = {
		"1792068598385": {
			code: "late",
			content: "the text, never kept",
			messageId: "2",
			private: true,
			threadChannel: null,
			timestamp: 1792068598385,
			userId: "7"
		},
		"1692068598385": {
			code: "early",
			messageId: "1",
			timestamp: 1692068598385
		},
		broken: { code: 42 }
	};

	test("an object of entries is read as a list, in time order, without the text", () => {
		const list = confessionList(old);
		expect(list.map((e) => e.code)).toEqual(["early", "late"]);
		expect(list[1]).toEqual({
			code: "late",
			messageId: "2",
			private: true,
			threadChannel: null,
			timestamp: 1792068598385,
			userId: "7"
		});
		expect(confessionList(null)).toEqual([]);
		expect(confessionList("x")).toEqual([]);
		expect(confessionList([{ code: "a", messageId: "1" }])).toHaveLength(1);
	});

	test("repair rewrites a stored object as an array, and leaves an array alone", async () => {
		for (const key of Object.keys(writes)) delete writes[key];
		await repairConfessionList(fakeClient(old), "42");
		const path = "42.GUILD.CONFESSION.ALL_CONFESSIONS";
		expect(Array.isArray(writes[path])).toBe(true);
		expect((writes[path] as { code: string }[]).map((e) => e.code)).toEqual(
			["early", "late"]
		);
		delete writes[path];
		await repairConfessionList(
			fakeClient([{ code: "a", messageId: "1" }]),
			"42"
		);
		await repairConfessionList(fakeClient(null), "42");
		expect(writes[path]).toBeUndefined();
	});

	test("pruning an object of entries stores a list", async () => {
		const path = "42.GUILD.CONFESSION.ALL_CONFESSIONS";
		delete writes[path];
		await pruneConfessions(fakeClient(old), "42");
		expect(Array.isArray(writes[path])).toBe(true);
	});
});
