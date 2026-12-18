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
	ApplicationCommandOptionType,
	ApplicationCommandType,
	PermissionFlagsBits
} from "discord.js";

import { Command } from "../../../../../types/command.js";

export const command: Command = {
	name: "utilss",

	description: "SubCommand category for utils command",
	description_localizations: {
		fr: "Commande sous groupé pour la catégorie utilitaire",
		ja: "ユーティリティコマンドのサブコマンドカテゴリ",
		ru: "Категория подкоманд для утилит",
		"es-ES": "Categoría de subcomando para comandos de utilidad",
		ko: "유틸리티 명령어의 하위 명령어",
		uk: "Категорія підкоманд для утиліт",
		de: "Unterbefehl-Kategorie für Utils-Befehle",
		it: "Categoria di sottocomandi per i comandi utils",
		"pt-BR": "Categoria de subcomandos para comandos utils",
		pl: "Kategoria podkomend dla komend utils"
	},

	options: [
		{
			name: "lockname",

			description:
				"Lock the nickname of a member (it can't be changed until +unlockname)!",
			description_localizations: {
				fr: "Verrouiller le pseudo d'un membre (il ne pourra pas être changé avant +unlockname) !",
				ja: "メンバーのニックネームをロック（+unlocknameで解除するまで変更不可）！",
				ru: "Заблокировать ник участника (нельзя изменить до +unlockname)!",
				"es-ES":
					"Bloquear el apodo de un miembro (no se puede cambiar hasta +unlockname)!",
				ko: "멤버의 별명을 잠가요 (+unlockname 전까지 변경할 수 없어요)!",
				uk: "Заблокувати нікнейм учасника (його не можна змінити до +unlockname)!",
				de: "Sperre den Nickname eines Mitglieds (bis +unlockname)!",
				it: "Blocca il nickname di un membro (finché non usi +unlockname)!",
				"pt-BR": "Trave o apelido de um membro (até usar +unlockname)!",
				pl: "Zablokuj pseudonim członka (do czasu +unlockname)!"
			},

			options: [
				{
					name: "member",
					type: ApplicationCommandOptionType.User,

					description: "The member whose nickname you want to lock",
					description_localizations: {
						fr: "Le membre dont tu veux verrouiller le pseudo",
						ja: "ニックネームをロックしたいメンバー",
						ru: "Участник, чей ник нужно заблокировать",
						"es-ES": "El miembro cuyo apodo quieres bloquear",
						ko: "별명을 잠글 멤버",
						uk: "Учасник, нікнейм якого потрібно заблокувати",
						de: "Das Mitglied, dessen Spitzname gesperrt wird",
						it: "Il membro di cui bloccare il nickname",
						"pt-BR": "O membro cujo apelido você quer bloquear",
						pl: "Członek, którego pseudonim zablokować"
					},

					required: true,

					permission: null
				},
				{
					name: "nickname",
					type: ApplicationCommandOptionType.String,

					description:
						"The nickname to set and lock (empty = keep actual)",
					description_localizations: {
						fr: "Le pseudo à définir et verrouiller (vide = garder l'actuel)",
						ja: "設定してロックするニックネーム（空 = 現状維持）",
						ru: "Ник для установки и блокировки (пусто = оставить текущий)",
						"es-ES":
							"El apodo a definir y bloquear (vacío = mantener el actual)",
						ko: "설정하고 잠글 별명 (비우면 현재 별명 유지)",
						uk: "Нікнейм для встановлення й блокування (порожньо = залишити поточний)",
						de: "Spitzname setzen und sperren (leer = aktuellen behalten)",
						it: "Nickname da impostare e bloccare (vuoto = mantieni attuale)",
						"pt-BR":
							"Apelido a definir e bloquear (vazio = manter o atual)",
						pl: "Pseudonim do ustawienia i blokady (puste = obecny)"
					},

					required: false,

					permission: null
				}
			],

			type: ApplicationCommandOptionType.Subcommand,

			permission: PermissionFlagsBits.ManageNicknames,
			botPermission: PermissionFlagsBits.ManageNicknames
		},
		{
			name: "unlockname",

			description: "Unlock the nickname of a member!",
			description_localizations: {
				fr: "Déverrouiller le pseudo d'un membre !",
				ja: "メンバーのニックネームのロックを解除！",
				ru: "Разблокировать ник участника!",
				"es-ES": "Desbloquear el apodo de un miembro!",
				ko: "멤버의 별명 잠금을 해제해요!",
				uk: "Розблокувати нікнейм учасника!",
				de: "Entsperrt den Spitznamen eines Mitglieds!",
				it: "Sblocca il nickname di un membro!",
				"pt-BR": "Desbloqueia o apelido de um membro!",
				pl: "Odblokowuje pseudonim członka!"
			},

			options: [
				{
					name: "member",
					type: ApplicationCommandOptionType.User,

					description: "The member whose nickname you want to unlock",
					description_localizations: {
						fr: "Le membre dont tu veux déverrouiller le pseudo",
						ja: "ニックネームのロックを解除したいメンバー",
						ru: "Участник, чей ник нужно разблокировать",
						"es-ES": "El miembro cuyo apodo quieres desbloquear",
						ko: "별명 잠금을 풀 멤버",
						uk: "Учасник, нікнейм якого потрібно розблокувати",
						de: "Das Mitglied, dessen Spitzname entsperrt wird",
						it: "Il membro di cui sbloccare il nickname",
						"pt-BR": "O membro cujo apelido você quer desbloquear",
						pl: "Członek, którego pseudonim odblokować"
					},

					required: true,

					permission: null
				}
			],

			type: ApplicationCommandOptionType.Subcommand,

			permission: PermissionFlagsBits.ManageNicknames
		},
		{
			name: "locknamelist",

			description: "Show the list of locked nicknames!",
			description_localizations: {
				fr: "Afficher la liste des pseudos verrouillés !",
				ja: "ロックされたニックネームのリストを表示！",
				ru: "Показать список заблокированных ников!",
				"es-ES": "Mostrar la lista de apodos bloqueados!",
				ko: "잠긴 별명 목록을 보여줘요!",
				uk: "Показати список заблокованих нікнеймів!",
				de: "Zeigt die Liste gesperrter Spitznamen!",
				it: "Mostra l'elenco dei nickname bloccati!",
				"pt-BR": "Mostra a lista de apelidos bloqueados!",
				pl: "Pokazuje listę zablokowanych pseudonimów!"
			},

			type: ApplicationCommandOptionType.Subcommand,

			permission: PermissionFlagsBits.ManageNicknames
		},
		{
			name: "leashlist",

			description: "List every active leash in the guild",
			description_localizations: {
				fr: "Lister toutes les laisses actives du serveur",
				ja: "サーバー内の有効なリードを一覧表示",
				ru: "Показать все активные привязки на сервере",
				"es-ES": "Listar todas las ataduras activas del servidor",
				ko: "서버에서 활성화된 모든 목줄 목록",
				uk: "Показати всі активні повідці на сервері",
				de: "Alle aktiven Leinen auf dem Server auflisten",
				it: "Elenca tutti i guinzagli attivi nel server",
				"pt-BR": "Liste todas as coleiras ativas no servidor",
				pl: "Wyświetl wszystkie aktywne smycze na serwerze"
			},

			type: ApplicationCommandOptionType.Subcommand,
			permission: PermissionFlagsBits.Administrator
		},
		{
			name: "renewvc",

			description:
				"Set the voice region of your current voice channel to automatic",
			description_localizations: {
				fr: "Définir la région vocale de votre salon vocal actuel en automatique",
				ja: "現在のボイスチャンネルのボイスリージョンを自動に設定",
				ru: "Установить голосовой регион текущего голосового канала на автоматический",
				"es-ES":
					"Establecer la región de voz de tu canal de voz actual en automático",
				ko: "현재 음성 채널의 지역을 자동으로 설정해요",
				uk: "Встановити автоматичний регіон для поточного голосового каналу",
				de: "Setzt die Sprachregion deines Sprachkanals auf automatisch",
				it: "Imposta la regione del tuo canale vocale su automatica",
				"pt-BR": "Define a região do seu canal de voz como automática",
				pl: "Ustawia region twojego kanału głosowego na automatyczny"
			},

			aliases: ["rvc"],

			type: ApplicationCommandOptionType.Subcommand,

			permission: PermissionFlagsBits.ManageChannels
		},
		{
			name: "autopublish",

			description:
				"Auto-publish (crosspost) new messages posted in announcement channels",
			description_localizations: {
				fr: "Publier automatiquement les nouveaux messages des salons d'annonces",
				ja: "アナウンスチャンネルの新しいメッセージを自動で公開（クロスポスト）",
				ru: "Автоматически публиковать новые сообщения в каналах объявлений",
				"es-ES":
					"Publicar automáticamente los nuevos mensajes en los canales de anuncios",
				ko: "공지 채널의 새 메시지를 자동으로 게시(크로스포스트)해요",
				uk: "Автоматично публікувати нові повідомлення в каналах оголошень",
				de: "Neue Nachrichten in Ankündigungskanälen automatisch veröffentlichen",
				it: "Pubblica automaticamente i nuovi messaggi nei canali degli annunci",
				"pt-BR":
					"Publica automaticamente as novas mensagens nos canais de anúncios",
				pl: "Automatycznie publikuj nowe wiadomości na kanałach ogłoszeń"
			},

			aliases: ["autopub", "crosspost"],

			type: ApplicationCommandOptionType.Subcommand,

			permission: PermissionFlagsBits.Administrator
		}
	],

	category: "utils",
	thinking: false,
	type: ApplicationCommandType.ChatInput,
	permission: null
};
