import { describe, expect, mock, test } from "bun:test";
import { Routes } from "discord.js";
import { mkdtempSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

mock.module("../../src/core/core.js", () => ({ default: {} }));
const { EmojisManager, savedEmojis, syncApplicationEmojis } =
	await import("../../src/core/modules/emojisManager.ts");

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
