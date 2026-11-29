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
	type GuildMember,
	type Message,
	OverwriteType,
	PermissionFlagsBits,
	PermissionsBitField
} from "discord.js";

// What `tickets.list` answers (the fields checked here).
type TicketsPage = {
	tickets: {
		channelId: string;
		closed: boolean;
		members: { id: string }[];
	}[];
	nextCursor: string | null;
};
// A message mock whose channel cache the tests fill.
type FakeMessage = Message & {
	channel: { messages: { cache: Map<string, unknown> } };
};

mock.module("../../src/Events/client/ready.js", () =>
	readyTables({
		blacklistTable: { get: async () => null },
		metasTable: { get: async () => null }
	})
);

const {
	ticketsActions,
	ticketAccess,
	canSee,
	threadAccess,
	compareSnowflakeDesc,
	toTranscriptMessage
} = await import("../../src/core/modules/gatewayLinkActions/tickets.ts");
const { canManageTicket, findTicketByChannel, listTicketEntries } =
	await import("../../src/core/modules/ticketsManager.ts");
const { Params, ActionError } =
	await import("../../src/core/modules/gatewayLinkActions/types.ts");

const GUILD = "100000000000000000";
const AUTHOR = "200000000000000000";
const STAFF = "300000000000000000";
const OTHER = "400000000000000000";
const BOT = "500000000000000000";
const T1 = "600000000000000001";
const T2 = "600000000000000002";
const HIDDEN = "600000000000000003";

const ow = (id: string, allow: bigint, deny: bigint, type = 1) => ({
	id,
	type,
	allow: new PermissionsBitField(allow),
	deny: new PermissionsBitField(deny)
});

const TICKETS = {
	[AUTHOR]: {
		[T1]: { channel: T1, author: AUTHOR, alive: true },
		[T2]: { channel: T2, author: AUTHOR, alive: true }
	},
	[OTHER]: {
		[HIDDEN]: { channel: HIDDEN, author: OTHER, alive: true },
		"700000000000000000": {
			channel: "700000000000000000",
			author: OTHER,
			alive: true
		}
	}
};

function fakeGuild(disabled = false) {
	const db = {
		get: async (key: string) => {
			if (key === `${GUILD}.TICKET_ALL`) return TICKETS;
			if (key === `${GUILD}.GUILD.TICKET.disable`) return disabled;
			return null;
		}
	};
	const channel = (id: string, overwrites: ReturnType<typeof ow>[]) => ({
		id,
		type: 0,
		isThread: () => false,
		name: `ticket-${id.slice(-1)}`,
		createdTimestamp: Number(id.slice(-1)),
		parentId: null,
		parent: null,
		// Channel level: what the actor mock says for this channel.
		permissionsFor: (m: GuildMember) => m.permissionsIn(id),
		permissionOverwrites: {
			cache: new Map(overwrites.map((o) => [o.id, o]))
		}
	});
	const channels = new Map([
		[
			T1,
			channel(T1, [
				ow(AUTHOR, 0n, PermissionFlagsBits.ViewChannel),
				ow(STAFF, PermissionFlagsBits.ViewChannel, 0n),
				ow(BOT, PermissionFlagsBits.ViewChannel, 0n)
			])
		],
		[T2, channel(T2, [ow(AUTHOR, PermissionFlagsBits.ViewChannel, 0n)])],
		[HIDDEN, channel(HIDDEN, [])]
	]);
	const client = { db, user: { id: BOT }, users: { cache: new Map() } };
	const guild = {
		id: GUILD,
		client,
		channels: { cache: channels },
		members: { cache: new Map() }
	};
	return { client, guild };
}

// The actor sees every channel except HIDDEN.
function actor(id: string, perms = 0n) {
	return {
		id,
		permissions: new PermissionsBitField(perms),
		permissionsIn: (channelId: string) =>
			new PermissionsBitField(
				channelId === HIDDEN
					? 0n
					: PermissionFlagsBits.ViewChannel | perms
			)
	} as unknown as GuildMember;
}

const run = (
	name: string,
	params: Record<string, unknown>,
	a = actor(STAFF)
) => {
	const { client, guild } = fakeGuild();
	return ticketsActions[name].run({
		client: client as never,
		guild: guild as never,
		actor: a,
		params: new Params(params),
		lang: {} as never
	});
};

const refused = async (p: Promise<unknown>) => {
	const e = await p.then(
		() => null,
		(err) => err
	);
	expect(e).toBeInstanceOf(ActionError);
	return (e as Error).message;
};

describe("tickets: data helpers", () => {
	test("TICKET_ALL is flattened and searched by channel", async () => {
		const { client } = fakeGuild();
		expect(await listTicketEntries(client as never, GUILD)).toHaveLength(4);
		const found = await findTicketByChannel(client as never, GUILD, HIDDEN);
		expect(found?.key).toBe(OTHER);
		expect(found?.data.author).toBe(OTHER);
		expect(
			await findTicketByChannel(client as never, GUILD, "1")
		).toBeNull();
	});

	test("closed state and added members come from the overwrites", () => {
		const access = ticketAccess(
			[
				ow(AUTHOR, 0n, PermissionFlagsBits.ViewChannel),
				ow(STAFF, PermissionFlagsBits.ViewChannel, 0n),
				ow(BOT, PermissionFlagsBits.ViewChannel, 0n),
				ow(
					GUILD,
					0n,
					PermissionFlagsBits.ViewChannel,
					OverwriteType.Role
				)
			] as never,
			AUTHOR,
			BOT
		);
		expect(access).toEqual({ closed: true, members: [STAFF] });
	});

	test("ticket staff = author, administrators, channel managers", () => {
		const { guild } = fakeGuild();
		const t1 = guild.channels.cache.get(T1) as never;
		expect(canManageTicket(actor(AUTHOR), t1, AUTHOR)).toBe(true);
		expect(canManageTicket(actor(OTHER), t1, AUTHOR)).toBe(false);
		expect(
			canManageTicket(
				actor(OTHER, PermissionFlagsBits.ManageChannels),
				t1,
				AUTHOR
			)
		).toBe(true);
		expect(
			canManageTicket(
				actor(OTHER, PermissionFlagsBits.Administrator),
				t1,
				AUTHOR
			)
		).toBe(true);
	});

	test("snowflakes sort newest first", () => {
		expect([T1, T2].sort(compareSnowflakeDesc)).toEqual([T2, T1]);
	});
});

describe("tickets: actions", () => {
	test("list only returns the tickets the actor can see", async () => {
		const res = (await run("tickets.list", {})) as TicketsPage;
		expect(res.tickets.map((t) => t.channelId)).toEqual([T2, T1]);
		expect(res.tickets[1].closed).toBe(true);
		expect(res.tickets[1].members.map((m) => m.id)).toEqual([STAFF]);
		expect(res.nextCursor).toBeNull();
	});

	test("list paginates with before/limit", async () => {
		const first = (await run("tickets.list", {
			limit: "1"
		})) as TicketsPage;
		expect(first.tickets.map((t) => t.channelId)).toEqual([T2]);
		expect(first.nextCursor).toBe(T2);
		const next = (await run("tickets.list", {
			limit: "1",
			before: first.nextCursor
		})) as TicketsPage;
		expect(next.tickets.map((t) => t.channelId)).toEqual([T1]);
		expect(next.nextCursor).toBeNull();
	});

	test("a ticket the actor cannot see is refused", async () => {
		expect(
			await refused(run("tickets.transcript", { channelId: HIDDEN }))
		).toContain("forbidden");
		expect(
			await refused(run("tickets.close", { channelId: HIDDEN }))
		).toContain("forbidden");
	});

	test("unknown channels are not tickets", async () => {
		expect(
			await refused(
				run("tickets.rename", {
					channelId: "800000000000000000",
					name: "x"
				})
			)
		).toContain("not found");
	});

	test("transcript needs ticket staff like /ticket transcript", async () => {
		expect(
			await refused(
				run("tickets.transcript", { channelId: T1 }, actor(OTHER))
			)
		).toContain("forbidden");
	});

	test("a disabled ticket module refuses actions", async () => {
		const { client, guild } = fakeGuild(true);
		const p = ticketsActions["tickets.close"].run({
			client: client as never,
			guild: guild as never,
			actor: actor(STAFF),
			params: new Params({ channelId: T1 }),
			lang: {} as never
		});
		expect(await refused(p)).toContain("disabled");
	});

	test("every action mirrors an existing /ticket subcommand", () => {
		for (const def of Object.values(ticketsActions)) {
			expect(def.command).toMatch(
				/^ticket (transcript|close|open|delete|rename|add-member|remove-member|remind|panel)$/
			);
		}
	});
});

describe("tickets.transcript: messages as the dashboard shows them", () => {
	const coll = <T extends { id: string }>(items: T[]) =>
		new Map(items.map((x) => [x.id, x]));
	const message = (over: Record<string, unknown> = {}) => {
		const cache = new Map<string, unknown>();
		const m = {
			id: "910000000000000001",
			channelId: "920000000000000001",
			author: {
				id: "1",
				username: "bob",
				globalName: "Bob",
				bot: true,
				displayAvatarURL: () => "https://cdn/a.png"
			},
			member: { displayName: "Bobby" },
			content: "Salut <@2> <:pog:930000000000000001>",
			createdTimestamp: 1,
			editedTimestamp: null,
			attachments: coll([
				{
					id: "a",
					name: "shot.png",
					url: "https://cdn.discordapp.com/attachments/x/shot.png",
					size: 10,
					contentType: "image/png",
					width: 640,
					height: 480,
					spoiler: true
				}
			]),
			embeds: [{ title: "T", description: "D", color: 0x2b6fe0 }],
			mentions: {
				users: coll([
					{ id: "2", username: "alice", globalName: "Alice" }
				]),
				members: coll([{ id: "2", displayName: "Ali" }])
			},
			stickers: coll([
				{
					id: "s",
					name: "wave",
					url: "https://media.discordapp.net/stickers/s.png"
				}
			]),
			reference: null,
			channel: { messages: { cache } },
			...over
		};
		return m as unknown as FakeMessage;
	};

	test("mentions get names, attachments their size and spoiler, embeds their colour, stickers", () => {
		const t = toTranscriptMessage(message());
		expect(t.author).toMatchObject({ name: "Bobby", bot: true });
		expect(t.mentions).toEqual({ "2": "Ali" });
		expect(t.attachments[0]).toMatchObject({
			width: 640,
			height: 480,
			spoiler: true,
			contentType: "image/png"
		});
		expect(t.embeds[0]).toEqual({
			title: "T",
			description: "D",
			color: 0x2b6fe0
		});
		expect(t.stickers).toEqual([
			{ name: "wave", url: "https://media.discordapp.net/stickers/s.png" }
		]);
		expect(t.reply).toBeNull();
	});

	test("a reply: the replied message when Discord sent it, else only its id; another channel is no reply", () => {
		const m = message({
			reference: {
				messageId: "910000000000000000",
				channelId: "920000000000000001"
			}
		});
		expect(toTranscriptMessage(m).reply).toEqual({
			id: "910000000000000000",
			author: null,
			content: null
		});
		m.channel.messages.cache.set("910000000000000000", {
			content: "x".repeat(300),
			member: null,
			author: { username: "carol", globalName: null }
		});
		const r = toTranscriptMessage(m).reply!;
		expect(r.author).toBe("carol");
		expect(r.content).toHaveLength(200);
		expect(
			toTranscriptMessage(
				message({ reference: { messageId: "9", channelId: "999" } })
			).reply
		).toBeNull();
	});
});

describe("tickets: thread tickets", () => {
	// A private thread: STAFF is in it by a staff role, OTHER was added by hand.
	const thread = (locked: boolean, managers: string[] = []) => ({
		id: T1,
		locked,
		isThread: () => true,
		guild: {
			members: {
				cache: new Map([
					[STAFF, { roles: { cache: new Set(["77"]) } }],
					[OTHER, { roles: { cache: new Set() } }]
				])
			}
		},
		permissionsFor: (m: { id?: string }) =>
			new PermissionsBitField(
				managers.includes(m.id ?? "")
					? PermissionFlagsBits.ManageThreads
					: 0n
			),
		members: {
			fetch: async (opts?: { member: string }) => {
				const ids = [AUTHOR, STAFF, OTHER, BOT];
				if (opts) {
					if (!ids.includes(opts.member)) throw new Error("unknown");
					return { id: opts.member };
				}
				return new Map(ids.map((id) => [id, { id }]));
			}
		}
	});

	test("seen by its members and whoever manages threads, not by the channel's viewers", async () => {
		expect(await canSee(actor(OTHER), thread(false) as never)).toBe(true);
		expect(await canSee(actor("404"), thread(false) as never)).toBe(false);
		expect(
			await canSee(actor("404"), thread(false, ["404"]) as never)
		).toBe(true);
	});

	test("closed = locked; members = added by hand, staff left out", async () => {
		expect(
			await threadAccess(thread(true) as never, AUTHOR, BOT, ["77"])
		).toEqual({ closed: true, members: [OTHER] });
	});

	test("thread staff manage threads on its channel, even archived (not cached)", () => {
		const member = actor(OTHER);
		const archived = thread(true, [OTHER]);
		expect(canManageTicket(member, archived as never, AUTHOR)).toBe(true);
		const notThread = {
			isThread: () => false,
			permissionsFor: () =>
				new PermissionsBitField(PermissionFlagsBits.ManageThreads)
		};
		expect(canManageTicket(member, notThread as never, AUTHOR)).toBe(false);
	});
});

describe("tickets: author, staff and staff-only actions", () => {
	test("close, rename and the member actions: the author or the staff", async () => {
		for (const [name, params] of [
			["tickets.close", {}],
			["tickets.rename", { name: "x" }],
			["tickets.add-member", { userId: OTHER }],
			["tickets.remove-member", { userId: OTHER }],
			["tickets.reopen", {}],
			["tickets.delete", {}]
		] as const) {
			expect(
				await refused(
					run(name, { channelId: T1, ...params }, actor(OTHER))
				),
				name
			).toContain("forbidden");
		}
	});

	test("remind: staff only, not even the author", async () => {
		expect(
			await refused(run("tickets.remind", { channelId: T1 }, actor(AUTHOR)))
		).toContain("only staff");
	});
});

describe("tickets.panel-send: the bot posts the panel", () => {
	const CH = "650000000000000000";
	const lang = {
		event_ticket_button_name: "Open a ticket",
		ticket_panel_simple_default_title: "Support",
		ticket_panel_simple_default_desc: "Need help?"
	};
	function setup(panel: unknown, actorPerms = PermissionFlagsBits.SendMessages) {
		const writes: [string, unknown][] = [];
		const sent: { components: { toJSON(): unknown }[] }[] = [];
		const db = {
			get: async (key: string) =>
				key === `${GUILD}.GUILD.TICKET_PANEL.ABCDEF1234` ? panel : null,
			set: async (key: string, value: unknown) =>
				void writes.push([key, value])
		};
		const client = {
			db,
			user: { id: BOT },
			iHorizon_Emojis: {}
		};
		const allPerms = (bits: bigint) => ({
			has: (wanted: bigint[]) =>
				wanted.every((w) => (bits & w) === w)
		});
		const channel = {
			id: CH,
			type: 0,
			guildId: GUILD,
			client,
			permissionsFor: (m: { id: string }) =>
				allPerms(
					m.id === BOT
						? PermissionFlagsBits.ViewChannel |
								PermissionFlagsBits.SendMessages |
								PermissionFlagsBits.EmbedLinks
						: PermissionFlagsBits.ViewChannel | actorPerms
				),
			send: async (payload: (typeof sent)[number]) => {
				sent.push(payload);
				return { id: "660000000000000000" };
			}
		};
		const guild = {
			id: GUILD,
			client,
			members: { me: { id: BOT } },
			channels: { cache: new Map([[CH, channel]]) }
		};
		Object.assign(channel, { guild });
		const go = (params: Record<string, unknown>) =>
			ticketsActions["tickets.panel-send"].run({
				client: client as never,
				guild: guild as never,
				actor: { id: STAFF } as never,
				params: new Params(params),
				lang: lang as never
			});
		return { go, writes, sent };
	}

	test("posts the bot's own button and writes the message link", async () => {
		const { go, writes, sent } = setup({
			panelCode: "ABCDEF1234",
			mode: "simple",
			relatedEmbedId: null,
			placeholder: "Pick",
			config: { optionFields: [], rolesToPing: [], form: [] }
		});
		expect(await go({ code: "ABCDEF1234", channelId: CH })).toEqual({
			messageId: "660000000000000000",
			channelId: CH,
			code: "ABCDEF1234"
		});
		expect(sent[0].components[0].toJSON()).toMatchObject({
			components: [
				{ custom_id: "ticket-open-button-v2", label: "Open a ticket" }
			]
		});
		expect(writes).toEqual([
			[`${GUILD}.GUILD.TICKET_PANEL.660000000000000000`, "ABCDEF1234"]
		]);
	});

	test("refused: unknown panel, no option, a channel the actor can't write in", async () => {
		expect(
			await refused(
				setup(null).go({ code: "ABCDEF1234", channelId: CH })
			)
		).toContain("not found");
		expect(
			await refused(
				setup({
					panelCode: "ABCDEF1234",
					placeholder: "Pick",
					config: { optionFields: [] }
				}).go({ code: "ABCDEF1234", channelId: CH })
			)
		).toContain("at least 1 option");
		expect(
			await refused(
				setup({ panelCode: "ABCDEF1234" }, 0n).go({
					code: "ABCDEF1234",
					channelId: CH
				})
			)
		).toContain("forbidden");
		expect(
			await refused(setup(null).go({ code: "../x", channelId: CH }))
		).toContain("invalid panel code");
	});
});
