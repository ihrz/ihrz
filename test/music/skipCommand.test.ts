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

// `/music skip` answered "Skipped <the track now playing>": it named the next
// track (`next`) instead of the one it skipped (`skipped`).

import { afterAll, expect, spyOn, test } from "bun:test";

import * as controls from "../../src/core/modules/musicControls.ts";
import { subCommand } from "../../src/Interaction/HybridCommands/music/!skip.ts";
import { clientModules, clientFunc } from "../clientDi.ts";

// A spy, not mock.module: a module mock would leak into the other test files.
const skip = spyOn(controls, "skipMusic").mockResolvedValue({
	ok: true,
	skipped: "Creep",
	next: "Afterlife"
} as never);
afterAll(() => skip.mockRestore());

test("the reply names the skipped track, not the next one", async () => {
	const sent: { content?: string }[] = [];
	const client = {
		user: { id: "1" },
		iHorizon_Emojis: new Proxy({}, { get: () => "" }),
		func: {
            ...clientFunc(),
            method: {
				interactionSend: async (
					_: unknown,
					payload: { content?: string }
				) => {
					sent.push(payload);
				}
			}
		},
        modules: clientModules()
    };
	const interaction = {
		member: {},
		guild: {},
		channel: {},
		channelId: "2"
	};
	await subCommand.run!(
		client as never,
		interaction as never,
		{ skip_command_work: "Skipped {queue}" } as never
	);
	expect(sent).toEqual([{ content: "Skipped Creep" }]);
});
