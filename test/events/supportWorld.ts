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

/**
 * A real discord.js client (never logged in) holding real guilds, members,
 * users and presences, so the gateway payloads go through discord.js' own
 * actions and events like in production. Only the REST calls are faked:
 * `discord` is what Discord knows (members, their roles, their profile), and
 * a role given or taken there reaches the discord.js cache only with the
 * member update Discord sends afterwards, like on the real gateway.
 */
import {
	Client,
	GatewayIntentBits,
	Partials,
	PermissionFlagsBits,
	type Guild,
	type GuildMember
} from "discord.js";

import type { BotEvent } from "../../types/event.js";
import type { DatabaseStructure } from "../../types/database_structure.js";
import { invalidateGuildValue } from "../../src/core/modules/guildConfigCache.ts";
import { clientModules, clientFunc } from "../clientDi.ts";

export const BOT = "900000000000000000";
/** The server with the supporter role. */
export const G = "100000000000000000";
/** Another server the bot and the members share. */
export const H = "100000000000000002";
export const ROLE = "500000000000000001";
export const BOT_ROLE = "500000000000000002";
export const FRIEND = "300000000000000001";
export const OTHER = "300000000000000002";

export type PrimaryGuild = {
	identity_guild_id: string | null;
	identity_enabled: boolean | null;
	tag: string | null;
	badge: string | null;
} | null;

/** The `primary_guild` of a member who wears (or hid) a server's tag. */
export const tagOf = (guildId: string, enabled = true): PrimaryGuild => ({
	identity_guild_id: guildId,
	identity_enabled: enabled,
	tag: "OWLS",
	badge: "a1b2c3"
});

export const userPayload = (
	id: string,
	primary: PrimaryGuild,
	bot = false
) => ({
	id,
	username: `user${id.slice(-2)}`,
	discriminator: "0",
	global_name: null,
	avatar: null,
	bot,
	primary_guild: primary
});

const memberPayload = (id: string, primary: PrimaryGuild, roles: string[]) => ({
	user: userPayload(id, primary),
	roles,
	joined_at: "2024-01-01T00:00:00.000Z",
	deaf: false,
	mute: false,
	flags: 0
});

const rolePayload = (
	id: string,
	position: number,
	permissions = 0n,
	managed = false
) => ({
	id,
	name: id,
	position,
	permissions: String(permissions),
	color: 0,
	hoist: false,
	managed,
	mentionable: false,
	flags: 0
});

// discord.js internals the gateway goes through (private in its typings).
type Cached<T> = { _add(data: unknown, cache?: boolean): T };
const cached = <T>(manager: unknown) => manager as Cached<T>;
type Action = { handle(data: unknown, shard?: unknown): unknown };
export const actions = (client: Client) =>
	(client as unknown as { actions: Record<string, Action> }).actions;

export interface Person {
	id: string;
	primary: PrimaryGuild;
	roles?: string[];
	/** Online in G; offline members have no presence. */
	online?: boolean;
	/** In discord.js' cache from the start (G's member list). */
	cachedInG?: boolean;
	/** Known through H only (user cached, not their member of G). */
	cachedInH?: boolean;
}

export interface WorldOptions {
	people: Person[];
	config?: DatabaseStructure.SupportSchema | null;
	/** The supporter role sits above the bot's highest role. */
	roleAboveBot?: boolean;
	/** Discord refuses every role change (50013). */
	refuse?: boolean;
}

export function world(o: WorldOptions) {
	const client = new Client({
		intents: [
			GatewayIntentBits.Guilds,
			GatewayIntentBits.GuildMembers,
			GatewayIntentBits.GuildPresences
		],
		partials: [Partials.GuildMember, Partials.User]
	});
	const anyClient = client as unknown as Record<string, unknown>;
	anyClient.user = cached(client.users)._add(userPayload(BOT, null, true));
	anyClient.modules = clientModules();
	anyClient.func = clientFunc();

	// What Discord knows, which the cache only follows through events.
	const discord = new Map(
		o.people.map((p) => [
			p.id,
			{ primary: p.primary, roles: [...(p.roles ?? [])] }
		])
	);
	const calls: string[] = [];
	const rest = client.rest as unknown as Record<string, unknown>;
	const roleRoute = (route: string) =>
		/^\/guilds\/(\d+)\/members\/(\d+)\/roles\/(\d+)$/.exec(route);
	rest.put = async (route: string) => {
		calls.push(`PUT ${route}`);
		if (o.refuse) throw new Error("Missing Permissions");
		const m = roleRoute(route);
		const who = m && discord.get(m[2]);
		if (who && !who.roles.includes(m[3])) who.roles.push(m[3]);
	};
	rest.delete = async (route: string) => {
		calls.push(`DELETE ${route}`);
		if (o.refuse) throw new Error("Missing Permissions");
		const m = roleRoute(route);
		const who = m && discord.get(m[2]);
		if (who) who.roles = who.roles.filter((r) => r !== m[3]);
	};
	rest.get = async (route: string) => {
		calls.push(`GET ${route}`);
		const member = /^\/guilds\/\d+\/members\/(\d+)$/.exec(route);
		const user = /^\/users\/(\d+)$/.exec(route);
		const id = member?.[1] ?? user?.[1];
		const who = id ? discord.get(id) : undefined;
		if (!id || !who) throw new Error("Unknown Member");
		return member
			? memberPayload(id, who.primary, who.roles)
			: userPayload(id, who.primary);
	};

	const everyone = (id: string) => rolePayload(id, 0);
	const botMember = {
		user: userPayload(BOT, null, true),
		roles: [BOT_ROLE],
		joined_at: "2024-01-01T00:00:00.000Z",
		deaf: false,
		mute: false,
		flags: 0
	};
	const add = (id: string, people: Person[]) =>
		cached<Guild>(client.guilds)._add({
			id,
			name: id,
			owner_id: "1",
			features: ["GUILD_TAGS"],
			roles: [
				everyone(id),
				rolePayload(ROLE, o.roleAboveBot ? 3 : 1),
				rolePayload(BOT_ROLE, 2, PermissionFlagsBits.ManageRoles)
			],
			members: [
				botMember,
				...people.map((p) =>
					memberPayload(p.id, p.primary, p.roles ?? [])
				)
			],
			channels: [],
			presences: o.people
				.filter((p) => p.online && id === G)
				.map((p) => ({
					user: { id: p.id },
					status: "online",
					activities: [],
					client_status: { desktop: "online" }
				}))
		});

	const h = add(
		H,
		o.people.filter((p) => p.cachedInH)
	);
	const g = add(
		G,
		o.people.filter((p) => p.cachedInG)
	);

	// Every member of G, the way a full member request returns them.
	const fetchMembers = g.members.fetch.bind(g.members);
	(g.members as unknown as Record<string, unknown>).fetch = (
		options?: unknown
	) => {
		if (options !== undefined) return fetchMembers(options as never);
		calls.push("FETCH all members");
		for (const [id, who] of discord)
			cached(g.members)._add(memberPayload(id, who.primary, who.roles));
		return Promise.resolve(g.members.cache.clone());
	};

	// The supporter config, read through the 30 s cache like in production.
	anyClient.db = {
		get: async (key: string) =>
			key === `${G}.GUILD.SUPPORT` ? (o.config ?? null) : null
	};
	invalidateGuildValue(`${G}.GUILD.SUPPORT`);
	invalidateGuildValue(`${H}.GUILD.SUPPORT`);
	const globals = globalThis as { client?: unknown };
	const previousClient = globals.client;
	globals.client = client;

	const ready = { status: 0 } as never;

	return {
		client,
		g,
		h,
		calls,
		discord,
		/** The bot's event files, wired like `loadEvent`. */
		listen(events: BotEvent[]) {
			for (const event of events)
				client.on(
					event.name as never,
					event.run.bind(null, client) as never
				);
		},
		/** Discord's GUILD_MEMBER_UPDATE for a member of a server. */
		memberUpdate(guildId: string, id: string) {
			const who = discord.get(id)!;
			actions(client).GuildMemberUpdate.handle(
				{
					guild_id: guildId,
					...memberPayload(id, who.primary, who.roles)
				} as never,
				ready
			);
		},
		/** A member changes their profile tag: Discord tells each server. */
		putTag(id: string, primary: PrimaryGuild, guilds = [G]) {
			discord.get(id)!.primary = primary;
			for (const guildId of guilds) this.memberUpdate(guildId, id);
		},
		/** A member arrives in G. */
		join(id: string) {
			const who = discord.get(id)!;
			client.emit(
				"guildMemberAdd",
				cached<GuildMember>(g.members)._add(
					memberPayload(id, who.primary, who.roles)
				)
			);
		},
		/** The calls that changed a role, in order. */
		roleCalls() {
			return calls.filter(
				(c) => c.startsWith("PUT") || c.startsWith("DELETE")
			);
		},
		restore() {
			client.removeAllListeners();
			globals.client = previousClient;
		}
	};
}

export const roleRoute = (userId: string, roleId = ROLE) =>
	`/guilds/${G}/members/${userId}/roles/${roleId}`;

/** Lets the async event handlers finish. */
export async function settle(): Promise<void> {
	for (let i = 0; i < 30; i++) await new Promise((r) => setTimeout(r, 0));
}
