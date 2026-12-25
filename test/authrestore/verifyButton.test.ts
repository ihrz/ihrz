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

const {
	authRestoreStartLink,
	isAuthRestoreLink,
	isLegacyAuthRestoreLink,
	portVerifyLinks,
	removeVerifyButton,
	setVerifyButton
} = await import("../../src/core/functions/authRestoreHelper.ts");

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

const GUILD = "123456789012345678";
const NEW_LINK = `https://gateway.example.test/api/ihorizon/v1/authrestore/${GUILD}`;
const legacy = (clientId = BOT, state = GUILD) =>
	`https://discord.com/oauth2/authorize?client_id=${clientId}&redirect_uri=https%3A%2F%2Fgateway.example.test%2Fapi%2Fihorizon%2Fv1%2Foauth2&response_type=code&scope=identify+guilds+guilds.join&state=${state}`;
const linkButton = (url: string, label = "Verify") => ({
	type: ComponentType.Button,
	style: ButtonStyle.Link,
	label,
	emoji: { id: "1", name: "ok" },
	url
});

test("the new link goes through the gateway's Verify page", () => {
	expect(authRestoreStartLink("https://gateway.example.test/", GUILD)).toBe(
		NEW_LINK
	);
	expect(isAuthRestoreLink(NEW_LINK, BOT)).toBe(true);
	expect(isLegacyAuthRestoreLink(NEW_LINK, BOT)).toBe(false);
	expect(isLegacyAuthRestoreLink(legacy(), BOT)).toBe(true);
	expect(isLegacyAuthRestoreLink(legacy("123"), BOT)).toBe(false);
	expect(isLegacyAuthRestoreLink(legacy(BOT, "abc"), BOT)).toBe(false);
	expect(isAuthRestoreLink("https://example.com", BOT)).toBe(false);
});

test("a button with the new link is still found, replaced and removed", async () => {
	const newRow = {
		type: ComponentType.ActionRow,
		components: [linkButton(NEW_LINK)]
	};
	const { message, edits } = fakeMessage([card, newRow, otherRow]);
	await removeVerifyButton(message, BOT);
	expect(edits[0].components).toEqual([card, otherRow]);
	const again = fakeMessage([newRow]);
	await setVerifyButton(again.message, {
		clientId: BOT,
		link: NEW_LINK,
		label: "Verify"
	});
	expect(again.edits[0].components).toHaveLength(1);
});

test("porting changes only the URL of old Verify buttons, everywhere in a card", () => {
	const components = [
		{
			type: ComponentType.Container,
			components: [
				{
					type: ComponentType.Section,
					components: [
						{ type: ComponentType.TextDisplay, content: "hi" }
					],
					accessory: linkButton(legacy(), "Open")
				},
				{
					type: ComponentType.ActionRow,
					components: [linkButton("https://example.com", "Site")]
				}
			]
		},
		{
			type: ComponentType.ActionRow,
			components: [
				linkButton(legacy()),
				linkButton(legacy("111111111111111111"), "Other bot")
			]
		}
	];
	const before = JSON.stringify(components);
	const { components: ported, changed } = portVerifyLinks(
		components,
		BOT,
		NEW_LINK
	);
	expect(changed).toBe(2);
	expect(JSON.stringify(components)).toBe(before);
	const out = ported as typeof components;
	const section = out[0].components[0] as {
		accessory: { url: string; label: string };
	};
	expect(section.accessory).toMatchObject({ url: NEW_LINK, label: "Open" });
	const row = out[1].components as {
		url: string;
		label: string;
		emoji: unknown;
	}[];
	expect(row[0]).toEqual({ ...linkButton(NEW_LINK) });
	expect(row[1].url).toBe(legacy("111111111111111111"));
	expect(
		(out[0].components[1] as { components: { url: string }[] })
			.components[0].url
	).toBe("https://example.com");
	expect(portVerifyLinks(ported, BOT, NEW_LINK).changed).toBe(0);
});
