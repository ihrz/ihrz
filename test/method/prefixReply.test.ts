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
import { PermissionFlagsBits } from "discord.js";

import {
	answerPrefixCommand,
	isCannotAnswerError
} from "../../src/core/modules/prefixReply.ts";

// What discord.js throws for a refused REST call (shape read by isDiscordApiError).
const apiError = (code: number, message = "refused") =>
	Object.assign(new Error(message), { code, status: 403, rawError: {} });

const lang = {
	command_cannot_answer_dm:
		"no answer in ${channel} on ${guildName}: ${permissions}",
	perm_viewchannel_name: "View Channel",
	perm_sendmessages_name: "Send Messages",
	perm_sendmessagesinthreads_name: "Send Messages in Threads",
	perm_readmessagehistory_name: "Read Message History"
};

let next = 0;
function fakeMessage(o: {
	reply?: () => Promise<unknown>;
	send?: () => Promise<unknown>;
	missing?: bigint[];
	authorId?: string;
}) {
	const calls = {
		reply: [] as unknown[],
		send: [] as unknown[],
		dm: [] as string[],
		edit: 0
	};
	const message = {
		author: {
			id: o.authorId ?? `user${next++}`,
			send: async (p: { content: string }) => calls.dm.push(p.content)
		},
		channelId: "42",
		guildId: "1",
		guild: { name: "Server", members: { me: {} } },
		client: {
			user: { id: "bot" },
			func: { getLanguageData: async () => lang }
		},
		channel: {
			isSendable: () => true,
			isThread: () => false,
			permissionsFor: () => ({
				has: (flag: bigint) => !(o.missing ?? []).includes(flag)
			}),
			send: async (p: unknown) => {
				calls.send.push(p);
				return o.send ? o.send() : { id: "sent" };
			}
		},
		reply: async (p: unknown) => {
			calls.reply.push(p);
			return o.reply ? o.reply() : { id: "replied" };
		},
		edit: async () => {
			calls.edit++;
			return { id: "edited" };
		}
	};
	return { message: message as never, calls };
}

describe("answerPrefixCommand", () => {
	test("replies, without failing on a deleted command message", async () => {
		const { message, calls } = fakeMessage({});
		expect(await answerPrefixCommand(message, { content: "hi" })).toEqual({
			id: "replied"
		} as never);
		expect(calls.reply[0]).toMatchObject({
			content: "hi",
			failIfNotExists: false
		});
	});

	test("no Read Message History: answers in the channel", async () => {
		const { message, calls } = fakeMessage({
			reply: () => Promise.reject(apiError(160002))
		});
		expect(await answerPrefixCommand(message, { content: "hi" })).toEqual({
			id: "sent"
		} as never);
		expect(calls.send[0]).toEqual({ content: "hi" });
		expect(calls.edit).toBe(0);
	});

	test("can't write in the channel: DM once, no crash report", async () => {
		const blocked = () =>
			Promise.reject(apiError(50013, "Missing Permissions"));
		const { message, calls } = fakeMessage({
			reply: blocked,
			send: blocked,
			missing: [PermissionFlagsBits.SendMessages],
			authorId: "same"
		});
		const first = await answerPrefixCommand(message, {
			content: "hi"
		}).catch((e) => e);
		expect(isCannotAnswerError(first)).toBe(true);
		expect(calls.dm).toEqual([
			"no answer in <#42> on Server: **Send Messages**"
		]);
		// The same member trying again isn't sent a second DM.
		const again = fakeMessage({
			reply: blocked,
			send: blocked,
			authorId: "same"
		});
		await answerPrefixCommand(again.message, { content: "hi" }).catch(
			() => {}
		);
		expect(again.calls.dm).toEqual([]);
	});

	test("a card refused for what it holds is the real error, thrown as is", async () => {
		const formError = apiError(50035, "Invalid Form Body");
		const { message, calls } = fakeMessage({
			reply: () => Promise.reject(formError)
		});
		expect(
			await answerPrefixCommand(message, { content: "hi" }).catch(
				(e) => e
			)
		).toBe(formError);
		expect(calls.send).toEqual([]);
		expect(calls.dm).toEqual([]);
		expect(calls.edit).toBe(0);
	});

	test("a message of the bot is still edited", async () => {
		const { message, calls } = fakeMessage({
			reply: () => Promise.reject(apiError(10008)),
			authorId: "bot"
		});
		expect(await answerPrefixCommand(message, { content: "hi" })).toEqual({
			id: "edited"
		} as never);
		expect(calls.edit).toBe(1);
	});
});
