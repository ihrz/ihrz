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

import { describe, expect, test } from "bun:test";

import { componentsOf } from "../../src/core/backup/src/components.ts";
import {
	backupStats,
	imageSource,
	isCurrentFormat,
	normalizeDocument
} from "../../src/core/backup/src/format.ts";
import { forkEra, formatTwo, npmEra, vendoredEra } from "./fixtures.ts";

function deepFreeze<T>(value: T): T {
	if (value && typeof value === "object") {
		for (const inner of Object.values(value)) deepFreeze(inner);
		Object.freeze(value);
	}
	return value;
}

describe("reading a format 2 document", () => {
	test("changes nothing", () => {
		const stored = formatTwo();
		expect(normalizeDocument(stored)).toEqual(stored as never);
	});
	test("never modifies the stored object", () => {
		const stored = deepFreeze(formatTwo());
		const before = JSON.stringify(stored);
		normalizeDocument(stored);
		expect(JSON.stringify(stored)).toBe(before);
	});
	test("trusts the stored parts", () => {
		expect(componentsOf(normalizeDocument(formatTwo()))).toEqual(
			formatTwo().components as never
		);
	});
	test("rejects what is not a document", () => {
		expect(() => normalizeDocument(null)).toThrow();
		expect(() => normalizeDocument("a backup")).toThrow();
	});
});

describe("reading the npm era (2023)", () => {
	const doc = normalizeDocument(deepFreeze(structuredClone(npmEra)));
	test("stays a legacy document", () => {
		expect(isCurrentFormat(doc)).toBe(false);
		expect(doc.version).toBeUndefined();
		expect(doc.components).toBeUndefined();
	});
	test("gets the lists it never had", () => {
		expect(doc.stickers).toEqual([]);
		expect(doc.automod).toEqual([]);
		expect(doc.events).toEqual([]);
	});
	test("parts are inferred from the content", () => {
		expect(componentsOf(doc)).toEqual([
			"settings",
			"roles",
			"channels",
			"permissions",
			"emojis",
			"bans",
			"messages"
		]);
	});
	test("roles keep their hex colour only", () => {
		expect(doc.roles[0].color).toBe("#f5a623");
		expect(doc.roles[0].colors).toBeUndefined();
		expect(doc.roles[1].isEveryone).toBe(true);
	});
	test("overwrites are role overwrites", () => {
		expect(doc.channels.categories[0].permissions[0]).toEqual({
			roleName: "@everyone",
			allow: "1024",
			deny: "2048"
		});
	});
	test("no format 2 key appears", () => {
		for (const key of [
			"description",
			"systemChannel",
			"rulesChannel",
			"welcomeScreen",
			"preferredLocale"
		]) {
			expect(key in doc).toBe(false);
		}
		expect(
			"invitable" in
				(
					doc.channels.categories[0].children[0] as {
						threads: object[];
					}
				).threads[0]
		).toBe(false);
	});
	test("the full icon URL is usable, its bytes first", () => {
		expect(imageSource(doc.iconURL, doc.iconBase64).kind).toBe("bytes");
		expect(imageSource(doc.iconURL, undefined).kind).toBe("url");
	});
	test("counts like /backup list", () => {
		expect(backupStats(doc)).toEqual({ categoryCount: 1, channelCount: 2 });
	});
});

describe("reading the fork era (2024-01 to 2025-08)", () => {
	const doc = normalizeDocument(deepFreeze(structuredClone(forkEra)));
	test("a missing afk becomes null", () => {
		expect("afk" in forkEra).toBe(false);
		expect(doc.afk).toBeNull();
	});
	test("a forum holding messages counts as messages", () => {
		expect(componentsOf(doc)).toEqual([
			"settings",
			"roles",
			"channels",
			"permissions",
			"messages",
			"members"
		]);
	});
	test("member roles stay the stored ids", () => {
		expect(doc.members[0].roles).toEqual(["1180000000000000777"]);
		expect("nickname" in doc.members[0]).toBe(false);
	});
	test("the icon is a URL without bytes", () => {
		expect(imageSource(doc.iconURL, doc.iconBase64)).toEqual({
			kind: "url",
			url: forkEra.iconURL
		});
	});
});

describe("reading the vendored era (2025-08 to 2026-11)", () => {
	const doc = normalizeDocument(deepFreeze(structuredClone(vendoredEra)));
	test("a bare hash is recognised and left alone", () => {
		expect(imageSource(doc.iconURL, doc.iconBase64).kind).toBe("hash");
		expect(imageSource(doc.splashURL, doc.splashBase64).kind).toBe("hash");
	});
	test("bytes win over a hash", () => {
		expect(imageSource(doc.bannerURL, doc.bannerBase64).kind).toBe("bytes");
	});
	test("no image at all means none", () => {
		expect(imageSource(undefined, undefined).kind).toBe("none");
	});
	test("a stage keeps its type and its stored user limit", () => {
		const stage = doc.channels.categories[0].children[0];
		expect(stage.type).toBe(13);
		expect("userLimit" in stage && stage.userLimit).toBe(0);
	});
	test("the widget may name a channel the tree lacks", () => {
		expect(doc.widget).toEqual({ enabled: true, channel: "rules" });
	});
});

describe("defensive reading", () => {
	test("old named channel types and number permissions", () => {
		const doc = normalizeDocument({
			name: "",
			roles: [{ name: "a", permissions: 8, isEveryone: false }],
			channels: {
				categories: [],
				others: [
					{
						type: "GUILD_TEXT",
						name: "t",
						permissions: [{ roleName: "a", allow: 1024, deny: 0 }]
					},
					{
						type: "GUILD_VOICE",
						name: "v",
						bitrate: 64000,
						userLimit: 0
					}
				]
			}
		});
		expect(doc.name).toBe("Unknown Server");
		expect(doc.roles[0].permissions).toBe("8");
		expect(doc.channels.others.map((c) => c.type)).toEqual([0, 2]);
		expect(doc.channels.others[0].permissions[0]).toEqual({
			roleName: "a",
			allow: "1024",
			deny: "0"
		});
		expect(doc.bans).toEqual([]);
		expect(doc.members).toEqual([]);
	});
});
