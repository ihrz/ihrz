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

// GUILD.SUPPORT saved by the dashboard: the members who already match get the
// role at once, and a role the bot can't give is reported (the setting is
// kept, like GUILD.VERIFY).

import { afterEach, expect, mock, test } from "bun:test";
import type { Client } from "discord.js";

import { readyTables } from "../readyTables.ts";
import {
	FRIEND,
	G,
	ROLE,
	roleRoute,
	settle,
	tagOf,
	world
} from "./supportWorld.ts";

mock.module("../../src/Events/client/ready.js", () => readyTables());
const { applyConfigChanges } =
	await import("../../src/core/modules/gatewayLinkHandlers.ts");

const TAG = { type: "tag" as const, rolesId: ROLE, input: null, state: "on" };

let current: ReturnType<typeof world> | null = null;
afterEach(() => {
	current?.restore();
	current = null;
});

const save = (client: Client) =>
	applyConfigChanges(client, {
		op: "event",
		id: "1",
		type: "guild.config.updated",
		guildId: G,
		actorId: "300000000000000009",
		changes: [{ path: "GUILD.SUPPORT", old: null, new: TAG }]
	} as never);

test("saved from the dashboard: an offline member wearing the tag gets the role", async () => {
	current = world({
		people: [{ id: FRIEND, primary: tagOf(G), cachedInG: true }],
		config: TAG
	});
	expect(await save(current.client)).toEqual([
		{ path: "GUILD.SUPPORT", ok: true }
	]);
	await settle();
	expect(current.roleCalls()).toEqual([`PUT ${roleRoute(FRIEND)}`]);
});

test("a role above the bot's: the dashboard is told why", async () => {
	current = world({
		people: [{ id: FRIEND, primary: tagOf(G), cachedInG: true }],
		config: TAG,
		roleAboveBot: true
	});
	expect(await save(current.client)).toEqual([
		{
			path: "GUILD.SUPPORT",
			ok: false,
			error: "the bot cannot give the supporter role: move the bot's role above it in Server Settings > Roles"
		}
	]);
	await settle();
	expect(current.roleCalls()).toEqual([]);
});
