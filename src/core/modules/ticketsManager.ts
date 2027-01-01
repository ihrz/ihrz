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

import { getLogChannel } from "../functions/logChannel.js";
import { isModuleDisabled } from "../functions/moduleToggle.js";
import {
	AttachmentPayload,
	TextDisplayBuilder,
	SeparatorBuilder,
	FileBuilder,
	ContainerBuilder,
	AttachmentBuilder,
	EmbedBuilder,
	ButtonBuilder,
	ButtonStyle,
	ActionRowBuilder,
	StringSelectMenuBuilder,
	StringSelectMenuOptionBuilder,
	ChannelType,
	UserSelectMenuBuilder,
	ChatInputCommandInteraction,
	ButtonInteraction,
	BaseGuildTextChannel,
	User,
	Interaction,
	UserSelectMenuInteraction,
	Role,
	StringSelectMenuInteraction,
	TextInputStyle,
	ModalSubmitInteraction,
	APIEmbed,
	APIMessageTopLevelComponent,
	JSONEncodable,
	Message,
	MessageFlags,
	PermissionFlagsBits,
	BaseMessageOptions,
	Client,
	Guild,
	GuildMember,
	OverwriteType,
	APIActionRowComponent,
	APIComponentInMessageActionRow,
	ComponentType,
	SelectMenuDefaultValueType
} from "discord.js";
import { checkMemberCommandPermission } from "../functions/permissonsCalculator.js";
import { authorOf, isMessage } from "../functions/method/source.js";

import { iHorizonModalResolve } from "../functions/modalHelper.js";
import logger from "../logger.js";
import {
	saveTicketTranscript,
	transcriptDmPayload,
	transcriptLinkRow as webTranscriptRow
} from "./ticketTranscripts.js";
import { TicketPanel } from "../../Interaction/HybridCommands/ticket/!panel.js";
import {
	TicketChannel,
	addThreadMember,
	archiveThread,
	lockThread,
	createTicketThread,
	ensureThreadHub,
	isThreadStaff,
	removeThreadMember,
	reopenThread,
	missingThreadPermissions,
	staffMembers,
	staffRoleIds,
	threadParentId
} from "./ticketThreads.js";
import { DatabaseStructure } from "../../../types/database_structure.js";
import getLanguageData from "../functions/getLanguageData.js";
import { metasTable } from "../../Events/client/ready.js";
import { LanguageData } from "../../../types/languageData.js";

/**
 * Fills placeholders in the text fields of an embed object.
 * Done per field (never on the JSON string) so quotes or backslashes
 * in a guild name or username cannot break the embed.
 */
export function fillEmbedText(
	embed: APIEmbed | null | undefined,
	fill: (text: string) => string
): APIEmbed | null {
	if (!embed) return null;

	const result: APIEmbed = { ...embed };

	if (typeof result.title === "string") result.title = fill(result.title);
	if (typeof result.description === "string")
		result.description = fill(result.description);
	if (result.footer && typeof result.footer.text === "string")
		result.footer = { ...result.footer, text: fill(result.footer.text) };
	if (result.author && typeof result.author.name === "string")
		result.author = { ...result.author, name: fill(result.author.name) };
	if (Array.isArray(result.fields))
		result.fields = result.fields.map((field) => ({
			...field,
			name: fill(field.name),
			value: fill(field.value)
		}));

	return result;
}

export interface CaseList {
	id: number;

	emojis: string | undefined;
	name: string;

	categoryId?: string;
}

/**
 * /ticket config off and the dashboard stop the commands; panels already
 * posted, the ticket buttons and the member menu must stop too. `message`:
 * the refusal (default: the one of the ticket commands).
 */
async function refuseIfDisabled(
	interaction:
		| ButtonInteraction<"cached">
		| StringSelectMenuInteraction<"cached">
		| UserSelectMenuInteraction<"cached">,
	message?: (lang: LanguageData) => string
): Promise<boolean> {
	if (
		!(await isModuleDisabled(
			interaction.client,
			interaction.guildId,
			"ticket"
		))
	)
		return false;
	const lang = await interaction.client.func.getLanguageData(
		interaction.guildId
	);
	await interaction.reply({
		content: message ? message(lang) : lang.ticket_disabled_command,
		flags: [1 << 6]
	});
	return true;
}

/** A published copy of a panel that was deleted: said, instead of nothing. */
async function replyPanelGone(
	interaction:
		ButtonInteraction<"cached"> | StringSelectMenuInteraction<"cached">
): Promise<void> {
	const lang = await interaction.client.func.getLanguageData(
		interaction.guildId
	);
	await interaction
		.reply({
			content: lang.ticket_panel_no_longer_exists,
			flags: MessageFlags.Ephemeral
		})
		.catch(() => {});
}

async function CreateTicketChannel(
	interaction:
		ButtonInteraction<"cached"> | StringSelectMenuInteraction<"cached">
) {
	if (await refuseIfDisabled(interaction, (l) => l.open_disabled_command))
		return;

	const result = await interaction.client.db.get(
		`${interaction.guildId}.GUILD.TICKET.${interaction.message.id}`
	);
	if (
		!result ||
		result.channel !== interaction.message.channelId ||
		result.messageID !== interaction.message.id
	)
		return replyPanelGone(interaction);

	if (await replyIfTicketOpen(interaction)) return;
	await CreateChannel(interaction, result);
}

/**
 * Ticket panels per server, the dashboard's limit too (HorizonGateway
 * `dash_tickets::MAX_PANELS_PER_GUILD`): keep both equal.
 */
const MAX_TICKET_PANELS = 50;

/** The panels of `GUILD.TICKET_PANEL` (objects), not the message -> code links (strings). */
function countTicketPanels(subtree: unknown): number {
	if (!subtree || typeof subtree !== "object") return 0;
	return Object.values(subtree).filter(
		(value) => !!value && typeof value === "object"
	).length;
}

const PANEL_ACCENT = 0x397c16;

/** The button of a simple panel, as /ticket panel posts it. */
function openTicketButton(
	client: Client,
	lang: LanguageData,
	customId: string
): ButtonBuilder {
	const button = new ButtonBuilder()
		.setCustomId(customId)
		.setLabel(lang.event_ticket_button_name)
		.setStyle(ButtonStyle.Primary);
	const emoji = (
		client.iHorizon_Emojis as unknown as Record<string, string | undefined>
	).Ticket;
	if (emoji) button.setEmoji(emoji);
	return button;
}

/** The embed of a simple panel without an embed of its own. */
function defaultSimpleEmbed(lang: LanguageData): EmbedBuilder {
	return new EmbedBuilder()
		.setColor(PANEL_ACCENT)
		.setTitle(lang.ticket_panel_simple_default_title)
		.setDescription(lang.ticket_panel_simple_default_desc);
}

export type TicketPanelSendResult =
	{ message: Message } | { error: "no_option" | "embed_missing" };

/**
 * Posts a saved panel in `channel`, for /ticket panel and the dashboard
 * (`tickets.panel-send`): its embed with the button (simple) or the options
 * menu (advanced), in the server's language, then the link
 * `GUILD.TICKET_PANEL.{messageId}` = code, then, in thread mode, the hub of
 * every threads' channel other than this one.
 */
async function sendTicketPanel(
	channel: BaseGuildTextChannel,
	panel: TicketPanel,
	lang: LanguageData
): Promise<TicketPanelSendResult> {
	const client = channel.client;
	// Saved before the mode existed: advanced.
	const simple = (panel.mode ?? "advanced") === "simple";
	const options = panel.config?.optionFields ?? [];
	if (!simple && options.length === 0) return { error: "no_option" };

	const embedData = panel.relatedEmbedId
		? ((await metasTable.get(`EMBED.${panel.relatedEmbedId}`)) as {
				embedSource?: APIEmbed;
			} | null)
		: null;
	// Simple panels work without a custom embed.
	if (!embedData?.embedSource && !simple) return { error: "embed_missing" };

	const embed = embedData?.embedSource
		? EmbedBuilder.from(embedData.embedSource)
		: defaultSimpleEmbed(lang);
	const component = simple
		? new ActionRowBuilder<ButtonBuilder>().addComponents(
				openTicketButton(client, lang, "ticket-open-button-v2")
			)
		: new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(
				new StringSelectMenuBuilder()
					.setCustomId("ticket-open-selection-v2")
					.setPlaceholder(panel.placeholder.substring(0, 150))
					.addOptions(
						options.map((opt) => {
							const builder = new StringSelectMenuOptionBuilder()
								.setLabel(opt.name.substring(0, 100))
								.setValue(opt.value);
							if (opt.desc)
								builder.setDescription(
									opt.desc.substring(0, 100)
								);
							if (opt.emoji) builder.setEmoji(opt.emoji);
							return builder;
						})
					)
			);

	const message = await channel.send({
		embeds: [embed],
		components: [component]
	});
	await client.db.set(
		`${channel.guildId}.GUILD.TICKET_PANEL.${message.id}`,
		panel.panelCode
	);

	// Threads' channels other than the panel's: their summary button, now.
	if (panel.ticketType === "thread") {
		const threadChannels = new Set(
			[
				panel.threadChannel,
				...(simple ? [] : options.map((o) => o.threadChannelId))
			].filter((id): id is string => !!id && id !== channel.id)
		);
		for (const id of threadChannels) {
			const parent = channel.guild.channels.cache.get(id);
			if (parent?.type === ChannelType.GuildText)
				void ensureThreadHub(parent, lang);
		}
	}
	return { message };
}

type ModalResultArray = {
	questonPlaceholder: string | undefined;
	questionValue: string;
}[];

async function CreateTicketChannelV2(
	interaction:
		StringSelectMenuInteraction<"cached"> | ButtonInteraction<"cached">
) {
	if (await refuseIfDisabled(interaction, (l) => l.open_disabled_command))
		return;

	const panelCode = (await interaction.client.db.get(
		`${interaction.guildId}.GUILD.TICKET_PANEL.${interaction.message.id}`
	)) as string | null;
	const result =
		typeof panelCode === "string"
			? ((await interaction.client.db.get(
					`${interaction.guildId}.GUILD.TICKET_PANEL.${panelCode}`
				)) as TicketPanel | null)
			: null;
	if (!result || typeof result !== "object")
		return replyPanelGone(interaction);

	if (await replyIfTicketOpen(interaction)) return;
	await CreateChannelV2(interaction, result);
}

interface ResultButton {
	panelName: string;
	reason?: boolean;
	categoryId?: string;
	selection?: {
		id: number;
		name: string;
		emojis: string;
		categoryId?: string;
	}[];
}

async function CreateChannel(
	interaction:
		ButtonInteraction<"cached"> | StringSelectMenuInteraction<"cached">,
	result: ResultButton
) {
	const lang = await interaction.client.func.getLanguageData(
		interaction.guildId
	);
	let category = await interaction.client.db.get(
		`${interaction.message.guildId}.GUILD.TICKET.category`
	);

	if (result.categoryId) category = result.categoryId;

	let reason = "";
	let reasonInteraction: ModalSubmitInteraction<"cached">;

	if (result && result?.reason) {
		const response = await iHorizonModalResolve(
			{
				customId: "ticket_reason_modal",
				title: lang.event_ticket_create_reason_modal_title,
				deferUpdate: false,
				fields: [
					{
						customId: "ticket_reason",
						label: lang.event_ticket_create_reason_modal_fields_1_label,
						style: TextInputStyle.Short,
						required: true,
						maxLength: 350,
						minLength: 1
					}
				]
			},
			interaction
		);

		if (!response) return;
		try {
			reason = response.fields.getTextInputValue("ticket_reason");
			reasonInteraction = response;
		} catch {
			return;
		}
	} else {
		await interaction.deferReply({ flags: [1 << 6] });
	}

	await interaction.guild?.channels
		.create({
			name: `ticket-${interaction.user.username}`,
			type: ChannelType.GuildText,
			parent:
				interaction.guild.channels.cache.get(
					interaction.isStringSelectMenu()
						? (result.selection?.find(
								(item) =>
									item.id === parseInt(interaction.values[0])
							)?.categoryId ?? category)
						: category
				)?.id || null
		})
		.then(async (channel) => {
			if (category) {
				channel.lockPermissions();
			}

			await channel.permissionOverwrites.edit(
				interaction.guild?.roles.everyone as Role,
				{
					ViewChannel: false,
					SendMessages: false,
					ReadMessageHistory: false
				}
			);

			await channel.permissionOverwrites.edit(interaction.user.id, {
				ViewChannel: true,
				SendMessages: true,
				ReadMessageHistory: true,
				AttachFiles: true,
				UseApplicationCommands: true,
				SendVoiceMessages: true,
				EmbedLinks: true
			});

			if (interaction.isButton()) {
				await interaction.editReply({
					content: lang.event_ticket_whenCreated_msg
						.replace("${author}", interaction.user.toString())
						.replace("${channelId}", channel.id)
				});
			} else {
				if (reasonInteraction) {
					await reasonInteraction.reply({
						content: lang.event_ticket_whenCreated_msg
							.replace("${author}", interaction.user.toString())
							.replace("${channelId}", channel.id),
						flags: [1 << 6]
					});
				} else {
					await interaction.editReply({
						content: lang.event_ticket_whenCreated_msg
							.replace("${author}", interaction.user.toString())
							.replace("${channelId}", channel.id)
					});
				}
			}

			const embeds: EmbedBuilder[] = [];

			if (interaction.isStringSelectMenu()) {
				embeds.push(
					new EmbedBuilder()
						.setColor(2829617)
						.setDescription(
							lang.sethereticket_panel_select_embed_desc
								.replace("${panelName}", result.panelName)
								.replace(
									"{msg}",
									lang.event_ticket_embed_description.replace(
										"${userUsername}",
										interaction.user.username
									)
								)
								.replace(
									"{category}",
									result.selection?.find(
										(item) =>
											item.id ===
											parseInt(interaction.values[0])
									)?.name as string
								)
						)
						.setFooter(
							await interaction.client.func.displayBotName.footerBuilder(
								interaction.guildId!
							)
						)
				);

				if (result.reason && result.reason) {
					embeds.push(
						new EmbedBuilder()
							.setColor(2829617)
							.setDescription(
								lang.event_ticket_reason_embed_desc.replace(
									"${reason}",
									reason
								)
							)
							.setFooter(
								await interaction.client.func.displayBotName.footerBuilder(
									interaction.guildId!
								)
							)
					);
				}
			} else {
				embeds.push(
					new EmbedBuilder()
						.setColor("#3b8f41")
						.setDescription(
							lang.event_ticket_embed_description.replace(
								"${userUsername}",
								interaction.user.username
							)
						)
						.setFooter(
							await interaction.client.func.displayBotName.footerBuilder(
								interaction.guildId!
							)
						)
				);
			}

			await interaction.client.db.set(
				`${interaction.guildId}.TICKET_ALL.${interaction.user.id}.${channel.id}`,
				{
					channel: channel.id,
					author: interaction.user.id,
					alive: true
				}
			);

			const delete_ticket_button = new ButtonBuilder()
				.setCustomId("t-embed-delete-ticket")
				.setEmoji(client.iHorizon_Emojis.AntiSpam_Trash)
				.setLabel(lang.ticket_module_button_delete)
				.setStyle(ButtonStyle.Danger);

			const transcript_ticket_button = new ButtonBuilder()
				.setCustomId("t-embed-transcript-ticket")
				.setEmoji(client.iHorizon_Emojis.AntiSpam_Transcript)
				.setLabel(lang.ticket_module_button_transcript)
				.setStyle(ButtonStyle.Primary);

			const selectUsersMenu = new UserSelectMenuBuilder()
				.setCustomId("t-embed-select-user")
				.setPlaceholder(
					`${lang.ticket_module_button_addmember} / ${lang.ticket_module_button_removemember}`
				)
				.setMinValues(0)
				.setMaxValues(10);

			(channel as BaseGuildTextChannel)
				.send({
					embeds: embeds,
					content: interaction.user.toString(),
					components: [
						new ActionRowBuilder<UserSelectMenuBuilder>().addComponents(
							selectUsersMenu
						),
						new ActionRowBuilder<ButtonBuilder>()
							.addComponents(transcript_ticket_button)
							.addComponents(delete_ticket_button)
					],
					files: [
						await interaction.client.func.displayBotName.footerAttachmentBuilder(
							interaction
						)
					]
				})
				.then(async (msg) => {
					await msg.pin("Ticket Panel").catch(() => {});
				})
				.catch((err: unknown) => {
					logger.err(err);
				});

			try {
				if (!interaction.guild) return;
				await sendTicketLog(interaction.guild, {
					kind: "created",
					title: lang.event_ticket_logsChannel_onCreationChannel_embed_title,
					description:
						lang.event_ticket_logsChannel_onCreationChannel_embed_desc
							.replace("${author}", interaction.user.toString())
							.replace("${channelId}", channel.id)
				});
				return;
			} catch {
				return;
			}
		})
		.catch(() => {});
}

async function CreateChannelV2(
	interaction:
		StringSelectMenuInteraction<"cached"> | ButtonInteraction<"cached">,
	result: TicketPanel
) {
	const lang = await interaction.client.func.getLanguageData(
		interaction.guildId
	);

	let values: ModalResultArray = [];
	let reasonInteraction: ModalSubmitInteraction<"cached"> | null = null;

	// Simple panels are a single button: no option, no question.
	const selected = interaction.isStringSelectMenu()
		? interaction.values[0]
		: null;
	const simple = selected === null;

	const chosenCategory = selected
		? result.config.optionFields?.find((item) => item.value === selected)
		: undefined;

	// Neither the option nor the panel: the ticket category of the general settings (/ticket set-category).
	const category =
		chosenCategory?.categoryId ||
		result.category ||
		((await interaction.client.db.get(
			`${interaction.guildId}.GUILD.TICKET.category`
		)) as string | null) ||
		undefined;

	if ((chosenCategory?.form?.length ?? 0) >= 1) {
		const modalFields = chosenCategory?.form!.map((field) => {
			return {
				customId: field.questionId.toString(),
				label: field.questionTitle.substring(0, 45),
				style: TextInputStyle.Short,
				required: true,
				placeHolder: field.questionPlaceholder?.substring(0, 60),
				maxLength: 240,
				minLength: 1
			};
		});

		const modal = await iHorizonModalResolve(
			{
				customId: "ticket_reason_modal",
				title: lang.event_ticket_create_reason_modal_fields_1_label,
				deferUpdate: false,
				fields: modalFields!
			},
			interaction
		);

		if (!modal) return;
		reasonInteraction = modal;

		// get the values from the modal
		values = modal.fields.fields.map((field) => {
			return {
				questonPlaceholder: modalFields!.find(
					(x) => x.customId === field.customId
				)?.label,
				questionValue: modal.fields.getTextInputValue(field.customId)
			};
		});
	} else if (!simple && result.config.form.length >= 1) {
		const modalFields = result.config.form.map((field) => {
			return {
				customId: field.questionId.toString(),
				label: field.questionTitle.substring(0, 45),
				style: TextInputStyle.Short,
				required: true,
				placeHolder: field.questionPlaceholder?.substring(0, 60),
				maxLength: 240,
				minLength: 1
			};
		});

		const modal = await iHorizonModalResolve(
			{
				customId: "ticket_reason_modal",
				title: lang.event_ticket_create_reason_modal_fields_1_label,
				deferUpdate: false,
				fields: modalFields
			},
			interaction
		);

		if (!modal) return;
		reasonInteraction = modal;

		// get the values from the modal
		values = modal.fields.fields.map((field) => {
			return {
				questonPlaceholder: modalFields.find(
					(x) => x.customId === field.customId
				)?.label,
				questionValue: modal.fields.getTextInputValue(field.customId)
			};
		});
	}

	const loadingTarget = reasonInteraction || interaction;
	if (loadingTarget.deferred || loadingTarget.replied) {
		await loadingTarget.editReply({
			content: client.iHorizon_Emojis.Discord_Loading
		});
	} else {
		await loadingTarget.reply({
			content: client.iHorizon_Emojis.Discord_Loading,
			flags: MessageFlags.Ephemeral
		});
	}

	const isThread = result.ticketType === "thread";
	let threadStaffRoles: string[] = [];

	// A channel in the category, or a private thread with the author and the staff in it.
	const openTicket = async (): Promise<TicketChannel | null> => {
		const guild = interaction.guild;
		const name = `ticket-${interaction.user.username}`;
		if (isThread) {
			const parent = await guild.channels
				.fetch(
					threadParentId(
						result,
						chosenCategory,
						interaction.channelId
					)
				)
				.catch(() => null);
			if (parent?.type !== ChannelType.GuildText) {
				await loadingTarget.editReply({
					content: lang.ticket_thread_parent_missing
				});
				return null;
			}
			const missing = missingThreadPermissions(parent);
			if (missing.length > 0) {
				await loadingTarget.editReply({
					content: lang.ticket_thread_bot_missing_perms
						.replace("${channel}", parent.toString())
						.replace(
							"${permissions}",
							missing.map((name) => `\`${name}\``).join(", ")
						)
				});
				return null;
			}
			threadStaffRoles = staffRoleIds(parent, [
				...(chosenCategory?.rolesToPing ?? []),
				...(result.config.rolesToPing ?? [])
			]);
			const staff = await staffMembers(
				guild,
				threadStaffRoles,
				new Set([interaction.user.id])
			);
			const thread = await createTicketThread(
				parent,
				name,
				interaction.user.id,
				staff
			);
			// Threads away from the panel: their channel gets its summary button.
			if (parent.id !== interaction.channelId)
				void ensureThreadHub(parent, lang);
			return thread;
		}

		const channel = await guild.channels.create({
			name,
			type: ChannelType.GuildText,
			parent: guild.channels.cache.get(category || "")?.id || null
		});
		if (category) {
			await channel.lockPermissions();
		}
		await channel.permissionOverwrites.edit(guild.roles.everyone as Role, {
			ViewChannel: false,
			SendMessages: false,
			ReadMessageHistory: false
		});
		await channel.permissionOverwrites.edit(interaction.user.id, {
			ViewChannel: true,
			SendMessages: true,
			ReadMessageHistory: true,
			AttachFiles: true,
			UseApplicationCommands: true,
			SendVoiceMessages: true,
			EmbedLinks: true
		});
		return channel;
	};

	await openTicket()
		.then(async (channel) => {
			if (!channel) return;

			if (reasonInteraction) {
				await reasonInteraction.editReply({
					content: lang.event_ticket_whenCreated_msg
						.replace("${author}", interaction.user.toString())
						.replace("${channelId}", channel.id),
					flags: [1 << 6]
				});
			} else {
				await interaction.editReply({
					content: lang.event_ticket_whenCreated_msg
						.replace("${author}", interaction.user.toString())
						.replace("${channelId}", channel.id),
					flags: [1 << 6]
				});
			}

			const embeds: EmbedBuilder[] = [];
			const files: AttachmentPayload[] = [];

			const welcome = lang.event_ticket_embed_description.replace(
				"${userUsername}",
				interaction.user.username
			);
			const og_embed = new EmbedBuilder()
				.setColor(2829617)
				.setDescription(
					simple
						? welcome
						: lang.sethereticket_panel_select_embed_desc
								// The option chosen, never the menu's placeholder text.
								.replace(
									"${panelName}",
									chosenCategory?.name ?? result.panelCode
								)
								.replace("{msg}", welcome)
								.replace(
									"{category}",
									chosenCategory?.name ?? ""
								)
				)
				.setFooter(
					await interaction.client.func.displayBotName.footerBuilder(
						interaction.guildId!
					)
				);

			if (chosenCategory?.panelId) {
				let embed_from_db: APIEmbed | null = await metasTable.get(
					`EMBED.${chosenCategory?.panelId}.embedSource`
				);
				// do this hack for replacing category in descriptions, fields ,etc
				embed_from_db = fillEmbedText(
					embed_from_db as APIEmbed | null,
					(text) =>
						client.func.method
							.generateCustomMessagePreview(text, {
								user: interaction.user,
								guild: interaction.guild!,
								guildLocal: interaction.guildLocale
							})
							.replaceAll(
								"{category}",
								chosenCategory?.name ?? ""
							)
				);

				if (embed_from_db) {
					embeds.push(EmbedBuilder.from(embed_from_db));
				} else {
					files.push(
						await interaction.client.func.displayBotName.footerAttachmentBuilder(
							interaction
						)
					);
					embeds.push(og_embed);
				}
			} else if (result.ticketChannelPanel) {
				let embed_from_db: APIEmbed | null = await metasTable.get(
					`EMBED.${result.ticketChannelPanel}.embedSource`
				);
				// do this hack for replacing category in descriptions, fields ,etc
				embed_from_db = fillEmbedText(
					embed_from_db as APIEmbed | null,
					(text) =>
						client.func.method
							.generateCustomMessagePreview(text, {
								user: interaction.user,
								guild: interaction.guild!,
								guildLocal: interaction.guildLocale
							})
							.replaceAll(
								"{category}",
								chosenCategory?.name ?? ""
							)
				);

				if (embed_from_db) {
					embeds.push(EmbedBuilder.from(embed_from_db));
				} else {
					files.push(
						await interaction.client.func.displayBotName.footerAttachmentBuilder(
							interaction
						)
					);
					embeds.push(og_embed);
				}
			} else {
				files.push(
					await interaction.client.func.displayBotName.footerAttachmentBuilder(
						interaction
					)
				);
				embeds.push(og_embed);
			}

			if (values.length > 0) {
				let desc = "";
				for (const x in values) {
					desc += `## ${values[x].questonPlaceholder}\n\`${values[x].questionValue}\`\n`;
				}
				embeds.push(
					new EmbedBuilder()
						.setColor(2829617)
						.setDescription(desc)
						.setFooter(
							await interaction.client.func.displayBotName.footerBuilder(
								interaction.guildId!
							)
						)
				);
			}

			await interaction.client.db.set(
				`${interaction.guildId}.TICKET_ALL.${interaction.user.id}.${channel.id}`,
				{
					channel: channel.id,
					author: interaction.user.id,
					alive: true,
					...(isThread
						? { type: "thread", staffRoles: threadStaffRoles }
						: {})
				}
			);

			const components: JSONEncodable<APIMessageTopLevelComponent>[] = [];

			const selectUsersMenu = new UserSelectMenuBuilder()
				.setCustomId("t-embed-select-user")
				.setPlaceholder(
					`${lang.ticket_module_button_addmember} / ${lang.ticket_module_button_removemember}`
				)
				.setMinValues(0)
				.setMaxValues(10);

			if (result.config.userSelectPanel !== false) {
				components.push(
					new ActionRowBuilder<UserSelectMenuBuilder>().addComponents(
						selectUsersMenu
					)
				);
			}

			const row = new ActionRowBuilder<ButtonBuilder>();

			if (result.config.deleteButton !== false) {
				row.addComponents(
					new ButtonBuilder()
						.setCustomId("t-embed-delete-ticket")
						.setEmoji(client.iHorizon_Emojis.AntiSpam_Trash)
						.setLabel(lang.ticket_module_button_delete)
						.setStyle(ButtonStyle.Danger)
				);
			}

			if (result.config.transcriptButton !== false) {
				row.addComponents(
					new ButtonBuilder()
						.setCustomId("t-embed-transcript-ticket")
						.setEmoji(client.iHorizon_Emojis.AntiSpam_Transcript)
						.setLabel(lang.ticket_module_button_transcript)
						.setStyle(ButtonStyle.Primary)
				);
			}

			if (row.components.length > 0) components.push(row);

			let content: string = "";

			if (result.config.pingUser) {
				content = interaction.user.toString();
			}

			if (chosenCategory?.rolesToPing) {
				chosenCategory?.rolesToPing.forEach((role) => {
					content += `<@&${role}> `;
				});
			}
			if (result.config.rolesToPing) {
				result.config.rolesToPing.forEach((role) => {
					content += `<@&${role}> `;
				});
			}

			channel
				.send({
					embeds: embeds,
					content: content === "" ? undefined : content,
					components,
					files: files,
					allowedMentions: {
						users: result.config.pingUser
							? [interaction.user.id]
							: [],
						// Discord rejects duplicate ids and more than 100.
						roles: [
							...new Set([
								...(chosenCategory?.rolesToPing ?? []),
								...(result.config.rolesToPing ?? [])
							])
						].slice(0, 100)
					}
				})
				.then(async (msg) => {
					await msg.pin("Ticket Panel").catch(() => {});
				})
				.catch((err: unknown) => {
					logger.err(err);
				});

			try {
				if (!interaction.guild) return;
				await sendTicketLog(interaction.guild, {
					kind: "created",
					title: lang.event_ticket_logsChannel_onCreationChannel_embed_title,
					description:
						lang.event_ticket_logsChannel_onCreationChannel_embed_desc
							.replace("${author}", interaction.user.toString())
							.replace("${channelId}", channel.id)
				});
				return;
			} catch {
				return;
			}
		})
		.catch((e) => {
			logger.err(e);
			// The member is not left on the loading message.
			loadingTarget
				.editReply({ content: lang.ticket_open_failed })
				.catch(() => {});
		});
}

type TicketFiles = NonNullable<BaseMessageOptions["files"]>;

/** Everything in `TICKET_ALL` for a guild, flattened (`key` = the author key). */
async function listTicketEntries(
	client: Client,
	guildId: string
): Promise<{ key: string; data: DatabaseStructure.TicketChannelData }[]> {
	const all = (await client.db.get(
		`${guildId}.TICKET_ALL`
	)) as DatabaseStructure.TicketData | null;
	const out: { key: string; data: DatabaseStructure.TicketChannelData }[] =
		[];
	if (!all || typeof all !== "object") return out;
	for (const key of Object.keys(all)) {
		const byUser = all[key];
		if (!byUser || typeof byUser !== "object") continue;
		for (const channelId of Object.keys(byUser)) {
			const data = byUser[channelId];
			if (data && typeof data === "object") {
				// The channel id is the key; `channel` mirrors it.
				out.push({ key, data: { ...data, channel: channelId } });
			}
		}
	}
	return out;
}

/** The ticket stored for a channel, with the author key it is filed under. */
async function findTicketByChannel(
	client: Client,
	guildId: string,
	channelId: string | null | undefined
): Promise<{ key: string; data: DatabaseStructure.TicketChannelData } | null> {
	if (!channelId) return null;
	const entries = await listTicketEntries(client, guildId);
	return entries.find((e) => e.data.channel === channelId) ?? null;
}

type TicketLogKind =
	| "created"
	| "closed"
	| "reopened"
	| "deleted"
	| "added"
	| "removed"
	| "members";

// Colour and bot emoji of each log entry.
const TICKET_LOG_STYLE: Record<
	TicketLogKind,
	{ color: number; emoji: string }
> = {
	created: { color: 0x23a55a, emoji: "Ticket_Main" },
	closed: { color: 0xf0b232, emoji: "Lock" },
	reopened: { color: 0x5865f2, emoji: "Unlock" },
	deleted: { color: 0xf23f43, emoji: "Ticket_Trash" },
	added: { color: 0x5865f2, emoji: "Ticket_User" },
	removed: { color: 0x80848e, emoji: "Ticket_User" },
	members: { color: 0x5865f2, emoji: "Ticket_User" }
};

/**
 * Sends an entry to the ticket log channel (`GUILD.TICKET.logs`), if set, as a Components V2 card: the event, its
 * text, the HTML transcript when there is no web one, the web transcript button, the bot name and the time. Never
 * throws. Mentions do not ping (a V2 text, unlike an embed, would).
 */
async function sendTicketLog(
	guild: Guild,
	entry: {
		kind: TicketLogKind;
		title: string;
		description: string;
		files?: (AttachmentBuilder | AttachmentPayload)[];
		link?: { url: string; label: string } | null;
	}
): Promise<void> {
	try {
		const logs = await getLogChannel(guild, "ticket");
		if (!logs?.isSendable()) return;

		const style = TICKET_LOG_STYLE[entry.kind];
		const emoji =
			(guild.client.iHorizon_Emojis as Record<string, string>)[
				style.emoji
			] ?? "";
		const footer = await guild.client.func.displayBotName.footerBuilder(
			guild.id
		);
		const files = entry.files ?? [];

		const container = new ContainerBuilder()
			.setAccentColor(style.color)
			.addTextDisplayComponents(
				new TextDisplayBuilder().setContent(
					`### ${emoji} ${entry.title}\n${entry.description}`
				)
			);
		if (files.length) {
			container.addSeparatorComponents(new SeparatorBuilder());
			for (const file of files) {
				container.addFileComponents(
					new FileBuilder().setURL(`attachment://${file.name}`)
				);
			}
		}
		if (entry.link) {
			container.addActionRowComponents(transcriptLinkRow(entry.link));
		}
		container.addTextDisplayComponents(
			new TextDisplayBuilder().setContent(
				`-# ${footer.text} · <t:${Math.floor(Date.now() / 1000)}:f>`
			)
		);

		await logs.send({
			components: [container],
			files,
			flags: MessageFlags.IsComponentsV2,
			allowedMentions: { parse: [] }
		});
	} catch {
		// The log is best effort: the ticket action itself already happened.
	}
}

/** Link button to the transcript on the web (transcript.ihorizon.org/<channelId>). */
function transcriptLinkRow(link: { url: string; label: string }) {
	return webTranscriptRow(link.url, link.label);
}

function interactionUser(interaction: Interaction<"cached"> | Message): User {
	return authorOf(interaction);
}

/** `closed` on the ticket's entry: set by a close, removed by a reopen. Never throws. */
async function setTicketClosed(
	channel: TicketChannel,
	closed: boolean
): Promise<void> {
	const found = await findTicketByChannel(
		channel.client,
		channel.guildId,
		channel.id
	).catch(() => null);
	if (!found) return;
	const key = `${channel.guildId}.TICKET_ALL.${found.key}.${channel.id}.closed`;
	await (
		closed
			? channel.client.db.set(key, true)
			: channel.client.db.delete(key)
	).catch((err: unknown) => logger.warn(err));
}

/**
 * Whether a ticket is closed: its `closed` flag, else (entries written before
 * the flag) the author locked out of the channel, or a locked thread.
 */
function isTicketClosed(
	data: Pick<DatabaseStructure.TicketChannelData, "author" | "closed">,
	channel: TicketChannel
): boolean {
	if (data.closed === true) return true;
	if (channel.isThread()) return channel.locked === true;
	const overwrite = channel.permissionOverwrites.cache.get(data.author);
	return (
		!!overwrite &&
		overwrite.type === OverwriteType.Member &&
		overwrite.deny.has(PermissionFlagsBits.ViewChannel)
	);
}

/**
 * The member's open ticket, if any: every one of their entries is checked
 * (a closed ticket does not count). An entry whose channel no longer exists
 * is removed, that entry only.
 */
async function findOpenTicket(
	guild: Guild,
	userId: string
): Promise<TicketChannel | null> {
	const tickets = (await guild.client.db.get(
		`${guild.id}.TICKET_ALL.${userId}`
	)) as DatabaseStructure.TicketUserData | null;
	if (!tickets || typeof tickets !== "object") return null;

	for (const [channelId, data] of Object.entries(tickets)) {
		if (!data || typeof data !== "object") continue;
		let gone = false;
		const found =
			guild.channels.cache.get(channelId) ??
			(await guild.channels.fetch(channelId).catch((err: unknown) => {
				// Unknown Channel: deleted. Any other error says nothing.
				if ((err as { code?: unknown })?.code === 10003) gone = true;
				return null;
			}));
		if (!found) {
			if (gone)
				await guild.client.db
					.delete(`${guild.id}.TICKET_ALL.${userId}.${channelId}`)
					.catch((err: unknown) => logger.warn(err));
			continue;
		}
		if (
			found.type !== ChannelType.GuildText &&
			found.type !== ChannelType.PrivateThread
		)
			continue;
		const channel = found as TicketChannel;
		if (
			!isTicketClosed({ ...data, author: data.author ?? userId }, channel)
		)
			return channel;
	}
	return null;
}

/**
 * Opening a ticket: the member's open ticket stops it, with a link to it.
 * True when the member was told so.
 */
async function replyIfTicketOpen(
	interaction:
		ButtonInteraction<"cached"> | StringSelectMenuInteraction<"cached">
): Promise<boolean> {
	const open = await findOpenTicket(interaction.guild, interaction.user.id);
	if (!open) return false;
	await interaction.reply({
		flags: MessageFlags.Ephemeral,
		content: (
			await getLanguageData(interaction.guildId)
		).event_ticket_already_opened.replace("${channelId}", open.id)
	});
	return true;
}

/**
 * /ticket close and the dashboard: full transcript, the author loses access,
 * `notify` gets the transcript, then the log entry. False if the channel
 * permissions could not be changed.
 */
async function closeTicketChannel(
	channel: TicketChannel,
	authorId: string,
	actor: User,
	lang: LanguageData,
	notify: (payload: {
		content: string;
		files: TicketFiles;
		embeds: EmbedBuilder[];
		components?: ActionRowBuilder<ButtonBuilder>[];
	}) => Promise<unknown>
): Promise<boolean> {
	// Saved while the channel is still whole (the web transcript, kept in the database).
	const webUrl = await saveTicketTranscript(
		channel,
		authorId,
		actor,
		"close"
	);
	const transcriptLink = webUrl
		? { url: webUrl, label: lang.ticket_module_button_transcript }
		: null;
	// With a web transcript (production), the link replaces the HTML file:
	// no file is sent to Discord. Without one, the HTML file as before.
	const attachment = webUrl
		? null
		: await channel.client.transcripts.attachment(channel.id, {
				filename: `${channel.guildId}-transcript.html`,
				footer: lang.ticket_transcript_footer
			});
	const files: (AttachmentBuilder | AttachmentPayload)[] = attachment
		? [attachment]
		: [];

	const embed = new EmbedBuilder()
		.setDescription(lang.close_title_sourcebin)
		.setColor("#0014a8");

	try {
		if (channel.isThread()) {
			// Locked before anything is announced: a thread that can't be locked is not closed.
			await lockThread(channel);
			await removeThreadMember(channel, authorId);
		} else {
			await channel.permissionOverwrites.create(
				authorId,
				{
					ViewChannel: false,
					SendMessages: false,
					ReadMessageHistory: false
				},
				{ type: OverwriteType.Member }
			);
		}
	} catch {
		return false;
	}
	// Closed is stored: a closed ticket no longer stops its author from opening another one.
	await setTicketClosed(channel, true);

	await notify({
		content: lang.close_command_work_notify_channel,
		files,
		embeds: [embed],
		...(transcriptLink
			? { components: [transcriptLinkRow(transcriptLink)] }
			: {})
	}).catch(() => null);

	await sendTicketLog(channel.guild, {
		kind: "closed",
		title: lang.event_ticket_logsChannel_onClose_embed_title,
		description: lang.event_ticket_logsChannel_onClose_embed_desc
			.replace("${author}", actor.toString())
			.replace("${channelId}", channel.id),
		files,
		link: transcriptLink
	});
	// Last: archived (a message sent to it afterwards would wake it up).
	if (channel.isThread()) {
		await archiveThread(channel).catch((err: unknown) => logger.warn(err));
	}
	return true;
}

async function CloseTicket(
	interaction: ChatInputCommandInteraction<"cached"> | Message
) {
	const lang = await interaction.client.func.getLanguageData(
		interaction.guildId
	);
	const ticket = await findTicketByChannel(
		interaction.client,
		interaction.guildId!,
		interaction.channel?.id
	);
	if (!ticket) return;
	if (
		!(await denyUnlessTicketStaff(interaction, ticket.data.author, lang, {
			command: "ticket close"
		}))
	)
		return;

	const ok = await closeTicketChannel(
		interaction.channel as TicketChannel,
		ticket.data.author,
		interactionUser(interaction),
		lang,
		(payload) =>
			interaction.client.func.method.interactionSend(interaction, payload)
	);
	if (!ok) {
		await interaction.client.func.method.channelSend(
			interaction,
			lang.close_command_error
		);
	}
}

/**
 * Staff of a ticket, the one rule of every ticket operation (commands,
 * buttons, dashboard): administrators, whoever has Manage Channels on the
 * ticket channel itself (channel level: a role allowed in one category is not
 * staff of the others), and whoever has Manage Threads on a thread ticket.
 * Takes the channel, not its id: an archived thread is not in the cache.
 */
function isTicketStaff(
	member: GuildMember,
	channel: TicketChannel | null | undefined
): boolean {
	if (member.permissions.has(PermissionFlagsBits.Administrator)) return true;
	if (!channel) return false;
	const perms = channel.permissionsFor(member);
	if (!perms) return false;
	if (perms.has(PermissionFlagsBits.ManageChannels)) return true;
	return channel.isThread() && perms.has(PermissionFlagsBits.ManageThreads);
}

/** The ticket's author or its staff (`isTicketStaff`). */
function canManageTicket(
	member: GuildMember,
	channel: TicketChannel | null | undefined,
	authorId: string | undefined
): boolean {
	return member.id === authorId || isTicketStaff(member, channel);
}

export interface TicketRightOptions {
	/**
	 * The /ticket subcommand the operation belongs to ("ticket close"): a
	 * /perm rule configured for it that the member passes grants the staff
	 * right. No rule grants nothing.
	 */
	command?: string;
	/** remind, unlink: staff only, being the author is not enough. */
	staffOnly?: boolean;
}

/**
 * Whether `member` may run a ticket operation: its author (unless
 * `staffOnly`), its staff, or a member a /perm rule of `command` lets through.
 */
async function hasTicketRight(
	member: GuildMember,
	channel: TicketChannel | null | undefined,
	authorId: string | undefined,
	opts: TicketRightOptions = {}
): Promise<boolean> {
	if (!opts.staffOnly && member.id === authorId) return true;
	if (isTicketStaff(member, channel)) return true;
	if (!opts.command) return false;
	const rule = await checkMemberCommandPermission(member, opts.command).catch(
		() => null
	);
	return rule?.allowed === true;
}

/**
 * The guard of every ticket operation, whatever the source (button, slash
 * command or prefix command): see `hasTicketRight`. Replies with the
 * permission-denied message (the permission the staff would need) and returns
 * false otherwise.
 */
async function denyUnlessTicketStaff(
	interaction:
		| ButtonInteraction<"cached">
		| ChatInputCommandInteraction<"cached">
		| Interaction<"cached">
		| Message,
	authorId: string | undefined,
	lang: LanguageData,
	opts: TicketRightOptions = {}
): Promise<boolean> {
	const channel = interaction.channel as TicketChannel | null;
	const member = interaction.member;
	const allowed =
		!!member && (await hasTicketRight(member, channel, authorId, opts));

	if (allowed) return true;

	const content = lang.var_doesnt_have_permissions.replace(
		"{permission}",
		channel?.isThread() ? "ManageThreads" : "ManageChannels"
	);

	if (isMessage(interaction)) {
		await interaction.client.func.method.interactionSend(interaction, {
			content
		});
	} else if (interaction.isRepliable()) {
		if (interaction.deferred || interaction.replied) {
			// Slash commands are deferred before running.
			await interaction.editReply({ content }).catch(() => {});
		} else {
			await interaction
				.reply({
					content,
					flags: MessageFlags.Ephemeral
				})
				.catch(() => {});
		}
	}
	return false;
}

/** The Transcript button, /ticket transcript and its prefix form: the transcript in the DMs of who asked. */
async function TicketTranscript(
	interaction:
		| ButtonInteraction<"cached">
		| ChatInputCommandInteraction<"cached">
		| Message
) {
	const data = await interaction.client.func.getLanguageData(
		interaction.guildId
	);
	const interactionChannel = interaction.channel;

	if (
		interactionChannel?.type !== ChannelType.GuildText &&
		interactionChannel?.type !== ChannelType.PrivateThread
	)
		return;

	const fetch = await interaction.client.db.get(
		`${interaction.guildId}.TICKET_ALL`
	);

	for (const user in fetch) {
		for (const channel in fetch[user]) {
			if (channel === interaction.channel?.id) {
				if (
					!(await denyUnlessTicketStaff(
						interaction,
						fetch[user][channel]?.author,
						data,
						{ command: "ticket transcript" }
					))
				)
					return;

				// The web transcript (transcript.ihorizon.org); its link replaces the
				// HTML file when there is one (production).
				const webUrl = await saveTicketTranscript(
					interactionChannel,
					fetch[user][channel]?.author ?? user,
					interactionUser(interaction),
					"transcript"
				);
				const attachment = webUrl
					? null
					: await interaction.client.transcripts.attachment(
							interactionChannel.id,
							{
								filename: `${interaction.guildId}-transcript.html`,
								footer: data.ticket_transcript_footer,
								saveImages: true,
								favicon:
									interaction.client.user.displayAvatarURL({
										size: 512,
										extension: "png"
									})
							}
						);

				if (isMessage(interaction)) {
					await interaction.client.func.method.interactionSend(
						interaction,
						{ content: data.guildconfig_config_save_check_dm }
					);
				} else if (interaction.deferred) {
					await interaction.editReply({
						content: data.guildconfig_config_save_check_dm
					});
				} else {
					await interaction.reply({
						content: data.guildconfig_config_save_check_dm,
						flags: [1 << 6]
					});
				}

				await interactionUser(interaction)
					.send(
						transcriptDmPayload({
							channel: interactionChannel,
							title: data.close_title_sourcebin,
							text: data.transript_command_work,
							file: attachment,
							webUrl,
							buttonLabel: data.ticket_module_button_transcript
						})
					)
					.catch(() =>
						isMessage(interaction)
							? interaction.client.func.method.interactionSend(
									interaction,
									{
										content:
											data.ticket_transcript_failed_to_send
									}
								)
							: interaction.followUp({
									content:
										data.ticket_transcript_failed_to_send,
									flags: [1 << 6]
								})
					);

				return;
			}
		}
	}
}

/** /ticket remove-member and the dashboard: the user loses access, then the log entry. Throws if Discord refuses. */
async function removeTicketMember(
	channel: TicketChannel,
	user: User,
	actor: User,
	lang: LanguageData
): Promise<void> {
	if (channel.isThread()) {
		await removeThreadMember(channel, user.id);
	} else {
		await channel.permissionOverwrites.create(user, {
			ViewChannel: false,
			SendMessages: false,
			ReadMessageHistory: false
		});
	}
	await sendTicketLog(channel.guild, {
		kind: "removed",
		title: lang.event_ticket_logsChannel_onRemoveMember_embed_title,
		description: lang.event_ticket_logsChannel_onRemoveMember_embed_desc
			.replace("${member}", user.toString())
			.replace("${author}", actor.toString())
			.replace("${channelId}", channel.id)
	});
}

async function TicketRemoveMember(
	interaction: ChatInputCommandInteraction<"cached"> | Message,
	member: User
) {
	const data = await interaction.client.func.getLanguageData(
		interaction.guildId
	);
	const ticket = await findTicketByChannel(
		interaction.client,
		interaction.guildId!,
		interaction.channel?.id
	);
	if (!ticket) return;
	if (
		!(await denyUnlessTicketStaff(interaction, ticket.data.author, data, {
			command: "ticket remove-member"
		}))
	)
		return;

	try {
		await removeTicketMember(
			interaction.channel as TicketChannel,
			member,
			interactionUser(interaction),
			data
		);
	} catch {
		await client.func.method.interactionSend(interaction, {
			content: data.remove_command_error
		});
		return;
	}
	await client.func.method.interactionSend(interaction, {
		content: data.remove_command_work.replaceAll(
			"${memberTag}",
			String(member?.username)
		)
	});
}

/** /ticket add-member and the dashboard: the user gets access, then the log entry. Throws if Discord refuses. */
async function addTicketMember(
	channel: TicketChannel,
	user: User,
	actor: User,
	lang: LanguageData
): Promise<void> {
	if (channel.isThread()) {
		await addThreadMember(channel, user.id);
	} else {
		await channel.permissionOverwrites.create(user, {
			ViewChannel: true,
			SendMessages: true,
			ReadMessageHistory: true
		});
	}
	await sendTicketLog(channel.guild, {
		kind: "added",
		title: lang.event_ticket_logsChannel_onAddMember_embed_title,
		description: lang.event_ticket_logsChannel_onAddMember_embed_desc
			.replace("${member}", user.toString())
			.replace("${author}", actor.toString())
			.replace("${channelId}", channel.id)
	});
}

async function TicketAddMember(
	interaction: ChatInputCommandInteraction<"cached"> | Message,
	member: User
) {
	const data = await interaction.client.func.getLanguageData(
		interaction.guildId
	);

	if (!member) {
		await client.func.method.interactionSend(interaction, {
			content: data.add_command_error
		});
		return;
	}
	const ticket = await findTicketByChannel(
		interaction.client,
		interaction.guildId!,
		interaction.channel?.id
	);
	if (!ticket) return;
	if (
		!(await denyUnlessTicketStaff(interaction, ticket.data.author, data, {
			command: "ticket add-member"
		}))
	)
		return;

	try {
		await addTicketMember(
			interaction.channel as TicketChannel,
			member,
			interactionUser(interaction),
			data
		);
	} catch {
		await client.func.method.interactionSend(interaction, {
			content: data.add_command_error
		});
		return;
	}
	await client.func.method.interactionSend(interaction, {
		content: data.add_command_work.replaceAll(
			"${memberTag}",
			member.username
		)
	});
}

/** /ticket open and the dashboard: the author gets access back, then the log entry. Throws if Discord refuses. */
async function reopenTicketChannel(
	channel: TicketChannel,
	authorId: string,
	actor: User,
	lang: LanguageData
): Promise<void> {
	if (channel.isThread()) {
		await reopenThread(channel);
		// An author who left the server can't come back: the ticket is reopened all the same.
		await channel.members
			.add(authorId)
			.catch((err: unknown) => logger.warn(err));
	} else {
		await channel.permissionOverwrites.edit(
			authorId,
			{
				ViewChannel: true,
				SendMessages: true,
				AttachFiles: true,
				ReadMessageHistory: true
			},
			{ type: OverwriteType.Member }
		);
	}
	await setTicketClosed(channel, false);
	await sendTicketLog(channel.guild, {
		kind: "reopened",
		title: lang.event_ticket_logsChannel_onReopen_embed_title,
		description: lang.event_ticket_logsChannel_onReopen_embed_desc
			.replace("${author}", actor.toString())
			.replace("${channelId}", channel.id)
	});
}

async function TicketReOpen(
	interaction: ChatInputCommandInteraction<"cached"> | Message,
	lang: LanguageData
) {
	const ticket = await findTicketByChannel(
		interaction.client,
		interaction.guildId!,
		interaction.channel?.id
	);
	if (!ticket) return;
	if (
		!(await denyUnlessTicketStaff(interaction, ticket.data.author, lang, {
			command: "ticket open"
		}))
	)
		return;

	try {
		await reopenTicketChannel(
			interaction.channel as TicketChannel,
			ticket.data.author,
			interactionUser(interaction),
			lang
		);
	} catch {
		await client.func.method.interactionSend(interaction, {
			content: lang.open_command_error
		});
		return;
	}
	await client.func.method.interactionSend(interaction, {
		content: lang.open_command_work.replaceAll(
			"${channel}",
			String(interaction.channel?.toString())
		)
	});
}

/**
 * Ticket deletion (slash, prefix, button, dashboard), once the caller checked
 * `canManageTicket`: entry removed, transcript to the logs (and to the author
 * by DM when someone else deletes it), channel deleted. False if the channel
 * could not be deleted.
 */
async function deleteTicketChannel(
	channel: TicketChannel,
	ticketKey: string,
	ticketOwnerId: string | undefined,
	actor: User,
	lang: LanguageData
): Promise<boolean> {
	const guild = channel.guild;
	const ticketOwner = ticketOwnerId
		? await guild.client.users.fetch(ticketOwnerId).catch(() => null)
		: null;
	const ticketOwnerMention = ticketOwner?.toString() || `<@${ticketOwnerId}>`;
	const deletedByUserId = actor.id;
	const shouldSendOwnerDm =
		!!ticketOwner && ticketOwnerId !== deletedByUserId;

	// Before anything is removed: the web transcript outlives the channel.
	const webUrl = await saveTicketTranscript(
		channel,
		ticketOwnerId ?? ticketKey,
		actor,
		"delete"
	);
	const transcriptLink = webUrl
		? { url: webUrl, label: lang.ticket_module_button_transcript }
		: null;

	await guild.client.db.delete(
		`${guild.id}.TICKET_ALL.${ticketKey}.${channel.id}`
	);

	try {
		const TicketLogsChannel = await getLogChannel(guild, "ticket");
		const logs = !!TicketLogsChannel?.isSendable();

		// The link replaces the HTML file when there is a web transcript. The
		// file is made for the log and the owner's DM, whichever is sent.
		const attachment =
			webUrl || (!logs && !shouldSendOwnerDm)
				? null
				: await channel.client.transcripts
						.attachment(channel.id, {
							filename: `${guild.id}-transcript.html`,
							footer: lang.ticket_transcript_footer
						})
						.catch(() => null);

		// The owner gets the transcript, log channel or not.
		if (shouldSendOwnerDm) {
			await ticketOwner
				.send(
					transcriptDmPayload({
						channel,
						title: lang.close_title_sourcebin,
						text: lang.ticket_deleted
							.replace(
								"${ticketOwnerMention}",
								ticketOwnerMention
							)
							.replace("${deletedByUserId}", deletedByUserId),
						file: attachment,
						webUrl,
						buttonLabel: lang.ticket_module_button_transcript
					})
				)
				.catch(() => null);
		}

		const deleted = await channel.delete().then(
			() => true,
			() => false
		);

		if (logs) {
			await sendTicketLog(guild, {
				kind: "deleted",
				title: lang.event_ticket_logsChannel_onDelete_embed_title,
				description: lang.event_ticket_logsChannel_onDelete_embed_desc
					.replace("${author}", actor.toString())
					.replace("${channelName}", channel.name),
				files: attachment ? [attachment] : [],
				link: transcriptLink
			});
		}
		return deleted;
	} catch {
		return false;
	}
}

async function TicketDelete(interaction: Interaction<"cached"> | Message) {
	const lang = await interaction.client.func.getLanguageData(
		interaction.guildId
	);
	const ticket = await findTicketByChannel(
		interaction.client,
		interaction.guildId!,
		interaction.channel?.id
	);
	if (!ticket) return;
	if (
		!(await denyUnlessTicketStaff(interaction, ticket.data.author, lang, {
			command: "ticket delete"
		}))
	)
		return;

	await deleteTicketChannel(
		interaction.channel as TicketChannel,
		ticket.key,
		ticket.data.author,
		interactionUser(interaction),
		lang
	);
}

/**
 * The members let into a ticket by hand (the member menu's selection): member
 * overwrites that allow viewing a channel, members of a thread. Never the
 * author, the bot or a thread's staff (in it by their roles).
 */
async function handPickedMembers(
	channel: TicketChannel,
	authorId: string,
	botId: string,
	staffRoles: readonly string[]
): Promise<string[]> {
	if (channel.isThread()) {
		const threadMembers = await channel.members.fetch().catch(() => null);
		return [...(threadMembers?.keys() ?? [])].filter(
			(id) =>
				id !== botId &&
				id !== authorId &&
				!isThreadStaff(channel, id, staffRoles)
		);
	}
	return channel.permissionOverwrites.cache
		.filter(
			(o) =>
				o.type === OverwriteType.Member &&
				o.id !== authorId &&
				o.id !== botId &&
				o.allow.has(PermissionFlagsBits.ViewChannel)
		)
		.map((o) => o.id);
}

/** Discord's ceiling for a user select menu (selected and default users). */
const MEMBER_MENU_MAX = 25;

/**
 * The ticket message's rows with the member menu (`t-embed-select-user`)
 * showing `memberIds` as its default users: opened again, it starts from who
 * is really in the ticket, so applying it never removes someone silently.
 */
function memberMenuWithDefaults(
	rows: readonly { toJSON(): unknown }[],
	memberIds: readonly string[]
): APIActionRowComponent<APIComponentInMessageActionRow>[] {
	const defaults = memberIds.slice(0, MEMBER_MENU_MAX);
	return rows.map((row) => {
		const json =
			row.toJSON() as APIActionRowComponent<APIComponentInMessageActionRow>;
		return {
			...json,
			components: json.components.map((component) =>
				component.type === ComponentType.UserSelect &&
				component.custom_id === "t-embed-select-user"
					? {
							...component,
							max_values: Math.min(
								MEMBER_MENU_MAX,
								Math.max(
									component.max_values ?? 1,
									defaults.length
								)
							),
							default_values: defaults.map((id) => ({
								id,
								type: SelectMenuDefaultValueType.User
							}))
						}
					: component
			)
		};
	});
}

async function TicketAddMember_2(
	interaction: UserSelectMenuInteraction<"cached">
) {
	if (await refuseIfDisabled(interaction)) return;
	const data = await interaction.client.func.getLanguageData(
		interaction.guildId
	);
	const owner_ticket = (await interaction.client.db.get(
		`${interaction.guildId}.TICKET_ALL.${interaction.user.id}.${interaction.channel?.id}`
	)) as DatabaseStructure.TicketChannelData | null;

	// The menu is the author's: anyone else is told so, privately.
	if (!owner_ticket) {
		await interaction
			.reply({
				content: data.ticket_select_user_not_author,
				flags: MessageFlags.Ephemeral
			})
			.catch(() => {});
		return;
	}
	await interaction.deferUpdate();

	const channel = interaction.channel as TicketChannel;
	const membersArray = [...interaction.members.keys()];
	const authorId = owner_ticket.author ?? interaction.user.id;
	const botId = interaction.client.user.id;

	// Staff of a thread ticket are kept whatever the menu says.
	const staffRoles = channel.isThread()
		? (owner_ticket.staffRoles ?? [])
		: [];
	const listmembersArray = await handPickedMembers(
		channel,
		authorId,
		botId,
		staffRoles
	);

	// Staff are already in a thread ticket: picking one adds nothing.
	const toAdd = membersArray.filter(
		(id) =>
			!listmembersArray.includes(id) &&
			authorId !== id &&
			id !== botId &&
			!(channel.isThread() && isThreadStaff(channel, id, staffRoles))
	);
	const toRemove = listmembersArray.filter(
		(id) => !membersArray.includes(id)
	);

	// Only what really changed is announced and logged.
	const removedMembers: string[] = [];
	const addedMembers: string[] = [];
	for (const id of toRemove) {
		const ok = await (
			channel.isThread()
				? removeThreadMember(channel, id)
				: channel.permissionOverwrites.delete(id)
		).then(
			() => true,
			(err: unknown) => (logger.warn(err), false)
		);
		if (ok) removedMembers.push(id);
	}
	for (const id of toAdd) {
		const ok = await (
			channel.isThread()
				? addThreadMember(channel, id)
				: channel.permissionOverwrites.edit(id, {
						ViewChannel: true,
						SendMessages: true,
						ReadMessageHistory: true,
						AttachFiles: true
					})
		).then(
			() => true,
			(err: unknown) => (logger.warn(err), false)
		);
		if (ok) addedMembers.push(id);
	}

	// The menu now shows who is in the ticket by hand.
	const current = [
		...listmembersArray.filter((id) => !removedMembers.includes(id)),
		...addedMembers
	];
	await interaction
		.editReply({
			components: memberMenuWithDefaults(
				interaction.message.components,
				current
			)
		})
		.catch((err: unknown) => logger.warn(err));

	if (addedMembers.length > 0) {
		interaction.client.func.method.channelSend(interaction, {
			content: data.event_ticket_add_member
				.replace("${author}", interaction.user.toString())
				.replace(
					"${addedMembers}",
					addedMembers.map((memberId) => `<@${memberId}>`).join(" ")
				)
				.replace("${channel}", interaction.channel!.toString())
		});
	}

	if (removedMembers.length > 0) {
		interaction.client.func.method.channelSend(interaction, {
			content: data.event_ticket_del_member
				.replace("${author}", interaction.user.toString())
				.replace(
					"${removedMembers}",
					removedMembers.map((memberId) => `<@${memberId}>`).join(" ")
				)
				.replace("${channel}", interaction.channel!.toString())
		});
	}

	if (addedMembers.length === 0 && removedMembers.length === 0) return;
	await sendTicketLog(interaction.guild, {
		kind: "members",
		title: data.event_ticket_logsChannel_onAddMember2_embed_title,
		description: data.event_ticket_logsChannel_onAddMember2_embed_desc
			.replace("${author}", interaction.user.toString())
			.replace(
				"${removedMembers}",
				removedMembers.map((memberId) => `<@${memberId}>`).join(" ") ||
					data.var_none
			)
			.replace(
				"${addedMembers}",
				addedMembers.map((memberId) => `<@${memberId}>`).join(" ") ||
					data.var_none
			)
			.replace("${channel}", String(interaction.channel?.toString()))
	});
}

async function TicketSearch(
	interaction: ChatInputCommandInteraction<"cached"> | Message,
	channelId: string
): Promise<DatabaseStructure.TicketChannelData | null> {
	return (
		(
			await findTicketByChannel(
				interaction.client,
				interaction.guildId!,
				channelId
			)
		)?.data ?? null
	);
}

/**
 * /ticket remind and the dashboard: DMs the ticket author a link to the
 * ticket with the time since their last message. Null if the channel
 * messages could not be read.
 */
async function remindTicketOwner(
	channel: TicketChannel,
	authorId: string,
	lang: LanguageData
): Promise<{ owner: GuildMember | null; sent: boolean } | null> {
	const guild = channel.guild;
	const ticketOwner =
		guild.members.cache.get(authorId) ||
		(await guild.members.fetch(authorId).catch(() => null));

	// The last 100 messages.
	const messages = await channel.messages
		.fetch({ limit: 100 })
		.catch(() => null);
	if (!messages) return null;

	// The ticket owner's latest message.
	const lastOwnerMessage = messages
		.filter((x) => x.author.id === ticketOwner?.id)
		.sort((a, b) => b.createdTimestamp - a.createdTimestamp)
		.first();

	const timestamp = lastOwnerMessage?.createdTimestamp;
	const ticketUrl = `${client.version.discord.baseUrl}/channels/${guild.id}/${channel.id}`;
	// Never written in the ticket: the ticket itself, never a link to `undefined`.
	const lastReply = lastOwnerMessage
		? `[${guild.client.timeCalculator.to_beautiful_string(
				Date.now() - timestamp!,
				lang
			)}](${ticketUrl}/${lastOwnerMessage.id})`
		: `[${lang.ticket_remind_no_reply_yet}](${ticketUrl})`;

	const sent = !!(await ticketOwner
		?.send({
			content: ticketUrl,
			embeds: [
				new EmbedBuilder()
					.setTitle(lang.ticket_remind_embed_title)
					.setDescription(lang.ticket_remind_embed_desc)
					.setFields({
						name: lang.ticket_remind_embed_fields_1_name,
						value: lastReply
					})
					.setColor("Red")
					.setFooter(
						await guild.client.func.displayBotName.footerBuilder(
							guild.id
						)
					)
			],
			files: [
				await guild.client.func.displayBotName.footerAttachmentBuilder(
					guild
				)
			]
		})
		.then(() => true)
		.catch(() => false));

	return { owner: ticketOwner ?? null, sent };
}

async function TicketRemind(
	interaction: ChatInputCommandInteraction<"cached"> | Message
) {
	const lang = await interaction.client.func.getLanguageData(
		interaction.guildId
	);
	const owner_ticket = await TicketSearch(interaction, interaction.channelId);

	if (!owner_ticket) {
		await client.func.method.interactionSend(interaction, {
			content: lang.open_not_in_ticket
		});
		return;
	}
	if (
		!(await denyUnlessTicketStaff(interaction, owner_ticket.author, lang, {
			command: "ticket remind",
			staffOnly: true
		}))
	)
		return;

	const result = await remindTicketOwner(
		interaction.channel as TicketChannel,
		owner_ticket.author,
		lang
	);
	if (!result) return; // Exit if we couldn't fetch messages

	if (!result.sent) {
		client.func.method.interactionSend(interaction, {
			content: lang.utils_dm_cant
				.replace("${emoji_No}", client.iHorizon_Emojis.AntiSpam_Cross)
				.replace("${targetMember}", String(result.owner?.toString()))
		});
	} else {
		client.func.method.interactionSend(interaction, {
			content: lang.ticket_remind_command_ok
		});
	}
}

/** /ticket rename and the dashboard. False if Discord refuses. */
async function renameTicketChannel(
	channel: TicketChannel,
	name: string
): Promise<boolean> {
	return channel.setName(name).then(
		() => true,
		() => false
	);
}

export {
	CloseTicket,
	CreateTicketChannel,
	CreateTicketChannelV2,
	TicketTranscript,
	TicketDelete,
	TicketRemoveMember,
	TicketAddMember,
	TicketReOpen,
	TicketAddMember_2,
	TicketRemind,
	TicketSearch,
	listTicketEntries,
	findTicketByChannel,
	canManageTicket,
	isTicketStaff,
	hasTicketRight,
	denyUnlessTicketStaff,
	isTicketClosed,
	findOpenTicket,
	handPickedMembers,
	memberMenuWithDefaults,
	refuseIfDisabled as refuseIfTicketModuleDisabled,
	replyPanelGone,
	sendTicketPanel,
	countTicketPanels,
	MAX_TICKET_PANELS,
	PANEL_ACCENT,
	openTicketButton,
	defaultSimpleEmbed,
	closeTicketChannel,
	addTicketMember,
	removeTicketMember,
	reopenTicketChannel,
	deleteTicketChannel,
	sendTicketLog,
	remindTicketOwner,
	renameTicketChannel
};
