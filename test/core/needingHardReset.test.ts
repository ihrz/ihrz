/*
・ iHorizon Discord Bot (https://gitlab.com/ihrz/ihrz)

・ Licensed under the Attribution-NonCommercial-ShareAlike 4.0 International (CC-BY-NC-SA-4.0)

・ Mainly developed by Kisakay (https://gitlab.com/Kisakay)

・ Copyright © 2020-2026 iHorizon
*/

import { describe, expect, test } from "bun:test";
import { existsSync, readdirSync, statSync } from "node:fs";

import {
	classifyPath,
	needingHardReset,
	SWAP_SAFE_MODULES
} from "../../src/core/needingHardReset.ts";

const MODULES_DIR = "src/core/modules";

describe("needingHardReset classifier", () => {
	test("leaf handler categories are hot-swappable (soft)", () => {
		for (const p of [
			"src/Interaction/HybridCommands/music/music.ts",
			"src/Interaction/SlashCommands/security/!panel.ts", // a subcommand is loaded
			"src/Events/guildconfig/joinMessage.ts",
			"src/Interaction/Components/Buttons/button_reaction.ts",
			"src/Interaction/Components/SelectMenu/roleselect_roles.ts",
			"src/core/functions/prefix.ts",
			"src/lang/en-US.ts",
			"src/assets/svg/welcome.svg"
		]) {
			const c = classifyPath(p);
			expect(c.hard, `${p} -> ${c.reason}`).toBe(false);
		}
	});

	test("core infra, database, handlers and entrypoints are hard", () => {
		for (const p of [
			"src/index.ts",
			"src/core/core.ts",
			"src/core/handlers/loadEvent.ts",
			"src/core/database/tables.ts",
			"src/core/needingHardReset.ts",
			"src/core/deployWatcher.ts"
		]) {
			expect(classifyPath(p).hard, p).toBe(true);
		}
	});

	test("build / config / root files are hard", () => {
		for (const p of [
			"package.json",
			"bun.lock",
			"tsconfig.json",
			".env",
			"scripts/foo.ts"
		]) {
			expect(classifyPath(p).hard, p).toBe(true);
		}
	});

	test("a .d.ts is soft — types-only, erased at runtime, never needs a reload", () => {
		for (const p of [
			"types/client.d.ts",
			"types/command.d.ts",
			"src/core/anything.d.ts"
		]) {
			const c = classifyPath(p);
			expect(c.hard, `${p} -> ${c.reason}`).toBe(false);
			expect(c.category, p).toBe(null);
		}
		// A .d.ts next to hard files no longer forces the whole deploy hard.
		expect(
			needingHardReset([
				"src/core/functions/prefix.ts",
				"types/client.d.ts"
			]).hard
		).toBe(false);
	});

	test("a generated export manifest is soft (a command add/remove must not restart)", () => {
		for (const p of [
			"src/exports/messageCommands.ts",
			"src/exports/hybridCommands.ts",
			"src/exports/events.ts"
		]) {
			const c = classifyPath(p);
			expect(c.hard, `${p} -> ${c.reason}`).toBe(false);
			expect(c.category, p).toBe(null);
		}
		// Adding a command = the command leaf + the regenerated manifest → soft.
		expect(
			needingHardReset([
				"src/Interaction/MessageCommands/utils/kisakayv2.ts",
				"src/exports/messageCommands.ts"
			]).hard
		).toBe(false);
	});

	test("core/modules default to hard (stateful until reviewed)", () => {
		for (const p of [
			"src/core/modules/audioNode.ts",
			"src/core/modules/gatewayLink.ts",
			"src/core/modules/exportsManifest.ts"
		]) {
			const c = classifyPath(p);
			expect(c.category).toBe("modules");
			expect(c.hard, p).toBe(true);
		}
	});

	test("every top-level core/modules file classifies as modules, with a definite decision", () => {
		const files = readdirSync(MODULES_DIR).filter(
			(f) => f.endsWith(".ts") && statSync(`${MODULES_DIR}/${f}`).isFile()
		);
		expect(files.length).toBeGreaterThan(50);
		for (const f of files) {
			const c = classifyPath(`${MODULES_DIR}/${f}`);
			expect(c.category, f).toBe("modules");
			expect(typeof c.hard).toBe("boolean");
			// The allowlist is the ONLY way a module is soft; everything else is hard.
			if (!SWAP_SAFE_MODULES.has(f.replace(/\.ts$/, ""))) {
				expect(c.hard, f).toBe(true);
			}
		}
	});

	test("SWAP_SAFE_MODULES only names real core/modules files", () => {
		for (const base of SWAP_SAFE_MODULES) {
			expect(existsSync(`${MODULES_DIR}/${base}.ts`), base).toBe(true);
		}
	});

	test("a deploy is hard if any path is hard; soft only when every path is swap-safe", () => {
		const mixed = needingHardReset([
			"src/Events/guildCreate.ts",
			"src/core/modules/audioNode.ts"
		]);
		expect(mixed.hard).toBe(true);
		expect(mixed.hardPaths).toContain("src/core/modules/audioNode.ts");

		const soft = needingHardReset([
			"src/Events/guildCreate.ts",
			"src/Interaction/Components/Buttons/button_reaction.ts",
			"src/core/functions/prefix.ts"
		]);
		expect(soft.hard).toBe(false);
		expect(soft.swapPaths.length).toBe(3);
		expect(soft.hardPaths.length).toBe(0);
	});

	test("touchesCommands flags command-shape categories only", () => {
		expect(
			needingHardReset([
				"src/Interaction/SlashCommands/security/!panel.ts"
			]).touchesCommands
		).toBe(true);
		expect(
			needingHardReset(["src/Events/guildCreate.ts"]).touchesCommands
		).toBe(false);
		expect(
			needingHardReset([
				"src/core/functions/prefix.ts",
				"src/Events/ready.ts"
			]).touchesCommands
		).toBe(false);
	});

	test("a root-level command template is not a loaded leaf (hard, not soft)", () => {
		const c = classifyPath("src/Interaction/HybridCommands/!template.ts");
		expect(c.hard).toBe(true);
	});

	test("paths are normalised (./ prefix, backslashes)", () => {
		expect(classifyPath("./src/core/core.ts").hard).toBe(true);
		expect(classifyPath("src\\Events\\ready.ts").hard).toBe(false);
	});
});
