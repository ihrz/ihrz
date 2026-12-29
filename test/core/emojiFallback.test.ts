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

import { describe, expect, mock, test } from "bun:test";
import {
	ButtonBuilder,
	ButtonStyle,
	StringSelectMenuOptionBuilder
} from "discord.js";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

mock.module("../../src/core/core.js", () => ({ default: {} }));
const { savedEmojis, EMOJI_FALLBACK, EMOJI_RELOAD_THROTTLE_MS } =
	await import("../../src/core/modules/emojisManager.ts");

const dir = mkdtempSync(path.join(tmpdir(), "ihrz-emoji-fallback-"));

function mappingFile(name: string, mapping: Record<string, string>): string {
	const file = path.join(dir, name);
	writeFileSync(file, JSON.stringify(mapping));
	return file;
}

describe("emoji accessor is crash-proof", () => {
	test("(a) a present key returns its real value", () => {
		const emojis = savedEmojis(
			mappingFile("present.json", {
				AntiSpam_Gauge: "<:iHorizon_AntiSpam_Gauge:123>"
			})
		);
		expect(emojis.AntiSpam_Gauge).toBe("<:iHorizon_AntiSpam_Gauge:123>");
	});

	test("(b) a missing emoji-name key returns the unicode fallback, never undefined/''", () => {
		const emojis = savedEmojis(mappingFile("missing.json", {}));
		const value = emojis.AntiSpam_NotYetCreated;
		expect(value).toBe(EMOJI_FALLBACK);
		expect(value).not.toBe(undefined);
		expect(value).not.toBe("");
		// The fallback is a real unicode emoji, not an empty-ish placeholder.
		expect(typeof value).toBe("string");
		expect((value as string).length).toBeGreaterThan(0);
		expect((value as string).trim()).not.toBe("");
	});

	test("(c) discord.js builders .toJSON() without throwing on a missing emoji", () => {
		const emojis = savedEmojis(mappingFile("builders.json", {}));

		expect(() =>
			new ButtonBuilder()
				.setStyle(ButtonStyle.Secondary)
				.setCustomId("x")
				.setEmoji(emojis.AntiSpam_NotYetCreated as never)
				.toJSON()
		).not.toThrow();

		expect(() =>
			new StringSelectMenuOptionBuilder()
				.setLabel("l")
				.setValue("v")
				.setEmoji(emojis.AntiSpam_NotYetCreated as never)
				.toJSON()
		).not.toThrow();
	});

	test("(d) template-string use never produces the text 'undefined'", () => {
		const emojis = savedEmojis(mappingFile("template.json", {}));
		const rendered = `${emojis.AntiSpam_NotYetCreated} hi`;
		expect(rendered).not.toContain("undefined");
		expect(rendered).toBe(`${EMOJI_FALLBACK} hi`);
	});

	test("(e) self-heals from disk once a sibling shard writes the key (past the throttle)", async () => {
		const file = mappingFile("heal.json", {});
		const emojis = savedEmojis(file);

		// First access: the key is absent, falls back to the placeholder.
		expect(emojis.Backup_Restore).toBe(EMOJI_FALLBACK);

		// A sibling shard creates the emoji and rewrites the shared file.
		writeFileSync(
			file,
			JSON.stringify({ Backup_Restore: "<:iHorizon_Backup_Restore:777>" })
		);

		// Within the throttle window: still the fallback, no re-read yet.
		expect(emojis.Backup_Restore).toBe(EMOJI_FALLBACK);

		// Past the throttle window: the accessor re-reads and heals.
		await new Promise((resolve) =>
			setTimeout(resolve, EMOJI_RELOAD_THROTTLE_MS + 200)
		);
		expect(emojis.Backup_Restore).toBe("<:iHorizon_Backup_Restore:777>");
	});

	test("non-emoji property accesses are not masked by the fallback", () => {
		const emojis = savedEmojis(mappingFile("props.json", {}));
		// A key with characters no emoji name uses: plain-object behaviour.
		expect((emojis as Record<string, unknown>)["not a key"]).toBe(
			undefined
		);
		expect((emojis as Record<string, unknown>)["a.b"]).toBe(undefined);
	});
});
