import { describe, expect, mock, test } from "bun:test";
import { Routes } from "discord.js";
import { mkdtempSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

mock.module("../../src/core/core.js", () => ({ default: {} }));
const {
	EmojisManager,
	savedEmojis,
	syncApplicationEmojis,
	broadcastEmojiReload,
	reloadClientEmojis
} = await import("../../src/core/modules/emojisManager.ts");

describe("application emojis", () => {
	test("emojis without the iHorizon prefix (ih1..ih4) are seen, not recreated", async () => {
		const rest = {
			get: async () => ({
				items: [
					{ id: "1", name: "iHorizon_Wink", animated: false },
					{ id: "2", name: "ih1", animated: false },
					{ id: "3", name: "ih4", animated: true },
					{ id: "4", name: null }
				]
			})
		};
		const manager = new EmojisManager({
			rest: rest as never,
			applicationId: "123"
		});
		// Private method, reached on purpose.
		const list = await (
			manager as unknown as {
				fetchCurrentApplicationEmojis(): Promise<
					{ Name: string; FormatedName: string }[]
				>;
			}
		).fetchCurrentApplicationEmojis();
		const names = list.map((e) => e.Name);
		expect(names).toEqual(["iHorizon_Wink", "ih1", "ih4"]);
		expect(list.find((e) => e.Name === "ih4")!.FormatedName).toBe(
			"<a:ih4:3>"
		);
	});
});

describe("emojis synced before the shards start", () => {
	const dir = mkdtempSync(path.join(tmpdir(), "ihrz-emojis-"));
	const local = readdirSync(path.join("src", "assets", "emojis")).map(
		(file) => file.split(".")[0]!
	);

	test("only the missing emojis are created, and every emoji is saved", async () => {
		const missing = local.slice(0, 2);
		const posted: string[] = [];
		const rest = {
			get: async (route: string) => {
				if (route === Routes.oauth2CurrentApplication()) {
					return { id: "42" };
				}
				expect(route).toBe(Routes.applicationEmojis("42"));
				return {
					items: local
						.filter((name) => !missing.includes(name))
						.map((name, i) => ({ id: `1${i}`, name }))
				};
			},
			post: async (
				route: string,
				{ body }: { body: { name: string } }
			) => {
				expect(route).toBe(Routes.applicationEmojis("42"));
				posted.push(body.name);
				return { id: `9${posted.length}`, name: body.name };
			}
		};
		const file = path.join(dir, "emojis.json");

		await syncApplicationEmojis(rest as never, file);

		expect(posted).toEqual(missing);
		const saved = savedEmojis(file);
		expect(Object.keys(saved)).toHaveLength(local.length);
		expect(saved[missing[0]!.replace("iHorizon_", "")]).toBe(
			`<:${missing[0]}:91>`
		);
	});

	test("creates every missing emoji concurrently, once each, and saves them all", async () => {
		const missing = local.slice(0, Math.min(12, local.length));
		const posted: string[] = [];
		const rest = {
			get: async (route: string) => {
				if (route === Routes.oauth2CurrentApplication()) {
					return { id: "42" };
				}
				return {
					items: local
						.filter((name) => !missing.includes(name))
						.map((name, i) => ({ id: `1${i}`, name }))
				};
			},
			post: async (
				_route: string,
				{ body }: { body: { name: string } }
			) => {
				// Yield so the bounded workers genuinely overlap: proves the
				// pool neither drops nor duplicates a create under concurrency.
				await Promise.resolve();
				posted.push(body.name);
				return { id: `9${posted.length}`, name: body.name };
			}
		};
		const file = path.join(dir, "bulk.json");

		await syncApplicationEmojis(rest as never, file);

		// Order-independent: each missing emoji created exactly once.
		expect(posted.slice().sort()).toEqual(missing.slice().sort());
		expect(new Set(posted).size).toBe(missing.length);
		const saved = savedEmojis(file);
		expect(Object.keys(saved)).toHaveLength(local.length);
	});

	test("no saved mapping, or an unreadable one, is an empty one", () => {
		expect(savedEmojis(path.join(dir, "absent.json"))).toEqual({});
		const broken = path.join(dir, "broken.json");
		writeFileSync(broken, "{");
		expect(savedEmojis(broken)).toEqual({});
		const list = path.join(dir, "list.json");
		writeFileSync(list, "[]");
		expect(savedEmojis(list)).toEqual({});
	});
});

describe("broadcasting the emoji reload to the shards", () => {
	test("tells every shard to reload its mapping from disk", async () => {
		let reloaded = 0;
		const fakeClient = {
			reloadIHorizonEmojis: () => {
				reloaded++;
			}
		};
		const manager = {
			// discord.js runs the function in each shard against its client.
			broadcastEval: async (fn: (c: unknown) => unknown) => [
				fn(fakeClient)
			]
		};

		await broadcastEmojiReload(manager as never);

		expect(reloaded).toBe(1);
	});

	test("never throws when no shard is ready to answer", async () => {
		const manager = {
			broadcastEval: async () => {
				throw new Error("no shards ready");
			}
		};

		// A shard still booting reloads the file itself; a failed broadcast
		// must not bubble up and crash the manager.
		await expect(
			broadcastEmojiReload(manager as never)
		).resolves.toBeUndefined();
	});
});

describe("reloadClientEmojis (the shard reload hook)", () => {
	test("reloads the map AND clears the emoji-baked language cache", async () => {
		// LangsData bakes emoji ids into cached menus (e.g. /help); a reload that
		// only reassigned the map left /help on dead ids after a pack recreate.
		const { LangsData } =
			await import("../../src/core/functions/getLanguageData.ts");
		const file = path.join(
			mkdtempSync(path.join(tmpdir(), "ihrz-reload-")),
			"reload.json"
		);
		writeFileSync(file, JSON.stringify({ Foo: "<:Foo:111>" }));
		(LangsData as Record<string, unknown>).en = { cached: "old-ids" };
		const g = globalThis as {
			client?: { iHorizon_Emojis: Record<string, string> };
		};
		g.client = { iHorizon_Emojis: { Foo: "<:Foo:000>" } };
		try {
			reloadClientEmojis(file);
			expect(g.client!.iHorizon_Emojis.Foo).toBe("<:Foo:111>");
			expect(Object.keys(LangsData)).toHaveLength(0);
		} finally {
			delete g.client;
		}
	});
});
