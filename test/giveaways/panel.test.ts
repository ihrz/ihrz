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

import { afterEach, beforeEach, expect, jest, test } from "bun:test";
import { Collector } from "discord.js";

import en from "../../src/lang/en-US.ts";
import { subCommand } from "../../src/Interaction/HybridCommands/giveaway/!go.ts";
import { clientModules, clientFunc } from "../clientDi.ts";

const HOST = "900000000000000004";
const CHANNEL = "900000000000000002";
const MINUTE = 60_000;

type Json = { custom_id?: string; content?: string; components?: Json[] };
type Edit = { text: string; ids: string[]; files?: { name: string }[] };

// The real timers of discord.js, fed by hand.
const RealCollector = Collector as unknown as new (
	client: unknown,
	options: { time: number }
) => Collector<string, unknown>;

let edits: Edit[] = [];
let created: { winnerCount: number; imageFile: unknown }[] = [];
let collectors: Collector<string, unknown>[] = [];
let sendable = true;

const flat = (c: Json): Json[] => [c, ...(c.components ?? []).flatMap(flat)];
const last = () => edits.at(-1)!;

const message = {
	edit: async (payload: {
		components: { toJSON(): Json }[];
		files?: { name: string }[];
	}) => {
		const all = payload.components.flatMap((c) => flat(c.toJSON()));
		edits.push({
			text: all.map((c) => c.content ?? "").join("\n"),
			ids: all.flatMap((c) => c.custom_id ?? []),
			files: payload.files
		});
	},
	createMessageComponentCollector: ({ time }: { time: number }) => {
		const collector = new RealCollector({}, { time });
		collectors.push(collector);
		return collector;
	}
};

const client = {
	user: { id: "bot" },
	db: { get: async () => null },
	iHorizon_Emojis: new Proxy({}, { get: () => "<:icon:123456789012345678>" }),
	timeCalculator: {
		to_ms: () => 60 * MINUTE,
		to_beautiful_string: () => "1 hour"
	},
	giveawaysManager: {
		create: async (
			_: unknown,
			data: { winnerCount: number; imageFile: unknown }
		) => void created.push(data)
	},
	func: {
        ...clientFunc(),
        ihorizon_logs: async () => undefined,
		method: {
			isMessage: () => true,
			number: () => 0,
			string: (_: unknown, i: number) => [null, "1h", "none", "Nitro"][i],
			isNumber: (v: string) => /^\d+$/.test(v),
			interactionSend: async () => message
		}
	},
    modules: clientModules()
};

const tick = async () => {
	for (let i = 0; i < 30; i++) await Promise.resolve();
};
const click = async (customId: string) => {
	collectors[2].emit("collect", {
		customId,
		user: { id: HOST },
		deferUpdate: async () => undefined
	} as never);
	await tick();
};
/** Picks "Winners" in the menu and answers its form. */
const setWinners = async (value: string) => {
	collectors[0].emit("collect", {
		values: ["winners"],
		user: { id: HOST },
		showModal: async () => undefined,
		awaitModalSubmit: async () => ({
			id: String(Math.random()).slice(2),
			deferUpdate: async () => undefined,
			fields: { getTextInputValue: () => value }
		})
	} as never);
	await tick();
};

beforeEach(async () => {
	jest.useFakeTimers();
	[edits, created, collectors, sendable] = [[], [], [], true];
	await subCommand.run(
		client as never,
		{
			member: { user: { id: HOST } },
			channel: { id: CHANNEL },
			guild: {
				id: "900000000000000001",
				channels: {
					cache: {
						get: () => ({
							isSendable: () => sendable,
							toString: () => `<#${CHANNEL}>`
						})
					}
				}
			}
		} as never,
		en as never,
		[]
	);
});

afterEach(() => {
	jest.useRealTimers();
});

const needWinners = en.gw_go_need_winners.replace("${emoji_No}", "").trim();

test("a refused launch says why and keeps the panel: back, correct, launch", async () => {
	await click("gw_go_launch");
	expect(last().text).toContain(needWinners);
	expect(last().ids).toEqual(["gw_go_back"]);
	expect(created).toEqual([]);

	await click("gw_go_back");
	expect(last().text).toContain("Nitro");
	expect(last().ids).toContain("gw_go_launch");

	await setWinners("2");
	await click("gw_go_launch");
	expect(created.map((c) => c.winnerCount)).toEqual([2]);
	expect(last().ids).toEqual([]);
	expect(collectors.every((c) => c.ended)).toBe(true);
});

test("the button back works for 10 minutes, then the panel is closed", async () => {
	await click("gw_go_launch");
	jest.advanceTimersByTime(9 * MINUTE);
	await tick();
	expect(last().ids).toEqual(["gw_go_back"]);

	jest.advanceTimersByTime(2 * MINUTE);
	await tick();
	expect(last().text).toContain(en.gw_go_expired);
	expect(last().ids).toEqual([]);
	expect(collectors.every((c) => c.ended)).toBe(true);
});

test("back in the panel, its own time starts again", async () => {
	await click("gw_go_launch");
	jest.advanceTimersByTime(9 * MINUTE);
	await click("gw_go_back");
	jest.advanceTimersByTime(30 * MINUTE);
	await tick();
	expect(last().ids).toContain("gw_go_launch");
});

test("a channel where iHorizon can't write can be changed too", async () => {
	await setWinners("1");
	sendable = false;
	await click("gw_go_launch");
	expect(last().ids).toEqual(["gw_go_back"]);
	sendable = true;
	await click("gw_go_back");
	await click("gw_go_launch");
	expect(created).toHaveLength(1);
});

test("an image sent in the form is posted again with the panel, then with the giveaway", async () => {
	const realFetch = globalThis.fetch;
	const png = Buffer.from("89504e470d0a1a0a0000000d49484452", "hex");
	globalThis.fetch = (async () =>
		new Response(png, {
			headers: { "content-type": "image/png" }
		})) as never;
	collectors[0].emit("collect", {
		values: ["image"],
		user: { id: HOST },
		showModal: async () => undefined,
		awaitModalSubmit: async () => ({
			id: String(Math.random()).slice(2),
			deferUpdate: async () => undefined,
			followUp: async () => undefined,
			fields: {
				getTextInputValue: () => "",
				getUploadedFiles: () => ({
					first: () => ({
						// An address, not a name: no DNS in a test.
						url: "https://1.1.1.1/a.png",
						name: "a.png",
						size: png.length,
						contentType: "image/png"
					})
				})
			}
		})
	} as never);
	jest.useRealTimers();
	await Bun.sleep(20);
	globalThis.fetch = realFetch;
	expect(last().files?.map((f) => f.name)).toEqual(["giveaway.png"]);

	await click("gw_go_launch");
	expect(last().files).toEqual([]);
	await click("gw_go_back");
	expect(last().files?.map((f) => f.name)).toEqual(["giveaway.png"]);

	await setWinners("1");
	expect(last().files).toBeUndefined();
	await click("gw_go_launch");
	expect(created[0].imageFile).toMatchObject({ name: "giveaway.png" });
});

test("an image form left empty is refused, and the panel stays open", async () => {
	const answers: string[] = [];
	collectors[0].emit("collect", {
		values: ["image"],
		user: { id: HOST },
		showModal: async () => undefined,
		awaitModalSubmit: async () => ({
			id: String(Math.random()).slice(2),
			deferUpdate: async () => undefined,
			followUp: async ({ content }: { content: string }) =>
				void answers.push(content),
			fields: {
				getTextInputValue: () => " ",
				getUploadedFiles: () => null
			}
		})
	} as never);
	await tick();
	expect(answers).toEqual([en.gw_go_image_needed]);
	expect(last().ids).toContain("gw_go_launch");
});

test("a double click starts one giveaway", async () => {
	await setWinners("1");
	await Promise.all([click("gw_go_launch"), click("gw_go_launch")]);
	expect(created).toHaveLength(1);
});

test("Cancel closes the panel for good", async () => {
	await click("gw_go_cancel");
	expect(last().text).toContain(en.gw_go_cancelled);
	expect(last().ids).toEqual([]);
	expect(collectors.every((c) => c.ended)).toBe(true);
});
