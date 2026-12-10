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

import { beforeEach, expect, mock, test } from "bun:test";

import { readyTables } from "../readyTables.ts";

// The live state of the release DMs (metas/newsletter_status), read by the
// dashboard: one writer, writes in order, a live runner never overwritten.
const metas = new Map<string, unknown>();
let writes = 0;

mock.module("../../src/Events/client/ready.js", () =>
	readyTables({
		metasTable: {
			get: async (key: string) => structuredClone(metas.get(key) ?? null),
			set: async (key: string, value: unknown) => {
				writes++;
				// Slower writes first: a write that overtook another would show.
				await Bun.sleep(writes % 2 ? 5 : 0);
				metas.set(key, structuredClone(value));
			},
			delete: async (key: string) => void metas.delete(key),
			has: async (key: string) => metas.has(key),
			all: async () => [],
			push: async () => undefined,
			pull: async () => undefined
		}
	})
);

const { StatusBoard } =
	await import("../../src/core/modules/releaseNotifier.ts");

const KEY = "newsletter_status";
const status = () => metas.get(KEY) as Record<string, any>;
const dm = (userId: string, outcome = "sent") => ({
	at: Date.now(),
	userId,
	outcome: outcome as "sent",
	code: null,
	lang: "en" as const
});

beforeEach(() => {
	metas.clear();
	writes = 0;
});

test("a new start writes its state, every write lands in order", async () => {
	const board = new StatusBoard("p1");
	expect(await board.open("2026.12.2", "2026.12.1")).toBe(true);
	board.update({ phase: "sending", queue: 3, owners: 5 });
	for (const id of ["1", "2", "3"])
		board.update({ sent: Number(id) }, dm(id));
	await board.flush();
	const s = status();
	expect(s.version).toBe("2026.12.2");
	expect(s.previous).toBe("2026.12.1");
	expect(s.phase).toBe("sending");
	expect(s.sent).toBe(3);
	expect(s.recent.map((r: { userId: string }) => r.userId)).toEqual([
		"3",
		"2",
		"1"
	]);
});

test("the latest DMs stop at 25, newest first", async () => {
	const board = new StatusBoard("p1");
	await board.open("2026.12.2", null);
	for (let i = 0; i < 40; i++) board.update({}, dm(String(i)));
	await board.flush();
	expect(status().recent).toHaveLength(25);
	expect(status().recent[0].userId).toBe("39");
});

test("another runner's live state is left alone", async () => {
	metas.set(KEY, {
		runner: "other",
		phase: "sending",
		updatedAt: Date.now(),
		history: []
	});
	const board = new StatusBoard("p2");
	expect(await board.open("2026.12.2", null)).toBe(false);
	board.update({ phase: "sending", sent: 99 });
	board.end({ phase: "finished" });
	await board.flush();
	expect(status().runner).toBe("other");
	expect(writes).toBe(0);
});

test("a stopped runner (no update for minutes) is taken over, its history kept", async () => {
	metas.set(KEY, {
		runner: "dead",
		phase: "sending",
		updatedAt: Date.now() - 10 * 60_000,
		history: Array.from({ length: 12 }, (_, i) => ({ version: `v${i}` }))
	});
	const board = new StatusBoard("p3");
	expect(await board.open("2026.12.2", null)).toBe(true);
	await board.flush();
	expect(status().runner).toBe("p3");
	expect(status().history).toHaveLength(10);
	expect(status().history[0].version).toBe("v0");
});

test("the end goes to the history once, an empty start does not", async () => {
	const board = new StatusBoard("p1");
	await board.open("2026.12.2", null);
	board.update({ phase: "sending", queue: 4, sent: 2, transient: 1 });
	board.end({ phase: "aborted", remaining: 2 });
	board.end({ phase: "finished", remaining: 0 });
	board.update({ sent: 50 });
	await board.flush();
	const s = status();
	expect(s.phase).toBe("aborted");
	expect(s.finishedAt).toBeNumber();
	expect(s.etaAt).toBeNull();
	expect(s.sent).toBe(2);
	expect(s.history).toHaveLength(1);
	expect(s.history[0]).toMatchObject({
		version: "2026.12.2",
		queue: 4,
		sent: 2,
		transient: 1,
		remaining: 2,
		aborted: true
	});

	const quiet = new StatusBoard("p4");
	await quiet.open("2026.12.2", null);
	quiet.end({ phase: "finished", remaining: 0 });
	await quiet.flush();
	expect(status().history).toHaveLength(1);
});
