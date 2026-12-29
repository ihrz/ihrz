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
 * iHorizon's assistant, asked by mentioning the bot at the start of a
 * message: "@iHorizon how do I set up the welcome message?". There is no
 * command for it. The mention is also the default text-command prefix
 * (`@iHorizon help`), so the message-command handler
 * (`Events/interaction/messageCommandHandler.ts`) resolves the command first
 * and only sends here what it would not run: the two never both answer.
 *
 * The assistant (a model over the docs and the code) lives behind
 * HorizonGateway, `POST /api/ihorizon/v1/ai/ask` with the bot's
 * `x-admin-key`. The gateway enforces the quotas of each Discord account
 * (questions per UTC day, shared with the dashboard; questions per rolling
 * 30 minutes; one at a time) and finds the question's language itself.
 * Only servers in English or French: the assistant knows no other language.
 */

import {
	Client,
	cleanContent,
	Guild,
	Message,
	MessageFlags,
	PermissionFlagsBits,
	SendableChannels
} from "discord.js";

import { LanguageData } from "../../../types/languageData.js";
import {
	GatewayMethod,
	HorizonGatewayInternal
} from "../functions/apiUrlParser.js";
import { getCachedGuildValue } from "./guildConfigCache.js";
import { assistantIntroPayload } from "./guildWelcome.js";
import { mdLink } from "./lastfmCards.js";

/** Server languages the assistant answers in (`fr-ME` is the vulgar French). */
export const ASSISTANT_LANGUAGES: ReadonlySet<string> = new Set([
	"en-US",
	"fr-FR",
	"fr-ME"
]);
/** The gateway refuses longer questions, counted once whitespace is collapsed. */
export const MAX_QUESTION_CHARS = 500;
/** Discord's limit for a message's content. */
export const MESSAGE_LIMIT = 2000;
export const MAX_SOURCES = 3;

// A question waits in the gateway's queue when the model is busy: tens of
// seconds are normal.
const ASK_TIMEOUT_MS = 180_000;
// Discord shows "is typing" for 10 s after each call.
const TYPING_REFRESH_MS = 8_000;
const MAX_SOURCE_TITLE = 80;
const MAX_SOURCE_URL = 300;
// The sources never take the room of the answer.
const MAX_SOURCES_LINE = 600;
// The gateway's short-term quota, used only when its refusal leaves out
// `limit`, `window` or `reset`.
const SLOW_DOWN_LIMIT = 10;
const SLOW_DOWN_WINDOW_S = 1800;

export interface AssistantSource {
	title: string;
	url: string;
	kind?: string;
}

export type AssistantError =
	"one_at_a_time" | "busy" | "unavailable" | "invalid";

export type AssistantReply =
	| {
			ok: true;
			answer: string;
			sources: AssistantSource[];
			/** Off-topic: the answer says so, and is posted all the same. */
			refused: boolean;
	  }
	/** `resetAt`: Unix seconds, when the daily counter starts again. */
	| { ok: false; error: "daily_limit"; resetAt: number }
	/** Too many questions in the rolling window: `limit` questions every
	 * `windowSeconds`, one more allowed at `resetAt` (Unix seconds). */
	| {
			ok: false;
			error: "slow_down";
			limit: number;
			windowSeconds: number;
			resetAt: number;
	  }
	| { ok: false; error: AssistantError };

/**
 * The text after a mention of the bot that starts the message (`<@id>` or
 * the legacy `<@!id>`), or null. Replying to the bot with the ping on puts no
 * mention in the content, so a reply alone never asks anything.
 */
export function mentionedText(content: string, botId: string): string | null {
	const match = /^<@!?(\d+)>/.exec(content);
	if (!match || match[1] !== botId) return null;
	return content.slice(match[0].length).trim() || null;
}

/**
 * The assistant's replies this process posted (message ids, oldest first): a
 * reply to one of them asks another question without mentioning the bot
 * again. Each question is still answered on its own (no history is sent: a
 * 2B model gets lost in one). In memory only: after a restart, replying to an
 * older answer needs the mention again.
 */
const ANSWERS_KEPT = 5_000;
const answers = new Set<string>();

export function rememberAnswer(id: string): void {
	answers.delete(id);
	answers.add(id);
	if (answers.size > ANSWERS_KEPT) {
		const oldest = answers.values().next().value;
		if (oldest !== undefined) answers.delete(oldest);
	}
}

export function isAnswer(id: string | null | undefined): boolean {
	return !!id && answers.has(id);
}

/** The question of a reply to one of the assistant's answers: its text,
 * without a mention of the bot it may still start with. */
export function repliedText(content: string, botId: string): string | null {
	const match = /^<@!?(\d+)>/.exec(content);
	const text =
		match && match[1] === botId ? content.slice(match[0].length) : content;
	return text.trim() || null;
}

/** A server without a language set speaks English (`getLanguageData`). */
export function assistantSpeaks(guildLang: string | null | undefined): boolean {
	return ASSISTANT_LANGUAGES.has(guildLang || "en-US");
}

export function collapseWhitespace(text: string): string {
	return text.replace(/\s+/g, " ").trim();
}

/** Length in characters (code points), as the gateway counts it. */
export function questionLength(question: string): number {
	return Array.from(question).length;
}

/**
 * The question of a message that starts with a mention of iHorizon, when
 * the assistant may answer it: a member's message in a server whose
 * language is English or French, the gateway configured. Null otherwise
 * (the message then behaves as before). Only called for messages that are
 * not a text command.
 */
export async function mentionQuestion(
	client: Client,
	message: Message
): Promise<string | null> {
	if (
		!message.inGuild() ||
		message.author.bot ||
		message.webhookId ||
		message.system
	)
		return null;
	const botId = client.user?.id;
	// Self-hosted bots have no gateway key: no assistant.
	if (!botId || !client.config.api?.apiToken) return null;

	// "@iHorizon <question>", or a reply to one of the assistant's answers.
	const text =
		mentionedText(message.content, botId) ??
		(isAnswer(message.reference?.messageId)
			? repliedText(message.content, botId)
			: null);
	if (!text) return null;

	const guildLang = await getCachedGuildValue<string>(
		`${message.guildId}.GUILD.LANG.lang`
	);
	if (!assistantSpeaks(guildLang)) return null;

	// A server can turn the assistant off (/guildconfig ai-assistant disable).
	const aiDisabled = await getCachedGuildValue<boolean>(
		`${message.guildId}.GUILD.GUILD_CONFIG.aiAssistantDisabled`
	);
	if (aiDisabled) return null;

	// Mentions read as names ("@Kisakay", "#general"), not as ids.
	return collapseWhitespace(cleanContent(text, message.channel)) || null;
}

/** Shortens Markdown to `max` characters at a paragraph, line, sentence or
 * word boundary, and closes a code block it leaves open. */
export function fitMarkdown(text: string, max: number): string {
	if (text.length <= max) return text;

	const ellipsis = "…";
	const fence = "\n```";
	const room = Math.max(0, max - ellipsis.length - fence.length);
	// Never half of a surrogate pair (an emoji).
	let cut = text.slice(0, room).replace(/[\uD800-\uDBFF]$/, "");

	const floor = Math.floor(room * 0.6);
	const boundary = [
		cut.lastIndexOf("\n\n"),
		cut.lastIndexOf("\n"),
		lastSentenceEnd(cut),
		cut.lastIndexOf(" ")
	].find((index) => index >= floor);
	if (boundary !== undefined) cut = cut.slice(0, boundary);

	cut = `${cut.trimEnd()}${ellipsis}`;
	if ((cut.match(/```/g)?.length ?? 0) % 2 === 1) cut += fence;
	return cut;
}

function lastSentenceEnd(text: string): number {
	let end = -1;
	for (const match of text.matchAll(/[.!?](?=\s)/g)) end = match.index + 1;
	return end;
}

function hostOf(url: string): string {
	try {
		return new URL(url).hostname;
	} catch {
		return url;
	}
}

function sourceTitle(source: AssistantSource): string {
	const title = collapseWhitespace(source.title) || hostOf(source.url);
	return title.length > MAX_SOURCE_TITLE
		? `${title.slice(0, MAX_SOURCE_TITLE - 1).trimEnd()}…`
		: title;
}

/** Up to `MAX_SOURCES` links, https only, each once. */
function sourceLinks(sources: AssistantSource[]): string[] {
	const seen = new Set<string>();
	const links: string[] = [];
	for (const source of sources) {
		if (links.length >= MAX_SOURCES) break;
		if (
			!/^https:\/\//.test(source.url) ||
			source.url.length > MAX_SOURCE_URL ||
			seen.has(source.url)
		)
			continue;
		const link = mdLink(sourceTitle(source), source.url);
		if ([...links, link].join(" · ").length > MAX_SOURCES_LINE) break;
		seen.add(source.url);
		links.push(link);
	}
	return links;
}

/** The reply: the answer (Markdown, shortened to fit), its sources, and the
 * note that an AI wrote it. Always within Discord's 2000 characters. */
export function formatAnswer(
	lang: LanguageData,
	answer: string,
	sources: AssistantSource[]
): string {
	const links = sourceLinks(sources);
	// A replacer function: "$&" or "$'" in a title stays text.
	const sourcesLine = links.length
		? `-# ${lang.ai_mention_sources.replace("${sources}", () => links.join(" · "))}`
		: null;
	const footer = [sourcesLine, `-# ${lang.ai_mention_disclaimer}`]
		.filter((line): line is string => line !== null)
		.join("\n");
	const body = fitMarkdown(answer.trim(), MESSAGE_LIMIT - footer.length - 2);
	return `${body}\n\n${footer}`;
}

function nextUtcMidnight(now: number): number {
	const date = new Date(now);
	return (
		Date.UTC(
			date.getUTCFullYear(),
			date.getUTCMonth(),
			date.getUTCDate() + 1
		) / 1000
	);
}

/** A count of seconds the gateway gives (JSON number or header text), or
 * null when missing or unreadable. */
function seconds(value: unknown): number | null {
	const parsed =
		typeof value === "number"
			? value
			: typeof value === "string" && value.trim()
				? Number(value)
				: NaN;
	return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

function positive(value: unknown): number | null {
	return typeof value === "number" && Number.isFinite(value) && value > 0
		? value
		: null;
}

/** Unix seconds, `delay` seconds after `now` (ms). */
function after(now: number, delay: number): number {
	return Math.ceil(now / 1000 + delay);
}

function isSource(value: unknown): value is AssistantSource {
	const source = value as AssistantSource | null;
	return (
		typeof source === "object" &&
		source !== null &&
		typeof source.title === "string" &&
		typeof source.url === "string"
	);
}

/** The gateway's answer, read from its status and JSON body. */
export function readAssistantResponse(
	status: number,
	headers: Headers,
	body: unknown,
	now: number = Date.now()
): AssistantReply {
	const data = (
		body !== null && typeof body === "object" ? body : {}
	) as Record<string, unknown>;

	if (status === 200) {
		if (typeof data.answer !== "string" || !data.answer.trim())
			return { ok: false, error: "unavailable" };
		return {
			ok: true,
			answer: data.answer,
			sources: Array.isArray(data.sources)
				? data.sources.filter(isSource)
				: [],
			refused: data.refused === true
		};
	}

	const error = typeof data.error === "string" ? data.error : "";
	switch (status) {
		case 400:
			return { ok: false, error: "invalid" };
		case 429:
			if (error === "daily limit reached") {
				// Body `reset`, else `x-ai-reset`, else the next 00:00 UTC.
				const delay =
					seconds(data.reset) ?? seconds(headers.get("x-ai-reset"));
				return {
					ok: false,
					error: "daily_limit",
					resetAt:
						delay === null
							? nextUtcMidnight(now)
							: after(now, delay)
				};
			}
			if (error === "too many questions") {
				// The x-ai-* headers describe the daily quota: body `reset`,
				// else `retry-after`, else a whole window.
				const windowSeconds =
					positive(data.window) ?? SLOW_DOWN_WINDOW_S;
				return {
					ok: false,
					error: "slow_down",
					limit: positive(data.limit) ?? SLOW_DOWN_LIMIT,
					windowSeconds,
					resetAt: after(
						now,
						seconds(data.reset) ??
							seconds(headers.get("retry-after")) ??
							windowSeconds
					)
				};
			}
			return {
				ok: false,
				error:
					error === "one question at a time"
						? "one_at_a_time"
						: "busy"
			};
		case 503:
			return {
				ok: false,
				error: error === "assistant busy" ? "busy" : "unavailable"
			};
		default:
			return { ok: false, error: "unavailable" };
	}
}

/** Asks HorizonGateway (local URL first, like the other bot-to-gateway
 * calls). The gateway keeps the question and its answer 90 days with the
 * author and the server (the bot owners read them in the dashboard; the
 * notes `ai_mention_disclaimer` and `ai_intro_footer` say so). Never throws:
 * a network error is an unavailable assistant. */
export async function askAssistant(
	client: Client,
	question: string,
	userId: string,
	guildId: string
): Promise<AssistantReply> {
	let response: Response;
	try {
		response = await fetch(HorizonGatewayInternal(GatewayMethod.AiAsk), {
			method: "POST",
			headers: {
				"content-type": "application/json",
				"x-admin-key": client.config.api.apiToken
			},
			body: JSON.stringify({ question, userId, guildId }),
			signal: AbortSignal.timeout(ASK_TIMEOUT_MS)
		});
	} catch (error) {
		// Unreachable, or no answer within ASK_TIMEOUT_MS.
		logger.warn(`[assistant] Gateway call failed (${String(error)})`);
		return { ok: false, error: "unavailable" };
	}

	const body: unknown = await response.json().catch(() => null);
	const reply = readAssistantResponse(
		response.status,
		response.headers,
		body
	);
	if (response.status === 401) {
		logger.err(
			"[assistant] Gateway refused the API token (HORIZON_API_TOKEN)"
		);
	} else if (!reply.ok && reply.error === "unavailable") {
		logger.warn(`[assistant] Gateway answered HTTP ${response.status}`);
	}
	return reply;
}

export function assistantErrorText(
	lang: LanguageData,
	reply: Exclude<AssistantReply, { ok: true }>
): string {
	switch (reply.error) {
		case "daily_limit":
			return lang.ai_mention_daily_limit.replace(
				"${resetTime}",
				`<t:${reply.resetAt}:R>`
			);
		case "slow_down":
			return lang.ai_mention_slow_down
				.replace("${questionCount}", String(reply.limit))
				.replace(
					"${minuteCount}",
					String(Math.max(1, Math.round(reply.windowSeconds / 60)))
				)
				.replace("${resetTime}", `<t:${reply.resetAt}:R>`);
		case "one_at_a_time":
			return lang.ai_mention_one_at_a_time;
		case "busy":
			return lang.ai_mention_busy;
		case "invalid":
			return lang.ai_mention_invalid;
		default:
			return lang.ai_mention_unavailable;
	}
}

function botCanReply(message: Message<true>): boolean {
	const me = message.guild.members.me;
	if (!me) return false;
	const send = message.channel.isThread()
		? PermissionFlagsBits.SendMessagesInThreads
		: PermissionFlagsBits.SendMessages;
	return (
		message.channel
			.permissionsFor(me)
			?.has([
				PermissionFlagsBits.ViewChannel,
				send,
				PermissionFlagsBits.ReadMessageHistory
			]) ?? false
	);
}

function reply(message: Message<true>, content: string) {
	return message.reply({
		content,
		// The answer is the model's text: it never pings anyone but the author.
		allowedMentions: { parse: [], repliedUser: true },
		flags: MessageFlags.SuppressEmbeds,
		failIfNotExists: false
	});
}

/** Shows "iHorizon is typing" until `task` ends. */
async function whileTyping<T>(
	message: Message<true>,
	task: () => Promise<T>
): Promise<T> {
	const typing = () => {
		message.channel.sendTyping().catch(() => undefined);
	};
	typing();
	const timer = setInterval(typing, TYPING_REFRESH_MS);
	try {
		return await task();
	} finally {
		clearInterval(timer);
	}
}

/**
 * Right after the arrival card (guildCreate.ts), on a server where the
 * assistant answers (English or French, gateway configured): how to ask it a
 * question. Not remembered as an answer: the answers are kept in memory only,
 * and this message stays in the channel for months (a reply to it would work
 * until the next restart only). Reads the language just set by `setLangByRegion` from the database (not the
 * 30 s cache). Never throws.
 */
export async function sendAssistantIntro(
	client: Client,
	guild: Guild,
	channel: SendableChannels,
	lang: LanguageData
): Promise<void> {
	try {
		const botId = client.user?.id;
		if (!botId || !client.config.api?.apiToken) return;
		const guildLang = await client.db.get(`${guild.id}.GUILD.LANG.lang`);
		if (!assistantSpeaks(typeof guildLang === "string" ? guildLang : null))
			return;
		await channel.send(
			assistantIntroPayload(
				client,
				lang,
				typeof guildLang === "string" ? guildLang : null
			)
		);
	} catch (error) {
		logger.warn(`[assistant] Could not send the intro (${String(error)})`);
	}
}

/** Answers a question found by `mentionQuestion`, in reply to its message.
 * Never throws. */
export async function answerMention(
	client: Client,
	message: Message,
	question: string,
	lang: LanguageData
): Promise<void> {
	try {
		if (!message.inGuild() || !botCanReply(message)) return;

		if (questionLength(question) > MAX_QUESTION_CHARS) {
			const sent = await reply(
				message,
				lang.ai_mention_too_long.replace(
					"${maxCount}",
					String(MAX_QUESTION_CHARS)
				)
			);
			rememberAnswer(sent.id);
			return;
		}

		const answer = await whileTyping(message, () =>
			askAssistant(client, question, message.author.id, message.guildId)
		);
		const sent = await reply(
			message,
			answer.ok
				? formatAnswer(lang, answer.answer, answer.sources)
				: assistantErrorText(lang, answer)
		);
		// Replying to it asks another question (`mentionQuestion`).
		rememberAnswer(sent.id);
	} catch (error) {
		logger.err(`[assistant] Could not answer a mention: ${String(error)}`);
	}
}
