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

import { beforeEach, describe, expect, test } from "bun:test";
import {
	Collection,
	PermissionFlagsBits,
	PermissionsBitField
} from "discord.js";
import enUS from "../../src/lang/en-US.ts";
import { Memory } from "../../src/core/database/driver/memory.ts";
import { initTables, resetTables } from "../../src/core/database/tables.ts";
import { subCommand } from "../../src/Interaction/SlashCommands/security/!panel.ts";
import { clientModules, clientFunc } from "../clientDi.ts";

// /verify panel: the card is valid for every setting in every language, and a
// change saves one field, never a role every member would gain powers from.
const GUILD = "100000000000000000";
const OWNER = "300000000000000001";
const CHANNEL = "400000000000000001";
const ROLES = {
	member: "500000000000000001",
	unverified: "500000000000000002",
	mods: "500000000000000003",
	high: "500000000000000004"
};
const SETTINGS =
	"role remove_role log panel alt evasion vpn retention dm authrestore".split(
		" "
	);

type Json = { type: number; components?: Json[]; [key: string]: unknown };
const walk = (nodes: Json[]): Json[] =>
	nodes.flatMap((n) => [n, ...walk(n.components ?? [])]);

async function open(lang: typeof enUS, start: Record<string, unknown> = {}) {
	const config: Record<string, unknown> = { ...start };
	const sent: string[] = [];
	const logs: string[] = [];
	let shown: { components: { toJSON(): Json }[] };
	let onCollect!: (i: unknown) => Promise<void>;
	const role = (id: string, editable: boolean, powers = 0n) =>
		[
			id,
			{ id, editable, permissions: new PermissionsBitField(powers) }
		] as const;
	const channel = {
		id: CHANNEL,
		isSendable: () => true,
		isTextBased: () => true,
		messages: { fetch: async () => null, delete: async () => null },
		send: async () => {
			sent.push(CHANNEL);
			return { id: "600000000000000001" };
		}
	};
	const guild = {
		id: GUILD,
		name: "Night Owls",
		roles: {
			cache: new Collection<string, unknown>([
				role(ROLES.member, true),
				role(ROLES.unverified, true),
				role(ROLES.mods, true, PermissionFlagsBits.BanMembers),
				role(ROLES.high, false)
			])
		},
		channels: { cache: new Collection([[CHANNEL, channel]]) },
		members: {
			me: { permissions: { has: () => true } },
			fetch: async () => ({ permissionsIn: () => ({ has: () => true }) })
		}
	};
	const key = (path: string) => path.split(".").pop()!;
	const client = {
		iHorizon_Emojis: new Proxy({}, { get: (_, n) => `:${String(n)}:` }),
		config: { api: { verifyUrl: "https://verify.example.org" } },
		db: {
			get: async () => config,
			set: async (path: string, value: unknown) => {
				config[key(path)] = value;
			},
			delete: async (path: string) => {
				delete config[key(path)];
			}
		},
		func: {
            ...clientFunc(),
            displayBotName: {
				footerBuilder: async () => ({ text: "iHorizon" })
			},
			ihorizon_logs: async (_: unknown, log: { description: string }) => {
				logs.push(log.description);
			},
			method: {
                ...(clientFunc().method as Record<string, unknown>),
                interactionSend: async (_: unknown, p: typeof shown) => {
					shown = p;
					return {
						createMessageComponentCollector: () => ({
							on: (event: string, fn: typeof onCollect) => {
								if (event === "collect") onCollect = fn;
							},
							resetTimer: () => undefined
						})
					};
				}
			}
		},
        modules: clientModules()
    };
	const user = { id: OWNER, toString: () => `<@${OWNER}>` };
	await subCommand.run(
		client as never,
		{ guild, guildId: GUILD, user } as never,
		lang as never,
		undefined as never
	);
	const send = (customId: string, values: string[] | null) =>
		onCollect({
			customId,
			values: values ?? [],
			user,
			isButton: () => values === null,
			isStringSelectMenu: () => values !== null,
			deferUpdate: async () => undefined,
			editReply: async (p: typeof shown) => {
				shown = p;
			}
		});
	const all = () => walk(shown.components.map((c) => c.toJSON()));
	return {
		config,
		sent,
		logs,
		all,
		text: () => JSON.stringify(all().filter((c) => c.type === 10)),
		pick: (setting: string) => send("verify-panel-setting", [setting]),
		set: (...values: string[]) => send("verify-panel-value", values),
		click: (button: string) => send(`verify-panel-${button}`, null)
	};
}

describe("/verify panel", () => {
	beforeEach(async () => {
		resetTables();
		await initTables({ db: new Memory() } as never, ["authRestoreTable"]);
	});

	test("every setting draws a valid card in every language", async () => {
		for await (const file of new Bun.Glob("*.ts").scan("src/lang")) {
			const lang = (await import(`../../src/lang/${file}`)).default;
			const panel = await open(lang, {
				enabled: true,
				roleId: ROLES.member,
				retentionDays: 120,
				panel: { channelId: CHANNEL, messageId: "1" }
			});
			for (const setting of SETTINGS) {
				await panel.pick(setting);
				const parts = panel.all();
				expect(parts.length).toBeLessThanOrEqual(40);
				const selector = parts.find(
					(c) => c.custom_id === "verify-panel-setting"
				) as Json & { options: { value: string; default?: boolean }[] };
				expect(
					selector.options
						.filter((o) => o.default)
						.map((o) => o.value)
				).toEqual([setting]);
				expect(
					parts.some((c) => c.custom_id === "verify-panel-value")
				).toBe(true);
				expect(panel.text()).not.toContain("undefined");
				expect(panel.text().length).toBeLessThan(4000);
			}
		}
	});

	test("from nothing: role, on, message posted; each change is logged", async () => {
		const panel = await open(enUS);
		await panel.click("toggle");
		expect(panel.config.enabled).toBeUndefined();
		expect(panel.text()).toContain(enUS.verify_cfg_need_role);
		await panel.set(ROLES.member);
		await panel.click("toggle");
		expect(panel.config).toEqual({ roleId: ROLES.member, enabled: true });
		// The next thing to do is already picked: where the message goes.
		await panel.set(CHANNEL);
		expect(panel.sent).toEqual([CHANNEL]);
		expect(panel.config.panel).toEqual({
			channelId: CHANNEL,
			messageId: "600000000000000001"
		});
		expect(panel.logs).toHaveLength(3);
		await panel.click("toggle");
		expect(panel.config.enabled).toBe(false);
	});

	test("a role with moderator permissions, above the bot or used twice is refused", async () => {
		const panel = await open(enUS, { removeRoleId: ROLES.unverified });
		for (const [id, why] of [
			[ROLES.mods, "has moderator permissions"],
			[ROLES.high, "is at or above my highest role"],
			[ROLES.unverified, enUS.verify_setup_same_role]
		]) {
			await panel.set(id);
			expect(panel.config.roleId).toBeUndefined();
			expect(panel.text()).toContain(why);
		}
		expect(panel.text()).not.toContain(enUS.verify_cfg_saved);
		expect(panel.logs).toHaveLength(0);
		// Taken away only: its permissions don't matter.
		await panel.pick("remove_role");
		await panel.set(ROLES.mods);
		expect(panel.config.removeRoleId).toBe(ROLES.mods);
		await panel.set();
		expect("removeRoleId" in panel.config).toBe(false);
	});

	test("on without a log channel, or one the bot can't post in: said on the card", async () => {
		const on = { enabled: true, roleId: ROLES.member };
		const none = await open(enUS, on);
		expect(none.text()).toContain("held members wait in `/verify pending`");
		const broken = await open(enUS, {
			...on,
			logChannelId: "400000000000000009"
		});
		expect(broken.text()).toContain("<#400000000000000009>");
		expect(broken.text()).toContain("embed links");
		// Off: nobody is held, nothing to warn about.
		const off = await open(enUS, { roleId: ROLES.member });
		expect(off.text()).not.toContain("`/verify pending`");
	});

	test("a role that became dangerous can't be turned on", async () => {
		const panel = await open(enUS, { roleId: ROLES.mods });
		await panel.click("toggle");
		expect(panel.config.enabled).toBeUndefined();
		expect(panel.text()).toContain(enUS.setjoinroles_var_perm_ban_members);
	});

	test("actions, retention and switches are stored in the dashboard's format", async () => {
		const panel = await open(enUS);
		for (const [setting, value] of [
			["alt", "kick"],
			["evasion", "hold"],
			["vpn", "allow"],
			["retention", "180"],
			["dm", "off"],
			["authrestore", "on"]
		]) {
			await panel.pick(setting);
			await panel.set(value);
		}
		expect(panel.config).toEqual({
			altAction: "kick",
			evasionAction: "hold",
			vpnAction: "allow",
			retentionDays: 180,
			notifyMember: false,
			authRestore: true
		});
		// Linked without an AuthRestore: said at once.
		expect(panel.text()).toContain("/authrestore set");
		// An action the setting doesn't have is ignored.
		await panel.pick("evasion");
		await panel.set("allow");
		expect(panel.config.evasionAction).toBe("hold");
	});
});
