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
	ButtonStyle,
	ChatInputCommandInteraction,
	Client,
	ContainerBuilder,
	Message,
	StringSelectMenuInteraction,
	MessageFlags,
	StringSelectMenuBuilder,
	StringSelectMenuOptionBuilder,
	TextInputStyle
} from "discord.js";

import { ScheduleEntry } from "../../../core/modules/scheduleCards.js";

import { Command } from "../../../../types/command.js";
import { LanguageData } from "../../../../types/languageData.js";
import { scheduleTable } from "../../../Events/client/ready.js";

// /schedule works in servers, in DMs and as a user-installed app: every step
// goes through the panel's own interactions (menus, buttons, a modal), never
// through messages typed in the channel, which the bot may not be able to read.
// Reminders are stored per user and sent by DM (ready.ts).

// At most 25 reminders per member (also the size of the delete menu), and the
// delay is bounded so entries cannot be parked in the shared table forever.
const MAX_SCHEDULES_PER_USER = 25;
const MAX_SCHEDULE_DELAY_MS = 10 * 365 * 24 * 60 * 60 * 1000;
const TIMEOUT_MS = 420_000;

// A Components V2 message holds 4000 characters of text: the list is paged.
const LIST_PER_PAGE = 5;
const LIST_PAGE_CHARS = 2800;

const ID = {
	menu: "schedule-menu",
	delete: "schedule-delete",
	deleteAllYes: "schedule-delete-all-yes",
	deleteAllNo: "schedule-delete-all-no",
	previous: "schedule-list-previous",
	next: "schedule-list-next",
	modal: "schedule-create"
} as const;

type Reminders = Record<string, ScheduleEntry>;

export const command: Command = {
	name: "schedule",
	description: "Manager for schedule category!",
	description_localizations: {
		fr: "Commande sous-groupé pour la catégorie de message pré-programmer",
		ja: "スケジュールカテゴリの管理！",
		ru: "Управление категорией расписания!",
		"es-ES": "Gestor para la categoría de horarios!",
		ko: "일정 카테고리 관리!",
		uk: "Керування категорією розкладу!",
		de: "Verwaltung der Zeitplan-Kategorie!",
		it: "Gestione della categoria pianificazione!",
		"pt-BR": "Gerenciador da categoria de agendamentos!",
		pl: "Zarządzanie kategorią harmonogramów!"
	},
	integration_types: [0, 1],
	contexts: [0, 1, 2],
	category: "schedule",
	thinking: false,
	permission: null,
	type: ApplicationCommandType.ChatInput,
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message<true>,
		lang: LanguageData
	) => {
		if (!client.user) return;

		const e = client.iHorizon_Emojis;
		const user = client.func.method.authorOf(interaction);
		const signature = await client.modules.uiCard.botSignature(
			client,
			interaction.guildId
		);
		const avatar = user.displayAvatarURL({ extension: "png", size: 512 });

		const reminders = async () =>
			((await scheduleTable.get(user.id)) as Reminders | null) ?? {};

		const home = () =>
			client.modules.uiCard.buildCard({
				accent: client.modules.uiCard.ACCENT.info,
				emoji: e.AntiSpam_Schedule,
				title: lang.schedule_modal_title,
				description: lang.schedule_menu_placeholder,
				thumbnail: avatar,
				signature
			});

		// What the panel shows under its card: the list's pages, the delete
		// menu, or the delete-all confirmation.
		let current: () => ContainerBuilder = home;
		let listPages: string[][] = [];
		let listPage = 0;
		let deleteChoices: [string, ScheduleEntry][] = [];
		let confirmingAll = false;
		let ended = false;

		const listCard = () =>
			client.modules.uiCard.buildCard({
				accent: client.modules.uiCard.ACCENT.info,
				emoji: e.AntiSpam_Member,
				title: lang.schedule_list_title_embed,
				description: lang.schedule_list_content_message,
				thumbnail: avatar,
				blocks: listPages[listPage] ?? [],
				footer:
					listPages.length > 1
						? client.modules.uiCard.pageLabel(
								lang,
								listPage,
								listPages.length
							)
						: null,
				signature
			});

		function render(): ContainerBuilder {
			const card = current();
			const menu = new StringSelectMenuBuilder()
				.setCustomId(ID.menu)
				.setPlaceholder(lang.schedule_menu_placeholder)
				.setDisabled(ended)
				.addOptions(
					new StringSelectMenuOptionBuilder()
						.setLabel(lang.schedule_menu_choice_0)
						.setEmoji(client.iHorizon_Emojis.AntiSpam_Edit)
						.setValue("create"),
					new StringSelectMenuOptionBuilder()
						.setLabel(lang.schedule_menu_choice_1)
						.setEmoji(client.iHorizon_Emojis.AntiSpam_Trash)
						.setValue("delete"),
					new StringSelectMenuOptionBuilder()
						.setLabel(lang.schedule_menu_choice_2)
						.setEmoji(client.iHorizon_Emojis.AntiSpam_Warn)
						.setValue("delete-all"),
					new StringSelectMenuOptionBuilder()
						.setLabel(lang.schedule_menu_choice_3)
						.setEmoji(client.iHorizon_Emojis.AntiSpam_Transcript)
						.setValue("list")
				);
			card.addActionRowComponents(
				new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(
					menu
				)
			);
			if (deleteChoices.length > 0) {
				card.addActionRowComponents(
					new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(
						new StringSelectMenuBuilder()
							.setCustomId(ID.delete)
							.setPlaceholder(lang.schedule_delete_placeholder)
							.setDisabled(ended)
							.addOptions(
								deleteChoices.map(([code, entry]) =>
									new StringSelectMenuOptionBuilder()
										.setLabel(
											String(entry.title || code).slice(
												0,
												100
											)
										)
										.setDescription(
											`#${code} · ${client.func.date_and_time.format(new Date(entry.expired), "YYYY/MM/DD HH:mm")}`
										)
										.setValue(code)
								)
							)
					)
				);
			}
			if (confirmingAll) {
				card.addActionRowComponents(
					new ActionRowBuilder<ButtonBuilder>().addComponents(
						new ButtonBuilder()
							.setCustomId(ID.deleteAllYes)
							.setLabel(lang.var_yes)
							.setStyle(ButtonStyle.Danger)
							.setDisabled(ended),
						new ButtonBuilder()
							.setCustomId(ID.deleteAllNo)
							.setLabel(lang.var_no)
							.setStyle(ButtonStyle.Secondary)
							.setDisabled(ended)
					)
				);
			}
			if (current === listCard && listPages.length > 1) {
				card.addActionRowComponents(
					new ActionRowBuilder<ButtonBuilder>().addComponents(
						new ButtonBuilder()
							.setCustomId(ID.previous)
							.setLabel(lang.var_previous)
							.setStyle(ButtonStyle.Secondary)
							.setDisabled(ended),
						new ButtonBuilder()
							.setCustomId(ID.next)
							.setLabel(lang.var_next)
							.setStyle(ButtonStyle.Secondary)
							.setDisabled(ended)
					)
				);
			}
			return card;
		}

		/** Shows a card, the menu and nothing else under it. */
		const showOnly = (card: () => ContainerBuilder) => {
			current = card;
			deleteChoices = [];
			confirmingAll = false;
		};

		const message = await client.func.method.interactionSend(
			interaction,
			client.modules.uiCard.cardPayload(render()) as never
		);
		// A slash reply is edited through its interaction: the bot may not
		// see the channel (DMs, user-installed app).
		const editPanel = () => {
			const payload = client.modules.uiCard.cardPayload(render());
			return interaction instanceof Message
				? message.edit(payload as never)
				: interaction.editReply(payload as never);
		};

		async function create(i: StringSelectMenuInteraction) {
			const modal = await client.func.modalHelper
				.iHorizonModalResolve(
					{
						customId: ID.modal,
						title: lang.schedule_modal_title,
						deferUpdate: true,
						fields: [
							{
								customId: "name",
								label: lang.schedule_modal_fields_1_label,
								style: TextInputStyle.Short,
								required: true,
								maxLength: 30,
								minLength: 1
							},
							{
								customId: "desc",
								label: lang.schedule_modal_fields_2_label,
								style: TextInputStyle.Paragraph,
								required: true,
								maxLength: 400,
								minLength: 1
							},
							{
								customId: "when",
								label: lang.schedule_modal_fields_3_label,
								placeHolder:
									lang.schedule_modal_fields_3_placeholder,
								style: TextInputStyle.Short,
								required: true,
								maxLength: 20,
								minLength: 1
							}
						]
					},
					i
				)
				.catch(() => undefined);
			if (!modal || ended) return;

			const name = modal.fields.getTextInputValue("name");
			const description = modal.fields.getTextInputValue("desc");
			const delay = client.timeCalculator.to_ms(
				modal.fields.getTextInputValue("when")
			);

			if (
				!Number.isFinite(delay) ||
				delay <= 0 ||
				delay > MAX_SCHEDULE_DELAY_MS
			) {
				showOnly(() =>
					client.modules.uiCard.notice(
						"danger",
						`${e.AntiSpam_Cross} ${lang.schedule_create_not_number_time.replace(
							"${author}",
							user.toString()
						)}`
					)
				);
			} else if (
				Object.keys(await reminders()).length >= MAX_SCHEDULES_PER_USER
			) {
				showOnly(() =>
					client.modules.uiCard.notice(
						"danger",
						`${e.AntiSpam_Cross} ${lang.schedule_create_limit_reached
							.replace("${author}", user.toString())
							.replace("${max}", String(MAX_SCHEDULES_PER_USER))}`
					)
				);
			} else {
				const code = client.func.random.generatePassword({
					length: 16
				});
				const expired = Date.now() + delay;
				await scheduleTable.set(`${user.id}.${code}`, {
					title: name,
					description,
					expired
				});
				showOnly(() =>
					client.modules.uiCard.buildCard({
						accent: client.modules.uiCard.ACCENT.success,
						emoji: e.AntiSpam_Schedule,
						title: lang.schedule_create_embed_title_confirm.replace(
							"${scheduleCode}",
							code
						),
						description: lang.schedule_create_confirm_msg
							.replace("${author}", user.toString())
							.replace("${scheduleCode}", code),
						thumbnail: avatar,
						fields: [
							{
								emoji: e.AntiSpam_Timer,
								label: lang.schedule_create_embed_fields_name_confirm,
								value: client.modules.scheduleCards.scheduleDate(
									expired
								)
							}
						],
						blocks: [
							`${client.modules.scheduleCards.fence(name)}\n${client.modules.scheduleCards.fence(description)}`
						],
						signature
					})
				);
			}
			await modal.editReply(
				client.modules.uiCard.cardPayload(render()) as never
			);
		}

		async function list() {
			const all = await reminders();
			if (Object.keys(all).length === 0) {
				showOnly(() =>
					client.modules.uiCard.notice(
						"info",
						lang.schedule_list_not_schedule
					)
				);
				return;
			}
			listPages = [];
			let size = 0;
			for (const code in all) {
				const block = client.modules.scheduleCards.scheduleBlock(
					client,
					code,
					all[code]!
				);
				const last = listPages[listPages.length - 1];
				if (
					!last ||
					last.length >= LIST_PER_PAGE ||
					size + block.length > LIST_PAGE_CHARS
				) {
					listPages.push([block]);
					size = block.length;
				} else {
					last.push(block);
					size += block.length;
				}
			}
			listPage = 0;
			showOnly(listCard);
		}

		async function pickToDelete() {
			const all = Object.entries(await reminders())
				.sort(([, a], [, b]) => a.expired - b.expired)
				.slice(0, MAX_SCHEDULES_PER_USER);
			if (all.length === 0) {
				showOnly(() =>
					client.modules.uiCard.notice(
						"info",
						lang.schedule_list_not_schedule
					)
				);
				return;
			}
			showOnly(() =>
				client.modules.uiCard.buildCard({
					accent: client.modules.uiCard.ACCENT.warning,
					emoji: e.AntiSpam_Trash,
					title: lang.schedule_menu_choice_1,
					description: lang.schedule_delete_pick,
					thumbnail: avatar,
					signature
				})
			);
			deleteChoices = all;
		}

		async function remove(code: string) {
			if (!(await reminders())[code]) {
				showOnly(() =>
					client.modules.uiCard.notice(
						"danger",
						`${e.AntiSpam_Cross} ${lang.schedule_delete_not_found.replace("${arg0}", code)}`
					)
				);
				return;
			}
			await scheduleTable.delete(`${user.id}.${code}`);
			showOnly(() =>
				client.modules.uiCard.buildCard({
					accent: client.modules.uiCard.ACCENT.danger,
					emoji: e.AntiSpam_Trash,
					title: lang.schedule_delete_title_embed.replace(
						"${arg0}",
						code
					),
					description: `${e.AntiSpam_Check} ${lang.schedule_delete_confirm}`,
					thumbnail: avatar,
					signature
				})
			);
		}

		function askDeleteAll() {
			showOnly(() =>
				client.modules.uiCard.buildCard({
					accent: client.modules.uiCard.ACCENT.danger,
					emoji: e.AntiSpam_Warn,
					title: lang.schedule_deleteall_title_embed,
					description: lang.schedule_deleteall_ask,
					thumbnail: avatar,
					signature
				})
			);
			confirmingAll = true;
		}

		async function removeAll() {
			await scheduleTable.delete(user.id);
			showOnly(() =>
				client.modules.uiCard.buildCard({
					accent: client.modules.uiCard.ACCENT.danger,
					emoji: e.AntiSpam_Trash,
					title: lang.schedule_deleteall_title_embed,
					description: `${e.AntiSpam_Check} ${lang.schedule_deleteall_desc_embed}`,
					thumbnail: avatar,
					signature
				})
			);
		}

		const collector = message.createMessageComponentCollector({
			time: TIMEOUT_MS
		});
		collector.on("collect", async (i) => {
			if (!i.customId.startsWith("schedule-")) return;
			if (i.user.id !== user.id) {
				await i.reply({
					content: lang.embed_interaction_not_for_you,
					flags: [MessageFlags.Ephemeral]
				});
				return;
			}

			if (i.isStringSelectMenu() && i.customId === ID.menu) {
				const choice = i.values[0];
				// The modal answers the menu; the panel is updated once it is sent.
				if (choice === "create") return create(i);
				if (choice === "delete") await pickToDelete();
				else if (choice === "delete-all") askDeleteAll();
				else if (choice === "list") await list();
			} else if (i.isStringSelectMenu() && i.customId === ID.delete) {
				await remove(i.values[0]!);
			} else if (i.isButton() && i.customId === ID.deleteAllYes) {
				await removeAll();
			} else if (i.isButton() && i.customId === ID.deleteAllNo) {
				showOnly(() =>
					client.modules.uiCard.notice(
						"info",
						lang.schedule_deleteall_cancel
					)
				);
			} else if (i.isButton() && current === listCard) {
				const pages = listPages.length;
				if (i.customId === ID.previous)
					listPage = (listPage - 1 + pages) % pages;
				else if (i.customId === ID.next)
					listPage = (listPage + 1) % pages;
			} else {
				return i.deferUpdate();
			}
			await i.update(
				client.modules.uiCard.cardPayload(render()) as never
			);
		});
		collector.on("end", () => {
			ended = true;
			showOnly(home);
			void editPanel().catch(() => undefined);
		});
	}
};
