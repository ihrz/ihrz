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

import { PermissionFlagsBits, PermissionsBitField } from "discord.js";
import enUS from "../../src/lang/en-US.ts";
import { clientModules, clientFunc } from "../clientDi.ts";

// A small server for the verification tests: a verified role, a log channel
// that keeps what is posted and edited, members with a place in the role
// list, and a journal of what the bot did, in order (DMs, roles, kicks, bans).
export const G = "100000000000000000";
export const OWNER = "200000000000000000";
export const ROLE = "500000000000000000";
export const LOG = "600000000000000000";

export interface FakeMember {
	id: string;
	client: unknown;
	user: {
		id: string;
		bot: boolean;
		username: string;
		createdTimestamp: number;
	};
	guild: unknown;
	permissions: PermissionsBitField;
	roles: {
		highest: { position: number };
		cache: Map<string, unknown>;
		add(role: { id: string }): Promise<void>;
		remove(role: { id: string }): Promise<void>;
	};
	kickable: boolean;
	bannable: boolean;
	displayAvatarURL(): string;
	kick(reason: string): Promise<void>;
	toString(): string;
}

export interface WorldOptions {
	/** GUILD.VERIFY, over `{ enabled, roleId, logChannelId }`. */
	config?: Record<string, unknown>;
	/** The verified role: its place, whether the bot can give it. */
	role?: { position?: number; editable?: boolean } | null;
	/** The bot's own permissions on the server. */
	botPerms?: bigint;
	/** Members' DMs closed. */
	dmClosed?: boolean;
	/** The log channel exists. */
	logChannel?: boolean;
	/** The bot's permissions in the log channel (default: view, send, embed). */
	logPerms?: bigint;
	/** `{guild}.UTILS` (the server's `/perm` rules). */
	utils?: Record<string, unknown>;
	/** Other roles of the server: id -> place. */
	roles?: Record<string, number>;
}

export function world(opts: WorldOptions = {}) {
	const journal: string[] = [];
	const posted: { id: string; payload: unknown }[] = [];
	const edits: { id: string; payload: unknown }[] = [];
	const logs: { title: string; description: string }[] = [];
	const members = new Map<string, FakeMember>();
	const users = new Map<string, unknown>();
	const config: Record<string, unknown> = {
		enabled: true,
		roleId: ROLE,
		logChannelId: LOG,
		...opts.config
	};
	const role =
		opts.role === null
			? null
			: {
					id: ROLE,
					position: opts.role?.position ?? 5,
					editable: opts.role?.editable ?? true,
					managed: false,
					permissions: new PermissionsBitField(0n)
				};
	const messages = new Map<
		string,
		{
			id: string;
			channelId: string;
			createdTimestamp: number;
			edit(p: unknown): Promise<unknown>;
		}
	>();
	const footerBuilder = async () => ({ text: "iHorizon" });
	const botPerms = new PermissionsBitField(
		opts.botPerms ??
			PermissionFlagsBits.ManageRoles |
				PermissionFlagsBits.KickMembers |
				PermissionFlagsBits.BanMembers
	);
	const client: Record<string, unknown> = {
		iHorizon_Emojis: new Proxy({}, { get: (_, n) => `:${String(n)}:` }),
		db: {
			get: async (key: string) =>
				key === `${G}.GUILD.VERIFY`
					? config
					: key === `${G}.UTILS`
						? (opts.utils ?? null)
						: null,
			set: async () => undefined,
			delete: async () => undefined
		},
		users: {
			cache: users,
			fetch: async (id: string) => {
				const member = members.get(id);
				return {
					id,
					bot: false,
					username: member?.user.username ?? `user${id.slice(-2)}`,
					globalName: null,
					displayAvatarURL: () => `https://cdn.example/${id}.png`,
					send: async (payload: {
						components: { toJSON(): unknown }[];
					}) => {
						if (opts.dmClosed)
							throw new Error("Cannot send messages");
						journal.push(
							`dm:${JSON.stringify(payload.components.map((c) => c.toJSON())).includes(enUS.verify_dm_approved_title) ? "approved" : "refused"}:${id}`
						);
					}
				};
			}
		},
		func: {
            ...clientFunc(),
            getLanguageData: async () => enUS,
			displayBotName: { footerBuilder },
			ihorizon_logs: async (
				_: unknown,
				entry: { title: string; description: string }
			) => {
				logs.push(entry);
			}
		},
        modules: clientModules()
    };
	const logChannel = {
		id: LOG,
		guildId: G,
		client,
		isSendable: () => true,
		isTextBased: () => true,
		permissionsFor: () =>
			new PermissionsBitField(
				opts.logPerms ??
					PermissionFlagsBits.ViewChannel |
						PermissionFlagsBits.SendMessages |
						PermissionFlagsBits.EmbedLinks
			),
		send: async (payload: unknown) => {
			const id = `70000000000000${String(1000 + posted.length)}`;
			posted.push({ id, payload });
			const message = {
				id,
				channelId: LOG,
				createdTimestamp: 1_700_000_000_000 + posted.length,
				edit: async (p: unknown) => {
					edits.push({ id, payload: p });
					return message;
				}
			};
			messages.set(id, message);
			return message;
		},
		messages: {
			fetch: async (id: string) => {
				const m = messages.get(id);
				if (!m) throw new Error("Unknown Message");
				return m;
			}
		}
	};
	const me = {
		id: "900000000000000000",
		permissions: botPerms,
		roles: { highest: { position: 50 } }
	};
	const guild: Record<string, unknown> = {
		id: G,
		name: "Night Owls",
		ownerId: OWNER,
		client,
		roles: {
			cache: new Map<string, unknown>([
				...(role ? [[ROLE, role] as const] : []),
				...Object.entries(opts.roles ?? {}).map(
					([id, position]) =>
						[
							id,
							{
								id,
								position,
								editable: true,
								managed: false,
								permissions: new PermissionsBitField(0n)
							}
						] as const
				)
			])
		},
		channels: {
			cache: new Map(
				opts.logChannel === false ? [] : [[LOG, logChannel]]
			),
			fetch: async () => null
		},
		members: {
			me,
			cache: members,
			fetch: async (id: string | { user: string[] }) => {
				if (typeof id === "object")
					return new Map(
						id.user
							.filter((u) => members.has(u))
							.map((u) => [u, members.get(u)])
					);
				const m = members.get(id);
				if (!m) throw new Error("Unknown Member");
				return m;
			},
			ban: async (
				target: string | { id: string },
				o: { reason: string }
			) => {
				const id = typeof target === "string" ? target : target.id;
				journal.push(`ban:${id}:${o.reason}`);
				members.delete(id);
			}
		}
	};
	client.guilds = { cache: new Map([[G, guild]]) };

	const member = (
		id: string,
		o: {
			position?: number;
			perms?: bigint;
			kickable?: boolean;
			bannable?: boolean;
			bot?: boolean;
			hasRole?: boolean;
			/** Other roles they hold (ids of `roles`). */
			holds?: string[];
		} = {}
	): FakeMember => {
		const m: FakeMember = {
			id,
			user: {
				id,
				bot: !!o.bot,
				username: `user${id.slice(-2)}`,
				createdTimestamp: 0
			},
			guild,
			client,
			permissions: new PermissionsBitField(o.perms ?? 0n),
			roles: {
				highest: { position: o.position ?? 1 },
				cache: new Map<string, unknown>([
					...(o.hasRole ? [[ROLE, role] as const] : []),
					...(o.holds ?? []).map(
						(id) =>
							[
								id,
								(
									guild.roles as {
										cache: Map<string, unknown>;
									}
								).cache.get(id)
							] as const
					)
				]),
				add: async (r) => {
					journal.push(`role:+${r.id}:${id}`);
					m.roles.cache.set(r.id, r);
				},
				remove: async (r) => {
					journal.push(`role:-${r.id}:${id}`);
					m.roles.cache.delete(r.id);
				}
			},
			kickable: o.kickable ?? true,
			bannable: o.bannable ?? true,
			displayAvatarURL: () => `https://cdn.example/${id}.png`,
			kick: async (reason: string) => {
				journal.push(`kick:${id}:${reason}`);
				members.delete(id);
			},
			toString: () => `<@${id}>`
		};
		members.set(id, m);
		return m;
	};

	return {
		client: client as never,
		guild: guild as never,
		config,
		journal,
		posted,
		edits,
		logs,
		members,
		member,
		/** A message the log channel holds (to click its buttons). */
		message: (id: string) => messages.get(id)
	};
}

/** Everything a payload shows, as JSON text. */
export const json = (payload: unknown) =>
	JSON.stringify(
		(payload as { components: { toJSON?(): unknown }[] }).components.map(
			(c) => (c.toJSON ? c.toJSON() : c)
		)
	);
