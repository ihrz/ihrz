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

// The supporter role in tag mode. A member who put the server's tag on never
// got the role: Discord announces a tag change with a member update, which
// discord.js turns into `userUpdate`, while the module only listened to
// presence updates. These tests go through discord.js' own gateway actions.

import { afterEach, describe, expect, spyOn, test } from "bun:test";
import type { ChatInputCommandInteraction, Client } from "discord.js";

import { event as presenceEvent } from "../../src/Events/utils/supportModule.ts";
import { event as tagEvent } from "../../src/Events/utils/supportTagModule.ts";
import { event as memberEvent } from "../../src/Events/utils/supportMemberModule.ts";
import { event as joinEvent } from "../../src/Events/utils/supportJoinModule.ts";
import {
	refreshSupportRoles,
	supportQualifies,
	sweepSupportRoles,
	tagChangedGuilds,
	wearsServerTag
} from "../../src/core/modules/supportRole.ts";
import { command as support } from "../../src/Interaction/HybridCommands/guildconfig/support.ts";
import enUS from "../../src/lang/en-US.ts";
import type { DatabaseStructure } from "../../types/database_structure.js";
import type { LanguageData } from "../../types/languageData.js";
import {
	actions,
	FRIEND,
	G,
	H,
	OTHER,
	type Person,
	ROLE,
	roleRoute,
	settle,
	tagOf,
	world,
	type WorldOptions
} from "./supportWorld.ts";
import { clientModules, clientFunc } from "../clientDi.ts";

const TAG: DatabaseStructure.SupportSchema = {
	type: "tag",
	rolesId: ROLE,
	input: null,
	state: "on"
};
const SUPPORT_EVENTS = [presenceEvent, tagEvent, memberEvent, joinEvent];

let current: ReturnType<typeof world> | null = null;
afterEach(() => {
	current?.restore();
	current = null;
});

function open(o: WorldOptions) {
	current = world(o);
	current.listen(SUPPORT_EVENTS);
	return current;
}

const friend = (over: Partial<Person> = {}): Person => ({
	id: FRIEND,
	primary: null,
	online: true,
	cachedInG: true,
	...over
});

describe("what discord.js emits", () => {
	test("a tag put on reaches the bot as userUpdate, never as a presence update", async () => {
		const w = world({ people: [friend()], config: TAG });
		current = w;
		const seen: string[] = [];
		for (const e of ["userUpdate", "guildMemberUpdate", "presenceUpdate"])
			w.client.on(e as never, () => seen.push(e));
		w.putTag(FRIEND, tagOf(G));
		expect(seen).toEqual(["userUpdate"]);
		expect(w.client.users.cache.get(FRIEND)?.primaryGuild).toMatchObject({
			identityGuildId: G,
			identityEnabled: true
		});
	});
});

describe("the tag changes", () => {
	test("a member who puts the tag on gets the role", async () => {
		const w = open({ people: [friend()], config: TAG });
		w.putTag(FRIEND, tagOf(G));
		await settle();
		expect(w.roleCalls()).toEqual([`PUT ${roleRoute(FRIEND)}`]);
	});

	test("offline too: the tag doesn't need a status", async () => {
		const w = open({ people: [friend({ online: false })], config: TAG });
		w.putTag(FRIEND, tagOf(G));
		await settle();
		expect(w.roleCalls()).toEqual([`PUT ${roleRoute(FRIEND)}`]);
	});

	test("a user discord.js didn't know yet (partial old member) gets it too", async () => {
		const w = open({
			people: [friend({ cachedInG: false })],
			config: TAG
		});
		expect(w.client.users.cache.has(FRIEND)).toBe(false);
		w.putTag(FRIEND, tagOf(G));
		await settle();
		expect(w.roleCalls()).toEqual([`PUT ${roleRoute(FRIEND)}`]);
	});

	test("known through another server, unknown here: given once, not twice", async () => {
		const w = open({
			people: [friend({ cachedInG: false, cachedInH: true })],
			config: TAG
		});
		// Discord tells both servers; G's update fires userUpdate and
		// guildMemberUpdate together.
		w.putTag(FRIEND, tagOf(G), [G, H]);
		await settle();
		expect(w.roleCalls()).toEqual([`PUT ${roleRoute(FRIEND)}`]);
	});

	test("the role comes back with Discord's update: nothing more is sent", async () => {
		const w = open({ people: [friend()], config: TAG });
		w.putTag(FRIEND, tagOf(G));
		await settle();
		// Discord's member update for the role just given.
		w.memberUpdate(G, FRIEND);
		await settle();
		expect(w.roleCalls()).toEqual([`PUT ${roleRoute(FRIEND)}`]);
		expect(w.g.members.cache.get(FRIEND)?.roles.cache.has(ROLE)).toBe(true);
	});

	test("taking the tag off takes the role away", async () => {
		const w = open({
			people: [friend({ primary: tagOf(G), roles: [ROLE] })],
			config: TAG
		});
		w.putTag(FRIEND, null);
		await settle();
		expect(w.roleCalls()).toEqual([`DELETE ${roleRoute(FRIEND)}`]);
	});

	test("hiding the tag (Discord keeps the server's id) takes it away too", async () => {
		const w = open({
			people: [friend({ primary: tagOf(G), roles: [ROLE] })],
			config: TAG
		});
		w.putTag(FRIEND, tagOf(G, false));
		await settle();
		expect(w.roleCalls()).toEqual([`DELETE ${roleRoute(FRIEND)}`]);
	});

	test("another server's tag gives nothing", async () => {
		const w = open({ people: [friend()], config: TAG });
		w.putTag(FRIEND, tagOf(H));
		await settle();
		expect(w.roleCalls()).toEqual([]);
	});

	test("switching to another server's tag takes it away", async () => {
		const w = open({
			people: [friend({ primary: tagOf(G), roles: [ROLE] })],
			config: TAG
		});
		w.putTag(FRIEND, tagOf(H));
		await settle();
		expect(w.roleCalls()).toEqual([`DELETE ${roleRoute(FRIEND)}`]);
	});

	test("a status-only module ignores the tag", async () => {
		const w = open({
			people: [friend()],
			config: { ...TAG, type: "bio", input: "owls" }
		});
		w.putTag(FRIEND, tagOf(G));
		await settle();
		expect(w.roleCalls()).toEqual([]);
	});

	test("nothing set up: nothing done", async () => {
		const w = open({ people: [friend()], config: null });
		w.putTag(FRIEND, tagOf(G));
		await settle();
		expect(w.roleCalls()).toEqual([]);
	});

	test("a member who arrives wearing the tag gets it", async () => {
		const w = open({
			people: [friend({ primary: tagOf(G), cachedInG: false })],
			config: TAG
		});
		w.join(FRIEND);
		await settle();
		expect(w.roleCalls()).toEqual([`PUT ${roleRoute(FRIEND)}`]);
	});
});

describe("status changes", () => {
	test("a status change of a member who hid the tag takes the role away", async () => {
		const w = open({
			people: [friend({ primary: tagOf(G, false), roles: [ROLE] })],
			config: TAG
		});
		actions(w.client).PresenceUpdate.handle({
			guild_id: G,
			user: { id: FRIEND },
			status: "idle",
			activities: [],
			client_status: { desktop: "idle" }
		});
		await settle();
		expect(w.roleCalls()).toEqual([`DELETE ${roleRoute(FRIEND)}`]);
	});

	test("the role is never taken from a stale profile: Discord is asked first", async () => {
		const w = open({
			people: [friend({ primary: null, roles: [ROLE] })],
			config: TAG
		});
		// Discord has the tag on, the cache doesn't (an update missed).
		w.discord.get(FRIEND)!.primary = tagOf(G);
		actions(w.client).PresenceUpdate.handle({
			guild_id: G,
			user: { id: FRIEND },
			status: "idle",
			activities: [],
			client_status: { desktop: "idle" }
		});
		await settle();
		expect(w.calls).toContain(`GET /guilds/${G}/members/${FRIEND}`);
		expect(w.roleCalls()).toEqual([]);
	});
});

describe("the whole server (setup, dashboard, sweep)", () => {
	test("every member is read: offline wearers get it, others lose it, bots are skipped", async () => {
		const w = open({
			people: [
				friend({ primary: tagOf(G), online: false }),
				{ id: OTHER, primary: null, roles: [ROLE], cachedInG: false }
			],
			config: TAG
		});
		expect(await refreshSupportRoles(w.g, TAG)).toBe(2);
		expect(w.calls).toContain("FETCH all members");
		expect(w.roleCalls()).toEqual([
			`PUT ${roleRoute(FRIEND)}`,
			`DELETE ${roleRoute(OTHER)}`
		]);
	});

	test("both: an offline wearer keeps what they have, a non-wearer loses it", async () => {
		const both = { ...TAG, type: "both" as const, input: "owls" };
		const w = open({
			people: [
				friend({ primary: tagOf(G), online: false }),
				{ id: OTHER, primary: null, roles: [ROLE], cachedInG: true }
			],
			config: both
		});
		await refreshSupportRoles(w.g, both);
		expect(w.roleCalls()).toEqual([`DELETE ${roleRoute(OTHER)}`]);
	});

	test("status only: the members online, no full member request", async () => {
		const bio = { ...TAG, type: "bio" as const, input: "owls" };
		const w = open({
			people: [friend({ roles: [ROLE] })],
			config: bio
		});
		await refreshSupportRoles(w.g, bio);
		expect(w.calls).not.toContain("FETCH all members");
		expect(w.roleCalls()).toEqual([`DELETE ${roleRoute(FRIEND)}`]);
	});

	test("the daily sweep visits the servers whose module reads the tag", async () => {
		const w = open({
			people: [friend({ primary: tagOf(G), online: false })],
			config: TAG
		});
		expect(await sweepSupportRoles(w.client as Client)).toBe(1);
		expect(w.roleCalls()).toEqual([`PUT ${roleRoute(FRIEND)}`]);
	});
});

describe("a role the bot can't give", () => {
	test("above the bot's highest role: nothing sent, logged once", async () => {
		const warn = spyOn(logger, "warn");
		warn.mockClear();
		const w = open({
			people: [friend()],
			config: TAG,
			roleAboveBot: true
		});
		w.putTag(FRIEND, tagOf(G));
		await refreshSupportRoles(w.g, TAG);
		await settle();
		expect(w.roleCalls()).toEqual([]);
		const lines = warn.mock.calls
			.map((c) => String(c[0]))
			.filter((l) => l.includes(`[Support] guild ${G}`));
		expect(lines).toHaveLength(1);
		expect(lines[0]).toContain("move the bot's role above it");
		warn.mockRestore();
	});

	test("Discord refuses: logged, not thrown", async () => {
		const warn = spyOn(logger, "warn");
		warn.mockClear();
		const w = open({ people: [friend()], config: TAG, refuse: true });
		w.putTag(FRIEND, tagOf(G));
		await settle();
		expect(w.roleCalls()).toEqual([`PUT ${roleRoute(FRIEND)}`]);
		expect(
			warn.mock.calls.some((c) =>
				String(c[0]).includes("Discord refused to give")
			)
		).toBe(true);
		warn.mockRestore();
	});

	test("/support on refuses it and saves nothing", async () => {
		const w = open({ people: [], config: null, roleAboveBot: true });
		const saved: string[] = [];
		const sent: string[] = [];
		const client = {
			user: {},
			iHorizon_Emojis: new Proxy({}, { get: (_, n) => `:${String(n)}:` }),
			db: {
				set: async (key: string) => {
					saved.push(key);
				}
			},
			func: {
                ...clientFunc(),
                method: {
					options: () => ({
						string: (name: string) =>
							name === "action" ? "on" : "tag",
						role: () => w.g.roles.cache.get(ROLE),
						longString: () => null
					}),
					interactionSend: async (_i: unknown, p: unknown) => {
						sent.push(JSON.stringify(p));
					}
				}
			},
            modules: clientModules()
        } as unknown as Client;
		const interaction = {
			guildId: G,
			guild: w.g,
			member: {},
			channel: {}
		} as unknown as ChatInputCommandInteraction<"cached">;
		await support.run!(client, interaction, enUS as LanguageData, []);
		expect(saved).toEqual([]);
		expect(sent).toHaveLength(1);
		expect(sent[0]).toContain("is at or above my highest role");
	});
});

describe("rules", () => {
	const user = (primary: unknown) =>
		({ primaryGuild: primary }) as Parameters<typeof tagChangedGuilds>[1];
	const on = (guild: string, enabled: boolean | null = true) => ({
		identityGuildId: guild,
		identityEnabled: enabled,
		tag: "OWLS",
		badge: null
	});

	test("wearing = this server's tag, shown", () => {
		expect(wearsServerTag(user(on(G)), G)).toBe(true);
		expect(wearsServerTag(user(on(G, false)), G)).toBe(false);
		expect(wearsServerTag(user(on(G, null)), G)).toBe(false);
		expect(wearsServerTag(user(on(H)), G)).toBe(false);
		expect(wearsServerTag(user(null), G)).toBe(false);
	});

	test("a status that can't be read decides nothing, unless the tag does", () => {
		expect(supportQualifies("bio", null, true)).toBeNull();
		expect(supportQualifies("tag", null, true)).toBe(true);
		expect(supportQualifies("both", null, true)).toBeNull();
		expect(supportQualifies("both", null, false)).toBe(false);
		expect(supportQualifies("either", null, true)).toBe(true);
		expect(supportQualifies("either", null, false)).toBeNull();
	});

	test("the servers a profile change concerns", () => {
		expect(tagChangedGuilds(user(null), user(on(G)))).toEqual([G]);
		expect(tagChangedGuilds(user(on(G)), user(on(G, false)))).toEqual([G]);
		expect(tagChangedGuilds(user(on(G)), user(on(H)))).toEqual([G, H]);
		// Only the tag's text or badge: nothing.
		expect(
			tagChangedGuilds(user(on(G)), user({ ...on(G), tag: "NEW" }))
		).toEqual([]);
		expect(tagChangedGuilds(user(null), user(null))).toEqual([]);
	});
});
