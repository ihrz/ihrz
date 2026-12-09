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

import { readyTables } from "../readyTables.ts";
import { expect, mock, test } from "bun:test";
import { ButtonStyle, ComponentType } from "discord.js";

mock.module("../../src/Events/client/ready.js", () => readyTables());

const { removeVerifyButton, setVerifyButton } =
	await import("../../src/core/functions/authRestoreHelper.ts");

const BOT = "999";
const verifyRow = {
	type: ComponentType.ActionRow,
	components: [
		{
			type: ComponentType.Button,
			style: ButtonStyle.Link,
			url: `https://discord.com/oauth2/authorize?client_id=${BOT}&state=42`
		}
	]
};
const card = { type: ComponentType.Container, components: [] };
const otherRow = {
	type: ComponentType.ActionRow,
	components: [
		{
			type: ComponentType.Button,
			style: ButtonStyle.Link,
			url: "https://example.com"
		}
	]
};

function fakeMessage(components: unknown[]) {
	const edits: { components: unknown[] }[] = [];
	return {
		edits,
		message: {
			components,
			edit: async (options: { components: unknown[] }) => {
				edits.push(options);
				return options;
			}
		} as never
	};
}

test("the verify button goes under a Components V2 card without erasing it", async () => {
	const { message, edits } = fakeMessage([card]);
	await setVerifyButton(message, {
		clientId: BOT,
		link: `https://discord.com/oauth2/authorize?client_id=${BOT}&state=42`,
		label: "Verify"
	});
	const [kept, row] = edits[0].components as [unknown, { toJSON(): unknown }];
	expect(kept).toBe(card);
	expect(row.toJSON()).toMatchObject({
		type: ComponentType.ActionRow,
		components: [{ label: "Verify", style: ButtonStyle.Link }]
	});
	expect(edits[0].components).toHaveLength(2);
});

test("setting it again replaces the old verify row, other buttons stay", async () => {
	const { message, edits } = fakeMessage([otherRow, verifyRow]);
	await setVerifyButton(message, {
		clientId: BOT,
		link: `https://discord.com/oauth2/authorize?client_id=${BOT}&state=42`,
		label: "Verify"
	});
	expect(edits[0].components[0]).toBe(otherRow);
	expect(edits[0].components).toHaveLength(2);
});

test("removing it takes off the verify row only", async () => {
	const { message, edits } = fakeMessage([card, otherRow, verifyRow]);
	await removeVerifyButton(message, BOT);
	expect(edits[0].components).toEqual([card, otherRow]);
	const other = fakeMessage([verifyRow]);
	await removeVerifyButton(other.message, "123");
	expect(other.edits[0].components).toEqual([verifyRow]);
});
