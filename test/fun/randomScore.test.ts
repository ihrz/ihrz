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

import { subCommand as gay } from "../../src/Interaction/HybridCommands/fun/!gay.ts";
import { subCommand as stench } from "../../src/Interaction/HybridCommands/fun/!stench.ts";
import { subCommand as trans } from "../../src/Interaction/HybridCommands/fun/!trans.ts";
import { authorOf } from "../../src/core/functions/method/source.ts";
import { clientModules, clientFunc } from "../clientDi.ts";

const user = (id: string) => ({ id, toString: () => `<@${id}>` });
const ME = user("200000000000000000");
const OTHER = user("300000000000000000");

// Runs the command and returns the card it sends, as JSON.
async function card(
	command: typeof gay,
	source: Record<string, unknown>,
	picked: unknown = null
): Promise<string> {
	let sent = "";
	const client = {
		iHorizon_Emojis: {},
		func: {
            ...clientFunc(),
            random: { secureRandomInt: () => 42 },
			displayBotName: {
				footerBuilder: async () => ({ text: "iHorizon" })
			},
			method: {
				authorOf,
				options: () => ({ user: async () => picked }),
				interactionSend: async (
					_: unknown,
					payload: { components: { toJSON(): unknown }[] }
				) => {
					sent = JSON.stringify(
						payload.components.map((c) => c.toJSON())
					);
				}
			}
		},
        modules: clientModules()
    };
	const lang = new Proxy({}, { get: (_, key) => String(key) });
	await command.run(client as never, source as never, lang as never, []);
	return sent;
}

describe("/fun random gay, stench and trans", () => {
	for (const [name, command] of Object.entries({ gay, stench, trans })) {
		test(`${name}: nobody picked, outside a server (no member)`, async () => {
			const slash = { isRepliable: () => true, user: ME, member: null };
			expect(await card(command, slash)).toContain(ME.toString());
			const message = { author: ME, member: null };
			expect(await card(command, message)).toContain(ME.toString());
		});

		test(`${name}: the picked user wins`, async () => {
			const slash = { isRepliable: () => true, user: ME, member: null };
			const json = await card(command, slash, OTHER);
			expect(json).toContain(OTHER.toString());
			expect(json).not.toContain(ME.toString());
		});
	}
});
