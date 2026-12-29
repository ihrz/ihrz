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
	BaseGuildTextChannel,
	ApplicationCommandType,
	Message,
	ChannelType,
	Channel,
	PermissionFlagsBits
} from "discord.js";

import { Command } from "../../../../types/command.js";
import logger from "../../../core/logger.js";
import { LanguageData } from "../../../../types/languageData.js";

export const command: Command = {
	name: "rolereaction",

	description: "Set a roles when user react to a message with specific emoji",
	description_localizations: {
		fr: "Définir des rôles lorsque l'utilisateur réagit à un message avec des emoji spécifiques",
		ja: "特定の絵文字でメッセージにリアクションした時にロールを設定",
		ru: "Установить роли при реакции на сообщение с эмодзи",
		"es-ES":
			"Establecer roles cuando el usuario reacciona a un mensaje con emoji específico",
		ko: "사용자가 메시지에 특정 이모지로 반응하면 역할을 지급해요",
		uk: "Встановити ролі за реакцію на повідомлення певним емодзі",
		de: "Vergibt Rollen, wenn jemand mit einem Emoji auf eine Nachricht reagiert",
		it: "Assegna ruoli quando un utente reagisce a un messaggio con un emoji",
		"pt-BR":
			"Define cargos quando alguém reage a uma mensagem com um emoji",
		pl: "Nadaje role, gdy ktoś zareaguje na wiadomość danym emoji"
	},

	aliases: ["rolereact"],
	options: [
		{
			name: "value",

			description: "Please make your choice.",
			description_localizations: {
				fr: "Merci de faire votre choix",
				ja: "選択してください。",
				ru: "Пожалуйста, сделайте выбор.",
				"es-ES": "Por favor, haz tu elección.",
				ko: "선택해 주세요.",
				uk: "Будь ласка, зробіть вибір.",
				de: "Triff bitte deine Wahl.",
				it: "Fai la tua scelta.",
				"pt-BR": "Faça sua escolha.",
				pl: "Dokonaj wyboru."
			},

			type: ApplicationCommandOptionType.String,
			required: true,
			choices: [
				{
					name: "Add another",
					name_localizations: {
						fr: "Ajouter un autre",
						ja: "add_another",
						ru: "add_another",
						"es-ES": "add_another",
						ko: "하나 더 추가",
						uk: "Додати ще",
						de: "Weitere hinzufügen",
						it: "Aggiungine un altro",
						"pt-BR": "Adicionar outro",
						pl: "Dodaj kolejny"
					},
					value: "add"
				},
				{
					name: "Remove one",
					name_localizations: {
						fr: "Supprimer un",
						ja: "remove_one",
						ru: "remove_one",
						"es-ES": "remove_one",
						ko: "하나 제거",
						uk: "Видалити один",
						de: "Eines entfernen",
						it: "Rimuovine uno",
						"pt-BR": "Remover um",
						pl: "Usuń jeden"
					},
					value: "remove"
				}
			],

			permission: null
		},
		{
			name: "channel",
			type: ApplicationCommandOptionType.Channel,

			description: "The channel where is the message",
			description_localizations: {
				fr: "Le salon textuelle où se trouve le message",
				ja: "メッセージがあるチャンネル",
				ru: "Канал, где находится сообщение",
				"es-ES": "El canal donde está el mensaje",
				ko: "메시지가 있는 채널",
				uk: "Канал, у якому знаходиться повідомлення",
				de: "Der Kanal, in dem die Nachricht ist",
				it: "Il canale in cui si trova il messaggio",
				"pt-BR": "O canal onde está a mensagem",
				pl: "Kanał, w którym jest wiadomość"
			},

			channel_types: [ChannelType.GuildText],

			required: true,

			permission: null
		},
		{
			name: "message_id",
			type: ApplicationCommandOptionType.String,

			description:
				"Please copy the identifiant of the message you want to configure",
			description_localizations: {
				fr: "Veuillez copier l'identifiant du message que vous souhaitez configurer",
				ja: "設定したいメッセージの識別子をコピーしてください",
				ru: "Пожалуйста, скопируйте идентификатор сообщения, которое вы хотите настроить",
				"es-ES":
					"Por favor, copia el identificador del mensaje que quieres configurar",
				ko: "설정할 메시지의 ID를 복사해 붙여 넣어 주세요",
				uk: "Будь ласка, скопіюйте ідентифікатор повідомлення, яке хочете налаштувати",
				de: "Kopiere die ID der Nachricht, die du konfigurieren möchtest",
				it: "Copia l'ID del messaggio che vuoi configurare",
				"pt-BR": "Copie o ID da mensagem que você quer configurar",
				pl: "Skopiuj ID wiadomości, którą chcesz skonfigurować"
			},

			required: true,

			permission: null
		},
		{
			name: "reaction",
			type: ApplicationCommandOptionType.String,

			description: `The emojis you want`,
			description_localizations: {
				fr: "Les emojis que tu veux",
				ja: "使用したい絵文字",
				ru: "Эмодзи, которые вы хотите",
				"es-ES": "Los emojis que deseas",
				ko: "원하는 이모지",
				uk: "Будь ласка, скопіюйте ідентифікатор повідомлення, яке хочете налаштувати",
				de: "Kopiere die ID der Nachricht, die du konfigurieren möchtest",
				it: "Copia l'ID del messaggio che vuoi configurare",
				"pt-BR": "Copie o ID da mensagem que você quer configurar",
				pl: "Skopiuj ID wiadomości, którą chcesz skonfigurować"
			},

			required: false,

			permission: null
		},
		{
			name: "role",
			type: ApplicationCommandOptionType.Role,

			description: "The role you want to configure",
			description_localizations: {
				fr: "Le rôle que vous souhaitez configurer",
				ja: "設定したいロール",
				ru: "Роль, которую вы хотите настроить",
				"es-ES": "El rol que quieres configurar",
				ko: "설정할 역할",
				uk: "Роль, яку ви хочете налаштувати",
				de: "Die Rolle, die du konfigurieren willst",
				it: "Il ruolo da configurare",
				"pt-BR": "O cargo que você quer configurar",
				pl: "Rola do skonfigurowania"
			},

			required: false,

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
		// Guard's Typing
		if (
			!client.user ||
			!interaction.member ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const regex = /<a?:\w+:(\d+)>/;

		const opts = client.func.method.options(interaction, args);
		const type = opts.string("value", 0);
		const channel = (await opts.channel("channel", 1)) as Channel | null;
		const messagei = opts.string("message_id", 2);
		let reaction = opts.string("reaction", 3);
		const role = opts.role("role", 4);

		const match = reaction?.match(regex);
		reaction = match ? match[1] : reaction;

		const help_embed = new EmbedBuilder()
			.setColor("#0000FF")
			.setTitle(lang.reactionroles_help_embed_title)
			.setDescription(lang.reactionroles_embed_message_description_added);

		if (type == "add") {
			if (!role) {
				await client.func.method.interactionSend(interaction, {
					embeds: [help_embed]
				});
				return;
			}
			if (!reaction) {
				return await client.func.method.interactionSend(interaction, {
					content: lang.reactionroles_missing_reaction_added
				});
			}

			const refusedReason =
				client.func.permissonsCalculator.getRefusedRoleReason(
					role,
					interaction.member!,
					lang
				);
			if (refusedReason) {
				return await client.func.method.interactionSend(interaction, {
					content: `${client.iHorizon_Emojis.AntiSpam_Cross} ${refusedReason}`
				});
			}

			if (!channel || !messagei || !/^\d+$/.test(messagei)) {
				return await client.func.method.interactionSend(interaction, {
					content: lang.reactionroles_dont_message_found
				});
			}

			let msg;
			try {
				msg = await (channel as BaseGuildTextChannel)?.messages.fetch(
					messagei!
				);
			} catch {
				return await client.func.method.interactionSend(interaction, {
					content: lang.reactionroles_dont_message_found
				});
			}

			if (!msg) {
				return await client.func.method.interactionSend(interaction, {
					content: lang.reactionroles_dont_message_found
				});
			}

			msg.react(reaction)
				.then(async () => {
					if (!reaction) return;

					if (
						reaction.includes("<") ||
						reaction.includes(">") ||
						reaction.includes(":")
					) {
						await client.func.method.interactionSend(interaction, {
							content:
								lang.reactionroles_invalid_emote_format_added.replace(
									"${emoji_No}",
									client.iHorizon_Emojis.AntiSpam_Cross
								)
						});
						return;
					}

					await client.db.set(
						`${interaction.guildId}.GUILD.REACTION_ROLES.${messagei}.${reaction}`,
						{
							rolesID: role?.id,
							reactionNAME: reaction,
							enable: true
						}
					);

					await client.func.ihorizon_logs(interaction, {
						title: lang.reactionroles_logs_embed_title_added,
						description:
							lang.reactionroles_logs_embed_description_added
								.replace(
									"${authorId}",
									interaction.member?.user.id as string
								)
								.replace("${messagei}", messagei!)
								.replace("${reaction}", reaction)
								.replace("${role}", role?.toString() as string)
					});

					await client.func.method.interactionSend(interaction, {
						content: lang.reactionroles_command_work_added
							.replace("${messagei}", messagei!)
							.replace("${reaction}", reaction)
							.replace("${role}", role?.toString() as string),
						flags: [1 << 6]
					});
				})
				.catch(async () => {
					await client.func.method.interactionSend(interaction, {
						content: lang.reactionroles_dont_message_found
					});
					return;
				});
			return;
		} else if (type == "remove") {
			if (!reaction) {
				await client.func.method.interactionSend(interaction, {
					content: lang.reactionroles_missing_remove
				});
				return;
			}

			if (!channel || !messagei || !/^\d+$/.test(messagei)) {
				await client.func.method.interactionSend(interaction, {
					content: lang.reactionroles_cant_fetched_reaction_remove
				});
				return;
			}

			const message = await (channel as BaseGuildTextChannel)?.messages
				.fetch(messagei as string)
				.catch(async () => {
					await client.func.method.interactionSend(interaction, {
						content: lang.reactionroles_cant_fetched_reaction_remove
					});
					return;
				});

			const fetched = await client.db.get(
				`${interaction.guildId}.GUILD.REACTION_ROLES.${messagei}.${reaction}`
			);

			if (!fetched) {
				await client.func.method.interactionSend(interaction, {
					content: lang.reactionroles_missing_reaction_remove
				});
				return;
			}

			const reactionVar = message?.reactions.cache.get(
				fetched.reactionNAME
			);

			if (!reactionVar) {
				await client.func.method.interactionSend(interaction, {
					content: lang.reactionroles_cant_fetched_reaction_remove
				});
				return;
			}
			await reactionVar.users
				.remove(client.user.id)
				.catch((err: string) => {
					logger.err(err);
				});

			await client.db.delete(
				`${interaction.guildId}.GUILD.REACTION_ROLES.${messagei}.${reaction}`
			);

			await client.func.ihorizon_logs(interaction, {
				title: lang.reactionroles_logs_embed_title_remove,
				description: lang.reactionroles_logs_embed_description_remove
					.replace("${authorId}", interaction.member.user.id)
					.replace("${messagei}", messagei!)
					.replace("${reaction}", reaction!)
			});

			await client.func.method.interactionSend(interaction, {
				content: lang.reactionroles_command_work_remove
					.replace("${reaction}", reaction!)
					.replace("${messagei}", messagei!),
				flags: [1 << 6]
			});
			return;
		}
	}
};
