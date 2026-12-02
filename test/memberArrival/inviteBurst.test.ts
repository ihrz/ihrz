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

// A burst of arrivals (a raid, an event, a big server's vanity link) used to
// send one vanity request per member, each awaited without a timeout before
// the welcome side: the rate-limited route queued them, and join roles,
// welcome messages and join DMs never came. The invite lookup was shared but
// credited the first member only. Now one lookup per guild serves the whole
// burst, the counts that went up become one credit per new use, and the
// welcome never waits more than INVITE_RESOLVE_TIMEOUT_MS for it.

import { describe, expect, mock, test } from "bun:test";

import {
	Collection,
	GuildFeature,
	type Client,
	type Guild,
	type GuildMember
} from "discord.js";

import { readyTables } from "../readyTables.ts";

mock.module("../../src/Events/client/ready.js", () => readyTables());

const { resolveInvite, trackArrivalInvite } =
	await import("../../src/Events/guildconfig/joinMessage.ts");

let guildSeq = 0;
const nextGuild = () => `20000000000000000${++guildSeq}`;

function snapshot(uses: Record<string, number>) {
	return new Collection(
		Object.entries(uses).map(([code, n]) => [
			code,
			{ uses: n, inviterId: `inviter-${code}`, inviterUsername: null }
		])
	);
}

function invitesGuild(id: string, uses: Record<string, number>) {
	const fetch = mock(
		async () =>
			new Collection(
				Object.entries(uses).map(([code, n]) => [
					code,
					{
						code,
						uses: n,
						inviterId: `inviter-${code}`,
						inviter: null
					}
				])
			)
	);
	const guild = {
		id,
		invites: { fetch },
		client: { invites: new Collection() }
	} as unknown as Guild;
	return { guild, fetch };
}

describe("invite burst", () => {
	test("one fetch for the burst, every arrival credited", async () => {
		const { guild, fetch } = invitesGuild(nextGuild(), {
			event: 43,
			old: 9
		});
		const before = snapshot({ event: 40, old: 9 });
		const credited = await Promise.all(
			[0, 1, 2, 3].map(() => resolveInvite(guild, before as never))
		);
		expect(fetch).toHaveBeenCalledTimes(1);
		// 3 new uses: 3 members credited, the 4th came some other way.
		expect(credited.map((i) => i?.code ?? null)).toEqual([
			"event",
			"event",
			"event",
			null
		]);
	});

	test("two invites used at once: one member each", async () => {
		const { guild } = invitesGuild(nextGuild(), { a: 2, b: 6 });
		const before = snapshot({ a: 1, b: 5 });
		const codes = await Promise.all(
			[0, 1].map(() => resolveInvite(guild, before as never))
		);
		expect(codes.map((i) => i?.code).sort()).toEqual(["a", "b"]);
	});
});

describe("vanity burst", () => {
	function vanityGuild(
		fetchVanityData: () => Promise<unknown>,
		snapshotUses: number
	) {
		const id = nextGuild();
		const vanityInvites = new Collection([
			[id, { code: "ihorizon", uses: snapshotUses }]
		]);
		const client = {
			invites: new Collection([[id, snapshot({})]]),
			vanityInvites,
			db: { get: async () => "welcome-channel" }
		};
		const fetchVanity = mock(fetchVanityData);
		const guild = {
			id,
			name: "Big server",
			features: [GuildFeature.VanityURL],
			members: { me: { permissions: { has: () => true } } },
			invites: { fetch: async () => new Collection() },
			fetchVanityData: fetchVanity,
			client
		};
		const member = () => ({ id: "300", guild }) as unknown as GuildMember;
		return {
			client: client as unknown as Client,
			member,
			fetchVanity,
			vanityInvites,
			id
		};
	}

	test("one vanity request for the burst, each member its own count", async () => {
		const { client, member, fetchVanity, vanityInvites, id } = vanityGuild(
			async () => ({ code: "ihorizon", uses: 103 }),
			100
		);
		const ctx = await Promise.all(
			[0, 1, 2].map(() => trackArrivalInvite(client, member()))
		);
		expect(fetchVanity).toHaveBeenCalledTimes(1);
		expect(ctx.map((c) => c.vanity)).toEqual([
			{ code: "ihorizon", uses: 101 },
			{ code: "ihorizon", uses: 102 },
			{ code: "ihorizon", uses: 103 }
		]);
		expect(vanityInvites.get(id)).toEqual({ code: "ihorizon", uses: 103 });
	});

	test("a stuck vanity request never holds the welcome", async () => {
		const { client, member } = vanityGuild(
			() => new Promise(() => {}),
			100
		);
		const started = Date.now();
		const ctx = await trackArrivalInvite(client, member());
		expect(ctx).toEqual({});
		expect(Date.now() - started).toBeLessThan(2_000);
	});
});
