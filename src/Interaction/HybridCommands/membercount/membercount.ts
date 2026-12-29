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
	ApplicationCommandType,
	ButtonBuilder,
	ButtonInteraction,
	ButtonStyle,
	ChannelSelectMenuBuilder,
	ChannelSelectMenuInteraction,
	ChannelType,
	ChatInputCommandInteraction,
	Client,
	ContainerBuilder,
	type GuildBasedChannel,
	LabelBuilder,
	Message,
	MessageFlags,
	ModalBuilder,
	OverwriteType,
	PermissionFlagsBits,
	SeparatorBuilder,
	SeparatorSpacingSize,
	StringSelectMenuBuilder,
	StringSelectMenuInteraction,
	TextDisplayBuilder,
	TextInputBuilder,
	TextInputStyle
} from "discord.js";

import { DatabaseStructure } from "../../../../types/database_structure.js";
import { Command } from "../../../../types/command.js";
import { LanguageData } from "../../../../types/languageData.js";
import { type CounterKey } from "../../../core/modules/memberCountManager.js";

const COLLECTOR_MS = 10 * 60 * 1000;
const MODAL_MS = 5 * 60 * 1000;
const ACCENT_ON = 0x2b6fe0;
const ACCENT_OFF = 0x4f545c;

const ID = {
	counter: "membercount-counter",
	channel: "membercount-channel",
	create: "membercount-create",
	rename: "membercount-rename",
	toggle: "membercount-toggle",
	remove: "membercount-remove",
	name: "membercount-name"
} as const;

type Counters = DatabaseStructure.MemberCountSchema;
type Counter = NonNullable<Counters[CounterKey]>;
type Clicked =
	| ButtonInteraction<"cached">
	| ChannelSelectMenuInteraction<"cached">
	| StringSelectMenuInteraction<"cached">;

/** What iHorizon needs on a counter's channel to rename it (Connect: Discord asks it for voice channels). */
const RENAME_PERMISSIONS = [
	[PermissionFlagsBits.ViewChannel, "perm_viewchannel_name"],
	[PermissionFlagsBits.Connect, "perm_connect_name"],
	[PermissionFlagsBits.ManageChannels, "perm_managechannels_name"]
] as const;

export const command: Command = {
	name: "membercount",

	description: "Show the member count and other figures in channel names",
	description_localizations: {
		fr: "Afficher le nombre de membres et d'autres chiffres dans le nom de salons",
		ja: "メンバー数などの数字をチャンネル名に表示",
		ru: "Показывать число участников и другие цифры в названиях каналов",
		"es-ES":
			"Mostrar el número de miembros y otras cifras en nombres de canales",
		ko: "멤버 수 같은 숫자를 채널 이름에 표시해요",
		uk: "Показувати кількість учасників та інші цифри в назвах каналів",
		de: "Zeigt die Mitgliederzahl und andere Zahlen in Kanalnamen",
		it: "Mostra il numero di membri e altre cifre nei nomi dei canali",
		"pt-BR":
			"Mostra o número de membros e outros números no nome de canais",
		pl: "Pokazuje liczbę członków i inne liczby w nazwach kanałów"
	},

	thinking: true,
	ephemeral: true,
	permission: PermissionFlagsBits.Administrator,
	botPermission: PermissionFlagsBits.ManageChannels,
	category: "membercount",
	type: ApplicationCommandType.ChatInput,
	// Every counter on one card: the selector picks a counter, its voice
	// channel and buttons show up below; each change is saved at once.
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData
	) => {
		const guild = interaction.guild;
		if (!guild) return;
		const emojis = client.iHorizon_Emojis;
		const authorId = client.func.method.authorOf(interaction).id;
		const path = `${guild.id}.GUILD.MCOUNT`;
		const signature = await client.modules.uiCard.botSignature(
			client,
			guild.id
		);
		const yes = (text: string) => `${emojis.AntiSpam_Check} ${text}`;
		const load = async (): Promise<Counters> =>
			((await client.db.get(path)) as Counters | null) ?? {};

		let flash: string | null = null;
		let counter: CounterKey = "member";

		const label = (key: CounterKey) => lang[`membercount_counter_${key}`];
		const placeholderOf = (key: CounterKey) =>
			client.modules.memberCountManager.COUNTERS.find(
				(c) => c.key === key
			)!.placeholder;
		const templateOf = (key: CounterKey, data?: Counter) =>
			data?.name || lang[`membercount_default_${key}`];
		const channelOf = (data?: Counter) =>
			data?.channel ? guild.channels.cache.get(data.channel) : undefined;
		const isOn = (data?: Counter) => !!data?.enable && !!channelOf(data);

		/** One line per counter: its channel and the name it shows now. */
		const valueOf = (
			key: CounterKey,
			data: Counter | undefined,
			counts: Record<CounterKey, string>
		) => {
			if (!data?.channel) return lang.membercount_value_off;
			if (!channelOf(data))
				return `${emojis.AntiSpam_Cross} ${lang.membercount_value_gone}`;
			const name = client.modules.memberCountManager.counterName(
				templateOf(key, data),
				counts[key]
			);
			return `<#${data.channel}> · \`${name.replaceAll("`", "'")}\`${data.enable ? "" : ` · ${lang.membercount_value_paused}`}`;
		};

		const build = async (ended = false): Promise<ContainerBuilder> => {
			const counters = await load();
			// Once per card: counting walks the member cache.
			const counts = client.modules.memberCountManager.guildCounts(guild);
			const on = client.modules.memberCountManager.COUNTERS.filter(
				({ key }) => isOn(counters[key])
			).length;
			const data = counters[counter];
			const container = new ContainerBuilder().setAccentColor(
				on ? ACCENT_ON : ACCENT_OFF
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
					`## ${emojis.AntiSpam_Server} ${lang.membercount_title}`,
					on
						? lang.membercount_state_on.replace(
								"${counterCount}",
								String(on)
							)
						: lang.membercount_state_off,
					...(flash ? ["", flash] : [])
				].join("\n")
			);
			line();
			say(
				client.modules.uiCard.fieldLines(
					client.modules.memberCountManager.COUNTERS.map(
						({ key }) => ({
							label: label(key),
							value: valueOf(key, counters[key], counts)
						})
					)
				)
			);
			if (ended) {
				say(`-# ${lang.membercount_expired} · ${signature}`);
				return container;
			}

			line();
			container.addActionRowComponents(
				new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(
					new StringSelectMenuBuilder()
						.setCustomId(ID.counter)
						.addOptions(
							client.modules.memberCountManager.COUNTERS.map(
								({ key }) => ({
									value: key,
									label: label(key),
									description: isOn(counters[key])
										? lang.var_yes
										: lang.membercount_value_off,
									default: key === counter
								})
							)
						)
				)
			);
			say(
				`-# ${lang[`membercount_help_${counter}`]} ${lang.membercount_name_hint.replace("${placeholder}", placeholderOf(counter))}`
			);
			const channels = new ChannelSelectMenuBuilder()
				.setCustomId(ID.channel)
				.setPlaceholder(lang.membercount_pick_channel)
				.setChannelTypes(
					ChannelType.GuildVoice,
					ChannelType.GuildStageVoice
				)
				.setMinValues(1)
				.setMaxValues(1);
			const current = channelOf(data);
			if (current) channels.setDefaultChannels(current.id);
			container.addActionRowComponents(
				new ActionRowBuilder<ChannelSelectMenuBuilder>().addComponents(
					channels
				)
			);
			container.addActionRowComponents(
				new ActionRowBuilder<ButtonBuilder>().addComponents(
					new ButtonBuilder()
						.setCustomId(ID.create)
						.setLabel(lang.membercount_create)
						.setStyle(ButtonStyle.Primary)
						.setDisabled(!!current),
					new ButtonBuilder()
						.setCustomId(ID.rename)
						.setLabel(lang.membercount_rename)
						.setStyle(ButtonStyle.Secondary),
					new ButtonBuilder()
						.setCustomId(ID.toggle)
						.setLabel(
							data?.enable
								? lang.membercount_turn_off
								: lang.membercount_turn_on
						)
						.setStyle(
							data?.enable
								? ButtonStyle.Secondary
								: ButtonStyle.Success
						)
						.setDisabled(!current),
					new ButtonBuilder()
						.setCustomId(ID.remove)
						.setLabel(lang.membercount_remove)
						.setStyle(ButtonStyle.Danger)
						.setDisabled(!data)
				)
			);
			say(`-# ${lang.membercount_rename_limit} · ${signature}`);
			return container;
		};

		const payload = async (ended = false) => ({
			components: [await build(ended)],
			flags: [MessageFlags.IsComponentsV2] as const,
			allowedMentions: { parse: [] }
		});

		const message = client.func.method.isMessage(interaction)
			? await client.func.method.interactionSend(
					interaction,
					await payload()
				)
			: await client.func.method.interactionSend(interaction, {
					...(await payload()),
					flags: [
						MessageFlags.IsComponentsV2,
						MessageFlags.Ephemeral
					] as const
				});

		/** Saves one counter only: the dashboard may be open on the others. */
		const save = async (key: CounterKey, value: Counter | null) => {
			if (value === null) await client.db.delete(`${path}.${key}`);
			else await client.db.set(`${path}.${key}`, value);
			// Not awaited: Discord allows 2 renames per 10 minutes per channel,
			// a queued rename would hold the panel.
			if (value?.enable)
				void client.memberCountManager
					.refreshGuild(guild.id, [key])
					.catch(() => {});
		};

		const log = () =>
			client.func.ihorizon_logs(interaction, {
				title: lang.membercount_log_title,
				description: lang.membercount_log_desc
					.replace("${authorId}", authorId)
					.replace("${counter}", label(counter))
			});

		/** Why iHorizon can't use this channel for the counter, or null. */
		const refuseChannel = (
			channel: GuildBasedChannel,
			counters: Counters
		) => {
			const other = client.modules.memberCountManager.COUNTERS.find(
				({ key }) =>
					key !== counter && counters[key]?.channel === channel.id
			);
			if (other)
				return lang.membercount_channel_used
					.replace("${channel}", `<#${channel.id}>`)
					.replace("${counter}", label(other.key));
			const me = guild.members.me;
			const permissions = me ? channel.permissionsFor(me) : null;
			const missing = RENAME_PERMISSIONS.filter(
				([flag]) => !permissions?.has(flag)
			);
			if (!missing.length) return null;
			return lang.membercount_channel_cant
				.replace("${channel}", `<#${channel.id}>`)
				.replace(
					"${permissions}",
					missing.map(([, name]) => `**${lang[name]}**`).join(", ")
				);
		};

		/** A voice channel nobody can join, at the top of the server. */
		const create = async (template: string) => {
			const name = client.modules.memberCountManager.counterName(
				template,
				client.modules.memberCountManager.guildCounts(guild)[counter]
			);
			const me = client.user!.id;
			const locked = [
				{
					id: guild.roles.everyone.id,
					type: OverwriteType.Role,
					deny: [PermissionFlagsBits.Connect]
				},
				{
					id: me,
					type: OverwriteType.Member,
					allow: RENAME_PERMISSIONS.map(([flag]) => flag)
				}
			];
			const make = (permissionOverwrites?: typeof locked) =>
				guild.channels.create({
					name,
					type: ChannelType.GuildVoice,
					position: 0,
					permissionOverwrites
				});
			// Without Manage Roles the lock is refused: an open channel still counts.
			return make(locked)
				.catch(() => make())
				.catch(() => null);
		};

		/** The name typed in a modal, or null when it was closed. */
		const askName = async (i: ButtonInteraction<"cached">, now: string) => {
			const modalId = `${ID.name}-${i.id}`;
			await i.showModal(
				new ModalBuilder()
					.setCustomId(modalId)
					.setTitle(lang.membercount_modal_title)
					.addLabelComponents(
						new LabelBuilder()
							.setLabel(label(counter))
							.setDescription(
								lang.membercount_name_hint
									.replace(
										"${placeholder}",
										placeholderOf(counter)
									)
									.slice(0, 100)
							)
							.setTextInputComponent(
								new TextInputBuilder()
									.setCustomId(ID.name)
									.setStyle(TextInputStyle.Short)
									.setMinLength(1)
									.setMaxLength(100)
									.setValue(now)
							)
					)
			);
			const submit = await i
				.awaitModalSubmit({
					time: MODAL_MS,
					filter: (s) =>
						s.customId === modalId && s.user.id === i.user.id
				})
				.catch(() => null);
			if (!submit) return null;
			await submit.deferUpdate();
			return {
				submit,
				name: submit.fields.getTextInputValue(ID.name).trim()
			};
		};

		/** True when something was saved. */
		const change = async (i: Clicked) => {
			const counters = await load();
			const data = counters[counter];
			const template = templateOf(counter, data);

			if (i.isChannelSelectMenu()) {
				const channel = guild.channels.cache.get(i.values[0] ?? "");
				if (!channel) return null;
				flash = refuseChannel(channel, counters);
				if (flash) return null;
				const next = {
					name: template,
					enable: true,
					channel: channel.id
				};
				await save(counter, next);
				flash = yes(lang.membercount_saved);
				return next;
			}
			if (!i.isButton()) return null;
			if (i.customId === ID.create) {
				const channel = await create(template);
				if (!channel) {
					flash = lang.membercount_create_failed;
					return null;
				}
				const next = {
					name: template,
					enable: true,
					channel: channel.id
				};
				await save(counter, next);
				flash = lang.membercount_created.replace(
					"${channel}",
					`<#${channel.id}>`
				);
				return next;
			}
			if (i.customId === ID.toggle) {
				if (!data?.channel) return null;
				const next = { ...data, name: template, enable: !data.enable };
				await save(counter, next);
				flash = yes(lang.membercount_saved);
				return next;
			}
			if (i.customId === ID.remove) {
				await save(counter, null);
				flash = yes(lang.membercount_removed);
				return { enable: false };
			}
			return null;
		};

		const collector = message.createMessageComponentCollector({
			time: COLLECTOR_MS
		});

		collector.on("collect", async (raw) => {
			const i = raw as Clicked;
			if (i.user.id !== authorId) {
				await i.reply({
					content: lang.help_not_for_you,
					flags: [MessageFlags.Ephemeral]
				});
				return;
			}
			collector.resetTimer();
			flash = null;
			try {
				// The name is typed in a modal, which must be the first answer.
				if (i.isButton() && i.customId === ID.rename) {
					const data = (await load())[counter];
					const typed = await askName(i, templateOf(counter, data));
					if (!typed) return;
					if (!/{\w+Count}/i.test(typed.name)) {
						flash = lang.membercount_name_missing.replace(
							"${placeholder}",
							placeholderOf(counter)
						);
					} else {
						const next = {
							...data,
							name: typed.name,
							enable: data?.channel
								? (data.enable ?? true)
								: false
						};
						await save(counter, next);
						flash = yes(lang.membercount_saved);
						await log();
					}
					await typed.submit.editReply(await payload());
					return;
				}
				await i.deferUpdate();
				if (i.isStringSelectMenu() && i.customId === ID.counter) {
					counter = i.values[0] as CounterKey;
				} else {
					if (await change(i)) await log();
				}
				await i.editReply(await payload());
			} catch (err) {
				logger.err(`[membercount panel] guild ${guild.id}:`, err);
			}
		});

		collector.on("end", async () => {
			flash = null;
			const last = await payload(true);
			if (client.func.method.isMessage(interaction)) {
				await message.edit(last).catch(() => undefined);
			} else {
				await interaction.editReply(last).catch(() => undefined);
			}
		});
	}
};
