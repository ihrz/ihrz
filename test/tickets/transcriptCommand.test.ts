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
import { describe, expect, mock, test } from "bun:test";
import {
	AttachmentBuilder,
	ChannelType,
	PermissionFlagsBits,
	PermissionsBitField
} from "discord.js";
import { clientModules, clientFunc } from "../clientDi.ts";

mock.module("../../src/Events/client/ready.js", () => readyTables());

const { TicketTranscript } =
	await import("../../src/core/modules/ticketsManager.ts");
const { interactionSend } =
	await import("../../src/core/functions/method/messages.ts");

const GUILD = "100000000000000000";
const AUTHOR = "200000000000000000";
const TICKET = "600000000000000001";

const lang = {
	guildconfig_config_save_check_dm: "check your DMs",
	ticket_transcript_failed_to_send: "DMs closed",
	ticket_transcript_footer: "footer",
	close_title_sourcebin: "Transcript",
	transript_command_work: "Here it is",
	ticket_module_button_transcript: "Transcript"
};

// What a command and a button have in common, around a ticket its author opened.
function source(dmOpen: boolean) {
	const dms: unknown[] = [];
	const user = {
		id: AUTHOR,
		username: "author",
		send: async (payload: unknown) => {
			if (!dmOpen) throw new Error("Cannot send messages to this user");
			dms.push(payload);
		}
	};
	const db: Record<string, unknown> = {
		[`${GUILD}.TICKET_ALL`]: {
			[AUTHOR]: { [TICKET]: { channel: TICKET, author: AUTHOR } }
		}
	};
	const client = {
		user: { id: "1", displayAvatarURL: () => "https://example.org/a.png" },
		db: { get: async (key: string) => db[key] ?? null },
		func: {
            ...clientFunc(),
            getLanguageData: async () => lang,
			method: { interactionSend }
		},
		transcripts: {
			attachment: async () =>
				new AttachmentBuilder(Buffer.from("<html></html>"), {
					name: "transcript.html"
				})
		},
        modules: clientModules()
    };
	return {
		dms,
		user,
		base: {
			client,
			guildId: GUILD,
			member: {
				id: AUTHOR,
				client,
				permissions: new PermissionsBitField(
					PermissionFlagsBits.SendMessages
				)
			},
			channel: {
				id: TICKET,
				name: "ticket-author",
				type: ChannelType.GuildText,
				guildId: GUILD,
				guild: { id: GUILD, name: "Server", iconURL: () => null },
				client,
				isThread: () => false
			}
		}
	};
}

type Payload = { content?: string };

describe("TicketTranscript: prefix command, slash command and button", () => {
	test("+transcript: the DM goes to the message's author", async () => {
		const { base, user, dms } = source(true);
		const replies: (string | undefined)[] = [];
		await TicketTranscript({
			...base,
			author: user,
			reply: async (p: Payload) => void replies.push(p.content)
		} as never);
		expect(dms).toHaveLength(1);
		expect(replies).toEqual(["check your DMs"]);
	});

	test("+transcript with closed DMs says so in the channel", async () => {
		const { base, user, dms } = source(false);
		const replies: (string | undefined)[] = [];
		await TicketTranscript({
			...base,
			author: user,
			reply: async (p: Payload) => void replies.push(p.content)
		} as never);
		expect(dms).toHaveLength(0);
		expect(replies).toEqual(["check your DMs", "DMs closed"]);
	});

	test("/ticket transcript (deferred) and the button (not deferred)", async () => {
		for (const deferred of [true, false]) {
			const { base, user } = source(false);
			const calls: string[] = [];
			await TicketTranscript({
				...base,
				user,
				deferred,
				isRepliable: () => true,
				editReply: async (p: Payload) =>
					void calls.push(`edit ${p.content}`),
				reply: async (p: Payload) =>
					void calls.push(`reply ${p.content}`),
				followUp: async (p: Payload) =>
					void calls.push(`followUp ${p.content}`)
			} as never);
			expect(calls).toEqual([
				`${deferred ? "edit" : "reply"} check your DMs`,
				"followUp DMs closed"
			]);
		}
	});
});
