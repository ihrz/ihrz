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

// "@iHorizon <question>" asks the assistant on HorizonGateway, unless the
// text after the mention is a text command the bot would run (the mention is
// the default prefix), and only in servers speaking English or French.

import { readyTables } from "../readyTables.ts";
import { afterAll, beforeAll, describe, expect, mock, test } from "bun:test";
import type { Client, Guild, Message, SendableChannels } from "discord.js";
import { MessageFlags } from "discord.js";
import type { LanguageData } from "../../types/languageData.js";
import { clientModules } from "../clientDi.ts";

mock.module("../../src/Events/client/ready.js", () => readyTables());

const { routeMessage } =
	await import("../../src/Events/interaction/messageCommandHandler.ts");
const { guildPrefix } = await import("../../src/core/functions/prefix.ts");
const assistant = await import("../../src/core/modules/mentionAssistant.ts");
const en = (await import("../../src/lang/en-US.ts")).default;

const BOT = "100000000000000001";
const AUTHOR = "200000000000000002";
const GUILD = "300000000000000003";

const store = new Map<string, unknown>();
const help = { name: "help", commandFullName: "help" };
const fakeClient = {
	db: { get: async (key: string) => store.get(key) ?? null },
	user: { id: BOT },
	config: {
		discord: {
			messageCommandsMention: true,
			defaultMessageCommandsPrefix: "?"
		},
		api: {
			apiToken: "secret",
			HorizonGateway: "https://gateway.example",
			HorizonGatewayLocal: "http://127.0.0.1:31981"
		}
	},
	func: { prefix: { guildPrefix } },
	modules: clientModules(),
	message_commands: new Map<string, unknown>([
		["help", help],
		["h", help]
	]),
	commands: new Map()
};

let previousClient: unknown;
let hadClient = false;

beforeAll(() => {
	hadClient = "client" in globalThis;
	previousClient = globalThis.client;
	globalThis.client = fakeClient as unknown as Client;
});

afterAll(() => {
	if (hadClient) globalThis.client = previousClient as Client;
	else delete (globalThis as { client?: Client }).client;
});

// Each scenario has its own guild: guild settings are cached 30 s.
let guildCount = 0;
function guild(settings: { lang?: string; prefix?: string } = {}): string {
	const id = `ai-guild-${++guildCount}`;
	if (settings.lang) store.set(`${id}.GUILD.LANG.lang`, settings.lang);
	if (settings.prefix) store.set(`${id}.BOT.prefix`, settings.prefix);
	return id;
}

function message(
	content: string,
	guildId: string,
	extra: Record<string, unknown> = {}
): Message {
	return {
		content,
		guildId,
		reference: null,
		author: { id: AUTHOR, bot: false },
		webhookId: null,
		system: false,
		inGuild: () => true,
		channel: {
			guild: { members: { cache: new Map() } },
			client: { users: { cache: new Map() } },
			// parseMessageCommand looks a replied-to message up for a command's target.
			messages: { cache: new Map(), fetch: async () => undefined }
		},
		...extra
	} as unknown as Message;
}

const route = (content: string, guildId: string, extra = {}) =>
	routeMessage(
		fakeClient as unknown as Client,
		message(content, guildId, extra)
	);

describe("mentionedText", () => {
	test("the text after a mention of the bot that starts the message", () => {
		expect(assistant.mentionedText(`<@${BOT}> how do I?`, BOT)).toBe(
			"how do I?"
		);
		expect(assistant.mentionedText(`<@!${BOT}>\nhi`, BOT)).toBe("hi");
	});

	test("nothing for a mention alone, elsewhere, of someone else or a role", () => {
		expect(assistant.mentionedText(`<@${BOT}>`, BOT)).toBeNull();
		expect(assistant.mentionedText(`<@${BOT}>   `, BOT)).toBeNull();
		expect(assistant.mentionedText(`hey <@${BOT}> hi`, BOT)).toBeNull();
		expect(assistant.mentionedText(`<@${AUTHOR}> hi`, BOT)).toBeNull();
		expect(assistant.mentionedText(`<@&${BOT}> hi`, BOT)).toBeNull();
		// A reply with the ping on: no mention in the content.
		expect(assistant.mentionedText("how do I?", BOT)).toBeNull();
	});
});

describe("replies to an answer", () => {
	test("a reply to one of the assistant's answers is a question, no mention needed", async () => {
		assistant.rememberAnswer("900000000000000001");
		const reply = { reference: { messageId: "900000000000000001" } };
		const id = guild({ lang: "fr-FR" });
		expect((await route("et pour les fils ?", id, reply)).question).toBe(
			"et pour les fils ?"
		);
		// A reply may still start with the mention: it is not part of the question.
		expect(
			(await route(`<@${BOT}>  and threads?`, id, reply)).question
		).toBe("and threads?");
	});

	test("a reply to any other message asks nothing", async () => {
		const reply = { reference: { messageId: "900000000000000099" } };
		expect((await route("thanks!", guild(), reply)).question).toBeNull();
	});

	test("the command still wins, and the language gate still applies", async () => {
		assistant.rememberAnswer("900000000000000002");
		const reply = { reference: { messageId: "900000000000000002" } };
		const routed = await route(`<@${BOT}> help`, guild(), reply);
		expect(routed.command).toBeDefined();
		expect(routed.question).toBeNull();
		expect(
			(await route("and threads?", guild({ lang: "de-DE" }), reply))
				.question
		).toBeNull();
	});

	test("repliedText and the kept answers", () => {
		expect(assistant.repliedText(`<@!${BOT}> hi`, BOT)).toBe("hi");
		expect(assistant.repliedText(`<@${AUTHOR}> hi`, BOT)).toBe(
			`<@${AUTHOR}> hi`
		);
		expect(assistant.repliedText("   ", BOT)).toBeNull();
		expect(assistant.isAnswer(undefined)).toBe(false);
		expect(assistant.isAnswer("900000000000000077")).toBe(false);
		assistant.rememberAnswer("900000000000000077");
		expect(assistant.isAnswer("900000000000000077")).toBe(true);
	});
});

describe("sendAssistantIntro", () => {
	const introLang = {
		ai_intro_title: "Ask me",
		ai_intro_text: "I answer from the docs.",
		ai_intro_examples: "**For example:**\n> ${botMention} how?",
		ai_intro_footer: "AI answers.",
		guild_create_btn_docs: "Docs"
	} as unknown as LanguageData;
	const introClient = (apiToken: string) => ({
		...fakeClient,
		user: {
			id: BOT,
			displayAvatarURL: () => "https://cdn.example/avatar.png"
		},
		iHorizon_Emojis: new Proxy(
			{},
			{ get: (_t, name) => `<:${String(name)}:1>` }
		),
		config: {
			...fakeClient.config,
			api: { ...fakeClient.config.api, apiToken }
		}
	});
	const intro = (lang: string | null, apiToken = "secret") => {
		const id = `intro-guild-${++guildCount}`;
		if (lang) store.set(`${id}.GUILD.LANG.lang`, lang);
		const sent: Record<string, unknown>[] = [];
		const channel = {
			send: async (options: Record<string, unknown>) => {
				sent.push(options);
				return { id: "950000000000000001" };
			}
		};
		return {
			sent,
			run: () =>
				assistant.sendAssistantIntro(
					introClient(apiToken) as unknown as Client,
					{ id } as unknown as Guild,
					channel as unknown as SendableChannels,
					introLang
				)
		};
	};
	const json = (options: Record<string, unknown>) =>
		JSON.stringify(
			(options.components as { toJSON: () => unknown }[]).map((c) =>
				c.toJSON()
			)
		);

	test("a Components V2 card on an English or French server, pinging no one", async () => {
		for (const [code, docs] of [
			[
				"fr-FR",
				"/docs/fr/getting-started/how-to-use-ihrz/#poser-une-question-a-ihorizon"
			],
			[
				"fr-ME",
				"/docs/fr/getting-started/how-to-use-ihrz/#poser-une-question-a-ihorizon"
			],
			[
				"en-US",
				"/docs/getting-started/how-to-use-ihrz/#ask-ihorizon-a-question"
			],
			[
				null,
				"/docs/getting-started/how-to-use-ihrz/#ask-ihorizon-a-question"
			]
		] as const) {
			const { sent, run } = intro(code);
			await run();
			expect(sent).toHaveLength(1);
			expect(sent[0].flags).toBe(MessageFlags.IsComponentsV2);
			expect(sent[0].allowedMentions).toEqual({ parse: [] });
			const card = json(sent[0]);
			expect(card).toContain(`> <@${BOT}> how?`);
			expect(card).toContain("<:Sparkles:1> Ask me");
			expect(card).toContain(docs);
			expect(card).toContain("<:Thinking:1> AI answers.");
		}
		// Not remembered as an answer (answers live in memory, this card stays).
		expect(assistant.isAnswer("950000000000000001")).toBe(false);
	});

	test("nothing on another language, or without the gateway key", async () => {
		const german = intro("de-DE");
		await german.run();
		expect(german.sent).toHaveLength(0);
		const selfHosted = intro("fr-FR", "");
		await selfHosted.run();
		expect(selfHosted.sent).toHaveLength(0);
	});

	test("a channel that refuses the message does not throw", async () => {
		store.set("intro-guild-x.GUILD.LANG.lang", "fr-FR");
		const failing = {
			send: async () => {
				throw new Error("Missing Permissions");
			}
		};
		await expect(
			assistant.sendAssistantIntro(
				introClient("secret") as unknown as Client,
				{ id: "intro-guild-x" } as unknown as Guild,
				failing as unknown as SendableChannels,
				introLang
			)
		).resolves.toBeUndefined();
	});
});

describe("assistantSpeaks", () => {
	test("English and both French", () => {
		for (const code of ["en-US", "fr-FR", "fr-ME", null, undefined, ""])
			expect(assistant.assistantSpeaks(code)).toBe(true);
	});

	test("no other language", () => {
		for (const code of ["de-DE", "es-ES", "ko-KR", "ar-EG", "uk-UA"])
			expect(assistant.assistantSpeaks(code)).toBe(false);
	});
});

describe("routeMessage", () => {
	test("a text command after the mention runs, the assistant is not asked", async () => {
		const id = guild();
		for (const content of [
			`<@${BOT}> help`,
			`<@${BOT}> h`,
			`<@${BOT}> help me with tickets`
		]) {
			const routed = await route(content, id);
			expect(routed.command).toBe(help as never);
			expect(routed.question).toBeNull();
		}
	});

	test("anything else after the mention is a question", async () => {
		const routed = await route(
			`<@${BOT}>   how do I\n\nset up   tickets?`,
			guild()
		);
		expect(routed.command).toBeUndefined();
		expect(routed.question).toBe("how do I set up tickets?");
	});

	test("a mention alone, or not at the start, asks nothing", async () => {
		const id = guild();
		for (const content of [`<@${BOT}>`, `so <@${BOT}> what now?`, "hi"]) {
			const routed = await route(content, id);
			expect(routed.command).toBeUndefined();
			expect(routed.question).toBeNull();
		}
	});

	test("with a server prefix the mention is no prefix any more: a question", async () => {
		const id = guild({ prefix: "!" });
		expect((await route("!help", id)).command).toBe(help as never);
		const routed = await route(`<@${BOT}> help`, id);
		expect(routed.command).toBeUndefined();
		expect(routed.question).toBe("help");
	});

	test("only servers in English or French", async () => {
		const question = `<@${BOT}> what is iHorizon?`;
		for (const lang of ["fr-FR", "fr-ME", "en-US"])
			expect((await route(question, guild({ lang }))).question).toBe(
				"what is iHorizon?"
			);
		for (const lang of ["de-DE", "jp-JP"])
			expect(
				(await route(question, guild({ lang }))).question
			).toBeNull();
	});

	test("never for a webhook, a bot or a system message", async () => {
		const id = guild();
		const question = `<@${BOT}> what is iHorizon?`;
		expect(
			(await route(question, id, { webhookId: "1" })).question
		).toBeNull();
		expect(
			(await route(question, id, { author: { id: AUTHOR, bot: true } }))
				.question
		).toBeNull();
		expect(
			(await route(question, id, { system: true })).question
		).toBeNull();
	});

	test("never without the gateway key (self-hosted)", async () => {
		const api = fakeClient.config.api;
		fakeClient.config.api = { ...api, apiToken: "" };
		try {
			expect(
				(await route(`<@${BOT}> what is iHorizon?`, guild())).question
			).toBeNull();
		} finally {
			fakeClient.config.api = api;
		}
	});
});

describe("fitMarkdown", () => {
	test("a text that fits is kept as is", () => {
		expect(assistant.fitMarkdown("short", 10)).toBe("short");
	});

	test("cut at a paragraph, with an ellipsis", () => {
		const text = `${"a".repeat(70)}\n\n${"b".repeat(100)}`;
		expect(assistant.fitMarkdown(text, 100)).toBe(`${"a".repeat(70)}…`);
	});

	test("a code block left open is closed", () => {
		const text = `Run:\n\`\`\`ts\n${"const x = 1;\n".repeat(50)}\`\`\``;
		const fitted = assistant.fitMarkdown(text, 200);
		expect(fitted.length).toBeLessThanOrEqual(200);
		expect(fitted.endsWith("\n```")).toBe(true);
		expect(fitted.match(/```/g)?.length).toBe(2);
	});
});

describe("formatAnswer", () => {
	test("the answer, up to 3 https sources, and the AI note", () => {
		const text = assistant.formatAnswer(en, "Use **`/setup`**.", [
			{ title: "Setup", url: "https://bot.ihorizon.org/docs/setup" },
			{
				title: "Setup again",
				url: "https://bot.ihorizon.org/docs/setup"
			},
			{ title: "Plain http", url: "http://example.org" },
			{ title: "Tickets [guide]", url: "https://bot.ihorizon.org/t" },
			{ title: "", url: "https://gitlab.com/ihrz/ihrz" },
			{ title: "Fourth", url: "https://bot.ihorizon.org/4" }
		]);
		expect(text).toBe(
			[
				"Use **`/setup`**.",
				"",
				"-# Sources: [Setup](https://bot.ihorizon.org/docs/setup) · [Tickets \\[guide\\]](https://bot.ihorizon.org/t) · [gitlab.com](https://gitlab.com/ihrz/ihrz)",
				`-# ${en.ai_mention_disclaimer}`
			].join("\n")
		);
	});

	test("no sources: only the AI note", () => {
		expect(assistant.formatAnswer(en, "Hello", [])).toBe(
			`Hello\n\n-# ${en.ai_mention_disclaimer}`
		);
	});

	test("a title is text, never a replacement pattern", () => {
		const text = assistant.formatAnswer(en, "Hi", [
			{ title: "Price $& tier", url: "https://example.org/a" }
		]);
		expect(text).toContain("[Price $& tier](https://example.org/a)");
	});

	test("a long answer is shortened, the message stays under 2000", () => {
		const answer = "This is a sentence about iHorizon. ".repeat(200);
		const text = assistant.formatAnswer(en, answer, [
			{ title: "Docs", url: "https://bot.ihorizon.org/docs" }
		]);
		expect(text.length).toBeLessThanOrEqual(assistant.MESSAGE_LIMIT);
		expect(text).toContain("iHorizon.…\n\n-# Sources: [Docs]");
		expect(text.endsWith(en.ai_mention_disclaimer)).toBe(true);
	});

	test("the privacy note and 3 long sources still fit, in every language it answers in", async () => {
		const answer = "Une phrase sur iHorizon. ".repeat(300);
		const sources = [1, 2, 3].map((n) => ({
			title: `${"Long title ".repeat(10)}${n}`,
			url: `https://bot.ihorizon.org/docs/${"section/".repeat(20)}${n}`
		}));
		for (const code of ["en-US", "fr-FR", "fr-ME"]) {
			const lang = (await import(`../../src/lang/${code}.ts`)).default;
			expect(lang.ai_mention_disclaimer).toContain(
				"(https://bot.ihorizon.org/policy#assistant)"
			);
			const text = assistant.formatAnswer(lang, answer, sources);
			expect(text.length).toBeLessThanOrEqual(assistant.MESSAGE_LIMIT);
			expect(text.endsWith(`-# ${lang.ai_mention_disclaimer}`)).toBe(
				true
			);
		}
	});
});

describe("readAssistantResponse", () => {
	const headers = (values: Record<string, string> = {}) =>
		new Headers(values);
	const NOW = Date.UTC(2026, 11, 6, 22, 0, 0);

	test("an answer, with its valid sources", () => {
		expect(
			assistant.readAssistantResponse(200, headers(), {
				answer: "**Yes**",
				lang: "en",
				sources: [
					{ title: "Docs", url: "https://x.org", kind: "doc" },
					{ title: 3 }
				],
				refused: false
			})
		).toEqual({
			ok: true,
			answer: "**Yes**",
			sources: [{ title: "Docs", url: "https://x.org", kind: "doc" }],
			refused: false
		});
	});

	test("an off-topic refusal is still an answer to post", () => {
		const reply = assistant.readAssistantResponse(200, headers(), {
			answer: "I only answer questions about iHorizon.",
			refused: true
		});
		expect(reply.ok && reply.refused).toBe(true);
	});

	test("an empty or unreadable answer: unavailable", () => {
		for (const body of [{ answer: "  " }, null, "oops"])
			expect(
				assistant.readAssistantResponse(200, headers(), body)
			).toEqual({
				ok: false,
				error: "unavailable"
			});
	});

	test("the daily limit gives when it resets", () => {
		const body = { error: "daily limit reached", limit: 200, reset: 7200 };
		expect(
			assistant.readAssistantResponse(429, headers(), body, NOW)
		).toEqual({
			ok: false,
			error: "daily_limit",
			resetAt: NOW / 1000 + 7200
		});
		expect(
			assistant.readAssistantResponse(
				429,
				headers({ "x-ai-reset": "60" }),
				{ error: "daily limit reached" },
				NOW
			)
		).toEqual({
			ok: false,
			error: "daily_limit",
			resetAt: NOW / 1000 + 60
		});
		// Neither: the next 00:00 UTC.
		expect(
			assistant.readAssistantResponse(
				429,
				headers(),
				{ error: "daily limit reached" },
				NOW
			)
		).toEqual({
			ok: false,
			error: "daily_limit",
			resetAt: Date.UTC(2026, 11, 7) / 1000
		});
	});

	test("too many questions: the body's reset, never the daily headers", () => {
		// The x-ai-* headers describe the daily quota.
		const daily = { "x-ai-reset": "7200", "retry-after": "90" };
		expect(
			assistant.readAssistantResponse(
				429,
				headers(daily),
				{
					error: "too many questions",
					limit: 10,
					window: 1800,
					reset: 300
				},
				NOW
			)
		).toEqual({
			ok: false,
			error: "slow_down",
			limit: 10,
			windowSeconds: 1800,
			resetAt: NOW / 1000 + 300
		});
	});

	test("too many questions without a reset: retry-after, then a whole window", () => {
		expect(
			assistant.readAssistantResponse(
				429,
				headers({ "x-ai-reset": "7200", "retry-after": "90" }),
				{ error: "too many questions", limit: 10, window: 1800 },
				NOW
			)
		).toEqual({
			ok: false,
			error: "slow_down",
			limit: 10,
			windowSeconds: 1800,
			resetAt: NOW / 1000 + 90
		});
		// Nothing but the error: the gateway's current quota, a whole window.
		expect(
			assistant.readAssistantResponse(
				429,
				headers({ "x-ai-reset": "7200" }),
				{ error: "too many questions" },
				NOW
			)
		).toEqual({
			ok: false,
			error: "slow_down",
			limit: 10,
			windowSeconds: 1800,
			resetAt: NOW / 1000 + 1800
		});
	});

	test("the other errors", () => {
		const read = (status: number, error?: string) =>
			assistant.readAssistantResponse(status, headers(), { error });
		expect(read(429, "one question at a time")).toEqual({
			ok: false,
			error: "one_at_a_time"
		});
		expect(read(503, "assistant busy")).toEqual({
			ok: false,
			error: "busy"
		});
		expect(read(503, "assistant unavailable")).toEqual({
			ok: false,
			error: "unavailable"
		});
		expect(read(400, "invalid question")).toEqual({
			ok: false,
			error: "invalid"
		});
		expect(read(401, "unauthorized")).toEqual({
			ok: false,
			error: "unavailable"
		});
		expect(read(502)).toEqual({ ok: false, error: "unavailable" });
	});

	test("the slow-down message gives the quota and when to ask again", () => {
		expect(
			assistant.assistantErrorText(en, {
				ok: false,
				error: "slow_down",
				limit: 10,
				windowSeconds: 1800,
				resetAt: 1_800_000_000
			})
		).toBe(
			en.ai_mention_slow_down
				.replace("${questionCount}", "10")
				.replace("${minuteCount}", "30")
				.replace("${resetTime}", "<t:1800000000:R>")
		);
	});

	test("the daily limit message points at the reset", () => {
		expect(
			assistant.assistantErrorText(en, {
				ok: false,
				error: "daily_limit",
				resetAt: 1_800_000_000
			})
		).toBe(
			en.ai_mention_daily_limit.replace(
				"${resetTime}",
				"<t:1800000000:R>"
			)
		);
	});
});

describe("answerMention", () => {
	function repliable() {
		const replies: Record<string, unknown>[] = [];
		const msg = {
			author: { id: AUTHOR },
			guildId: GUILD,
			inGuild: () => true,
			guild: { members: { me: { id: BOT } } },
			channel: {
				isThread: () => false,
				permissionsFor: () => ({ has: () => true }),
				sendTyping: async () => undefined
			},
			reply: async (options: Record<string, unknown>) => {
				replies.push(options);
			}
		} as unknown as Message;
		return { msg, replies };
	}

	test("asks the gateway and replies without pinging anyone else", async () => {
		const calls: { url: string; init: RequestInit }[] = [];
		const realFetch = globalThis.fetch;
		globalThis.fetch = (async (url: string, init: RequestInit) => {
			calls.push({ url, init });
			return new Response(
				JSON.stringify({
					answer: "Use `/setup` @everyone",
					lang: "en",
					sources: [],
					refused: false
				}),
				{ status: 200, headers: { "content-type": "application/json" } }
			);
		}) as typeof fetch;
		const { msg, replies } = repliable();
		try {
			await assistant.answerMention(
				fakeClient as unknown as Client,
				msg,
				"how do I set up?",
				en
			);
		} finally {
			globalThis.fetch = realFetch;
		}

		expect(calls).toHaveLength(1);
		expect(calls[0].url).toBe(
			"http://127.0.0.1:31981/api/ihorizon/v1/ai/ask"
		);
		expect(calls[0].init.method).toBe("POST");
		expect(calls[0].init.headers).toEqual({
			"content-type": "application/json",
			"x-admin-key": "secret"
		});
		// The guild goes with the question: the gateway stores both.
		expect(JSON.parse(String(calls[0].init.body))).toEqual({
			question: "how do I set up?",
			userId: AUTHOR,
			guildId: GUILD
		});
		expect(replies).toHaveLength(1);
		expect(replies[0].content).toBe(
			`Use \`/setup\` @everyone\n\n-# ${en.ai_mention_disclaimer}`
		);
		expect(replies[0].allowedMentions).toEqual({
			parse: [],
			repliedUser: true
		});
	});

	test("a question too long is refused without calling the gateway", async () => {
		const realFetch = globalThis.fetch;
		let called = false;
		globalThis.fetch = (async () => {
			called = true;
			return new Response("{}");
		}) as unknown as typeof fetch;
		const { msg, replies } = repliable();
		try {
			await assistant.answerMention(
				fakeClient as unknown as Client,
				msg,
				"é".repeat(assistant.MAX_QUESTION_CHARS + 1),
				en
			);
		} finally {
			globalThis.fetch = realFetch;
		}
		expect(called).toBe(false);
		expect(replies[0].content).toBe(
			en.ai_mention_too_long.replace(
				"${maxCount}",
				String(assistant.MAX_QUESTION_CHARS)
			)
		);
	});

	test("too many questions in 30 minutes: told when to ask again", async () => {
		const realFetch = globalThis.fetch;
		globalThis.fetch = (async () =>
			new Response(
				JSON.stringify({
					error: "too many questions",
					limit: 10,
					window: 1800,
					reset: 300
				}),
				{
					status: 429,
					headers: { "retry-after": "300", "x-ai-reset": "40000" }
				}
			)) as unknown as typeof fetch;
		const { msg, replies } = repliable();
		const before = Math.ceil(Date.now() / 1000) + 300;
		try {
			await assistant.answerMention(
				fakeClient as unknown as Client,
				msg,
				"hello?",
				en
			);
		} finally {
			globalThis.fetch = realFetch;
		}
		const at = Number(/<t:(\d+):R>/.exec(String(replies[0].content))?.[1]);
		expect(at).toBeGreaterThanOrEqual(before);
		expect(at).toBeLessThanOrEqual(before + 5);
		expect(replies[0].content).toBe(
			en.ai_mention_slow_down
				.replace("${questionCount}", "10")
				.replace("${minuteCount}", "30")
				.replace("${resetTime}", `<t:${at}:R>`)
		);
	});

	test("a network error is an unavailable assistant, never a crash", async () => {
		const realFetch = globalThis.fetch;
		globalThis.fetch = (async () => {
			throw new TypeError("connection refused");
		}) as unknown as typeof fetch;
		const { msg, replies } = repliable();
		try {
			await assistant.answerMention(
				fakeClient as unknown as Client,
				msg,
				"hello?",
				en
			);
		} finally {
			globalThis.fetch = realFetch;
		}
		expect(replies[0].content).toBe(en.ai_mention_unavailable);
	});
});
