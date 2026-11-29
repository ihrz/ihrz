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

import { isModuleDisabled } from "../../functions/moduleToggle.js";
import {
	AnyThreadChannel,
	Guild,
	GuildMember,
	ChannelType,
	Message,
	OverwriteType,
	PermissionFlagsBits,
	PermissionOverwrites
} from "discord.js";
import { DatabaseStructure } from "../../../../types/database_structure.js";
import {
	TicketRightOptions,
	addTicketMember,
	closeTicketChannel,
	hasTicketRight,
	sendTicketPanel,
	deleteTicketChannel,
	findTicketByChannel,
	listTicketEntries,
	remindTicketOwner,
	removeTicketMember,
	renameTicketChannel,
	reopenTicketChannel
} from "../ticketsManager.js";
import {
	TicketChannel,
	canSeeThread,
	fetchTicketChannel,
	isThreadStaff
} from "../ticketThreads.js";
import { ActionContext, ActionGroup, fail } from "./types.js";
import { postableChannel } from "./community.js";
import { TicketPanel } from "../../../Interaction/HybridCommands/ticket/!panel.js";

export interface TicketMember {
	id: string;
	name: string | null;
	avatar: string | null;
}

export interface TicketSummary {
	channelId: string;
	name: string;
	createdAt: number;
	author: TicketMember;
	// A thread ticket: its channel (categoryId/categoryName = the thread's text channel).
	thread: boolean;
	categoryId: string | null;
	categoryName: string | null;
	// Closed by /ticket close: the entry's `closed` flag, else (older
	// entries) the author locked out of the channel or a locked thread.
	closed: boolean;
	// Members given access to the ticket (author and bot excluded).
	members: TicketMember[];
}

export interface TranscriptMessage {
	id: string;
	author: TicketMember & { bot: boolean };
	content: string;
	createdAt: number;
	editedAt: number | null;
	attachments: {
		name: string;
		url: string;
		size: number;
		contentType: string | null;
		width: number | null;
		height: number | null;
		spoiler: boolean;
	}[];
	embeds: {
		title: string | null;
		description: string | null;
		color: number | null;
	}[];
	// Names of the members mentioned (`<@id>`): the dashboard shows names,
	// roles and channels come from the server's own lists.
	mentions: Record<string, string>;
	// The message this one replies to (null: not a reply). `author` and
	// `content` are null when Discord did not send it along (deleted).
	reply: { id: string; author: string | null; content: string | null } | null;
	stickers: { name: string; url: string }[];
}

const REPLY_EXCERPT = 200;

const LIST_MAX = 100;
const TRANSCRIPT_MAX = 100;

// Snowflakes compare as numbers: newest first.
export const compareSnowflakeDesc = (a: string, b: string): number => {
	const x = BigInt(a);
	const y = BigInt(b);
	return x === y ? 0 : x > y ? -1 : 1;
};

export function memberSummary(guild: Guild, id: string): TicketMember {
	const member = guild.members.cache.get(id);
	const user = member?.user ?? guild.client.users.cache.get(id);
	return {
		id,
		name: member?.displayName ?? user?.username ?? null,
		avatar: (member ?? user)?.displayAvatarURL({ size: 64 }) ?? null
	};
}

// Read from the channel overwrites: who /ticket add-member let in, and
// whether /ticket close locked the author out.
export function ticketAccess(
	overwrites: Iterable<PermissionOverwrites>,
	authorId: string,
	botId: string
): { closed: boolean; members: string[] } {
	let closed = false;
	const members: string[] = [];
	for (const o of overwrites) {
		if (o.type !== OverwriteType.Member) continue;
		if (o.id === authorId) {
			closed = o.deny.has(PermissionFlagsBits.ViewChannel);
		} else if (
			o.id !== botId &&
			o.allow.has(PermissionFlagsBits.ViewChannel)
		) {
			members.push(o.id);
		}
	}
	return { closed, members };
}

// A private thread is seen by its members and whoever manages threads there,
// not by everyone who sees its channel.
export async function canSee(
	member: GuildMember,
	channel: TicketChannel
): Promise<boolean> {
	if (!channel.isThread()) {
		return member
			.permissionsIn(channel.id)
			.has(PermissionFlagsBits.ViewChannel);
	}
	return canSeeThread(member, channel);
}

// A thread ticket: closed = locked by /ticket close; members = in the thread
// by hand (not the author, the bot or the staff).
export async function threadAccess(
	thread: AnyThreadChannel,
	authorId: string,
	botId: string,
	staffRoles: readonly string[]
): Promise<{ closed: boolean; members: string[] }> {
	const members = await thread.members.fetch().catch(() => null);
	return {
		closed: thread.locked === true,
		members: [...(members?.keys() ?? [])].filter(
			(id) =>
				id !== authorId &&
				id !== botId &&
				!isThreadStaff(thread, id, staffRoles)
		)
	};
}

async function refuseIfDisabled({ client, guild }: ActionContext) {
	if (await isModuleDisabled(client, guild.id, "ticket")) {
		fail("the ticket module is disabled on this server");
	}
}

// A ticket the actor can see, as every /ticket subcommand runs inside it.
async function resolveTicket(ctx: ActionContext): Promise<{
	channel: TicketChannel;
	key: string;
	ticket: DatabaseStructure.TicketChannelData;
}> {
	await refuseIfDisabled(ctx);
	const channelId = ctx.params.id("channelId");
	const found = await findTicketByChannel(
		ctx.client,
		ctx.guild.id,
		channelId
	);
	const channel = found
		? await fetchTicketChannel(
				ctx.guild,
				channelId,
				found.data.type === "thread"
			)
		: null;
	if (!channel || !found) return fail("ticket not found");
	if (!(await canSee(ctx.actor, channel))) {
		return fail("forbidden: you cannot see this ticket");
	}
	return {
		channel,
		key: found.key,
		ticket: found.data
	};
}

// The rule of the /ticket subcommand (ticketsManager.hasTicketRight): the
// author (unless staff only), the ticket's staff, or a /perm rule of the
// command the actor passes.
async function requireTicketRight(
	ctx: ActionContext,
	channel: TicketChannel,
	authorId: string,
	opts: TicketRightOptions & { command: string }
) {
	if (!(await hasTicketRight(ctx.actor, channel, authorId, opts))) {
		fail(
			opts.staffOnly
				? "forbidden: only staff who can manage the ticket channel can do this"
				: "forbidden: only the ticket author or staff who can manage the ticket channel can do this"
		);
	}
}

const PANEL_CODE = /^[A-Za-z0-9_-]{1,64}$/;

async function targetUser(ctx: ActionContext) {
	const userId = ctx.params.id("userId");
	const user = await ctx.client.users.fetch(userId).catch(() => null);
	if (!user) return fail("user not found");
	return user;
}

// The replied message: discord.js keeps the one Discord sends along with a
// reply (`referenced_message`) in the channel's cache, no extra fetch.
function replyOf(m: Message): TranscriptMessage["reply"] {
	const id = m.reference?.messageId;
	if (!id || m.reference?.channelId !== m.channelId) return null;
	const ref = m.channel.messages.cache.get(id);
	return {
		id,
		author: ref
			? (ref.member?.displayName ??
				ref.author.globalName ??
				ref.author.username)
			: null,
		content: ref ? ref.content.slice(0, REPLY_EXCERPT) : null
	};
}

export function toTranscriptMessage(m: Message): TranscriptMessage {
	return {
		id: m.id,
		author: {
			id: m.author.id,
			name: m.member?.displayName ?? m.author.username,
			avatar: m.author.displayAvatarURL({ size: 64 }),
			bot: m.author.bot
		},
		content: m.content,
		createdAt: m.createdTimestamp,
		editedAt: m.editedTimestamp,
		attachments: [...m.attachments.values()].map((a) => ({
			name: a.name,
			url: a.url,
			size: a.size,
			contentType: a.contentType,
			width: a.width ?? null,
			height: a.height ?? null,
			spoiler: a.spoiler
		})),
		embeds: m.embeds.map((e) => ({
			title: e.title,
			description: e.description,
			color: e.color ?? null
		})),
		mentions: Object.fromEntries(
			[...m.mentions.users.values()].map((u) => [
				u.id,
				m.mentions.members?.get(u.id)?.displayName ??
					u.globalName ??
					u.username
			])
		),
		reply: replyOf(m),
		stickers: [...m.stickers.values()].map((st) => ({
			name: st.name,
			url: st.url
		}))
	};
}

export const ticketsActions: ActionGroup = {
	// Open tickets the actor can see in Discord, newest first. Closed
	// tickets stay listed (the channel stays until /ticket delete): no
	// history of deleted tickets is kept.
	"tickets.list": {
		read: true,
		command: "ticket transcript",
		run: async ({ client, guild, actor, params }) => {
			const limit = params.int("limit", {
				min: 1,
				max: LIST_MAX,
				def: 50
			});
			const before = params.optId("before");
			const disabled = await isModuleDisabled(client, guild.id, "ticket");

			// Newest first, resolved one at a time and only until the page is full
			// (+1 for the cursor): a thread ticket can cost a request or two.
			const candidates = (await listTicketEntries(client, guild.id))
				.filter(
					({ data }) =>
						!before ||
						compareSnowflakeDesc(data.channel, before) > 0
				)
				.sort((a, b) =>
					compareSnowflakeDesc(a.data.channel, b.data.channel)
				);
			const visible: ((typeof candidates)[number] & {
				channel: TicketChannel;
			})[] = [];
			for (const entry of candidates) {
				if (visible.length > limit) break;
				const channel = await fetchTicketChannel(
					guild,
					entry.data.channel,
					entry.data.type === "thread",
					// Deleted while out of the cache (no threadDelete then): forgotten here.
					() =>
						client.db.delete(
							`${guild.id}.TICKET_ALL.${entry.key}.${entry.data.channel}`
						)
				);
				if (channel && (await canSee(actor, channel))) {
					visible.push({ ...entry, channel });
				}
			}

			const page = visible.slice(0, limit);
			const tickets: TicketSummary[] = await Promise.all(
				page.map(async ({ data, channel }) => {
					const access = channel.isThread()
						? await threadAccess(
								channel,
								data.author,
								client.user!.id,
								data.staffRoles ?? []
							)
						: ticketAccess(
								channel.permissionOverwrites.cache.values(),
								data.author,
								client.user!.id
							);
					return {
						channelId: channel.id,
						name: channel.name,
						createdAt: channel.createdTimestamp ?? 0,
						author: memberSummary(guild, data.author),
						thread: channel.isThread(),
						categoryId: channel.parentId,
						categoryName: channel.parent?.name ?? null,
						closed: data.closed === true || access.closed,
						members: access.members.map((id) =>
							memberSummary(guild, id)
						)
					};
				})
			);

			return {
				disabled,
				tickets,
				nextCursor:
					visible.length > limit
						? page[page.length - 1].data.channel
						: null
			};
		}
	},

	// Structured messages instead of the HTML file of /ticket transcript,
	// newest first, `before` = message id of the next page.
	"tickets.transcript": {
		read: true,
		command: "ticket transcript",
		run: async (ctx) => {
			const { channel, ticket } = await resolveTicket(ctx);
			await requireTicketRight(ctx, channel, ticket.author, {
				command: "ticket transcript"
			});
			// The history is what Discord would let the actor scroll through.
			if (
				!channel
					.permissionsFor(ctx.actor)
					?.has(PermissionFlagsBits.ReadMessageHistory)
			) {
				fail("forbidden: you cannot read this ticket's history");
			}
			const limit = ctx.params.int("limit", {
				min: 1,
				max: TRANSCRIPT_MAX,
				def: 50
			});
			const before = ctx.params.optId("before");
			const messages = await channel.messages
				.fetch(before ? { limit, before } : { limit })
				.catch(() => null);
			if (!messages) return fail("could not read the ticket messages");
			const list = [...messages.values()].sort((a, b) =>
				compareSnowflakeDesc(a.id, b.id)
			);
			return {
				channelId: channel.id,
				messages: list.map(toTranscriptMessage),
				nextCursor:
					list.length === limit ? list[list.length - 1].id : null
			};
		}
	},

	"tickets.close": {
		command: "ticket close",
		run: async (ctx) => {
			const { channel, ticket } = await resolveTicket(ctx);
			await requireTicketRight(ctx, channel, ticket.author, {
				command: "ticket close"
			});
			const ok = await closeTicketChannel(
				channel,
				ticket.author,
				ctx.actor.user,
				ctx.lang,
				// /ticket close answers in the ticket channel.
				(payload) => channel.send(payload)
			);
			if (!ok) return fail("could not close the ticket");
			return { closed: true };
		}
	},

	"tickets.reopen": {
		command: "ticket open",
		run: async (ctx) => {
			const { channel, ticket } = await resolveTicket(ctx);
			await requireTicketRight(ctx, channel, ticket.author, {
				command: "ticket open"
			});
			await reopenTicketChannel(
				channel,
				ticket.author,
				ctx.actor.user,
				ctx.lang
			).catch(() => fail("could not reopen the ticket"));
			return { reopened: true };
		}
	},

	"tickets.delete": {
		command: "ticket delete",
		run: async (ctx) => {
			const { channel, key, ticket } = await resolveTicket(ctx);
			await requireTicketRight(ctx, channel, ticket.author, {
				command: "ticket delete"
			});
			const deleted = await deleteTicketChannel(
				channel,
				key,
				ticket.author,
				ctx.actor.user,
				ctx.lang
			);
			if (!deleted) return fail("could not delete the ticket channel");
			return { deleted: true };
		}
	},

	"tickets.rename": {
		command: "ticket rename",
		run: async (ctx) => {
			const { channel, ticket } = await resolveTicket(ctx);
			await requireTicketRight(ctx, channel, ticket.author, {
				command: "ticket rename"
			});
			const name = ctx.params.str("name", { max: 100 }).trim();
			if (!name) return fail("missing parameter: name");
			if (!(await renameTicketChannel(channel, name))) {
				return fail("could not rename the ticket channel");
			}
			return { name: channel.name };
		}
	},

	"tickets.add-member": {
		command: "ticket add-member",
		run: async (ctx) => {
			const { channel, ticket } = await resolveTicket(ctx);
			await requireTicketRight(ctx, channel, ticket.author, {
				command: "ticket add-member"
			});
			const user = await targetUser(ctx);
			if (!(await ctx.guild.members.fetch(user.id).catch(() => null))) {
				return fail("member not found");
			}
			await addTicketMember(
				channel,
				user,
				ctx.actor.user,
				ctx.lang
			).catch(() => fail("could not add the member to the ticket"));
			return { added: user.id };
		}
	},

	"tickets.remove-member": {
		command: "ticket remove-member",
		run: async (ctx) => {
			const { channel, ticket } = await resolveTicket(ctx);
			await requireTicketRight(ctx, channel, ticket.author, {
				command: "ticket remove-member"
			});
			const user = await targetUser(ctx);
			// The bot would lock itself out of the ticket.
			if (user.id === ctx.client.user?.id) {
				return fail("cannot remove the bot from a ticket");
			}
			await removeTicketMember(
				channel,
				user,
				ctx.actor.user,
				ctx.lang
			).catch(() => fail("could not remove the member from the ticket"));
			return { removed: user.id };
		}
	},

	"tickets.remind": {
		command: "ticket remind",
		run: async (ctx) => {
			const { channel, ticket } = await resolveTicket(ctx);
			await requireTicketRight(ctx, channel, ticket.author, {
				command: "ticket remind",
				staffOnly: true
			});
			const result = await remindTicketOwner(
				channel,
				ticket.author,
				ctx.lang
			);
			if (!result) return fail("could not read the ticket messages");
			if (!result.owner) return fail("ticket author not found");
			return { sent: result.sent };
		}
	},

	// The dashboard's "send the panel": posted by the bot, exactly as /ticket
	// panel does (sendTicketPanel: its button or menu in the server's
	// language, the message link, the threads' channels hubs).
	"tickets.panel-send": {
		command: "ticket panel",
		run: async (ctx) => {
			await refuseIfDisabled(ctx);
			const code = ctx.params.str("code", { max: 64 });
			if (!PANEL_CODE.test(code)) return fail("invalid panel code");
			// The bot posts in the actor's name: they must see and write there.
			const channel = await postableChannel(
				ctx.guild,
				ctx.actor,
				ctx.params.id("channelId"),
				[PermissionFlagsBits.EmbedLinks]
			);
			if (channel.type !== ChannelType.GuildText) {
				return fail("a ticket panel goes in a text channel");
			}
			const panel = (await ctx.client.db.get(
				`${ctx.guild.id}.GUILD.TICKET_PANEL.${code}`
			)) as TicketPanel | string | null;
			if (!panel || typeof panel !== "object") {
				return fail("panel not found");
			}
			const sent = await sendTicketPanel(
				channel,
				{ ...panel, panelCode: code },
				ctx.lang
			).catch(() => fail("could not send the panel in this channel"));
			if ("error" in sent) {
				return fail(
					sent.error === "no_option"
						? "panel needs at least 1 option"
						: "related embed no longer exists"
				);
			}
			return {
				messageId: sent.message.id,
				channelId: channel.id,
				code
			};
		}
	}
};
