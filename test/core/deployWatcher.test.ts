/*
・ iHorizon Discord Bot (https://gitlab.com/ihrz/ihrz)

・ Licensed under the Attribution-NonCommercial-ShareAlike 4.0 International (CC-BY-NC-SA-4.0)

・ Mainly developed by Kisakay (https://gitlab.com/Kisakay)

・ Copyright © 2020-2026 iHorizon
*/

import { describe, expect, test } from "bun:test";

import { planDeploy } from "../../src/core/deployWatcher.ts";

describe("planDeploy (soft vs hard deploy decision)", () => {
	const leafOnly = [
		"src/Interaction/HybridCommands/music/music.ts",
		"src/Interaction/Components/Buttons/verify-decide.ts",
		"src/core/functions/wait.ts",
		"src/lang/en-US.ts"
	];

	test("leaf-only changes from source are a soft reload", () => {
		expect(planDeploy(leafOnly, true).mode).toBe("soft");
	});

	test("leaf-only changes from a bundle are a hard restart", () => {
		expect(planDeploy(leafOnly, false).mode).toBe("hard");
	});

	test("any hard change forces a hard restart, even from source", () => {
		expect(planDeploy([...leafOnly, "src/core/core.ts"], true).mode).toBe(
			"hard"
		);
	});

	test("a stateful module change is hard (classifier denylist)", () => {
		expect(
			planDeploy(["src/core/modules/playerManager.ts"], true).mode
		).toBe("hard");
	});

	test("an empty or unknown diff is a hard restart (safe default)", () => {
		expect(planDeploy([], true).mode).toBe("hard");
	});
});
