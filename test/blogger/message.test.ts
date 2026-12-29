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

import { afterAll, describe, expect, test } from "bun:test";
import { subCommand } from "../../src/Interaction/SlashCommands/blogger/!message.ts";
import { BloggerNotifier } from "../../src/core/Blogger.ts";
import { generateCustomMessagePreview } from "../../src/core/functions/method/messages.ts";
import langs from "../../src/exports/lang.ts";
import enUS from "../../src/lang/en-US.ts";

// /blogger config message: the server's own message for a new article, saved
// from a modal, removed by the default button, used when an article comes out.
const GUILD = "100000000000000000";
const CHANNEL = "200000000000000001";
const OWNER = "300000000000000001";
const PATH = `${GUILD}.BLOGGER.message`;

const user = {
	id: OWNER,
	username: "owner",
	createdAt: new Date(0),
	toString: () => `<@${OWNER}>`
};

function fakeDb(store: Record<string, unknown>) {
	return {
		get: async (key: string) => store[key] ?? null,
		set: async (key: string, value: unknown) => void (store[key] = value),
		delete: async (key: string) => void delete store[key],
		push: async () => {}
	};
}

type Field = { name: string; value: string };

async function open(store: Record<string, unknown>, lang = enUS) {
	let shown!: { data: { fields: Field[] } };
	let onCollect!: (i: unknown) => Promise<void>;
	const client = {
		user,
		db: fakeDb(store),
		func: {
			method: {
				generateCustomMessagePreview,
				interactionSend: async (
					_: unknown,
					payload: { embeds: (typeof shown)[] }
				) => {
					shown = payload.embeds[0]!;
					return {
						edit: async () => {},
						createMessageComponentCollector: () => ({
							on: (name: string, run: typeof onCollect) => {
								if (name === "collect") onCollect = run;
							}
						})
					};
				}
			},
			modalHelper: {
				iHorizonModalResolve: async (
					_: unknown,
					i: { typed: string }
				) => ({
					fields: { getTextInputValue: () => i.typed },
					reply: async () => {}
				})
			}
		}
	};
	await subCommand.run(
		client as never,
		{
			member: {},
			user,
			channel: {},
			guildId: GUILD,
			guild: { id: GUILD, name: "Test", memberCount: 3 }
		} as never,
		lang as never,
		undefined as never
	);
	const click = (id: string, typed = "", by = OWNER) =>
		onCollect({
			customId: `bloggerMessage-${id}-message`,
			user: { id: by },
			typed,
			reply: async () => {}
		});
	return { click, fields: () => shown.data.fields };
}

describe("/blogger config message", () => {
	test("saves the message typed, then goes back to the default one", async () => {
		const store: Record<string, unknown> = {};
		const panel = await open(store);
		expect(panel.fields()[0]!.value).toBe(
			enUS.ranksSetMessage_help_embed_fields_custom_name_empy
		);

		await panel.click("set", "**{articleTitle}**");
		expect(store[PATH]).toBe("**{articleTitle}**");
		expect(panel.fields()[0]!.value).toContain("**{articleTitle}**");

		await panel.click("default");
		expect(PATH in store).toBe(false);
		expect(panel.fields()[0]!.value).toBe(
			enUS.ranksSetMessage_help_embed_fields_custom_name_empy
		);
	});

	test("ignores the clicks of another member", async () => {
		const store: Record<string, unknown> = {};
		const panel = await open(store);
		await panel.click("set", "hello", "300000000000000002");
		expect(store).toEqual({});
	});

	test("the longest message fits Discord's limits, in every language", async () => {
		for (const load of Object.values(langs)) {
			const { default: lang } = await load();
			const panel = await open(
				{ [PATH]: "{memberMention}".repeat(33) },
				lang as typeof enUS
			);
			for (const field of panel.fields())
				expect(field.value.length).toBeLessThanOrEqual(1024);
		}
	});
});

describe("a new article", () => {
	const before = Object.getOwnPropertyDescriptor(globalThis, "client");
	afterAll(() => {
		if (before) Object.defineProperty(globalThis, "client", before);
		else delete (globalThis as { client?: unknown }).client;
	});

	async function announce(message?: string) {
		const sent: string[] = [];
		const guild = {
			id: GUILD,
			name: "Test",
			memberCount: 3,
			channels: {
				fetch: async () => ({
					send: async (p: { content: string }) => sent.push(p.content)
				})
			}
		};
		Object.defineProperty(globalThis, "client", {
			configurable: true,
			writable: true,
			value: {
				user,
				db: fakeDb({
					[`${GUILD}.BLOGGER`]: {
						enabled: true,
						message,
						blogs: [{ id: "1", rss: "feed", channelId: CHANNEL }]
					}
				}),
				func: {
					method: { generateCustomMessagePreview },
					getLanguageData: async () => enUS
				},
				guilds: {
					cache: new Map([[GUILD, guild]]),
					fetch: async () => guild
				}
			}
		});
		// Private: the feed and the refresh loop are replaced or called by hand.
		const notifier = new BloggerNotifier() as unknown as {
			delay: () => Promise<void>;
			parseFeed: () => Promise<unknown>;
			refresh: () => Promise<void>;
		};
		notifier.delay = async () => {};
		notifier.parseFeed = async () => ({
			title: "My blog",
			items: [
				{
					title: "Hello",
					link: "https://example.com/hello",
					author: "Ana",
					id: "hello",
					pubDate: new Date()
				}
			]
		});
		await notifier.refresh();
		return sent;
	}

	test("uses the server's message", async () => {
		expect(
			await announce("[{articleTitle}]({articleLink}) - {blogName}")
		).toEqual(["[Hello](https://example.com/hello) - My blog"]);
	});

	test("keeps the default message without one", async () => {
		const [content] = await announce();
		expect(content).toContain("New article published!");
		expect(content).toContain("**Hello** by Ana");
	});
});
