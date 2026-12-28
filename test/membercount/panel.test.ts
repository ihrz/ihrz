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

import { describe, expect, test } from "bun:test";
import {
	ChannelType,
	Collection,
	OverwriteType,
	PermissionFlagsBits
} from "discord.js";
import enUS from "../../src/lang/en-US.ts";
import { command } from "../../src/Interaction/HybridCommands/membercount/membercount.ts";
import {
	counterName,
	COUNTERS
} from "../../src/core/modules/memberCountManager.ts";
import { clientModules, clientFunc } from "../clientDi.ts";

// /membercount: one card for every counter, in every language; a change saves
// that counter only and renames its channel at once.
const GUILD = "100000000000000000";
const OWNER = "300000000000000001";
const VOICE = "400000000000000001";
const LOCKED = "400000000000000002";
const OTHER = "400000000000000003";

type Json = { type: number; components?: Json[]; [key: string]: unknown };
const walk = (nodes: Json[]): Json[] =>
	nodes.flatMap((n) => [n, ...walk(n.components ?? [])]);

async function open(
	lang: typeof enUS,
	start: Record<string, unknown> = {},
	o: { prefix?: boolean; canCreate?: boolean } = {}
) {
	const counters: Record<string, unknown> = structuredClone(start);
	const logs: string[] = [];
	const refreshed: string[][] = [];
	const created: { name: string; permissionOverwrites?: unknown[] }[] = [];
	let shown!: { components: { toJSON(): Json }[]; flags: unknown[] };
	let onCollect!: (i: unknown) => Promise<void>;
	const voice = (id: string, name: string, rename = true) =>
		[
			id,
			{
				id,
				name,
				type: ChannelType.GuildVoice,
				permissionsFor: () => ({
					has: (flag: bigint) =>
						rename || flag !== PermissionFlagsBits.ManageChannels
				})
			}
		] as const;
	const channels = new Collection<string, Record<string, unknown>>([
		voice(VOICE, "general"),
		voice(LOCKED, "locked", false),
		voice(OTHER, "other")
	]);
	const guild = {
		id: GUILD,
		memberCount: 1234,
		premiumSubscriptionCount: 3,
		roles: {
			everyone: { id: GUILD },
			cache: new Collection([[GUILD, {}]])
		},
		channels: {
			cache: channels,
			create: async (p: {
				name: string;
				permissionOverwrites?: unknown[];
			}) => {
				if (o.canCreate === false)
					throw new Error("Missing Permissions");
				created.push(p);
				const id = "400000000000000009";
				channels.set(id, voice(id, p.name)[1]);
				return { id };
			}
		},
		members: { me: {}, cache: new Collection() }
	};
	const user = { id: OWNER, toString: () => `<@${OWNER}>` };
	const client = {
		user: { id: "bot" },
		iHorizon_Emojis: new Proxy({}, { get: (_, n) => `:${String(n)}:` }),
		memberCountManager: {
			refreshGuild: async (_: string, keys: string[]) => {
				refreshed.push(keys);
			}
		},
		db: {
			get: async () => counters,
			set: async (path: string, value: unknown) => {
				counters[path.split(".").pop()!] = value;
			},
			delete: async (path: string) => {
				delete counters[path.split(".").pop()!];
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
				isMessage: () => !!o.prefix,
				authorOf: () => user,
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
	await command.run!(
		client as never,
		{ guild, guildId: GUILD, user } as never,
		lang as never,
		undefined as never
	);
	const interaction = (
		customId: string,
		values: string[] | null,
		typed?: string
	) => ({
		customId,
		id: "i1",
		values: values ?? [],
		user,
		isButton: () => values === null,
		isStringSelectMenu: () => customId === "membercount-counter",
		isChannelSelectMenu: () => customId === "membercount-channel",
		deferUpdate: async () => undefined,
		editReply: async (p: typeof shown) => {
			shown = p;
		},
		showModal: async () => undefined,
		awaitModalSubmit: async () => ({
			fields: { getTextInputValue: () => typed ?? "" },
			deferUpdate: async () => undefined,
			editReply: async (p: typeof shown) => {
				shown = p;
			}
		})
	});
	const all = () => walk(shown.components.map((c) => c.toJSON()));
	return {
		counters,
		logs,
		refreshed,
		created,
		all,
		flags: () => shown.flags,
		text: () => JSON.stringify(all().filter((c) => c.type === 10)),
		pick: (key: string) =>
			onCollect(interaction("membercount-counter", [key])),
		channel: (id: string) =>
			onCollect(interaction("membercount-channel", [id])),
		click: (button: string) =>
			onCollect(interaction(`membercount-${button}`, null)),
		rename: (name: string) =>
			onCollect(interaction("membercount-rename", null, name))
	};
}

describe("/membercount panel", () => {
	test("every counter draws a valid card in every language", async () => {
		for await (const file of new Bun.Glob("*.ts").scan("src/lang")) {
			const lang = (await import(`../../src/lang/${file}`)).default;
			const panel = await open(lang, {
				member: {
					name: lang.membercount_default_member,
					enable: true,
					channel: VOICE
				},
				bot: {
					name: lang.membercount_default_bot,
					enable: false,
					channel: OTHER
				},
				roles: {
					name: "{RolesCount}",
					enable: true,
					channel: "400000000000000404"
				}
			});
			for (const { key, placeholder } of COUNTERS) {
				expect(lang[`membercount_default_${key}`]).toContain(
					placeholder
				);
				await panel.pick(key);
				const parts = panel.all();
				expect(parts.length).toBeLessThanOrEqual(40);
				const selector = parts.find(
					(c) => c.custom_id === "membercount-counter"
				) as Json & {
					options: {
						value: string;
						label: string;
						description: string;
						default?: boolean;
					}[];
				};
				expect(
					selector.options
						.filter((x) => x.default)
						.map((x) => x.value)
				).toEqual([key]);
				for (const option of selector.options) {
					expect(option.label.length).toBeLessThanOrEqual(100);
					expect(option.description.length).toBeLessThanOrEqual(100);
				}
				for (const button of parts.filter((c) => c.type === 2))
					expect((button.label as string).length).toBeLessThanOrEqual(
						80
					);
				expect(panel.text()).not.toContain("undefined");
				// Only the emojis, resolved when the bot loads a language, stay as ${emoji_…}.
				expect(
					panel.text().replace(/\$\{emoji_\w+\}/g, "")
				).not.toContain("${");
				expect(panel.text().length).toBeLessThan(4000);
			}
			// The modal's hint is a label description: 100 characters at most.
			expect(
				lang.membercount_name_hint.replace(
					"${placeholder}",
					"{ChannelCount}"
				).length
			).toBeLessThanOrEqual(100);
			expect(lang.membercount_modal_title.length).toBeLessThanOrEqual(45);
		}
	});

	test("a voice channel turns the counter on at once, with its default name", async () => {
		const panel = await open(enUS);
		expect(panel.text()).toContain(enUS.membercount_state_off);
		await panel.pick("bot");
		await panel.channel(VOICE);
		expect(panel.counters).toEqual({
			bot: {
				name: enUS.membercount_default_bot,
				enable: true,
				channel: VOICE
			}
		});
		expect(panel.refreshed).toEqual([["bot"]]);
		expect(panel.logs).toHaveLength(1);
		expect(panel.text()).toContain(`<#${VOICE}>`);
	});

	test("a channel another counter shows, or iHorizon can't rename, is refused", async () => {
		const panel = await open(enUS, {
			member: { name: "{MemberCount}", enable: true, channel: VOICE }
		});
		await panel.pick("online");
		await panel.channel(VOICE);
		expect(panel.counters.online).toBeUndefined();
		expect(panel.text()).toContain("already shows the counter **Members**");
		await panel.channel(LOCKED);
		expect(panel.counters.online).toBeUndefined();
		expect(panel.text()).toContain("**Manage Channels**");
		expect(panel.logs).toEqual([]);
	});

	test("Create the channel: a locked voice channel named with the number", async () => {
		const panel = await open(enUS);
		await panel.click("create");
		expect(panel.created).toHaveLength(1);
		expect(panel.created[0].name).toBe("Members: 1.2K");
		expect(panel.created[0].permissionOverwrites).toContainEqual({
			id: GUILD,
			type: OverwriteType.Role,
			deny: [PermissionFlagsBits.Connect]
		});
		expect(panel.counters.member).toMatchObject({
			enable: true,
			channel: "400000000000000009"
		});

		const refused = await open(enUS, {}, { canCreate: false });
		await refused.click("create");
		expect(refused.counters).toEqual({});
		expect(refused.text()).toContain("couldn't create the channel");
	});

	test("the name needs a {…Count}; off, on and remove touch this counter only", async () => {
		const panel = await open(enUS, {
			member: { name: "{MemberCount}", enable: true, channel: VOICE },
			bot: { name: "{BotCount}", enable: true, channel: OTHER }
		});
		await panel.rename("Our members");
		expect(panel.counters.member).toMatchObject({ name: "{MemberCount}" });
		expect(panel.text()).toContain("The name needs {MemberCount}");
		await panel.rename("Our members: {MemberCount}");
		expect(panel.counters.member).toMatchObject({
			name: "Our members: {MemberCount}",
			enable: true
		});
		await panel.click("toggle");
		expect(panel.counters.member).toMatchObject({ enable: false });
		expect(panel.text()).toContain(enUS.membercount_value_paused);
		await panel.click("toggle");
		expect(panel.counters.member).toMatchObject({ enable: true });
		await panel.click("remove");
		expect(panel.counters).toEqual({
			bot: { name: "{BotCount}", enable: true, channel: OTHER }
		});
	});

	test("slash: only the author sees it; prefix: a reply in the channel", async () => {
		expect((await open(enUS)).flags()).toHaveLength(2);
		expect((await open(enUS, {}, { prefix: true })).flags()).toHaveLength(
			1
		);
	});

	test("the channel name: the first {…Count} becomes the number, 100 characters at most", () => {
		expect(counterName("Members: {MemberCount}", "1,234")).toBe(
			"Members: 1,234"
		);
		expect(counterName("{membercount} here", "7")).toBe("7 here");
		expect(counterName("x".repeat(120) + "{BotCount}", "2")).toHaveLength(
			100
		);
	});
});
