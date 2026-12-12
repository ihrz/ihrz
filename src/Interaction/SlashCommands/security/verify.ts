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

import { Command } from "../../../../types/command.js";

// Anti-alt verification (src/core/modules/verification.ts): members verify on
// the web page of the panel; the bot compares their connection print with the
// server's other accounts.
export const command: Command = {
	name: "verify",
	name_localizations: {
		fr: "verify",
		ja: "verify",
		ru: "verify",
		"es-ES": "verify",
		ko: "verify",
		uk: "verify",
		de: "verify",
		it: "verify",
		"pt-BR": "verify",
		pl: "verify"
	},

	description: "Anti-alt verification: settings and decisions",
	description_localizations: {
		fr: "Vérification anti-doubles comptes : réglages et décisions",
		ja: "サブアカウント対策認証：設定と判断",
		ru: "Верификация против твинков: настройки и решения",
		"es-ES": "Verificación anti-multicuentas: ajustes y decisiones",
		ko: "부계정 방지 인증: 설정과 결정",
		uk: "Верифікація проти твінків: налаштування й рішення",
		de: "Anti-Alt-Verifizierung: Einstellungen und Entscheidungen",
		it: "Verifica anti-account secondari: impostazioni e decisioni",
		"pt-BR":
			"Verificação contra contas alternativas: configurações e decisões",
		pl: "Weryfikacja przeciw multikontom: ustawienia i decyzje"
	},

	options: [
		{
			name: "panel",
			name_localizations: {
				fr: "panel",
				ja: "panel",
				ru: "panel",
				"es-ES": "panel",
				ko: "panel",
				uk: "panel",
				de: "panel",
				it: "panel",
				"pt-BR": "panel",
				pl: "panel"
			},
			prefixName: "verify-panel",
			description:
				"Set up the verification: role, actions, logs, message",
			description_localizations: {
				fr: "Configurer la vérification : rôle, actions, logs, message",
				ja: "認証を設定する：ロール、対応、ログ、メッセージ",
				ru: "Настроить верификацию: роль, действия, логи, сообщение",
				"es-ES":
					"Configura la verificación: rol, acciones, registros, mensaje",
				ko: "인증 설정: 역할, 조치, 로그, 메시지",
				uk: "Налаштувати верифікацію: роль, дії, логи, повідомлення",
				de: "Verifizierung einrichten: Rolle, Aktionen, Logs, Nachricht",
				it: "Configura la verifica: ruolo, azioni, log, messaggio",
				"pt-BR":
					"Configurar a verificação: cargo, ações, logs, mensagem",
				pl: "Skonfiguruj weryfikację: rola, działania, logi, wiadomość"
			},
			type: ApplicationCommandOptionType.Subcommand,
			permission: PermissionFlagsBits.Administrator
		},
		{
			name: "approve",
			name_localizations: {
				fr: "approve",
				ja: "approve",
				ru: "approve",
				"es-ES": "approve",
				ko: "approve",
				uk: "approve",
				de: "approve",
				it: "approve",
				"pt-BR": "approve",
				pl: "approve"
			},
			prefixName: "verify-approve",
			description: "Let a held member in and give them the verified role",
			description_localizations: {
				fr: "Laisser entrer un membre en attente et lui donner le rôle des vérifiés",
				ja: "保留中のメンバーを通過させ、認証済みロールを付与する",
				ru: "Пропустить задержанного участника и выдать ему роль верифицированных",
				"es-ES":
					"Deja entrar a un miembro retenido y dale el rol de verificado",
				ko: "보류된 멤버를 입장시키고 인증 완료 역할을 줘요",
				uk: "Пропустити затриманого учасника й видати йому роль верифікованих",
				de: "Lässt ein zurückgehaltenes Mitglied rein und gibt ihm die Rolle für Verifizierte",
				it: "Fai entrare un membro trattenuto e assegnagli il ruolo dei verificati",
				"pt-BR":
					"Deixa entrar um membro retido e dá a ele o cargo de verificado",
				pl: "Wpuszcza wstrzymanego członka i nadaje mu rolę zweryfikowanych"
			},
			type: ApplicationCommandOptionType.Subcommand,
			options: [
				{
					name: "member",
					description: "The member to let in",
					description_localizations: {
						fr: "Le membre à laisser entrer",
						ja: "通過させるメンバー",
						ru: "Участник, которого нужно пропустить",
						"es-ES": "El miembro al que dejar entrar",
						ko: "입장시킬 멤버",
						uk: "Учасник, якого треба пропустити",
						de: "Das Mitglied, das reingelassen wird",
						it: "Il membro da far entrare",
						"pt-BR": "O membro a deixar entrar",
						pl: "Członek do wpuszczenia"
					},
					type: ApplicationCommandOptionType.User,
					required: true,
					permission: null
				}
			],
			permission: PermissionFlagsBits.ManageRoles
		},
		{
			name: "pending",
			name_localizations: {
				fr: "pending",
				ja: "pending",
				ru: "pending",
				"es-ES": "pending",
				ko: "pending",
				uk: "pending",
				de: "pending",
				it: "pending",
				"pt-BR": "pending",
				pl: "pending"
			},
			prefixName: "verify-pending",
			description:
				"See the members held for the staff and decide: approve, kick or ban",
			description_localizations: {
				fr: "Voir les membres retenus pour le staff et décider : approuver, expulser ou bannir",
				ja: "スタッフ待ちで保留中のメンバーを見て、承認・キック・BANを決める",
				ru: "Посмотреть задержанных участников и решить: одобрить, выгнать или забанить",
				"es-ES":
					"Ver los miembros retenidos para el staff y decidir: aprobar, expulsar o banear",
				ko: "스태프를 기다리는 보류 멤버를 보고 승인, 추방, 차단을 결정해요",
				uk: "Переглянути затриманих учасників і вирішити: схвалити, вигнати чи забанити",
				de: "Zeigt die für das Team zurückgehaltenen Mitglieder: freigeben, kicken oder bannen",
				it: "Mostra i membri trattenuti per lo staff e decidi: approvare, espellere o bannare",
				"pt-BR":
					"Mostra os membros retidos para a equipe e decide: aprovar, expulsar ou banir",
				pl: "Pokazuje członków wstrzymanych dla ekipy: zatwierdź, wyrzuć lub zbanuj"
			},
			type: ApplicationCommandOptionType.Subcommand,
			ephemeral: true,
			permission: PermissionFlagsBits.ManageRoles
		},
		{
			name: "forget",
			name_localizations: {
				fr: "forget",
				ja: "forget",
				ru: "forget",
				"es-ES": "forget",
				ko: "forget",
				uk: "forget",
				de: "forget",
				it: "forget",
				"pt-BR": "forget",
				pl: "forget"
			},
			prefixName: "verify-forget",
			description: "Erase what the verification keeps about a member",
			description_localizations: {
				fr: "Effacer ce que la vérification garde sur un membre",
				ja: "認証機能がメンバーについて保管しているデータを削除する",
				ru: "Удалить то, что верификация хранит об участнике",
				"es-ES": "Borra lo que la verificación guarda de un miembro",
				ko: "인증 기능이 멤버에 대해 보관한 정보를 지워요",
				uk: "Видалити те, що верифікація зберігає про учасника",
				de: "Löscht, was die Verifizierung über ein Mitglied speichert",
				it: "Cancella ciò che la verifica conserva su un membro",
				"pt-BR": "Apaga o que a verificação guarda sobre um membro",
				pl: "Usuwa to, co weryfikacja przechowuje o członku"
			},
			type: ApplicationCommandOptionType.Subcommand,
			ephemeral: true,
			options: [
				{
					name: "member",
					description: "The member whose data is erased",
					description_localizations: {
						fr: "Le membre dont les données sont effacées",
						ja: "データを削除するメンバー",
						ru: "Участник, чьи данные удаляются",
						"es-ES": "El miembro cuyos datos se borran",
						ko: "데이터를 지울 멤버",
						uk: "Учасник, чиї дані видаляються",
						de: "Das Mitglied, dessen Daten gelöscht werden",
						it: "Il membro i cui dati vengono cancellati",
						"pt-BR": "O membro cujos dados serão apagados",
						pl: "Członek, którego dane zostaną usunięte"
					},
					type: ApplicationCommandOptionType.User,
					required: true,
					permission: null
				}
			],
			permission: PermissionFlagsBits.Administrator
		},
		{
			name: "info",
			name_localizations: {
				fr: "info",
				ja: "info",
				ru: "info",
				"es-ES": "info",
				ko: "info",
				uk: "info",
				de: "info",
				it: "info",
				"pt-BR": "info",
				pl: "info"
			},
			prefixName: "verify-info",
			description:
				"See a member's verification and the accounts sharing their connection",
			description_localizations: {
				fr: "Voir la vérification d'un membre et les comptes qui partagent sa connexion",
				ja: "メンバーの認証と、同じ接続を共有するアカウントを見る",
				ru: "Посмотреть верификацию участника и аккаунты с тем же подключением",
				"es-ES":
					"Ver la verificación de un miembro y las cuentas que comparten su conexión",
				ko: "멤버의 인증 정보와 같은 접속을 쓰는 계정을 봐요",
				uk: "Переглянути верифікацію учасника й акаунти з тим самим підключенням",
				de: "Zeigt die Verifizierung eines Mitglieds und Konten mit derselben Verbindung",
				it: "Mostra la verifica di un membro e gli account che condividono la sua connessione",
				"pt-BR":
					"Mostra a verificação de um membro e as contas que compartilham a conexão dele",
				pl: "Pokazuje weryfikację członka i konta dzielące jego połączenie"
			},
			type: ApplicationCommandOptionType.Subcommand,
			ephemeral: true,
			options: [
				{
					name: "member",
					description: "The member to look at",
					description_localizations: {
						fr: "Le membre à consulter",
						ja: "確認するメンバー",
						ru: "Участник для просмотра",
						"es-ES": "El miembro que quieres ver",
						ko: "확인할 멤버",
						uk: "Учасник для перегляду",
						de: "Das Mitglied, das angezeigt wird",
						it: "Il membro da controllare",
						"pt-BR": "O membro a ver",
						pl: "Członek do sprawdzenia"
					},
					type: ApplicationCommandOptionType.User,
					required: true,
					permission: null
				}
			],
			permission: PermissionFlagsBits.ManageGuild
		}
	],
	thinking: false,
	category: "security",
	type: ApplicationCommandType.ChatInput,

	permission: null
};
