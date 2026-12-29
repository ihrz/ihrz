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
	Client,
	EmbedBuilder,
	ApplicationCommandOptionType,
	ChatInputCommandInteraction,
	ApplicationCommandType,
	Message,
	ChannelType,
	Channel,
	GuildTextBasedChannel,
	StringSelectMenuBuilder,
	StringSelectMenuOptionBuilder,
	ActionRowBuilder,
	ComponentType,
	TextInputStyle,
	RoleSelectMenuBuilder,
	StringSelectMenuInteraction,
	CacheType,
	PermissionFlagsBits
} from "discord.js";

import { Command } from "../../../../types/command.js";
import { LanguageData } from "../../../../types/languageData.js";
import { DatabaseStructure } from "../../../../types/database_structure.js";

async function getMessage(channel: GuildTextBasedChannel, messageId: string) {
	let fetchedMessage = null;
	try {
		fetchedMessage = await channel.messages.fetch(messageId);
	} catch {
		fetchedMessage = null;
	}
	return fetchedMessage;
}

export const command: Command = {
	name: "roleselect",
	description: "Configure role selection for a specific message",
	description_localizations: {
		fr: "Configurer la sélection de rôles pour un message spécifique",
		ja: "特定のメッセージのロール選択を設定",
		ru: "Настроить выбор ролей для сообщения",
		"es-ES": "Configurar la selección de roles para un mensaje específico",
		ko: "특정 메시지의 역할 선택을 설정해요",
		uk: "Налаштувати вибір ролей для певного повідомлення",
		de: "Rollenauswahl für eine bestimmte Nachricht konfigurieren",
		it: "Configura la selezione dei ruoli per un messaggio",
		"pt-BR": "Configure a seleção de cargos para uma mensagem",
		pl: "Skonfiguruj wybór ról dla wybranej wiadomości"
	},
	aliases: ["selectreact"],
	options: [
		{
			name: "channel",
			type: ApplicationCommandOptionType.Channel,
			description: "The channel containing the target message",
			description_localizations: {
				fr: "Le salon où se trouve le message à configurer",
				ja: "対象メッセージを含むチャンネル",
				ru: "Канал с целевым сообщением",
				"es-ES": "El canal que contiene el mensaje objetivo",
				ko: "대상 메시지가 있는 채널",
				uk: "Канал із цільовим повідомленням",
				de: "Kanal mit der Zielnachricht",
				it: "Canale che contiene il messaggio di destinazione",
				"pt-BR": "Canal que contém a mensagem alvo",
				pl: "Kanał zawierający docelową wiadomość"
			},
			channel_types: [ChannelType.GuildText],
			required: true,
			permission: null
		},
		{
			name: "message_id",
			type: ApplicationCommandOptionType.String,
			description: "Message ID to configure role selection",
			description_localizations: {
				fr: "Identifiant du message à configurer pour la sélection de rôles",
				ja: "ロール選択を設定するメッセージID",
				ru: "ID сообщения для настройки выбора ролей",
				"es-ES": "ID del mensaje para configurar la selección de roles",
				ko: "역할 선택을 설정할 메시지 ID",
				uk: "ID повідомлення для налаштування вибору ролей",
				de: "Nachrichten-ID für die Rollenauswahl",
				it: "ID del messaggio per la selezione dei ruoli",
				"pt-BR": "ID da mensagem para a seleção de cargos",
				pl: "ID wiadomości do konfiguracji wyboru ról"
			},
			required: true,
			permission: null
		}
	],
	category: "rolereactions",
	permission: PermissionFlagsBits.Administrator,
	thinking: false,
	type: ApplicationCommandType.ChatInput,
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData,
		args?: string[]
	) => {
		if (
			!client.user ||
			!interaction.member ||
			!interaction.guild ||
			!interaction.channel
		) {
			return;
		}

		const opts = client.func.method.options(interaction, args);
		const channel = (await opts.channel("channel", 0)) as Channel;

		const messageId = opts.string("message_id", 1) as string;

		// Validate message ID
		if (!messageId || messageId.length < 9) {
			await client.func.method.interactionSend(interaction, {
				content: lang.roleselect_invalid_message_id
			});
			return;
		}

		const fetchedMessage = await getMessage(
			channel as GuildTextBasedChannel,
			messageId
		);

		if (!fetchedMessage) {
			await client.func.method.interactionSend(interaction, {
				content: lang.roleselect_message_not_found
			});
			return;
		}

		// Check if message author is the bot
		if (fetchedMessage.author.id !== client.user.id) {
			await client.func.method.interactionSend(interaction, {
				content: lang.buttonreaction_message_other_user_error
			});
			return;
		}

		// Fetch existing role select data
		const baseData: DatabaseStructure.RoleReactData =
			(await client.db.get(
				`${interaction.guildId}.GUILD.ROLE_SELECT.${messageId}`
			)) || [];
		let placeholder = lang.roleselect_default_placeholder;

		// Main selection menu
		const selectMenuChoice = new StringSelectMenuBuilder()
			.setCustomId("roleselect_main_menu")
			.setPlaceholder(lang.roleselect_menu1_placeholder)
			.addOptions(
				new StringSelectMenuOptionBuilder()
					.setLabel(lang.roleselect_menu1_add)
					.setValue("add")
					.setEmoji(client.iHorizon_Emojis.AntiSpam_Plus),
				new StringSelectMenuOptionBuilder()
					.setLabel(lang.roleselect_menu1_remove)
					.setValue("remove")
					.setEmoji(client.iHorizon_Emojis.AntiSpam_Minus),
				new StringSelectMenuOptionBuilder()
					.setLabel(lang.roleselect_menu1_change_placeholder)
					.setValue("placeholder")
					.setEmoji(client.iHorizon_Emojis.AntiSpam_Tag),
				new StringSelectMenuOptionBuilder()
					.setLabel(lang.roleselect_menu1_save)
					.setValue("save")
					.setEmoji(client.iHorizon_Emojis.AntiSpam_Save),
				new StringSelectMenuOptionBuilder()
					.setLabel(lang.roleselect_menu1_cancel)
					.setValue("cancel")
					.setEmoji(client.iHorizon_Emojis.AntiSpam_Cross)
			);

		const components: ActionRowBuilder<StringSelectMenuBuilder>[] = [
			new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(
				selectMenuChoice
			)
		];

		const embed = new EmbedBuilder()
			.setTitle(lang.roleselect_menu1_embed_title)
			.setDescription(lang.roleselect_menu1_embed_description)
			.setColor(0x2f3136);

		function updateConfiguration(data: DatabaseStructure.RoleReactData) {
			embed.setFields([]);

			data.forEach((item) => {
				embed.addFields({
					name: `[${item.emoji || lang.var_none}] ・ ${item.label}`,
					value: `${lang.var_roles}: ${interaction.guild?.roles.cache.get(item.roleId)?.toString() || lang.var_unknown}\n${lang.roleselect_modal1_fields3_label}: ${item.desc || lang.var_none}`,
					inline: false
				});
			});

			components.length = 1;
			if (data.length > 0) {
				components.push(
					new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(
						client.func.roleSelectMenu.generateSelectMenu(
							data,
							messageId,
							placeholder
						)
					)
				);
			}
		}
		updateConfiguration(baseData);

		const configMessage = await client.func.method.interactionSend(
			interaction,
			{
				embeds: [embed],
				components: components
			}
		);

		const collector = configMessage.createMessageComponentCollector({
			componentType: ComponentType.StringSelect,
			time: 300_000 * 10, // 50 minutes
			filter: (x) => {
				if (x.customId.startsWith("roleselect_roles")) {
					x.deferUpdate();
					return false;
				}
				return true;
			}
		});

		collector.on("collect", async (interaction2) => {
			if (interaction2.user.id !== interaction.member?.user.id) {
				await interaction2.reply({
					content: lang.help_not_for_you,
					flags: [1 << 6]
				});
				return;
			}

			switch (interaction2.values[0]) {
				case "add":
					await handleAddRoleOption(interaction2);
					break;
				case "remove":
					await handleRemoveRoleOption(interaction2);
					break;
				case "save":
					await handleSaveConfiguration(interaction2);
					break;
				case "cancel":
					await handleCancelConfiguration(interaction2);
					break;
				case "placeholder":
					await handlePlaceholderConfiguration(interaction2);
					break;
			}
		});

		async function handleAddRoleOption(
			interaction2: StringSelectMenuInteraction<CacheType>
		) {
			const modal = await client.func.modalHelper.iHorizonModalResolve(
				{
					title: lang.roleselect_modal1_title,
					customId: "roleselect_add_fields",
					fields: [
						{
							label: lang.roleselect_modal1_fields1_label,
							customId: "case_emoji",
							style: TextInputStyle.Short,
							placeHolder:
								lang.roleselect_modal1_fields1_placeholder,
							maxLength: 120,
							minLength: 1,
							required: false
						},
						{
							label: lang.roleselect_modal1_fields2_label,
							customId: "case_title",
							style: TextInputStyle.Short,
							maxLength: 50,
							minLength: 1,
							placeHolder:
								lang.roleselect_modal1_fields2_placeholder,
							required: true
						},
						{
							label: lang.roleselect_modal1_fields3_label,
							customId: "case_desc",
							maxLength: 120,
							minLength: 0,
							style: TextInputStyle.Paragraph,
							placeHolder:
								lang.roleselect_modal1_fields3_placeholder,
							required: false
						}
					],
					deferUpdate: false
				},
				interaction2
			);

			const emoji =
				modal?.fields.getTextInputValue("case_emoji")?.trim() ||
				undefined;
			const label = modal?.fields
				.getTextInputValue("case_title")
				?.trim() as string;
			const desc =
				modal?.fields.getTextInputValue("case_desc")?.trim() ||
				undefined;

			const roleSelectResponse = await modal?.reply({
				content: lang.roleselect_awaiting1_msg,
				components: [
					new ActionRowBuilder<RoleSelectMenuBuilder>().addComponents(
						new RoleSelectMenuBuilder()
							.setCustomId("role_selection")
							.setPlaceholder(
								lang.roleselect_awaiting1_menu_placeholder
							)
							.setMaxValues(1)
					)
				],
				flags: [1 << 6]
			});

			const roleResponse = await roleSelectResponse
				?.awaitMessageComponent({
					componentType: ComponentType.RoleSelect,
					time: 60_000,
					filter: (x) =>
						x.user.id === modal?.user.id &&
						x.customId === "role_selection"
				})
				.catch(() => null);

			if (roleResponse) {
				const pickedRole = roleResponse.roles.first();
				const refusedReason = pickedRole
					? client.func.permissonsCalculator.getRefusedRoleReason(
							pickedRole,
							roleResponse.member,
							lang
						)
					: lang.buttonreaction_roles_not_found;
				if (refusedReason) {
					await roleResponse.reply({
						content: `${client.iHorizon_Emojis.AntiSpam_Cross} ${refusedReason}`,
						flags: [1 << 6]
					});
					roleSelectResponse?.delete();
					updateConfiguration(baseData);
					return;
				}

				if (baseData.find((x) => x.roleId === roleResponse.values[0])) {
					await roleResponse.reply({
						content: lang.roleselect_role_already_exist,
						flags: [1 << 6]
					});
					roleSelectResponse?.delete();
					updateConfiguration(baseData);
					return;
				}

				const newRoleOption: DatabaseStructure.RoleReactData[number] = {
					label,
					roleId: roleResponse.values[0]
				};

				if (
					emoji &&
					(client.func.emojiChecker.isSingleEmoji(emoji) ||
						client.func.emojiChecker.isDiscordEmoji(emoji))
				) {
					newRoleOption.emoji = emoji;
				}

				if (desc) newRoleOption.desc = desc;

				await roleResponse.deferUpdate();
				await roleSelectResponse?.delete();
				baseData.push(newRoleOption);

				updateConfiguration(baseData);
				await interaction2.editReply({
					embeds: [embed],
					components: components
				});
			}
		}

		async function handleRemoveRoleOption(
			interaction2: StringSelectMenuInteraction<CacheType>
		) {
			if (baseData.length === 0) {
				await interaction2.reply({
					content: lang.roleselect_no_role_found,
					flags: [1 << 6]
				});
				return;
			}

			baseData.pop();

			if (baseData.length === 0) {
				await interaction2.update({
					embeds: [],
					components: [components[0]]
				});

				await interaction2.followUp({
					content: lang.roleselect_all_role_removed,
					flags: [1 << 6]
				});
				return;
			}

			updateConfiguration(baseData);

			await interaction2.update({
				embeds: [embed],
				components: components
			});

			await interaction2.followUp({
				content: lang.roleselect_last_role_removed,
				flags: [1 << 6]
			});
		}

		async function handleSaveConfiguration(
			interaction2: StringSelectMenuInteraction<CacheType>
		) {
			try {
				await client.db.set(
					`${interaction.guildId}.GUILD.ROLE_SELECT.${messageId}`,
					baseData
				);
				collector.stop();

				const fetchedMessage = await getMessage(
					channel as GuildTextBasedChannel,
					messageId
				);

				if (baseData.length === 0) {
					fetchedMessage?.edit({
						components: []
					});
				} else {
					fetchedMessage?.edit({
						components: [
							new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(
								client.func.roleSelectMenu.generateSelectMenu(
									baseData,
									messageId,
									placeholder
								)
							)
						]
					});
				}

				await interaction2.reply({
					content: lang.roleselect_save_command_ok,
					flags: [1 << 6]
				});
			} catch {
				await interaction2.reply({
					content: lang.roleselect_failed_to_save_config,
					flags: [1 << 6]
				});
			}
		}

		async function handleCancelConfiguration(
			interaction2: StringSelectMenuInteraction<CacheType>
		) {
			await interaction2.reply({
				content: lang.roleselect_canceled_command_ok,
				flags: [1 << 6]
			});
			collector.stop();
		}

		async function handlePlaceholderConfiguration(
			interaction2: StringSelectMenuInteraction<CacheType>
		) {
			const modal2 = await client.func.modalHelper.iHorizonModalResolve(
				{
					title: lang.roleselect_modal2_title,
					customId: "roleselect_placeholder",
					fields: [
						{
							label: lang.roleselect_modal2_label,
							customId: "placeholder",
							style: TextInputStyle.Short,
							placeHolder: lang.roleselect_modal2_placeholder,
							maxLength: 50,
							minLength: 1,
							required: true
						}
					],
					deferUpdate: true
				},
				interaction2
			);

			placeholder = modal2?.fields
				.getTextInputValue("placeholder")
				?.trim() as string;
			updateConfiguration(baseData);
			await interaction2.editReply({
				embeds: [embed],
				components: components
			});
		}

		collector.on("end", async () => {
			await configMessage.edit({
				embeds: [embed],
				components: []
			});
		});
	}
};
