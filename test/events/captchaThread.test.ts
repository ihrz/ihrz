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

import { beforeEach, describe, expect, mock, test } from "bun:test";
import { EventEmitter } from "node:events";
import {
	ChannelType,
	type Client,
	type GuildMember,
	PermissionFlagsBits,
	PermissionsBitField
} from "discord.js";

import { readyTables } from "../readyTables.ts";
import lang from "../../src/lang/en-US.ts";

mock.module("../../src/Events/client/ready.js", () => readyTables());
mock.module("../../src/core/captcha.js", () => ({
	default: async () => ({ code: "ABC1234", image: Buffer.from("png") })
}));

const arrival = await import("../../src/core/modules/memberArrival.ts");
const ticketThreads = await import("../../src/core/modules/ticketThreads.ts");
const { event } = await import("../../src/Events/security/onMemberJoin.ts");
const { subCommand } =
	await import("../../src/Interaction/HybridCommands/security/!captcha-mode.ts");

const GUILD = "100000000000000020";
const BOT = "900000000000000020";
const ALL_BOT = [
	"ViewChannel",
	"SendMessages",
	"CreatePrivateThreads",
	"SendMessagesInThreads",
	"ManageThreads",
	"EmbedLinks"
] as const;
type Flag = keyof typeof PermissionFlagsBits;

let joined = 1_700_000_000_000;
let log: string[];
beforeEach(() => {
	arrival.resetArrivals();
	log = [];
});

/** A place messages are posted in (the channel, or a thread). */
function place(name: string, canSend = true) {
	const collectors: EventEmitter[] = [];
	const here = {
		collectors,
		sent: [] as string[],
		send: async ({ content }: { content: string }) => {
			if (!canSend) throw new Error("Missing Permissions");
			here.sent.push(content);
			log.push(`send:${name}`);
			return {
				channel: here,
				edit: async ({ content: next }: { content: string }) =>
					void here.sent.push(next),
				delete: async () => void log.push(`delete-message:${name}`)
			};
		},
		createMessageCollector: ({
			filter
		}: {
			filter: (m: unknown) => boolean;
		}) => {
			const collector = Object.assign(new EventEmitter(), {
				stop: (reason: string) => collector.emit("end", null, reason)
			});
			collectors.push(collector);
			Object.assign(here, {
				say: async (authorId: string, content: string) => {
					const m = {
						author: { id: authorId },
						content,
						delete: async () => {}
					};
					if (filter(m)) collector.emit("collect", m);
					await Bun.sleep(5);
				}
			});
			return collector;
		},
		say: (() => Promise.resolve()) as (
			authorId: string,
			content: string
		) => Promise<void>,
		delete: async () => void log.push(`delete:${name}`)
	};
	return here;
}

function world(
	security: Record<string, unknown>,
	{
		botPerms = ALL_BOT as readonly Flag[],
		everyone = [] as readonly Flag[],
		addFails = false,
		threadSends = true
	} = {}
) {
	const threads: (ReturnType<typeof place> & { options: unknown })[] = [];
	const guild = {
		id: GUILD,
		members: {
			me: { id: BOT, permissions: new PermissionsBitField() },
			fetch: async () => member
		},
		roles: { cache: new Map([[GUILD, { id: GUILD }]]) },
		channels: { cache: new Map<string, unknown>() }
	};
	const channel = {
		...place("channel"),
		id: "5",
		type: ChannelType.GuildText,
		guild,
		toString: () => "<#5>",
		permissionsFor: (who: { id: string }) =>
			new PermissionsBitField([
				...(who.id === BOT ? botPerms : everyone)
			]),
		threads: {
			create: async (options: unknown) => {
				const n = `thread${threads.length + 1}`;
				const thread = {
					...place(n, threadSends),
					id: n,
					options,
					members: {
						add: async (id: string) => {
							if (addFails) throw new Error("Unknown Member");
							log.push(`add:${n}:${id}`);
						}
					}
				};
				// `place` answers with itself: the thread is where it posts.
				const send = thread.send;
				thread.send = async (o) => ({
					...(await send(o)),
					channel: thread
				});
				thread.createMessageCollector = (o) => {
					const base = place(n);
					const collector = base.createMessageCollector(o);
					thread.say = base.say;
					return collector;
				};
				threads.push(thread);
				return thread;
			}
		}
	};
	guild.channels.cache.set("5", channel);
	const store: Record<string, unknown> = {
		[`${GUILD}.SECURITY`]: { channel: "5", role: "11", ...security }
	};
	const replies: string[] = [];
	const client = {
		user: { id: BOT },
		modules: { ticketThreads },
		iHorizon_Emojis: { Schedule: "" },
		db: {
			get: async (key: string) => store[key] ?? null,
			set: async (key: string, value: unknown) =>
				void (store[key] = value)
		},
		func: {
			getLanguageData: async () => lang,
			method: {
				interactionSend: async (
					_i: unknown,
					{ content }: { content: string }
				) => void replies.push(content)
			}
		}
	} as unknown as Client;
	const newMember = (id: string) =>
		({
			id,
			user: { id, bot: false, username: `user-${id}` },
			joinedTimestamp: ++joined,
			guild,
			toString: () => `<@${id}>`,
			roles: {
				add: async (role: string) =>
					void log.push(`role+${role}:${id}`),
				remove: async () => {}
			},
			kick: async () => void log.push(`kick:${id}`)
		}) as unknown as GuildMember;
	const member = newMember("7");
	const setMode = (mode: string) =>
		subCommand.run(
			client,
			{
				guildId: GUILD,
				guild,
				member: {},
				channel: {},
				user: { toString: () => "<@1>" },
				options: { getString: () => mode }
			} as never,
			lang as never,
			{} as never
		);
	return {
		client,
		channel,
		threads,
		member,
		newMember,
		store,
		replies,
		setMode
	};
}

describe("captcha in a private thread", () => {
	test("one private thread each, deleted once the captcha is solved", async () => {
		const w = world({ captchaType: "thread" });
		const other = w.newMember("8");
		await Promise.all([
			event.run(w.client, w.member),
			event.run(w.client, other)
		]);
		expect(w.threads).toHaveLength(2);
		expect(w.channel.sent).toHaveLength(0);
		expect(w.threads[0]!.options).toMatchObject({
			name: "user-7",
			type: ChannelType.PrivateThread,
			invitable: false
		});
		expect(w.threads[0]!.sent[0]).toContain("<@7>");

		// Staff who see the thread can't answer for the member.
		await w.threads[0]!.say("1", "ABC1234");
		expect(log).not.toContain("role+11:7");
		await w.threads[0]!.say("7", "ABC1234");
		expect(log).toContain("role+11:7");
		expect(log).toContain("delete:thread1");
		expect(log).not.toContain("delete:thread2");
		expect(log).not.toContain("kick:7");
	});

	test("deleted, and the member kicked, after three wrong answers", async () => {
		const w = world({ captchaType: "thread" });
		await event.run(w.client, w.member);
		for (let i = 0; i < 3; i++) await w.threads[0]!.say("7", "WRONG");
		expect(log).toContain("kick:7");
		expect(log.filter((l) => l === "delete:thread1")).toHaveLength(1);
		expect(log).not.toContain("role+11:7");
	});

	test("without the mode, posted in the channel as before", async () => {
		const w = world({});
		await event.run(w.client, w.member);
		expect(w.threads).toHaveLength(0);
		expect(log).toEqual(["send:channel"]);
	});

	test("a thread that can't be opened: the channel, never no captcha", async () => {
		const noPerm = world(
			{ captchaType: "thread" },
			{ botPerms: ["ViewChannel", "SendMessages"] }
		);
		await event.run(noPerm.client, noPerm.member);
		expect(noPerm.threads).toHaveLength(0);
		expect(noPerm.channel.sent[0]).toContain("<@7>"); // still pinged
		expect(log).toEqual(["send:channel"]);

		log = [];
		const notAdded = world({ captchaType: "thread" }, { addFails: true });
		await event.run(notAdded.client, notAdded.member);
		expect(log).toEqual(["delete:thread1", "send:channel"]);
	});

	test("a captcha that can't be sent leaves no empty thread", async () => {
		const w = world({ captchaType: "thread" }, { threadSends: false });
		await event.run(w.client, w.member);
		expect(log).toEqual(["add:thread1:7", "delete:thread1"]);
	});
});

describe("/security captcha-mode", () => {
	const KEY = `${GUILD}.SECURITY.captchaType`;

	test("saves the mode, and says what new members are missing", async () => {
		const w = world({}, { everyone: ["ViewChannel"] });
		await w.setMode("thread");
		expect(w.store[KEY]).toBe("thread");
		expect(w.replies[0]).toContain(
			"`ReadMessageHistory`, `SendMessagesInThreads`"
		);
		await w.setMode("channel");
		expect(w.store[KEY]).toBe("channel");
	});

	test("no warning when new members can answer", async () => {
		const w = world(
			{},
			{
				everyone: [
					"ViewChannel",
					"ReadMessageHistory",
					"SendMessagesInThreads"
				]
			}
		);
		await w.setMode("thread");
		expect(w.replies[0]!.split("\n")).toHaveLength(1);
	});

	test("refused without a channel, or when the bot can't open threads", async () => {
		const none = world({ channel: undefined });
		await none.setMode("thread");
		expect(none.store[KEY]).toBeUndefined();
		expect(none.replies[0]).toBe(lang.security_captcha_mode_no_channel);

		const w = world({}, { botPerms: ["ViewChannel", "SendMessages"] });
		await w.setMode("thread");
		expect(w.store[KEY]).toBeUndefined();
		expect(w.replies[0]).toContain("`CreatePrivateThreads`");
	});
});
