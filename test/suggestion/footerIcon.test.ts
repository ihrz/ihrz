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
import { Collection } from "discord.js";

const { updateSuggestion } =
	await import("../../src/core/modules/suggestionManager.ts");
const { default: lang } = await import("../../src/lang/en-US.ts");

const GUILD = "100000000000000000";
const CHANNEL = "400000000000000000";
const MESSAGE = "600000000000000000";
const CODE = "AbC123";
// What Discord gives back for an embed whose footer used attachment://footer_icon.png.
const SIGNED_URL = `https://cdn.discordapp.com/attachments/${CHANNEL}/1/footer_icon.png?ex=1&is=2&hm=3`;

function setup(attachmentNames: string[]) {
	const edits: any[] = [];
	const message = {
		embeds: [
			{
				data: {
					title: `#${CODE}`,
					description: "```An idea```",
					footer: { text: "iHorizon", icon_url: SIGNED_URL }
				}
			}
		],
		attachments: new Collection(
			attachmentNames.map((name, i) => [String(i), { name }])
		),
		components: [],
		thread: null,
		edit: async (payload: unknown) => {
			edits.push(payload);
			return message;
		}
	};
	const guild = {
		id: GUILD,
		channels: {
			cache: new Map([
				[CHANNEL, { messages: { fetch: async () => message } }]
			])
		}
	};
	const client = {
		db: {
			get: async (path: string) =>
				path.endsWith(".SUGGEST")
					? { channel: CHANNEL }
					: {
							author: "700000000000000000",
							msgId: MESSAGE,
							threadId: null,
							status: "pending"
						},
			set: async () => {}
		},
		func: {
			displayBotName: {
				footerBuilder: async () => ({
					text: "iHorizon",
					iconURL: "attachment://footer_icon.png"
				})
			}
		}
	};
	return { edits, guild, client };
}

const accept = (s: ReturnType<typeof setup>) =>
	updateSuggestion(
		s.client as any,
		s.guild as any,
		CODE,
		{
			status: "accepted",
			reason: "Good one",
			moderator: { username: "mod", globalName: null } as any
		},
		lang as any
	);

const footerOf = (payload: any) => payload.embeds[0].toJSON().footer;

describe("suggestion edits keep the footer icon attached", () => {
	test("the footer points back at footer_icon.png, no stray file", async () => {
		const s = setup(["footer_icon.png", "screenshot.png"]);
		expect((await accept(s)).outcome).toBe("ok");
		expect(s.edits).toHaveLength(1);
		expect(footerOf(s.edits[0]).icon_url).toBe(
			"attachment://footer_icon.png"
		);
		// No files sent: the suggestion's own attachments stay on the message.
		expect(s.edits[0].files).toBeUndefined();
		expect(s.edits[0].attachments).toBeUndefined();
	});

	test("an old suggestion without the icon file keeps its footer", async () => {
		const s = setup([]);
		expect((await accept(s)).outcome).toBe("ok");
		expect(footerOf(s.edits[0]).icon_url).toBe(SIGNED_URL);
	});
});
