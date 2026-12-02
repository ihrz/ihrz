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

// The logs engine turns `guildAuditLogEntryCreate` entries into moderation,
// roles and channel logs. Before it, each of these logs answered a gateway
// event with a REST audit log fetch (one per member who left, two per channel
// moved). Covered here: what each entry logs, what costs nothing (actions
// that log nothing, the bot's own, servers without the log), the user fetch
// kept for unknown users only, and one card per change of a channel. The
// guild below has no `fetchAuditLogs`: a REST audit log fetch would throw.

import { describe, expect, test } from "bun:test";
import {
	AuditLogEvent,
	AuditLogOptionsType,
	PermissionFlagsBits,
	User,
	type Guild,
	type GuildAuditLogsEntry
} from "discord.js";

import * as logChannelModule from "../../src/core/functions/logChannel.ts";
import {
	flushChannelLogs,
	handleLogsEntry
} from "../../src/core/modules/logsEngine.ts";

const BOT = "100000000000000001";
const MOD = "200000000000000001";
const OTHER_MOD = "200000000000000002";
const TARGET = "300000000000000001";
const ROLE = "400000000000000001";
const ROLE_2 = "400000000000000002";
const CHANNEL = "500000000000000001";

// Every text is its key followed by every placeholder: a card shows what was filled in.
const PLACEHOLDERS = [
	"${executorId}",
	"${targetId}",
	"${targetUsername}",
	"${removedRoles}",
	"${addedRoles}",
	"${oldMemberUserUsername}",
	"${perm}",
	"${target}",
	"${newChannelName}",
	"${newChannel}",
	"{reason}"
].join(" ");
const lang = new Proxy(
	{},
	{ get: (_, key) => `${String(key)} ${PLACEHOLDERS}` }
);

const fakeCdn = {
	rest: {
		cdn: {
			defaultAvatar: () =>
				"https://cdn.discordapp.com/embed/avatars/0.png",
			avatar: () => "https://cdn.discordapp.com/avatars/0/0.png"
		}
	}
};

function user(id: string, username: string): User {
	// A real discord.js User, so the engine knows it has its name.
	return new (
		User as unknown as new (client: unknown, data: unknown) => User
	)(fakeCdn, {
		id,
		username,
		discriminator: "0",
		avatar: null,
		global_name: null
	});
}

let guildSeq = 0;

type LogKind = "moderation" | "roles" | "channel";

function world(logs: LogKind[]) {
	const guildId = `9000000000000000${++guildSeq}`;
	const sent: { channel: string; text: string }[] = [];
	const reads: string[] = [];
	const fetched: string[] = [];
	const db = new Map<string, string>();
	const channels = new Map<string, unknown>();
	for (const type of logs) {
		const id = `${type}-logs`;
		db.set(`${guildId}.GUILD.SERVER_LOGS.${type}`, id);
		channels.set(id, {
			id,
			guildId,
			isTextBased: () => true,
			isSendable: () => true,
			send: async (payload: unknown) => {
				sent.push({ channel: id, text: JSON.stringify(payload) });
				return {};
			},
			client: {
				func: {
					displayBotName: {
						footerBuilder: async () => ({ text: "iHorizon" })
					}
				}
			}
		});
	}
	const client = {
		user: { id: BOT },
		iHorizon_Emojis: new Proxy({}, { get: () => "" }),
		db: {
			get: async (key: string) => {
				reads.push(key);
				return db.get(key) ?? null;
			}
		},
		users: {
			fetch: async (id: string) => {
				fetched.push(id);
				return user(id, `fetched-${id}`);
			}
		},
		func: {
			getLanguageData: async () => lang,
			logChannel: logChannelModule
		}
	};
	(globalThis as { client?: unknown }).client = client;
	const guild = {
		id: guildId,
		client,
		channels: { cache: channels }
	} as unknown as Guild;
	return { guild, sent, reads, fetched };
}

let entrySeq = 0;

function entry(
	action: AuditLogEvent,
	fields: Record<string, unknown> = {}
): GuildAuditLogsEntry {
	return {
		id: `entry-${++entrySeq}`,
		action,
		executorId: MOD,
		executor: null,
		targetId: TARGET,
		target: null,
		reason: null,
		changes: [],
		extra: null,
		...fields
	} as unknown as GuildAuditLogsEntry;
}

describe("moderation logs", () => {
	test("a kick is logged with who, whom and why", async () => {
		const { guild, sent } = world(["moderation"]);
		await handleLogsEntry(
			entry(AuditLogEvent.MemberKick, {
				target: user(TARGET, "milo"),
				reason: "spam"
			}),
			guild
		);
		expect(sent).toHaveLength(1);
		expect(sent[0].channel).toBe("moderation-logs");
		expect(sent[0].text).toContain("logs_kick_title");
		expect(sent[0].text).toContain(MOD);
		expect(sent[0].text).toContain(TARGET);
		expect(sent[0].text).toContain("spam");
	});

	test("a ban is logged", async () => {
		const { guild, sent } = world(["moderation"]);
		await handleLogsEntry(
			entry(AuditLogEvent.MemberBanAdd, { target: user(TARGET, "milo") }),
			guild
		);
		expect(sent).toHaveLength(1);
		expect(sent[0].text).toContain("logs_ban_add_title");
	});

	test("an unban names the user, fetched once when Discord sent its id alone", async () => {
		const { guild, sent, fetched } = world(["moderation"]);
		await handleLogsEntry(entry(AuditLogEvent.MemberBanRemove), guild);
		expect(fetched).toEqual([TARGET]);
		expect(sent).toHaveLength(1);
		expect(sent[0].text).toContain("logs_ban_remove_title");
		expect(sent[0].text).toContain(`fetched-${TARGET}`);
	});

	test("a user already known is never fetched", async () => {
		const { guild, fetched } = world(["moderation"]);
		await handleLogsEntry(
			entry(AuditLogEvent.MemberKick, { target: user(TARGET, "milo") }),
			guild
		);
		expect(fetched).toEqual([]);
	});

	test("the bot's own actions and entries without executor log nothing, read nothing", async () => {
		const { guild, sent, reads } = world(["moderation"]);
		await handleLogsEntry(
			entry(AuditLogEvent.MemberBanAdd, { executorId: BOT }),
			guild
		);
		await handleLogsEntry(
			entry(AuditLogEvent.MemberKick, { executorId: null }),
			guild
		);
		expect(sent).toEqual([]);
		expect(reads).toEqual([]);
	});

	test("an action no log is about reads nothing", async () => {
		const { guild, sent, reads } = world([
			"moderation",
			"roles",
			"channel"
		]);
		await handleLogsEntry(entry(AuditLogEvent.InviteCreate), guild);
		await handleLogsEntry(entry(AuditLogEvent.MessageDelete), guild);
		expect(sent).toEqual([]);
		expect(reads).toEqual([]);
	});

	test("a server without the log costs one cached read and no fetch", async () => {
		const { guild, sent, reads, fetched } = world([]);
		const kick = () =>
			handleLogsEntry(entry(AuditLogEvent.MemberKick), guild);
		await kick();
		await kick();
		await kick();
		expect(sent).toEqual([]);
		expect(fetched).toEqual([]);
		expect(reads).toEqual([`${guild.id}.GUILD.SERVER_LOGS.moderation`]);
	});
});

describe("roles log", () => {
	test("added and removed roles in one card", async () => {
		const { guild, sent } = world(["roles"]);
		await handleLogsEntry(
			entry(AuditLogEvent.MemberRoleUpdate, {
				target: user(TARGET, "milo"),
				changes: [
					{ key: "$add", new: [{ id: ROLE, name: "a" }] },
					{ key: "$remove", new: [{ id: ROLE_2, name: "b" }] }
				]
			}),
			guild
		);
		expect(sent).toHaveLength(1);
		expect(sent[0].channel).toBe("roles-logs");
		expect(sent[0].text).toContain(`<@&${ROLE}>`);
		expect(sent[0].text).toContain(`<@&${ROLE_2}>`);
		expect(sent[0].text).toContain("milo");
	});

	test("an entry with no role change logs nothing", async () => {
		const { guild, sent } = world(["roles"]);
		await handleLogsEntry(
			entry(AuditLogEvent.MemberRoleUpdate, { changes: [] }),
			guild
		);
		expect(sent).toEqual([]);
	});
});

describe("channel log", () => {
	const send = String(PermissionFlagsBits.SendMessages);
	const view = String(PermissionFlagsBits.ViewChannel);
	const roleOverwrite = { id: ROLE, type: AuditLogOptionsType.Role };

	test("a rename and its overwrites make one card", async () => {
		const { guild, sent } = world(["channel"]);
		await handleLogsEntry(
			entry(AuditLogEvent.ChannelUpdate, {
				targetId: CHANNEL,
				changes: [{ key: "name", old: "general", new: "chat" }]
			}),
			guild
		);
		await handleLogsEntry(
			entry(AuditLogEvent.ChannelOverwriteUpdate, {
				targetId: CHANNEL,
				extra: roleOverwrite,
				changes: [{ key: "allow", old: "0", new: send }]
			}),
			guild
		);
		await handleLogsEntry(
			entry(AuditLogEvent.ChannelOverwriteCreate, {
				targetId: CHANNEL,
				extra: { id: TARGET, type: AuditLogOptionsType.Member },
				changes: [
					{ key: "allow", new: view },
					{ key: "deny", new: send }
				]
			}),
			guild
		);
		expect(sent).toEqual([]);
		await flushChannelLogs();
		expect(sent).toHaveLength(1);
		const text = sent[0].text;
		expect(sent[0].channel).toBe("channel-logs");
		expect(text).toContain("chat");
		expect(text).toContain(`<#${CHANNEL}>`);
		expect(text).toContain("event_srvLogs_channelUpdate_enabled_for");
		expect(text).toContain("SendMessages");
		expect(text).toContain(`<@&${ROLE}>`);
		expect(text).toContain("event_srvLogs_channelUpdate_perm_added");
		expect(text).toContain(`<@${TARGET}>`);
		expect(text).toContain("ViewChannel");
	});

	test("removed and denied permissions use their own lines", async () => {
		const { guild, sent } = world(["channel"]);
		await handleLogsEntry(
			entry(AuditLogEvent.ChannelOverwriteUpdate, {
				targetId: CHANNEL,
				extra: roleOverwrite,
				changes: [
					{ key: "allow", old: send, new: "0" },
					{ key: "deny", old: "0", new: view }
				]
			}),
			guild
		);
		await flushChannelLogs();
		expect(sent).toHaveLength(1);
		expect(sent[0].text).toContain(
			"event_srvLogs_channelUpdate_disabled_for"
		);
		expect(sent[0].text).toContain(
			"event_srvLogs_channelUpdate_unallowed_for"
		);
	});

	test("two people changing the same channel get a card each", async () => {
		const { guild, sent } = world(["channel"]);
		for (const executorId of [MOD, OTHER_MOD]) {
			await handleLogsEntry(
				entry(AuditLogEvent.ChannelUpdate, {
					executorId,
					targetId: CHANNEL,
					changes: [
						{ key: "name", old: "a", new: `by-${executorId}` }
					]
				}),
				guild
			);
		}
		await flushChannelLogs();
		expect(sent).toHaveLength(2);
	});

	test("a change the log doesn't show (topic, position) posts nothing", async () => {
		const { guild, sent } = world(["channel"]);
		await handleLogsEntry(
			entry(AuditLogEvent.ChannelUpdate, {
				targetId: CHANNEL,
				changes: [
					{ key: "topic", old: "a", new: "b" },
					{ key: "position", old: 1, new: 2 }
				]
			}),
			guild
		);
		await flushChannelLogs();
		expect(sent).toEqual([]);
	});

	test("the card goes out by itself once the changes stop", async () => {
		const { guild, sent } = world(["channel"]);
		await handleLogsEntry(
			entry(AuditLogEvent.ChannelUpdate, {
				targetId: CHANNEL,
				changes: [{ key: "name", old: "a", new: "b" }]
			}),
			guild
		);
		expect(sent).toEqual([]);
		await Bun.sleep(1_700);
		expect(sent).toHaveLength(1);
	});
});
