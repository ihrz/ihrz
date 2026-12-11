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

	description: "Anti-alt verification: setup, panel and decisions",
	description_localizations: {
		fr: "Vérification anti-doubles comptes : configuration, panneau et décisions",
		ja: "サブアカウント対策認証：設定、パネル、判断",
		ru: "Верификация против твинков: настройка, панель и решения",
		"es-ES":
			"Verificación anti-multicuentas: configuración, panel y decisiones",
		ko: "부계정 방지 인증: 설정, 패널, 결정",
		uk: "Верифікація проти твінків: налаштування, панель і рішення",
		de: "Anti-Alt-Verifizierung: Einrichtung, Panel und Entscheidungen",
		it: "Verifica anti-account secondari: configurazione, pannello e decisioni",
		"pt-BR":
			"Verificação contra contas alternativas: configuração, painel e decisões",
		pl: "Weryfikacja przeciw multikontom: konfiguracja, panel i decyzje"
	},

	options: [
		{
			name: "setup",
			name_localizations: {
				fr: "setup",
				ja: "setup",
				ru: "setup",
				"es-ES": "setup",
				ko: "setup",
				uk: "setup",
				de: "setup",
				it: "setup",
				"pt-BR": "setup",
				pl: "setup"
			},
			prefixName: "verify-setup",
			description:
				"Turn on the anti-alt verification and choose what happens to alts",
			description_localizations: {
				fr: "Activer la vérification anti-doubles comptes et choisir le sort des doubles comptes",
				ja: "サブアカウント対策認証を有効にし、サブアカウントへの対応を選ぶ",
				ru: "Включить верификацию против твинков и выбрать, что делать с твинками",
				"es-ES":
					"Activa la verificación anti-multicuentas y elige qué pasa con las multicuentas",
				ko: "부계정 방지 인증을 켜고 부계정을 어떻게 처리할지 정해요",
				uk: "Увімкнути верифікацію проти твінків і вибрати, що робити з твінками",
				de: "Aktiviert die Anti-Alt-Verifizierung und legt fest, was mit Zweitaccounts passiert",
				it: "Attiva la verifica anti-account secondari e scegli cosa succede agli account secondari",
				"pt-BR":
					"Ativa a verificação contra contas alternativas e escolhe o que acontece com elas",
				pl: "Włącza weryfikację przeciw multikontom i ustala, co dzieje się z multikontami"
			},
			type: ApplicationCommandOptionType.Subcommand,
			options: [
				{
					name: "role",
					description: "Role given once verified",
					description_localizations: {
						fr: "Rôle donné une fois vérifié",
						ja: "認証後に付与するロール",
						ru: "Роль, выдаваемая после верификации",
						"es-ES": "Rol que se da al verificarse",
						ko: "인증 후 지급할 역할",
						uk: "Роль, яку видають після верифікації",
						de: "Rolle, die nach der Verifizierung vergeben wird",
						it: "Ruolo assegnato dopo la verifica",
						"pt-BR": "Cargo dado após a verificação",
						pl: "Rola nadawana po weryfikacji"
					},
					type: ApplicationCommandOptionType.Role,
					required: true,
					permission: null
				},
				{
					name: "log-channel",
					description: "Where verifications and alerts are logged",
					description_localizations: {
						fr: "Où les vérifications et les alertes sont enregistrées",
						ja: "認証と警告を記録するチャンネル",
						ru: "Канал для логов верификаций и оповещений",
						"es-ES":
							"Dónde se registran las verificaciones y alertas",
						ko: "인증과 알림을 기록할 채널",
						uk: "Канал для логів верифікацій і сповіщень",
						de: "Wo Verifizierungen und Warnungen protokolliert werden",
						it: "Dove vengono registrate verifiche e segnalazioni",
						"pt-BR":
							"Onde as verificações e alertas são registrados",
						pl: "Gdzie zapisywane są weryfikacje i alerty"
					},
					type: ApplicationCommandOptionType.Channel,
					channel_types: [
						ChannelType.GuildText,
						ChannelType.GuildAnnouncement
					],
					required: false,
					permission: null
				},
				{
					name: "alt-action",
					description:
						"When another account of the server verified from the same connection",
					description_localizations: {
						fr: "Quand un autre compte du serveur s'est vérifié depuis la même connexion",
						ja: "サーバーの別のアカウントが同じ接続から認証済みの場合",
						ru: "Если другой аккаунт сервера прошёл верификацию с того же подключения",
						"es-ES":
							"Si otra cuenta del servidor se verificó desde la misma conexión",
						ko: "서버의 다른 계정이 같은 접속으로 인증한 경우",
						uk: "Якщо інший акаунт сервера пройшов верифікацію з того самого підключення",
						de: "Wenn sich ein anderes Konto des Servers über dieselbe Verbindung verifiziert hat",
						it: "Se un altro account del server si è verificato dalla stessa connessione",
						"pt-BR":
							"Quando outra conta do servidor se verificou pela mesma conexão",
						pl: "Gdy inne konto z serwera zweryfikowało się z tego samego połączenia"
					},
					type: ApplicationCommandOptionType.String,
					choices: [
						{
							name: "Let them in (log only)",
							name_localizations: {
								fr: "Les laisser entrer (logs seulement)",
								ja: "通過させる（ログのみ）",
								ru: "Пропустить (только лог)",
								"es-ES": "Dejarles entrar (solo registro)",
								ko: "입장 허용 (로그만)",
								uk: "Пропустити (лише лог)",
								de: "Reinlassen (nur loggen)",
								it: "Farli entrare (solo log)",
								"pt-BR": "Deixar entrar (só registrar)",
								pl: "Wpuść (tylko log)"
							},
							value: "allow"
						},
						{
							name: "Hold for the staff",
							name_localizations: {
								fr: "Mettre en attente pour le staff",
								ja: "スタッフの判断まで保留",
								ru: "Задержать до решения стаффа",
								"es-ES": "Retener para el staff",
								ko: "스태프 판단까지 보류",
								uk: "Затримати до рішення персоналу",
								de: "Für das Team zurückhalten",
								it: "Trattenere per lo staff",
								"pt-BR": "Reter para a equipe",
								pl: "Wstrzymaj do decyzji staffu"
							},
							value: "hold"
						},
						{
							name: "Kick",
							name_localizations: {
								fr: "Expulser",
								ja: "キック",
								ru: "Выгнать",
								"es-ES": "Expulsar",
								ko: "추방",
								uk: "Вигнати",
								de: "Kicken",
								it: "Espellere",
								"pt-BR": "Expulsar",
								pl: "Wyrzuć"
							},
							value: "kick"
						},
						{
							name: "Ban",
							name_localizations: {
								fr: "Bannir",
								ja: "BAN",
								ru: "Забанить",
								"es-ES": "Banear",
								ko: "차단",
								uk: "Забанити",
								de: "Bannen",
								it: "Bannare",
								"pt-BR": "Banir",
								pl: "Zbanuj"
							},
							value: "ban"
						}
					],
					required: false,
					permission: null
				},
				{
					name: "evasion-action",
					description:
						"When a banned account verified from the same connection",
					description_localizations: {
						fr: "Quand un compte banni s'est vérifié depuis la même connexion",
						ja: "BAN されたアカウントが同じ接続から認証済みの場合",
						ru: "Если забаненный аккаунт проходил верификацию с того же подключения",
						"es-ES":
							"Si una cuenta baneada se verificó desde la misma conexión",
						ko: "차단된 계정이 같은 접속으로 인증한 경우",
						uk: "Якщо забанений акаунт проходив верифікацію з того самого підключення",
						de: "Wenn sich ein gebanntes Konto über dieselbe Verbindung verifiziert hat",
						it: "Se un account bannato si è verificato dalla stessa connessione",
						"pt-BR":
							"Quando uma conta banida se verificou pela mesma conexão",
						pl: "Gdy zbanowane konto zweryfikowało się z tego samego połączenia"
					},
					type: ApplicationCommandOptionType.String,
					choices: [
						{
							name: "Hold for the staff",
							name_localizations: {
								fr: "Mettre en attente pour le staff",
								ja: "スタッフの判断まで保留",
								ru: "Задержать до решения стаффа",
								"es-ES": "Retener para el staff",
								ko: "스태프 판단까지 보류",
								uk: "Затримати до рішення персоналу",
								de: "Für das Team zurückhalten",
								it: "Trattenere per lo staff",
								"pt-BR": "Reter para a equipe",
								pl: "Wstrzymaj do decyzji staffu"
							},
							value: "hold"
						},
						{
							name: "Kick",
							name_localizations: {
								fr: "Expulser",
								ja: "キック",
								ru: "Выгнать",
								"es-ES": "Expulsar",
								ko: "추방",
								uk: "Вигнати",
								de: "Kicken",
								it: "Espellere",
								"pt-BR": "Expulsar",
								pl: "Wyrzuć"
							},
							value: "kick"
						},
						{
							name: "Ban",
							name_localizations: {
								fr: "Bannir",
								ja: "BAN",
								ru: "Забанить",
								"es-ES": "Banear",
								ko: "차단",
								uk: "Забанити",
								de: "Bannen",
								it: "Bannare",
								"pt-BR": "Banir",
								pl: "Zbanuj"
							},
							value: "ban"
						}
					],
					required: false,
					permission: null
				},
				{
					name: "vpn-action",
					description:
						"When someone verifies through a VPN, Tor or a proxy",
					description_localizations: {
						fr: "Quand quelqu'un se vérifie via un VPN, Tor ou un proxy",
						ja: "VPN、Tor またはプロキシ経由で認証した場合",
						ru: "Если кто-то проходит верификацию через VPN, Tor или прокси",
						"es-ES":
							"Si alguien se verifica a través de una VPN, Tor o un proxy",
						ko: "VPN, Tor 또는 프록시로 인증한 경우",
						uk: "Якщо хтось проходить верифікацію через VPN, Tor або проксі",
						de: "Wenn sich jemand über ein VPN, Tor oder einen Proxy verifiziert",
						it: "Se qualcuno si verifica tramite una VPN, Tor o un proxy",
						"pt-BR":
							"Quando alguém se verifica por uma VPN, Tor ou um proxy",
						pl: "Gdy ktoś weryfikuje się przez VPN, Tor lub proxy"
					},
					type: ApplicationCommandOptionType.String,
					choices: [
						{
							name: "Refuse: ask to turn it off",
							name_localizations: {
								fr: "Refuser : demander de le couper",
								ja: "拒否：オフにするよう依頼",
								ru: "Отклонить: попросить отключить",
								"es-ES": "Rechazar: pedir que lo desactive",
								ko: "거부: 끄도록 요청",
								uk: "Відхилити: попросити вимкнути",
								de: "Ablehnen: zum Ausschalten auffordern",
								it: "Rifiutare: chiedere di disattivarlo",
								"pt-BR": "Recusar: pedir para desativar",
								pl: "Odrzuć: poproś o wyłączenie"
							},
							value: "refuse"
						},
						{
							name: "Hold for the staff",
							name_localizations: {
								fr: "Mettre en attente pour le staff",
								ja: "スタッフの判断まで保留",
								ru: "Задержать до решения стаффа",
								"es-ES": "Retener para el staff",
								ko: "스태프 판단까지 보류",
								uk: "Затримати до рішення персоналу",
								de: "Für das Team zurückhalten",
								it: "Trattenere per lo staff",
								"pt-BR": "Reter para a equipe",
								pl: "Wstrzymaj do decyzji staffu"
							},
							value: "hold"
						},
						{
							name: "Let them in (log only)",
							name_localizations: {
								fr: "Les laisser entrer (logs seulement)",
								ja: "通過させる（ログのみ）",
								ru: "Пропустить (только лог)",
								"es-ES": "Dejarles entrar (solo registro)",
								ko: "입장 허용 (로그만)",
								uk: "Пропустити (лише лог)",
								de: "Reinlassen (nur loggen)",
								it: "Farli entrare (solo log)",
								"pt-BR": "Deixar entrar (só registrar)",
								pl: "Wpuść (tylko log)"
							},
							value: "allow"
						}
					],
					required: false,
					permission: null
				},
				{
					name: "remove-role",
					description:
						"Role taken away once verified (an unverified role)",
					description_localizations: {
						fr: "Rôle retiré une fois vérifié (un rôle « non vérifié »)",
						ja: "認証後に外すロール（未認証ロールなど）",
						ru: "Роль, снимаемая после верификации (роль «не верифицирован»)",
						"es-ES":
							"Rol que se quita al verificarse (un rol de no verificado)",
						ko: "인증 후 제거할 역할 (미인증 역할)",
						uk: "Роль, яку знімають після верифікації (роль «не верифікований»)",
						de: "Rolle, die nach der Verifizierung entfernt wird (eine Unverifiziert-Rolle)",
						it: "Ruolo rimosso dopo la verifica (un ruolo «non verificato»)",
						"pt-BR":
							"Cargo removido após a verificação (um cargo de não verificado)",
						pl: "Rola odbierana po weryfikacji (rola „niezweryfikowany”)"
					},
					type: ApplicationCommandOptionType.Role,
					required: false,
					permission: null
				},
				{
					name: "retention",
					description:
						"Days a connection print is kept (30 to 365, default 365)",
					description_localizations: {
						fr: "Jours de conservation de l'empreinte de connexion (30 à 365, 365 par défaut)",
						ja: "接続フィンガープリントの保管日数（30〜365、既定 365）",
						ru: "Сколько дней хранится отпечаток подключения (30–365, по умолчанию 365)",
						"es-ES":
							"Días que se conserva la huella de conexión (30 a 365, 365 por defecto)",
						ko: "접속 지문 보관 일수 (30~365, 기본 365)",
						uk: "Скільки днів зберігається відбиток підключення (30–365, типово 365)",
						de: "Tage, die ein Verbindungs-Fingerabdruck aufbewahrt wird (30 bis 365, Standard 365)",
						it: "Giorni di conservazione dell'impronta di connessione (da 30 a 365, predefinito 365)",
						"pt-BR":
							"Dias que a impressão digital da conexão é guardada (30 a 365, padrão 365)",
						pl: "Ile dni przechowywany jest odcisk połączenia (30–365, domyślnie 365)"
					},
					type: ApplicationCommandOptionType.Integer,
					required: false,
					permission: null
				},
				{
					name: "dm",
					description:
						"DM the member when the staff approve, kick or ban them (on by default)",
					description_localizations: {
						fr: "Prévenir le membre en MP quand le staff l'approuve, l'expulse ou le bannit (activé par défaut)",
						ja: "スタッフが承認・キック・BANしたときにメンバーへDMする(既定でオン)",
						ru: "Писать участнику в ЛС, когда персонал одобряет, исключает или банит его (по умолчанию вкл.)",
						"es-ES":
							"Avisar al miembro por MD cuando el staff lo aprueba, expulsa o banea (activado por defecto)",
						ko: "스태프가 승인, 추방 또는 차단할 때 멤버에게 DM 보내기 (기본값 켜짐)",
						uk: "Писати учаснику в ПП, коли персонал схвалює, виганяє або блокує його (типово увімк.)",
						de: "Dem Mitglied eine DM senden, wenn das Team es bestätigt, kickt oder bannt (standardmäßig an)",
						it: "Avvisa il membro in DM quando lo staff lo approva, espelle o banna (attivo di default)",
						"pt-BR":
							"Avisar o membro por DM quando a equipe aprova, expulsa ou bane (ativado por padrão)",
						pl: "Wysyłaj członkowi PW, gdy ekipa go zatwierdzi, wyrzuci lub zbanuje (domyślnie włączone)"
					},
					type: ApplicationCommandOptionType.Boolean,
					required: false,
					permission: null
				},
				{
					name: "authrestore",
					description: "Also save verified members for AuthRestore",
					description_localizations: {
						fr: "Enregistrer aussi les membres vérifiés pour AuthRestore",
						ja: "認証済みメンバーを AuthRestore にも保存する",
						ru: "Также сохранять верифицированных участников для AuthRestore",
						"es-ES":
							"Guardar también a los miembros verificados para AuthRestore",
						ko: "인증된 멤버를 AuthRestore에도 저장해요",
						uk: "Також зберігати верифікованих учасників для AuthRestore",
						de: "Verifizierte Mitglieder zusätzlich für AuthRestore speichern",
						it: "Salva anche i membri verificati per AuthRestore",
						"pt-BR":
							"Também salvar os membros verificados para o AuthRestore",
						pl: "Zapisuj też zweryfikowanych członków do AuthRestore"
					},
					type: ApplicationCommandOptionType.Boolean,
					required: false,
					permission: null
				},
				{
					name: "enabled",
					description:
						"Turn the verification on or off (on by default)",
					description_localizations: {
						fr: "Activer ou désactiver la vérification (activée par défaut)",
						ja: "認証のオン・オフ（既定はオン）",
						ru: "Включить или выключить верификацию (по умолчанию включена)",
						"es-ES":
							"Activa o desactiva la verificación (activada por defecto)",
						ko: "인증 켜기/끄기 (기본값: 켜짐)",
						uk: "Увімкнути або вимкнути верифікацію (типово увімкнено)",
						de: "Verifizierung ein- oder ausschalten (standardmäßig an)",
						it: "Attiva o disattiva la verifica (attiva di default)",
						"pt-BR":
							"Ativa ou desativa a verificação (ativada por padrão)",
						pl: "Włącz lub wyłącz weryfikację (domyślnie włączona)"
					},
					type: ApplicationCommandOptionType.Boolean,
					required: false,
					permission: null
				}
			],
			permission: PermissionFlagsBits.Administrator
		},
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
			description: "Post the verification panel in a channel",
			description_localizations: {
				fr: "Publier le panneau de vérification dans un salon",
				ja: "認証パネルをチャンネルに投稿する",
				ru: "Опубликовать панель верификации в канале",
				"es-ES": "Publica el panel de verificación en un canal",
				ko: "채널에 인증 패널을 올려요",
				uk: "Опублікувати панель верифікації в каналі",
				de: "Postet das Verifizierungspanel in einem Kanal",
				it: "Pubblica il pannello di verifica in un canale",
				"pt-BR": "Publica o painel de verificação em um canal",
				pl: "Publikuje panel weryfikacji na kanale"
			},
			type: ApplicationCommandOptionType.Subcommand,
			options: [
				{
					name: "channel",
					description: "Channel of the panel (this one by default)",
					description_localizations: {
						fr: "Salon du panneau (celui-ci par défaut)",
						ja: "パネルのチャンネル（既定はこのチャンネル）",
						ru: "Канал для панели (по умолчанию этот)",
						"es-ES": "Canal del panel (este por defecto)",
						ko: "패널 채널 (기본값: 이 채널)",
						uk: "Канал панелі (типово цей)",
						de: "Kanal des Panels (standardmäßig dieser)",
						it: "Canale del pannello (questo di default)",
						"pt-BR": "Canal do painel (este por padrão)",
						pl: "Kanał panelu (domyślnie ten)"
					},
					type: ApplicationCommandOptionType.Channel,
					channel_types: [
						ChannelType.GuildText,
						ChannelType.GuildAnnouncement
					],
					required: false,
					permission: null
				}
			],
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
