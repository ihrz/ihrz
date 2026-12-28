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
	type Client,
	ChannelType,
	ComponentType,
	type GuildMember,
	OverwriteType,
	PermissionFlagsBits,
	PermissionsBitField
} from "discord.js";
import { clientModules, clientFunc } from "../clientDi.ts";

mock.module("../../src/Events/client/ready.js", () => readyTables());

const {
	isTicketStaff,
	canManageTicket,
	hasTicketRight,
	isTicketClosed,
	findOpenTicket,
	handPickedMembers,
	memberMenuWithDefaults,
	countTicketPanels,
	TicketAddMember_2,
	CreateTicketChannelV2
} = await import("../../src/core/modules/ticketsManager.ts");
const { forgetDeletedPanelMessage } =
	await import("../../src/Events/ticket/deleteTicketPanelOnMessageDelete.ts");
const deleteButton = (
	await import("../../src/Interaction/Components/Buttons/t-embed-delete-ticket.ts")
).default;
const transcriptButton = (
	await import("../../src/Interaction/Components/Buttons/t-embed-transcript-ticket.ts")
).default;

const GUILD = "100000000000000000";
const AUTHOR = "200000000000000000";
const STAFF = "300000000000000000";
const OTHER = "400000000000000000";
const BOT = "500000000000000000";
const T1 = "600000000000000001";
const T2 = "600000000000000002";
const T3 = "600000000000000003";
const GONE = "600000000000000009";

const perms = (bits = 0n) => new PermissionsBitField(bits);

// A member: `guild` = server-wide permissions, `channel` = what a ticket channel gives them.
function member(
	id: string,
	guild = 0n,
	channel = guild,
	db: Record<string, unknown> = {}
) {
	const client = {
		db: { get: async (key: string) => db[key] ?? null }
	};
	return {
		id,
		client,
		guild: { id: GUILD, ownerId: "1" },
		permissions: perms(guild),
		roles: { cache: new Map() },
		channelPerms: perms(channel)
	} as unknown as GuildMember & { channelPerms: PermissionsBitField };
}

// A Map with the Collection methods the code uses (filter then map).
function overwriteCache(overwrites: { id: string }[]) {
	const map = new Map(overwrites.map((o) => [o.id, o] as const));
	return Object.assign(map, {
		filter(fn: (o: unknown) => boolean) {
			const kept = [...map.values()].filter(fn);
			return { map: <T>(m: (o: unknown) => T) => kept.map(m) };
		}
	});
}

const textChannel = (overwrites: unknown[] = []) => ({
	id: T1,
	type: ChannelType.GuildText,
	isThread: () => false,
	permissionsFor: (m: { channelPerms: PermissionsBitField }) =>
		m.channelPerms,
	permissionOverwrites: {
		cache: overwriteCache(overwrites as { id: string }[])
	}
});

const threadChannel = (locked = false) => ({
	id: T1,
	type: ChannelType.PrivateThread,
	locked,
	isThread: () => true,
	permissionsFor: (m: { channelPerms: PermissionsBitField }) => m.channelPerms
});

const ow = (id: string, allow: bigint, deny: bigint, type = 1) => ({
	id,
	type,
	allow: perms(allow),
	deny: perms(deny)
});

describe("tickets: one staff rule", () => {
	test("Manage Channels counts on the ticket channel, not on the server", () => {
		const t = textChannel() as never;
		// Server-wide Manage Channels, denied on this ticket: not its staff.
		expect(
			isTicketStaff(
				member(OTHER, PermissionFlagsBits.ManageChannels, 0n),
				t
			)
		).toBe(false);
		// Allowed on this ticket only: staff.
		expect(
			isTicketStaff(
				member(OTHER, 0n, PermissionFlagsBits.ManageChannels),
				t
			)
		).toBe(true);
		expect(
			isTicketStaff(
				member(OTHER, PermissionFlagsBits.Administrator, 0n),
				t
			)
		).toBe(true);
		expect(isTicketStaff(member(OTHER), null)).toBe(false);
	});

	test("Manage Threads makes staff of a thread ticket only", () => {
		const m = member(OTHER, 0n, PermissionFlagsBits.ManageThreads);
		expect(isTicketStaff(m, threadChannel() as never)).toBe(true);
		expect(isTicketStaff(m, textChannel() as never)).toBe(false);
	});

	test("the author manages their ticket, except for staff-only operations", async () => {
		const t = textChannel() as never;
		expect(canManageTicket(member(AUTHOR), t, AUTHOR)).toBe(true);
		expect(await hasTicketRight(member(AUTHOR), t, AUTHOR)).toBe(true);
		expect(
			await hasTicketRight(member(AUTHOR), t, AUTHOR, {
				command: "ticket remind",
				staffOnly: true
			})
		).toBe(false);
		expect(
			await hasTicketRight(
				member(STAFF, 0n, PermissionFlagsBits.ManageChannels),
				t,
				AUTHOR,
				{ command: "ticket remind", staffOnly: true }
			)
		).toBe(true);
		expect(await hasTicketRight(member(OTHER), t, AUTHOR)).toBe(false);
	});

	test("a /perm rule the member passes grants the staff right; no rule grants nothing", async () => {
		globalThis.client = {
			db: { get: async () => null }
		} as unknown as Client;
		const t = textChannel() as never;
		const rules = {
			[`${GUILD}.UTILS`]: {
				PERMS: {
					"ticket close": { users: [OTHER], roles: [], level: null }
				}
			}
		};
		const allowed = member(OTHER, 0n, 0n, rules);
		expect(
			await hasTicketRight(allowed, t, AUTHOR, {
				command: "ticket close"
			})
		).toBe(true);
		// The rule is for close: remind (staff only) gets nothing from it.
		expect(
			await hasTicketRight(allowed, t, AUTHOR, {
				command: "ticket remind",
				staffOnly: true
			})
		).toBe(false);
		// Someone else than the rule's member.
		expect(
			await hasTicketRight(member(STAFF, 0n, 0n, rules), t, AUTHOR, {
				command: "ticket close"
			})
		).toBe(false);
		// No rule at all.
		expect(
			await hasTicketRight(member(OTHER), t, AUTHOR, {
				command: "ticket close"
			})
		).toBe(false);
	});
});

describe("tickets: only an open ticket stops a new one", () => {
	const closedByOverwrite = textChannel([
		ow(AUTHOR, 0n, PermissionFlagsBits.ViewChannel)
	]);

	test("closed = the flag, else the author locked out, else a locked thread", () => {
		const open = textChannel([
			ow(AUTHOR, PermissionFlagsBits.ViewChannel, 0n)
		]);
		expect(isTicketClosed({ author: AUTHOR }, open as never)).toBe(false);
		expect(
			isTicketClosed({ author: AUTHOR, closed: true }, open as never)
		).toBe(true);
		expect(
			isTicketClosed({ author: AUTHOR }, closedByOverwrite as never)
		).toBe(true);
		expect(
			isTicketClosed({ author: AUTHOR }, threadChannel(true) as never)
		).toBe(true);
		expect(
			isTicketClosed({ author: AUTHOR }, threadChannel(false) as never)
		).toBe(false);
	});

	function guildWith(
		entries: Record<string, unknown>,
		channels: Record<string, unknown>
	) {
		const deleted: string[] = [];
		const guild = {
			id: GUILD,
			channels: {
				cache: new Map(Object.entries(channels)),
				fetch: async () => {
					throw Object.assign(new Error("Unknown Channel"), {
						code: 10003
					});
				}
			},
			client: {
				db: {
					get: async (key: string) =>
						key === `${GUILD}.TICKET_ALL.${AUTHOR}`
							? entries
							: null,
					delete: async (key: string) => void deleted.push(key)
				}
			}
		};
		return { guild, deleted };
	}

	test("every entry is checked: closed ones do not count, the open one is found", async () => {
		const open = { ...textChannel(), id: T3 };
		const { guild, deleted } = guildWith(
			{
				[T1]: {
					channel: T1,
					author: AUTHOR,
					alive: true,
					closed: true
				},
				[T2]: { channel: T2, author: AUTHOR, alive: true },
				[T3]: { channel: T3, author: AUTHOR, alive: true }
			},
			{
				[T1]: textChannel(),
				[T2]: { ...closedByOverwrite, id: T2 },
				[T3]: open
			}
		);
		expect(await findOpenTicket(guild as never, AUTHOR)).toBe(
			open as never
		);
		expect(deleted).toEqual([]);
	});

	test("closed tickets only: nothing stops a new one", async () => {
		const { guild } = guildWith(
			{
				[T1]: { channel: T1, author: AUTHOR, alive: true, closed: true }
			},
			{ [T1]: textChannel() }
		);
		expect(await findOpenTicket(guild as never, AUTHOR)).toBeNull();
	});

	test("an entry whose channel is gone is removed, that entry only", async () => {
		const { guild, deleted } = guildWith(
			{
				[GONE]: { channel: GONE, author: AUTHOR, alive: true },
				[T1]: { channel: T1, author: AUTHOR, alive: true, closed: true }
			},
			{ [T1]: textChannel() }
		);
		expect(await findOpenTicket(guild as never, AUTHOR)).toBeNull();
		expect(deleted).toEqual([`${GUILD}.TICKET_ALL.${AUTHOR}.${GONE}`]);
	});
});

describe("tickets: the author's member menu", () => {
	test("members let in by hand: allowed member overwrites, never the author or the bot", async () => {
		const channel = textChannel([
			ow(AUTHOR, PermissionFlagsBits.ViewChannel, 0n),
			ow(BOT, PermissionFlagsBits.ViewChannel, 0n),
			ow(STAFF, PermissionFlagsBits.ViewChannel, 0n),
			// Removed with /ticket remove-member: denied, not in the ticket.
			ow(OTHER, 0n, PermissionFlagsBits.ViewChannel),
			ow(GUILD, PermissionFlagsBits.ViewChannel, 0n, OverwriteType.Role)
		]);
		expect(
			await handPickedMembers(channel as never, AUTHOR, BOT, [])
		).toEqual([STAFF]);
	});

	test("the menu shows who is in the ticket as its default users", () => {
		const row = {
			toJSON: () => ({
				type: ComponentType.ActionRow,
				components: [
					{
						type: ComponentType.UserSelect,
						custom_id: "t-embed-select-user",
						min_values: 0,
						max_values: 10
					}
				]
			})
		};
		const buttons = {
			toJSON: () => ({
				type: ComponentType.ActionRow,
				components: [
					{
						type: ComponentType.Button,
						custom_id: "t-embed-delete-ticket"
					}
				]
			})
		};
		const [menu, other] = memberMenuWithDefaults([row, buttons], [STAFF]);
		expect(menu.components[0]).toMatchObject({
			max_values: 10,
			default_values: [{ id: STAFF, type: "user" }]
		});
		expect(other).toEqual(buttons.toJSON() as never);
		// More members than the menu holds: up to Discord's 25.
		const many = Array.from({ length: 30 }, (_, i) =>
			String(10n ** 17n + BigInt(i))
		);
		const [big] = memberMenuWithDefaults([row], many);
		const select = big.components[0] as {
			max_values: number;
			default_values: unknown[];
		};
		expect(select.max_values).toBe(25);
		expect(select.default_values).toHaveLength(25);
	});

	test("someone else than the author is told privately, nothing changes", async () => {
		const replies: unknown[] = [];
		let deferred = false;
		const interaction = {
			guildId: GUILD,
			user: { id: OTHER },
			channel: { id: T1 },
			client: {
				db: { get: async () => null },
				func: {
                    ...clientFunc(),
                    getLanguageData: async () => ({
						ticket_select_user_not_author: "author only"
					})
				},
                modules: clientModules()
            },
			reply: async (r: unknown) => void replies.push(r),
			deferUpdate: async () => {
				deferred = true;
			}
		};
		await TicketAddMember_2(interaction as never);
		expect(replies).toEqual([
			{ content: "author only", flags: 1 << 6 }
		] as never);
		expect(deferred).toBe(false);
	});
});

describe("tickets: a disabled module and deleted panels", () => {
	const interaction = (db: Record<string, unknown>) => {
		const replies: { content: string }[] = [];
		return {
			replies,
			guildId: GUILD,
			user: { id: AUTHOR },
			channel: { id: T1 },
			message: { id: "700000000000000000", channelId: T1 },
			isButton: () => true,
			client: {
				db: { get: async (key: string) => db[key] ?? null },
				func: {
                    ...clientFunc(),
                    getLanguageData: async () => ({
						ticket_disabled_command: "disabled",
						open_disabled_command: "open disabled",
						ticket_panel_no_longer_exists: "gone",
						ticket_select_user_not_author: "author only"
					})
				},
                modules: clientModules()
            },
			reply: async (r: { content: string }) => void replies.push(r)
		};
	};
	const off = { [`${GUILD}.GUILD.TICKET.disable`]: true };

	test("the Delete and Transcript buttons and the member menu refuse like the commands", async () => {
		for (const handler of [deleteButton, transcriptButton]) {
			const i = interaction(off);
			await handler(i as never);
			expect(i.replies.map((r) => r.content)).toEqual(["disabled"]);
		}
		const menu = interaction(off);
		await TicketAddMember_2(menu as never);
		expect(menu.replies.map((r) => r.content)).toEqual(["disabled"]);
	});

	test("a published copy of a deleted panel says so", async () => {
		// The link is there, the panel is not.
		const linked = interaction({
			[`${GUILD}.GUILD.TICKET_PANEL.700000000000000000`]: "ABCDEF1234"
		});
		await CreateTicketChannelV2(linked as never);
		expect(linked.replies.map((r) => r.content)).toEqual(["gone"]);
		// No link either.
		const bare = interaction({});
		await CreateTicketChannelV2(bare as never);
		expect(bare.replies.map((r) => r.content)).toEqual(["gone"]);
	});

	test("only panels count, not the message links", () => {
		expect(
			countTicketPanels({
				ABCDEF1234: { panelCode: "ABCDEF1234" },
				"700000000000000000": "ABCDEF1234",
				"700000000000000001": "ABCDEF1234",
				ZZZ: { panelCode: "ZZZ" }
			})
		).toBe(2);
		expect(countTicketPanels(null)).toBe(0);
	});
});

describe("tickets: a deleted panel message", () => {
	function store(entries: Record<string, unknown>) {
		const deleted: string[] = [];
		const client = {
			user: { id: BOT },
			db: {
				get: async (key: string) => entries[key] ?? null,
				delete: async (key: string) => void deleted.push(key)
			}
		};
		return { client: client as unknown as Client, deleted };
	}
	const v2 = `${GUILD}.GUILD.TICKET_PANEL.700000000000000000`;
	const v1 = `${GUILD}.GUILD.TICKET.700000000000000000`;

	test("the v2 link of the bot's message is removed, the panel stays", async () => {
		const { client, deleted } = store({ [v2]: "ABCDEF1234" });
		await forgetDeletedPanelMessage(client, {
			id: "700000000000000000",
			guildId: GUILD,
			author: { id: BOT }
		} as never);
		expect(deleted).toEqual([v2]);
	});

	test("an uncached message (no author) is known by its id", async () => {
		const { client, deleted } = store({
			[v1]: { panelName: "x" },
			[v2]: "C"
		});
		await forgetDeletedPanelMessage(client, {
			id: "700000000000000000",
			guildId: GUILD,
			author: null
		} as never);
		expect(deleted).toEqual([v1, v2]);
	});

	test("someone else's message, or a panel object under that key, is left alone", async () => {
		const mine = store({ [v2]: "ABCDEF1234" });
		await forgetDeletedPanelMessage(mine.client, {
			id: "700000000000000000",
			guildId: GUILD,
			author: { id: OTHER }
		} as never);
		expect(mine.deleted).toEqual([]);
		const object = store({ [v2]: { panelCode: "x" } });
		await forgetDeletedPanelMessage(object.client, {
			id: "700000000000000000",
			guildId: GUILD,
			author: null
		} as never);
		expect(object.deleted).toEqual([]);
	});
});
