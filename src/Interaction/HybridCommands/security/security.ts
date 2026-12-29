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
	ChannelType,
	PermissionFlagsBits
} from "discord.js";

import { Command } from "../../../../types/command.js";

export const command: Command = {
	name: "security",
	name_localizations: {
		fr: "sécurité",
		ja: "security",
		ru: "security",
		"es-ES": "security",
		ko: "security",
		uk: "security",
		de: "security",
		it: "security",
		"pt-BR": "security",
		pl: "security"
	},

	description: "Subcommand for security category!",
	description_localizations: {
		fr: "Commande sous-groupé pour la catégorie de securité",
		ja: "セキュリティカテゴリのサブコマンド！",
		ru: "Подкоманда для категории безопасности!",
		"es-ES": "Subcomando para la categoría de seguridad!",
		ko: "보안 하위 명령어!",
		uk: "Підкоманда для категорії безпеки!",
		de: "Unterbefehle der Sicherheits-Kategorie!",
		it: "Sottocomandi della categoria sicurezza!",
		"pt-BR": "Subcomandos da categoria segurança!",
		pl: "Podkomendy kategorii bezpieczeństwa!"
	},

	options: [
		{
			name: "channel",
			name_localizations: {
				fr: "définir-cannal",
				ja: "channel",
				ru: "channel",
				"es-ES": "channel",
				ko: "channel",
				uk: "channel",
				de: "channel",
				it: "channel",
				"pt-BR": "channel",
				pl: "channel"
			},
			prefixName: "security-channel",

			description:
				"Channel where are been the verification process for new member(s)!",
			description_localizations: {
				fr: "Canal où se déroule le processus de vérification pour les nouveaux membres",
				ja: "新規メンバーの認証プロセスが行われるチャンネル！",
				ru: "Канал для процесса верификации новых участников!",
				"es-ES":
					"Canal donde se realiza el proceso de verificación para nuevos miembros!",
				ko: "새 멤버 인증을 진행할 채널!",
				uk: "Канал для перевірки нових учасників!",
				de: "Kanal für die Verifizierung neuer Mitglieder!",
				it: "Canale per la verifica dei nuovi membri!",
				"pt-BR": "Canal da verificação de novos membros!",
				pl: "Kanał weryfikacji nowych członków!"
			},

			type: ApplicationCommandOptionType.Subcommand,
			options: [
				{
					name: "id",
					type: ApplicationCommandOptionType.Channel,
					channel_types: [ChannelType.GuildText],

					description: "What the channel ?",
					description_localizations: {
						fr: "Quelle est le channel ?",
						ja: "どのチャンネルですか？",
						ru: "Какой канал?",
						"es-ES": "Cual es el canal?",
						ko: "어떤 채널인가요?",
						uk: "Який канал?",
						de: "Welcher Kanal?",
						it: "Quale canale?",
						"pt-BR": "Qual canal?",
						pl: "Który kanał?"
					},

					required: true,

					permission: null
				}
			],

			permission: PermissionFlagsBits.Administrator
		},
		{
			name: "config",
			name_localizations: {
				fr: "statut",
				ja: "config",
				ru: "config",
				"es-ES": "config",
				ko: "config",
				uk: "config",
				de: "config",
				it: "config",
				"pt-BR": "config",
				pl: "config"
			},
			prefixName: "security-config",

			description: "Disable or enable the Security Module feature!",
			description_localizations: {
				fr: "Désactiver ou activer la fonctionnalité du module de sécurité",
				ja: "セキュリティモジュール機能を無効化または有効化！",
				ru: "Отключить или включить модуль безопасности!",
				"es-ES":
					"Deshabilitar o habilitar la función del módulo de seguridad!",
				ko: "보안 모듈 기능을 켜거나 꺼요!",
				uk: "Увімкнути або вимкнути модуль безпеки!",
				de: "Sicherheitsmodul-Funktion aktivieren oder deaktivieren!",
				it: "Attiva o disattiva la funzione del modulo Sicurezza!",
				"pt-BR": "Ative ou desative o recurso do módulo de Segurança!",
				pl: "Włącz lub wyłącz funkcję modułu bezpieczeństwa!"
			},

			type: ApplicationCommandOptionType.Subcommand,
			options: [
				{
					name: "action",
					type: ApplicationCommandOptionType.String,

					description: "What the action you want to do?",
					description_localizations: {
						fr: "Quelle est l'action que vous souhaitez faire ?",
						ja: "実行したいアクションは？",
						ru: "Какое действие вы хотите выполнить?",
						"es-ES": "Cual es la acción que quieres realizar?",
						ko: "어떤 작업을 할까요?",
						uk: "Яку дію ви хочете виконати?",
						de: "Welche Aktion möchtest du ausführen?",
						it: "Quale azione vuoi eseguire?",
						"pt-BR": "Qual ação você quer executar?",
						pl: "Jaką akcję chcesz wykonać?"
					},

					required: true,
					choices: [
						{
							name: "Power On",
							name_localizations: {
								fr: "Activer",
								ja: "power_on",
								ru: "power_on",
								"es-ES": "power_on",
								ko: "켜기",
								uk: "Увімкнути",
								de: "Einschalten",
								it: "Attiva",
								"pt-BR": "Ligar",
								pl: "Włącz"
							},
							value: "on"
						},
						{
							name: "Power Off",
							name_localizations: {
								fr: "Désactiver",
								ja: "power_off",
								ru: "power_off",
								"es-ES": "power_off",
								ko: "끄기",
								uk: "Вимкнути",
								de: "Ausschalten",
								it: "Disattiva",
								"pt-BR": "Desligar",
								pl: "Wyłącz"
							},
							value: "off"
						}
					],

					permission: null
				}
			],

			permission: PermissionFlagsBits.Administrator
		},
		{
			name: "captcha-mode",
			name_localizations: {
				fr: "mode-captcha",
				ja: "captcha-mode",
				ru: "captcha-mode",
				"es-ES": "captcha-mode",
				ko: "captcha-mode",
				uk: "captcha-mode",
				de: "captcha-mode",
				it: "captcha-mode",
				"pt-BR": "captcha-mode",
				pl: "captcha-mode"
			},

			description:
				"Where new members get their captcha: in the channel, or in a private thread each!",
			description_localizations: {
				fr: "Où les nouveaux membres reçoivent leur captcha : dans le salon, ou chacun dans un fil privé",
				ja: "新規メンバーへのキャプチャの表示場所：チャンネル、または個別のプライベートスレッド！",
				ru: "Где новые участники получают капчу: в канале или каждый в приватной ветке!",
				"es-ES":
					"Dónde reciben el captcha los nuevos miembros: en el canal o cada uno en un hilo privado!",
				ko: "새 멤버의 캡차를 채널에 올릴지, 각자의 비공개 스레드에 올릴지 정해요!",
				uk: "Де нові учасники отримують капчу: у каналі чи кожен у приватній гілці!",
				de: "Wo neue Mitglieder ihr Captcha erhalten: im Kanal oder jeweils in einem privaten Thread!",
				it: "Dove i nuovi membri ricevono il captcha: nel canale o ciascuno in un thread privato!",
				"pt-BR":
					"Onde os novos membros recebem o captcha: no canal ou cada um em um tópico privado!",
				pl: "Gdzie nowi członkowie dostają captchę: na kanale czy każdy w prywatnym wątku!"
			},

			type: ApplicationCommandOptionType.Subcommand,
			options: [
				{
					name: "mode",
					type: ApplicationCommandOptionType.String,

					description: "Where should the captchas be posted?",
					description_localizations: {
						fr: "Où faut-il poster les captchas ?",
						ja: "キャプチャをどこに表示しますか？",
						ru: "Где публиковать капчи?",
						"es-ES": "¿Dónde se deben publicar los captchas?",
						ko: "캡차를 어디에 올릴까요?",
						uk: "Де публікувати капчі?",
						de: "Wo sollen die Captchas gepostet werden?",
						it: "Dove devono essere pubblicati i captcha?",
						"pt-BR": "Onde os captchas devem ser publicados?",
						pl: "Gdzie publikować captche?"
					},

					required: true,
					choices: [
						{
							name: "In the channel",
							name_localizations: {
								fr: "Dans le salon",
								ja: "チャンネル内",
								ru: "В канале",
								"es-ES": "En el canal",
								ko: "채널에",
								uk: "У каналі",
								de: "Im Kanal",
								it: "Nel canale",
								"pt-BR": "No canal",
								pl: "Na kanale"
							},
							value: "channel"
						},
						{
							name: "Private thread per member",
							name_localizations: {
								fr: "Un fil privé par membre",
								ja: "メンバーごとのプライベートスレッド",
								ru: "Приватная ветка для каждого",
								"es-ES": "Un hilo privado por miembro",
								ko: "멤버별 비공개 스레드",
								uk: "Приватна гілка для кожного",
								de: "Privater Thread pro Mitglied",
								it: "Un thread privato per membro",
								"pt-BR": "Um tópico privado por membro",
								pl: "Prywatny wątek dla każdego"
							},
							value: "thread"
						}
					],

					permission: null
				}
			],

			permission: PermissionFlagsBits.Administrator
		},
		{
			name: "captcha-timeout",
			name_localizations: {
				fr: "délai-captcha",
				ja: "captcha-timeout",
				ru: "captcha-timeout",
				"es-ES": "captcha-timeout",
				ko: "captcha-timeout",
				uk: "captcha-timeout",
				de: "captcha-timeout",
				it: "captcha-timeout",
				"pt-BR": "captcha-timeout",
				pl: "captcha-timeout"
			},

			description:
				"How many seconds new members get to solve their captcha: 30 to 600, default 150!",
			description_localizations: {
				fr: "Secondes laissées aux nouveaux membres pour résoudre leur captcha : 30 à 600, défaut 150",
				ja: "新規メンバーがキャプチャを解く秒数：30〜600、既定150！",
				ru: "Сколько секунд даётся новым участникам на решение капчи: 30–600, по умолчанию 150",
				"es-ES":
					"Segundos para que los nuevos miembros resuelvan el captcha: 30 a 600, por defecto 150",
				ko: "새 멤버가 캡차를 풀 시간(초): 30~600, 기본값 150!",
				uk: "Скільки секунд новим учасникам дається на капчу: 30–600, за замовчуванням 150",
				de: "Sekunden, die neue Mitglieder für ihr Captcha haben: 30 bis 600, Standard 150!",
				it: "Secondi che i nuovi membri hanno per risolvere il captcha: 30 a 600, predefinito 150",
				"pt-BR":
					"Segundos que os novos membros têm para resolver o captcha: 30 a 600, padrão 150",
				pl: "Ile sekund nowi członkowie mają na rozwiązanie captchy: 30–600, domyślnie 150"
			},

			type: ApplicationCommandOptionType.Subcommand,
			options: [
				{
					name: "seconds",
					type: ApplicationCommandOptionType.Integer,

					description: "Seconds to solve the captcha (30 to 600).",
					description_localizations: {
						fr: "Secondes pour résoudre le captcha (30 à 600).",
						ja: "キャプチャを解く秒数（30〜600）。",
						ru: "Секунды на решение капчи (30–600).",
						"es-ES": "Segundos para resolver el captcha (30 a 600).",
						ko: "캡차를 풀 시간(초, 30~600).",
						uk: "Секунди на розв'язання капчі (30–600).",
						de: "Sekunden zum Lösen des Captchas (30 bis 600).",
						it: "Secondi per risolvere il captcha (30 a 600).",
						"pt-BR": "Segundos para resolver o captcha (30 a 600).",
						pl: "Sekundy na rozwiązanie captchy (30–600)."
					},

					required: true,

					permission: null
				}
			],

			permission: PermissionFlagsBits.Administrator
		},
		{
			name: "role-to-give",
			name_localizations: {
				fr: "role-à-donner",
				ja: "role-to-give",
				ru: "role-to-give",
				"es-ES": "role-to-give",
				ko: "role-to-give",
				uk: "role-to-give",
				de: "role-to-give",
				it: "role-to-give",
				"pt-BR": "role-to-give",
				pl: "role-to-give"
			},

			description:
				"The role that will be given to new member(s) when process to the Captcha verification!",
			description_localizations: {
				fr: "Le rôle qui sera attribué aux nouveaux membre(s) lors du processus de vérification Captcha",
				ja: "キャプチャ認証時に新規メンバーに付与されるロール！",
				ru: "Роль, которая будет выдана новым участникам при прохождении капчи!",
				"es-ES":
					"El rol que se dará a los nuevos miembros cuando pasen la verificación Captcha!",
				ko: "캡차 인증을 통과한 새 멤버에게 지급할 역할!",
				uk: "Роль, яку отримають нові учасники після проходження капчі!",
				de: "Rolle für neue Mitglieder nach der Captcha-Verifizierung!",
				it: "Ruolo assegnato ai nuovi membri dopo la verifica Captcha!",
				"pt-BR":
					"Cargo dado aos novos membros após a verificação Captcha!",
				pl: "Rola nadawana nowym członkom po weryfikacji Captcha!"
			},

			type: ApplicationCommandOptionType.Subcommand,
			options: [
				{
					name: "role",
					type: ApplicationCommandOptionType.Role,

					description: "What the the role ?",
					description_localizations: {
						fr: "Quel est le rôle ?",
						ja: "どのロールですか？",
						ru: "Какая роль?",
						"es-ES": "Cual es el rol?",
						ko: "어떤 역할인가요?",
						uk: "Яка роль?",
						de: "Welche Rolle?",
						it: "Quale ruolo?",
						"pt-BR": "Qual cargo?",
						pl: "Jaka rola?"
					},

					required: true,

					permission: null
				}
			],

			permission: PermissionFlagsBits.Administrator
		},
		{
			name: "role-to-remove",
			name_localizations: {
				fr: "role-à-enlever",
				ja: "role-to-remove",
				ru: "role-to-remove",
				"es-ES": "role-to-remove",
				ko: "role-to-remove",
				uk: "role-to-remove",
				de: "role-to-remove",
				it: "role-to-remove",
				"pt-BR": "role-to-remove",
				pl: "role-to-remove"
			},

			description:
				"The role that will be removed to new member(s) when process to the Captcha verification!",
			description_localizations: {
				fr: "Le rôle qui sera enlevé aux nouveaux membre(s) lors du processus de vérification Captcha",
				ja: "キャプチャ認証時に新規メンバーから削除されるロール！",
				ru: "Роль, которая будет снята с новых участников при прохождении капчи!",
				"es-ES":
					"El rol que se quitará a los nuevos miembros cuando pasen la verificación Captcha!",
				ko: "캡차 인증을 통과한 새 멤버에게서 제거할 역할!",
				uk: "Роль, яку буде знято з нових учасників після проходження капчі!",
				de: "Rolle, die neuen Mitgliedern nach der Captcha-Verifizierung entzogen wird!",
				it: "Ruolo rimosso ai nuovi membri dopo la verifica Captcha!",
				"pt-BR":
					"Cargo removido dos novos membros após a verificação Captcha!",
				pl: "Rola zabierana nowym członkom po weryfikacji Captcha!"
			},

			type: ApplicationCommandOptionType.Subcommand,
			options: [
				{
					name: "role",
					type: ApplicationCommandOptionType.Role,

					description: "What the the role ?",
					description_localizations: {
						fr: "Quel est le rôle ?",
						ja: "どのロールですか？",
						ru: "Какая роль?",
						"es-ES": "Cual es el rol?",
						ko: "어떤 역할인가요?",
						uk: "Яка роль?",
						de: "Welche Rolle?",
						it: "Quale ruolo?",
						"pt-BR": "Qual cargo?",
						pl: "Jaka rola?"
					},

					required: true,

					permission: null
				}
			],

			permission: PermissionFlagsBits.Administrator
		}
	],
	thinking: false,
	category: "security",
	type: ApplicationCommandType.ChatInput,

	permission: null
};
