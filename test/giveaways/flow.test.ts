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

import { afterAll, beforeEach, describe, expect, test } from "bun:test";
import { DiscordAPIError, RESTJSONErrorCodes } from "discord.js";

import { initTables, resetTables } from "../../src/core/database/tables.ts";
import { GiveawayManager } from "../../src/core/modules/giveawaysManager.ts";
import { GiveawayLook } from "../../src/core/modules/giveawayLook.ts";
import { clientModules, clientFunc } from "../clientDi.ts";

const GUILD = "900000000000000001";
const CHANNEL = "900000000000000002";
const MESSAGE = "900000000000000003";
const HOST = "900000000000000004";
const ALICE = "900000000000000005";
const V2 = 32768;

type Payload = {
	embeds?: unknown[];
	components?: unknown[];
	files?: { name: string }[];
	flags?: number[];
	content?: string;
};

const g = globalThis as { client?: unknown };
const before = g.client;
let look: GiveawayLook | null = null;
let rows = new Map<string, unknown>();
let sent: Payload[] = [];
let edits: Payload[] = [];
let replies: Payload[] = [];
let manager: GiveawayManager;

const plain = (v: unknown) => JSON.parse(JSON.stringify(v));
const guild = {
	id: GUILD,
	name: "Night Owls",
	memberCount: 10,
	channels: { fetch: async () => channel }
};
const message = {
	id: MESSAGE,
	channelId: CHANNEL,
	guildId: GUILD,
	guild,
	edit: async (p: Payload) => void edits.push(plain(p)),
	reply: async (p: Payload) => void replies.push(plain(p))
};
const channel = {
	id: CHANNEL,
	guildId: GUILD,
	guild,
	isTextBased: () => true,
	messages: { fetch: async () => message },
	client: {
		func: {
            ...clientFunc(),
            method: {
				channelSend: async (_: unknown, p: Payload) => {
					sent.push(p);
					return message;
				}
			}
		},
        modules: clientModules()
    }
};

beforeEach(async () => {
	rows = new Map();
	[sent, edits, replies] = [[], [], []];
	look = null;
	g.client = {
		options: {},
		on: () => undefined,
		inShard: () => true,
		guilds: { fetch: async () => guild },
		iHorizon_Emojis: {},
		db: {
			get: async (key: string) =>
				key === `${GUILD}.GUILD.GIVEAWAY_CONFIG` ? look : null
		},
		func: {
            ...clientFunc(),
            method: {
				reply: async (_: unknown, p: Payload) =>
					void replies.push(plain(p))
			},
			displayBotName: {
				footerBuilder: async () => ({
					text: "iHorizon",
					iconURL: "attachment://footer_icon.png"
				}),
				footerAttachmentBuilder: async () => ({
					attachment: "x",
					name: "footer_icon.png"
				})
			}
		},
        modules: clientModules()
    };
	await initTables(
		{
			db: {
				table: async () => ({
					get: async (k: string) => structuredClone(rows.get(k)),
					set: async (k: string, v: unknown) => {
						rows.set(k, structuredClone(v));
					},
					delete: async (k: string) => rows.delete(k)
				})
			}
		} as never,
		["giveawaysTable", "metasTable"]
	);
	manager = new GiveawayManager({
		storage: "",
		config: {
			botsCanWin: false,
			embedColor: "#9a5af2",
			embedColorEnd: "#2f3136",
			reaction: "🎉",
			forceUpdateEvery: 60_000,
			endedGiveawaysLifetime: 1
		}
	});
});

afterAll(() => {
	resetTables();
	g.client = before;
});

const start = (imageFile?: { attachment: Buffer; name: string }) =>
	manager.create(channel as never, {
		duration: 60_000,
		prize: "Nitro",
		winnerCount: 1,
		hostedBy: HOST,
		embedImageURL: "https://example.org/a.png",
		imageFile,
		requirement: { type: "none", value: null }
	});

const press = () =>
	manager.addEntries({
		message,
		guildId: GUILD,
		guild,
		user: { id: ALICE, toString: () => `<@${ALICE}>` },
		member: { user: { id: ALICE } },
		deferUpdate: async () => undefined
	} as never);

const stored = () =>
	rows.get(MESSAGE) as {
		embedImageURL: string;
		look: GiveawayLook;
		winners: string[];
	};

describe("a giveaway from its start to its end", () => {
	test("by default: iHorizon's embed, with the bot's picture", async () => {
		await start();
		expect(sent[0].files?.map((f) => f.name)).toEqual(["footer_icon.png"]);
		expect(sent[0].embeds).toHaveLength(1);
		expect(stored().look.style).toBe("embed");
		expect(stored().embedImageURL).toBe("https://example.org/a.png");
	});

	test("an image sent as a file is posted with the message, and kept by every edit", async () => {
		look = { style: "card" };
		await start({ attachment: Buffer.from("x"), name: "giveaway.gif" });
		expect(sent[0].files?.map((f) => f.name)).toEqual(["giveaway.gif"]);
		expect(stored().embedImageURL).toBe("attachment://giveaway.gif");

		await press();
		await manager.end(g.client as never, MESSAGE);
		expect(edits).toHaveLength(2);
		for (const edit of edits) {
			expect(edit.flags).toEqual([V2]);
			expect(edit.files).toBeUndefined();
			expect(JSON.stringify(edit)).toContain("attachment://giveaway.gif");
		}
		expect(stored().winners).toEqual([ALICE]);
		expect(replies[0].content).toContain(`<@${ALICE}>`);
	});

	test("the look is the one it started with, whatever the setting becomes", async () => {
		look = { style: "card" };
		await start();
		look = { style: "embed" };
		await press();
		expect(edits[0].flags).toEqual([V2]);
		expect(edits[0].embeds).toBeUndefined();
	});

	test("nobody entered: said once, and a reroll still draws the message", async () => {
		await start();
		await manager.end(g.client as never, MESSAGE);
		expect(stored().winners).toEqual([]);
		expect(replies).toHaveLength(1);
		await manager.reroll(g.client as never, MESSAGE);
		expect(edits).toHaveLength(2);
		expect(replies).toHaveLength(2);
	});

	test("the message is gone at the end: the giveaway is forgotten, nothing is posted", async () => {
		await start();
		const { fetch } = channel.messages;
		channel.messages.fetch = async () => {
			throw new DiscordAPIError(
				{
					code: RESTJSONErrorCodes.UnknownMessage,
					message: "Unknown Message"
				},
				RESTJSONErrorCodes.UnknownMessage,
				404,
				"GET",
				"/x",
				{}
			);
		};
		try {
			await manager.end(g.client as never, MESSAGE);
		} finally {
			channel.messages.fetch = fetch;
		}
		expect(rows.has(MESSAGE)).toBe(false);
		expect(replies).toHaveLength(0);
	});

	test("the message can't be read at the end (no Read Message History): the giveaway is kept, nothing is posted", async () => {
		await start();
		const { fetch } = channel.messages;
		channel.messages.fetch = async () => {
			throw new DiscordAPIError(
				{
					code: RESTJSONErrorCodes.MissingAccess,
					message: "Missing Access"
				},
				RESTJSONErrorCodes.MissingAccess,
				403,
				"GET",
				"/x",
				{}
			);
		};
		try {
			await manager.end(g.client as never, MESSAGE);
		} finally {
			channel.messages.fetch = fetch;
		}
		expect(rows.has(MESSAGE)).toBe(true);
		expect(replies).toHaveLength(0);
	});
});
