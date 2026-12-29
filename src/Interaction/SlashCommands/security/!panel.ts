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

import {
	ActionRowBuilder,
	ButtonBuilder,
	ButtonInteraction,
	ButtonStyle,
	ChannelSelectMenuBuilder,
	ChannelSelectMenuInteraction,
	ChannelType,
	ChatInputCommandInteraction,
	Client,
	ContainerBuilder,
	MessageFlags,
	PermissionFlagsBits,
	RoleSelectMenuBuilder,
	RoleSelectMenuInteraction,
	SeparatorBuilder,
	SeparatorSpacingSize,
	StringSelectMenuBuilder,
	StringSelectMenuInteraction,
	TextDisplayBuilder
} from "discord.js";

import { DatabaseStructure } from "../../../../types/database_structure.js";
import { LanguageData } from "../../../../types/languageData.js";
import { SubCommand } from "../../../../types/command.js";
import logger from "../../../core/logger.js";

const COLLECTOR_MS = 10 * 60 * 1000;
const ACCENT_OFF = 0x4f545c;
const RETENTION_CHOICES = [30, 60, 90, 180, 270, 365];

const ID = {
	setting: "verify-panel-setting",
	value: "verify-panel-value",
	toggle: "verify-panel-toggle",
	repost: "verify-panel-repost"
} as const;

type Config = DatabaseStructure.VerifyConfig;
type Clicked =
	| ButtonInteraction<"cached">
	| ChannelSelectMenuInteraction<"cached">
	| RoleSelectMenuInteraction<"cached">
	| StringSelectMenuInteraction<"cached">;

/** The settings of the selector, in the order of the card. */
const SETTINGS = [
	"role",
	"remove_role",
	"log",
	"panel",
	"alt",
	"evasion",
	"vpn",
	"retention",
	"dm",
	"authrestore"
] as const;
type Setting = (typeof SETTINGS)[number];

const ACTIONS = {
	alt: ["allow", "hold", "kick", "ban"],
	evasion: ["hold", "kick", "ban"],
	vpn: ["refuse", "hold", "allow"]
} as const;

/** Where each setting is stored in GUILD.VERIFY (the panel's channel goes through sendVerifyPanel). */
const FIELD = {
	role: "roleId",
	remove_role: "removeRoleId",
	log: "logChannelId",
	alt: "altAction",
	evasion: "evasionAction",
	vpn: "vpnAction",
	retention: "retentionDays",
	dm: "notifyMember",
	authrestore: "authRestore"
} as const satisfies Record<Exclude<Setting, "panel">, keyof Config>;

// /verify panel: every setting of the verification on one card. The selector
// picks a setting, its own menu shows up below; each change is saved at once.
export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached">,
		lang: LanguageData
	) => {
		const guild = interaction.guild;
		const emojis = client.iHorizon_Emojis;
		const path = `${guild.id}.GUILD.VERIFY`;
		const signature = await client.modules.uiCard.botSignature(
			client,
			guild.id
		);
		const no = (text: string) =>
			text.startsWith(emojis.AntiSpam_Cross)
				? text
				: `${emojis.AntiSpam_Cross} ${text}`;
		const yes = (text: string) => `${emojis.AntiSpam_Check} ${text}`;
		const load = async (): Promise<Config> =>
			(await client.modules.verification.getVerifyConfig(
				client,
				guild.id
			)) ?? {};

		let flash: string | null = null;
		let setting: Setting = "role";

		const onOff = (on: boolean) => (on ? lang.var_yes : lang.var_no);
		const days = (n: number) =>
			lang.verify_retention_value.replace("${dayCount}", String(n));

		const valueOf = (config: Config, ready: boolean) => {
			const role = config.roleId
				? `<@&${config.roleId}>`
				: lang.verify_cfg_role_none;
			const broken =
				!!config.roleId &&
				!!client.modules.verification.roleProblem(guild, config.roleId);
			return {
				role: broken ? `${role} ${emojis.AntiSpam_Cross}` : role,
				remove_role: config.removeRoleId
					? `<@&${config.removeRoleId}>`
					: lang.var_none,
				log: config.logChannelId
					? `<#${config.logChannelId}>`
					: lang.var_none,
				panel: config.panel
					? `<#${config.panel.channelId}>`
					: lang.verify_panel_missing,
				alt: lang[
					`verify_action_${client.modules.verification.altActionOf(config)}`
				],
				evasion:
					lang[
						`verify_action_${client.modules.verification.evasionActionOf(config)}`
					],
				vpn: lang[
					`verify_action_${client.modules.verification.vpnActionOf(config)}`
				],
				retention: days(
					client.modules.verification.retentionDays(config)
				),
				dm: onOff(config.notifyMember !== false),
				authrestore: !config.authRestore
					? lang.var_no
					: ready
						? lang.verify_authrestore_on
						: lang.verify_authrestore_not_setup
			} satisfies Record<Setting, string>;
		};

		/** The menu of the setting picked in the selector. */
		const control = (config: Config) => {
			if (setting === "role" || setting === "remove_role") {
				const menu = new RoleSelectMenuBuilder()
					.setCustomId(ID.value)
					.setPlaceholder(lang.verify_cfg_pick_role)
					.setMinValues(setting === "role" ? 1 : 0)
					.setMaxValues(1);
				const id = config[FIELD[setting]];
				if (id && guild.roles.cache.has(id)) menu.setDefaultRoles(id);
				return menu;
			}
			if (setting === "log" || setting === "panel") {
				const menu = new ChannelSelectMenuBuilder()
					.setCustomId(ID.value)
					.setPlaceholder(lang.verify_cfg_pick_channel)
					.setChannelTypes(
						ChannelType.GuildText,
						ChannelType.GuildAnnouncement
					)
					.setMinValues(setting === "log" ? 0 : 1)
					.setMaxValues(1);
				const id =
					setting === "log"
						? config.logChannelId
						: config.panel?.channelId;
				if (id && guild.channels.cache.has(id))
					menu.setDefaultChannels(id);
				return menu;
			}
			const options = (
				list: readonly (readonly [string, string])[],
				now: string
			) =>
				new StringSelectMenuBuilder().setCustomId(ID.value).addOptions(
					list.map(([value, label]) => ({
						value,
						label,
						default: value === now
					}))
				);
			if (setting === "retention") {
				const now = client.modules.verification.retentionDays(config);
				return options(
					[...new Set([...RETENTION_CHOICES, now])]
						.sort((a, b) => a - b)
						.map((n) => [String(n), days(n)] as const),
					String(now)
				);
			}
			if (setting === "dm" || setting === "authrestore") {
				const on =
					setting === "dm"
						? config.notifyMember !== false
						: !!config.authRestore;
				return options(
					[
						["on", lang.var_yes],
						["off", lang.var_no]
					],
					on ? "on" : "off"
				);
			}
			const now = {
				alt: client.modules.verification.altActionOf,
				evasion: client.modules.verification.evasionActionOf,
				vpn: client.modules.verification.vpnActionOf
			}[setting](config);
			return options(
				ACTIONS[setting].map((a) => [a, lang[`verify_action_${a}`]]),
				now
			);
		};

		const build = async (ended = false): Promise<ContainerBuilder> => {
			const config = await load();
			const ready = await client.modules.verification.authRestoreReady(
				guild.id
			);
			const on = !!config.enabled && !!config.roleId;
			const values = valueOf(config, ready);
			const container = new ContainerBuilder().setAccentColor(
				on ? client.modules.verification.VERIFY_ACCENT : ACCENT_OFF
			);
			const say = (text: string) =>
				container.addTextDisplayComponents(
					new TextDisplayBuilder().setContent(text)
				);
			const line = () =>
				container.addSeparatorComponents(
					new SeparatorBuilder().setSpacing(
						SeparatorSpacingSize.Small
					)
				);

			say(
				[
					`## ${emojis.AuthRestore_Shield} ${lang.verify_setup_title}`,
					`${on ? emojis.AntiSpam_Check : emojis.AntiSpam_Cross} ${on ? lang.verify_setup_on : lang.verify_setup_off}`,
					...(flash ? ["", flash] : [])
				].join("\n")
			);
			line();
			say(
				client.modules.uiCard.fieldLines(
					SETTINGS.map((s) => ({
						label: lang[`verify_field_${s}`],
						value: values[s]
					}))
				)
			);
			// Held members wait in /verify pending either way, but nobody is
			// alerted without a log channel the bot can post in.
			const log = on
				? await client.modules.verification.logChannelState(
						guild,
						config
					)
				: undefined;
			if (log === null) {
				line();
				say(lang.verify_setup_no_log);
			} else if (log && !log.ok) {
				line();
				say(
					lang.verify_setup_log_broken.replace(
						"${channel}",
						`<#${log.id}>`
					)
				);
			}
			if (ended) {
				say(`-# ${lang.verify_cfg_expired} · ${signature}`);
				return container;
			}

			line();
			container.addActionRowComponents(
				new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(
					new StringSelectMenuBuilder()
						.setCustomId(ID.setting)
						.addOptions(
							SETTINGS.map((s) => ({
								value: s,
								label: lang[`verify_field_${s}`],
								default: s === setting
							}))
						)
				)
			);
			say(`-# ${lang[`verify_cfg_help_${setting}`]}`);
			container.addActionRowComponents(
				new ActionRowBuilder<
					| ChannelSelectMenuBuilder
					| RoleSelectMenuBuilder
					| StringSelectMenuBuilder
				>().addComponents(control(config))
			);

			const buttons = [
				new ButtonBuilder()
					.setCustomId(ID.toggle)
					.setLabel(
						config.enabled
							? lang.verify_cfg_turn_off
							: lang.verify_cfg_turn_on
					)
					.setStyle(
						config.enabled
							? ButtonStyle.Secondary
							: ButtonStyle.Success
					),
				new ButtonBuilder()
					.setCustomId(ID.repost)
					.setLabel(lang.verify_cfg_repost)
					.setStyle(ButtonStyle.Secondary)
					.setDisabled(!config.panel)
			];
			const url = client.modules.verification.verifyUrl(client, guild.id);
			if (url)
				buttons.push(
					new ButtonBuilder()
						.setStyle(ButtonStyle.Link)
						.setURL(url)
						.setLabel(lang.verify_cfg_open_page)
				);
			container.addActionRowComponents(
				new ActionRowBuilder<ButtonBuilder>().addComponents(buttons)
			);
			say(`-# ${signature}`);
			return container;
		};

		const payload = async (ended = false) => ({
			components: [await build(ended)],
			flags: [MessageFlags.IsComponentsV2] as const,
			allowedMentions: { parse: [] }
		});

		const message = await client.func.method.interactionSend(interaction, {
			...(await payload()),
			flags: [
				MessageFlags.IsComponentsV2,
				MessageFlags.Ephemeral
			] as const
		});

		/** Saves one field only: the dashboard may be open on the others. */
		const save = async (
			key: (typeof FIELD)[keyof typeof FIELD] | "enabled",
			value: string | number | boolean | null
		) => {
			if (value === null) await client.db.delete(`${path}.${key}`);
			else await client.db.set(`${path}.${key}`, value);
			flash = yes(lang.verify_cfg_saved);
		};

		const logChange = (label: string) =>
			client.func.ihorizon_logs(interaction, {
				title: lang.verify_cfg_log_title,
				description: lang.verify_cfg_log_desc
					.replace("${author}", interaction.user.toString())
					.replace("${setting}", label)
			});

		/** Why a role can't be chosen, with the permissions that make it unsafe. */
		const refuseRole = (roleId: string, given: boolean) => {
			const problem = client.modules.verification.roleProblem(
				guild,
				roleId,
				given
			);
			if (!problem) return null;
			const text = client.modules.verification.roleProblemText(
				lang,
				problem,
				roleId
			);
			if (problem !== "dangerous") return no(text);
			const role = guild.roles.cache.get(roleId)!;
			const names = client.func.method
				.getDangerousPermissions(lang)
				.filter((p) => role.permissions.has(p.flag, false))
				.map((p) => p.name);
			return no(`${text}\n-# ${names.join(", ")}`);
		};

		/** Posts the Verify message in a channel where the member can write. */
		const post = async (channelId: string) => {
			const config = await load();
			if (!config.enabled || !config.roleId) {
				flash = no(lang.verify_error_not_setup);
				return false;
			}
			const channel = guild.channels.cache.get(channelId);
			const member = await guild.members
				.fetch(interaction.user.id)
				.catch(() => null);
			if (
				!channel ||
				!member
					?.permissionsIn(channel)
					.has([
						PermissionFlagsBits.ViewChannel,
						PermissionFlagsBits.SendMessages
					])
			) {
				flash = no(
					lang.confession_panel_channel_no_access.replace(
						"${channel}",
						`<#${channelId}>`
					)
				);
				return false;
			}
			try {
				const panel = await client.modules.verification.sendVerifyPanel(
					client,
					guild,
					channelId,
					lang
				);
				flash = lang.verify_panel_sent.replace(
					"${channel}",
					`<#${panel.channelId}>`
				);
				return true;
			} catch (error) {
				flash = no(
					error === "verify_error_no_site"
						? lang.verify_error_no_site
						: lang.verify_error_channel
				);
				return false;
			}
		};

		/** True when something changed. */
		const change = async (i: Clicked): Promise<boolean> => {
			const config = await load();
			if (i.isButton()) {
				if (i.customId === ID.repost)
					return config.panel ? post(config.panel.channelId) : false;
				if (config.enabled) {
					await save("enabled", false);
					return true;
				}
				// On without a role it can give, nobody would get in.
				const refused = config.roleId
					? refuseRole(config.roleId, true)
					: no(lang.verify_cfg_need_role);
				if (refused) {
					setting = "role";
					flash = refused;
					return false;
				}
				await save("enabled", true);
				if (!config.panel) setting = "panel";
				return true;
			}

			const value = i.values[0] ?? null;
			if (setting === "role" || setting === "remove_role") {
				const given = setting === "role";
				if (value) {
					const other = given ? config.removeRoleId : config.roleId;
					flash =
						value === other
							? no(lang.verify_setup_same_role)
							: refuseRole(value, given);
					if (flash) return false;
				}
				await save(FIELD[setting], value);
				return true;
			}
			if (setting === "panel") return value ? post(value) : false;
			if (setting === "log") {
				await save("logChannelId", value);
				return true;
			}
			if (!value) return false;
			if (setting === "retention") {
				await save("retentionDays", Number(value));
				// The posted message says how long prints are kept.
				await client.modules.verification.refreshVerifyPanel(
					client,
					guild,
					lang
				);
				return true;
			}
			if (setting === "dm" || setting === "authrestore") {
				await save(FIELD[setting], value === "on");
				if (
					setting === "authrestore" &&
					value === "on" &&
					!(await client.modules.verification.authRestoreReady(
						guild.id
					))
				)
					flash = no(lang.verify_setup_authrestore_missing);
				return true;
			}
			if (!(ACTIONS[setting] as readonly string[]).includes(value))
				return false;
			await save(FIELD[setting], value);
			return true;
		};

		const collector = message.createMessageComponentCollector({
			time: COLLECTOR_MS
		});

		collector.on("collect", async (raw) => {
			const i = raw as Clicked;
			if (i.user.id !== interaction.user.id) {
				await i.reply({
					content: lang.help_not_for_you,
					flags: [MessageFlags.Ephemeral]
				});
				return;
			}
			collector.resetTimer();
			flash = null;
			try {
				await i.deferUpdate();
				if (i.customId === ID.setting && i.isStringSelectMenu()) {
					setting = i.values[0] as Setting;
				} else {
					const label = i.isButton()
						? i.customId === ID.repost
							? lang.verify_field_panel
							: lang.verify_setup_title
						: lang[`verify_field_${setting}`];
					if (await change(i)) await logChange(label);
				}
				await i.editReply(await payload());
			} catch (err) {
				logger.err(`[verify panel] guild ${guild.id}:`, err);
			}
		});

		collector.on("end", async () => {
			flash = null;
			await interaction
				.editReply(await payload(true))
				.catch(() => undefined);
		});
	}
};
