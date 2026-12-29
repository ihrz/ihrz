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

import type { LanguageData } from "../../types/languageData.js";

export default {
	// /guildconfig ai-assistant
	guildconfig_ai_assistant_enabled: "Der KI-Assistent von iHorizon ist auf diesem Server jetzt aktiviert.",
	guildconfig_ai_assistant_disabled: "Der KI-Assistent von iHorizon ist auf diesem Server jetzt deaktiviert — er antwortet nicht mehr auf Erwähnungen.",
	// Basic language file for iHorizon Discord Bot
	// de-DE: Deutsch

	// Variable
	var_member: "Mitglieder",
	var_user: "Benutzer",
	var_author: "Autor",
	var_reason: "Grund",
	var_guild: "Gilde",
	var_sanction: "Sanktion",
	var_time: "Zeit",
	var_message: "Nachricht",
	var_no_set: "Nicht gesetzt",
	var_none: "Keine",
	var_roles: "Rollen",
	var_names: "Namen",
	var_text_channel: "Textkanal",
	var_voice_channel: "Sprachkanal",
	var_creator: "Ersteller",
	var_doesnt_have_permissions:
		"Du bist nicht autorisiert, dies zu tun. Du benötigst die {permission} Berechtigung.",
	var_ihorizon: "iHorizon",
	var_developer: "Entwickler",
	var_chance: "Glück",
	var_other: "Andere",
	var_unknown: "Unbekannt",
	var_secure: "Sicher",
	var_unsecure: "Unsicher",
	var_prefix: "Präfix",
	var_slash: "Slash",
	var_discord: "Discord",
	var_network: "Netzwerk",
	var_latency: "Latenz",
	var_bot: "Bot",
	var_true: "Wahr",
	var_false: "Falsch",
	var_enabled: "Aktiviert",
	var_disabled: "Deaktiviert",
	var_yes: "Ja",
	var_no: "Nein",
	var_colour: "Farbe",
	var_length: "Länge",
	var_good: "Gut",
	var_size: "Größe",
	var_level: "Stufe",
	var_add: "Hinzufügen",
	var_remove: "Entfernen",
	var_edit: "Bearbeiten",
	var_confirm: "Bestätigen",
	var_succes: "Erfolg",
	var_page: "Seite",
	var_previous: "Zurück",
	var_next: "Weiter",
	var_permission: "Berechtigung",
	var_usage: "Verwendung",
	var_aliases: "Aliase",
	var_dont_have_perm:
		"Sie haben nicht die erforderlichen Berechtigungen. (Benötigt {perm} Berechtigung)",
	var_bot_missing_perm:
		"Das kann ich hier nicht tun: Mir fehlt die Berechtigung {perm}. Gib sie meiner Rolle und versuche es erneut.",
	var_price: "Preis",
	var_boost: "Boost",
	var_uses: "Verwendungen",
	var_vc_stats: "Sprachstatistiken",
	var_1d: "1 Tag",
	var_7d: "7 Tage",
	var_14d: "14 Tage",
	var_year: "Jahr(e)",
	var_mo: "Monat(e)",
	var_w: "Woche(n)",
	var_d: "Tag(e)",
	var_h: "Stunde(n)",
	var_m: "Minute(n)",
	var_s: "Sekunde(n)",
	var_ms: "Millisekunde(n)",
	var_banned_user: "Gesperrter Benutzer",
	var_no_one_banned: "Niemand ist in diesem Server gesperrt.",
	var_category: "Kategorie",
	var_total: "Gesamt",
	var_online_members: "Online-Mitglied(er)",
	var_boost_level: "Boost-Stufe",
	var_features: "Funktionen",
	var_guild_icon: "Server-Icon",
	var_guild_banner: "Server-Banner",
	var_guild_splash: "Server-Splash",
	var_unknown_guild_name: "Unbekannter Servername",
	var_preview: "Vorschau",
	var_form: "Formular",
	var_original_message: "Ursprüngliche Nachricht",
	var_click_here: "Hier klicken",
	var_s_message: "Nachricht von {nickname}",
	var_source: "Musik von: ",
	var_online_call: "Im Sprachkanal",
	var_online: "Online",
	var_stream: "Streamt",
	var_boosts: "Boosts",
	var_muted: "Stummgeschaltet",
	var_camera: "Kamera aktiviert",

	// Discord-Berechtigungsnamen
	perm_createinstantinvite_name: "Soforteinladung erstellen",
	perm_kickmembers_name: "Mitglieder kicken",
	perm_banmembers_name: "Mitglieder bannen",
	perm_administrator_name: "Administrator",
	perm_managechannels_name: "Kanäle verwalten",
	perm_manageguild_name: "Server verwalten",
	perm_addreactions_name: "Reaktionen hinzufügen",
	perm_viewauditlog_name: "Audit-Log einsehen",
	perm_priorityspeaker_name: "Vorrangiger Sprecher",
	perm_stream_name: "Streamen",
	perm_viewchannel_name: "Kanäle ansehen",
	perm_sendmessages_name: "Nachrichten senden",
	perm_sendttsmessages_name: "TTS-Nachrichten senden",
	perm_managemessages_name: "Nachrichten verwalten",
	perm_embedlinks_name: "Links einbetten",
	perm_attachfiles_name: "Dateien anhängen",
	perm_readmessagehistory_name: "Nachrichtenverlauf lesen",
	perm_mentioneveryone_name: "@everyone erwähnen",
	perm_useexternalemojis_name: "Externe Emojis verwenden",
	perm_viewguildinsights_name: "Server-Einblicke anzeigen",
	perm_connect_name: "Verbinden",
	perm_speak_name: "Sprechen",
	perm_mutemembers_name: "Mitglieder stummschalten",
	perm_deafenmembers_name: "Mitglieder taubschalten",
	perm_movemembers_name: "Mitglieder verschieben",
	perm_usevad_name: "Sprachaktivierung nutzen",
	perm_changenickname_name: "Nickname ändern",
	perm_managenicknames_name: "Nicknamen verwalten",
	perm_manageroles_name: "Rollen verwalten",
	perm_managewebhooks_name: "Webhooks verwalten",
	perm_manageemojisandstickers_name: "Emojis und Sticker verwalten",
	perm_manageguildexpressions_name: "Server-Ausdrücke verwalten",
	perm_useapplicationcommands_name: "Anwendungsbefehle verwenden",
	perm_requesttospeak_name: "Reden anfragen",
	perm_manageevents_name: "Events verwalten",
	perm_managethreads_name: "Threads verwalten",
	perm_createpublicthreads_name: "Öffentliche Threads erstellen",
	perm_createprivatethreads_name: "Private Threads erstellen",
	perm_useexternalstickers_name: "Externe Sticker verwenden",
	perm_sendmessagesinthreads_name: "Nachrichten in Threads senden",
	perm_useembeddedactivities_name: "Eingebettete Aktivitäten nutzen",
	perm_moderatemembers_name: "Mitglieder moderieren",
	perm_viewcreatormonetizationanalytics_name:
		"Monetarisierungsanalysen anzeigen",
	perm_usesoundboard_name: "Soundboard verwenden",
	perm_createguildexpressions_name: "Server-Ausdrücke erstellen",
	perm_createevents_name: "Events erstellen",
	perm_useexternalsounds_name: "Externe Sounds verwenden",
	perm_sendvoicemessages_name: "Sprachnachrichten senden",
	perm_sendpolls_name: "Umfragen senden",
	perm_useexternalapps_name: "Externe Apps verwenden",

	// Ticket commands
	// /add, /close, /delete, /sethereticket, /open, /remove, /transript, /disableticket
	ticket_disabled_command:
		"Sie können diesen Befehl nicht verwenden, da ein Administrator die Ticket-Befehle deaktiviert hat!",

	// /add
	add_disabled_command:
		"Sie können diesen Befehl nicht verwenden, da ein Administrator die Ticket-Befehle deaktiviert hat!",
	add_command_work:
		"${memberTag} wurde erfolgreich zu Ihrem Ticket hinzugefügt!",
	add_command_error:
		"Es ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut!",

	// /close
	close_disabled_command:
		"Sie können diesen Befehl nicht verwenden, da ein Administrator die Ticket-Befehle deaktiviert hat!",
	close_title_sourcebin: "Ticket-Transkript von iHorizon",
	close_description_sourcebin: " ",
	close_error_command:
		"Es ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut!",
	close_command_work_channel:
		"Sie haben Ihr Ticket geschlossen. iHorizon hat Ihnen das Transkript gesendet.",
	close_command_work_notify_channel:
		"Das Ticket wurde erfolgreich geschlossen!",
	close_command_error:
		"Es ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut!",
	close_not_in_ticket:
		"Sie können diesen Befehl außerhalb eines Ticket-Kanals nicht verwenden!",

	// /delete
	delete_disabled_command:
		"Sie können diesen Befehl nicht verwenden, da ein Administrator die Ticket-Befehle deaktiviert hat!",
	delete_not_in_ticket:
		"Sie können diesen Befehl außerhalb eines Ticket-Kanals nicht verwenden!",
	ticket_deleted:
		"Das Ticket ${ticketOwnerMention} wurde von <@${deletedByUserId}> gelöscht. Hier ist das Transkript:",

	// /sethereticket
	sethereticket_panel_select_embed_desc:
		"# Panelname\n```${panelName}```\n{msg}\n\n## Kategorie\n```{category}```\n",

	// /open
	open_disabled_command:
		"Du kannst diesen Befehl nicht verwenden, da ein Administrator die Ticket-Befehle deaktiviert hat!",
	open_command_work: "${channel} erfolgreich wieder geöffnet",
	open_command_error:
		"Es ist ein Fehler aufgetreten, bitte versuche es erneut!",
	open_not_in_ticket:
		"Du kannst diesen Befehl außerhalb eines Ticket-Kanals nicht verwenden!",

	// /remove
	remove_disabled_command:
		"Du kannst diesen Befehl nicht verwenden, da ein Administrator die Ticket-Befehle deaktiviert hat!",
	remove_not_in_ticket:
		"Du kannst diesen Befehl außerhalb eines Ticket-Kanals nicht verwenden!",
	remove_command_error:
		"Es ist ein Fehler aufgetreten, bitte versuche es erneut!",
	remove_command_work: "${memberTag} erfolgreich aus deinem Ticket entfernt!",

	// /transcript
	transript_disabled_command:
		"Du kannst diesen Befehl nicht verwenden, da ein Administrator die Ticket-Befehle deaktiviert hat!",
	transript_name_sourcebin: " ",
	transript_title_sourcebin: "Ticket Chat-Protokoll für ${channelName}",
	transript_command_error:
		"Es ist ein Fehler aufgetreten, bitte versuche es erneut!",
	transript_command_work:
		"Hier ist das Protokoll des Tickets. iHorizon hat dir eine Kopie seines Inhalts gesendet.",
	transript_not_in_ticket:
		"Du kannst diesen Befehl außerhalb eines Ticket-Kanals nicht verwenden!",

	// /disableticket
	disableticket_not_admin:
		":x: | Sie müssen Administrator dieses Servers sein, um diesen Befehl auszuführen!",
	disableticket_logs_embed_title_disable: "Deaktiviere-Ticket-Logs",
	disableticket_logs_embed_description_disable:
		"<@${authorId}> hat die Ticket-Befehle deaktiviert!",
	disableticket_command_work_disable:
		"Sie haben erfolgreich die Ticket-Befehle deaktiviert!",
	disableticket_logs_embed_title_enable: "Aktiviere-Ticket-Logs",
	disableticket_logs_embed_description_enable:
		"<@${authorId}> hat die Ticket-Befehle aktiviert!",
	disableticket_command_work_enable:
		"Sie haben erfolgreich die Ticket-Befehle aktiviert!",

	// /setticketcategory
	setticketcategory_not_admin:
		":x: | Sie müssen ein Administrator dieses Servers sein, um diesen Befehl anzufordern!",
	setticketcategory_disabled_command:
		"Sie können diesen Befehl nicht verwenden, da ein Administrator die Ticket-Befehle deaktiviert hat!",
	setticketcategory_not_a_category:
		"Der angegebene Kanal ist keine Kategorie, bitte versuchen Sie es erneut.",
	setticketcategory_command_work:
		"<@${authorId}>, Sie haben die Kategorie für den Ticket-Kanal auf `${categoryName}` festgelegt!",

	// /ticket log-channel
	ticket_logchannel_embed_title: "Ticket-Logs-Kanal",
	ticket_logchannel_embed_desc:
		"${author}, du hast den Ticket-Modul-Logs-Kanal auf ${channel} gesetzt!",

	// /ticket panel
	ticket_panel_default_placeholder:
		"Wähle eine Kategorie, um ein Ticket zu öffnen",
	ticket_panel_embed_title: "Ticket-Panel #",
	ticket_panel_embed_desc:
		"Passe ein Ticket-Embed mit spezifischen Optionen an",
	ticket_panel_saved_conf: "💾 Gespeicherte Konfiguration",
	ticket_panel_related_embed: "🕸️ Zugehöriges Embed",
	ticket_panel_role_to_ping: "📌 Zu pingende Rolle",
	ticket_panel_ping_user: "📎 Benutzer pingen",
	ticket_panel_placeholder: "🏷️ Platzhalter",
	ticket_panel_category: "📤 Kategorie",
	ticket_panel_option_fields: "📔 Optionsfelder",
	ticket_panel_form: "📝 Formular",
	ticket_panel_panel_placeholder: "Optionen auswählen",
	ticket_panel_panel_1_label: "Aktuelle Konfiguration speichern",
	ticket_panel_panel_2_label: "Vorschau anzeigen",
	ticket_panel_panel_3_label: "Aktuelles zugehöriges Embed ändern",
	ticket_panel_panel_4_label: "Rolle zum Pingen hinzufügen/entfernen",
	ticket_panel_panel_5_label: "Platzhalter ändern",
	ticket_panel_panel_6_label: "Kategorie ändern",
	ticket_panel_panel_7_label: "Benutzer-Ping ändern",
	ticket_panel_panel_8_label: "Optionsfelder hinzufügen/entfernen",
	ticket_panel_panel_9_label: "Formular ändern",
	ticket_panel_button_send: "Embed senden",
	ticket_panel_change_category_channelSelect_placeholder:
		"Kategorie auswählen",
	ticket_panel_select_channel_to_send:
		"Wähle einen Kanal zum Senden des Embeds",
	ticket_panel_change_placeholder_modal_title: "Platzhalter ändern",
	ticket_panel_change_placeholder_modal_placeholder: "Neuer Platzhalter",
	ticket_panel_need_save_config:
		"Du musst die aktuelle Konfiguration speichern, bevor du das Embed sendest",
	ticket_panel_need_1_option:
		"Du brauchst mindestens eine Option, um das Embed zu senden",
	ticket_panel_related_embed_dont_exist:
		"Das zugehörige Embed existiert nicht",
	ticket_panel_channel_error:
		"Der Kanal existiert nicht oder ich habe keine Berechtigung, dort Nachrichten zu senden",
	ticket_panel_embed_been_send: "Das Embed wurde an den Kanal gesendet",
	ticket_panel_successfully_saved:
		"Die Konfiguration wurde erfolgreich gespeichert",
	ticket_panel_change_role_roleSelect_placeholder: "Rolle auswählen",
	ticket_panel_change_role_interaction_content:
		"Wähle eine Rolle aus, die beim Öffnen eines Tickets gepingt werden soll",
	ticket_panel_change_embed_modal_title: "Zugehöriges Embed ändern",
	ticket_panel_change_embed_modal_placeholder: "Embed-ID",
	ticket_panel_change_embed_dont_exist: "Das Embed existiert nicht",
	ticket_panel_change_option_select_placeholder: "Option auswählen",
	ticket_panel_change_option_select_1_label: "Neues Optionsfeld hinzufügen",
	ticket_panel_change_option_select_2_label: "Optionsfeld entfernen",
	ticket_panel_change_option_interaction_content:
		"Wähle eine Option zum Hinzufügen oder Entfernen von Optionsfeldern",
	ticket_panel_add_option_max_10:
		"Du kannst nicht mehr als 10 Optionsfelder hinzufügen",
	ticket_panel_add_option_modal_title: "Optionsfeld hinzufügen",
	ticket_panel_add_option_modal_field1_label: "Name",
	ticket_panel_add_option_modal_field2_label: "Beschreibung",
	ticket_panel_add_option_modal_field3_label: "Emoji",
	ticket_panel_remove_option_empty:
		"Es gibt keine Optionsfelder zum Entfernen",
	ticket_panel_remove_option_select_placeholder:
		"Wähle eine Option zum Entfernen",
	ticket_panel_rempve_option_interaction_content:
		"Wähle eine Option zum Entfernen",
	ticket_panel_change_form_select_placeholder_1: "Formularfeld hinzufügen",
	ticket_panel_change_form_select_placeholder_2: "Formularfeld entfernen",
	ticket_panel_change_form_interaction_content:
		"Wähle eine Option zum Hinzufügen oder Entfernen von Formularfeldern",
	ticket_panel_add_form_max_3:
		"Du kannst nicht mehr als 3 Formularfelder hinzufügen",
	ticket_panel_add_form_modal_title: "Formularfeld hinzufügen",
	ticket_panel_add_form_modal_field1_label: "Fragentitel",
	ticket_panel_add_form_modal_field2_label: "Fragen-Platzhalter",
	ticket_panel_preview_message: "Vorschau des Ticket-Panels",
	ticket_panel_option_change_category:
		"Wählen Sie eine Option, um die Kategorie zu ändern",
	ticket_panel_panel_10_label: "Kategorie für eine spezifische Option ändern",
	ticket_panel_channel_panel_embed_id: "Ticket-Kanal-Embed-ID",
	ticket_panel_panel_11_label: "Ticket-Kanal-Embed-Panel ändern",
	ticket_panel_select_user: "Menü zum Hinzufügen von Mitgliedern zum Ticket",
	ticket_panel_button_delete: "Schaltfläche zum Löschen des Tickets",
	ticket_panel_button_transcript:
		"Schaltfläche zum Erstellen eines Transkripts",
	ticket_panel_panel_12_label:
		"Menü zum Hinzufügen/Entfernen von Mitgliedern im Ticket anzeigen",
	ticket_panel_panel_13_label:
		"Schaltfläche zum Löschen eines Tickets anzeigen",
	ticket_panel_panel_14_label: "Schaltfläche für das Transkript anzeigen",
	ticket_panel_tip_about_variable1:
		"${emoji_VC_OpenChat} **Wussten Sie schon?** Wenn Sie `/utils embed` verwenden, um ein Embed zu erstellen, können Sie die Variable **`{category}`** einfügen, die durch die vom Benutzer gewählte Kategorie ersetzt wird.",
	ticket_panel_no_question_to_delete: "Keine Frage zum Löschen vorhanden.",
	ticket_panel_chose_a_question: "Wähle eine Frage",
	ticket_panel_select_question_to_delete: "Wähle eine Frage zum Löschen aus.",
	ticket_panel_panel_15_label: "Embed pro Option konfigurieren",
	ticket_panel_panel_16_label: "Formular pro Option konfigurieren",
	ticket_panel_panel_17_label:
		"Konfiguriere Rollen, die pro Option erwähnt werden sollen",
	ticket_panel_mode: "⚙️ Modus",
	ticket_panel_mode_simple: "Einfach",
	ticket_panel_mode_advanced: "Erweitert",
	ticket_panel_mode_simple_desc:
		"Ein Button öffnet ein Ticket, ohne Auswahl oder Fragen.",
	ticket_panel_mode_advanced_desc:
		"Ein Menü mit Optionen, Einstellungen pro Option und Formularen.",
	ticket_panel_panel_18_label: "Modus wechseln (einfach / erweitert)",
	ticket_panel_panel_19_label: "Ticket-Typ (Kanal / Thread)",
	ticket_panel_panel_20_label: "Kanal der Threads",
	ticket_panel_panel_21_label: "Kanal der Threads einer Option",
	ticket_panel_ticket_type: "🧵 Ticket-Typ:",
	ticket_panel_ticket_type_channel: "ein Kanal pro Ticket",
	ticket_panel_ticket_type_thread: "ein privater Thread pro Ticket",
	ticket_panel_thread_channel: "🧵 Kanal der Threads",
	ticket_panel_thread_channel_default: "Der Kanal des Panels",
	ticket_panel_thread_channel_placeholder:
		"Wähle den Kanal, in dem die Ticket-Threads geöffnet werden",
	ticket_panel_section_where: "📍 Wo Tickets geöffnet werden",
	ticket_panel_section_who: "👥 Wer jedes Ticket sieht",
	ticket_panel_section_notify: "🔔 Beim Öffnen",
	ticket_panel_section_inside: "🧩 Im Ticket",
	ticket_panel_who_author: "Das Mitglied, das es öffnet",
	ticket_panel_who_channel_category:
		"Wer die Kategorie ${category} sieht: Das Ticket übernimmt ihre Berechtigungen",
	ticket_panel_who_channel_nocategory:
		"Nur Administratoren: Ohne Kategorie ist das Ticket nur für das Mitglied offen",
	ticket_panel_who_thread_added:
		"**Zum Thread hinzugefügt (Team):** ${roles} · ${count} Mitglieder",
	ticket_panel_who_thread_added_later:
		"**Zum Thread hinzugefügt (Team):** ${roles} und die Rollen, die im Kanal des Panels Threads verwalten (beim Senden geprüft)",
	ticket_panel_who_thread_managers:
		"**Können es auch öffnen:** wer „Threads verwalten“ in ${channel} hat, Administratoren eingeschlossen",
	ticket_panel_ping_note_thread:
		"Beim Öffnen erwähnt und zum Thread hinzugefügt.",
	ticket_panel_ping_note_channel:
		"Nur erwähnt: Sie sehen das Ticket, wenn sie die Kategorie sehen.",
	ticket_thread_hub_title: "🎫 Tickets",
	ticket_thread_hub_desc:
		"Die Tickets dieses Kanals sind private Threads: Nur ihre Mitglieder und das Team sehen sie. Klicke, um deine zu sehen.",
	ticket_thread_hub_button: "Tickets ansehen",
	ticket_thread_summary_title: "Tickets in ${channel} · ${count}",
	ticket_thread_summary_empty:
		"Hier gibt es kein Ticket, das du sehen kannst.",
	ticket_thread_summary_open: "🟢 offen",
	ticket_thread_summary_closed: "🔒 geschlossen",
	ticket_thread_summary_line:
		"-# von ${author} · 💬 ${messages} Nachrichten · letzte Nachricht ${last}",
	ticket_thread_summary_more: "und ${count} weitere…",
	ticket_thread_summary_members: "👥 ${members}",
	ticket_panel_thread_no_staff:
		"⚠️ Niemand vom Team wird zu den Threads hinzugefügt: Gib einer Team-Rolle „Threads verwalten“ in ${channel} oder füge den zu pingenden Rollen Mitglieder hinzu.",
	ticket_panel_thread_no_managers:
		"⚠️ Niemand kann Threads in ${channel} verwalten (keine Rolle mit „Threads verwalten“, kein Administrator): Nur der Serverbesitzer sieht alle Ticket-Threads.",
	ticket_panel_option_change_thread_channel:
		"Wähle eine Option, um den Kanal ihrer Threads zu ändern",
	ticket_thread_parent_missing:
		"Der Kanal der Ticket-Threads dieses Panels existiert nicht mehr oder ist kein Textkanal: Bitte einen Administrator, ihn in `/ticket panel` zu ändern.",
	ticket_thread_bot_missing_perms:
		"Ich kann in ${channel} keine Ticket-Threads öffnen: Mir fehlt dort ${permissions}.",
	ticket_open_failed:
		"Dein Ticket konnte nicht geöffnet werden. Versuche es gleich noch einmal oder sag dem Team Bescheid.",
	ticket_panel_simple_default_title: "Support",
	ticket_panel_simple_default_desc:
		"Brauchst du Hilfe? Klicke auf den Button unten, um ein Ticket zu öffnen.",
	ticket_panel_manage_form_title:
		"Formular verwalten für Option: **${optionName}**",
	ticket_panel_change_embed_options:
		"Wähle eine Option, um die Embed-ID des Kanal-Panels zu ändern.",
	ticket_panel_change_embed_options_null:
		"Es gibt keine Optionen zum Bearbeiten der Kanal-Panel-Embed-ID.",
	ticket_panel_change_embed_options_chose:
		"Wähle die Kategorie, um die Kanal-Panel-ID zu ändern.",
	ticket_panel_add_a_question: "Frage hinzufügen",
	ticket_panel_remove_a_question: "Frage löschen",
	ticket_panel_option_invalid: "❌ Ungültige Option.",
	ticket_panel_chose_option_to_form:
		"Wähle eine Option, um ihr Formular zu konfigurieren.",
	var_chose_option: "Wähle eine Option",
	ticket_panel_saved_and_sended_panel:
		"Das Ticket-Panel #${panelCode} wurde erfolgreich in ${channel} gesendet. Bitte bewahre den Code auf, falls du das Panel ändern musst.",
	var_title: "Titel",
	var_action: "Aktion",

	// /ticket rename
	ticket_rename_ok: "Ticket-Kanal wurde umbenannt!",
	ticket_rename_error: "Fehler beim Umbenennen des Textkanals.",

	// /ticket unlink
	ticket_unlink_command_ok:
		"${emoji_Yes} | **Der Kanal wurde vom Ticket-Modul getrennt.**",
	ticket_unlink_panel_edited_content:
		"Dieser Kanal war ein altes Ticket. Der Benutzer {user} hat diesen Kanal getrennt.",

	// /ticket remind
	ticket_remind_embed_title: "Oh-oh! Ticket-Erinnerung",
	ticket_remind_embed_desc:
		"Du bist nicht sehr aktiv, das ist kein Problem, aber dein Ticket wird noch bearbeitet! Komm vorbei und antworte!",
	ticket_remind_embed_fields_1_name: "Letzte Antwort",
	ticket_remind_command_ok:
		"Ich habe dem Benutzer eine Erinnerungsnachricht gesendet.",
	var_never: "Nie",
	// /ticket remind, the member menu, panels
	ticket_remind_no_reply_yet: "Noch keine Antwort",
	ticket_select_user_not_author:
		"Nur der Ersteller dieses Tickets kann mit diesem Menü seine Mitglieder auswählen. Das Team kann `/ticket add-member` und `/ticket remove-member` verwenden.",
	ticket_panel_no_longer_exists:
		"Dieses Ticket-Panel existiert nicht mehr. Bitte das Team des Servers, ein neues zu veröffentlichen.",
	ticket_panel_limit_reached:
		"Dieser Server hat bereits ${panelCount} Ticket-Panels, das Maximum. Lösche eines, bevor du ein neues erstellst.",

	// Ranks commands
	// /xp, /setxpchannels, /disablexp

	// /disablexp
	disablexp_not_admin:
		":x: | Sie müssen Administrator dieses Servers sein, um diesen Befehl auszuführen!",
	disablexp_logs_embed_title_disable: "Deaktiviere-XP-Logs",
	disablexp_logs_embed_description_disable:
		"<@${authorId}> hat XP deaktiviert!",
	disablexp_command_work_disable:
		"Sie haben erfolgreich die Leveling-Nachrichten (XP) deaktiviert!",
	disablexp_logs_embed_title_enable: "Aktiviere-XP-Logs",
	disablexp_logs_embed_description_enable: "<@${authorId}> hat XP aktiviert!",
	disablexp_command_work_enable:
		"Sie haben erfolgreich die Leveling-Nachrichten (XP) aktiviert!",
	disablexp_command_work_disable_entierly:
		"Sie haben das Ränge-Modul erfolgreich deaktiviert! (Keine weiteren Beiträge und Benutzer steigen nicht auf)",

	// /setxpchannels
	setxpchannels_not_admin:
		":x: | Sie müssen ein Administrator dieses Servers sein, um diesen Befehl auszuführen!",
	setxpchannels_logs_embed_title_disable: "SetXpChannels Protokolle",
	setxpchannels_logs_embed_description_disable:
		"<@${authorId}> deaktivieren die benutzerdefinierten XP-Kanäle. Ich setze die Standardeinstellungen...",
	setxpchannels_already_disabled_disable:
		"Die benutzerdefinierten XP-Kanäle sind bereits deaktiviert!",
	setxpchannels_command_work_disable:
		"Sie haben den benutzerdefinierten XP-Kanal erfolgreich deaktiviert!",
	setxpchannels_command_error_disable:
		"Fehler: fehlende Berechtigungen oder Kanal existiert nicht",
	setxpchannels_logs_embed_title_enable: "SetXpChannels Protokolle",
	setxpchannels_logs_embed_description_enable:
		"<@${authorId}> setzen die benutzerdefinierten XP-Kanäle auf: <#${argsid}>",
	setxpchannels_valid_channel_message:
		"Sie müssen einen gültigen Kanal für Ihre Konfiguration angeben.",
	setxpchannels_already_with_this_config:
		"Die benutzerdefinierten XP-Kanäle sind bereits mit dieser Kanal-ID konfiguriert!",
	setxpchannels_confirmation_message:
		"**Benutzerdefinierter XP-Kanal hier festgelegt!**",
	setxpchannels_command_work_enable:
		"Sie haben den benutzerdefinierten XP-Kanal erfolgreich auf <#${argsid}> festgelegt!",
	setxpchannels_command_error_enable:
		"Fehler: fehlende Berechtigungen oder Kanal existiert nicht",

	// /level
	level_embed_title: "__**XP Level**__: `${userUsername}`",
	level_embed_fields1_name: ":arrow_up:・__Levels:__",
	level_embed_fields1_value: "`${currentxp}/${xpNeeded}`",
	level_embed_fields2_name: ":money_with_wings:・__Erfahrung:__",
	level_embed_fields2_value: "`${level}`",
	level_embed_description:
		"`${expNeededForLevelUp}` **Erfahrungspunkte benötigt für das nächste Level!**",
	level_xp_needed_for_new_level: "XP bis zum nächsten Level:",
	level_xp_total: "Gesamt-XP:",

	// /ranks leaderboard
	ranks_leaderboard_top_txt: "Top #${i}",
	ranks_leaderboard_top_txt_raw: "Top #${i} ${rawText}\n",
	ranks_leaderboard_txt_text:
		"👤 ${user} `(${userGlobalName})`\n⭐ ➥ **Level**: `${level}`\n🔱 ➥ **XP Gesamt**: `${xpTotal}`",
	ranks_leaderboard_embed_title: "🏆 Server-Bestenliste der Legenden",
	ranks_leaderboard_embed_footer:
		"Seite ${cPage} von ${totalPages} • Sortiert nach Gesamt-XP",

	// /ranks ignore-channels
	ranks_ignorechannels_embed_title: "Ranks Modulkonfigurationen",
	ranks_ignorechannels_embed_desc:
		"Wenn neue Nachrichten in einem dieser Kanäle gesendet werden, ignoriert das Ranks Modul sie.",

	// /ranks set-message
	ranksSetMessage_not_admin:
		":x: | Sie müssen ein Administrator dieses Servers sein, um diesen Befehl anzufordern!",
	ranksSetMessage_help_embed_title: "/ranks set-message Hilfe !",
	ranksSetMessage_help_embed_description: "/ranks set-message",
	ranksSetMessage_help_embed_fields_name: "Wie zu verwenden?",
	ranksSetMessage_logs_embed_title_on_enable: "RanksSetMessage Logs",
	ranksSetMessage_logs_embed_description_on_enable:
		"<@${authorId}> hat die Ränge-Nachricht gesetzt!",
	ranksSetMessage_command_work_on_enable:
		"${emoji_GreenTick} | Ränge-Nachricht erfolgreich gesetzt.",
	ranksSetMessage_logs_embed_title_on_disable: "RanksSetMessage Logs",
	ranksSetMessage_logs_embed_description_on_disable:
		"<@${authorId}> hat die Ränge-Nachricht gelöscht!",
	ranksSetMessage_command_work_on_disable:
		"${emoji_Yes} | Benutzerdefinierte Ränge-Nachricht erfolgreich gelöscht.",
	ranksSetMessage_command_work_ls: "Die Ränge-Nachricht ist:",
	ranksSetMessage_help_embed_fields_custom_name:
		"Benutzerdefinierte Nachricht",
	ranksSetMessage_help_embed_fields_custom_name_empy: "Nicht gesetzt!",
	ranksSetMessage_help_embed_fields_default_name_empy: "Standardnachricht",
	ranksSetMessage_help_embed_desc:
		"{memberUsername} => Der Benutzername des Mitglieds\n{memberMention} => Das Mitglied erwähnen\n{memberCount} => Anzahl der Gildenmitglieder\n{guildName} => Der Name der Gilde\n{createdAt} => Kontenerstellungsdatum im Format tt/mm/jjjj\n{xpLevel} => XP-Level des Benutzers\n{accountCreationTimestamp} => Zeitstempel der Kontoerstellung",
	ranksSetMessage_button_set_name: "Nachricht setzen",
	ranksSetMessage_buttom_del_name: "Standardnachricht",
	ranksSetMessage_awaiting_response:
		"Schreiben Sie die neue benutzerdefinierte Ränge-Nachricht.",
	ranksSetMessage_embed_fields_xpmessage: "Ränge-Nachricht",

	// /ranks ranks-ureset
	reset_uranks_are_you_sure:
		"**Sind Sie sich wirklich sicher, dass Sie alle Rangdaten löschen möchten?\nDiese Aktion ist dauerhaft und kann nicht rückgängig gemacht werden.**\n**Diese Aktion ist zerstörerisch!!**",
	reset_uranks_logs_embed_title:
		"Protokolle des Rangmoduls (GEFÄHRLICHE AKTION)",
	reset_uranks_logs_embed_desc:
		"${author} hat alle Rangdaten für ${user} gelöscht!",

	// /ranks config
	ranks_config_embed_title: "🏆 Rangrollen-Konfiguration",
	ranks_config_embed_desc:
		"Passen Sie die rollenbasierten Belohnungen Ihres Servers an!",
	ranks_config_autofields_name: "🌟 Stufe ${level}",
	ranks_config_autofields_value:
		"Rolle: <@&${roleId}>\n🔓 Freigeschaltet bei Stufe ${level}",
	ranks_config_nofields_name: "🚫 Keine Rollen konfiguriert",
	ranks_config_nofields_value:
		"Richten Sie Rangrollen ein, um aktive Mitglieder zu belohnen!",
	ranks_config_help_footer:
		"Seite ${currentPage} von ${totalPage} • Gesamtränge: ${totalRanks}",
	ranks_config_btn_add_name: "Rolle hinzufügen",
	ranks_config_btn_remove_name: "Rolle entfernen",
	ranks_config_add_max_roles:
		"Die maximale Anzahl von Rangrollen (25) wurde erreicht.",
	ranks_config_add_role_menu_placeholder: "Wählen Sie eine Rolle",
	ranks_config_awaiting1_response:
		"Wählen Sie die Rolle, die Sie einer bestimmten Stufe zuweisen möchten.",
	ranks_config_add_modal_title: "Stufe für Rolle festlegen",
	ranks_config_add_modal_fields1_placeholder: "Stufenanforderung",
	ranks_config_add_invalid_level:
		"Ungültige Stufe! Bitte geben Sie eine positive Zahl ein.",
	ranks_config_add_invalid_role:
		"Die Rolle {role} existiert bereits. Eine Rolle kann nur einer Stufe zugewiesen werden.",
	ranks_config_add_command_work:
		"Rolle ${selectedRole} für Stufe ${level} hinzugefügt!",
	ranks_config_add_command_warn:
		"# WARN ⚠️ Warnung: Die Rolle ${selectedRole} hat folgende sensible Berechtigungen:\n\n${_}",
	ranks_config_remove_no_rank:
		"Es sind keine Rangrollen konfiguriert, die entfernt werden können.",
	ranks_config_var_level: "Stufe {level}",
	ranks_config_remove_string_menu_desc: "Rolle auf Stufe ${level} entfernen",
	ranks_config_remove_string_menu1_placeholder:
		"Wählen Sie eine Rolle zum Entfernen",
	ranks_config_remove_awaiting_response:
		"Wählen Sie die Rolle, die Sie entfernen möchten.",
	ranks_config_remove_command_work:
		"Rolle für Stufe ${levelToRemove} wurde entfernt!",

	// Owner commands
	// /owner, /unowner, /blacklist, /unblacklist

	// /owner
	owner_not_owner:
		"Sie sind nicht der Eigentümer von iHorizon Projects. Sie können diesen Befehl nicht verwenden.",
	owner_already_owner: "Dieser Benutzer ist bereits Eigentümer!",
	owner_is_now_owner:
		"${memberUsername} ist jetzt Eigentümer von iHorizon Projects",

	// /unowner
	unowner_not_owner:
		"Sie sind nicht der Eigentümer von iHorizon Projects. Sie können diesen Befehl nicht verwenden.",
	unowner_cant_unowner_creator:
		"Es ist nicht möglich, ihn zu entfernen, da er der iHorizon Projects-Ersteller ist.",
	unowner_command_work: "${memberUsername} ist nicht mehr Eigentümer",

	// /blacklist
	blacklist_not_owner:
		"Du bist nicht der Besitzer von iHorizon Projects. Du kannst diesen Befehl nicht verwenden.",
	blacklist_bot_lol: "Ich kann mich nicht selbst auf die Blacklist setzen x)",
	blacklist_cant_blacklist_owner:
		"Nur die iHorizon-Entwickler können einen Bot-Besitzer auf die Blacklist setzen.",
	blacklist_command_work: "${memberUsername} steht jetzt auf der Blacklist",
	blacklist_blacklisted_but_can_ban_him:
		"${emoji_No} Steht jetzt auf der Blacklist. Kann dieses Mitglied hier nicht bannen, fehlende Berechtigungen?",
	blacklist_already_blacklisted:
		"${memberUsername} steht bereits auf der Blacklist!",
	blacklist_no_one_blacklist:
		"${emoji_No} Niemand auf der schwarzen Liste gefunden!",
	blacklist_var_no_reason: "Kein Grund gefunden",
	blacklist_embed_title: "Schwarze Liste - Seite ${page}",
	blacklist_command_work_shard:
		"✅ ${username} wurde auf **${totalSuccess}** Server(n) über alle Shards hinweg gebannt (`{score}`)",

	// /unblacklist
	unblacklist_not_owner:
		"Du bist nicht der Besitzer von iHorizon Projects. Du kannst diesen Befehl nicht verwenden.",
	unblacklist_command_work:
		"<@${memberId}> steht nicht mehr auf der Blacklist",
	unblacklist_not_blacklisted: "<@${memberId}> stand nicht auf der Blacklist",
	unblacklist_unblacklisted_but_can_unban_him:
		"${emoji_No} Ist jetzt nicht mehr auf der Blacklist, kann dieses Mitglied hier nicht entbannen, fehlende Berechtigungen oder bereits entbannt?",
	unblacklist_user_is_not_exist: "Ich konnte das Mitglied nicht finden",
	unblacklist_command_work_across_all_shard:
		"✅ ${bannedMemberUsername} wurde auf **${totalSuccess}** Server(n) über alle Shards hinweg entbannt (`${score}`)",

	// Invite Manager commands
	// /addinvites, /invites, /leaderboard, /removeinvites

	// /addinvites
	addinvites_confirmation_embed_description:
		"${amount} Einladungen für ${user} hinzugefügt",
	addinvites_logs_embed_title: "Einladungsmanager-Protokoll",
	addinvites_logs_embed_description:
		"<@${authorId}> hat ${amount} Einladungen zu <@${userId}> hinzugefügt!",

	// /invites

	// /leaderboard

	// /removeinvites
	removeinvites_not_admin_embed_description:
		"Du benötigst Administratorrechte, um diesen Befehl zu verwenden!",
	removeinvites_confirmation_embed_description:
		"${amount} Einladungen für ${user} entfernt",
	removeinvites_logs_embed_title: "Einladungsmanager-Protokoll",
	removeinvites_logs_embed_description:
		"<@${authorId}> hat ${amount} Einladungen von <@${userId}> entfernt!",

	// /invites reset-all
	resetallinvites_warning_msg:
		"**Sind Sie wirklich sicher, dass Sie alle Daten des InviteManagers löschen möchten?\nDiese Aktion ist dauerhaft und kann nicht rückgängig gemacht werden.**\n**Diese Aktion ist destruktiv!!**",
	resetallinvites_yes_button: "Alles löschen",
	resetallinvites_no_button: "Aktion rückgängig machen",
	resetallinvites_succes_on_delete: "Erfolgreich gelöscht!",
	resetallinvites_logs_embed_title: "Invite Manager Logs (GEFAHR AKTION)",
	resetallinvites_logs_embed_desc:
		"${author} hat alle Daten des Invite Managers gelöscht!",

	// Bot commands
	// /about, /help, /kisakay, /links, /say, /shards

	// /links
	links_message: "Klicken Sie auf die unten stehenden Links über mich!",
	links_website: "Meine Website",
	links_gitlab: "Meine GitLab",

	// /about
	about_tagline:
		"Moderation, Schutz, Musik, Tickets und vieles mehr: ${botName} kümmert sich seit 2020 um Discord-Server.",
	about_tab_overview: "Übersicht",
	about_tab_system: "System",
	about_tab_latency: "Latenz",
	about_tab_updates: "Updates",
	about_servers: "Server",
	about_members: "Mitglieder",
	about_channels: "Kanäle",
	about_shards: "Shards",
	about_shards_value:
		"${shardCount} (dieser Server ist auf Shard ${shardId})",
	about_created: "Erstellt",
	about_creator: "Erstellt von",
	about_library: "Gebaut mit",
	about_invite_text:
		"Gefällt dir ${botName}? Füge ihn deinem Server hinzu, es ist kostenlos.",
	about_btn_invite: "Zu einem Server hinzufügen",
	about_hoster: "Gehostet von",
	about_cpu: "CPU",
	about_memory: "Arbeitsspeicher",
	about_os: "Betriebssystem",
	about_machine_started: "Maschine gestartet",
	about_bot_started: "Bot gestartet",
	about_version: "Bot-Version",
	about_bun: "Bun-Version",
	about_latency_text:
		"Wie schnell ${botName} Discord und das Web erreicht, gerade eben gemessen.",
	about_latency_measuring: "Wird gemessen…",
	about_latency_gateway: "Discord-Gateway",
	about_latency_website: "iHorizon-Website",
	about_latency_average: "Durchschnitt",
	about_latency_down: "nicht erreichbar",
	about_latency_again: "Erneut messen",
	about_updates_text:
		"Hier sind die neuesten Änderungen und Updates für iHorizon.",
	about_release: "Version",
	about_commit: "Letzter Commit",
	about_branch: "Branch",
	about_btn_releases: "Releases",
	about_btn_commit: "Commit",
	about_btn_changelog: "Changelog (PDF)",
	about_changelog_missing:
		"Für diese Version gibt es noch keine Changelog-Datei.",

	// /kisakay
	kisakay_message:
		"${emoji_Sparkles} Kisakay ist sowohl meine Schöpferin als auch meine Entwicklerin. Dank ihr und ihrer Tastatur bin ich entstanden. Ich bin ihr zutiefst dankbar!✨ ❤️❤️",

	// /andru
	andru_message:
		'Andru ist ein Mitarbeiter und Entwickler. "Das Mädchen für alles", er kümmert sich um Marketing, Community...',

	// /Irisweb
	irisweb_message:
		"😼IrisWeb ist meine zweite Entwicklerin/Zuträgerin , IrisWeb x Kisakay ❤️",

	// /help
	help_mod_fields: "Moderation",
	help_ranks_fields: "Ränge",
	help_fun_fields: "Fun",
	help_utils_fields: "Utils",
	help_giveaway_fields: "Giveaway",
	help_bot_fields: "Bot",
	help_music_fields: "Musik",
	help_backup_fields: "Backup",
	help_guildconf_fields: "Guild-Konfiguration",
	help_prof_fields: "Profilanpassung",
	help_economy_fields: "Wirtschaft",
	help_owner_fields: "Owner",
	help_roler_fields: "Rollenreaktion",
	help_invitem_fields: "Einladungsmanager",
	help_ticket_fields: "Ticket",
	help_memberc_fields: "Mitgliederzählung",
	help_newftrs_fields: "Neue Funktionen",
	help_mod_dsc:
		"> *Verwalten Sie Ihren Discord-Server stressfrei mit den Befehlen von iHorizon.*",
	help_ranks_dsc:
		"> *Haben Sie Spaß dabei, Ihr Erfahrungsniveau zu beobachten und zu sehen, wer am aktivsten auf dem Server ist!*",
	help_fun_dsc:
		"> *Finden Sie Discord langweilig? Diese Kategorie bietet unterhaltsame Befehle, die Ihnen ein Lächeln ins Gesicht zaubern werden!*",
	help_utils_dsc:
		"> *Benötigen Sie bestimmte Befehle, die in bestimmten Fällen nützlich sind? Hier sind sie!*",
	help_giveaway_dsc:
		"> *Fühlen Sie sich großzügig? Möchten Sie Ihrer Community etwas geben? Hier sind meine Befehle, um Ihnen zu helfen!*",
	help_bot_dsc:
		"> *Sind Sie neugierig und möchten mehr über mich erfahren? Diese Befehle sind dafür da!*",
	help_music_dsc:
		"> *Stehen Sie eher auf Musik? Hier ist ein Geschenk für Sie :)*",
	help_backup_dsc:
		"> *Benötigen Sie eine schnelle Sicherung Ihres Servers? Hier bin ich!*",
	help_guildconf_dsc:
		"> *Möchten Sie eine fortgeschrittene und einfach einzurichtende Konfiguration? Hier bin ich :3*",
	help_prof_dsc:
		"> *Pflegen Sie Ihr Erscheinungsbild? Hier sind einige Befehle, um Ihnen ein großartiges Profil bei den Benutzern zu garantieren :)*",
	help_economy_dsc:
		"> *Sind Sie sparsam oder möchten Sie einfach Einkäufe tätigen? Ich bin für Sie da :)*",
	help_owner_dsc:
		"> *Diese Kategorie ist den Eigentümern und Administratoren des iHorizon-Projekts vorbehalten!*",
	help_roler_dsc:
		"> *Möchten Sie eine Reaktionsrolle für Ihren Server einrichten? Hier bin ich!!*",
	help_invitem_dsc:
		"> *Möchten Sie die Einladungen eines Mitglieds überprüfen? Hier ist es!*",
	help_ticket_dsc:
		"> *Möchten Sie ein Ticket erstellen oder eine meiner Funktionen darin verwenden? Natürlich!*",
	help_memberc_dsc:
		"> *Möchten Sie Sprachkanäle für die Mitgliederzählung einrichten? Natürlich :smile:*",
	help_newftrs_dsc:
		"> *Hier sind einige brandneue und äußerst interessante Funktionen!*",
	help_not_for_you: "Diese Interaktion ist nicht für dich",
	help_root_tip:
		"Details eines Unterbefehls (Verwendung, wer ihn nutzen darf): ${command}",
	help_home_title: "${botName} · Hilfe",
	help_home_intro:
		"Alle Befehle, nach Kategorie sortiert. Wähle unten im Menü eine Kategorie.",
	help_home_stats:
		"${emoji_Pin} ・ **${categoryCount}** verfügbare Kategorien von Befehlen\n${emoji_Slash_Bot_Badge} ・ **${commandCount}** verfügbare Slash-Befehle",
	help_home_creators: "${emoji_Crown} ・ **Erstellt von** ${owners}",
	help_home_tip:
		"${emoji_VC_Region} ・ ${botName} ist **100 % mehrsprachig** ・ ${command}",
	help_search_button: "Befehl suchen",
	help_details_button: "Details",
	help_usage_legend:
		"Optionen in [...] sind erforderlich, während diejenigen in <...> optional sind.",
	help_protection_fields: "Schutz",
	help_protection_dsc:
		"> *Verhindern Sie, dass nicht autorisierte Benutzer bestimmte Aktionen ausführen, um den Server zu schützen.*",
	help_suggestion_fields: "Vorschlag",
	help_suggestion_dsc:
		"> *Geben Sie Ihren Benutzern die Möglichkeit, sich auszudrücken, und ermächtigen Sie sie, Vorschläge in einem dedizierten Kanal einzureichen!*",
	help_security_fields: "Sicherheit",
	help_security_dsc:
		"> *Verwalten Sie Captcha-Tests für Ihre neuen Mitglieder, um den Zugriff auf Ihren Server abzusichern.*",
	help_schedule_fields: "Zeitplan",
	help_schedule_dsc:
		"> *Erstellen Sie Erinnerungen mit vorprogrammierten Nachrichten, die der Bot Ihnen in einer privaten Nachricht sendet.*",
	help_pfps_fields: "PFPS",
	help_pfps_dsc: "> *Sendet zufälliges Benutzer-Avatar im Kanal!*",
	help_voicedashboard_fields: "VoiceDashboard",
	help_voicedashboard_dsc:
		"> *Erstellen Sie einen benutzerdefinierten temporären Sprachkanal mit Benutzeroberfläche!*",
	help_select_menu: "Treffe eine Auswahl!",
	help_select_menu_fields_desc: "${commandCount} Befehle",
	help_back_to_menu: "Hauptmenü",
	help_back_to_menu_desc: "Zurück zum Hauptmenü",
	help_confession_dsc:
		"> *Lass deine Mitglieder anonyme Geständnisse teilen, mit Moderationswerkzeugen, damit alles respektvoll bleibt.*",
	help_confession_fields: "Beichte",
	help_antispam_dsc:
		"> *Genervt von Spam? Kein Problem! iHorizon ist da, um Spam zu moderieren!*",
	help_antispam_fields: "AntiSpam",
	help_stats_fields: "Benutzerstatistiken",
	help_stats_dsc:
		"> *Sieh dir die Anzahl der Nachrichten und die Sprachaktivität eines Benutzers in einer Gilde an.*",
	help_notifier_dsc:
		"> *Werde benachrichtigt, wenn ein YouTuber oder Streamer ein Video veröffentlicht!*",
	help_notifier_fields: "Benachrichtigung",
	help_authrestore_fields: "AuthRestore",
	help_authrestore_dsc:
		"> *Verifizierung des Servers mit oAuth2. Wenn Ihr Server angegriffen oder gelöscht wurde, können Sie Ihre alten Mitglieder über oAuth2 zurückholen!*",
	help_tags_fields: "Benutzerdefinierte Tags",
	help_tags_dsc:
		"> *Erstellen Sie Nachrichten-Tags für Ihren Server und verwenden Sie sie auf Ihrem Server!*",
	help_starboard_dsc:
		"> *Sieh dir die meistbewerteten Nachrichten auf einem Discord-Server an.*",
	help_starboard_fields: "StarBoard",
	help_blogger_dsc:
		"Folge deinen bevorzugten RSS-Feeds und erhalte Benachrichtigungen, wenn über iHorizon neue Artikel veröffentlicht werden",
	help_blogger_fields: "Blogger",
	help_lastfm_dsc:
		"> *Verbinde dein Last.fm-Konto und scrobble automatisch die von iHorizon abgespielten Titel, solange du im Sprachkanal bleibst.*",
	help_lastfm_fields: "LastFM Scrobbler",
	help_honeypot_fields: "Honeypot",
	help_honeypot_dsc:
		"> *Richte einen Fallenkanal ein, um kompromittierte Konten zu erkennen und aktuellen Spam auf deinem Server automatisch zu bereinigen.*",

	// /h
	h_suite: "(Fortsetzung)",
	h_suite_desc: "*Fortsetzung der Kategoriekommandos*",
	helpall_no_perms_defined:
		"Auf diesem Server sind keine benutzerdefinierten Berechtigungen definiert, daher ist `helpall` hier nutzlos — verwende stattdessen `${botPrefix}h`.",
	helpall_no_access:
		"Du hast auf diesem Server keinen Zugriff auf Befehle mit Berechtigungen.",

	// /say
	say_footer_msg: "\n\nGesendet von `/sagen` von ${author}",

	// /custom
	custom_avatar_reset:
		"Sie haben sich entschieden, das Profilbild des Bots auf dem Server zurückzusetzen. Embed-Fußzeilen kehren zu ihrem Standardzustand zurück, ebenso wie das Profilbild des Bots auf dem Server.",
	custom_avatar_set:
		"${emoji_Yes} **Sie haben sich entschieden, das Profilbild des Bots auf dem Server zu ändern. Embed-Fußzeilen sind jetzt geändert, ebenso wie das Profilbild des Bots auf dem Server.**\n${emoji_Crown} Neuer Wert: `${x}`",
	custom_name_reset:
		"Sie haben sich entschieden, den Namen des Bots auf dem Server zurückzusetzen. Embed-Fußzeilen kehren zu ihrem Standardzustand zurück, ebenso wie der Name des Bots auf dem Server.",
	custom_name_set:
		"${emoji_Yes} **Sie haben sich entschieden, den Namen des Bots auf dem Server zu ändern. Embed-Fußzeilen sind jetzt geändert, ebenso wie der Name des Bots auf dem Server.**\n${emoji_Crown} Neuer Wert: `${name}`",
	custom_desc_reset:
		"Sie haben sich entschieden, die Beschreibung des Bots auf dem Server zurückzusetzen. Embed-Fußzeilen kehren zu ihrem Standardzustand zurück, ebenso wie die Beschreibung des Bots auf dem Server.",
	custom_desc_set:
		"${emoji_Yes} **Sie haben sich entschieden, die Beschreibung des Bots auf dem Server zu ändern. Embed-Fußzeilen sind jetzt geändert, ebenso wie die Beschreibung des Bots auf dem Server.**\n${emoji_Crown} Neuer Wert: `${desc}`",
	custom_banner_reset:
		"Sie haben sich entschieden, das Banner des Bots auf dem Server zurückzusetzen.",
	custom_banner_set:
		"${emoji_Yes} **Sie haben sich entschieden, das Banner des Bots auf dem Server zu ändern.**\n${emoji_Crown} Neuer Wert: `${x}`",
	custom_sdk_only:
		"Dieser Befehl ist in der Produktion nur für Server mit dem Abonnement `Custom iHorizon Profile` verfügbar.",
	custom_sdk_only_title: "Unterstütze iHorizon mit Custom iHorizon Profile",
	custom_sdk_only_description:
		"Unser Bot ist seit 2022 kostenlos und Open Source. Wir brauchen Einnahmen, um den Bot weiter zu betreiben, zu entwickeln und zu hosten. Unsere Betriebskosten liegen bei etwa 500 EUR pro Jahr für Server, Boosts, Domains und Lizenzen.\n\nMit dem Befehl `/custom` kannst du die Identität von iHorizon auf deinem Server ändern, indem du Avatar, Namen, Banner und Bio anpasst. Wenn du ihn nutzt, verschwindet die visuelle Identität von iHorizon von deinem Server.\n\nDeshalb haben wir ein in Discord integriertes Abonnement für 2.99 USD pro Monat eingeführt.\n\nMit diesem Abonnement kannst du diesen Befehl verwenden. Sieh es als einen Custom-Bot an, ähnlich wie OWN-IHRZ, aber stabil, sauber und vollständig funktional.",

	// Fun commands
	// /caracteres, /cats, /hack, /hug, /kiss, /morse, /poll, /question, /slap

	// Fun Var
	fun_var_down_api: "Fehler: Die API ist nicht erreichbar!",
	fun_var_good_sentence: "Bitte, sende einen guten Satz!",

	// /cats

	// /duck

	// /panda

	// /fox

	// /dolphin

	// /frog

	// /squirrel

	// /hack
	hack_embed_description: "<@${victimId}> wurde von <@${authorId}> gehackt!",

	// /hug

	// /kiss

	// /poll
	poll_not_admin: "Du hast keine Berechtigung dafür!",

	// /question
	question_not_full:
		"Geben Sie eine vollständige Frage mit 3 oder mehr Wörtern ein!",
	question_s: [
		"Ja.",
		"Nein.",
		"Ich weiß es nicht.",
		"Ich bin mir nicht sicher!",
		"Du bist verrückt!",
		"Nein danke.",
		"Nein.",
		"Ja."
	],
	question_fields_input_embed: ":question:__**Frage**__",
	question_fields_output_embed: ":grey_exclamation:__**Antwort:**__",
	question_embed_title: "__**Frage**__: `${authorUsername}`",

	// /slap

	// /dogs
	dogs_embed_command_error: "Fehler beim Abrufen des Hunde-Bildes.",

	// /love
	love_embed_description:
		"**${user1Username}** + **${user2Username}** = __${randomNumber}%__ Liebe 💗",
	love_command_error:
		"Beim Versuch, das Bild zu erstellen, ist ein Fehler aufgetreten",

	// /fun disable
	fun_disable_command_msg:
		"${author}, du hast die Kategorie Spaß ${action_type}!",
	fun_category_disable:
		"Du kannst diesen Befehl nicht verwenden, die Spaß-Kategorie ist deaktiviert.",

	// /fun gay

	// /fun stench

	// /fun rate

	// /fun caracteres
	fun_caracteres_command_ok:
		"Bitte gib einen Text ein, der umgewandelt werden soll!",
	fun_caracteres_embed_desc:
		"Originaltext: **${inputText}**\n\nWähle unten im Dropdown-Menü einen Stil aus, um deinen Text zu transformieren.",
	fun_caracteres_select_menu_placeholder: "Wähle einen Schriftstil...",

	// /fun random dice

	// /fun random heads-tails
	fun_coinflip_result_heads: "Kopf",
	fun_coinflip_result_tails: "Zahl",

	// /fun random number

	// +transgender

	// Economy commands
	// /addmoney, /balance, /daily, /monthly, /pay, /removemoney, /rob, /weekly, /work

	economy_cooldown_error:
		"Warte **${time}**, bevor du diesen Befehl erneut ausführen kannst!",

	// /addmoney
	addmoney_not_admin:
		"Sie können diesen Befehl nicht ausführen, da Sie nicht über die erforderlichen Berechtigungen `ADMINISTRATOR` verfügen",
	addmoney_logs_embed_title: "Wirtschaftsprotokolle",
	addmoney_logs_embed_description:
		"<@${authorId}> hat ${amountValue} Münzen zu <@${userId}> hinzugefügt!",
	addmoney_command_work:
		"Erfolgreich `${amountValue}`$ zu <@${userId}> hinzugefügt",

	// /balance
	balance_dont_have_wallet: "👛 Du hast keine Brieftasche... !",
	balance_he_dont_have_wallet:
		"${emoji_Wallet} ${user} hat keine Brieftasche... !",
	balance_have_wallet: "👛 Du hast ${bal} Münzen !",
	balance_he_have_wallet: "${emoji_Wallet} ${user} hat ${bal} Münzen !",
	balance_embed_fields1_name: "Bank",
	balance_embed_fields2_name: "Im Guthaben",

	// /daily
	daily_cooldown_error:
		"Entschuldigung, Sie müssen **${time}** warten, bevor Sie diesen Befehl ausführen können!",
	daily_embed_title: "Täglich",
	daily_embed_description: "**Tägliche Belohnung**",
	daily_embed_fields: "Gesammelt",

	// /monthly
	monthly_cooldown_error:
		"Entschuldigung, Sie müssen **${time}** warten, bevor Sie diesen Befehl erneut ausführen können!",
	monthly_embed_title: "Monatlich",
	monthly_embed_description: "**Monatliche Belohnung**",
	monthly_embed_fields: "Eingesammelt",

	// /pay
	pay_negative_number_error:
		"Negative Geldbeträge können nicht gezahlt werden.",
	pay_dont_have_enought_to_give:
		"Das ist mehr Geld, als Sie auf Ihrem Konto haben. Bitte versuchen Sie es erneut.",
	pay_command_work:
		"${authorUsername}, Sie haben erfolgreich ${amount}$ an ${userUsername} überwiesen.",

	// /removemoney
	removemoney_not_admin:
		"Sie können diesen Befehl nicht ausführen, weil Sie nicht über die erforderlichen Berechtigungen `ADMINISTRATOR` verfügen.",
	removemoney_embed_title: "Geld entfernt!",
	removemoney_embed_fields: "Betrag",
	removemoney_embed_second_fields: "Kontostand aktualisiert",
	removemoney_logs_embed_description:
		"<@${authorId}> hat ${amount} Münze von <@${userId}> entfernt!",
	removemoney_logs_embed_title: "Wirtschaftsprotokolle",

	// /rob
	rob_cooldown_error:
		"**Warten Sie 50 Minuten, bevor Sie erneut versuchen, einen Benutzer zu überfallen!**",
	rob_dont_enought_error:
		":x: Sie benötigen mindestens 250$, um jemanden zu überfallen.",
	rob_him_dont_enought_error:
		":x: ${userUsername} hat nicht genug, um ausgeraubt zu werden.",
	rob_embed_description:
		"<@${authorId}> Sie haben ${random}$ bei Ihrem Raubzug gegen <@${userId}> erbeutet!",

	// /weekly
	weekly_cooldown_error:
		"Entschuldigung, Sie müssen **${time}** warten, bevor Sie diesen Befehl erneut ausführen können!",
	weekly_embed_title: "Wöchentlich",
	weekly_embed_description: "**Wöchentliche Belohnung**",
	weekly_embed_fields: "Eingesammelt",

	// /work
	work_cooldown_error:
		"<@${authorId}>, **Warten Sie ${time} Minuten, bevor Sie einen anderen Benutzer erneut bestehlen!**",
	work_embed_author: "${authorUsername}, es hat sich ausgezahlt!",
	work_embed_description:
		"${authorUsername}, du hast gearbeitet und ${amount}$ verdient!",

	// /withdraw
	withdraw_cannot_abuse:
		"${emoji_No} | Sie können nicht mehr Münzen abheben, als Sie auf der Bank haben!",
	withdraw_embed_title: "Abhebung von Ihrer Bank",
	withdraw_embed_desc:
		"${author}, Sie haben ${toWithdraw}${emoji_Coin} von Ihrer `Bank` abgehoben",
	withdraw_embed_fields1_name: "Bank",

	// /deposit
	deposit_cannot_abuse:
		"${emoji_No} | Sie können nicht mehr Münzen einzahlen, als Sie in Ihrer Brieftasche haben!",
	deposit_embed_title: "Einzahlung auf Ihre Bank",
	deposit_embed_desc:
		"${author}, Sie haben ${toDeposit}${emoji_Coin} auf Ihre `Bank` eingezahlt",
	deposit_embed_fields1_name: "Bank",

	// /leaderboard
	economy_leaderboard_embed_title: "Wirtschafts-Rangliste von `${guildName}`",
	economy_leaderboard_embed_fields_value:
		"<@${userId}> - Bank: `${bank}`${emoji_Coin} | Guthaben: `${money}`${emoji_Coin}",

	// /economy (money and cooldown commands)
	economy_action_in_progress:
		"${emoji_No} | Dein vorheriger Economy-Befehl läuft noch, versuche es gleich noch einmal.",

	// /economy disable
	economy_disable_not_admin:
		":x: | Du musst ein Administrator dieses Servers sein, um diesen Befehl auszuführen!",
	economy_disable_already_disable:
		"<@${authorId}>, das Wirtschaftsmodul ist bereits **deaktiviert**!",
	economy_disable_already_enable:
		"<@${authorId}>, das Wirtschaftsmodul ist bereits **aktiviert**!",
	economy_disable_set_enable:
		"<@${authorId}>, du hast das Wirtschaftsmodul erfolgreich **aktiviert**!",
	economy_disable_set_disable:
		"<@${authorId}>, du hast das Wirtschaftsmodul erfolgreich **deaktiviert**!",
	economy_disable_logs_embed_desc:
		"<@${authorId}> hat das Wirtschaftsmodul auf den Zustand `${state}` gesetzt!",
	economy_disable_logs_embed_title: "Wirtschaftsprotokolle",

	// /economy boost-set
	economy_boost_role_not_found:
		"Rolle nicht gefunden. Sie müssen einen Preis für die Rolle festlegen.",
	economy_boost_embed_title: "Wirtschaftssystem - Kaufbare Rollen",
	economy_boost_embed_desc: "Alle kaufbaren Rollen sind unten aufgeführt.",

	// /economy role add
	economy_role_add_no_role: "Es gibt keine kaufbaren Rollen zum Löschen.",
	economy_role_add_max_20_roles:
		"Sie können maximal 20 kaufbare Rollen haben.",
	economy_role_add_canceled:
		"Die Rolle wurde nicht zu den kaufbaren Rollen hinzugefügt.",
	economy_role_add_prompt_dangerous:
		"Sind Sie sicher, dass Sie diese Rolle zu den kaufbaren Rollen hinzufügen möchten?\n**Warnung:** Diese Rolle hat gefährliche Berechtigungen.\nBerechtigungen: ${stringDangerousPermissions}",

	// /economy shop
	economy_shop_embed_title: "🛍️ Shop von `${guildName}`",
	economy_shop_embed_desc:
		"Der Shop ermöglicht es Ihnen, Artikel/Rollen mit Ihrem Geld zu kaufen. Unten können Sie die verfügbaren Rollen einsehen.",
	economy_shop_not_available:
		"Die ausgewählte Rolle ist nicht zum Kauf verfügbar.",
	economy_shop_already_own_role: "Sie besitzen diese Rolle bereits.",
	economy_shop_not_enough_money:
		"Sie haben nicht genug Geld, um diese Rolle zu kaufen.",
	economy_shop_role_add_failed:
		"Ich konnte dir diese Rolle nicht geben, daher wurde dir nichts berechnet. Bitte einen Admin zu prüfen, ob sie noch existiert und unter meiner höchsten Rolle liegt.",
	economy_shop_role_purchased:
		"Sie haben die Rolle **{roleName}** erfolgreich für **${rolePrice}** 💰 gekauft.",
	economy_shop_unknown_role: "Unbekannte Rolle",
	economy_shop_not_set:
		"Es gibt keine Rollen, die in diesem Server zum Kauf verfügbar sind. Bitte kontaktieren Sie den Serveradministrator für weitere Informationen.",
	economy_shop_already_owned: "Bereits im Besitz",
	economy_shop_menu_placeholder: "Wählen Sie eine Rolle zum Kaufen aus",

	// /economy manage-rewards set-cooldown
	economy_manage_rewards_cooldown_invalid_time:
		"Ungültiges Zeitformat. Bitte verwende ein gültiges Zeitformat.",
	economy_manage_rewards_cooldown_command_ok:
		"Die Abklingzeit für ${type} wurde erfolgreich auf ${stime} gesetzt.",

	// /economy mange-rewards set-money
	economy_manage_rewards_set_money:
		"Das Geld für ${type} wurde erfolgreich auf ${money} gesetzt.",

	// /economy role list
	economy_role_list_no_buyable_roles:
		"Es gibt keine kaufbaren Rollen zum Anzeigen.",
	economy_role_list_embed_title: "Wirtschaftssystem – Kaufbare Rollen",
	economy_role_list_embed_desc:
		"Alle kaufbaren Rollen sind unten aufgelistet.",

	// /economy economy-ureset
	reset_ueconomy_are_you_sure:
		"**Bist du dir wirklich sicher, dass du alle Wirtschaftsdaten löschen möchtest?\nDiese Aktion ist dauerhaft und kann nicht rückgängig gemacht werden.**\n**Diese Aktion ist destruktiv!!**",
	reset_ueconomy_logs_embed_title:
		"Wirtschaftsmodul-Logs (GEFÄHRLICHE AKTION)",
	reset_ueconomy_logs_embed_desc:
		"${author} hat alle Daten des Wirtschaftsmoduls für ${user} gelöscht!",

	// /economy economy-greset
	reset_geconomy_are_you_sure:
		"**Bist du dir wirklich sicher, dass du alle Wirtschaftsdaten für ALLE SERVERMITGLIEDER löschen möchtest?\nDiese Aktion ist dauerhaft und kann nicht rückgängig gemacht werden.**\n**Diese Aktion ist destruktiv!!**",
	reset_geconomy_logs_embed_title:
		"Wirtschaftsmodul-Logs (SEHR GEFÄHRLICHE AKTION)",
	reset_geconomy_logs_embed_desc:
		"${author} hat alle Daten des Wirtschaftsmoduls für **ALLE** gelöscht!",

	// Profil Customisation commands
	// /setprofilage, /setprofildescriptions, /profil

	// /setprofilage
	setprofilage_command_work:
		"**Dein Alter im Profil wurde erfolgreich aktualisiert.**",

	// /setprofildescriptions
	setprofildescriptions_command_work:
		"**Deine Beschreibung wurde erfolgreich aktualisiert.**",

	// /profil
	profil_not_description_set: "Keine Beschreibung angegeben!",
	profil_unknown: "Unbekannt",
	profil_embed_title: "${emoji_Pin} __Profil von ${memberTag}__",
	profil_embed_fields_nickname: "📝 ・ __Spitzname__",
	profil_embed_fields_money: "🪙 ・ __Geld__",
	profil_embed_fields_money_value: " Münzen",
	profil_embed_fields_xplevels: "💳 ・ __XP-Levels__",
	profil_embed_fields_xplevels_value: " XP-Levels",
	profil_embed_fields_age: "🎂 ・ __Alter__",
	profil_embed_fields_age_value: " Jahre",
	profil_embed_fields_gender: "👤 ・ __Geschlecht__",
	profil_embed_fields_pronouns: "📌 ・ __Pronomen__",
	profil_embed_fields_birthdate: "🎂 ・ __Geburtstagsdatum__",
	profil_public_card_title: "${emoji_Sparkles} Deine öffentliche Profilkarte",
	profil_public_card_description:
		"Mach aus deinem Profil eine Karte zum Teilen auf **discord.wf/@${username}** — deine Bio, deine Links und deine iHorizon-Statistiken auf einer Seite.\n\n**[Hol dir deine im Dashboard →](https://dash.ihorizon.org/settings/profile)**",

	// /profil-geburtstag-einstellen
	profil_birthday_month_button_label: "Monat einstellen",
	profil_birthday_day_button_label: "Tag einstellen",
	profil_birthday_year_button_label: "Jahr einstellen",
	profil_birthday_embed_title: "🎂 ・ Stelle deinen Geburtstag ein!",
	profil_birthday_embed_introduction:
		"${emoji_Sparkles} **Wie jeder Mensch hast du einen Geburtstag!**${emoji_Sparkles}\n\n${emoji_Crown} ・ Hey, ${author}\n:tada: ・ Um ihn zu feiern, ist es Zeit, ihn einzustellen!\n",
	profil_birthday_embed_current_birthday:
		"${emoji_Pin} ・ **Aktueller Geburtstag**: `${birthdayMonth}/${birthdayDay}/${birthdayYear}` (im Format MM/TT/JJJJ)",
	profil_birthday_modal1_title: "Gib dein Geburtsjahr ein",
	profil_birthday_modal1_fields1_label: "Jahr",
	profil_birthday_invalid_year:
		"Ungültiges Jahr! Bitte gib ein gültiges Jahr ein.",
	profil_birthday_year_already_set: "Dein Jahr ist bereits eingestellt.",
	profil_birthday_year_set: "Dein Jahr wurde eingestellt!",
	profil_birthday_modal2_title: "Gib deinen Geburtsmonat ein",
	profil_birthday_modal2_fields1_label: "Monat",
	profil_birthday_invalid_month:
		"Ungültiger Monat! Bitte gib einen gültigen Monat ein.",
	profil_birthday_month_already_set: "Dein Monat ist bereits eingestellt.",
	profil_birthday_month_set: "Dein Monat wurde eingestellt!",
	profil_birthday_modal3_title: "Gib deinen Geburtstag ein",
	profil_birthday_modal3_fields1_label: "Tag",
	profil_birthday_invalid_day:
		"Ungültiger Tag! Bitte gib einen gültigen Tag ein.",
	profil_birthday_day_already_set: "Dein Tag ist bereits eingestellt.",
	profil_birthday_day_set: "Dein Tag wurde eingestellt!",

	// Befehle für nützliche Funktionen
	// /serverinfo, /snipe, /userinfo, /renew

	// /serverinfo

	// /setrankroles
	setrankroles_not_admin:
		"${emoji_No} Du bist kein Administrator dieses Servers. Du kannst diesen Befehl nicht ausführen!",
	setrankroles_already_this_in_db:
		"${emoji_No} Die Rangrollen sind bereits in der Datenbank für diesen Server vorhanden.",
	setrankroles_not_roles_typed:
		"${emoji_No} Du hast keine Rollen in deinem Befehl angegeben!",
	setrankroles_logs_embed_description_enable:
		"<@${authorId}> hat die Rangrolle auf <@&${argsid}> gesetzt",
	setrankroles_logs_embed_title_enable: "Rangrolle setzen",
	setrankroles_logs_embed_description_disable:
		"<@${authorId}> hat die Rangrolle gelöscht!",
	setrankroles_logs_embed_title_disable: "Rangrolle setzen",
	setrankroles_command_work_disable:
		"<@${authorId}>, du hast die Rangrolle gelöscht!",
	setrankroles_command_error:
		"${emoji_No} Bei der Ausführung des Befehls ist ein Fehler aufgetreten! Bitte versuche es später erneut.",

	// /snipe
	snipe_no_previous_message_deleted:
		"Keine Nachricht in diesem Kanal gelöscht!",

	// /userinfo
	userinfo_wait_please: "${emoji_Timer} Bitte warten...",
	userinfo_var_notfound: "`Nicht gefunden`",
	userinfo_button_label: "Benutzerprofil",

	// /renew
	renew_channel_send_success:
		"${author} Kanal wurde erfolgreich neu erstellt!",
	renew_dont_have_permission: ":x: **Kann nicht** `Keine Berechtigung!`",
	renew_not_administrator:
		":x: **Du bist kein Administrator, um diesen Befehl zu verwenden!**",

	// /renewvc
	renewvc_not_in_voice:
		"${emoji_No} Du musst mit einem Sprachkanal verbunden sein, um diesen Befehl zu verwenden!",
	renewvc_region_success:
		"${emoji_Yes} Die Sprachregion von ${targetVc} wurde auf automatisch gesetzt!",
	renewvc_dont_have_permission: ":x: **Kann nicht** `Keine Berechtigung!`",

	// /prevnames
	prevnames_undetected: "Keine Daten gefunden!",
	prevnames_not_admin:
		"Du hast nicht die `ADMINISTRATOR`-Berechtigung, um diesen Befehl auszuführen!",
	prevnames_data_erased:
		"Ihre früheren Benutzernamen wurden auf Ihren Wunsch hin vollständig gelöscht!",
	prevnames_embed_footer_text: "iHorizon | Seite ${page}/${pageCount}",

	// /blockbot
	blockbot_not_owner: ":x: **Du bist nicht der Besitzer des Servers!**",
	blockbot_logs_enable_title: "BlockBot-Protokoll",
	blockbot_logs_enable_description:
		"${author} (Der Besitzer des Servers) hat `BlockBot` __aktiviert__. Jetzt kann der Bot **nicht** zu diesem Server hinzugefügt werden!",
	blockbot_command_work_on_enable:
		"**Du hast `BlockBot` aktiviert**\nJetzt kann der Bot **nicht** zu diesem Server hinzugefügt werden!",
	blockbot_command_work_on_disable:
		"**Du hast `BlockBot` deaktiviert**\nJetzt kann der Bot zu diesem Server hinzugefügt werden!",
	blockbot_logs_disable_commmand_work: "BlockBot-Protokoll",
	blockbot_logs_disable_description:
		"${author} (Der Besitzer des Servers) hat `BlockBot` __deaktiviert__. Jetzt kann der Bot zu diesem Server hinzugefügt werden!",

	// /banner
	banner_guild_no_banner: "Der Server hat kein Banner.",
	banner_user_no_banner: "Dieser Benutzer hat kein Banner.",

	// /massiverole
	massiverole_too_much_member:
		"Zu viele Mitglieder, kann nicht ausgeführt werden, da eine Begrenzung möglich ist!",

	// /nickrole
	nickrole_too_much_member:
		"Zu viele Mitglieder, kann aufgrund einer möglichen Rate-Limitierung nicht fortgesetzt werden!",

	// /emoji
	emoji_send_new_emoji:
		"__Neues Emoji erstellt__ mit dem Namen **${emojiName}** ! (${emoji})",
	emoji_send_err_emoji:
		"__Fehler beim Erstellen des neuen Emoji__ mit dem Namen **${emojiName}** !",

	// /derank
	derank_msg_failed: "Ein Fehler ist beim Entfernen der Rollen aufgetreten.",
	derank_no_role: "Dieses Mitglied hat keine Rollen zum Entfernen.",

	// /Aktion Entbannen alle
	action_unban_all_no_banned_members: "Es gibt keine gesperrten Mitglieder.",
	action_mass_job_running:
		"Auf diesem Server läuft bereits eine Massenaktion dieser Art, warte, bis sie fertig ist.",
	util_talk_already_active:
		"Der Talk-Modus ist bereits in ${voiceChannel} aktiv: schalte ihn dort zuerst aus.",

	// /Aktion Entbannen rückgängig machen

	// /vc
	vc_embed_desc:
		"## Sprachstatus\n`${voiceCount}` Mitglied(er) sind im Sprachkanal:\n${emoji_iHorizon_Streaming} **=>** ${streaming}\n${emoji_iHorizon_Deaf} **=>** ${deafened}\n${emoji_iHorizon_Mute} **=>** ${muted}\n${emoji_iHorizon_Camera} **=>** ${video}\n## Mitgliederstatus\n`${memberCount}` Mitglied(er) sind in der Gilde:\n${emoji_DND} **=>** ${dnd}\n${emoji_Online} **=>** ${online}\n${emoji_Idle} **=>** ${idle}\n${emoji_Invisible} **=>** ${offline}\n## Boost-Status\n`${boostCount}` Boost(s) in der Gilde,\n${members}",
	vc_embed_fields_1_name: "・Mitgliederzahl",
	vc_embed_fields_1_value: "```py\n${memberCount} Mitglieder```",
	vc_embed_fields_2_name: "・Kanalanzahl",
	vc_embed_fields_2_value:
		"```py\n${textChannelSize} Textkanal(e)\n${voiceChannelSize} Sprachkanal(e)```",
	vc_embed_short_desc:
		"## Sprachkanäle\n`${voiceCount}` Mitglied(er) sind im Sprachkanal:\n${emoji_iHorizon_Streaming} **=>** ${total_members_vc_streaming}\n${emoji_iHorizon_Deaf} **=>** ${total_members_vc_deaf}\n${emoji_iHorizon_Mute} **=>** ${total_members_vc_mute}\n${emoji_iHorizon_Camera} **=>** ${total_members_vc_video}\n## Mitgliederstatus\n`${total_members_size}` Mitglied(er) sind in der Gilde:\n${emoji_DND} **=>** ${total_members_states_dnd}\n${emoji_Online} **=>** ${total_members_states_online}\n${emoji_Idle} **=>** ${total_members_states_idle}",

	// /massmove
	massmove_too_much_member:
		"Zu viele Mitglieder, kann es aufgrund möglicher Ratenbegrenzung nicht tun!",

	// /all-admins
	all_admins_nobody_admins: "Es gibt keinen Administrator in diesem Server!",
	all_admins_unrank_button_label: "Alle entlassen",
	all_admins_unrank_not_owner:
		"Nur der Besitzer des Servers kann alle Administratoren des Servers entlassen",

	// /allbots

	// /addrole
	utils_addrole_highter_or_egal_roles_msg:
		"${emoji_Stop} Du kannst keine Rolle zu einem Benutzer hinzufügen, der eine höhere Rolle als du hat...",
	utils_addrole_command_ok:
		"${author} hat erfolgreich die Rolle ${role} zu ${user} hinzugefügt",
	utils_addrole_not_wl:
		"${emoji_No} | Die Rolle, die du dem Benutzer hinzufügen möchtest, ist nicht auf der Whitelist. Ein Administrator muss sie zuerst hinzufügen! (mit `/utils wlroles`)",
	utils_addrole_cant_level:
		"Das Mitglied ist kein Admin, und du willst ihm eine Admin-Rolle geben? Willst du mich veräppeln? Willst du den Server sprengen?",
	utils_addrole_try2brain:
		"Der Bot steht zu weit unten in der Rollen-Hierarchie. Ich kann ihm diese blöde Rolle nicht geben.",

	// /delrole
	utils_delrole_highter_or_egal_roles_msg:
		"${emoji_Stop} Du kannst keine Rolle von einem Benutzer entfernen, der eine höhere Rolle als du hat...",
	utils_delrole_command_ok:
		"${author} hat erfolgreich die Rolle ${role} von ${user} entfernt",
	utils_delrole_not_wl:
		"${emoji_No} | Die Rolle, die du dem Benutzer entfernen möchtest, ist nicht auf der Whitelist. Ein Administrator muss sie zuerst hinzufügen! (mit `/utils wlroles`)",
	utils_delrole_try2brain:
		"Der Bot steht zu weit unten in der Rollen-Hierarchie. Ich kann diese blöde Rolle nicht entfernen.",

	// /utils wlroles
	utils_wlroles_embed_title: "Whitelist-Rollen",
	utils_wlroles_embed_desc:
		"Hier sind alle erlaubten Rollen, die mit den Befehlen `addrole` und `delrole` gegeben werden können!",
	utils_wlRoles_logsEmbed_title: "Whitelist-Rollenmodul",
	utils_wlRoles_logsEmbed_desc:
		"${author} hat die Whitelist-Rollen bearbeitet (für die Befehle `addrole` und `delrole`)",
	utils_derogation_already_exists:
		"${emoji_No} Die Ausnahmerolle ${role} ist bereits korrekt konfiguriert",
	utils_derogation_created:
		"${emoji_Yes} Die Ausnahmerolle ${role} wurde erstellt. Synchronisierte Kanäle: `${updatedChannels}`. Fehler: `${failedChannels}`",
	utils_derogation_resynced:
		"${emoji_Yes} Die Ausnahmerolle ${role} existierte bereits, ich habe `${updatedChannels}` Kanäle neu synchronisiert. Fehler: `${failedChannels}`",

	// /utils dm
	utils_dm:
		"${emoji_Yes} Die Nachricht wurde erfolgreich an ${targetMember} gesendet.",
	utils_dm_cant:
		"${emoji_No} Ich konnte die Nachricht nicht an ${targetMember} senden. Vielleicht hat er private Nachrichten blockiert oder er hat mich blockiert!",

	// /utils pic-only
	utils_pic_only_embed_title: "Nur Medien Kanäle",
	utils_pic_only_emnbed_desc:
		"Kanal, in dem nur Bilder/Videos erlaubt sind. Andere Inhalte (wie Textnachrichten) werden vom Bot blockiert",
	utils_piconly_embed_fields_3_name: "Timeout-Zeit",
	utils_piconly_select1_option1_label: "Timeout-Zeit ändern",
	utils_piconly_select1_option2_label: "Schwellenwert ändern",
	utils_piconly_modal1_title: "MediaOnly - Zeitkonfiguration",
	utils_piconly_modal1_fields1_placeholder: "Dauer der Stummschaltung",
	utils_piconly_modal1_fields1_label: "Stummschaltzeit",
	utils_piconly_modal2_title: "MediaOnly - Schwellenwert-Konfiguration",
	utils_piconly_modal2_fields1_placeholder:
		"Schwellenwert vor Stummschaltung",
	utils_piconly_modal2_fields1_label: "Schwellenwert",
	utils_piconly_embed_fields2_placeholder:
		"Thread unter dem Bild/Video erstellen",
	utils_piconly_var_thread_name: "Thread von {name}",

	// /zip-emojis
	zip_emojis_doesnt_have_perm:
		"Sie haben keine Berechtigung, Emojis zu verwalten.",
	zip_emojis_command_work:
		"🎉 Export abgeschlossen in **${calcTime}**ms! Hier ist das Archiv mit ${emojiCount} Emojis.",
	zip_emojis_command_error:
		"Beim Exportieren der Emojis ist ein Fehler aufgetreten.",

	// /zip-stickers
	zip_stickers_doesnt_have_perm:
		"Du hast keine Berechtigung, Aufkleber zu verwalten.",
	zip_stickers_command_work:
		"🎉 Export abgeschlossen in **${calcTime}**ms! Hier ist das Archiv mit ${stickerCount} Aufklebern.",
	zip_stickers_command_error:
		"Beim Exportieren der Aufkleber ist ein Fehler aufgetreten.",

	// +sticker
	sticket_no_sticker: "Kein Sticker in der beantworteten Nachricht gefunden.",
	sticket_command_work: "Der Sticker `${name}` wurde erfolgreich erstellt.",
	sticker_command_error:
		"Der Sticker konnte nicht erstellt werden. Ein Fehler ist aufgetreten: `${errMessage}`.",
	sticket_command_error2:
		"Bitte antworten Sie auf eine Nachricht, die einen Sticker enthält.",

	// /util nick-kicker
	util_nick_kicker_embed_desc:
		"Wenn ein Mitglied beitritt und sein Spitzname ein bestimmtes Wort enthält, wird es gekickt",
	util_nick_kicker_words: "Wörter",
	util_nick_kicker_select_to_remove: "Wählen Sie ein Wort zum Entfernen",
	util_nick_kicker_remove_word: "Dieses Wort entfernen",
	util_nick_kicker_no_word_to_remove: "Es gibt kein Wort zum Entfernen",
	util_nick_kicker_add_word: "Wort hinzufügen",
	util_nick_kicker_words_max_15:
		"Sie können nicht mehr als 15 Wörter hinzufügen",
	util_nick_kicker_disable: "Deaktivieren",
	util_nick_kicker_remove_word2: "Wort entfernen",
	util_nick_kicker_remove_desc:
		"Ein Wort aus dem Spitzname-Entferner entfernen",
	util_nick_kicker_add_desc: "Ein Wort zum Spitzname-Entferner hinzufügen",
	util_nick_kicker_disable_desc: "Spitzname-Entferner deaktivieren",
	util_nick_kicker_enable_desc: "Spitzname-Entferner aktivieren",

	// /util wakeup
	util_wakeup_yourself:
		"Ey, bist du verrückt oder was? Schreibst du im Schlaf auf der Tastatur oder was ist los? lol",
	util_wakeup_not_in_vc:
		"Ey Bruder, der Bot wird ${userDisplayName} nicht mit demselben Profilbild und Banner klonen, damit du denkst, die Person wäre wach... Die ist nicht mal im VC lol",
	util_wakeup_command_work: "Los geht's mit dem Wecken von ${user} !",

	// /util talk
	util_talk_not_in_vc:
		"Du musst dich in einem Sprachkanal befinden, um diesen Befehl zu verwenden.",
	util_talk_audit_reason: "Sprach-Talkmodus aktiviert",
	util_talk_logs_title: "Voice Talk",
	util_talk_logs_description:
		"${author} hat den Talkmodus in ${voiceChannel} aktiviert und ${mutedCount} Mitglied(er) stummgeschaltet. ${skippedCount} Mitglied(er) wurden übersprungen.",
	util_talk_command_work:
		"Der Talkmodus ist jetzt in ${voiceChannel} aktiviert. ${mutedCount} Mitglied(er) wurden stummgeschaltet und ${skippedCount} Mitglied(er) wurden übersprungen.",

	// /util untalk
	util_untalk_nothing_active:
		"Für diesen Server ist kein aktiver Talkmodus vorhanden.",
	util_untalk_audit_reason: "Sprach-Talkmodus deaktiviert",
	util_untalk_logs_title: "Voice Untalk",
	util_untalk_logs_description:
		"${author} hat den Talkmodus in ${voiceChannel} deaktiviert und ${unmutedCount} Mitglied(er) entstummt.",
	util_untalk_command_work:
		"Der Talkmodus wurde in ${voiceChannel} deaktiviert. ${unmutedCount} Mitglied(er) wurden entstummt.",

	// /util freeze
	util_freeze_logs_title: "Voice Freeze",
	util_freeze_logs_description:
		"${author} hat den Zugriff auf ${voiceChannel} eingefroren.",
	util_freeze_command_work:
		"Der Sprachkanal ${voiceChannel} ist jetzt eingefroren.",

	// /util wlvc
	util_wlvc_no_member:
		"Du musst ein Mitglied angeben, das dem eingefrorenen Sprachkanal beitreten darf.",
	util_wlvc_no_freeze:
		"Es gibt keinen aktiven eingefrorenen Sprachkanal auf diesem Server.",
	util_wlvc_logs_title: "Voice Freeze Allow",
	util_wlvc_logs_description:
		"${author} hat ${member} erlaubt, dem eingefrorenen Sprachkanal beizutreten.",
	util_wlvc_command_work:
		"${member} darf jetzt dem eingefrorenen Sprachkanal beitreten.",
	util_wlvc_list_title: "Whitelist der Sprach-Sperre",
	util_wlvc_list_desc:
		"Mitglieder, die in ${channel} während der Sperre weiter sprechen dürfen.",
	util_wlvc_list_by: "Gesperrt von",
	util_wlvc_list_count: "Erlaubt",
	util_wlvc_list_empty:
		"Noch niemand: Füge jemanden mit `wlvc @Mitglied` hinzu, entferne ihn mit `unwlvc @Mitglied`.",

	// /util unwlvc
	util_unwlvc_no_member:
		"Du musst ein Mitglied angeben, das aus der Whitelist des eingefrorenen Sprachkanals entfernt werden soll.",
	util_unwlvc_no_freeze:
		"Es gibt keinen aktiven eingefrorenen Sprachkanal auf diesem Server.",
	util_unwlvc_not_whitelisted:
		"${member} ist im eingefrorenen Sprachkanal nicht erlaubt.",
	util_unwlvc_logs_title: "Voice Freeze Erlaubnis Entfernen",
	util_unwlvc_logs_description:
		"${author} hat ${member} aus der Whitelist des eingefrorenen Sprachkanals entfernt.",
	util_unwlvc_command_work:
		"${member} kann dem eingefrorenen Sprachkanal nicht mehr beitreten.",

	// /util unfreeze
	util_unfreeze_no_freeze:
		"Es gibt keinen aktiven eingefrorenen Sprachkanal auf diesem Server.",
	util_unfreeze_logs_title: "Voice Unfreeze",
	util_unfreeze_logs_description:
		"${author} hat die aktive Sprachsperre entfernt.",
	util_unfreeze_command_work: "Der Sprachkanal ist nicht mehr eingefroren.",

	// /util leash
	util_leash_too_naugthy:
		"Du kleiner Frechdachs, du kannst nicht mehr als ${max} Personen an die Leine nehmen :D",
	util_leah_already_owned:
		"Du kleiner Frechdachs, du besitzt diese kleinen Wunder schon :smirk:",
	util_leash_confirm_message:
		"${emoji_No} | Das Mitglied, das du an die Leine legen möchtest, ist nicht in einem Sprachkanal!\n${emoji_Warning_Icon} | Bist du sicher, dass du diese Aktion ausführen möchtest?",
	util_leash_canceled_leash: "${emoji_Yes} | Leine-Konfiguration abgebrochen",
	util_leash_confirmed_leash:
		"${emoji_Yes} | Sie haben den Benutzer erfolgreich an die Leine gelegt in diesem Server :smirk:",

	// /util unleash
	util_unleash_not_in_leash:
		"${emoji_No} | Dieser Benutzer ist nicht an deiner Leine!",
	util_unleash_command_ok:
		"${emoji_Yes} | Du hast den Benutzer in diesem Server erfolgreich losgelassen :)",

	// /utilss leashlist
	util_leashlist_no_data:
		"${emoji_No} | Es gibt keine aktive Leine auf diesem Server.",
	util_leashlist_embed_title: "Aktive Leinen",

	// /util lockname, /util unlockname
	util_lockname_not_in_guild:
		"${emoji_No} | Dieses Mitglied ist nicht auf dem Server!",
	util_lockname_not_manageable:
		"${emoji_No} | Ich habe keine Berechtigung, den Nicknamen dieses Mitglieds zu verwalten!",
	util_lockname_already_locked:
		"${emoji_No} | Der Nickname dieses Mitglieds ist bereits gesperrt!",
	util_lockname_success:
		"${emoji_Yes} | Der Nickname von ${member} ist nun auf **${nick}** gesperrt!",
	util_lockname_success_reset:
		"${emoji_Yes} | Der Nickname von ${member} ist nun gesperrt!",
	util_unlockname_not_locked:
		"${emoji_No} | Der Nickname dieses Mitglieds ist nicht gesperrt!",
	util_unlockname_success:
		"${emoji_Yes} | Der Nickname von ${member} wurde entsperrt!",
	util_lockname_logs_embed_title: "Nickname-Sperr-Logs",
	util_lockname_logs_embed_description:
		"<@${authorId}> hat den Nicknamen von <@${memberId}> gesperrt",
	util_unlockname_logs_embed_description:
		"<@${authorId}> hat den Nicknamen von <@${memberId}> entsperrt",

	util_locknamelist_empty:
		"${emoji_No} | Kein gesperrter Nickname auf diesem Server! `/utilss lockname` zum Erstellen.",
	util_locknamelist_embed_title: "Gesperrte Nicknames",

	// /util autorenew
	util_autorenew_time_too_short:
		"Die Zeit zwischen einer Kanalerneuerung muss mehr als 1 Minute betragen",
	util_autorenew_time_too_long:
		"Die Zeit zwischen einer Kanalerneuerung muss weniger als 30 Tage betragen",
	util_autorenew_command_ok:
		"${emoji_Yes} Ab jetzt wird der Kanal ${channel} automatisch alle ${time} gelöscht und neu erstellt (erneuert)!\nUm die Kanalerneuerung zu stoppen, lösche ihn einfach selbst.",
	event_autorenew_channel_renewed:
		"Die AutoRenew-Funktion hat den Kanal erneuert!",
	event_autorenew_channel_warning:
		"Das AutoRenew-Modul ist so konfiguriert, dass dieser Kanal erneuert wird. Nächste Erneuerung in ${time}.",

	// /util where
	var_video: "Video",
	var_whereis: "Wo ist",
	util_not_in_vc: "Die Mitglieder sind nicht in einem Sprachkanal",

	// /util allwebhooks
	util_no_webhooks: "Es gibt keine Webhooks in diesem Server.",
	util_allwebhooks_embed_title: "Alle Webhooks",
	util_allwebhooks_deleting: "Alle Webhooks werden gelöscht...",
	util_allwebhooks_deleted: "**`${u}`** Webhook(s) gelöscht!",

	// /util unzip-emojis
	util_unzip_emojis_command_work:
		"🎉 Entpacken abgeschlossen in ${calcTime}ms! Ich habe ${emojiCount} Emoji(s) in der Gilde erstellt.",
	util_unzip_emojis_command_error:
		"Beim Entpacken der Emojis ist ein Fehler aufgetreten.",
	util_unzip_emojis_command_no_file:
		"Bitte fügen Sie eine ZIP-Datei mit Emojis bei.",

	// /util vkick
	vkick_member_not_in_guild: "Das Mitglied ist nicht in der Gilde.",
	vkick_not_in_vc: "Das Mitglied ist nicht in einem Sprachkanal.",
	vkick_not_admin_kick:
		"Sie können keinen Administrator von einem Sprachkanal trennen.",
	vkick_logEmbed_title: "Sprachkick",
	vkick_logEmbed_desc:
		"${author} hat ${member} vom Sprachkanal ${voiceChannel} getrennt.",
	vkick_command_work:
		"${author}, Sie haben ${member} erfolgreich von ${voiceChannel} getrennt.",

	// /util sync
	util_sync_embed_description_0:
		"Alle Kanäle in der Kategorie haben bereits synchronisierte Berechtigungen.",

	// /util securewebhook
	util_securewebhook_action_create: "Ungültige Discord Webhook URL",
	util_securewebhook_action_create_error:
		"Fehler beim Erstellen des Webhooks: `${status}`",
	util_securewebhook_action_create_ok:
		"Webhook erfolgreich erstellt\n> URL: ${url}\n> Verwendung: ${use}",
	util_securewebhook_action_delete_any: "Du hast keine Webhooks",
	util_securewebhook_action_delete_not_owner:
		"Du bist nicht der Besitzer dieses Webhooks",
	util_securewebhook_action_delete_error: "Fehler beim Löschen des Webhooks",
	util_securewebhook_actiom_list_ok: ":star: __**Deine Webhooks**__:\n",

	// /util admin-roles
	admin_roles_nobody_roles:
		"In diesem Server gibt es keine Administrator‑Rollen!",
	admin_roles_remove_button_label: "Admin von allen entfernen",
	admin_roles_remove_not_owner: "Du bist nicht der Server‑Besitzer!",

	// /util rolelimit
	util_rolelimit_bad_opt:
		"${emoji_No} | Die angegebenen Optionen sind ungültig. Bitte überprüfe deine Eingabe.",
	util_rolelimit_good:
		"${emoji_Crown} | Rolle: ${role} | Maximale Mitgliederanzahl: ${limit_count}\n- Neue Benutzer können diese Rolle nicht erhalten, wenn bereits ${limit_count} Mitglieder sie haben.",

	// /util inviteinfo
	util_inviteinfo_not_valid_invite:
		"Diese Einladung `discord_invite` ist ungültig!",

	// /util cooldown
	util_cooldown_command_ok:
		"Der Slowmode des Kanals wurde auf ${duration_in_string} gesetzt.",

	// /util role-members
	util_role_members_no_one: "Niemand auf dem Server hat diese Rolle",

	// /util vanity-generator
	util_vanity_generator_invalid_code:
		"Der URL-Vanity-Code `${VanityCode}` ist ungültig. Der String sollte alphanumerisch sein und Bindestriche zwischen Wörtern enthalten können. Die maximale Länge beträgt 32 Zeichen. Bindestriche dürfen nicht am Anfang oder Ende stehen.",
	util_vanity_generator_already_claimed:
		"Der URL-Vanity-Code ist bereits vergeben! Wähle einen anderen.",
	util_vanity_generator_command_err:
		"Beim Erstellen des Vanity-Codes ist ein Fehler aufgetreten. Bitte versuche es später erneut.",

	// +top
	utils_top_no_message: "Keine Nachrichten in diesem Kanal gefunden",
	utils_top_command_ok:
		"Die erste Nachricht in diesem Kanal ist [hier](${link})",

	// +bringall
	bringall_no_from_channel: "Bitte geben Sie einen Quell-Sprachkanal an.",
	bringall_invalid_category: "Bitte geben Sie eine gültige Kategorie an.",
	bringall_no_voice_channels:
		"Die angegebene Kategorie enthält keine Sprachkanäle.",
	bringall_no_members:
		"Es befinden sich keine Mitglieder im Quell-Sprachkanal.",

	// /util move
	util_move_not_in_vc:
		"Das Mitglied, das du verschieben möchtest, ist in keinem Sprachkanal verbunden.",
	util_move_impossible_to_move_admin:
		"Das Mitglied, das du verschieben möchtest, ist Administrator und du bist kein Administrator.",
	util_move_command_ok: "${member} ist jetzt in ${channel}",

	// Guild Config commands
	// /blockpub, /guildprofil, /setchannels, /setjoindm, /setjoinmessage, /setjoinroles, /setleavemessage, /setup

	// /blockpub
	blockpub_not_admin:
		":x: | Sie müssen ein Administrator dieses Servers sein!",
	blockpub_now_enable:
		"📌 | Der Anti-Werbung ist jetzt aktiviert (Es funktioniert für alle außer Administratoren)",
	blockpub_now_disable: "📌 | Der Anti-Werbung ist jetzt deaktiviert!",

	// /guildprofil
	guildprofil_not_admin:
		":x: | Sie müssen ein Administrator dieses Servers sein!",
	guildprofil_not_set_reactionrole: "Nicht gesetzt!",
	guildprofil_set_reactionrole:
		"**MessageID**: `${i}` -> ${emoji} gibt <@&${rolesID}> Rolle\n",
	guildprofil_not_set_ticketFetched: "Nicht gesetzt!",
	guildprofil_set_ticketFetched: "",
	guildprofil_not_set_punishPub: "Nicht gesetzt!",
	guildprofil_set_punishPub:
		"`${punishementType}`: max: `${amountMax}` Flags.",
	guildprofil_not_set_supportConfig: "Nicht gesetzt!",
	guildprofil_set_supportConfig:
		"`${input}` in der Bio gibt <@&${rolesId}> Rolle.",
	guildprofil_not_set_setchannelsjoin: "Nicht gesetzt!",
	guildprofil_set_setchannelsjoin: "",
	guildprofil_not_set_setchannelsleave: "Nicht gesetzt!",
	guildprofil_set_setchannelsleave: "",
	guildprofil_not_set_joinmessage: "Nicht gesetzt!",
	guildprofil_set_joinmessage: "",
	guildprofil_not_set_leavemessage: "Nicht gesetzt!",
	guildprofil_set_leavemessage: "",
	guildprofil_not_set_joinroles: "Nicht gesetzt!",
	guildprofil_set_joinroles: "",
	guildprofil_not_set_joinDmMessage: "Nicht gesetzt!",
	guildprofil_set_joinDmMessage: "",
	guildprofil_not_set_blockpub: "Ausgeschaltet",
	guildprofil_set_blockpub: "Eingeschaltet",
	guildprofil_embed_description: "`Guild Config:` ${guildName} !",
	guildprofil_embed_fields_joinmessage: "Beitritt Nachricht",
	guildprofil_embed_fields_leavemessage: "Verlassen Nachricht",
	guildprofil_embed_fields_setchannelsjoin: "Kanal Beitritt",
	guildprofil_embed_fields_setchannelsleave: "Kanal Verlassen",
	guildprofil_embed_fields_joinroles: "Beitritt Rolle",
	guildprofil_embed_fields_joinDmMessage: "Beitritt DM",
	guildprofil_embed_fields_blockpub: "Werbung blockieren",
	guildprofil_embed_fields_punishPub: "Werbung bestrafen",
	guildprofil_embed_fields_supportConfig: "Unterstützung",
	guildprofil_embed_fields_ticketFetched: "Tickets",
	guildprofil_embed_fields_reactionrole: "Reaktionsrolle",
	guildprofil_not_logs_set: "Keine Kanalprotokolle festgelegt",
	guildprofil_blockbot_on: "Bot-Blockierung aktiviert",
	guildprofil_blockbot_off: "Bot-Blockierung deaktiviert",
	guildprofil_disable_xp: "Nachricht deaktiviert",
	guildprofil_enable_xp: "Nachricht aktiviert",
	guildprofil_another_enable_xp:
		"Nachricht aktiviert für Senden in <#${xpChannels}>",
	guildprofil_embed_fields_blockbot: "Bot-Blockierung",
	guildprofil_embed_fields_logs: "Protokolle",
	guildprofil_embed_fields_ranks: "Ränge",

	// /setchannels
	setchannels_not_admin:
		":x: | Sie müssen ein Administrator dieses Servers sein, um diesen Befehl auszuführen!",
	setchannels_not_specified_args:
		"Sie müssen einen gültigen Kanal für Ihr Modul angeben.",
	setchannels_already_this_channel_on_join:
		"Das Modul ist bereits mit diesem Kanal konfiguriert!",
	setchannels_confirmation_message_on_join:
		"**Beitrittskanal hier eingestellt!** :tada:",
	setchannels_command_error_on_join:
		"Fehler: Fehlende Berechtigungen oder Kanal existiert nicht",
	setchannels_command_work_on_join:
		"Sie haben das Beitrittskanal-Modul erfolgreich auf <#${argsidId}> gesetzt",
	setchannels_logs_embed_title_on_join: "Setze Kanalprotokolle",
	setchannels_logs_embed_description_on_join:
		"<@${authorId}> hat das Beitrittskanal-Modul auf folgenden Kanal gesetzt: <#${argsidId}>",
	setchannels_already_this_channel_on_leave:
		"Das Modul ist bereits mit diesem Kanal konfiguriert!",
	setchannels_confirmation_message_on_leave:
		"**Austrittskanal hier eingestellt!** :tada:",
	setchannels_command_error_on_leave:
		"Fehler: Fehlende Berechtigungen oder Kanal existiert nicht",
	setchannels_command_work_on_leave:
		"Sie haben das Austrittskanal-Modul erfolgreich auf <#${argsidId}> gesetzt",
	setchannels_logs_embed_title_on_leave: "Setze Kanalprotokolle",
	setchannels_logs_embed_description_on_leave:
		"<@${authorId}> hat das Austrittskanal-Modul auf folgenden Kanal gesetzt: <#${argsidId}>",
	setchannels_already_on_off:
		"Die Beitritts- und Austrittskanäle sind bereits deaktiviert",
	setchannels_command_work_on_off:
		"Sie haben die Beitritts- und Austrittskanäle erfolgreich deaktiviert!",
	setchannels_logs_embed_title_on_off: "Setze Kanalprotokolle",
	setchannels_logs_embed_description_on_off:
		"<@${authorId}> hat alle Einstellungen für Beitritts- und Austrittskanäle gelöscht!",
	setchannels_button_join: "Ändere Beitrittskanal",
	setchannels_button_leave: "Ändere Austrittskanal",
	setchannels_button_delete: "Konfiguration löschen",
	setchannels_embed_fields_value_join: "Beitrittskanal",
	setchannels_embed_fields_value_leave: "Austrittskanal",
	setchannels_not_a_text_channel:
		"${emoji_Warning_Icon} Der angegebene Kanal ist kein Textkanal!",
	setchannels_which_channel:
		"<@${authorId}>, Welchen Kanal möchten Sie einrichten?",
	setchannels_title_embed_panel:
		"Konfigurationspanel für Kanäle der Gildenkonfiguration",

	// /setjoindm
	setjoindm_not_admin:
		":x: | Sie müssen ein Administrator dieses Servers sein, um diesen Befehl auszuführen!",
	setjoindm_logs_embed_title_on_enable: "Setze JoinDm-Protokolle",
	setjoindm_logs_embed_description_on_enable:
		"<@${authorId}> hat die Join-Dm-Nachricht eingestellt!",
	setjoindm_not_specified_args_on_enable:
		"Sie müssen eine gültige Nachricht für Ihre Join-Dm angeben.",
	setjoindm_confirmation_message_on_enable:
		"Sie haben die Join-Dm-Nachricht erfolgreich auf ```${dm_msg}``` gesetzt und aktiviert",
	setjoindm_command_error_on_enable:
		"Fehler: Fehlende Berechtigungen oder Kanal existiert nicht",
	setjoindm_logs_embed_title_on_disable: "Setze JoinDm-Protokolle",
	setjoindm_confirmation_message_on_disable:
		"You havesuccessfully disable the join dm !",
	setjoindm_logs_embed_description_on_disable:
		"<@${authorId}> hat die Join-Dm-Nachricht deaktiviert!",
	setjoindm_command_error_on_disable:
		"Fehler: fehlende Berechtigungen oder Kanal existiert nicht",
	setjoindm_already_disable: "Die Join-DM-Nachricht ist bereits deaktiviert!",
	setjoindm_not_setup_ls: "Es ist hier keine Join-DM eingerichtet!",
	setjoindm_command_work_ls:
		"Die Join-DM-Nachricht lautet: \n```${already_off}```",
	setjoindm_help_embed_title:
		"Hilfe zur Einstellung der Beitritts-DM-Nachricht!",
	setjoindm_help_embed_desc:
		"{memberUsername} => Der Benutzername des Mitglieds\n{memberMention} => Das Mitglied erwähnen\n{memberCount} => Anzahl der Mitglieder in der Gilde\n{guildName} => Name der Gilde\n{createdAt} => Kontenerstellungsdatum im Format tt/mm/jjjj\n{accountCreationTimestamp} => Zeitstempel des Kontenerstellungsdatums",
	setjoindm_buttom_set_name: "Nachricht festlegen",
	setjoindm_buttom_delete_name: "DM-Nachricht löschen",
	setjoindm_awaiting_response:
		"Schreiben Sie die neue benutzerdefinierte Beitritts-DM-Nachricht in den Kanal.",

	// /setjoinmessage
	setjoinmessage_not_admin:
		":x: | Sie müssen Administrator dieses Servers sein, um diesen Befehl zu verwenden!",
	setjoinmessage_help_embed_title: "SetJoinMessage Hilfe!",
	setjoinmessage_help_embed_description:
		"/setjoinmessage <Power on / Power off / Nachricht anzeigen> <Join-Nachricht>",
	setjoinmessage_help_embed_fields_name: "Wie wird es verwendet?",
	setjoinmessage_help_embed_fields_value:
		"Verwenden Sie ```/setjoinmessage <Power on / Power off / Nachricht anzeigen> <Nachricht>```\n{user} = Benutzername des Mitglieds\n{membercount} = Anzahl der Mitglieder auf dem Server\n{createdat} = Datum der Kontoerstellung des Mitglieds\n{guild} = Der Name des Servers\n{inviter} = Der Name und Diskriminator des Einladenden\n{invites} = Die Anzahl der von ihm gesendeten Einladungen",
	setjoinmessage_logs_embed_title_on_enable: "SetJoinMessage Logs",
	setjoinmessage_logs_embed_description_on_enable:
		"<@${authorId}> hat die Join-Nachricht eingerichtet!",
	setjoinmessage_command_work_on_enable:
		"${emoji_GreenTick} | Benutzerdefinierte Join-Nachricht erfolgreich eingerichtet.",
	setjoinmessage_logs_embed_title_on_disable: "SetJoinMessage Logs",
	setjoinmessage_logs_embed_description_on_disable:
		"<@${authorId}> hat die Join-Nachricht gelöscht!",
	setjoinmessage_command_work_on_disable:
		"${emoji_Yes} | Benutzerdefinierte Join-Nachricht erfolgreich gelöscht.",
	setjoinmessage_command_work_ls: "Die Join-Nachricht lautet:",
	setjoinmessage_help_embed_fields_custom_name:
		"Benutzerdefinierte Nachricht",
	setjoinmessage_help_embed_fields_custom_name_empy: "Nicht festgelegt!",
	setjoinmessage_help_embed_fields_default_name_empy: "Standardnachricht",
	setjoinmessage_help_embed_desc:
		"{memberUsername} => Der Benutzername des Mitglieds\n{memberMention} => Das Mitglied erwähnen\n{inviterUsername} => Der Benutzername des Einladenden\n{inviterMention} => Den Einladenden erwähnen\n{memberCount} => Anzahl der Mitglieder in der Gilde\n{invitesCount} => Anzahl der Einladungen des Einladenden\n{guildName} => Der Name der Gilde\n{createdAt} => Kontenerstellungsdatum im Format tt/mm/jjjj\n{accountCreationTimestamp} => Zeitstempel des Kontenerstellungsdatums",
	setjoinmessage_button_set_name: "Nachricht festlegen",
	setjoinmessage_buttom_del_name: "Standardnachricht",
	setjoinmessage_awaiting_response: "Schreiben Sie eine Beitrittsnachricht",
	setjoinmessage_image_default_text:
		"Willkommen {memberUsername} bei {guildName}<br>Wir sind jetzt {memberCount} im Server",
	setjoinmessage_change_image_button_title: "Bild ändern",
	setjoinmessage_default_image_button_title: "Standardbild",
	setjoinmessage_var_enable_image: "Bild aktivieren",
	setjoinmessage_var_disable_image: "Bild löschen",
	setjoinmessage_var_image_card: "Begrüßungsnachrichtenkarte",
	setjoinmessage_change_image_propreties_background: "Hintergrund ändern",
	setjoinmessage_change_image_propreties_frame_color:
		"Runde Rahmenfarbe ändern",
	setjoinmessage_change_image_propreties_text_colour: "Textfarbe ändern",
	setjoinmessage_change_image_propreties_text_message: "Textnachricht ändern",
	setjoinmessage_change_image_propreties_text_size: "Textgröße ändern",
	setjoinmessage_change_image_propreties_avatar_size: "Avatargröße ändern",
	setjoinmessage_modal_fields_background_url: "Hintergrundbild-URL",
	setjoinmessage_change_image_menu_frame_color_profil:
		"Basierend auf der Benutzerprofilfarbe",
	setjoinmessage_change_image_menu_frame_status_profil:
		"Basierend auf dem Benutzerstatus",
	setjoinmessage_modal_fields_hex_color: "Farbe www.color-hex.com",
	setjoinmessage_modal_fields_message: "Nachricht, die du möchtest",
	setjoinmessage_var_text_size: "Textgröße: ",
	setjoinmessage_var_avatar_size: "Avatargröße: ",
	setjoinmessage_change_image_invalid_url:
		"Ungültige Bild-URL. Bitte versuchen Sie es mit einem anderen Bildanbieter.",

	// /setjoinroles
	setjoinroles_var_none: "Keine",
	setjoinroles_var_perm_admin: "Administrator",
	setjoinroles_var_perm_manage_guild: "Server verwalten",
	setjoinroles_var_perm_manage_role: "Rollen verwalten",
	setjoinroles_var_perm_use_mention:
		"@everyone @here verwenden und Rollen pingen",
	setjoinroles_var_perm_ban_members: "Mitglieder bannen",
	setjoinroles_var_perm_kick_members: "Mitglieder kicken",
	setjoinroles_var_perm_manage_webhooks: "Webhooks verwalten",
	setjoinroles_var_perm_manage_channels: "Kanäle verwalten",
	setjoinroles_var_perm_manage_expression:
		"Emojis, Sticker und Soundboards verwalten",
	setjoinroles_var_perm_view_monetization_analytics:
		"Ersteller-Monetarisierung und -Analytik anzeigen",
	setjoinroles_var_perm_issue:
		"Ich habe keine Berechtigung, Rollen zu verwalten.",
	setjoinroles_var_timesup: "Zeit für die Rollenauswahl abgelaufen.",
	setjoinroles_warn_dangerous_perm:
		"Die folgenden Rollen haben gefährliche Berechtigungen. Möchten Sie sie wirklich zuweisen?",
	setjoinroles_warn_title: "Warnung!",
	setjoinroles_timesup_button: "Zeit abgelaufen!",
	setjoinroles_action_canceled: "Aktion abgebrochen",
	setjoinroles_too_highter_roles:
		"Die folgenden Rollen haben eine höhere Position als ich.",
	setjoinroles_not_admin:
		":x: | Sie müssen Administrator dieses Servers sein, um diesen Befehl zu verwenden!",
	setjoinroles_help_embed_title: "Beitrittsrollenmodul",
	setjoinroles_help_embed_description:
		"Tässä ovat kaikki roolit, jotka annan uudelle jäsenelle.",
	setjoinroles_help_embed_fields_1_name: "Kaikki rekisteröidyt roolit",
	setjoinroles_logs_embed_title_on_enable: "Liittymisroolien lokit",
	setjoinroles_logs_embed_description_on_enable:
		"<@${authorId}> määritteli liittymisroolit!",
	setjoinroles_already_on_enable:
		"Liittymisroolit on jo määritetty tällä roolilla!",

	// /welcomer
	welcomer_panel_title: "Willkommen",
	welcomer_section_placeholder: "Wähle aus, was du konfigurieren möchtest",
	welcomer_section_channels: "Kanäle",
	welcomer_embed_label: "Benutzerdefiniertes Embed",
	welcomer_text_label: "Text",
	welcomer_embed_set_button: "Embed festlegen",
	welcomer_embed_remove_button: "Embed entfernen",
	welcomer_embed_modal_title: "Embed festlegen",
	welcomer_embed_modal_label: "Embed-ID (aus dem Embed-Builder)",
	welcomer_embed_not_found:
		"Kein gespeichertes Embed mit der ID `${embed_id}` gefunden. Erstelle zuerst eines mit dem Embed-Builder.",
	welcomer_embed_set_ok:
		"Das benutzerdefinierte Embed `${embed_id}` wird jetzt für dieses Ereignis gesendet. Variablen wie {memberMention} werden automatisch ersetzt.",
	welcomer_embed_removed_ok:
		"Benutzerdefiniertes Embed entfernt. Zurück zur Standardkarte.",
	welcomer_text_enable_button: "Text aktivieren",
	welcomer_text_disable_button: "Text deaktivieren",
	welcomer_components_enable_button: "Components aktivieren",
	welcomer_components_disable_button: "Components deaktivieren",
	welcomer_render_mode_label: "Darstellungsmodus",
	welcomer_render_mode_components: "Components (Karte)",
	welcomer_render_mode_simple: "Einfache Nachricht",

	// /setleavemessage
	setleavemessage_not_admin:
		":x: | Sie müssen ein Administrator dieses Servers sein, um diesen Befehl auszuführen!",
	setleavemessage_help_embed_title: "/setleavemessage Hilfe!",
	setleavemessage_help_embed_description:
		"/setleavemessage <Einschalten / Ausschalten / Anzeigen der festgelegten Nachricht> <Austrittsnachricht>",
	setleavemessage_help_embed_fields_name: "Wie verwendet man?",
	setleavemessage_help_embed_fields_value:
		"Verwenden Sie ```/setleavemessage <Einschalten / Ausschalten / Anzeigen der festgelegten Nachricht> <Nachricht>```\n{user} = Benutzername des Mitglieds\n{membercount} = Anzahl der Mitglieder im Server\n{guild} = Der Name des Servers",
	setleavemessage_logs_embed_title_on_enable: "SetLeaveMessage-Protokolle",
	setleavemessage_logs_embed_description_on_enable:
		"<@${authorId}> hat die Austrittsnachricht festgelegt!",
	setleavemessage_command_work_on_enable:
		"${emoji_Yes} | Benutzerdefinierte Austrittsnachricht erfolgreich festgelegt.",
	setleavemessage_logs_embed_title_on_disable: "SetLeaveMessage-Protokolle",
	setleavemessage_logs_embed_description_on_disable:
		"<@${authorId}> hat die Austrittsnachricht gelöscht!",
	setleavemessage_command_work_on_disable:
		"${emoji_Yes} | Benutzerdefinierte Austrittsnachricht erfolgreich gelöscht.",
	setleavemessage_command_work_ls: "Die Austrittsnachricht lautet:",
	setleavemessage_awaiting_response:
		"Schreiben Sie die Hinterlassensnachricht",

	// /setup
	setup_not_admin:
		":x: | Sie müssen ein Administrator dieses Servers sein, um diesen Befehl auszuführen!",
	setup_command_work: "${emoji_Yes} | Kanal-Einrichtung",
	setup_command_error:
		"Der Bot hat bereits die Protokollkanäle eingerichtet! Oder der Bot hat keine Berechtigung ...",

	// /setlogschannel
	setlogschannel_not_admin:
		":x: | Du musst ein Administrator dieses Servers sein, um diesen Befehl auszuführen!",
	setlogschannel_not_specified_args:
		"Du musst einen gültigen Kanal für dein Modul angeben.",
	setlogschannel_confirmation_message:
		"${emoji_Yes} | Hier ist jetzt für `${typeOfLogs}` eingerichtet von <@${authorId}> !",
	setlogschannel_already_this_channel:
		"Dieser Server hat bereits diesen Kanal für Logs!",
	setlogschannel_already_deleted:
		"Dieser Server hat bereits keinen `SERVER_LOGS` mehr!",
	setlogschannel_command_error: "Fehler bei der Ausführung des Befehls?",
	setlogschannel_command_work:
		"Du hast erfolgreich `${typeOfLogs}` in <#${argsidId}> eingerichtet!",
	setlogschannel_utils_command_work:
		"Du hast erfolgreich `${typeOfLogs}` in ${argsidId} eingerichtet!",
	setlogschannel_command_work_on_delete:
		"Du hast erfolgreich alle `SERVER_LOGS` in **${guildName}** gelöscht!",
	setlogschannel_logs_embed_title: "Setze ServerLogs",
	setlogschannel_logs_embed_description_on_enable:
		"<@${authorId}> hat `${typeOfLogs}` zu <#${argsidId}> gesetzt",
	setlogschannel_logs_embed_title_on_off: "Setze ServerLogs",
	setlogschannel_logs_embed_description_on_off:
		"<@${authorId}> hat alle `SERVER_LOGS` in der Gilde gelöscht!",
	setlogschannel_var_roles: "Rollenprotokolle",
	setlogschannel_var_mods: "Moderationsprotokolle",
	setlogschannel_var_voice: "Sprachprotokolle",
	setlogschannel_var_msg: "Nachrichtenprotokolle",
	setlogschannel_var_boost: "Boost-Protokolle",
	setlogschannel_var_tickets: "Ticketprotokolle",
	setlogschannel_var_antispam: "AntiSpam-Protokolle",
	setlogschannel_var_channel: "Kanalprotokolle",
	setlogschannel_var_confession: "Beichtprotokolle",
	setlogschannel_all_already_exist:
		"Alle Log-Kanäle sind bereits konfiguriert!",
	setlogschannel_bot_missing_channel_permissions:
		"${emoji_No} | Ich kann keine Logs in ${channel} senden, mir fehlen dort diese Berechtigungen: ${permissions}.",
	setlogschannel_bot_missing_permissions:
		"${emoji_No} | Ich kann die Log-Kanäle nicht erstellen, mir fehlen diese Berechtigungen: ${permissions}.",
	setlogschannel_var_economy: "Wirtschaftsprotokolle",
	logs_forum_post_intro:
		"Dieser Beitrag erhält die **${logType}** des Servers. iHorizon schreibt jedes neue Log hierher.",

	// /join-ghostping add
	joinghostping_add_already_set:
		"Der Kanal ${channel} ist bereits festgelegt!",
	joinghostping_add_sent_to_channel:
		"Ab jetzt, wenn ein Mitglied dem Server beitritt, sende ich hier eine Geistermeldung.",
	joinghostping_add_ok_embed_title: "Join GhostPing Modul",
	joinghostping_add_ok_embed_desc:
		"Ich werde jetzt immer eine Geistermeldung in diesem Kanal senden, wenn ein Mitglied dem Server beitritt!",
	joinghostping_add_ok_embed_fields_name: "Alle registrierten Kanäle",
	joinghostping_add_logs_embed_title: "Join GhostPing Protokolle",
	joinghostping_add_logs_embed_desc:
		"${author} hat ${channel} zum Join GhostPing Modul hinzugefügt!",

	// /join-ghostping remove
	joinghostping_remove_isnt_set: "Der Kanal ${channel} ist nicht festgelegt!",
	joinghostping_remove_ok_embed_desc:
		"Die Kanäle wurden aus dem Join GhostPing Modul entfernt!",
	joinghostping_remove_logs_embed_desc:
		"${author} hat ${channel} aus dem Join GhostPing Modul entfernt!",

	// /automod
	automod_panel_title: "AutoMod-Steuerpult",
	automod_panel_desc:
		"Konfiguriere jede iHorizon-AutoMod-Regel: aktiviere oder deaktiviere sie, lege ihren Log-Kanal fest und wähle die Rollen aus, die sie umgehen dürfen.",
	automod_panel_overview_title: "Geschützte Regeln",
	automod_panel_select_placeholder: "Wähle eine Regel zum Konfigurieren",
	automod_panel_label_logs: "Log-Kanal",
	automod_panel_label_bypass: "Bypass-Rollen",
	automod_panel_label_mention_limit: "Erwähnungslimit",
	automod_panel_rule_spam_name: "Nachrichten-Spam",
	automod_panel_rule_spam_desc:
		"Blockiert Flood und wiederholte Nachrichten auf dem Server.",
	automod_panel_rule_mass_mention_name: "Massenerwähnungen",
	automod_panel_rule_mass_mention_desc:
		"Blockiert Nachrichten mit einer übermäßigen Anzahl an Erwähnungen.",
	automod_panel_rule_antipub_name: "Links & Werbung",
	automod_panel_rule_antipub_desc:
		"Blockiert Werbelinks, mit einer sicheren Whitelist (GitHub, Tenor, YouTube, ...).",
	automod_panel_rule_media_name: "Discord-Einladungen",
	automod_panel_rule_media_desc:
		"Blockiert Discord-Server-Einladungslinks in Nachrichten.",
	automod_panel_rule_telegram_name: "Telegram-Links",
	automod_panel_rule_telegram_desc:
		"Blockiert Telegram-Links (t.me, telegram.me, tg://...).",
	automod_panel_logs_placeholder:
		"Wähle den Kanal, der die Logs dieser Regel erhält",
	automod_panel_bypass_placeholder:
		"Wähle die Rollen, die diese Regel umgehen",
	automod_panel_enable_button: "Aktivieren",
	automod_panel_disable_button: "Deaktivieren",
	automod_panel_back_button: "Zurück",
	automod_panel_refresh_button: "Aktualisieren",
	automod_panel_close_button: "Panel schließen",
	automod_panel_rule_enabled: "Die Regel **${rule}** ist jetzt aktiviert!",
	automod_panel_rule_disabled: "Die Regel **${rule}** ist jetzt deaktiviert!",
	automod_panel_bypass_saved:
		"Die Bypass-Rollen von **${rule}** wurden aktualisiert!",
	automod_panel_logs_saved:
		"Die Logs von **${rule}** werden jetzt in ${channel} gesendet.",
	automod_panel_logs_reset: "Der Log-Kanal von **${rule}** wurde entfernt!",
	automod_panel_api_error:
		"Ich konnte diese Änderung nicht anwenden. Stelle sicher, dass ich die Berechtigung `Server verwalten` habe und die Standard-AutoMod-Regeln von Discord deaktiviert sind, und versuche es erneut.",

	// /guildconfig block too-new-account
	too_new_account_dont_specified_time_on_enable:
		"Sie haben keine Zeit angegeben. Um dieses Modul zu aktivieren, ist ein Mindestalter des Kontos erforderlich!",
	too_new_account_invalid_time_on_enable:
		"Die eingegebene Zeit ist nicht gültig! **Beispiel für gültige Zeit**: `3h; 30m; 4w; 4y` -> 3 Stunden; 30 Minuten; 4 Wochen; 4 Jahre",
	too_new_account_logEmbed_title: "TooNewAccount Modul",
	too_new_account_logEmbed_desc_on_enable:
		"${author} hat das TooNewAccount-Modul aktiviert. Konten müssen nun mindestens ${beautifulTime} alt sein, und beim `${maxJoin}`. Beitritt wird ein Benutzer gebannt.",
	too_new_account_command_work_on_enable:
		"${author}, neue Mitglieder, die **${guildName}** beitreten, deren Konten jünger als `${beautifulTime}` sind, werden jetzt entfernt.",
	too_new_account_command_work_on_enable2:
		"\n-#  ${emoji_Sparkles} Nachdem das Konto dem Server **`${maxJoin}`** Mal beigetreten ist, wird es gebannt.",
	too_new_account_logEmbed_desc_on_disable:
		"${author} hat das Modul deaktiviert!",
	too_new_account_command_work_on_disable:
		"${author}, das Modul wurde erfolgreich deaktiviert. Neue Mitgliedskonten werden nicht mehr überprüft.",

	// /guildconfig set-bot footer-name
	guildconfig_setbot_footername_footer_too_long_msg:
		"Der Bot-Fußzeile ist zu lang, es wird zu hässlich, um angezeigt zu werden.",
	guildconfig_setbot_footername_is_good:
		"Erfolgreich geändert, alle iHorizon-Einbettungen werden `${footerName}` als Fußzeile verwenden!",
	guildconfig_setbot_footername_is_reset:
		"Der Fußzeilentext wurde gelöscht. Jetzt verwenden alle iHorizon-Einbettungen den `Namen des Bots`.",
	guildconfig_setbot_footername_not_found:
		"Der Fußzeilentext wurde nicht gefunden. Bitte versuchen Sie es erneut!",

	// /guildconfig set-bot footer-pfp
	guildconfig_setbot_footeravatar_is_good:
		"Erfolgreich geändert, alle Einbettungen von iHorizon verwenden `image` als Fußzeile!",
	guildconfig_setbot_footeravatar_incorect:
		"Die Datei entspricht keinem Bild. Bitte versuchen Sie es erneut mit einem Bild.",
	guildconfig_setbot_footeravatar_is_reset:
		"Das Fußzeilenbild wurde gelöscht. Jetzt verwenden alle iHorizon-Einbettungen den `Avatar des Bots`.",

	// /guildconfig set-bot prefix
	guildconfig_setbot_prefix_prefix_now_mention:
		"Das Bot-Präfix für Befehle ist jetzt Erwähnung! `@Ping-Me`",
	guildconfig_setbot_prefix_prefix_specify_prefix:
		"Sie müssen das Bot-Präfix angeben.",
	guildconfig_setbot_prefix_prefix_too_long:
		"Das Bot-Präfix ist zu lang, es wird zu schwierig zu verwenden.",
	guildconfig_setbot_prefix_prefix_is_good:
		"Das Bot-Präfix wurde erfolgreich geändert, jetzt sind Befehle mit: `${formatedPrefix}` nutzbar.",

	// /guildconfig config save
	guildconfig_config_save_check_dm:
		"Bitte schaue in deine DM. Wenn du die Nachricht nicht erhalten hast, überprüfe bitte, ob du DMs akzeptierst.",
	guildconfig_config_save_user_msg:
		"Dies ist das Backup der Konfigurationen von `${guildName}`!",
	guildconfig_config_save_user_msg_2:
		"Hier ist der Link zum Herunterladen des Server-Backups!\n",

	// /guildconfig config restore
	guildconfig_config_restore_err_msg:
		"Es gab einen Fehler beim Herunterladen der Datei.",
	guildconfig_config_restore_msg:
		"Die Daten wurden in meiner Datenbank gespeichert.",
	guildconfig_config_restore_wrong_guild:
		"Dieses Backup gehört nicht zu diesem Server oder ist ungültig und wurde daher nicht wiederhergestellt.",

	// /perm add
	perm_add_args_error:
		"Sie haben die zu ändernden Befehle oder die zu setzende Berechtigung nicht angegeben.",

	// /perm list
	perm_list_embed_title: "Berechtigungen aller Benutzer:",
	perm_list_unknown_user: "Unbekannter Benutzer (ID: ${userId})",
	perm_list_no_user: "Benutzer nicht gefunden",
	var_command: "Befehl",
	var_subcommand: "Unterbefehl",
	var_subcommand_group: "Unterbefehl-Gruppe",
	var_unreachable_command: "Befehl nicht gefunden",
	perm_list_no_command_set:
		"Es gibt keine Befehle mit spezifischen Berechtigungen in diesem Server!",

	// /perm set
	perm_set_deleted: "${user} hat seine Berechtigung **gelöscht**!",
	perm_set_ok: "${user} hat seine Berechtigung auf **`${perm}`** geändert",
	perm_set_warn_message:
		"${author}, du kannst keine Berechtigungen vergeben, die höher oder gleich deinen eigenen sind!",
	perm_set_chng_perm_lvl: "Berechtigungsstufe geändert",
	perm_set_add_role: "Rolle hinzugefügt",
	perm_set_add_usr: "Benutzer hinzugefügt",
	perm_rmv_role: "Rolle entfernt",
	perm_rmv_usr: "Benutzer entfernt",
	perm_set_command_reset: "Dieser Befehl wurde zurückgesetzt",
	perm_set_no_modified: "Keine Berechtigung geändert",
	perm_command_delete_dont_exist:
		"Für den angegebenen Befehl sind keine Berechtigungen festgelegt.",
	perm_command_delete_command_deleted:
		"Berechtigungen für Befehl gelöscht: `${commands}`",
	perm_command_delete_specify_command:
		"Sie müssen einen Befehl angeben, um dessen Berechtigungen zu löschen.",
	perm_command_delete_all_one:
		"Sie müssen eine Option angeben, um eine Berechtigung zu löschen.",
	perm_command_delete_all_one_option:
		"Sie können nur eine Option angeben, um eine Berechtigung zu löschen.",
	perm_command_delete_all_zero_change:
		"Der von Ihnen angegebene Berechtigungstyp wurde in keinem Befehl verwendet.",
	perm_command_delete_all_command_ok:
		"\nErfolgreich **${changeCount}** verschachtelte `${type}`-Berechtigungen (${value}) aus der Datenbank gelöscht.",
	commandlimit_current_value: "${count} Nutzung(en) pro ${time}",
	commandlimit_invalid_value:
		"Die für das Befehlslimit angegebenen Werte sind ungültig.",
	commandlimit_missing_command: "Du musst einen Befehl angeben.",
	commandlimit_set_success:
		"Das Limit für `${command}` wurde auf `${limit}` gesetzt.",
	commandlimit_reset_success:
		"Das Limit für `${command}` wurde zurückgesetzt.",
	commandlimit_reset_missing: "Für `${command}` ist kein Limit konfiguriert.",
	commandlimit_list_title: "Konfigurierte Befehlslimits",
	commandlimit_list_item: "- `${command}`: ${limit}",
	commandlimit_list_empty:
		"In diesem Server ist kein Befehlslimit konfiguriert.",
	commandlimit_rate_limited:
		"Du hast das Limit für diesen Befehl erreicht. Versuche es in ${time} erneut.",

	// /perm roles
	perm_roles_created_role: "Folgende Rollen wurden erstellt: ${roles}",
	perm_roles_already_upate:
		"Alle Rollen existieren bereits und sind auf dem neuesten Stand.",
	perm_roles_error:
		"Bei der Erstellung oder Aktualisierung der Rollen ist ein Fehler aufgetreten.",
	perm_roles_not_owner:
		"Nur der Serverbesitzer kann Berechtigungsstufen-Rollen hinzufügen.",

	// /perm edit-roles
	perm_edit_roles_command_ok:
		"Die Berechtigung ${permName} wurde auf die Rolle ${strRole} geändert",

	// /toggle-react
	toggle_react_command_work:
		"<@${authorId}>, jetzt wenn ein Mitglied eine Begrüßungsnachricht sendet, wird der Bot **{activeMsg}**",
	toggle_react_doesnt_react: "nicht mehr reagieren",
	toggle_react_react: "reagieren",

	// /remove-react
	remove_react_command_work:
		"<@${authorId}>, jetzt wenn ein Mitglied `${message}` sendet, wird der Bot **nicht mehr reagieren**.",

	// /add-react
	add_react_command_err_emojis:
		"Das Emoji `{emoji}` für die Reaktion ist kein gültiges Emoji!",
	add_react_command_err_message:
		"Du musst die Nachricht angeben, die die Reaktion auslösen soll!",
	add_react_command_bad_word:
		"Dieses Wort kann nicht für eine automatische Reaktion verwendet werden: Es darf keinen Punkt enthalten.",
	add_react_command_work:
		"<@${authorId}>, jetzt wenn ein Mitglied `${message}` sendet, wird der Bot **mit {emoji} reagieren**.",

	// /list-react
	list_react_nothing_found:
		"Keine Daten gefunden, bitte füge erst welche hinzu.",
	list_react_embed_msg:
		"Wenn jemand **`${key}`** sendet, werde ich **mit ${value} reagieren**.\n",

	// /autoreact
	autoreact_embed_title: "Autoreact-Konfiguration",
	autoreact_embed_desc:
		"Wenn eine neue Nachricht im angegebenen Kanal gesendet wird, reagiert der Bot mit den angegebenen Emojis.",
	autoreact_embed_autofields_value: "Reaktion: ${reaction}",
	autoreact_embed_autofields_none_value:
		"Keine Autoreact-Konfiguration festgelegt.",
	autoreact_embed_footer:
		"Seite ${currentPage} von ${totalPage} • Gesamtreaktionen: ${totalReact}",
	autoreact_btn_add_name: "Kanal hinzufügen",
	autoreact_btn_remove_name: "Kanal entfernen",
	autoreact_max_25:
		"Maximal 25 Autoreact-Konfigurationen können festgelegt werden.",
	autoreact_menu_add_place: "Wählen Sie einen Kanal zum Hinzufügen",
	autoreact_awaiting1_msg:
		"Bitte wählen Sie einen Kanal, den Sie zum Autoreact-Modul hinzufügen möchten.",
	autoreact_modal_title: "Autoreact-Konfiguration",
	autoreact_modal_fields1_label: "Die Reaktion (Emoji)",
	autoreact_invalid_emoji:
		"Ungültiges Emoji. Bitte geben Sie ein gültiges Emoji ein.",
	autoreact_add_command_ok: "Die Autoreact-Konfiguration wurde festgelegt.",
	autoreact_remove_not_found: "Keine Autoreact-Konfigurationen festgelegt.",
	autoreact_menu_remove_place: "Wählen Sie einen Kanal zum Entfernen",
	autoreact_awaiting_remove_msg:
		"Bitte wählen Sie einen Kanal, den Sie aus dem Autoreact-Modul entfernen möchten.",
	autoreact_remove_command_ok:
		"Die Autoreact-Konfiguration für diesen Kanal wurde entfernt.",

	// Member Count commands
	// /membercount

	// /membercount
	membercount_title: "Mitgliederzähler",
	membercount_state_on:
		"${emoji_Yes} Aktive Zähler: ${counterCount}. iHorizon aktualisiert sie alle 5 Minuten.",
	membercount_state_off:
		"${emoji_No} Noch kein Zähler: Wähle unten einen aus und dann seinen Sprachkanal, oder lass iHorizon ihn erstellen.",
	membercount_counter_member: "Mitglieder",
	membercount_counter_online: "Mitglieder online",
	membercount_counter_bot: "Bots",
	membercount_counter_voice: "Mitglieder im Sprachkanal",
	membercount_counter_boost: "Boosts",
	membercount_counter_roles: "Rollen",
	membercount_counter_channel: "Kanäle",
	membercount_help_member:
		"Alle Mitglieder des Servers, Bots eingeschlossen.",
	membercount_help_online:
		"Mitglieder, die online, abwesend oder beschäftigt sind.",
	membercount_help_bot: "Bots auf dem Server.",
	membercount_help_voice: "Mitglieder, die gerade in einem Sprachkanal sind.",
	membercount_help_boost: "Server-Boosts.",
	membercount_help_roles: "Rollen des Servers, @everyone eingeschlossen.",
	membercount_help_channel: "Kanäle des Servers, Kategorien eingeschlossen.",
	membercount_default_member: "Mitglieder: {MemberCount}",
	membercount_default_online: "Online: {OnlineCount}",
	membercount_default_bot: "Bots: {BotCount}",
	membercount_default_voice: "Im Sprachkanal: {VoiceCount}",
	membercount_default_boost: "Boosts: {BoostCount}",
	membercount_default_roles: "Rollen: {RolesCount}",
	membercount_default_channel: "Kanäle: {ChannelCount}",
	membercount_name_hint: "Im Kanalnamen wird ${placeholder} zur Zahl.",
	membercount_value_off: "Aus",
	membercount_value_gone: "Kanal gelöscht",
	membercount_value_paused: "pausiert",
	membercount_pick_channel: "Sprachkanal, der diesen Zähler zeigt",
	membercount_create: "Kanal erstellen",
	membercount_rename: "Namen ändern",
	membercount_turn_off: "Ausschalten",
	membercount_turn_on: "Einschalten",
	membercount_remove: "Entfernen",
	membercount_modal_title: "Name des Zählerkanals",
	membercount_name_missing:
		"${emoji_No} Der Name braucht ${placeholder}: Daraus wird die Zahl.",
	membercount_channel_used:
		"${emoji_No} ${channel} zeigt schon den Zähler **${counter}**.",
	membercount_channel_cant:
		"${emoji_No} iHorizon kann ${channel} nicht umbenennen: Gib ihm dort ${permissions}.",
	membercount_created:
		"${emoji_Yes} ${channel} wurde oben im Server erstellt. Niemand kann beitreten: Der Kanal zeigt nur die Zahl.",
	membercount_create_failed:
		"${emoji_No} iHorizon konnte den Kanal nicht erstellen: Es braucht die Berechtigung Kanäle verwalten.",
	membercount_saved: "Gespeichert.",
	membercount_removed:
		"Zähler entfernt. Sein Kanal bleibt: Lösche ihn auf Discord, wenn du ihn nicht mehr brauchst.",
	membercount_rename_limit:
		"Discord erlaubt nur zwei Umbenennungen eines Kanals alle 10 Minuten: Eine Änderung kann ein paar Minuten dauern.",
	membercount_expired: "Panel geschlossen: Starte `/membercount` erneut",
	membercount_log_title: "Mitgliederzähler",
	membercount_log_desc:
		"<@${authorId}> hat den Zähler **${counter}** mit `/membercount` geändert.",

	// Music commands
	// /p, /loop, /nowplaying, /pause, /resume, /skip, /stop, /queue, /shuffle

	music_library_liked_name: "Lieblingssongs",
	music_audio_unavailable:
		"🔄 Der Musikserver startet neu. Deine Musik läuft in ein paar Sekunden von selbst an derselben Stelle weiter, versuch es gleich noch einmal.",
	music_requester_only:
		"${emoji_No} Nur wer diesen Titel angefordert hat oder ein Server-Manager kann das tun.",
	music_manager_only: "${emoji_No} Nur ein Server-Manager kann das tun.",
	clear_queue_command_own:
		"${emoji_Security} Deine Titel wurden aus der Warteschlange entfernt (${removed}). Die der anderen bleiben.",
	music_cannot:
		"${emoji_No} Du musst im selben Sprachkanal wie ich sein, um diesen Befehl zu verwenden!",

	// /p
	p_not_in_voice_channel:
		"Sie müssen mit einem Sprachkanal verbunden sein, um diesen Befehl zu verwenden!",
	p_embed_title: "Keine Ergebnisse",
	p_not_allowed:
		"Der von Ihnen gesendete Link wird von diesem Bot nicht unterstützt. Bitte verwenden Sie autorisierte Musik-Streaming-Dienste wie Deezer, Spotify, Soundcloud usw.",
	p_attachment_too_large:
		"${emoji_No} Die angehängte Datei überschreitet das 10MB-Limit und kann nicht gelesen werden.",

	// /loop
	loop_no_queue: "Es gibt keine Warteschlange!",
	loop_command_work: "{mode} | Loop-Modus aktualisiert",

	// /nowplaying
	nowplaying_no_queue: "Es wird gerade nichts abgespielt",
	nowplaying_message_embed_title: "Jetzt wird abgespielt",
	nowplaying_resume_button: "${author} **setzt** die Musik fort!",
	nowplaying_pause_button: "${author} **pausiert** die Musik!",
	nowplaying_lyrics_button:
		"Die Liedtexte für dieses Lied wurden nicht gefunden",
	nowplaying_stop_buttom: "${author} **stoppt** die Musik!",
	nowplaying_header: "Läuft gerade in ${channel}",
	nowplaying_requested_by: "Gewünscht von ${user}",
	nowplaying_paused: "Pausiert",
	nowplaying_live: "Livestream",
	nowplaying_volume: "Lautstärke ${volume}%",
	nowplaying_loop_off: "Wiederholung aus",
	nowplaying_loop_track: "Titel wiederholen",
	nowplaying_loop_queue: "Warteschlange wiederholen",
	nowplaying_queue_count: "${count} in der Warteschlange",
	nowplaying_up_next: "Als Nächstes: ${track}",
	nowplaying_queue_end: "Letzter Titel der Warteschlange",
	nowplaying_ended: "Dieser Titel wird nicht mehr abgespielt.",
	nowplaying_button_pause: "Pause",
	nowplaying_button_resume: "Fortsetzen",
	nowplaying_button_skip: "Überspringen",
	nowplaying_button_stop: "Stoppen",
	nowplaying_button_lyrics: "Songtext",
	nowplaying_button_open: "Öffnen",
	nowplaying_skip_button: "${author} hat den Titel **übersprungen**!",
	nowplaying_loop_button:
		"${author} hat den Wiederholungsmodus geändert: **${mode}**",

	// /pause
	pause_no_queue:
		"${emoji_Warning_Icon} - Sie befinden sich nicht in einem Sprachkanal!",
	pause_nothing_playing: "Es wird nichts abgespielt",
	pause_var_paused: "pausiert",
	pause_var_err: "ein Fehler ist aufgetreten",

	// /resume
	resume_nothing_playing: "Es wird nichts abgespielt",
	resume_command_work: "wurde erfolgreich fortgesetzt",

	// /skip
	skip_not_in_voice_channel:
		"${emoji_Warning_Icon} - Sie befinden sich nicht in einem Sprachkanal!",
	skip_nothing_playing: "Es wird nichts abgespielt",
	skip_command_work: "{queue} wurde übersprungen",

	// /stop
	stop_nothing_playing: "Es wird nichts abgespielt",
	stop_command_work: "Warteschlange gestoppt",

	// /queue
	queue_iam_not_voicec: "Ich bin nicht in einem Sprachkanal",
	queue_no_queue: "Es gibt keine Warteschlange",
	queue_title: "Warteschlange",
	queue_time_left: "noch ${duration}",
	queue_now_playing: "Läuft gerade",
	queue_up_next: "Als Nächstes",
	queue_page: "Seite ${page}/${pages}",
	queue_button_shuffle: "Mischen",
	queue_button_refresh: "Aktualisieren",
	queue_jump_placeholder: "Zu einem Titel springen…",
	queue_shuffled: "${author} hat die Warteschlange **gemischt**!",
	queue_jumped: "${author} ist zu ${track} gesprungen!",

	// /shuffle
	shuffle_no_queue: "Ich bin nicht in einem Sprachkanal",
	shuffle_no_enought:
		"Es gibt nicht genug Titel in der Warteschlange, um zu **mischen**",
	shuffle_command_work: "Ich habe die Warteschlange **gemischt**",

	// /music history
	history_no_entries: "Es gibt keinen Eintrag in diesem Wettbewerb.",
	history_title: "Zuletzt gespielt auf ${guild}",
	history_summary:
		"${count} Titel, ${duration} Musik in den letzten 30 Tagen",
	history_top_artist:
		"Meistgespielter Künstler: **${artist}** (${count}× gespielt)",
	history_top_listener: "Die meisten Wünsche: ${user} (${count})",
	history_legacy_note:
		"Aufgezeichnet, bevor Titeldetails gespeichert wurden:",
	history_page: "Seite ${page} von ${pages}",
	history_kept: "30 Tage gespeichert",
	history_button_previous: "Zurück",
	history_button_next: "Weiter",
	history_button_export: "Exportieren",
	history_button_clear: "Leeren",
	history_clear_confirm:
		"${emoji} Den gesamten Musikverlauf dieses Servers leeren? Das lässt sich nicht rückgängig machen.",
	history_button_confirm_clear: "Verlauf leeren",
	history_button_cancel: "Abbrechen",
	history_cleared: "${emoji} Der Musikverlauf dieses Servers ist geleert.",
	history_clear_forbidden:
		"${emoji} Zum Leeren des Verlaufs brauchst du die Berechtigung Server verwalten.",
	history_not_yours:
		"${emoji} Diese Knöpfe gehören der Person, die diesen Verlauf geöffnet hat. Nutze /music history für deinen eigenen.",
	history_export_ready: "${emoji} Der vollständige Verlauf, neueste zuerst:",

	// /music lyrics
	lyrics_embed_title_unknown: "Unbekannter Titel",
	lyrics_embed_author_name_unknown: "Unbekannter Autor",
	lyrics_not_found: "Keine Liedtexte gefunden",

	// /music clear-queue
	clear_queue_command_ok:
		"${emoji_Security} | Die Musikwarteschlange auf diesem Discord-Server wurde geleert.",

	// /music trackinfo
	music_lyrics: "Liedtexte",

	music_volume_command_ok:
		"${emoji_Yes} **Lautstärke auf** `${query}`% **gesetzt**",
	music_volume_default_saved:
		"${emoji_Yes} **Standardlautstärke auf** `${query}`% **gesetzt** — gilt für die nächsten Titel.",

	// /music dj
	music_dj_panel_title: "DJ-Rolle",
	music_dj_panel_desc:
		"Wähle eine DJ-Rolle und lege dann fest, welche Musikaktionen ihre Mitglieder steuern dürfen — auch wenn sie den Titel nicht selbst in die Warteschlange gestellt haben. Server-Manager behalten immer die volle Kontrolle.",
	music_dj_select_role: "DJ-Rolle auswählen",
	music_dj_field_role: "DJ-Rolle",
	music_dj_no_role: "keine — wähle unten eine aus",
	music_dj_field_allowed: "Erlaubte Aktionen",
	music_dj_none: "noch keine",
	music_dj_action_skip: "Überspringen",
	music_dj_action_previous: "Zurück",
	music_dj_action_pause: "Pause / Fortsetzen",
	music_dj_action_stop: "Stopp",
	music_dj_action_shuffle: "Mischen",
	music_dj_action_loop: "Wiederholen",
	music_dj_action_volume: "Lautstärke",
	music_dj_action_skipTo: "Zu einem Titel springen",
	music_dj_action_clear: "Warteschlange leeren",
	music_dj_action_removeOthers: "Titel anderer entfernen",

	// /music apo
	music_apo_download_failed:
		"${emoji_No} | Die Datei konnte nicht heruntergeladen werden, versuche es erneut.",
	music_apo_no_node: "${emoji_No} | Gerade ist kein Audio-Node verbunden.",
	music_apo_unsupported:
		"${emoji_No} | Dieser Audio-Node unterstützt keine APO-Filter (er braucht Wavyzon mit dem `apo`-Plugin).",
	music_apo_invalid:
		"${emoji_No} | Der Audio-Node hat diese Konfiguration abgelehnt: `${error}`",
	music_apo_warnings: "Übersprungene Zeilen (${count}):",

	// Giveaway commands
	// /end, /start, /reroll

	// /end
	end_not_admin:
		"Sie müssen die Berechtigung haben, Nachrichten zu verwalten, um dieses Giveaway zu beenden.",
	end_not_find_giveaway: "Konnte kein Giveaway für `${gw}` finden.",
	end_confirmation_message:
		"Das Giveaway endet in weniger als (${timeEstimate}) Sekunden...",
	end_logs_embed_title: "Giveaway-Logs",
	end_logs_embed_description:
		"<@${authorId}> hat Giveaways mit dieser ID beendet: ${messageId}",
	end_command_error: "Dieses Giveaway ist bereits beendet!",

	// /start
	start_not_perm:
		"Sie müssen die Berechtigung haben, Nachrichten zu verwalten, um Giveaways zu starten.",
	start_is_not_valid: "Sie müssen eine gültige Anzahl von Gewinnern angeben!",
	start_confirmation_command: "Giveaway gestartet in ${giveawayChannel}!",
	start_logs_embed_title: "Giveaway-Logs",
	start_logs_embed_description:
		"<@${authorId}> hat ein Giveaway gestartet in: ${giveawayChannel}",
	start_time_not_valid:
		"${author}, die von Ihnen angegebene Dauer des Giveaways ist ungültig, bitte versuchen Sie es erneut!",
	start_invalid_invites_req_value:
		"${emoji_No} | Der Wert für 'Einladungen' ist ungültig! Es muss eine Anzahl angegeben werden, z.B. X Einladungen, um am Giveaway teilzunehmen!",
	start_invalid_messages_req_value:
		"${emoji_No} | Der Wert für 'Nachrichten' ist ungültig! Es muss eine Anzahl angegeben werden, z.B. X Nachrichten, um am Giveaway teilzunehmen!",
	start_invalid_roles_req_value:
		"${emoji_No} | Die Rolle für den Wert 'Rollen' wurde nicht gefunden! Eine Rollen-ID muss angegeben werden, um am Giveaway teilzunehmen!",

	// /reroll
	reroll_not_perm:
		"Sie müssen die Berechtigung haben, Nachrichten zu verwalten, um dieses Giveaway erneut auszulosen.",
	reroll_dont_find_giveaway: "Konnte kein Giveaway für `{args}` finden.",
	reroll_command_work: "Giveaway erneut ausgelost!",
	reroll_logs_embed_title: "Giveaway-Logs",
	reroll_logs_embed_description:
		"<@${authorId}> hat Giveaways mit dieser ID erneut ausgelost: ${messageId}",
	reroll_command_error: "Fehler!",
	reroll_message_unreadable:
		"Ich kann die Nachricht dieses Gewinnspiels nicht lesen: Gib mir die Berechtigung ${permission} in seinem Kanal und versuche es erneut. Das Gewinnspiel bleibt erhalten.",
	reroll_giveaway_not_over: "Dieses Gewinnspiel ist noch nicht beendet!",

	// /get-all
	gw_getall_embed_title: "Liste der Giveaway(s) für ${guildName}",
	gw_getall_embed_fields:
		"${Channel} [Hier ansehen](${MessageURL}) \n**Läuft ab in** ${ExpireIn}",

	// /get-data
	gw_getdata_embed_title: "Informationen zum Giveaway!",
	gw_getdata_embed_fields_channel: "Kanal",
	gw_getdata_embed_fields_amountWinner: "Gewinneranzahl",
	gw_getdata_embed_fields_value_amountWinner: "`${winnerCount}` Gewinner",
	gw_getdata_embed_fields_prize: "Preis",
	gw_getdata_embed_fields_value_prize: "`${prize}`",
	gw_getdata_embed_fields_hostedBy: "Veranstaltet von",
	gw_getdata_embed_fields_isEnded: "Ist beendet?",
	gw_getdata_embed_fields_isValid: "Ist gültig?",
	gw_getdata_embed_fields_time: "Endet um",
	gw_getdata_embed_fields_entriesAmount: "Anzahl der Einträge",
	gw_getdata_embed_fields_winners: "Gewinner",
	gw_getdata_embed_fields_value_entriesAmount:
		"**${entries}** (Verwende `/gw list-entries giveaway-id:${giveawayId}` für weitere Informationen)",
	gw_getdata_yes: "`Ja`",
	gw_getdata_no: "`Nein`",
	gw_doesnt_exit:
		"Die Werbegeschenke sind nicht erreichbar oder existieren nicht.",

	// /go
	gw_go_panel_title: "Giveaway-Panel",
	gw_go_panel_desc:
		"Bereite unten dein Giveaway vor und starte es. Nutze die Menüs, um jede Einstellung zu ändern.",
	gw_go_select_placeholder: "Einstellung bearbeiten",
	gw_go_opt_prize: "Preis",
	gw_go_opt_duration: "Dauer",
	gw_go_opt_winners: "Gewinner",
	gw_go_opt_requirement: "Teilnahmevoraussetzung",
	gw_go_opt_image: "Vorschaubild",
	gw_go_channel_placeholder: "Giveaway-Kanal",
	gw_go_launch_buttontitle: "Starten",
	gw_go_cancel_buttontitle: "Abbrechen",
	gw_go_req_none: "Keine",
	gw_go_req_invites: "Einladungen",
	gw_go_req_messages: "Nachrichten",
	gw_go_req_roles: "Rollen",
	gw_go_req_value_dsc: "Erforderlicher Wert: **${value}**",
	gw_go_started: "Das Giveaway wurde in ${channel} gestartet!",
	gw_go_cancelled: "Panel geschlossen, es wurde nichts gestartet.",
	gw_go_expired:
		"Das Panel ist abgelaufen, bevor das Giveaway gestartet wurde.",
	gw_go_need_prize:
		"${emoji_No} | Du musst einen Preis festlegen, bevor du das Giveaway startest!",
	gw_go_need_duration:
		"${emoji_No} | Du musst eine gültige Dauer festlegen, bevor du das Giveaway startest!",
	gw_go_need_winners:
		"${emoji_No} | Du musst eine gültige Gewinneranzahl festlegen, bevor du das Giveaway startest!",
	gw_go_channel_error:
		"${emoji_No} | Der ausgewählte Kanal kann keine Nachrichten empfangen!",
	gw_go_invalid_image: "${emoji_No} | Diese Bild-URL ist ungültig!",
	gw_go_modal_prize: "Preis festlegen",
	gw_go_modal_prize_label: "Preis",
	gw_go_modal_duration: "Dauer festlegen",
	gw_go_modal_duration_label: "Dauer (zum Beispiel: 2d oder 12h30)",
	gw_go_modal_winners: "Gewinneranzahl festlegen",
	gw_go_modal_winners_label: "Anzahl der Gewinner",
	gw_go_modal_req_title: "Teilnahmevoraussetzung",
	gw_go_modal_req_type_label: "Voraussetzungstyp",
	gw_go_modal_req_value_label: "Voraussetzungswert (Rollen-ID oder Zahl)",
	gw_go_modal_image: "Vorschaubild festlegen",
	gw_go_modal_image_label: "Bild-URL",
	gw_go_modal_image_help:
		"Gib den Link eines Bildes an oder sende eine Datei. Bei beidem wird der Link verwendet.",
	gw_go_modal_image_file_label: "Oder sende ein Bild",
	gw_go_modal_image_file_desc: "PNG, JPEG, GIF oder WebP, höchstens 8 MB",
	gw_go_image_needed:
		"${emoji_No} | Gib den Link eines Bildes an oder sende eine Datei!",
	gw_go_invalid_file:
		"${emoji_No} | Diese Datei kann nicht verwendet werden: Sende ein PNG-, JPEG-, GIF- oder WebP-Bild mit höchstens 8 MB!",
	gw_go_image_file: "Bild gesendet",
	gw_go_opt_remove_image: "Bild entfernen",
	gw_go_back_button: "Zurück zur Bearbeitung",
	gw_go_back_expires: "Dieser Button läuft ${time} ab.",

	gw_card_running: "Gewinnspiel von ${host}",
	gw_card_over: "Gewinnspiel beendet, von ${host}",
	gw_card_ends: "Endet",
	gw_card_ended: "Beendet",
	gw_card_hint:
		"Drücke den Button, um teilzunehmen, und noch einmal, um auszusteigen",

	// /gw config
	gw_config_title: "Aussehen der Gewinnspiele",
	gw_config_desc:
		"Wähle, wie die Gewinnspiele dieses Servers aussehen. Eine Änderung gilt für danach gestartete Gewinnspiele.",
	gw_config_style: "Aussehen",
	gw_config_style_embed: "iHorizons Embed",
	gw_config_style_embed_dsc: "Das klassische Aussehen",
	gw_config_style_custom: "Deine Embeds",
	gw_config_style_custom_dsc: "Embeds aus /utils embed oder dem Dashboard",
	gw_config_style_card: "iHorizons Karte",
	gw_config_style_card_dsc:
		"Moderne Karte: großes Bild, klare Infos, Buttons darin",
	gw_config_running: "Während es läuft",
	gw_config_ended: "Wenn es beendet ist",
	gw_config_no_embed_hint:
		"Noch kein Embed gewählt: iHorizons Embed wird verwendet.",
	gw_config_variables: "Variablen",
	gw_config_variables_help:
		"Erwähnungen und Daten erscheinen nur in der Beschreibung und den Feldern eines Embeds.",
	gw_config_button_embeds: "Embeds wählen",
	gw_config_button_preview_running: "Vorschau: läuft",
	gw_config_button_preview_ended: "Vorschau: beendet",
	gw_config_modal_title: "Embeds der Gewinnspiele",
	gw_config_modal_running_label: "Embed-Code, während es läuft",
	gw_config_modal_ended_label: "Embed-Code, wenn es beendet ist",
	gw_config_modal_desc: "Leer: iHorizons Embed wird verwendet",
	gw_config_embed_not_found:
		"${emoji_No} | Unter dem Code `${embed_id}` ist kein Embed gespeichert!",
	gw_config_sample_prize: "Discord Nitro (1 Monat)",

	// Moderation commands
	// /ban, /kick, /clear, /lock, /unlock, /avatar, /lockall,
	// /unban, /tempmute, /unmute

	// /avatar

	// /ban
	ban_not_permission:
		"${emoji_No} | Sie haben keine Berechtigung, Mitglieder zu bannen.",
	ban_dont_found_member: "🔍 | Dieses Mitglied konnte nicht gefunden werden",
	ban_dont_have_perm_myself:
		"${emoji_No} | Ich habe keine Berechtigung, Mitglieder zu bannen!",
	ban_try_to_ban_yourself:
		"${emoji_No} | Sie können sich nicht selbst bannen!",
	ban_attempt_ban_higter_member:
		"${emoji_Stop} Sie können Benutzer mit höherer Rolle als Sie nicht bannen...",
	ban_cant_ban_member: "${emoji_No} | Ich kann dieses Mitglied nicht bannen",
	ban_message_to_the_banned_member:
		"Du wurdest von diesem Server gebannt: `${guildName}` aus folgendem Grund: **`${reason}`**",
	ban_command_work: "<@${memberId}> gebannt von <@${authorId}>",
	ban_logs_embed_title: "Ban-Logs",
	ban_logs_embed_description: "<@${memberId}> gebannt von <@${authorId}>",

	// Einspruchsserver (GUILD.APPEAL): an eine Bann-DM angehängt oder bei einem stillen Bann gesendet
	appeal_server_ban_dm:
		"Sie können diesen Bann auf dem Einspruchsserver dieses Servers anfechten: ${invite}",
	appeal_server_ban_dm_standalone:
		"Sie wurden von **${guildName}** gebannt. Sie können diesen Bann hier anfechten: ${invite}",
	appeal_server_set:
		"${emoji_Yes} | Der Einspruchsserver ist jetzt **${guildName}**. Gebannte Mitglieder erhalten vor dem Bann eine Einladung dorthin.",
	appeal_server_disabled:
		"${emoji_Yes} | Der Einspruchsserver ist deaktiviert. Gebannte Mitglieder erhalten keine Einspruchseinladung mehr.",
	appeal_server_invalid:
		"${emoji_No} | iHorizon ist nicht auf diesem Server oder kann dort keine Einladung erstellen. Wählen Sie einen Server, auf dem iHorizon ist.",
	appeal_server_missing_arg:
		"${emoji_No} | Geben Sie die ID des Einspruchsservers an oder `off`, um ihn zu deaktivieren.",

	// /kick
	kick_not_permission:
		"${emoji_No} | Sie haben keine Berechtigung, Mitglieder zu kicken.",
	kick_dont_have_permission:
		"${emoji_No} | Ich habe keine Berechtigung, Mitglieder zu kicken!",
	kick_attempt_kick_your_self:
		"${emoji_No} | Sie können sich nicht selbst kicken!",
	kick_attempt_kick_higter_member:
		"${emoji_Stop} Sie können Benutzer mit höherer Rolle als Sie nicht kicken...",
	kick_message_to_the_banned_member:
		"Sie wurden von diesem Server gekickt: **${guildName}** von `${authorUsername}`",
	kick_command_work: "${member} gekickt von ${author}",
	kick_logs_embed_title: "Kick-Logs",
	kick_logs_embed_description: "${member} gekickt von <@${authorId}>",

	// /clear
	clear_dont_have_permission:
		"${emoji_No} | Sie haben keine Berechtigung `MANAGE_MESSAGES`.",
	clear_max_message_limit:
		"${emoji_No} | Ich kann nicht mehr als 99 Nachrichten auf einmal löschen!",
	clear_channel_message_deleted: "${messageCount} Nachrichten gelöscht!",
	clear_logs_embed_title: "Löschen von Nachrichten-Logs",
	clear_logs_button_transcript: "Transkript",
	clear_logs_embed_description:
		"<@${authorId}> hat ${messageCount} Nachrichten in <#${channelId}> gelöscht",
	clear_command_no_message: "Keine Nachrichten zum Löschen in diesem Kanal",

	// /lock
	lock_dont_have_permission:
		"${emoji_No} | Du hast keine Berechtigung, Kanäle zu sperren.",
	lock_logs_embed_title: "Sperrprotokoll",
	lock_logs_embed_description: "<@${authorId}> hat <#${channelId}> gesperrt.",

	// /unlock
	unlock_dont_have_permission:
		"${emoji_No} | Du hast keine Berechtigung, Kanäle zu entsperren.",
	unlock_logs_embed_title: "Entsperrprotokoll",
	unlock_logs_embed_description:
		"<@${authorId}> hat <#${channelId}> entsperrt.",

	// /lockall
	lockall_dont_have_permission:
		"${emoji_No} | Du hast keine Berechtigung, alle Kanäle zu sperren.",
	lockall_logs_embed_title: "Sperrprotokoll für alle Kanäle",
	lockall_logs_embed_description: "<@${authorId}> hat alle Kanäle gesperrt!",

	// /unlockall
	unlockall_logs_embed_title: "Entsperrprotokoll für alle Kanäle",
	unlockall_logs_embed_description:
		"<@${authorId}> hat alle Kanäle entsperrt!",

	// /unban
	unban_dont_have_permission:
		"${emoji_No} | Du hast keine Berechtigung, Mitglieder zu entbannen.",
	unban_bot_dont_have_permission:
		"${emoji_No} | Ich habe keine Berechtigung dazu.",
	unban_there_is_nobody_banned:
		"${emoji_No} | **Es gibt niemanden, der von diesem Server verbannt wurde!**",
	unban_the_member_is_not_banned:
		"${emoji_No} | **Die angegebene ID ist von diesem Server nicht verbannt!**",
	unban_logs_embed_title: "Entbannungsprotokoll",
	unban_logs_embed_description:
		"<@${userID}> wurde von <@${authorId}> von diesem Server entbannt!",
	unban_reason: "Es wurde keine Begründung angegeben.",

	// /tempmute
	tempmute_dont_have_permission:
		"${emoji_No} | Du hast keine Berechtigung, Mitglieder zu temporär stummschalten.",
	tempmute_i_dont_have_permission:
		"${emoji_No} | Ich habe keine Berechtigung.",
	tempmute_cannot_mute_yourself:
		"${emoji_No} | Du kannst dich nicht selbst stummschalten!",
	tempmute_already_muted: "Dieser Benutzer ist bereits stummgeschaltet!",
	tempmute_unmuted_by_time: "<@${tomuteId}> wurde wieder freigeschaltet!",
	tempmute_logs_embed_title: "Tempmute-Protokolle",
	tempmute_logs_embed_description:
		"<@${authorId}> stummschaltete <@${tomuteId}> für ${duration}\n**Grund**: `${reason}`",
	tempmute_reason_create_roles:
		"Erstellen von temporären stummschaltbaren Rollen!",
	tempmute_tomute_is_admin:
		"${emoji_No} | Der Benutzer hat Administratorrechte, ich kann ihn nicht stummschalten.",
	tempmute_tomute_highest_role_or_same:
		"${emoji_No} | **Meine Rolle auf diesem Server ist niedriger oder gleich ${tomute}. Ich kann dieses Mitglied nicht moderieren.**",
	tempmute_cannot_mute_higher_role:
		"${emoji_No} | **${tomute}'s role is higher than or equal to yours. You cannot timeout this member.**",
	moderation_target_higher_role:
		"${emoji_No} | **Die Rolle von ${member} ist höher oder gleich deiner. Du kannst das bei diesem Mitglied nicht tun.**",
	tempmute_tomute_max_time_passed:
		"\n-# ${emoji_VC_OpenChat} Discord hat ein Limit von 28 Tagen für einen Mute. Ich habe 28 Tage angewendet.",

	// /temprole
	temprole_dont_have_permission:
		"${emoji_No} | Du hast keine Berechtigung, temporäre Rollen hinzuzufügen.",
	temprole_i_dont_have_permission:
		"${emoji_No} | Ich habe keine Berechtigung.",
	temprole_cannot_add_yourself:
		"${emoji_No} | Du kannst dir selbst keine temporäre Rolle geben!",
	temprole_already_has_role:
		"Dieser Benutzer hat diese temporäre Rolle bereits!",
	temprole_removed_by_time:
		"Die temporäre Rolle von <@${tomuteId}> wurde entfernt!",
	temprole_logs_embed_title: "Temporäre Rollen Logs",
	temprole_logs_embed_description:
		"<@${authorId}> hat <@${tomuteId}> eine temporäre Rolle für ${duration} vergeben\n**Grund**: `${reason}`",
	temprole_tomute_is_admin:
		"${emoji_No} | Der Benutzer hat Administratorrechte, ich kann ihm keine temporäre Rolle geben.",
	temprole_tomute_highest_role_or_same:
		"${emoji_No} | **Meine Rolle auf diesem Server ist niedriger oder gleich wie ${tomute}. Ich kann dieses Mitglied nicht moderieren.**",
	temprole_tomute_max_time_passed:
		"\n-# ${emoji_VC_OpenChat} Die maximale Dauer für eine temporäre Rolle beträgt 1 Jahr. Ich habe 1 Jahr angewendet.",

	// /unmute
	unmute_dont_have_permission:
		"${emoji_No} | Du hast keine Berechtigung, Mitglieder temporär zu entstummschalten.",
	unmute_attempt_mute_your_self:
		"${emoji_No} | Du kannst dich nicht selbst stummschalten!",
	unmute_i_dont_have_permission: "${emoji_No} | Ich habe keine Berechtigung.",
	unmute_not_muted: "Dieser Benutzer ist nicht stummgeschaltet!",
	unmute_muted_role_doesnt_exist:
		"Die Rolle `stummgeschaltet` existiert nicht. Bitte stummschalten Sie den Benutzer **vor** der Erstellung der stummschaltbaren Rollen...",
	unmute_logs_embed_title: "Entstummschaltungs-Protokolle",
	unmute_logs_embed_description:
		"<@${authorId}> entstummschaltet <@${tomuteId}>",
	unmuteall_no_muted_members:
		"Es wurden keine stummgeschalteten Mitglieder gefunden.",
	unmuteall_audit_reason: "Alle entstummen",
	unmuteall_logs_embed_title: "Protokolle für globale Entstummung",
	unmuteall_logs_embed_description:
		"<@${authorId}> hat ${unmuted}/${total} Mitglieder entstummt.",

	// /warn
	warn_dont_have_permission:
		"${emoji_No} | Sie haben keine Berechtigung, ein Mitglied auf diesem Discord-Server zu verwarnen.",

	// /unwarn
	unwarn_cannot_found:
		"${emoji_No} ${member} scheint keine Verwarnungen in meiner Datenbank zu haben!",
	unwarn_cannot_found_id:
		"${emoji_No} ${member} die von dir angegebene Verwarnungs-ID ist nicht in meiner Datenbank",
	unwarn_logEmbed_title: "Protokolle aufgehobener Verwarnungen",
	unwarn_logEmbed_desc:
		"${author} hat die Verwarnung von ${member} aufgehoben",
	unwarn_dont_have_permission:
		"${emoji_No} | Sie haben keine Berechtigung, eine Verwarnung eines Mitglieds auf diesem Discord-Server zu entfernen.",

	// /clear-allwarns
	clear_allwarns_confirmation_message:
		"**Sind Sie wirklich sicher, dass Sie alle Verwarnungsdaten löschen möchten? Diese Aktion ist permanent und kann nicht rückgängig gemacht werden.** **Diese Aktion ist zerstörerisch!!**",
	clear_allwarns_command_ok:
		"Alle Verwarnungen auf diesem Discord-Server wurden gelöscht.",

	// /warnlist
	warnlist_no_data:
		"${emoji_No} ${member} scheint keine Verwarnungen in meiner Datenbank zu haben!",
	warnlist_dont_have_permission:
		"${emoji_No} | Sie haben keine Berechtigung, die Verwarnungen von Mitgliedern auf diesem Discord-Server zu verwalten.",

	// /baninfo
	baninfo_not_banned: "Benutzer ist nicht gebannt",
	baninfo_user_not_found: "Benutzer nicht gefunden",
	var_banned_by: "Gebannt von",
	var_ban_date: "Bann-Datum",

	// /warnungen-löschen

	// /tempban
	tempban_dont_have_permission:
		"Du hast keine Berechtigung, Mitglieder temporär zu bannen.",
	tempban_i_dont_have_permission:
		"Ich habe keine Berechtigung, Mitglieder zu bannen.",
	tempban_cannot_ban_yourself: "Du kannst dich nicht selbst bannen!",
	tempban_already_banned: "Dieser Benutzer ist bereits temporär gebannt!",
	tempban_unbanned_by_time: "**<@${userId}>** wurde entbannt!",
	tempban_logs_embed_title: "Temporäre Bannprotokolle",
	tempban_logs_embed_description:
		"**<@${executorId}>** hat **<@${userId}>** für **${duration}** temporär gebannt\n**Grund**: `${reason}`",
	tempban_user_is_admin:
		"Der Benutzer hat Administratorrechte, ich kann ihn nicht bannen.",
	tempban_user_highest_role_or_same:
		"Meine Rolle auf diesem Server ist niedriger oder gleich **${user}**. Ich kann dieses Mitglied nicht moderieren.",
	tempban_max_time_passed:
		"\n*Die maximale Zeit für einen temporären Bann beträgt 1 Jahr. Ich habe 1 Jahr angewendet.*",
	tempban_user_not_in_guild:
		"Dieser Benutzer ist nicht auf dem Server, kann aber trotzdem gebannt werden.",

	// Backup-Befehle
	// /backup

	// /backup
	backup_wait_please: "⏲ Bitte warten...",
	backup_not_admin:
		":x: | Du musst ein Administrator dieses Servers sein, um ein Backup anzufordern!",
	backup_i_dont_have_permission:
		"Ich habe keine Berechtigung `ADMINISTRATOR`",
	backup_command_work_on_creation:
		":white_check_mark: Backup erfolgreich erstellt.",
	backup_command_work_info_on_creation:
		"Das Backup wurde erstellt! ID: `${id}`!",
	backup_logs_embed_title_on_creation: "Backup-Protokolle",
	backup_logs_embed_description_on_creation:
		"<@${authorId}> Backup erstellen!",
	backup_dont_have_perm_on_load:
		":x: | Du musst ein Administrator dieses Servers sein, um ein Backup zu laden!",
	backup_i_dont_have_perm_on_load:
		"Ich habe keine Berechtigung `ADMINISTRATOR`",
	backup_unvalid_id_on_load: ":x: | Du musst eine gültige Backup-ID angeben!",
	backup_waiting_on_load: "${emoji_Yes} - Laden...",
	backup_error_on_load:
		":x: | Entschuldigung, ein Fehler ist aufgetreten... Bitte überprüfe, ob ich Administratorberechtigungen habe!",
	backup_error_when_fetch_backup_on_load:
		":x: | Kein Backup für ${backupID} gefunden!",
	backup_this_is_not_your_backup:
		"${emoji_No} | Dies ist nicht Ihre Sicherungskopie!",
	backup_backup_doesnt_exist: "FEHLER? Sicherungskopie existiert nicht.",
	backup_string_see_v:
		":placard:・Anzahl der Kategorien: `${categoryCount}`\n:hash:・Anzahl der Kanäle: `${channelCount}`",
	backup_all_of_your_backup: "**Alle Ihre Sicherungskopien:**",
	backup_string_see_another_v:
		":placard:・Anzahl der Kategorien: `${categoryCount}`\n:hash:・Anzahl der Kanäle: `${channelCount}`",
	backup_load_confirm:
		"${author},\n# EXTREM GEFÄHRLICHE AKTION\n# Sind Sie sicher, dass Sie dieses Backup laden möchten?\nDies wird alle aktuellen Kanäle, Rollen, Emojis, Bannungen, Konfigurationen... Ihres Servers ersetzen.\nDIESE AKTION IST NICHT UMKEHRBAR!",
	backup_not_load:
		"Das Backup wurde nicht geladen, die Aktion wurde auf Ihren Wunsch hin abgebrochen.",

	// /backup delete
	backup_really_want:
		"${emoji_Warning_Icon} Möchten Sie wirklich dieses Backup löschen?",
	backup_confirm_button: "Ja, dieses Backup löschen",
	backup_cancel_button: "Aktion abbrechen",
	backup_embed_title_succefully_deleted:
		"${emoji_Yes} Das Backup wurde erfolgreich gelöscht!",
	backup_embed_title_cancel_deletion:
		"${emoji_Yes} Das Backup wurde behalten!",
	backup_embed_title_timesup_deletion:
		"${emoji_No} Die Zeit ist abgelaufen. Das Backup wurde behalten!",

	// /backup manage
	backup_manage_nique_tes_mort:
		"Zugriff verweigert. Dieser Befehl ist nur dem Serverbesitzer vorbehalten.\n# Sie können den Backup-Schutz nicht deaktivieren, um die Serversicherheit zu gefährden.\n# Jeder Missbrauchsversuch wird gemeldet und blockiert.",
	backup_manage_admin: "alle Administratoren",
	backup_manage_owner: "Serverbesitzer",
	backup_manage_command_ok:
		"Das Backup-Modul wurde aktualisiert. Ab sofort kann ${allowed_user_string} Backups auf diesem Server erstellen oder laden.",
	// /backup panels
	backup_component_settings: "Servereinstellungen",
	backup_component_settings_desc:
		"Name, Bilder, Stufen, Systemkanäle, Begrüßungsbildschirm",
	backup_component_roles: "Rollen",
	backup_component_roles_desc:
		"Reihenfolge, Farben, Symbole und Berechtigungen",
	backup_component_channels: "Kanäle",
	backup_component_channels_desc:
		"Kategorien, Text, Sprache, Foren und Threads",
	backup_component_permissions: "Kanalberechtigungen",
	backup_component_permissions_desc:
		"Rollen- und Mitgliederausnahmen pro Kanal",
	backup_component_emojis: "Emojis",
	backup_component_emojis_desc: "Alle benutzerdefinierten Emojis des Servers",
	backup_component_stickers: "Sticker",
	backup_component_stickers_desc: "Statische und animierte Server-Sticker",
	backup_component_bans: "Banns",
	backup_component_bans_desc: "Gebannte Benutzer und die Gründe",
	backup_component_automod: "AutoMod-Regeln",
	backup_component_automod_desc: "Die nativen Moderationsregeln von Discord",
	backup_component_events: "Events",
	backup_component_events_desc: "Geplante Server-Events",
	backup_component_messages: "Nachrichten",
	backup_component_messages_desc: "Die letzten 20 Nachrichten jedes Kanals",
	backup_component_members: "Mitglieder",
	backup_component_members_desc:
		"Spitznamen und Rollen der aktuellen Mitglieder",
	backup_select_placeholder: "Wähle aus, was enthalten sein soll",
	backup_usage: "${count}/${max} Backups verwendet",
	backup_limit_reached:
		"Du hast das Limit von **${max} Backups** erreicht. Lösche zuerst eines mit `/backup delete`.",
	backup_busy:
		"Es läuft bereits ein Backup-Vorgang, versuche es gleich noch einmal.",
	backup_panel_expired:
		"Dieses Panel ist abgelaufen, führe den Befehl erneut aus.",
	backup_btn_create: "Backup erstellen",
	backup_btn_all: "Alles auswählen",
	backup_btn_load: "Löschen und wiederherstellen",
	backup_btn_schedule_save: "Zeitplan speichern",
	backup_btn_schedule_disable: "Deaktivieren",
	backup_create_title: "Neues Backup",
	backup_create_desc:
		"Wähle aus, was von **${guildName}** gesichert werden soll.",
	backup_create_progress:
		"${emoji} Backup wird erstellt, das kann eine Weile dauern...",
	backup_create_cancelled: "Backup abgebrochen.",
	backup_create_failed:
		"Das Backup konnte nicht gespeichert werden. Deiner Liste wurde nichts hinzugefügt.",
	backup_created_title: "Backup erstellt",
	backup_created_desc:
		"Deine Backup-ID lautet `${id}`. Verwende sie mit `/backup load`.",
	backup_created_partial:
		"**Konnte nicht gesichert werden und wird daher nicht wiederhergestellt:** ${parts}",
	backup_load_title: "Backup wiederherstellen",
	backup_load_desc: "Backup von **${guildName}**, erstellt am ${date}.",
	backup_load_warning:
		"**Das kann nicht rückgängig gemacht werden.** Alles Ausgewählte wird von diesem Server gelöscht und dann wiederhergestellt. Rollen werden anhand des Namens gefunden und aktualisiert, Mitglieder behalten sie also; im Backup fehlende Rollen werden nur entfernt, wenn auch die Kanäle wiederhergestellt werden.",
	backup_load_progress:
		"${emoji} Wiederherstellung läuft, das kann mehrere Minuten dauern...",
	backup_load_done_title: "Backup wiederhergestellt",
	backup_load_done_desc: "**${guildName}** wurde wiederhergestellt.",
	backup_load_report_line:
		"${emoji} **${label}**: ${okCount} wiederhergestellt",
	backup_load_report_failed: "(${failedCount} fehlgeschlagen)",
	backup_list_title: "Deine Backups",
	backup_list_empty:
		"Du hast noch kein Backup. Erstelle eines mit `/backup create`.",
	backup_list_entry:
		"**${guildName}** · ${mode} · ${date}\n`${id}`\n${categoryCount} Kategorien, ${channelCount} Kanäle",
	backup_list_manual: "Manuell",
	backup_list_auto: "Automatisch",
	backup_delete_title: "Dieses Backup löschen?",
	backup_delete_desc:
		"**${guildName}** `${id}`\n${categoryCount} Kategorien, ${channelCount} Kanäle",
	backup_delete_done: "Das Backup wurde gelöscht.",
	backup_delete_cancelled: "Das Backup wurde behalten.",
	backup_schedule_title: "Automatische Backups",
	backup_schedule_desc:
		"Sie werden in deinem Konto gespeichert und zählen zu deinem Limit. Nur die letzten ${maxAuto} automatischen Backups dieses Servers werden aufbewahrt.",
	backup_schedule_owner_only:
		"Nur der Serverbesitzer kann automatische Backups planen.",
	backup_schedule_status_on:
		"Aktiv: **${frequency}**, nächstes Backup ${next}",
	backup_schedule_status_off: "Es ist kein automatisches Backup geplant.",
	backup_schedule_frequency_placeholder: "Wähle die Häufigkeit",
	backup_frequency_1d: "Jeden Tag",
	backup_frequency_3d: "Alle 3 Tage",
	backup_frequency_1w: "Jede Woche",
	backup_frequency_2w: "Alle 2 Wochen",
	backup_frequency_1m: "Jeden Monat",
	backup_frequency_3m: "Alle 3 Monate",
	backup_frequency_6m: "Alle 6 Monate",
	backup_frequency_12m: "Jedes Jahr",
	backup_schedule_dm_limit:
		"Das automatische Backup von **${guildName}** wurde übersprungen: Du hast das Limit von ${max} Backups erreicht. Lösche eines mit `/backup delete`.",
	backup_schedule_dm_failed:
		"Das automatische Backup von **${guildName}** ist fehlgeschlagen. Es wird zum nächsten geplanten Zeitpunkt erneut versucht.",

	// Role Reactions
	// /reactionroles

	// /reactionroles
	reactionroles_dont_admin_added:
		":x: | Sie müssen ein Administrator dieses Servers sein, um diesen Befehl auszuführen!",
	reactionroles_embed_message_description_added:
		"__Wie man benutzt?__\n/rolesreaction add `<message id>` `<reaction>` `<rolesid>`\n/rolesreaction remove `<message id>` `<reaction>`\n/rolesreaction list `<message id>`",
	reactionroles_missing_reaction_added: "Fehlendes Argument: Reaktionsemote",
	reactionroles_invalid_emote_format_added:
		"${emoji_No} | Sie können mir kein `CUSTOM_EMOJI` im Format `<::xxx>` senden! Ich brauche nur deren ID!",
	reactionroles_logs_embed_title_added: "ReactionRoles-Protokolle",
	reactionroles_logs_embed_description_added:
		"<@${authorId}> hat eine Reaktionsrolle festgelegt: Nachricht: `${messagei}` | Reaktion: `${reaction}` | Rolle: ${role}",
	reactionroles_command_work_added:
		"${reaction} wurde der Nachricht von ${messagei} hinzugefügt, um ${role} zu geben",
	reactionroles_missing_remove: "Fehlendes Argument: Reaktionsemote",
	reactionroles_missing_reaction_remove:
		"Reaktionsrolle nicht in meiner Datenbank gefunden...",
	reactionroles_cant_fetched_reaction_remove:
		"Kann die Zielreaktion in dieser Nachricht nicht abrufen!",
	reactionroles_logs_embed_title_remove: "ReactionRoles-Protokolle",
	reactionroles_logs_embed_description_remove:
		"<@${authorId}> hat eine Reaktionsrolle gelöscht: Nachricht: `${messagei}` | Reaktion: `${reaction}`",
	reactionroles_command_work_remove:
		"${reaction} wurde aus der Nachricht von ${messagei} gelöscht",
	reactionroles_dont_message_found:
		"Ich kann die Nachricht mit der aktuellen Nachrichten-ID nicht abrufen, oder das Emoji, das Sie ausgewählt haben, befindet sich nicht auf einem Server, auf dem ich bin!",

	// /buttonreaction
	buttonreaction_logs_embed_title_added: "ButtonReaction Protokolle",
	buttonreaction_logs_embed_description_added:
		"<@${authorId}> hat eine Reaktion mit dem Button gesetzt: Nachricht: `${messagei}` | Reaktion: `${reaction}` | Rolle: ${role}",
	buttonreaction_dont_message_found:
		"Kann diesen Button nicht hinzufügen, die Rollen scheinen bereits in einem bestehenden Button gesetzt zu sein!",
	buttonreaction_roles_not_found:
		"Fehlende Argumente: Du hast die Rollen, die gesetzt werden sollen, nicht angegeben!",
	buttonreaction_message_other_user_error:
		"In Discord kann der Bot die Komponenten einer Nachricht eines anderen Benutzers nicht ändern. Du musst eine von mir gesendete Nachricht wählen. Tipp: Mach `/utils embed`, um dein eigenes schönes Embed zu erstellen!",

	// /roleselect
	roleselect_invalid_message_id:
		"Ungültige Nachrichten-ID. Bitte geben Sie eine gültige Nachrichten-ID an.",
	roleselect_message_not_found:
		"Nachricht im angegebenen Kanal nicht gefunden.",
	roleselect_default_placeholder: "Konfigurierte Rollen auswählen",
	roleselect_menu1_placeholder: "Aktion auswählen",
	roleselect_menu1_add: "Rollenauswahl hinzufügen",
	roleselect_menu1_remove: "Rollenauswahl entfernen",
	roleselect_menu1_change_placeholder: "Auswahlmenü-Platzhalter ändern",
	roleselect_menu1_save: "Konfiguration speichern und anwenden",
	roleselect_menu1_cancel: "Abbrechen",
	roleselect_menu1_embed_title: "Rollenauswahl-Konfiguration",
	roleselect_menu1_embed_description:
		"Wenn Benutzer Felder im Auswahlmenü auswählen, erhalten sie die angegebene Rolle",
	roleselect_modal1_title: "Rollenauswahl hinzufügen",
	roleselect_modal1_fields1_label: "Emoji",
	roleselect_modal1_fields1_placeholder:
		"Emoji für Rollenauswahl wählen (optional)",
	roleselect_modal1_fields2_label: "Optionsname",
	roleselect_modal1_fields2_placeholder: "Kurzer Name für Rollenauswahl",
	roleselect_modal1_fields3_label: "Beschreibung",
	roleselect_modal1_fields3_placeholder:
		"Rollenauswahl beschreiben (optional)",
	roleselect_awaiting1_msg: "Wählen Sie eine Rolle für diese Option",
	roleselect_awaiting1_menu_placeholder: "Rolle auswählen",
	roleselect_role_already_exist:
		"Rolle existiert bereits in der Konfiguration.",
	roleselect_no_role_found: "Keine Rollenoptionen zum Entfernen.",
	roleselect_all_role_removed: "Alle Rollenoptionen wurden entfernt.",
	roleselect_last_role_removed: "Letzte Rolleoption erfolgreich entfernt.",
	roleselect_save_command_ok:
		"Rollenauswahl-Konfiguration erfolgreich gespeichert!",
	roleselect_failed_to_save_config:
		"Speichern der Konfiguration fehlgeschlagen. Bitte versuchen Sie es erneut.",
	roleselect_canceled_command_ok: "Rollenauswahl-Konfiguration abgebrochen.",
	roleselect_modal2_title: "Auswahlmenü-Platzhalter",
	roleselect_modal2_label: "Platzhalter",
	roleselect_modal2_placeholder: "Auswahlmenü-Platzhalter",

	// Neue Funktionenbefehle
	// /punishpub, /report, /support

	// /punishpub
	punishpub_not_admin:
		":x: | Sie müssen ein Administrator dieses Servers sein, um diesen Befehl auszuführen!",
	punishpub_too_hight_enable:
		"Ihr Betrag ist zu hoch! Es wird nicht empfohlen!",
	punishpub_negative_number_enable:
		"Sie können keine negative Zahl eingeben!",
	punishpub_zero_number_enable: "Die Zahl 0 ist nicht möglich!",
	punishpub_confirmation_message_enable:
		"Sie haben PunishPub erfolgreich mit einer maximalen Flaggenanzahl von **${amount}** und einer Bestrafung von **${punishement}** aktiviert!",
	punishpub_logs_embed_title: "PunishPub-Protokolle",
	punishpub_logs_embed_description:
		"<@${authorId}> hat PunishPub auf **An** mit einer Höchstzahl von ${amount} Flaggen und einer Bestrafung von ${punishement} gesetzt!",
	punishpub_confirmation_disable:
		"Sie haben PunishPub erfolgreich deaktiviert",
	punishpub_logs_embed_title_disable: "PunishPub-Protokolle",
	punishpub_logs_embed_description_disable:
		"<@${authorId}> hat PunishPub deaktiviert!",

	// /report
	report_cooldown_command:
		"Entschuldigung, Sie müssen **${time}** warten, bevor Sie diesen Befehl ausführen!",
	report_owner_need:
		":x: | **Sie müssen der Besitzer des Servers sein, um diesen Befehl ausführen zu können!**",
	report_specify:
		"Bitte spezifiziere den Fehler, bitte mache einen guten Satz!",
	report_command_work: "**Vielen Dank für das Einreichen des Fehlers!**",

	// /support
	support_not_admin:
		":x: | Du musst ein Administrator dieses Servers sein, um diesen Befehl auszuführen!",
	support_card_on_title: "Unterstützerrolle aktiviert",
	support_card_on_desc:
		"Mitglieder, die die Bedingung erfüllen, erhalten ${role} und verlieren sie, wenn sie aufhören.",
	support_card_condition: "Bedingung",
	support_card_keyword: "Gesucht im Status",
	support_card_role: "Rolle",
	support_card_cond_bio:
		"Der benutzerdefinierte Status enthält das Stichwort",
	support_card_cond_tag: "Sie tragen den Server-Tag",
	support_card_cond_both: "Das Stichwort im Status **und** der Server-Tag",
	support_card_cond_either: "Das Stichwort im Status **oder** der Server-Tag",
	support_card_no_keyword:
		"Kein Stichwort und keine Vanity-Einladung auf diesem Server: niemand kann die Status-Bedingung erfüllen. Führe den Befehl erneut mit einem Stichwort aus.",
	support_card_footer:
		"Online-Mitglieder, die die Bedingung schon erfüllen, erhalten sie jetzt, danach bei jeder Statusänderung.",
	support_card_footer_tag:
		"Mitglieder, die den Tag schon tragen, erhalten sie jetzt, ob online oder nicht, danach jedes Mal, wenn jemand den Tag anlegt, entfernt oder ausblendet.",
	support_card_footer_mixed:
		"Mitglieder, die die Bedingung schon erfüllen, erhalten sie jetzt, danach bei jeder Status- und Tag-Änderung. Ein Status ist nur lesbar, solange das Mitglied online ist.",
	support_card_off_title: "Unterstützerrolle deaktiviert",
	support_card_off_desc:
		"Niemand erhält die Rolle mehr. Wer sie hat, behält sie.",
	support_command_not_role: ":x: | Du hast die Rolle nicht angegeben!",
	support_command_not_type:
		":x: | Du hast nicht angegeben, welche Art von Support du im Benutzerprofil möchtest (bio = die Bio, z. B. Serverlink; tag = der Discord-Tag des Servers)!",
	support_command_guild_not_have_tag:
		":x: | Der Server hat aktuell keine Tags.",

	// /setserverlang

	newsletter_dm_title: "iHorizon {version} - Release Notes",
	newsletter_dm_body:
		"Hallo {owner},\n\nEine neue Major-Version von iHorizon wurde bereitgestellt.\n\n**Version**: {version}\n**Release**: {releaseUrl}\n\nDas vollständige Changelog ist als PDF beigefügt.\n\nBrauchst du Hilfe? Tritt unserem Support-Server bei: https://discord.gg/ihorizon\n-# Nutze +updates oder den Button unten um dein Abo zu verwalten.",
	newsletter_btn_unsubscribe: "Unsubscribe from newsletter",
	newsletter_btn_subscribe: "Subscribe to newsletter",
	newsletter_not_owner:
		"Ahah, freut mich zu sehen, dass du meine Code-Änderungen in Echtzeit verfolgen willst :3\n\n**Aber hey, du musst mich zuerst auf einen Discord-Server hinzufügen:**\n\n<https://discord.com/oauth2/authorize?client_id=${clientId}>\n**So halte ich dich auf dem Laufenden.**\n\n> Alternative: Tritt discord.gg/ihorizon bei. Meine Gründerinnen pingen den Changelog bei jedem Update. Deine Wahl :3",
	newsletter_toggle_enabled: "Newsletter notifications enabled.",
	newsletter_toggle_disabled: "Newsletter notifications disabled.",
	setserverlang_not_admin:
		":x: | Du musst ein Administrator dieses Servers sein, um diesen Befehl auszuführen!",
	setserverlang_logs_embed_title_on_enable: "SetServerLang Logs",
	setserverlang_logs_embed_description_on_enable:
		"<@${authorId}> hat die Sprache von iHorizon auf **${type}** geändert!",
	setserverlang_already: "Ich bin bereits auf dieser Sprache!",
	setserverlang_command_work_enable:
		"Meine Sprache ist jetzt auf **${type}**",
	setserverlang_panel_title: "Sprachauswahl",
	setserverlang_panel_description:
		"Wähle die Sprache, die iHorizon auf diesem Server verwenden soll.",
	setserverlang_panel_current: "Aktuelle Sprache",
	setserverlang_panel_select: "Sprache wählen...",
	setserverlang_panel_saved: "Die Sprache wurde erfolgreich geändert!",
	setserverlang_command_error_enable: "Fehler!",

	// /embed
	embed_placeholder_string_select_menu_builder: "Was möchtest du tun?",
	embed_placeholder_option_copy_embed: "Einbettung kopieren",
	embed_placeholder_option_edit_title: "Titel bearbeiten",
	embed_placeholder_option_delete_title: "Titel löschen",
	embed_placeholder_option_edit_description: "Beschreibung bearbeiten",
	embed_placeholder_option_delete_description: "Beschreibung löschen",
	embed_placeholder_option_edit_author: "Autor bearbeiten",
	embed_placeholder_option_delete_author: "Autor löschen",
	embed_placeholde_option_change_footer_image: "Footer-Symbol ändern",
	embed_placeholder_option_edit_footer: "Fußzeile bearbeiten",
	embed_placeholder_option_delete_footer: "Fußzeile löschen",
	embed_placeholder_option_edit_thumbnail: "Miniaturbild bearbeiten",
	embed_placeholder_option_edit_image: "Bild bearbeiten",
	embed_placeholder_option_edit_titleurl: "URL des Titels bearbeiten",
	embed_placeholder_option_edit_color: "Farbe bearbeiten",
	embed_placeholder_option_delete_color: "Farbe löschen",
	embed_btn_save: "Einbettung speichern",
	embed_btn_send: "Einbettung senden",
	embed_btn_cancel: "Abbrechen",
	embed_interaction_not_for_you: "Diese Interaktion ist nicht für dich",
	embed_first_message: "Was möchtest du tun?",
	embed_save_message:
		"<@${authorId}>, **Du hast die Einbettungskonfiguration erfolgreich gespeichert!**```Embed-ID: ${embedId}```",
	embed_cancel_message:
		"<@${authorId}>, **Du hast die Einbettungskonfiguration abgebrochen!**",
	embed_send_message:
		"<@${authorId}>, **In welchen Kanal soll ich diese Einbettung senden?**",
	embed_timeout_getbtn:
		"<@${authorId}>, **Du hast zu lange gebraucht, um zu antworten. Ich breche die laufende Operation ab!**",
	embed_choose_0:
		"Sende den Link der Nachricht, deren Embed du kopieren möchtest (Rechtsklick auf die Nachricht, Nachrichtenlink kopieren).",
	embed_choose_1: "Welchen Titel möchtest du in deine Einbettung aufnehmen?",
	embed_choose_2: "Der Titel der Einbettung wurde erfolgreich gelöscht!",
	embed_choose_3:
		"Welche Beschreibung möchtest du in deine Einbettung aufnehmen?",
	embed_choose_4:
		"Die Beschreibung der Einbettung wurde erfolgreich gelöscht!",
	embed_choose_5: "Welchen Autor möchtest du in deine Einbettung aufnehmen?",
	embed_choose_6: "Der Autor der Einbettung wurde erfolgreich gelöscht!",
	embed_choose_7:
		"Welche Fußzeile möchtest du in deine Einbettung aufnehmen?",
	embed_choose_7bis:
		"Welches Footer-Symbol möchten Sie in Ihr Embed einbinden?",
	embed_choose_8: "Die Fußzeile der Einbettung wurde erfolgreich gelöscht!",
	embed_choose_9:
		"Welches Miniaturbild möchtest du in deine Einbettung aufnehmen?",
	embed_choose_10: "Welches Bild möchtest du in deine Einbettung aufnehmen?",
	embed_choose_11:
		"Welche URL des Titels möchtest du in deine Einbettung aufnehmen?",
	embed_choose_12:
		"Welche Farbe möchtest du in deine Einbettung aufnehmen? **www.color-hex.com**",
	embed_choose_12_error:
		"${emoji_No} | Ungültige Farbe! Bitte überprüfe **www.color-hex.com**",
	embed_choose_13: "Die Farbe der Einbettung wurde erfolgreich gelöscht!",
	embed_send_embed_work:
		"<@${authorId}>, **Du hast die Einbettung erfolgreich in den Kanal <#${messageContent}> gesendet!**",
	embed_copy_bad_guild_msg:
		"Die Gilde, in der sich die Nachricht befindet, ist nicht dieselbe wie ${guildName}",
	embed_copy_bad_channel_msg:
		"Der Kanal, in dem sich die Nachricht befindet, ist nicht erreichbar!",
	embed_copy_bad_message_msg: "Die Nachricht ist nicht erreichbar!",
	embed_copy_bad_embed_message_msg: "Die Nachricht hat kein Embed!",
	embed_copy_bad_url_msg:
		"Ungültige URL, bitte erneut versuchen. Das korrekte Format ist: https://discord.com/channels/${messageGuildId}/${channelId}/${id}",
	embed_btn_replace: "Einbettung ersetzen",
	embed_replace_question_msg:
		"Was ist die neue URL der Nachricht, in der die Einbettung ersetzt werden soll?",
	embed_replace_message:
		"{user}, die neue Einbettung hat die Einbettung von {messageUrl} ersetzt.",

	// /rolesaver
	rolesaver_embed_title: "RoleSaver Modul",
	rolesaver_embed_desc:
		"Wenn Mitglieder den Server verlassen, werden ihre Rollen in der Datenbank gespeichert. Wenn sie nun wieder beitreten, gibt ihnen iHorizon ihre Rollen zurück.",
	rolesaver_embed_fields_1_name: "Aktivieren",
	rolesaver_embed_fields_2_name: "Admin-Rollen erneut vergeben",
	rolesaver_embed_fields_3_name: "Zeitüberschreitung",
	rolesaver_on_off_already_set: "Das Modul ist bereits deaktiviert!",
	rolesaver_on_off_embed_title: "RoleSaver Modul",
	rolesaver_on_off_embed_desc:
		"Wenn Mitglieder den Server verlassen, werden ihre Rollen nicht in der Datenbank gespeichert. iHorizon stellt die alten Rollen der Mitglieder nicht wieder her, wenn sie in den Server zurückkehren.",
	rolesaver_on_off_embed_fields_1_name: "Aktivieren",

	// /nigthmode
	var_nm_role_app_dont_exist:
		"${emoji_Warning_Icon} Der Bot hat keine Anwendungsrolle. Bitte fügen Sie den Bot korrekt hinzu.\n",
	var_nm_role_app_not_high:
		"${emoji_Warning_Icon} Der Bot ist nicht die höchste Rolle. Bitte setzen Sie ihn an die Spitze.\n",
	var_nm_role_app_not_admin:
		"${emoji_Warning_Icon} Die Bot-Rolle hat keine Administratorrechte.\n",
	var_nm_end_main: "Der Nachtmodus wird beendet.\n\n",
	var_nm_start_main: "Der Nachtmodus beginnt.\n\n",
	var_nm_edited_roles: "Die folgenden Rollen wurden geändert:",
	var_nm_running: "des Starts",
	var_nm_stopping: "des Stopps",
	var_nm_running2: "beginnt",
	var_nm_stopping2: "wird beendet",
	var_nm_title: "Nachtmodus",
	var_nm_ping_embed_title: "Der Nachtmodus ${type}",
	var_nm_ping_embed_fields_0_name: "Zeitbereich",
	var_nm_error_occured:
		"# Ein Problem ist beim ${type} des Nachtmodus aufgetreten.\n",
	nightmode_embed_desc:
		"# ⭐️ Nachtmodus\n> *Was ist der Nachtmodus?* Der Nachtmodus ist eine Sicherheitsfunktion **[made by iHorizon](https://bot.ihorizon.org)**, die es ermöglicht, alle Administratorrechte auf einem Discord-Server für einen bestimmten Zeitraum zu deaktivieren.\n> *Beispiel: Sie sind auf einem Discord-Server mit vielen Mitarbeitern, Sie möchten nachts alle Administratorrechte entfernen, um einen Raid, einen Discord-Vanity-Snipe usw. zu vermeiden*\n> *Sie sind am richtigen Ort, mein Lieber. **iHorizon wird immer die Lösung sein.***\n\n---\n",
	nightmode_embed_fields_0_name: "Modul aktivieren",
	nightmode_embed_fields_1_name: "Server-Besitzer benachrichtigen",
	nightmode_embed_fields_2_name: "Bots degradieren?",
	nightmode_embed_fields_3_name: "Bot auf der Whitelist",
	nightmode_embed_fields_4_name: "Zeitbereich",
	nightmode_select_placeholder:
		"Konfigurieren Sie den Nachtmodus auf dem Server.",
	nightmode_select_0_label: "Nachtmodus aktivieren",
	nightmode_select_0_desc: "Nachtmodus aktivieren/deaktivieren.",
	nightmode_select_1_label: "Server-Besitzer warnen",
	nightmode_select_1_desc:
		"Den Server-Besitzer bei Aktivierung/Deaktivierung benachrichtigen",
	nightmode_select_2_label: "Zeitbereich des Nachtmodus konfigurieren",
	nightmode_select_2_desc:
		"Zeitbereich, in dem Administratorrechte automatisch entfernt werden.",
	nightmode_select_3_label: "Bots degradieren",
	nightmode_select_3_desc: "Sollen Bots nachts degradiert werden?",
	nightmode_select_4_label: "Zeitzone ändern (UTC)",
	nightmode_select_4_desc:
		"Wenn Sie eine spezifische Zeit haben, müssen Sie diese eingeben (UTC-Zahlenformat)",
	nightmode_select1_placeholder: "Bot autorisiert, nachts Admin zu sein",
	nightmode_change_timezone_question:
		"Wählen Sie die UTC für Ihren Discord-Server",
	nightmode_modal_hours_window_fields0_label:
		"Startzeit (z.B.: 21:30 oder 2130)",
	nightmode_modal_hours_window_fields1_label:
		"Endzeit (z.B.: 06:15 oder 0615)",
	nightmode_modal_hours_window_title:
		"NightMode - Zeitbereich (24h-Format mit Minuten)",
	nightmode_invalid_hour_morning:
		"${emoji_No} Die Startzeit ist ungültig. Verwenden Sie das Format: 21:30 oder 2130",
	nightmode_invalid_hour_night:
		"${emoji_No} Die Endzeit ist ungültig. Verwenden Sie das Format: 06:15 oder 0615",
	nightmode_utc_timezone_on: "UTC-Zeitzone auf",

	// /git lines
	git_lines_avoiding_spam:
		"Entschuldigung, aber um Spam zu vermeiden, begrenzen wir die Anzahl der angezeigten Zeilen auf 50",
	git_lines_avoiding_limit:
		"Entschuldigung, aber es gibt ein Limit von 2000 Zeichen auf Discord, daher konnten wir das gewünschte Snippet nicht anzeigen",
	git_lines_work: "✅ Git Lines ist jetzt aktiviert.",
	git_lines_work_disabled: "❌ Git Lines ist jetzt deaktiviert.",
	git_lines_borred_warning:
		"\n-# ${emoji_VC_OpenChat} Störe ich dich? Du kannst `/git lines` machen, um dieses Modul zu deaktivieren!",

	// /counter config
	counter_config_command_action_on:
		"${author}, du hast das Zähler-Modul auf `Eingeschaltet` gesetzt.\nFalls der Kanal nicht existiert, konfiguriere ihn mit dem Befehl: **/counter channel**.",
	counter_config_command_action_off:
		"${author}, du hast das Zähler-Modul auf `Ausgeschaltet` gesetzt.",

	// /counter channel
	counter_channel_embed_title: "Zähler-Modul hier festgelegt!",
	counter_channel_embed_desc:
		"${author} hat das Zähler-Modul hier festgelegt!\nBenutzer können jetzt hier zählen!",
	counter_channel_command_work:
		"${author}, du hast das Zähler-Modul erfolgreich auf den Kanal ${channel} gesetzt!",
	counter_channel_command_error:
		"${author}, der Befehl hat einen Fehler zurückgegeben. Bitte überprüfe, ob der angegebene Kanal existiert und ob das Zähler-Modul aktiviert ist!",

	counter_actual_number: "✨ **Aktuelle Zahl:** {number}",

	// Vorschlagsbefehle
	// /setsuggest, /suggest

	// /suggest akzeptieren
	suggest_accept_not_admin: "Sie sind kein Administrator!",
	suggest_acceptnot_good_channel:
		"Dieser Befehl muss im Kanal des Vorschlagsmoduls ausgeführt werden (<#${channel}>)!\nBitte überprüfen Sie, ob das Vorschlagsmodul nicht deaktiviert ist!",
	suggest_accept_not_found_db:
		"Der Vorschlag wurde nicht in meiner Datenbank gefunden!",
	suggest_accept_already_replied:
		"Dieser Vorschlag wurde bereits beantwortet!",
	suggest_accept_embed_fields_to_put:
		"Antwort von ${authorUsername} (Akzeptieren)",
	suggest_accept_command_work:
		"Sie haben den Vorschlag akzeptiert!\nhttps://discord.com/channels/${guildId}/${channelId}/${messageId}",
	suggest_accept_command_error:
		"Der Vorschlag wurde nicht im Discord-Kanal gefunden!",

	// /suggest ablehnen
	suggest_deny_not_admin: "Sie sind kein Administrator!",
	suggest_deny_not_good_channel:
		"Dieser Befehl muss im Kanal des Vorschlagsmoduls ausgeführt werden (<#${channel}>)!\nBitte überprüfen Sie, ob das Vorschlagsmodul nicht deaktiviert ist!",
	suggest_deny_not_found_db:
		"Der Vorschlag wurde nicht in meiner Datenbank gefunden!",
	suggest_deny_already_replied: "Dieser Vorschlag wurde bereits beantwortet!",
	suggest_deny_embed_fields_to_put:
		"Antwort von ${authorUsername} (Abweisen)",
	suggest_deny_command_work:
		"Sie haben den Vorschlag abgelehnt!\nhttps://discord.com/channels/${guildId}/${channelId}/${messageId}",
	suggest_deny_command_error:
		"Der Vorschlag wurde nicht im Discord-Kanal gefunden!",

	// /suggest antworten
	suggest_reply_not_admin: "Sie sind kein Administrator!",
	suggest_reply_not_good_channel:
		"Dieser Befehl muss im Kanal des Vorschlagsmoduls ausgeführt werden (<#${channel}>)!\nBitte überprüfen Sie, ob das Vorschlagsmodul nicht deaktiviert ist!",
	suggest_replynot_found_db:
		"Der Vorschlag wurde nicht in meiner Datenbank gefunden!",
	suggest_reply_already_replied:
		"Dieser Vorschlag wurde bereits beantwortet!",
	suggest_reply_embed_fields_to_put: "Antwort von ${authorUsername}",
	suggest_reply_command_work:
		"Sie haben eine Antwort auf den Vorschlag gesendet!\nhttps://discord.com/channels/${guildId}/${channelId}/${messageId}",
	suggest_reply_command_error:
		"Der Vorschlag wurde nicht im Discord-Kanal gefunden!",

	// /suggest löschen
	suggest_delete_not_delete: "Sie sind kein Administrator!",
	suggest_delete_not_good_channel:
		"Dieser Befehl muss im Kanal des Vorschlagsmoduls ausgeführt werden (<#${channel}>)!\nBitte überprüfen Sie, ob das Vorschlagsmodul nicht deaktiviert ist!",
	suggest_delete_not_found_db:
		"Der Vorschlag wurde nicht in meiner Datenbank gefunden!",
	suggest_delete_command_work: "Sie haben den Vorschlag gelöscht!",
	suggest_delete_command_error:
		"Der Vorschlag wurde nicht im Discord-Kanal gefunden!",

	// /setsuggest deaktivieren
	// /suggest status
	suggest_not_staff: "Du darfst keine Vorschläge verwalten.",
	suggest_status_pending: "Ausstehend",
	suggest_status_reviewing: "In Prüfung",
	suggest_status_accepted: "Angenommen",
	suggest_status_planned: "Geplant",
	suggest_status_implemented: "Umgesetzt",
	suggest_status_denied: "Abgelehnt",
	suggest_notify_status:
		"<@${authorId}>, dein Vorschlag ist jetzt **${status}**.",
	suggest_notify_reply:
		"<@${authorId}>, das Team hat auf deinen Vorschlag geantwortet.",
	suggest_button_reply: "Antworten",
	suggest_modal_title: "Auf den Vorschlag antworten",
	suggest_modal_label: "Deine Nachricht",
	suggest_status_command_work:
		"Der Vorschlag ist jetzt **${status}**.\nhttps://discord.com/channels/${guildId}/${channelId}/${messageId}",

	// /suggest list
	suggest_list_title: "Vorschläge",
	suggest_list_empty: "Keine Vorschläge vorhanden.",
	suggest_list_footer: "${shownCount} von ${totalCount}",

	// /setsuggest staff-role
	setsuggest_staff_role_set:
		"${author}, die Team-Rolle für Vorschläge ist jetzt ${role}.",
	setsuggest_staff_role_removed:
		"${author}, die Team-Rolle für Vorschläge wurde entfernt.",

	setsuggest_disable_not_admin: "Sie sind kein Administrator!",
	setsuggest_disable_pw_on:
		"${author}, Sie haben das Vorschlagsmodul aktiviert!",
	setsuggest_disable_pw_off:
		"${author}, Sie haben das Vorschlagsmodul deaktiviert!",

	// /setsuggest kanal
	setsuggest_channel_not_admin: "Sie sind kein Administrator!",
	setsuggest_channel_already_set_with_that:
		"${author}, der Kanal des Vorschlagsmoduls ist bereits auf ${channel} eingestellt!",
	setsuggest_channel_embed_title:
		"Das Vorschlagsmodul wurde hier festgelegt!",
	setsuggest_channel_embed_desc:
		"Jetzt können alle Benutzer, die hier Nachrichten senden dürfen, einfach eine Nachricht senden, um einen Vorschlag zu machen!",
	setsuggest_channel_command_work:
		"${author}, Sie haben den Kanal des Vorschlagsmoduls auf ${channel} eingestellt!",

	// Sicherheitsbefehl
	// /sicherheit

	// /sicherheit deaktivieren
	security_disable_not_admin: "Du bist kein Administrator!",
	security_disable_pw_on:
		"${author}, du hast das Sicherheitsmodul aktiviert!",
	security_disable_pw_off:
		"${author}, du hast das Sicherheitsmodul deaktiviert.",

	// /sicherheit rolle-zuweisen
	security_role_to_give_not_admin: "Du bist kein Administrator!",
	security_role_to_give_command_work:
		"${author}, du hast die Rolle ${role} für das Sicherheitsmodul festgelegt!",

	// /sicherheit kanal
	security_channel_not_admin: "Du bist kein Administrator!",
	security_channel_command_work:
		"${author}, du hast den Kanal ${channel} für das Sicherheitsmodul festgelegt!",

	// /security captcha-mode
	security_captcha_mode_channel:
		"${author}, Captchas werden jetzt für alle sichtbar im Verifizierungskanal gepostet.",
	security_captcha_mode_thread:
		"${author}, jedes neue Mitglied erhält sein Captcha jetzt in einem privaten Thread in ${channel}, der nach Erfolg oder Fehlschlag gelöscht wird.",
	security_captcha_mode_no_channel:
		"Wähle zuerst den Verifizierungskanal mit `/security channel`.",
	security_captcha_mode_bot_missing_perms:
		"Ich kann in ${channel} keine privaten Threads öffnen: Mir fehlt dort ${permissions}.",
	security_captcha_mode_members_missing_perms:
		"Neue Mitglieder können noch nicht antworten: Ihnen fehlt ${permissions} in ${channel}.",

	// /security captcha-timeout
	security_captcha_timeout_set:
		"${author}, neue Mitglieder haben jetzt ${seconds} Sekunden, um ihr Captcha zu lösen.",
	security_captcha_timeout_invalid:
		"Wähle, wie viele Sekunden das Captcha dauert, zwischen 30 und 600.",

	// Zeitplan-Befehl
	// /zeitplan

	// /zeitplan
	schedule_menu_placeholder: "Was möchten Sie tun?",
	schedule_menu_choice_0: "Zeitplan erstellen",
	schedule_menu_choice_1: "Zeitplan löschen",
	schedule_menu_choice_2: "Alle Zeitpläne löschen",
	schedule_menu_choice_3: "Alle Zeitpläne auflisten",
	schedule_modal_title: "Zeitplan-Manager",
	schedule_modal_fields_1_label: "Der Name des Zeitplans?",
	schedule_modal_fields_2_label: "Die Beschreibung des Zeitplans?",
	schedule_modal_fields_3_label: "Wann? (in 6d, 2h, 10m, 10s)",
	schedule_modal_fields_3_placeholder: "2h, 1d, 30m",
	schedule_delete_placeholder: "Erinnerung zum Löschen wählen",
	schedule_delete_pick:
		"Wähle unten im Menü die Erinnerung, die gelöscht werden soll.",
	schedule_deleteall_ask:
		"Alle deine Erinnerungen löschen? Das lässt sich nicht rückgängig machen.",
	schedule_delete_not_found:
		"Es gibt keinen ZEITPLAN (${arg0}) für dieses Mitglied!",
	schedule_delete_title_embed: "Löschen eines Zeitplans (${arg0})",
	schedule_delete_confirm: "Zeitplan gelöscht!",
	schedule_deleteall_title_embed: "Alle Zeitpläne löschen",
	schedule_deleteall_desc_embed: "Alle Ihre Zeitpläne wurden gelöscht!",
	schedule_deleteall_confirm: "Alle Ihre Zeitpläne wurden gelöscht!",
	schedule_deleteall_cancel: "Die Aktion `ALLE_LOESCHEN` wurde abgebrochen!",
	schedule_list_not_schedule: "Es gibt keinen ZEITPLAN für dieses Mitglied!",
	schedule_list_title_embed: "Auflisten aller Zeitpläne",
	schedule_list_fields_embed:
		"**Beendet am**: ${expiresAt}```${title}``````${description}```\n",
	schedule_list_content_message: "Hier ist Ihre Liste aller Zeitpläne!",
	schedule_create_title_embed: "Erstellen eines Zeitplans",
	schedule_create_not_number_time:
		"${author}, Ihre Antwort (die Zeit, zu der Sie über diesen Zeitplan benachrichtigt werden möchten) ist keine Zahl!",
	schedule_create_limit_reached:
		"${author}, du hast bereits ${max} Erinnerungen. Lösche eine, bevor du eine neue erstellst.",
	schedule_create_embed_fields_name_confirm: "Benachrichtigungsdatum",
	schedule_create_embed_title_confirm: "Zeitplan #${scheduleCode} erstellt!",
	schedule_create_confirm_msg:
		"${author}, Ihr Zeitplan wurde erstellt!\nCode: `${scheduleCode}`",

	// PFPS-Befehl
	// /pfps Kanal, /pfps deaktivieren

	// /pfps deaktivieren
	pfps_config_not_admin:
		":x: Sie haben keine Administratorberechtigungen, um diesen Befehl auszuführen",
	pfps_config_command_action_on:
		"${author}, Sie haben das PFPS-Modul aktiviert.\nWenn der Kanal nicht existiert, konfigurieren Sie ihn mit dem Befehl: **/pfps Kanal**.",
	pfps_config_command_action_off:
		"${author}, Sie haben das PFPS-Modul deaktiviert.",

	// /pfps Kanal
	pfps_channel_not_admin:
		":x: Sie haben keine Administratorberechtigungen, um diesen Befehl auszuführen",
	pfps_channel_embed_title: "PFPS-Modul hier eingestellt!",
	pfps_channel_embed_desc:
		"${author} hat das PFPS-Modul hier eingestellt!\nJetzt sendet iHorizon alle 30 Sekunden das Avatar eines zufälligen Benutzers in dieser Gilde!\nIch werde mein Bestes tun!",
	pfps_channel_command_work:
		"${author}, Sie haben das PFPS-Modul erfolgreich auf dem Kanal ${channel} eingestellt!",
	pfps_channel_command_error:
		"${author}, der Befehl hat einen Fehler zurückgegeben. Bitte überprüfen Sie, ob der angegebene Kanal existiert und das PFPP-Modul aktiviert ist!",

	// Protection Module
	// /protect, /allowlist add, /allowlist remove, /allowlist show

	// /protect panel
	authorization_actions_not_permited:
		"Nur der Besitzer des Servers kann die Autorisierungsregel für das Schutzmodul bearbeiten!",
	authorization_actions_everyone: "Jeder",
	authorization_actions_allowlist: "Mitglied(er) der Allowlist",
	authorization_actions_nobody: "Niemand. (Außer Serverbesitzer)",
	protect_panel_title: "Protect-Steuerpult",
	protect_panel_desc:
		"Konfiguriere jede Schutzregel: aktiviere oder deaktiviere sie, wähle wer sie umgehen kann und lege die Sanktion für das verantwortliche Mitglied fest.",
	protect_panel_global_label: "Globale Sanktion",
	protect_panel_global_hint: "Gilt für jede Regel ohne eigene Sanktion",
	protect_panel_select_placeholder: "Wähle eine Regel zum Konfigurieren",
	protect_panel_mode_placeholder: "Wähle, wer diese Regel umgehen kann",
	protect_panel_sanction_placeholder: "Wähle die anzuwendende Sanktion",
	protect_panel_bypass_label: "Bypass",
	protect_panel_sanction_label: "Sanktion",
	protect_panel_rule_help:
		"Wenn diese Regel ausgelöst wird, wird die Aktion automatisch rückgängig gemacht und die Sanktion auf das verantwortliche Mitglied angewendet.",
	protect_panel_enable_button: "Aktivieren",
	protect_panel_disable_button: "Deaktivieren",
	protect_panel_all_rules: "Alle Regeln",
	protect_panel_all_rules_desc: "Alle Regeln auf einmal ändern",
	protect_panel_all_status: "${enabledCount}/${ruleCount} Regeln aktiviert",
	protect_panel_all_help:
		"Umgehung und Sanktion gelten für alle aktivierten Regeln auf einmal.",
	protect_panel_all_mixed: "Gemischt",
	protect_panel_enable_all_button: "Alle aktivieren",
	protect_panel_disable_all_button: "Alle deaktivieren",
	protect_panel_all_mode_saved:
		"**${ruleCount}** Regeln lassen jetzt durch: **${mode}**.",
	protect_panel_all_sanction_saved:
		"Die Sanktion von **${ruleCount}** Regeln ist jetzt: **${sanction}**.",
	protect_panel_all_enabled: "**${ruleCount}** Regeln sind jetzt aktiviert!",
	protect_panel_all_disabled:
		"**${ruleCount}** Regeln sind jetzt deaktiviert!",
	protect_panel_back_button: "Zurück",
	protect_panel_refresh_button: "Aktualisieren",
	protect_panel_close_button: "Panel schließen",
	protect_panel_rule_enabled: "Die Regel **${rule}** ist jetzt aktiviert!",
	protect_panel_rule_disabled: "Die Regel **${rule}** ist jetzt deaktiviert!",
	protect_panel_mode_saved:
		"Die Regel **${rule}** wird jetzt umgangen von: **${mode}**.",
	protect_panel_sanction_saved:
		"Die Sanktion für **${rule}** ist jetzt: **${sanction}**.",
	protect_panel_global_saved:
		"Die globale Sanktion ist jetzt: **${sanction}**.",
	protect_panel_api_error:
		"Ich konnte diese Änderung nicht anwenden. Stelle sicher, dass ich die Berechtigung `Administrator` habe, und versuche es erneut.",
	protect_panel_sanction_global: "Globaler Standard",
	protect_panel_sanction_cancel: "Nur Aktionen rückgängig machen",
	protect_panel_sanction_derank: "Rückgängig + Derank",
	protect_panel_sanction_ban: "Rückgängig + Bann",
	protect_panel_sanction_kick: "Rückgängig + Kick",
	protect_panel_sanction_mute: "Rückgängig + Mute (10 Min.)",
	protect_panel_group_server: "Server & Webhooks",
	protect_panel_group_channels: "Kanäle",
	protect_panel_group_roles: "Rollen",
	protect_panel_group_members: "Mitglieder",
	protect_panel_rule_webhook_name: "Webhooks",
	protect_panel_rule_updateguild_name: "Server-Änderungen",
	protect_panel_rule_createchannel_name: "Kanal-Erstellung",
	protect_panel_rule_updatechannel_name: "Kanal-Änderungen",
	protect_panel_rule_deletechannel_name: "Kanal-Löschung",
	protect_panel_rule_createrole_name: "Rollen-Erstellung",
	protect_panel_rule_deleterole_name: "Rollen-Löschung",
	protect_panel_rule_updaterole_name: "Rollen-Änderungen",
	protect_panel_rule_updatemember_name: "Mitglieder-Rollen-Änderungen",
	protect_panel_rule_banmembers_name: "Mitglieder bannen",
	protect_panel_rule_kickmember_name: "Mitglieder kicken",
	protect_panel_rule_unbanmembers_name: "Banns aufheben",
	protect_panel_rule_add_admin_roles_name: "Admin-Rollenvergabe",
	// /Allowlist anzeigen
	allowlist_show_not_permited:
		"Sie sind nicht berechtigt, diesen Befehl zu verwenden! Sie müssen in der Allowlist sein!",
	allowlist_show_embed_author: "Allowlist",

	// /Allowlist hinzufügen
	allowlist_add_not_permited:
		"Sie sind nicht berechtigt, diesen Befehl zu verwenden! Sie müssen in der Allowlist sein!",
	allowlist_add_not_owner:
		"Nur der Besitzer des Servers kann Benutzer zur Allowlist hinzufügen/entfernen!",
	allowlist_add_already_in:
		"Das Mitglied, das Sie von der Allowlist hinzufügen möchten, ist bereits dort!",
	allowlist_add_command_work: "${member} wurde zur Allowlist hinzugefügt!",

	// /Allowlist löschen
	allowlist_delete_not_permited:
		"Sie sind nicht berechtigt, diesen Befehl zu verwenden! Sie müssen in der Allowlist sein!",
	allowlist_delete_not_owner:
		"Nur der Besitzer des Servers kann Benutzer zur Allowlist hinzufügen/entfernen!",
	allowlist_delete_member_unreachable:
		"Das Mitglied, das Sie aus der Allowlist entfernen wollten, ist nicht erreichbar!",
	allowlist_delete_cant_remove_owner:
		"Es ist nicht möglich, den Besitzer des Servers aus der Allowlist zu entfernen!",
	allowlist_delete_isnt_in:
		"Das Mitglied, das Sie aus der Allowlist entfernen möchten, ist nicht darin!",
	allowlist_delete_command_work:
		"${member} wurde aus der Allowlist entfernt!",

	// Custom Tag Module
	// /tag create, ... delete, ... edit, ... list, ... info

	tag_name: "Tag",
	tag_embed_created_at: "Erstellt am",
	tag_embed_last_update: "Letzte Aktualisierung",
	tag_embed_last_updated_by: "Zuletzt aktualisiert von",

	// /tag create
	tag_create_not_permited:
		"Sie dürfen keinen Tag erstellen.\nSie benötigen Administratorrechte oder müssen auf der Whitelist stehen (`tag wlroles-create`).",
	tag_create_not_good_name:
		"Der Tag-Name darf weder Leerzeichen noch Punkte enthalten und nicht länger als 16 Zeichen sein.",
	tag_create_command_work: "Der Tag `${tag_name}` wurde erstellt.",
	tag_create_already_exist: "Der Tag existiert bereits.",
	tag_create_embed_doesnt_exist: "Der Embed existiert nicht.",

	// /tag delete
	tag_no_one_found: "Es gibt keine gespeicherten Tags in dieser Gilde!",
	tag_delete_dnt_exist: "Der Tag `${tag_name}` existiert nicht.",
	tag_delete_command_ok: "Der Tag `${tag_name}` wurde gelöscht.",

	// /tag info
	tag_doesnt_exist: "Der Tag `${tag_name}` existiert nicht!",

	// /tag wlcreate
	tag_wlcreate_embed_title: "Whitelist Erstellen - Tags",
	tag_wlcreate_embed_desc: "Alle Rollen, die Tags erstellen dürfen.",

	// /tag wluse
	tag_wluse_embed_title: "Whitelist Verwenden - Tags",
	tag_wluse_embed_desc: "Alle Rollen, die Tags verwenden dürfen.",

	// /tag list
	tag_list_no_anything: "Es gibt keine gespeicherten Tags in dieser Gilde!",

	// /tag use
	tag_use_not_allowed:
		"Sie dürfen den Tag `${tag_name}` nicht verwenden.\nSie benötigen Administratorrechte oder können den Tag-Besitzer <@${createBy}> bitten, Sie zur Whitelist hinzuzufügen (`tag wlroles-use`).",
	tag_use_empty:
		"Der Tag `${tag_name}` ist leer: Er hat weder Text noch Embed.",
	tag_use_command_work: "Tag `${tag_name}` wurde gesendet.",

	// /tag edit
	tag_edit_error_perm:
		"Um den Tag zu bearbeiten, benötigen Sie Administratorrechte oder müssen der Besitzer des Tags sein.",
	tag_edit_command_ok:
		"Der aktuelle Tag-Name wurde von **`${current_tag_name}`** auf **`${new_tag_name}`** geändert.",

	// TempVoice Modul
	// /text, /voice, /status, /staff

	// /voice Schnittstelle zum Einstellen des Textkanals
	tempvoice_if_text_not_admin:
		"<@${authorId}>, Sie sind nicht berechtigt, diesen Befehl zu verwenden!",
	tempvoice_if_text_desc_embed:
		"## TempVoice Schnittstelle\nDiese **Schnittstelle** kann verwendet werden, um temporäre Sprachkanäle zu verwalten.\n",
	tempvoice_if_text_fields_value_limit: "${emoji_VC_Limit} **Grenze ändern**",
	tempvoice_if_text_fields_value_name: "${emoji_VC_Name} **Namen ändern**",
	tempvoice_if_text_fields_value_region:
		"${emoji_VC_Region} **Region ändern**",
	tempvoice_if_text_fields_value_trust: "${emoji_VC_Trust} **Vertrauen**",
	tempvoice_if_text_fields_value_untrust:
		"${emoji_VC_Untrust} **Missvertrauen**",
	tempvoice_if_text_fields_value_block: "${emoji_VC_Block} **Blockieren**",
	tempvoice_if_text_fields_value_unblock: "${emoji_VC_Unblock} **Freigeben**",
	tempvoice_if_text_fields_value_claim: "${emoji_VC_Claim} **Beanspruchen**",
	tempvoice_if_text_fields_value_privacy:
		"${emoji_VC_Privacy} **Privatsphäre**",
	tempvoice_if_text_fields_value_transfer:
		"${emoji_VC_Transfer} **Übertragen**",
	tempvoice_if_text_fields_value_delete: "${emoji_VC_Delete} **Löschen**",

	// /voice Schnittstelle zum Einstellen des Sprachkanals
	tempvoice_vc_not_admin:
		"<@${authorId}>, Sie sind nicht berechtigt, diese Befehle zu verwenden!",

	// /voice Schnittstelle zum Einstellen der Staff-Rolle
	tempvoice_staff_not_admin:
		"<@${authorId}>, Sie sind nicht berechtigt, diesen Befehl zu verwenden!",
	tempvoice_staff_desc_embed:
		"## TempVoice-Personalrolle\nRollen hier können jetzt den Kanal betreten und moderieren!\n",

	// Confessionn Modul
	// /cooldown, /disable, /channel

	// /confession channel
	confession_channel_command_work:
		"Das Bekenntnispanel wurde an ${channel} gesendet",
	confession_channel_log_embed_title: "SetChannel Bekenntnismodul",
	confession_channel_log_embed_desc:
		"${author} hat den Kanal auf ${channel} gesetzt",

	// /confession cooldown
	confession_coolodwn_command_work:
		"${author}, die Abkühlzeit des Bekenntnisses ist jetzt auf **${time}** eingestellt!",
	confession_cooldown_log_embed_title: "SetCooldown Bekenntnismodul",
	confession_cooldown_log_embed_desc:
		"${author} hat die Wartezeit auf `${time}` gesetzt",

	// /confession disable
	confession_disable_command_work_on:
		"Das Bekenntnismodul ist jetzt aktiviert.",
	confession_disable_command_work_off:
		"Das Bekenntnismodul ist jetzt deaktiviert.",
	confession_log_embed_title_on_enable: "Bekenntnis Ein-/Ausschalten",
	confession_log_embed_desc_on_enable:
		"${author} hat das Bekenntnismodul aktiviert!",
	confession_log_embed_desc_on_disabled:
		"${author} hat das Bekenntnismodul deaktiviert!",

	// /confession delete
	confession_sent_confirmation:
		"${emoji_Confession_Sent} Dein Geständnis **#${code}** wurde veröffentlicht.",
	confession_not_found: "Kein Geständnis mit dem Code **#${code}** gefunden.",
	confession_delete_command_work:
		"Das Geständnis **#${code}** wurde gelöscht.",
	confession_delete_log_embed_title: "Geständnis gelöscht",
	confession_delete_log_embed_desc:
		"${author} hat das Geständnis **#${code}** gelöscht",

	// /confession ban
	confession_ban_command_work:
		"Der Autor des Geständnisses **#${code}** kann auf diesem Server nichts mehr gestehen.",
	confession_ban_already:
		"Der Autor des Geständnisses **#${code}** ist bereits gesperrt.",
	confession_ban_author_expired:
		"Dieses Geständnis ist zu alt: Sein Autor wird nach 90 Tagen vergessen.",
	confession_ban_log_embed_title: "Geständnis-Autor gesperrt",
	confession_ban_log_embed_desc:
		"${author} hat den Autor des Geständnisses **#${code}** gesperrt",
	confession_banned_error:
		"Du bist auf diesem Server vom Geständnis-Modul ausgeschlossen.",

	// /confession unban
	confession_unban_command_work:
		"Die mit dem Geständnis **#${code}** verbundene Sperre wurde aufgehoben.",
	confession_unban_not_found:
		"Mit dem Geständnis **#${code}** ist keine Sperre verbunden.",
	confession_unban_log_embed_title: "Geständnis-Autor entsperrt",
	confession_unban_log_embed_desc:
		"${author} hat die mit dem Geständnis **#${code}** verbundene Sperre aufgehoben",

	// /confession thread
	confession_thread_enabled:
		"Von nun an erstelle ich einen Diskussionsthread unter dem Embed, wenn jemand beichtet.",
	confession_thread_disabled:
		"Ich erstelle keinen Diskussionsthread unter dem Embed.",

	// AntiSpam Modul
	// /antispam manage

	// /antispam manage
	antispam_manage_embed_title: "AntiSpam Moduleinstellungen",
	antispam_manage_choices_1_label: "Modul aktivieren",
	antispam_manage_choices_1_desc:
		"Antispam-Modul aktivieren oder deaktivieren",
	antispam_manage_choices_2_label: "Bots ignorieren",
	antispam_manage_choices_2_desc: "Spamming von Bots im Server ignorieren",
	antispam_manage_choices_3_label: "Strafart",
	antispam_manage_choices_3_desc:
		"Welche Art von Sanktion soll ich dem Benutzer geben?",
	antispam_manage_choices_4_label: "Strafdauer",
	antispam_manage_choices_4_desc: "Wie lange die Sanktion dauert",
	antispam_manage_choices_5_label: "Strafzeit-Multiplikator",
	antispam_manage_choices_5_desc:
		"Ob die Dauer der Sanktion für jede Strafe multipliziert wird",
	antispam_manage_choices_6_label: "Nachrichten entfernen",
	antispam_manage_choices_6_desc: "Die Spam-Nachricht löschen",
	antispam_manage_choices_7_label: "Maximales Nachrichtenintervall",
	antispam_manage_choices_7_desc:
		"Maximales Intervall zwischen Nachrichten, um als Spam betrachtet zu werden",
	antispam_manage_choices_8_label: "Max. doppelte Nachrichten",
	antispam_manage_choices_8_desc:
		"Anzahl maximaler doppelter Nachrichten vor Sanktion",
	antispam_manage_choices_9_label: "Max. Intervall für doppelte Nachrichten",
	antispam_manage_choices_9_desc:
		"Das Intervall zwischen doppelten Nachrichten, um den Benutzer zu markieren",
	antispam_manage_choices_10_label: "Max. ähnliche Nachrichten",
	antispam_manage_choices_10_desc:
		"Anzahl maximaler ähnlicher Nachrichten vor Sanktion",
	antispam_manage_choices_12_label: "Schwelle vor Bestrafung",
	antispam_manage_choices_12_desc: "Die maximale Schwelle vor der Bestrafung",
	antispam_manage_select_menu_punish_mute_label: "Mitglieder stummschalten",
	antispam_manage_modal_title: "AntiSpam Modal",
	antispam_manage_button_label: "Konfiguration speichern",
	antispam_manage_preset_level1_name: "Entspannter Modus",
	antispam_manage_preset_level2_name: "Wachmodus",
	antispam_manage_preset_level3_name: "Extremer Schutzmodus",
	antispam_manage_button_preset_label: "Voreinstellung laden",
	antispam_manage_selectstring_preset_label: "Voreinstellungen",

	// /antispam bypass-roles
	antispan_bypassroles_embed_desc:
		"Alle unten stehenden Rollen können das Antispam-Modul umgehen",

	// /antispam bypass-roles
	antispam_manage_ignored_channels_label: "Ignorierte Kanäle",
	antispam_ignorechannels_embed_desc:
		"Alle Nachrichten, die in einem der unten stehenden Kanäle gesendet werden, können das Antispam-Modul umgehen.",

	// Stats Module
	// /stats ustats

	// /stats ustats
	header_h1_value: "{author_username}s Nachrichtenstatistik",
	messages_word: "Nachrichten",
	minutes_word: "Minuten",
	voice_activity: "Sprachaktivität",
	top_voice: "Top-Sprachkanäle",
	top_message: "Top-Nachrichtenkanäle",
	var_members: "Mitglied(er)",

	// Starboard Module
	// lazy

	// /starboard channel
	starboard_channel_command_ok:
		"${emoji_Yes} | **Der Starboard-Kanal wurde auf ${channel} festgelegt.** Wenn Servermitglieder mit '⭐' auf Nachrichten reagieren und der Schwellenwert von **`${threshold}`** überschritten wird, wird die Nachricht an ${channel} gesendet!",

	// /starboard config
	starboard_config_command_ok:
		"${emoji_Yes} | **Das Starboard-Modul wurde jetzt ${action}**",

	// /starboard threshold
	starboard_threshold_command_ok:
		"${emoji_Yes} | Wenn Servermitglieder mit '⭐' reagieren und der Schwellenwert von **`${amount}`** überschritten wird, wird die Nachricht an den angegebenen Kanal gesendet!",

	// /starboard create-thread
	starboard_create_thread_command_ok:
		"${emoji_Yes} | Wenn Servermitglieder mit '⭐' reagieren und der Schwellenwert von **`${amount}`** überschritten wird, wird die Nachricht an den angegebenen Kanal gesendet **`${action}`**",
	starboard_create_thread_yes: "und ein Diskussionsthread wird erstellt",
	starboard_create_thread_no: "und es wird kein Diskussionsthread erstellt",

	// /skullboard channel
	skullboard_channel_command_ok:
		"${emoji_Yes} | **Skullboard-Kanal wurde nun festgelegt auf: ${channel}**. Jetzt, wenn Servermitglieder auf Nachrichten mit '💀' reagieren und der Schwellenwert von **`${threshold}`** überschritten wird, wird die Nachricht an ${channel} gesendet!",

	// /skullboard config
	skullboard_config_command_ok:
		"${emoji_Yes} | **Skullboard-Modul wurde nun ${action}**",

	// /skullboard threshold
	skullboard_threshold_command_ok:
		"${emoji_Yes} | Nun, wenn Servermitglieder auf Nachrichten mit '💀' reagieren und der Schwellenwert von **`${amount}`** überschritten wird, wird die Nachricht an den angegebenen Kanal gesendet!",

	// /skullboard create-thread
	skullboard_create_thread_command_ok:
		"${emoji_Yes} | Nun, wenn Servermitglieder auf Nachrichten mit '💀' reagieren und der Schwellenwert von **`${amount}`** überschritten wird, wird die Nachricht an den angegebenen Kanal **`${action}`** gesendet",

	// Benachrichtigungsmodul
	// Benachrichtigungsautor, Benachrichtigungskonfiguration

	// /notifier author add
	notifier_author_add_author_doesnt_exist:
		"Der Autor existiert nicht. Bitte überprüfe die ID.",

	// /notifier config channel
	notifier_config_channel_logsEmbed_title: "Benachrichtigungskanalmodul",
	notifier_config_channel_logsEmbed_desc:
		"<@${authorId}> hat das Benachrichtigungskanalmodul auf ${channel} gesetzt",
	notifier_config_message_command_ok:
		"Jetzt, wenn ein Streamer/YouTuber/Twitcher ein Video veröffentlicht, sende ich eine Nachricht in ${channel}",

	// /notifier config message
	notifier_config_message_helpEmbed_title:
		"Benutzerdefinierte Benachrichtigungsnachricht",
	notifier_config_message_helpEmbed_desc:
		"{artistAuthor} => Der Benutzername des Streamers/YouTubers\n{artistLink} => Der Link zum Streamer/YouTuber-Kanal\n{mediaURL} => Die Video-URL des Streamers/YouTubers",
	notifier_config_message_embed_fields_notifyMessage:
		"Benachrichtigungsnachricht",
	notifier_config_message_awaiting_response:
		"Schreibe die Benachrichtigungsnachricht.",
	notifier_config_message_command_work_on_enable:
		"${emoji_GreenTick} | Benachrichtigungsnachricht erfolgreich festgelegt.",

	// Blogger-Modul

	blogger_generateBlogsEmbed_embed_desc:
		"Liste der konfigurierten RSS-Feeds:\n\n",
	blogger_generateBlogsEmbed_embed_title: "📰 RSS-Blog-Konfiguration",
	blogger_generateConfigurationEmbed_embed_title: "📰 Blogger-Konfiguration",
	blogger_no_rss: "Keine RSS-Feeds konfiguriert.",
	blogger_generateConfigurationEmbed_embed_fields_1_name: "Status",
	blogger_generateConfigurationEmbed_embed_fields_2_name: "Gesamtblogs",
	blogger_unknown_blog: "Unbekannter Blog",
	blogger_on_new_article_default_message:
		"📰 Neuer Artikel veröffentlicht!\n**{articleTitle}** von {articleAuthor}\n{articleLink}",
	blogger_config_status_enabled:
		"✅ Das Blogger-Modul wurde **aktiviert**. RSS-Feeds werden überwacht.",
	blogger_config_status_disabled:
		"❌ Das Blogger-Modul wurde **deaktiviert**. RSS-Feeds werden nicht überwacht.",
	blogger_config_message_helpEmbed_desc:
		"{articleTitle} => Der Titel des Artikels\n{articleAuthor} => Der Autor des Artikels\n{articleLink} => Der Link zum Artikel\n{blogName} => Der Name des Blogs",
	blogger_read_article: "Artikel lesen",
	blogger_blog_add_invalid_channel:
		"Ungültiger Kanaltyp. Bitte wähle einen Textkanal aus.",
	blogger_blog_add_success:
		"✅ RSS-Feed **${validationName}** wurde hinzugefügt! Benachrichtigungen werden an ${channel} gesendet (ID: `${blogId}`)",
	blogger_blog_add_invalid_rss:
		"❌ Der angegebene RSS-Feed ist ungültig oder nicht erreichbar. Bitte überprüfe die URL und versuche es erneut.",
	blogger_blog_remove_success:
		"✅ RSS-Feed mit der ID `${blogId}` wurde entfernt.",
	blogger_blog_remove_not_found: "❌ Kein RSS-Feed mit dieser ID gefunden.",
	lastfm_module_not_configured:
		"${emoji_No} | Das Last.fm-Modul ist auf dem Bot nicht konfiguriert. Setze `LASTFM_API_KEY` und `LASTFM_SHARED_SECRET` in der `.env` des Bots.",
	lastfm_config_login_required:
		"${emoji_No} | Du musst `/lastfm login` verwenden, bevor du das Modul aktivierst.",
	lastfm_config_enabled:
		"${emoji_Yes} | Das Last.fm-Scrobbling ist jetzt für dein Konto aktiviert.",
	lastfm_config_disabled:
		"${emoji_Yes} | Das Last.fm-Scrobbling ist jetzt für dein Konto deaktiviert.",
	lastfm_login_invalid_session:
		"${emoji_No} | Last.fm hat keine gültige Sitzung zurückgegeben.",
	lastfm_login_success:
		"${emoji_Yes} | Dein Last.fm-Konto `${username}` ist jetzt verbunden und das Scrobbling wurde aktiviert.",
	lastfm_card_title: "${emoji_LastFM_Logo} Last.fm · ${user}",
	lastfm_status_not_linked:
		"Noch kein Last.fm-Konto verknüpft. Verknüpfe deins mit `/lastfm login`: Jeder Titel, den du mit iHorizon im Sprachkanal hörst, wird auf deinem Profil gescrobbelt.",
	lastfm_status_now_title: "### ${emoji_Player_Listening} Läuft gerade",
	lastfm_track_line: "${title} — ${artist}",
	lastfm_status_now_scrobbled: "Auf deinem Profil gescrobbelt.",
	lastfm_status_now_short: "Unter 30 Sekunden: Last.fm nimmt ihn nicht.",
	lastfm_status_now_paused: "Pausiert: Der Scrobble wartet auf die Musik.",
	lastfm_status_now_pending: "Wird ${when} gescrobbelt, wenn du weiterhörst.",
	lastfm_field_account: "Konto",
	lastfm_field_scrobbling: "Scrobbling",
	lastfm_scrobbling_on: "${emoji_Yes} an",
	lastfm_scrobbling_off: "${emoji_No} aus",
	lastfm_field_scrobbles: "Scrobbles",
	lastfm_field_linked: "Verknüpft",
	lastfm_status_how:
		"Titel, die du mit iHorizon hörst, landen auf deinem Profil, sobald du die Hälfte gehört hast (höchstens 4 Minuten), ab 30 Sekunden Länge.",
	lastfm_button_profile: "Last.fm-Profil",
	lastfm_period_7day: "letzte 7 Tage",
	lastfm_period_1month: "letzter Monat",
	lastfm_period_3month: "letzte 3 Monate",
	lastfm_period_6month: "letzte 6 Monate",
	lastfm_period_12month: "letztes Jahr",
	lastfm_period_overall: "gesamter Zeitraum",
	lastfm_overview_title: "${emoji_LastFM_Logo} ${name}",
	lastfm_overview_subtitle: "${user} · ${account}",
	lastfm_overview_country: "${emoji_LastFM_Country} ${country}",
	lastfm_overview_since: "scrobbelt seit ${date}",
	lastfm_field_artists: "Künstler",
	lastfm_field_albums: "Alben",
	lastfm_field_tracks: "Titel",
	lastfm_overview_recent: "### ${emoji_LastFM_Recent} Zuletzt gehört",
	lastfm_overview_now: "### ${emoji_Player_Listening} Läuft gerade",
	lastfm_overview_private: "Auf Last.fm verborgen.",
	lastfm_overview_empty: "Noch nichts.",
	lastfm_overview_top_artists: "### ${emoji_Micro} Top-Künstler · ${period}",
	lastfm_overview_top_tracks:
		"### ${emoji_Player_Playlist} Top-Titel · ${period}",
	lastfm_overview_top_albums:
		"### ${emoji_LastFM_Album} Top-Alben · ${period}",
	lastfm_overview_plays: "${count}× gehört",
	lastfm_overview_not_linked:
		"${user} hat noch kein Last.fm-Konto verknüpft (`/lastfm login`).",
	lastfm_overview_unavailable:
		"${emoji_No} Last.fm hat nicht geantwortet: Versuche es gleich noch einmal.",
	lastfm_api_error_login:
		"${emoji_No} | Verbindung zu Last.fm fehlgeschlagen: ${error}",
	lastfm_api_error_nowplaying:
		"${emoji_No} | Last.fm konnte nicht über Now Playing benachrichtigt werden: ${error}",
	lastfm_api_error_scrobble:
		"${emoji_No} | Dieser Titel konnte nicht gescrobbelt werden: ${error}",
	lastfm_api_error_unknown: "unbekannter Fehler",

	// Module AuthRestore
	// role, set, delete, get, force-join

	rc_key_doesnt_exist:
		"${emoji_No} Das AuthRestore-Modul mit dem Schlüssel: **${secretCode}** existiert nicht!",
	rc_verify: "Verifizieren",
	rc_card_title: "AuthRestore",
	rc_card_tab_overview: "Übersicht",
	rc_card_tab_members: "Mitglieder",
	rc_card_tab_stats: "Statistiken",
	rc_card_role: "**Rolle nach der Verifizierung**: ${role}",
	rc_card_members:
		"**Verifizierte Mitglieder**: ${memberCount} (${hereCount} auf dem Server)",
	rc_card_key_uses: "**Schlüsselnutzungen**: ${useCount}",
	rc_card_created: "**Erstellt** ${date} von ${author}",
	rc_card_last: "**Letzte Verifizierung**: ${date}",
	rc_card_key_note:
		"Halte deinen Schlüssel geheim: Wer ihn hat, kann deine verifizierten Mitglieder sehen und sie auf seinen eigenen Server holen.",
	rc_card_members_empty: "Noch hat sich niemand verifiziert.",
	rc_card_member_verified: "verifiziert ${date}",
	rc_card_stats_failed:
		"Die Statistiken konnten nicht gezeichnet werden. Versuche es gleich noch einmal.",
	rc_stats_last_30_days: "Letzte 30 Tage",
	rc_stats_here: "Auf dem Server",
	rc_card_role_title: "Rolle geändert",
	rc_card_role_changed:
		"Mitglieder, die sich ab jetzt verifizieren, erhalten ${role}. Bereits verifizierte behalten ihre Rolle.",
	rc_card_forcejoin_text:
		"Fügt alle verifizierten Mitglieder hinzu, die noch nicht auf diesem Server sind. Dein aktueller Schlüssel wird danach durch einen neuen ersetzt, den du privat erhältst.",
	rc_card_forcejoin_todo: "**Hinzuzufügen**: ${addCount}",
	rc_card_forcejoin_added: "**Hinzugefügt**: ${addedCount} / ${addCount}",
	rc_card_forcejoin_running: "Mitglieder werden hinzugefügt…",
	rc_card_forcejoin_done:
		"Fertig: Die unten gezählten Mitglieder wurden hinzugefügt.",
	rc_card_ready_title: "AuthRestore ist bereit",
	rc_card_ready_text:
		"Mitglieder, die unter ${msgLink} auf **${verify}** klicken und sich mit Discord anmelden, werden gespeichert und erhalten ${role}. Mit deinem Schlüssel holt `/authrestore force-join` sie zurück auf einen Server.",
	rc_card_key: "**Dein Schlüssel**: ||${secretCode}||",
	rc_img_created: "erstellt am ${date} von ${author}",
	rc_img_role: "Rolle: ${role}",
	rc_img_trend: "ggü. den 30 Tagen davor",
	rc_img_summary: "${totalCount} insgesamt · Spitze: ${peakCount} am ${date}",
	rc_img_empty: "Keine Verifizierung in den letzten 30 Tagen",
	rc_img_last: "Zuletzt ${date}",
	rc_img_others: "Andere",
	rc_img_average: "${average} pro Tag im Schnitt",
	rc_img_since: "seit dem ${date}",

	// /verify
	verify_panel_title: "Verifizierung",
	verify_panel_desc:
		"Willkommen auf **${guild}**! Verifiziere dein Konto, um Zugang zu bekommen: Drück den Button und melde dich mit Discord an.",
	verify_panel_privacy:
		"Deine IP-Adresse wird nie gespeichert: nur ein sicherer, unlesbarer Fingerabdruck deiner Verbindung, an diesen Server gebunden und ${dayCount} Tage aufbewahrt, um Zweitaccounts zu erkennen.",
	verify_panel_button: "Verifizieren",
	verify_panel_sent:
		"${emoji_Yes} Die Nachricht mit dem Button „Verifizieren“ ist in ${channel}.",
	verify_panel_missing: "Noch nicht gepostet",
	verify_error_no_site:
		"${emoji_No} Dieser Bot hat keine Verifizierungsseite: setze `VERIFY_URL` in seiner `.env`.",
	verify_error_channel:
		"${emoji_No} Ich kann in diesem Kanal nicht posten: Prüfe dort meine Berechtigungen.",
	verify_error_not_setup:
		"Wähle zuerst die Verifiziert-Rolle und schalte die Verifizierung mit `/verify panel` ein.",
	verify_setup_title: "Anti-Alt-Verifizierung",
	verify_setup_on:
		"An: Neue Mitglieder verifizieren sich über den Button des Panels.",
	verify_setup_off:
		"Aus: Der Button des Panels zeigt das an, und niemand wird verifiziert.",
	verify_setup_role_unmanageable:
		"${emoji_No} Ich kann diese Rolle nicht vergeben: Wähle eine Rolle unter meiner, die von keiner Integration verwaltet wird.",
	verify_field_role: "Rolle für Verifizierte",
	verify_field_remove_role: "Entzogene Rolle",
	verify_field_log: "Log-Kanal",
	verify_field_alt: "Zweitaccount",
	verify_field_evasion: "Bann-Umgehung",
	verify_field_retention: "Aufbewahrungsdauer",
	verify_field_authrestore: "Für AuthRestore gespeichert",
	verify_field_panel: "Verifizierungsnachricht",
	verify_retention_value: "${dayCount} Tage",
	verify_action_allow: "Reingelassen, im Log vermerkt",
	verify_action_hold: "Für das Team zurückgehalten",
	verify_action_kick: "Gekickt",
	verify_action_ban: "Gebannt",
	verify_log_title_verified: "Mitglied verifiziert",
	verify_log_title_alt: "Möglicher Zweitaccount",
	verify_log_title_evasion: "Bann-Umgehung",
	verify_log_title_approved: "Mitglied verifiziert (zuvor freigegeben)",
	verify_log_member: "${member} (`${username}`, `${memberId}`)",
	verify_log_created: "Konto erstellt",
	verify_log_outcome: "Ergebnis",
	verify_log_authrestore: "AuthRestore",
	verify_log_authrestore_saved: "Gespeichert",
	verify_log_matches: "Gleiche Verbindung wie",
	verify_log_banned: "gebannt",
	verify_log_more: "und ${accountCount} weitere",
	verify_log_decided_by: "Entschieden von ${author}",
	verify_outcome_verified: "Verifiziert, Rolle vergeben",
	verify_outcome_held: "Zurückgehalten: wartet auf das Team",
	verify_outcome_kicked: "Gekickt",
	verify_outcome_banned: "Gebannt",
	verify_outcome_not_member: "Nicht auf dem Server",
	verify_outcome_disabled: "Verifizierung aus",
	verify_outcome_bot: "Ein Bot",
	verify_outcome_approved: "Vom Team freigegeben",
	verify_outcome_kicked_by_staff: "Vom Team gekickt",
	verify_outcome_banned_by_staff: "Vom Team gebannt",
	verify_button_approve: "Freigeben",
	verify_button_kick: "Kicken",
	verify_button_ban: "Bannen",
	verify_decide_forbidden:
		"${emoji_No} Dafür hast du keine Berechtigung, oder dieses Mitglied steht über dir.",
	verify_decide_failed:
		"${emoji_No} Das hat nicht geklappt: Prüfe meine Berechtigungen und die Position meiner Rolle.",
	verify_reason_verified: "Anti-Alt-Verifizierung: verifiziert",
	verify_reason_approved: "Anti-Alt-Verifizierung: vom Team freigegeben",
	verify_reason_alt: "Anti-Alt-Verifizierung: Zweitaccount",
	verify_reason_evasion: "Anti-Alt-Verifizierung: Bann-Umgehung",
	verify_approve_done:
		"${emoji_Yes} ${member} ist freigegeben und verifiziert.",
	verify_approve_unknown:
		"${emoji_No} Dieses Mitglied hat sich auf diesem Server nie verifiziert.",
	verify_forget_done:
		"${emoji_Yes} Alles, was die Verifizierung über ${member} gespeichert hatte, ist gelöscht.",
	verify_forget_none: "Über ${member} ist nichts gespeichert.",
	verify_info_title: "Verifizierung von ${username}",
	verify_info_none:
		"${member} hat sich auf diesem Server nie verifiziert (oder die Daten wurden gelöscht).",
	verify_info_status: "Status",
	verify_info_at: "Letzte Verifizierung",
	verify_info_approved_by: "Freigegeben von",
	verify_info_no_match: "Kein anderes Konto teilt diese Verbindung.",
	verify_status_verified: "Verifiziert",
	verify_status_alt: "Möglicher Zweitaccount",
	verify_status_evasion: "Bann-Umgehung",
	verify_status_approved: "Vom Team freigegeben",
	verify_log_title_network: "Verifizierung über ein geteiltes Netzwerk",
	verify_log_network: "Netzwerk",
	verify_network_tor: "Tor",
	verify_network_vpn: "VPN",
	verify_network_relay: "iCloud Private Relay",
	verify_network_hosting: "Hosting-Anbieter (VPN oder Proxy)",
	verify_outcome_vpn:
		"Abgelehnt: VPN oder Proxy, zum Ausschalten aufgefordert",
	verify_field_vpn: "VPN, Tor oder Proxy",
	verify_action_refuse: "Abgelehnt (zum Ausschalten aufgefordert)",
	verify_dm_approved_title: "Du bist verifiziert",
	verify_dm_approved_desc:
		"Das Team von **${guild}** hat deine Verifizierung bestätigt: Du hast jetzt Zugriff auf den Server.",
	verify_dm_refused_title: "Verifizierung abgelehnt",
	verify_dm_kicked_desc:
		"Das Team von **${guild}** hat deine Verifizierung abgelehnt und dich vom Server entfernt.",
	verify_dm_banned_desc:
		"Das Team von **${guild}** hat deine Verifizierung abgelehnt und dich vom Server gebannt.",
	verify_dm_open: "Server öffnen",
	verify_field_dm: "DM nach einer Entscheidung",
	verify_setup_authrestore_missing:
		"AuthRestore ist auf diesem Server noch nicht eingerichtet: Erstelle es mit `/authrestore set`. Bis dahin werden verifizierte Mitglieder nicht dafür gespeichert.",
	verify_authrestore_on: "Ja: jedes verifizierte Mitglied wird gespeichert",
	verify_authrestore_not_setup:
		"An, aber AuthRestore ist nicht eingerichtet (`/authrestore set`)",
	verify_outcome_no_role:
		"Verifiziert, aber ich konnte die Rolle nicht vergeben",
	verify_role_missing:
		"Die Verifiziert-Rolle existiert nicht mehr: Wähle mit `/verify panel` eine andere.",
	verify_role_permission:
		"Mir fehlt die Berechtigung **Rollen verwalten**: Ohne sie kann ich ${role} nicht vergeben.",
	verify_role_position:
		"${role} steht auf gleicher Höhe oder über meiner höchsten Rolle: Ziehe meine Rolle unter Servereinstellungen › Rollen darüber.",
	verify_role_failed:
		"Discord hat die Vergabe von ${role} abgelehnt. Versuche es gleich noch einmal.",
	verify_role_then_approve:
		"Wenn es behoben ist, drücke **Freigeben**: Das Mitglied bekommt die Rolle, ohne sich erneut zu verifizieren.",
	verify_setup_same_role:
		"Die zu vergebende und die zu entfernende Rolle dürfen nicht dieselbe sein.",
	verify_cfg_role_none: "Noch nicht gewählt",
	verify_cfg_pick_role: "Rolle wählen",
	verify_cfg_pick_channel: "Kanal wählen",
	verify_cfg_expired: "Panel geschlossen: Führe `/verify panel` erneut aus",
	verify_cfg_turn_on: "Einschalten",
	verify_cfg_turn_off: "Ausschalten",
	verify_cfg_repost: "Nachricht erneut posten",
	verify_cfg_open_page: "Seite öffnen",
	verify_cfg_saved: "Gespeichert.",
	verify_cfg_need_role: "Wähle zuerst die Verifiziert-Rolle.",
	verify_cfg_log_title: "Einstellungen der Verifizierung",
	verify_cfg_log_desc: "${author} hat geändert: **${setting}**",
	verify_role_dangerous:
		"${role} hat Moderationsrechte: Jedes verifizierte Mitglied würde sie bekommen. Wähle eine andere Rolle oder entziehe ihr diese Rechte.",
	verify_cfg_help_role:
		"Bekommen Mitglieder nach der Verifizierung. Sie muss unter meiner Rolle stehen und darf keine Moderationsrechte haben.",
	verify_cfg_help_remove_role:
		"Wird Mitgliedern nach der Verifizierung entzogen, zum Beispiel eine Rolle „Nicht verifiziert“. Optional: leer lassen für keine.",
	verify_cfg_help_log:
		"Jede Verifizierung wird hier gepostet, bei zurückgehaltenen Mitgliedern mit Buttons für das Team. Leer lassen für keinen.",
	verify_cfg_help_panel:
		"Kanal der Nachricht mit dem Button **Verifizieren**. Bei der Auswahl wird sie dort gepostet und die alte gelöscht.",
	verify_cfg_help_alt:
		"Was mit einem Mitglied passiert, das seine Verbindung mit einem anderen Konto des Servers teilt.",
	verify_cfg_help_evasion:
		"Was mit einem Mitglied passiert, das seine Verbindung mit einem gebannten Konto teilt.",
	verify_cfg_help_vpn:
		"Was mit einem Mitglied passiert, das sich über ein VPN, Tor oder einen Proxy verifiziert.",
	verify_cfg_help_retention:
		"Wie lange Verbindungs-Fingerabdrücke aufbewahrt werden. Danach werden sie von selbst gelöscht.",
	verify_cfg_help_dm:
		"Ob ein zurückgehaltenes Mitglied eine DM bekommt, wenn das Team es freigibt, kickt oder bannt.",
	verify_cfg_help_authrestore:
		"Jedes verifizierte Mitglied wird auch für AuthRestore gespeichert, damit der Server es zurückholen kann. Erstelle es zuerst mit `/authrestore set`.",
	verify_pending_title: "Mitglieder, die auf eine Entscheidung warten",
	verify_pending_count:
		"Für das Team zurückgehaltene Mitglieder: ${memberCount}, die neuesten zuerst.",
	verify_pending_empty: "${emoji_Yes} Niemand wartet auf eine Entscheidung.",
	verify_pending_since: "zurückgehalten ${time}",
	verify_pending_matches: "Konten mit derselben Verbindung: ${accountCount}",
	verify_pending_left: "hat den Server verlassen",
	verify_pending_pick: "Wähle ein Mitglied für die Entscheidung",
	verify_pending_back: "Zurück zur Liste",
	verify_pending_expired:
		"Liste geschlossen: Führe `/verify pending` erneut aus",
	verify_hold_alt: "Möglicher Zweitaccount",
	verify_hold_evasion: "Bann-Umgehung",
	verify_hold_role: "Die Rolle konnte nicht vergeben werden",
	verify_hold_network: "Geteiltes Netzwerk (VPN, Tor, Proxy)",
	verify_hold_action_failed:
		"Der automatische Kick oder Bann ist fehlgeschlagen",
	verify_info_held: "Wartet auf eine Entscheidung",
	verify_info_held_value: "${reason}, seit ${time}",
	verify_decide_role_above:
		"${emoji_No} ${role} steht auf gleicher Höhe oder über deiner höchsten Rolle: Du kannst sie nicht vergeben.",
	verify_decide_remove_role_above:
		"${emoji_No} ${role} steht auf gleicher Höhe oder über deiner höchsten Rolle: Du kannst sie nicht entfernen.",
	verify_decide_left:
		"${emoji_No} Dieses Mitglied hat den Server verlassen: Es gibt nichts mehr zu entscheiden.",
	verify_decide_not_held:
		"${emoji_No} Dieses Mitglied wartet auf keine Entscheidung.",
	verify_decide_already: "Über dieses Mitglied wurde bereits entschieden.",
	verify_decide_busy:
		"${emoji_No} Jemand entscheidet gerade über dieses Mitglied. Versuche es gleich noch einmal.",
	verify_decide_log_title: "Verifizierungsentscheidung",
	verify_decide_log_desc:
		"${author} hat über ${member} entschieden: **${decision}**",
	verify_reason_network:
		"Anti-Alt-Verifizierung: geteiltes Netzwerk (VPN, Tor, Proxy)",
	verify_reason_refused: "Anti-Alt-Verifizierung: vom Team abgelehnt",
	verify_setup_no_log:
		"${emoji_Warning_Icon} Kein Log-Kanal: Zurückgehaltene Mitglieder warten in `/verify pending` und im Dashboard, aber niemand wird benachrichtigt.",
	verify_setup_log_broken:
		"${emoji_Warning_Icon} Ich kann in ${channel} nicht posten: Der Kanal wurde gelöscht, oder ich kann ihn nicht sehen, dort keine Nachrichten senden oder keine Links einbetten. Zurückgehaltene Mitglieder warten weiter in `/verify pending`.",

	// /authrestore role

	// /authrestore set
	rc_command_ok_dm:
		"# Der AuthRestore-Code für ${guildName}\n```${secretCode}```",
	rc_command_dm_failed:
		"Ich habe versucht, Ihnen den Code als private Nachricht zu senden, aber Ihre DMs sind blockiert :/",
	rc_command_dm_ok:
		"Falls Sie es verpasst haben, habe ich Ihnen den Code als private Nachricht gesendet!",
	rc_command_horizongw_down:
		"Fehler: HorizonGateway ist möglicherweise nicht verfügbar",

	// /authrestore delete
	rc_delete_config_not_found:
		"Die Modulkonfiguration auf diesem Server konnte nicht gefunden werden!",
	rc_delete_command_ok:
		'${author}, du hast gerade den "AuthRestore"-Button entfernt: Mitglieder können sich darüber nicht mehr verifizieren. Dein Schlüssel und die bereits verifizierten Mitglieder bleiben erhalten, du kannst sie also weiterhin mit `/authrestore force-join` zurückholen.',

	// /authrestore get

	// /authrestore force-join
	rc_forceJoin_embed_title: "AuthRestore - Erzwungener Beitritt",
	rc_forceJoin_ws_end_renew_msg:
		"# SORGFÄLTIG LESEN\nHIER IST DER PRIVATE CODE, DER AN NIEMANDEN WEITERGEGEBEN WERDEN DARF. EINE PERSON MIT DIESEM CODE KÖNNTE IHN LÖSCHEN, MITGLIEDER ZU IHREM SERVER HINZUFÜGEN... BEWAHREN SIE IHN SICHER AUF. iHorizon WIRD IHN IHNEN NIE WIEDER GEBEN:\n```${value2}```",

	// Misc category
	// media manipulation

	// media cooldown
	media_gen_cooldown:
		"Du musst `1 Minute und 30 Sekunden` zwischen Medienerstellungen warten!",
	media_gen_error_args: "Bitte gebe zwei gültige Bild-URLs an.",

	// de-DE.yml (German - Germany)
	batch_ban_process:
		"🔄 Banne ${memberUsername} auf ${guildCount} Servern...",
	batch_unban_process: "🔄 Entbanne ${bannedMemberCount} Mitglieder...",
	batch_unblacklist_process:
		"🔄 Entferne ${bannedMemberUsername} von der Blacklist auf ${guildObjectCount} Servern...",
	unbanall_undo_command_err:
		"Keine Mitglieder zum erneuten Bannen. Verwende zuerst den Befehl ‚Alle entbannen‘.",

	// -----------------------------/ \-----------------------------
	// Bekenntnismodul Ereignisse
	confession_module_modal_title: "Ein Geständnis ablegen",
	confession_module_modal_components1_label: "Was möchten Sie gestehen?",
	confession_module_modal_components1_placeholder:
		"Schreib dein Geständnis hier...",
	confession_module_modal_components2_label: "Ist das privat?",

	// Music Player Events

	even_mp_playerStart_tip:
		"> ${emoji_LastFM_Logo} Wusstest du, dass du deine Musik mit `/lastfm` auf iHorizon scrobbeln kannst ? ${emoji_Sunglass}",
	event_mp_audioTrackAdd:
		"${emoji_Player_Queue_Add} - ${trackTitle} wurde zur Warteschlange hinzugefügt !",
	event_mp_playerError: "Ich habe Probleme beim Verbinden => ${errorMessage}",
	event_mp_error:
		"Es gab ein Problem mit der Song-Warteschlange => ${errorMessage}",
	event_mp_emptyChannel:
		"${emoji_No} | Niemand ist im Sprachkanal, ich verlasse ...",
	event_mp_playerSkip:
		"${emoji_Music_Icon} - Überspringe **${trackTitle}** !",
	event_mp_emptyQueue:
		"${emoji_Warning_Icon} - Die Musik wurde gestoppt, da keine weiteren Songs in der Warteschlange sind!",

	// Ereignisse zur Kanalerstellung
	event_channel_create_message_embed_title: "Erfolgreich eingerichtet !",
	event_channel_create_message_embed_description:
		"Der Bot wurde perfekt eingerichtet. Sie müssen nichts mehr tun (zen).\n\nAlle Moderations-Logs, die iHorizon betreffen, werden hier angezeigt.",

	// Ereignisse zur Begrüßungsnachricht
	event_welcomer_inviter:
		"{memberMention} (Konto erstellt am {accountCreationTimestamp}) ist dem Server beigetreten. Sie wurden von **{inviterUsername}** eingeladen (**{invitesCount}** Einladungen), wir sind jetzt {memberCount} in {guildName}",
	event_welcomer_default:
		"{memberMention} (Konto erstellt am {accountCreationTimestamp}) ist dem Server beigetreten. Wir sind jetzt {memberCount} in {guildName}",
	event_welcomer_oauth:
		"{memberMention} (Konto erstellt am {accountCreationTimestamp}) ist über **iHorizon** ({inviterUsername}) beigetreten, wir sind jetzt {memberCount} in {guildName}",
	welcomer_oauth_dashboard: "das Dashboard",
	welcomer_oauth_authrestore: "AuthRestore",
	welcomer_oauth_verify: "die Verifizierung",

	// Ereignisse zur Verabschiedungsnachricht
	event_goodbye_inviter:
		"`{memberUsername}` (Konto erstellt am {accountCreationTimestamp}) hat den Server verlassen. Sie wurden von **{inviterUsername}** eingeladen (**{invitesCount}** Einladungen), wir sind jetzt {memberCount} in {guildName}",
	event_goodbye_default:
		"`{memberUsername}` (Konto erstellt am {accountCreationTimestamp}) hat den Server verlassen. Wir sind jetzt {memberCount} in {guildName}",

	// XP Level Events
	event_xp_level_earn:
		"**GG**, {memberMention} du hast +1 für dein XP-Level erhalten (Level: **{xpLevel}**)",
	event_xp_level_additional_info:
		"\n-#  ${emoji_VC_OpenChat} Findest du diese Nachricht störend? Du kannst diese Nachricht deaktivieren, indem du das Levelsystem mit dem Befehl `/ranks config` deaktivierst",

	// Ticket Module Events:
	event_ticket_embed_description:
		"Hallo ${userUsername}, willkommen in deinem Ticket! Bitte hab etwas Geduld, wir werden bald bei dir sein. Wenn du das Ticket schließen möchtest, gib bitte `/ticket close` ein.",
	event_ticket_add_member:
		"${author}, Sie haben **hinzugefügt** ${addedMembers} zum Ticket ${channel} !",
	event_ticket_del_member:
		"${author}, Sie haben **entfernt** ${removedMembers} vom Ticket ${channel} !",
	event_ticket_button_name: "Ticket erstellen",
	event_ticket_category_awaiting_response:
		"Welche Kategorie [${emoji}] >> ${name}",
	event_ticket_reason_awaiting_response:
		"${author} Sollte der Benutzer einen Grund angeben, bevor er ein Ticket erstellt?",
	event_ticket_create_reason_modal_title: "Was ist der Grund für Ihr Ticket?",
	event_ticket_create_reason_modal_fields_1_label: "Grund für das Ticket",
	event_ticket_reason_embed_desc: "# Ticketgrund\n`${reason}`",

	// interactionCreate-Ereignisse:
	iC_event_cooldown:
		"Abklingzeit, bitte warten Sie zwischen den Befehlen einen Moment!",
	iC_event_connection_error: "Verbindungsfehler!",

	// Cooldown
	Msg_cooldown:
		"Kannst du bitte einen Moment warten, bevor du einen Befehl ausführst?",

	// Ticket-Modul
	ticket_module_button_delete: "Ticket löschen",
	ticket_module_button_transcript: "Ticket transkribieren",
	ticket_module_button_addmember: "Mitglied hinzufügen",
	ticket_module_button_removemember: "Mitglied entfernen",
	ticket_module_add_question:
		"Wen möchtest du zu deinem Ticket hinzufügen? (Gib ihre Benutzer-ID an)!",
	ticket_module_remove_question:
		"Wer ist der Benutzer, den du aus deinem Ticket entfernen möchtest? (Gib ihre Benutzer-ID an)!",
	ticket_transcript_failed_to_send:
		"Ich habe versucht, dir die Datei in einer privaten Nachricht zu senden, aber du hast deine DMs blockiert :/",

	// Server-Protokolle
	event_srvLogs_banAdd_description:
		"<@${executorId}> **hat <@${targetId}> gebannt**",
	event_srvLogs_banAdd_fields_name: "Grund",
	event_srvLogs_banAdd_fields_value: "`{reason}`",
	event_srvLogs_banRemove_description:
		"<@${executorId}> **hat das Bann von ${targetUsername} aufgehoben**",
	event_srvLogs_guildMemberRemove_description:
		"<@${executorId}> **hat <@${targetId}> gekickt**",
	event_srvLogs_guildMemberUpdate_description:
		"📤 <@${executorId}> **hat die Rolle ${removedRoles} von ${oldMemberUserUsername} entfernt**",
	event_srvLogs_guildMemberUpdate_2_description:
		"📥 <@${executorId}> **hat die Rolle ${addedRoles} zu ${oldMemberUserUsername} hinzugefügt**",
	event_srvLogs_messageDelete_description:
		"**Nachricht in <#${messageChannelId}> gelöscht**\n${messageContent}",
	event_srvLogs_messageUpdate_description:
		"**Nachricht** [in](xxx) **<#${oldMessageChannelId}> bearbeitet**",
	event_srvLogs_messageUpdate_footer_1: "Vorher",
	event_srvLogs_messageUpdate_footer_2: "Nachher",
	event_srvLogs_voiceStateUpdate_description:
		"📤 <@${targetUserId}> **hat den Sprachkanal <#${OchannelID}> verlassen**",
	event_srvLogs_voiceStateUpdate_2_description:
		"📥 <@${targetUserId}> **hat den Sprachkanal <#${channelID}> betreten**",
	event_srvLogs_voiceStateUpdate_3_description:
		"<@${targetUserId}> **hat das Headset im Kanal <#${channelID}> stummgeschaltet**",
	event_srvLogs_voiceStateUpdate_4_description:
		"<@${targetUserId}> **hat das Headset im Kanal <#${channelID}> stummschalten aufgehoben**",
	event_srvLogs_voiceStateUpdate_5_description:
		"<@${targetUserId}> **hat sich im Kanal <#${channelID}> stummgeschaltet**",
	event_srvLogs_voiceStateUpdate_6_description:
		"<@${targetUserId}> **hat sich im Kanal <#${channelID}> stummschalten aufgehoben**",
	event_srvLogs_channelUpdate_disabled_for:
		"-    ❌ ${perm} deaktiviert für ${target}\n",
	event_srvLogs_channelUpdate_enabled_for:
		"-    ✅ ${perm} aktiviert für ${target}\n",
	event_srvLogs_channelUpdate_allowed_for:
		"-    ✅ ${perm} erlaubt für ${target}\n",
	event_srvLogs_channelUpdate_unallowed_for:
		"-    ❌ ${perm} nicht erlaubt für ${target}\n",
	event_srvLogs_channelUpdate_field_name: "🎫 Name: ${newChannelName}\n",
	event_srvLogs_channelUpdate_perm_added:
		"🛡 Hinzugefügte Berechtigungen für ${target}:\n",
	event_srvLogs_channelUpdate_embed_desc: "${newChannel} wurde aktualisiert",

	// Rang-Erhöhung Ereignis
	event_rank_role: "<@${messageAuthorId}>, du hast jetzt die Rolle <@&${id}>",

	// Vorschlagsereignis
	event_suggestion_too_short:
		"<@${authorId}>, ein Vorschlag muss mindestens 5 Wörter enthalten. Deine Nachricht wird in 10 Sekunden gelöscht, kopiere sie, wenn du sie neu schreiben möchtest.",
	event_suggestion_embed_author:
		"Neuer Vorschlag von ${messageAuthorUsername}",

	// Sicherheitsereignis
	event_security_title: "Willkommen bei ${guild}!",
	event_security:
		"${member}, bitte gib das in dieser Nachricht angezeigte Captcha ein.",
	event_security_expiry:
		"{emoji} Automatischer Kick ${timestamp} (**${attempts}** Versuch(e) verbleibend).",
	event_security_footer:
		"Dies dauert nur wenige Sekunden und hilft dabei, unsere Community sicher zu halten.",
	event_security_kick_reason: "Sicherheitsprüfung fehlgeschlagen",

	// Ticket-Ereignis
	event_ticket_whenCreated_msg:
		"${author}, Ihr Ticket wurde erstellt, besuchen Sie <#${channelId}>!",
	event_ticket_logsChannel_onCreation_embed_title:
		"Ticket-Protokoll - Erstellung des Panels",
	event_ticket_logsChannel_onCreation_embed_desc:
		"Ticket-Panel mit dem Namen `${name}` in ${interaction} erstellt!",
	event_ticket_logsChannel_onCreationChannel_embed_title:
		"Ticket-Protokoll - Erstellung des Tickets",
	event_ticket_logsChannel_onCreationChannel_embed_desc:
		"Ticket erstellt von ${author} (<#${channelId}>)!",
	event_ticket_logsChannel_onClose_embed_title:
		"Ticket-Protokoll - Schließung des Tickets",
	event_ticket_logsChannel_onClose_embed_desc:
		"Ticket wurde nun von ${author} geschlossen (<#${channelId}>)!",
	event_ticket_logsChannel_onRemoveMember_embed_title:
		"Ticket-Protokoll - Mitglied aus einem Ticket entfernen",
	event_ticket_logsChannel_onRemoveMember_embed_desc:
		"${member} wurde von ${author} aus dem Ticket entfernt (<#${channelId}>)!",
	event_ticket_logsChannel_onAddMember_embed_title:
		"Ticket-Protokoll - Mitglied zu einem Ticket hinzufügen",
	event_ticket_logsChannel_onAddMember_embed_desc:
		"${member} wurde von ${author} dem Ticket hinzugefügt (<#${channelId}>)!",
	event_ticket_logsChannel_onReopen_embed_title:
		"Ticket-Protokoll - Ticket wieder öffnen",
	event_ticket_logsChannel_onReopen_embed_desc:
		"${author} hat ein Ticket wieder geöffnet (<#${channelId}>)!",
	event_ticket_logsChannel_onDelete_embed_title:
		"Ticket-Protokoll - Löschen eines Tickets",
	event_ticket_logsChannel_onDelete_embed_desc:
		"${author} hat ein Ticket gelöscht (#${channelName})!",
	event_ticket_logsChannel_onLeave_embed_desc:
		"${author} hat den Server verlassen: Das Ticket (#${channelName}) wurde geschlossen und gelöscht, das Transkript ist angehängt.",
	event_ticket_logsChannel_onAddMember2_embed_title:
		"Ticket-Protokoll - Hinzufügen/Entfernen von Mitgliedern eines Tickets",
	event_ticket_logsChannel_onAddMember2_embed_desc:
		"${author}\nEntfernt: ${removedMembers}.\nHinzugefügt: ${addedMembers}.\n im Ticket (${channel})!",
	event_ticket_already_opened:
		"عذرًا، لديك بالفعل تذكرة مفتوحة (<#${channelId}>)! يرجى إغلاقها قبل فتح واحدة جديدة.",

	// Gewinnspiel-Ereignis
	event_gw_reroll_win_msg:
		"Herzlichen Glückwunsch ${winners}! Sie haben **${prize}** gewonnen!",
	event_gw_reroll_cannot_win_msg:
		"Keine gültigen Teilnehmer, daher konnte kein Gewinner ermittelt werden!",
	event_gw_finnish_msg:
		"Herzlichen Glückwunsch ${winners}! Sie haben **${prize}** gewonnen!",
	event_gw_finnish_cannot_msg:
		"Keine gültigen Teilnehmer, daher konnte kein Gewinner ermittelt werden!",
	event_gw_finnish_button_title: "Gewinnspiel beendet",
	event_gw_entries_button_title: "Teilnehmerliste",
	event_gw_removeentries_msg:
		"${author}, du hast an diesem Gewinnspiel teilgenommen!",
	event_gw_leave_button_placeholder: "Gewinnspiel verlassen",
	event_gw_confirm_leave_msg:
		"${author}, bist du sicher, dass du dieses Gewinnspiel verlassen möchtest?",
	event_gw_embed_desc:
		"Endet: ${end_string} (${end_string2})\nVeranstaltet von: <@${hostedBy}>\nTeilnehmer: **${entries}**\nGewinner: **${winners_amount}**",
	event_gw_ended_embed_desc:
		"Beendet: ${time1} (${time2})\nGastgeber: <@${hostedBy}>\nEinträge **${entrieCount}**\nGewinner: ${winners}",
	event_gw_entries_words: "Teilnehmer",
	event_gw_ended_word:
		"Beendet: ${ended} (${time2})\nVeranstaltet von: <@${hostedBy}>\nTeilnehmer **${entries}**\nGewinner: ${winners}",
	event_gw_break_req:
		"${emoji_No} Du erfüllst nicht die erforderlichen Bedingungen, um an diesem Gewinnspiel teilzunehmen.\nTyp: `${requirementType}`\nWert: `${requirementValue}`",

	// Ereignisprotokoll für Boosts
	event_boostlog_add:
		"<@${newMemberUserId}> **hat gerade den Server geboostet**! (**${boostCount}** insgesamt)",
	event_boostlog_sub:
		"<@${newMemberUserId}> **hat gerade seinen Boost vom Server entfernt**! (**${boostCount}** insgesamt)",

	// Wirtschaftsmodul
	economy_disable_msg:
		"<@${authorId}>, das `Wirtschaftsmodul` auf diesem Server ist **deaktiviert**. Du kannst das Wirtschaftsmodul nicht mehr verwenden!",

	// Permission Event
	event_permission_wrong:
		"${author}, Sie dürfen diesen Befehl nicht verwenden! Benötigte Berechtigung: ${neededPerm}",

	// TempVoice-Modul
	// Alle Komponenten, globalVar...

	// Globale Variable

	temporary_voice_title_embec:
		"## Änderungen an Ihrem temporären Sprachkanal",
	temporary_voice_unblocked_member: "Nicht blockierte Mitglieder",
	temporary_voice_blocked_mmeber: "Blockierte Mitglieder",
	temporary_voice_no_one: "Niemand",
	temporary_voice_new_member: "Neuer Besitzer",
	temporary_voice_old_member: "Alter Besitzer",
	temporary_voice_modal_title: "iHorizon's VoiceDashboard",
	temporary_voice_new_userlimit: "Neue Benutzerbegrenzung",
	temporary_voice_new_name: "Neuer Name",
	temporary_voice_new_region: "Neue Region",
	temporary_voice_untrusted_member: "Nicht vertrauenswürdige Mitglieder",
	temporary_voice_trusted_member: "Vertrauenswürdige Mitglieder",

	// Tasten
	temporary_voice_block_button_menu_placeholder:
		"Ausgewählte Benutzer werden als nicht vertrauenswürdig eingestuft",

	temporary_voice_delete_button_desc_embed:
		"## Kanallöschung\nDer Kanal wurde erfolgreich gelöscht!",

	temporary_voice_limit_button_menu_label:
		"Wie hoch ist die Benutzer Begrenzung?",
	temporary_voice_limit_button_not_integer:
		"${emoji_No} | Die Eingabe ist keine Zahl",

	temporary_voice_name_button_menu_label: "Wie lautet der Kanalname?",

	temporary_voice_privacy_menu_placeholder:
		"Wählen Sie eine Datenschutzoption aus",
	temporary_voice_privacy_menu_lock_label: "Kanal sperren",
	temporary_voice_privacy_menu_lock_desc:
		"Nur vertrauenswürdige Benutzer können Ihrem Sprachkanal beitreten",
	temporary_voice_privacy_menu_unlock_label: "Kanal entsperren",
	temporary_voice_privacy_menu_unlock_desc:
		"Jeder kann Ihrem Sprachkanal beitreten",
	temporary_voice_privacy_menu_invisible_label: "Unsichtbar",
	temporary_voice_privacy_menu_invisible_desc:
		"Nur vertrauenswürdige Benutzer können Ihren Sprachkanal sehen",
	temporary_voice_privacy_menu_visible_label: "Sichtbar",
	temporary_voice_privacy_menu_visible_desc:
		"Jeder kann Ihren Sprachkanal sehen",
	temporary_voice_privacy_menu_closechat_label: "Chat schließen",
	temporary_voice_privacy_menu_closechat_desc:
		"Nur vertrauenswürdige Benutzer können in Ihrem Chat schreiben",
	temporary_voice_privacy_menu_openchat_label: "Chat öffnen",
	temporary_voice_privacy_menu_openchat_desc:
		"Jeder kann in Ihrem Chat schreiben",

	temporary_voice_region_menu_placeholder: "Wählen Sie eine Region aus",

	temporary_voice_transfer_menu_placeholder:
		"Ausgewählte Benutzer zum Übertragen des Sprachkanals",

	temporary_voice_transfer_trust_placeholder:
		"Ausgewählte Benutzer werden als vertrauenswürdig eingestuft, um beizutreten",

	temporary_voice_transfer_unblocked_placeholder:
		"Ausgewählte Benutzer werden als nicht blockiert eingestuft, um beizutreten",

	temporary_voice_transfer_untrust_placeholder:
		"Ausgewählte Benutzer werden als nicht vertrauenswürdig eingestuft, um beizutreten",

	temporary_voice_channel_name: "{nickname}s Kanal",

	tempvoice_v2_embed_title: "## ${emoji_VC_Name} ${channelName}",
	tempvoice_v2_embed_desc:
		"Welcome to your temporary voice channel, ${owner}!\nManage it with the buttons below.",
	tempvoice_v2_hint: "-# Only the channel owner can use this menu.",
	tempvoice_v2_select_placeholder: "Manage your voice channel...",

	tempvoice_cfg_panel_title: "TempVoice configuration",
	tempvoice_cfg_panel_desc:
		"Configure the TempVoice module below. Every change applies immediately, and each created voice channel gets its own control panel.",
	tempvoice_cfg_hub: "Join-to-create channel",
	tempvoice_cfg_category: "Channels created in",
	tempvoice_cfg_name: "Channel name",
	tempvoice_cfg_position: "Position in category",
	tempvoice_cfg_position_top: "Top",
	tempvoice_cfg_position_bottom: "Bottom",
	tempvoice_cfg_staff: "Staff roles (bypass permissions)",
	tempvoice_cfg_select_placeholder: "More settings...",
	tempvoice_cfg_opt_name: "Change the channel name",
	tempvoice_cfg_opt_position_top: "Set position: Top",
	tempvoice_cfg_opt_position_bottom: "Set position: Bottom",
	tempvoice_cfg_done: "Done",
	tempvoice_cfg_remove_hub: "Erstellungskanal entfernen",
	tempvoice_cfg_saved: "TempVoice settings saved!",
	tempvoice_cfg_expired: "Configuration panel expired. Run /tempvoice again.",
	tempvoice_cfg_modal_title: "Set the channel name",
	tempvoice_cfg_modal_label: "Name | Variable: {Username}",
	// Schutzmodul
	// Ereignisnachricht

	protection_avoid_channel_delete:
		"**SCHUTZMODUS AKTIV**\n<@${channelGuildOwnerId}>, der Kanal wurde neu erstellt, <@${executorId}> hat versucht, den Kanal zu löschen!",
	protection_blockbot_embed_title: "⚠️ Gefahr in ${memberGuildName} ⚠️",
	protection_blockbot_embed_desc:
		"# Bot-Hinzufügung Warnung\nJemand hat versucht, einen Discord-Bot hinzuzufügen.",
	var_target_bot: "Ziel-Bot",
	var_not_detected: "Nicht erkannt",

	// AntiSpam Modul
	// Ereignismeldung

	// Basiswarnmeldung
	antispam_base_warn_message:
		"Achtung ${mentionedMembers}, du spammst und könntest bestraft werden.",

	// Zusätzliche Warnmeldungen basierend auf der Art der Bestrafung
	antispam_more_ban_msg:
		" Wenn du weitermachst, wirst du vom Server gebannt.",
	antispam_more_mute_msg: " Wenn du weitermachst, wirst du stummgeschaltet.",
	antispam_more_kick_msg:
		" Wenn du weitermachst, wirst du vom Server gekickt.",

	// Einbettungsprotokolle von AntiSpam
	antispam_log_embed_title: "[AntiSpam] Neue ${actionType}",
	antispam_log_embed_desc: "${bot} hat **${actionType}** ${user}",

	// Hybridbefehle
	// Ereignisnachricht

	hybridcommands_global_prefix_mention: "`@Ping-Mich`",
	hybridcommands_global_prefix_cleaned_mention: "@Ping-Mich ",
	hybridcommands_args_error_embed_desc:
		'```ts\nBefehlname: ${currentCommandName}\n```\n```cs\n${botPrefix}${fullNameCommand} ${argsString}\n${errorPosition}\nFehler beim Senden des Arguments "${wrongArgumentName}".\n```',
	hybridcommands_embed_help_title: "${commandName} Hilfe Einbettung",
	hybridcommands_embed_help_fields_value:
		"**Aliase:** ${aliases}\n**Verwendung:** ${use}",
	hybridcommands_embed_footer_text:
		"Optionen in [...] sind erforderlich, während diejenigen in <...> optional sind.\nVerwenden Sie den Befehl: ${botPrefix}help [command] für weitere Informationen.",

	ping_bot_show_info_msg:
		"Hey ${messageAuthor}, ich bin zu 100% in `Slash Command` (${emoji_Slash_Bot_Badge}) und zu mehr als 85% in Präfix-Befehl nutzbar. Mein Präfix auf **diesem Server** ist `${prefix}` !",
	ping_bot_show_info_msg_about_change_prefix:
		"\n-# ${emoji_VC_OpenChat} Mein Präfix stört dich? Nutze **`/guildconfig bot prefix`**, um ihn zu ändern!",

	// Mention assistant ("@iHorizon <question>", src/core/modules/mentionAssistant.ts)
	ai_intro_title: "Fragt mich alles zu iHorizon",
	ai_intro_text:
		"Ich antworte anhand der Dokumentation von iHorizon: seine Befehle, seine Module und das Dashboard. Erwähnt mich am Anfang einer Nachricht und ich antworte direkt hier, auf Englisch oder Französisch.",
	ai_intro_examples:
		"**Zum Beispiel:**\n> ${botMention} Wie erstelle ich ein Ticket-Panel?\n> ${botMention} Wie schütze ich meinen Server vor Raids?",
	ai_intro_footer:
		"Die Antworten schreibt eine KI, sie können Fehler enthalten: Im Zweifel hat die Dokumentation recht. Fragen werden 90 Tage gespeichert, um den Assistenten zu verbessern ([Datenschutz](https://bot.ihorizon.org/policy#assistant)).",
	ai_mention_disclaimer:
		"Antwort von iHorizons KI-Assistent: Sie kann Fehler enthalten. Fragen werden 90 Tage gespeichert, um ihn zu verbessern ([Datenschutz](https://bot.ihorizon.org/policy#assistant)).",
	ai_mention_sources: "Quellen: ${sources}",
	ai_mention_too_long:
		"Deine Frage ist zu lang für den Assistenten: höchstens ${maxCount} Zeichen.",
	ai_mention_invalid:
		"Der Assistent konnte diese Frage nicht lesen. Formuliere sie in ein oder zwei Sätzen um.",
	ai_mention_daily_limit:
		"Du hast dem Assistenten heute schon alle deine Fragen gestellt. Du kannst ${resetTime} wieder fragen.",
	ai_mention_slow_down:
		"Langsam: Der Assistent nimmt höchstens ${questionCount} Fragen alle ${minuteCount} Minuten an. Du kannst ${resetTime} wieder fragen.",
	ai_mention_one_at_a_time:
		"Ich beantworte noch deine vorherige Frage: Warte auf meine Antwort, bevor du eine neue stellst.",
	ai_mention_busy:
		"Der Assistent hat gerade zu viele Fragen. Versuche es in einer Minute erneut.",
	ai_mention_unavailable:
		"Der Assistent ist gerade nicht verfügbar. Versuche es später erneut.",

	// Benachrichtigungsmodul
	notifier_on_new_media_default_message:
		"@everyone **[{artistAuthor}](<{artistLink}>)** hat ein neues Video veröffentlicht [Hier klicken]({mediaURL})",
	notifier_on_new_media_default_button_label: "Ansehen!",
	notifier_generateAuthorsEmbed_embed_desc:
		"Dies ist die Liste aller Streamer/YouTuber:\n",
	notifier_generateAuthorsEmbed_embed_title:
		"Alle Streamer/YouTuber im Server",
	notifier_generateConfigurationEmbed_embed_title:
		"Konfiguration des Benachrichtigungsmoduls",
	notifier_generateConfigurationEmbed_embed_fields_1_name:
		"Benachrichtigungskanal",
	notifier_generateConfigurationEmbed_embed_fields_2_name:
		"Benachrichtigungsnachricht",

	// ButtonReaction
	buttonreaction_role_doesnt_exit:
		"Die Rolle in meiner Datenbank existiert nicht mehr im Server!",
	buttonreaction_role_too_high:
		"Die Rolle ist zu hoch, ich kann die Rolle nicht vergeben/entfernen. Ich muss meine Berechtigungen ändern!",
	buttonreaction_role_add: "Du hast jetzt die Rolle ${role} :tada:",
	buttonreaction_role_remove: "Du hast die Rolle ${role} nicht mehr ✅",
	rolepanel_setup_embed_title: "Rollenpanel einrichten",
	rolepanel_setup_embed_desc:
		"Wähle Rollen aus, um sie bei ${member} hinzuzufügen oder zu entfernen. Wenn ${member} eine ausgewählte Rolle bereits hat, wird sie entfernt. Nicht erlaubte Rollen werden ignoriert.",
	rolepanel_setup_embed_roles_field: "Erlaubte Rollen",
	rolepanel_setup_embed_refused_field: "Abgelehnte Rollen",
	rolepanel_setup_select_placeholder: "Rollen zum Anbieten auswählen",
	rolepanel_setup_apply_button: "Panel erstellen",
	rolepanel_setup_no_roles: "Es wurde keine gültige Rolle ausgewählt.",
	rolepanel_setup_saved: "Das Rollenpanel wurde gesendet.",
	rolepanel_panel_embed_title: "Rollenpanel",
	rolepanel_panel_embed_desc:
		"Wähle Rollen aus, um sie deinem Profil hinzuzufügen oder zu entfernen.",
	rolepanel_panel_select_placeholder: "Wähle deine Rollen",
	rolepanel_role_managed_or_everyone: "Systemrolle oder @everyone",
	rolepanel_role_too_high_bot: "Rolle höher als der Bot",
	rolepanel_role_too_high_user: "Rolle höher als du",
	rolepanel_role_missing_permissions:
		"Fehlende Berechtigungen: ${permissions}",
	rolepanel_logs_embed_title_create: "Rollenpanel-Logs",
	rolepanel_logs_embed_desc_create:
		"<@${authorId}> hat ein Rollenpanel (${messageId}) erstellt mit: ${roles}",
	rolepanel_logs_embed_title_apply: "Rollenpanel-Nutzungslogs",
	rolepanel_logs_embed_desc_apply:
		"<@${authorId}> hat Rollen von <@${memberId}> über ein Panel geändert. Hinzugefügt: ${addedRoles} | Entfernt: ${removedRoles}",

	// AuthRestore HTML
	rc_total_membres: "Verifizierte Mitglieder",
	rc_total_key_used_count: "Schlüsselnutzungen",
	rc_recent_locales_distribution: "Sprachen",
	rc_recent_verifications: "Letzte Verifizierungen",
	rc_registration_over_time: "Verifizierungen über 30 Tage",

	// Nur-Bilder-Modul
	piconly_module_punish_msg:
		"${messageAuthor}, Sie wurden für 10 Minuten stummgeschaltet, weil Sie zu viele Nachrichten ohne Bilder in einem bildexklusiven Kanal gesendet haben.",
	piconly_module_warn_msg:
		"${messageAuthor}, dieser Kanal akzeptiert nur Nachrichten mit Bildern (akzeptierte Formate: JPG, PNG, GIF, WEBP, BMP, TIFF). Warnung ${userWarningCount}/${threshold}",
	piconly_module_timeout_reason:
		"Spam von Nachrichten ohne Bilder in einem Nur-Bilder-Kanal",

	// Nick Kicker Event
	event_nick_kicker_kick_reason:
		"Gesperrtes Wort im Benutzernamen - Spitzname-Entferner",
	event_nick_kicker_kick_msg:
		"Im Server `${memberGuildName}` enthält dein Benutzername ein gesperrtes Wort. Du wurdest vom Server gekickt.",

	// Profilbilder-Modul
	pfps_embed_user_title: "${username}s **Benutzer**-Avatar",
	pfps_embed_guild_title: "${username}s **Server**-Avatar",
	pfps_download_user_button: "Benutzer-Avatar herunterladen",
	pfps_download_guild_button: "Server-Avatar herunterladen",
	// -----------------------------\ /-----------------------------

	// AddRoleReact Command
	addrolereact_role_not_found: "Rolle nicht gefunden.",
	addrolereact_cannot_check_permissions:
		"Kann Ihre Berechtigungen nicht überprüfen.",
	addrolereact_role_too_high:
		"Sie können keine Rolle hinzufügen, die höher oder gleich Ihrer höchsten Rolle ist.",
	addrolereact_must_be_text_channel:
		"Dieser Befehl muss in einem Textkanal ausgeführt werden.",
	addrolereact_message_not_found: "Nachricht nicht gefunden.",
	addrolereact_no_reactions: "Diese Nachricht hat keine Reaktionen.",
	addrolereact_adding_role: "Rolle {role} wird hinzugefügt...",
	addrolereact_adding_role_progress:
		"Rolle {role} wird für {count} Benutzer hinzugefügt...",
	addrolereact_role_added:
		"Rolle {role} hinzugefügt. {count} Benutzer haben die Rolle erhalten.",
	addrolereact_error: "Fehler bei der Ausführung des Befehls.",

	// Kanal ausblenden/einblenden Befehle
	channel_hide_in_progress: "Aktueller Kanal wird ausgeblendet...",
	channel_hide_success: "Kanal wurde für @everyone ausgeblendet",
	channel_hide_already_hidden:
		"Dieser Kanal ist bereits für @everyone ausgeblendet",
	channel_unhide_in_progress: "Aktueller Kanal wird eingeblendet...",
	channel_unhide_success: "Der Kanal ist jetzt für @everyone sichtbar",
	channel_unhide_already_visible:
		"Dieser Kanal ist bereits für @everyone sichtbar",
	channel_hideall_in_progress: "Alle Kanäle werden ausgeblendet...",
	channel_hideall_success:
		"**Ausblenden abgeschlossen!**\n**Statistiken:**\n• **{hiddenCount}** Kanäle ausgeblendet\n• **{errorCount}** Fehler aufgetreten",
	channel_hideall_error:
		"Ein Fehler ist beim Ausblenden der Kanäle aufgetreten.",
	channel_unhideall_in_progress: "Alle Kanäle werden eingeblendet...",
	channel_unhideall_success:
		"**Einblenden abgeschlossen!**\n**Statistiken:**\n• **{unhiddenCount}** Kanäle eingeblendet\n• **{errorCount}** Fehler aufgetreten",
	channel_unhideall_error:
		"Ein Fehler ist beim Einblenden der Kanäle aufgetreten.",

	// de-DE.yml (German - Germany)
	new_guild_embed_title: [
		"Willkommen auf eurem Server! 🎉",
		"Grüße, liebe Discord-Community! 👋",
		"iHorizon ist dem Chat beigetreten! 💬",
		"Es ist ein Vogel, es ist ein Flugzeug, nein, es ist iHorizon! 🦸‍♂",
		"Lasst uns iHorizon herzlich willkommen heißen! 🔥",
		"Ein neues Abenteuer beginnt! 🚀",
		"Ein fantastisches neues Mitglied ist da! ✨"
	],
	guild_create_btn_website: "iHorizon Webseite",
	guild_create_btn_repos: "iHorizon Repositories",
	guild_create_btn_support: "Support-Server",
	guild_create_btn_docs: "iHorizon Dokumentation",
	welcome_server_intro:
		"Danke, dass ich hier sein darf! Ich bin **iHorizon**: Moderation, Tickets, Musik, Schutz, Logs und vieles mehr in einem Bot, **kostenlos** und **Open Source**.",
	welcome_lang_title: "Sprache",
	welcome_lang_text:
		"Hier spreche ich {language}, gewählt nach der Region deines Servers.\nZum Ändern kann ein Administrator {command} nutzen: Ein Menü bietet {count} Sprachen zur Auswahl.",
	welcome_start_title: "Erste Schritte",
	welcome_start_help: "{command} listet alle Befehle nach Kategorien auf",
	welcome_start_dashboard:
		"Im [Dashboard]({url}) richtest du alles im Browser ein",
	welcome_start_support:
		"Eine Frage oder ein Fehler? Unser [Support-Server]({url}) hilft dir",
	welcome_footer: "Kostenlos und Open Source seit 2020 · bot.ihorizon.org",
	welcome_dm_title: "Danke, dass du iHorizon hinzugefügt hast!",
	welcome_dm_intro:
		"iHorizon ist gerade {guild} beigetreten. Hier ist alles, was du für den Start brauchst.",
	welcome_dm_outro:
		"> *Ein kostenloser Bot kann es besser als bezahlte Bots.*\nDas ist iHorizon: eine Community und ein Projekt, seit 2020 von Leidenschaft getragen. Willkommen an Bord!",
	welcome_btn_dashboard: "Dashboard",
	bot_server_bio:
		"{wink_emoji} **iHorizon Discord Bot** **`+{count} Befehle`**\n> *« Von Menschen seit 2022 gemacht, für deine Community. »*\n**https://bot.ihorizon.org**",
	guild_leave_data_clear_notice_title: "iHorizon hat ${guildName} verlassen",
	guild_leave_data_clear_notice_description:
		"Buhu, das ist traurig. Du hast den Bot von `${guildName}` gekickt. Die Serverdaten werden ${deleteAt} gelöscht, wenn iHorizon bis dahin nicht zurück ist.",
	guild_leave_data_clear_notice_message:
		"Buhu, das ist traurig. Du hast iHorizon von `${guildName}` gekickt. Die Daten werden ${deleteAt} gelöscht.",
	guild_leave_data_clear_cancelled_title:
		"iHorizon ist zurück auf ${guildName}",
	guild_leave_data_clear_cancelled_description:
		"Juhuuu, danke, dass du iHorizon wieder zu `${guildName}` hinzugefügt hast. Die geplante Datenlöschung wurde abgebrochen.",
	guild_leave_data_clear_cancelled_message:
		"Juhuuu, danke, dass du iHorizon wieder zu `${guildName}` hinzugefügt hast. Deine Serverdaten sind sicher.",

	// Confession Event
	confession_embed_logs_title: "Neues Geständnis",
	confession_channel_button_name: "Anonym antworten",
	confession_1_embed_log_title: "Neue Antwort auf Geständnis",

	// Context Menu Interaction
	global_unknown_message: "Nachricht nicht gefunden.",
	global_error: "❌ Fehler",
	global_not_atc: "Die ausgewählte Nachricht enthält keinen Anhang.",
	global_not_valid_atc:
		"Der ausgewählte Anhang ist keine gültige Audiodatei.",
	global_too_heavy_file:
		"Die generierte MP4-Datei ist zu groß (${fileSize} MB). Das Discord-Limit beträgt 25 MB.",
	global_convert_ok: "✅ Erfolgreich konvertiert",
	global_convert_ok_desc:
		"Ihre Audiodatei wurde in MP4 konvertiert (${fileSize} MB).",

	// Economy logs titles
	economy_logs_add_money_title: "Wirtschaftslogs – Geld hinzugefügt",
	economy_logs_remove_money_title: "Wirtschaftslogs – Geld entfernt",
	economy_logs_boost_role_title: "Wirtschaftslogs – Rollen-Boost",
	economy_logs_config_title: "Wirtschaftslogs – Modulkonfiguration",
	economy_logs_role_add_title:
		"Wirtschaftslogs – Neue Rolle im Shop hinzugefügt",
	economy_logs_role_remove_title:
		"Wirtschaftslogs – Rolle aus dem Shop entfernt",
	economy_logs_pay_title: "Wirtschaftslogs – Zahlung",
	economy_logs_rob_title: "Wirtschaftslogs – Raub",
	economy_logs_set_cooldown_title: "Wirtschaftslogs – Cooldown festgelegt",
	economy_logs_set_money_title: "Wirtschaftslogs – Geld festgelegt",
	economy_logs_withdraw_title: "Wirtschaftslogs – Abhebung",
	economy_logs_deposit_title: "Wirtschaftslogs – Einzahlung",

	// Economy logs descriptions
	economy_logs_add_money_desc:
		"{author} hat {target} `{amount}$` {coin} hinzugefügt",
	economy_logs_remove_money_desc:
		"{author} hat von {target} `{amount}$` {coin} entfernt",
	economy_logs_boost_role_desc:
		"{author} hat den Boost für die Rolle {role} gesetzt. Boost ist jetzt: `x{amount}`",
	economy_logs_config_desc: "{author} hat das Wirtschaftsmodul {state}",
	economy_logs_role_add_desc:
		"{author} hat die Rolle {role} zum Shop hinzugefügt. Preis: `{amount}$`",
	economy_logs_role_remove_desc:
		"{author} hat die Rolle {role} aus dem Shop entfernt.",
	economy_logs_pay_desc: "{author} hat `{amount}$` an {target} gesendet",
	economy_logs_rob_desc: "{author} hat `{amount}$` von {target} geraubt",
	economy_logs_set_cooldown_desc:
		"{author} hat den Cooldown von `{type}` auf **{time}** gesetzt",
	economy_logs_set_money_desc:
		"{author} hat das Geld von `{type}` auf **{money}** gesetzt",
	economy_logs_withdraw_desc:
		"{author} hat **${money}** von der Bank abgehoben",
	economy_logs_deposit_desc:
		"{author} hat **${money}** auf die Bank eingezahlt",

	// Generic vars
	var_on: "aktiviert",
	var_off: "deaktiviert",
	global_command_cooldown_msg:
		"${emoji} Du musst **${time}** zwischen jeder Verwendung von **`${ctxCommandPath}`** warten",

	counter_error_too_much_u:
		"<@${messageAuthorId}> HAT SICH BEI **${number}** VERZÄHLT!! Die nächste Zahl ist **1**. **Du kannst nicht zweimal hintereinander zählen.**",
	counter_error_syntaxic:
		"<@${messageAuthorId}> HAT EINEN FEHLER GEMACHT!! Die nächste Zahl ist **1**.",

	global_blacklist_msg_to_send:
		"Du wurdest automatisch von diesem Server gebannt, da dein Konto auf der iHorizon Global Blacklist steht.\n\nGrund: `${reason}`\n\nGemäß Abschnitt 3 unserer Nutzungsbedingungen stimmen Server, die iHorizon verwenden, zu, dass der Bot automatisch Sanktionen im Zusammenhang mit dieser globalen Blacklist durchsetzen darf.\n\nWenn du glaubst, dass dies ein Fehler ist oder du diese Entscheidung anfechten möchtest, kannst du hier Einspruch einlegen:\nAppeal: <https://bot.ihorizon.org/appeal>\n\nNutzungsbedingungen: <https://bot.ihorizon.org/tos>",
	global_blacklist_reason:
		"iHorizon-Projekt Bestrafung - Blacklist | Grund: ${reason}",
	server_blacklist_msg_to_send:
		"Du wurdest gebannt, da du auf der Blacklist dieses Servers stehst.\nGrund: `${data2Reason}`",
	server_blacklist_reason: "Blacklist | Grund: ${data2Reason}",
	help_sticky_fields: "Sticky",
	help_sticky_dsc:
		"> *Halte eine wichtige Nachricht in deinen Kanälen mit automatischem Reposting immer sichtbar.*",
	sticky_channel_command_error:
		"${emoji_No} | ${author}, ich konnte keinen gültigen Textkanal finden.",
	sticky_text_command_missing_message:
		"${emoji_No} | ${author}, du musst eine Sticky-Nachricht angeben.",
	sticky_text_command_work:
		"${emoji_Yes} | ${author}, die Sticky-Textnachricht ist jetzt in ${channel} aktiv.",
	sticky_embed_command_embed_not_found:
		"${emoji_No} | ${author}, ich konnte das Embed `${embed_id}` nicht finden.",
	sticky_embed_command_work:
		"${emoji_Yes} | ${author}, das Sticky-Embed `${embed_id}` ist jetzt in ${channel} aktiv.",
	sticky_disable_command_not_found:
		"${emoji_No} | ${author}, in ${channel} ist keine Sticky-Nachricht konfiguriert.",
	sticky_disable_command_work:
		"${emoji_Yes} | ${author}, die Sticky-Nachricht wurde in ${channel} deaktiviert.",
	sticky_refresh_command_not_found:
		"${emoji_No} | ${author}, in ${channel} ist keine Sticky-Nachricht konfiguriert.",
	sticky_refresh_command_missing_embed:
		"${emoji_No} | ${author}, die Sticky-Nachricht in ${channel} verweist auf ein Embed, das nicht mehr existiert.",
	sticky_refresh_command_missing_permissions:
		"${emoji_No} | ${author}, ich kann die Sticky-Nachricht in ${channel} nicht erneut senden. Prüfe meine Berechtigungen.",
	sticky_refresh_command_work:
		"${emoji_Yes} | ${author}, die Sticky-Nachricht wurde in ${channel} erneut gesendet.",
	sticky_show_command_not_found:
		"${emoji_No} | ${author}, in ${channel} ist keine Sticky-Nachricht konfiguriert.",
	sticky_show_embed_title: "Sticky-Nachrichtenkonfiguration",
	sticky_show_embed_fields_channel: "Kanal",
	sticky_show_embed_fields_type: "Typ",
	sticky_show_embed_fields_status: "Status",
	sticky_show_embed_fields_message: "Nachricht",
	sticky_show_embed_fields_embed: "Embed-ID",
	sticky_show_embed_fields_last_message: "Letzte Sticky-Nachrichten-ID",
	sticky_list_embed_title: "Sticky-Kanäle",
	sticky_list_embed_desc_empty:
		"Auf diesem Server ist kein Sticky-Kanal konfiguriert.",
	sticky_list_embed_desc_line_text: "${channel} - Text-Sticky",
	sticky_list_embed_desc_line_embed:
		"${channel} - Embed-Sticky (`${embed_id}`)",
	sticky_list_embed_desc_line_text_embed:
		"${channel} - Text + Embed-Sticky (`${embed_id}`)",
	sticky_var_text: "Text",
	sticky_var_embed: "Embed",
	sticky_var_text_embed: "Text + Embed",
	sticky_var_enabled: "Aktiviert",
	sticky_var_disabled: "Deaktiviert",
	sticky_var_none: "Keine",

	// /honeypot config
	honeypot_config_not_allowed:
		"Sie müssen Administrator sein oder auf der Allowlist stehen, um Honeypot zu konfigurieren.",
	honeypot_config_embed_title: "Honeypot-Konfiguration",
	honeypot_config_embed_desc:
		"Konfigurieren Sie den Fallenkanal, den Log-Kanal und die automatische Aktion, die verwendet wird, wenn jemand anfängt, Nachrichten im *Honeypot*-Kanal zu senden.",
	honeypot_config_embed_field_status: "Status",
	honeypot_config_embed_field_trap_channel: "Fallenkanal",
	honeypot_config_embed_field_logs_channel: "Log-Kanal",
	honeypot_config_embed_field_action: "Aktion",
	honeypot_config_embed_field_message: "Gesendete Nachricht",
	honeypot_config_embed_field_notes: "Hinweise",
	honeypot_config_embed_field_credit: "Credits",
	honeypot_config_notes_value:
		"- **Platzieren Sie die iHorizon-Rolle über allen Mitgliederrollen.**\n- **Automatisch erstellte Honeypot-Kanäle werden an die Spitze des Servers verschoben.**\n- **Sie können den Honeypot-Kanal umbenennen, ohne das System zu beeinträchtigen.**",
	honeypot_config_credit_value:
		"*Inspiriert von Honeypot von RiskyMH*\n${url}",
	honeypot_config_select_trap_placeholder: "Fallenkanal auswählen",
	honeypot_config_select_logs_placeholder: "Log-Kanal auswählen",
	honeypot_config_select_action_placeholder: "Aktion auswählen",
	honeypot_config_button_send: "Embed senden",
	honeypot_config_button_preview: "Vorschau",
	honeypot_config_button_enable: "Honeypot aktivieren",
	honeypot_config_button_disable: "Honeypot deaktivieren",
	honeypot_config_send_success:
		"Das Honeypot-Embed wurde in ${channel} gesendet.",
	honeypot_config_enable_success:
		"Honeypot ist jetzt in ${channel} aktiviert.",
	honeypot_config_disable_success: "Honeypot ist jetzt deaktiviert.",
	honeypot_config_missing_logs_channel:
		"Sie müssen vor der Aktivierung von Honeypot einen Log-Kanal konfigurieren.",
	honeypot_config_generic_error:
		"Beim Aktualisieren von Honeypot ist ein Fehler aufgetreten.",
	honeypot_config_select_action_kick: "Benutzer kicken",
	honeypot_config_select_action_ban: "Benutzer sperren",
	honeypot_config_select_action_none: "Nur Nachrichten löschen",
	honeypot_config_select_action_del_messages: "Nachrichten löschen",
	honeypot_default_channel_name: "🍯・allgemeiner-chat",
	honeypot_action_none: "Nur Nachrichten löschen",
	honeypot_action_failed: "Aktion fehlgeschlagen",
	honeypot_dm_action_kicked: "du wurdest rausgekickt!",
	honeypot_dm_action_banned: "du wurdest gebannt!",
	honeypot_dm_action_none: "deine Nachrichten wurden gelöscht",
	honeypot_trap_embed_title: "SENDEN SIE KEINE NACHRICHTEN IN DIESEM KANAL",
	honeypot_trap_embed_desc:
		"*Dieser Kanal wird verwendet, um Spam-Bots zu fangen.*\n*Jede hier gesendete Nachricht **WIRD** den automatischen Schutz des Servers auslösen.*",
	honeypot_trap_embed_footer:
		"Inspiriert vom Honeypot von RiskyMH, schau es dir an!\n${url}",
	honeypot_trap_count_none: "Noch niemand bestraft",
	honeypot_trap_count_one: "1 Person bestraft",
	honeypot_trap_count_other: "${caughtCount} Personen bestraft",
	honeypot_trap_count_never: "nie",
	honeypot_trap_count_reply:
		"🍯 Strafen durch diese Falle: **${caughtCount}**\nLetzte Strafe: ${last}",
	honeypot_dm_title: "Honeypot ausgelöst!",
	honeypot_dm_desc:
		"Eine Nachricht, die du im *Honeypot*-Kanal auf dem folgenden Server gesendet hast: **`${guild}`** **ausgelöst** den konfigurierten Schutz.\n\n__Gegen dich ergriffene Maßnahme:__ **`${action}`**\n\n*Nachrichten, die du in den letzten 2 Stunden gesendet hast, werden vom Server entfernt. Wenn du glaubst, dass dein Konto gehackt wurde, ändere dein Passwort und aktiviere 2FA auf deinem Discord-Konto. Wenn es nur ein Fehler deinerseits war, kontaktiere bitte das Server-Team, um das Problem zu lösen.*",
	honeypot_log_title: "Honeypot ausgelöst - ${action}",
	honeypot_log_field_author: "Autor",
	honeypot_log_field_channel: "Kanal",
	honeypot_log_field_message: "Gelöschte Nachricht",
	honeypot_log_field_attachments: "Anhänge",
	honeypot_log_field_stickers: "Sticker",
	honeypot_log_field_embeds: "Embeds",
	honeypot_log_field_deleted_messages: "Gelöschte Nachrichten",
	honeypot_log_field_triggered_messages: "Auslösende Nachrichten",
	honeypot_log_field_dm_status: "DM-Status",
	honeypot_log_field_result: "Ergebnis",
	honeypot_log_dm_open: "Zugestellt",
	honeypot_log_dm_closed: "Geschlossen oder nicht erreichbar",
	honeypot_log_no_content: "Kein Textinhalt",
	honeypot_log_action_ban: "Benutzer verboten",
	honeypot_log_action_kick: "Benutzer rausgeworfen",
	honeypot_log_action_none: "Keine Aktion ergriffen",

	// TTS Modul
	// /tts join, /tts leave, /tts info, /tts lang

	help_tts_fields: "TTS",
	help_tts_dsc:
		"> *Verwandle Text in Sprache in Sprachkanalen mit iHorizon!*",

	// /tts join
	tts_join_not_in_voice:
		"${emoji_No} Du musst mit einem Sprachkanal verbunden sein, um diesen Befehl zu verwenden!",
	tts_join_already_enabled:
		"${emoji_No} Das TTS-Modul ist auf diesem Server bereits aktiviert!",
	tts_join_music_playing:
		"${emoji_No} Auf diesem Server wird gerade Musik abgespielt. Bitte stoppe die Musik, bevor du TTS aktivierst.",
	tts_join_enabled:
		"${emoji_Yes} Der TTS-Modus wurde in ${voiceChannel} aktiviert!",
	tts_join_error:
		"${emoji_No} Beim Aktivieren des TTS-Modus ist ein Fehler aufgetreten.",
	tts_join_lang_fallback: "de-DE",

	// /tts leave
	tts_leave_not_active:
		"${emoji_No} Das TTS-Modul ist auf diesem Server derzeit nicht aktiv!",
	tts_leave_not_in_voice:
		"${emoji_No} Du musst im TTS-Sprachkanal sein, um es zu deaktivieren!",
	tts_leave_disabled:
		"${emoji_Yes} Der TTS-Modus wurde auf diesem Server deaktiviert!",

	// /tts info
	tts_info_embed_title: "TTS Modul Information",
	tts_info_embed_description:
		"Das TTS (Text-to-Speech) Modul ermoglicht es iHorizon, Nachrichten in einem Sprachkanal vorzulesen. Wenn aktiviert, wird jede Nachricht, die im konfigurierten Textkanal von Mitgliedern im Sprachkanal gesendet wird, von iHorizon vorgelesen.",
	tts_info_field_status: "Status",
	tts_info_field_lang: "TTS Sprache",
	tts_info_field_howto: "Verwendung",
	tts_info_howto_value:
		"Verwende `/tts join` um TTS in deinem Sprachkanal zu starten.\nVerwende `/tts leave` um TTS zu beenden.\nVerwende `/tts lang` um die Sprachstimme zu andern.",

	// /tts lang
	tts_lang_not_active:
		"${emoji_No} Das TTS-Modul ist auf diesem Server derzeit nicht aktiv!",
	tts_lang_set:
		"${emoji_Yes} Die TTS-Sprache wurde auf `${language}` gesetzt.",

	// TTS Embed
	tts_embed_title: "TTS-Modus Aktiviert",
	tts_embed_description:
		"Das TTS-Modul ist jetzt in ${voiceChannel} aktiv.\nAlle Nachrichten, die hier von Mitgliedern im Sprachkanal gesendet werden, werden vorgelesen.\n\n**Mitglieder im Sprachkanal:** ${members}",
	tts_embed_footer: "Verwende /tts leave um TTS zu beenden",
	tts_join_not_text_based:
		"${emoji_No} Dieser Sprachkanal unterstutzt keine Textnachrichten. Bitte aktiviere Text-im-Sprachkanal oder verwende einen anderen Sprachkanal.",
	tts_music_blocked:
		"${emoji_No} Das TTS-Modul ist derzeit aktiv. Bitte deaktiviere TTS, bevor du Musik abspielst.",
	tts_voice_status: "TTS-Modus - Sprachsynthese",

	// H24/7 module
	// /h247 join, /h247 leave

	help_h247_fields: "H24/7",
	help_h247_dsc:
		"> *Halte iHorizon rund um die Uhr mit einem Sprachkanal verbunden!*",

	// /h247 join
	h247_join_invalid_channel:
		"${emoji_No} Bitte gib einen gültigen Sprachkanal an!",
	h247_join_already_active:
		"${emoji_No} Das H24/7-Modul ist in ${voiceChannel} bereits aktiv!",
	h247_join_music_playing:
		"${emoji_No} Auf diesem Server wird gerade Musik abgespielt. Bitte stoppe die Musik, bevor du das H24/7-Modul aktivierst.",
	h247_join_tts_active:
		"${emoji_No} Das TTS-Modul ist derzeit in einem anderen Sprachkanal aktiv. Bitte deaktiviere TTS, bevor du das H24/7-Modul aktivierst.",
	h247_joined:
		"${emoji_Yes} iHorizon bleibt ab jetzt rund um die Uhr in ${voiceChannel} verbunden!",
	h247_join_error:
		"${emoji_No} Beim Aktivieren des H24/7-Moduls ist ein Fehler aufgetreten.",

	// /h247 leave
	h247_leave_not_active:
		"${emoji_No} Das H24/7-Modul ist auf diesem Server derzeit nicht aktiv!",
	h247_left:
		"${emoji_Yes} Das H24/7-Modul wurde auf diesem Server deaktiviert!",
	h247_leave_error:
		"${emoji_No} Beim Deaktivieren des H24/7-Moduls ist ein Fehler aufgetreten.",

	// /h247 info
	h247_info_embed_title: "H24/7-Modul Informationen",
	h247_info_embed_description:
		"Das H24/7-Modul hält iHorizon rund um die Uhr mit einem Sprachkanal verbunden, auch ohne laufende Musik. So bleibst du die Sprach-Aktivität deines Servers erhalten.\nSolange dieses Modul aktiv ist, können Musik und TTS nur im H24/7-Sprachkanal verwendet werden.\nDie Verbindung wird nach Neustarts oder Player-Herunterfahrten automatisch wiederhergestellt.",
	h247_info_field_status: "Status",
	h247_info_field_howto: "So wird es verwendet",
	h247_info_howto_value:
		"Verwende `/h247 join`, um iHorizon in einem Sprachkanal zu parken.\nVerwende `/h247 leave`, um das Modul zu deaktivieren.\nVerwende `/h247 info`, um dieses Panel anzuzeigen.",

	// /music play
	h247_play_refused:
		"${emoji_No} Das H24/7-Modul ist auf diesem Server aktiv. Verbinde dich mit dem H24/7-Sprachkanal, um Musik abzuspielen!",

	// /tts join
	h247_tts_refused:
		"${emoji_No} Das H24/7-Modul ist auf diesem Server aktiv. Verbinde dich mit dem H24/7-Sprachkanal, um TTS zu aktivieren!",
	gw_go_duration_too_low: "${emoji_No} | Die Mindestdauer beträgt 3 Minuten!",

	// Components V2 cards: /avatar, /serverinfo, /allbots
	avatar_card_title: "Avatar von ${user}",
	card_download: "Herunterladen",
	serverinfo_label_owner: "Besitzer",
	serverinfo_label_members: "Mitglieder",
	serverinfo_label_created: "Erstellt",
	serverinfo_label_joined: "Du bist beigetreten",
	serverinfo_label_roles: "Rollen",
	serverinfo_label_channels: "Kanäle",
	serverinfo_label_boosts: "Boosts",
	serverinfo_boost_value: "${count} (Stufe ${tier})",
	serverinfo_label_verification: "Verifizierung",
	serverinfo_label_language: "Sprache",
	serverinfo_label_id: "ID",
	serverinfo_verif_none: "Keine",
	serverinfo_verif_low: "Niedrig",
	serverinfo_verif_medium: "Mittel",
	serverinfo_verif_high: "Hoch",
	serverinfo_verif_highest: "Höchste",
	all_bots_card_title: "Bots auf ${guild}",
	all_bots_card_count: "${count} Bots",
	all_bots_none: "Auf diesem Server gibt es keinen Bot.",

	// Components V2 cards: /unbanall, /media-only, /nick-kicker, /sync, /wlroles
	unbanall_card_progress: "`${count}` Mitglieder werden entbannt…",
	unbanall_card_undo_progress: "`${count}` Mitglieder werden erneut gebannt…",
	unbanall_card_title: "Alle entbannen",
	unbanall_card_undo_title: "Entbannung rückgängig gemacht",
	unbanall_label_unbanned: "Entbannt",
	unbanall_label_banned: "Erneut gebannt",
	unbanall_label_failed: "Fehlgeschlagen",
	sync_card_title: "Berechtigungen synchronisiert",
	sync_card_desc:
		"Diese Kanäle übernehmen jetzt die Berechtigungen von ${category}:",
	media_only_card_title: "Nur-Medien-Kanäle",
	// /utils autopublish
	autopublish_card_title: "Automatisches Veröffentlichen",
	autopublish_card_desc:
		"Neue Nachrichten in den ausgewählten Ankündigungskanälen werden automatisch an die folgenden Server veröffentlicht.",
	autopublish_field_status: "Status",
	autopublish_field_channels: "Ankündigungskanäle",
	autopublish_toggle_enable: "Aktivieren",
	autopublish_toggle_disable: "Deaktivieren",
	autopublish_var_perm_issue:
		"Ich habe keine Berechtigung, Nachrichten zu verwalten.",
	utils_label_save: "Speichern",
	nick_kicker_card_title: "Spitznamen-Kicker",
	nick_kicker_label_status: "Status",
	nick_kicker_label_words: "Wörter",
	wlroles_card_title: "Freigegebene Rollen",
	wlroles_card_warn_title: "Gefährliche Berechtigungen",
	wlroles_card_high_title: "Rollen über meiner",

	// Components V2 cards: /userinfo, /banner, /inviteinfo, /serverpic, /where, /vc, /snipe
	userinfo_label_badges: "Abzeichen",
	userinfo_label_username: "Benutzername",
	userinfo_label_created: "Konto erstellt",
	userinfo_label_joined: "Server beigetreten",
	userinfo_label_nitro: "Nitro",
	userinfo_label_roles: "Rollen",
	userinfo_label_id: "ID",
	userinfo_card_loading: "Profil wird geladen…",
	banner_card_guild_title: "Banner von ${guild}",
	banner_card_user_title: "Banner von ${user}",
	inviteinfo_label_channel: "Kanal",
	inviteinfo_label_inviter: "Eingeladen von",
	inviteinfo_label_created: "Server erstellt",
	inviteinfo_label_expires: "Läuft ab",
	inviteinfo_label_members: "Mitglieder",
	inviteinfo_label_online: "Online",
	inviteinfo_label_boosts: "Boosts",
	inviteinfo_label_features: "Funktionen",
	serverpic_card_title: "Symbol von ${guild}",
	serverpic_card_no_icon: "Dieser Server hat kein Symbol.",
	where_card_title: "Wo ist ${member}",
	where_label_member: "Mitglied",
	where_label_channel: "Sprachkanal",
	where_label_stream: "Streamt",
	where_label_video: "Kamera",
	where_label_mute: "Selbst stummgeschaltet",
	where_label_deaf: "Selbst taub",
	vc_card_title: "Sprachaktivität",
	vc_label_members: "Mitglieder",
	vc_label_online: "Online",
	vc_label_in_voice: "Im Sprachkanal",
	vc_label_streaming: "Streamen",
	vc_label_boosts: "Boosts",
	vc_label_camera: "Kamera an",
	vc_label_muted: "Stummgeschaltet",
	snipe_card_title: "Zuletzt gelöschte Nachricht",
	snipe_label_author: "Autor",
	snipe_label_sent: "Gesendet",

	// Components V2 cards: /delrole, /derank, /massiverole, /massmove, /nickrole, /setmentionrole, /util bringall, /util move
	utils_label_member: "Mitglied",
	utils_label_role: "Rolle",
	utils_label_by: "Von",
	utils_label_failed: "Fehlgeschlagen",
	utils_label_from: "Von",
	utils_label_to: "Nach",
	utils_label_moved: "Verschoben",
	utils_label_name_filter: "Name enthält",
	derank_card_progress: "Entferne ${count} Rollen von ${member}…",
	derank_card_title: "Mitglied herabgestuft",
	derank_label_removed: "Entfernte Rollen",
	massiverole_card_progress_add: "Füge die Rolle ${count} Mitgliedern hinzu…",
	massiverole_card_progress_sub:
		"Entferne die Rolle von ${count} Mitgliedern…",
	massiverole_card_title_add: "Rolle an Mitglieder vergeben",
	massiverole_card_title_sub: "Rolle von Mitgliedern entfernt",
	massiverole_label_added: "Erhalten",
	massiverole_label_already: "Hatten sie schon",
	massiverole_label_removed: "Verloren",
	massiverole_label_without: "Hatten sie nicht",
	nickrole_label_skipped: "Übersprungen",
	massmove_card_title: "Mitglieder verschoben",
	bringall_card_title: "Mitglieder verteilt",
	bringall_label_category: "Kategorie",
	bringall_label_channels: "Sprachkanäle",
	setmentionrole_card_title: "Erwähnungsrolle aktiviert",
	setmentionrole_card_desc:
		"Wenn mich ein Mitglied erwähnt, gebe ich ihm diese Rolle.",
	setmentionrole_card_note:
		"Nur Mitglieder, deren Benutzer- oder Anzeigename diesen Text enthält, erhalten die Rolle. Entfernen sie ihn, wird die Rolle entfernt und zurückgegeben, sobald sie ihn wieder hinzufügen.",

	// Components V2 cards: /admin-users, /admin-roles, /allwebhooks, /role-members, /prevnames, /emojis, /leashlist, /locknamelist
	card_bot: "Bot",
	card_working: "Wird ausgeführt…",
	card_label_requested_by: "Angefordert von",
	card_label_failed: "Fehlgeschlagen",
	admin_users_card_title: "Administratoren",
	admin_users_card_count:
		"${count} Mitglieder mit der Administrator-Berechtigung",
	admin_users_card_only_bots: "Nur Bots haben diese Berechtigung.",
	admin_users_button_hide_bots: "Bots ausblenden",
	admin_users_button_show_bots: "Bots anzeigen",
	admin_users_card_done_title: "Administratoren herabgestuft",
	admin_users_label_unranked: "Herabgestufte Mitglieder",
	admin_roles_card_title: "Administrator-Rollen",
	admin_roles_card_count:
		"${count} Rollen mit der Administrator-Berechtigung",
	admin_roles_card_managed: "Von einer Integration verwaltet",
	admin_roles_card_done_title: "Administrator-Berechtigung entfernt",
	admin_roles_label_modified: "Geänderte Rollen",
	allwebhooks_card_count: "${count} Webhooks",
	allwebhooks_button_delete: "Alle löschen",
	role_members_card_title: "Mitglieder von ${role}",
	role_members_card_count: "${count} Mitglieder",
	prevnames_card_title: "Frühere Namen von ${user}",
	prevnames_card_count: "${count} gespeicherte Namen",
	prevnames_button_erase: "Meinen Verlauf löschen",
	prevnames_label_username: "Benutzername",
	prevnames_label_display_name: "Anzeigename",
	prevnames_label_nickname: "Spitzname in ${guild}",
	emoji_card_title: "Emojis hinzugefügt",
	emoji_card_count: "${count} Emojis in ${guild} erstellt",
	util_leashlist_card_count: "${count} aktive Leinen",
	util_leashlist_card_expires: "Läuft ab",
	util_locknamelist_card_count: "${count} gesperrte Spitznamen",
	util_locknamelist_card_by: "Gesperrt von ${user}",

	// Components V2 cards: /invites, /leaderboard, /addinvites, /removeinvites
	invites_card_title: "Einladungsstatistik",
	invites_label_total: "Gesamt",
	invites_label_regular: "Regulär",
	invites_label_left: "Verlassen",
	invites_label_bonus: "Bonus",
	invites_label_invited_by: "Eingeladen von",
	leaderboard_card_title: "Einladungs-Rangliste",
	leaderboard_card_count: "${count} Mitglieder in der Rangliste von ${guild}",
	leaderboard_card_your_rank:
		"Dein Rang: ${rank}/${count} mit ${invites} Einladungen",
	leaderboard_card_not_ranked: "Du bist noch nicht in der Rangliste.",
	leaderboard_card_empty: "Auf diesem Server hat noch niemand Einladungen.",
	leaderboard_card_generated: "Erstellt in ${elapsed} ms",

	// /invites inviter
	invites_inviter_card_title: "Einladungsverbindungen",
	invites_inviter_invited_by_unknown:
		"Unbekannt — beigetreten vor der Erfassung oder über den Vanity-Link.",
	invites_inviter_invited_title: "Eingeladen (${count})",
	invites_inviter_none: "${target} hat noch niemanden eingeladen.",
	invites_inviter_more: "und ${count} weitere",

	// Components V2 cards: /fun caracteres, catsay, hack, hug, kiss, slap, love, poll, question, tweet, youtube
	caracteres_card_title: "Wähle einen Textstil",
	caracteres_card_result_title: "Dein Text in ${style}",
	caracteres_label_original: "Original",
	caracteres_label_converted: "Umgewandelt",
	catsay_card_title: "Die Katze hat gesprochen",
	hack_card_title: "Hack abgeschlossen",
	hack_label_ip: "IP-Adresse",
	hack_label_email: "E-Mail",
	hack_label_password: "Passwort",
	hug_card_title: "Zeit für eine Umarmung",
	hug_card_desc: "${author} umarmt ${target} ganz fest.",
	kiss_card_title: "Ein Küsschen",
	kiss_card_desc: "${author} gibt ${target} einen Kuss.",
	slap_card_title: "Eine Ohrfeige",
	slap_card_desc: "${author} gibt ${target} eine Ohrfeige.",
	love_card_title: "Liebesrechner",
	love_card_desc: "**${user1}** + **${user2}** = `${percent}%` Liebe",
	poll_card_title: "Umfrage von ${author}",
	poll_card_vote: "Reagiere mit ${yes} für Ja oder ${no} für Nein.",
	question_card_title: "${author} fragt",
	question_label_question: "Frage",
	question_label_answer: "Antwort",
	tweet_card_title: "Neuer Post von ${user}",
	youtube_card_title: "Neuer Kommentar von ${user}",

	// Components V2 cards: fun animal pictures (/cat /dog /dolphin /duck /fox /frog /panda /squirrel) and random results (/dice /heads-tails /number /rate /gay /trans /stench /transgender)
	fun_card_cat_title: "Miau",
	fun_card_dog_title: "Wuff wuff",
	fun_card_dolphin_title: "Iii-iii, klick klick",
	fun_card_duck_title: "Quak quak",
	fun_card_fox_title: "Wa-pa-pa-pa-pa",
	fun_card_frog_title: "Quak quak",
	fun_card_panda_title: "Mwaa",
	fun_card_squirrel_title: "Tschik-tschik",
	fun_card_animal_hint: "Ein zufälliges Bild, nur für dich.",
	fun_card_dice_title: "Würfelwurf",
	fun_card_coinflip_title: "Kopf oder Zahl",
	fun_card_number_title: "Zufallszahl",
	fun_card_gay_title: "Gay-Meter",
	fun_card_trans_title: "Trans-Meter",
	fun_card_stench_title: "Stinke-Meter",
	fun_card_rate_title: "Meine Bewertung",
	fun_card_transgender_title: "Trans-Pride-Avatar",
	fun_label_dice: "Würfel",
	fun_label_rolls: "Würfe",
	fun_label_total: "Summe",
	fun_label_result: "Ergebnis",
	fun_label_range: "Bereich",
	fun_label_score: "Wert",
	fun_label_rated: "Bewertet",

	// Components V2 cards: /ban, /kick, /baninfo, /banlist, /mutelist, /warnlist, /unwarn, /rolepanel
	mod_label_moderator: "Moderator",
	mod_label_warn_id: "Verwarnungs-ID",
	ban_card_title: "Mitglied gebannt",
	kick_card_title: "Mitglied gekickt",
	baninfo_card_title: "Bann von ${user}",
	banlist_card_title: "Gebannte Mitglieder",
	banlist_card_count: "${count} gebannte Mitglieder",
	mutelist_card_title: "Mitglieder im Timeout",
	mutelist_card_count: "${count} Mitglieder im Timeout",
	mutelist_card_ends: "Endet ${time}",
	mutelist_button_unmute_all: "Alle Timeouts aufheben",
	mutelist_card_cleared_title: "Timeouts aufgehoben",
	mutelist_card_cleared_desc: "${count} Mitglieder können wieder schreiben.",
	warnlist_card_title: "Verwarnungen von ${user}",
	unwarn_card_title: "Verwarnung entfernt",
	warn_card_title: "Mitglied verwarnt",
	warn_err_self: "${emoji_No} Du kannst dich nicht selbst verwarnen.",
	warn_err_bot: "${emoji_No} Bots können nicht verwarnt werden.",
	warn_err_above:
		"${emoji_No} Du kannst kein Mitglied verwarnen, dessen höchste Rolle gleich oder höher als deine ist.",
	warn_dm_title: "Du hast eine Verwarnung erhalten",
	warn_label_date: "Datum",
	warn_label_active: "Aktive Verwarnungen",
	warn_label_note: "Notiz für das Team",
	warn_label_sanction: "Automatische Strafe",
	warn_auto_reason: "Automatische Strafe: ${count} Verwarnungen",
	warn_sanction_timeout: "Timeout (${duration})",
	warn_sanction_kick: "Kick",
	warn_sanction_ban: "Bann",
	warn_sanction_failed:
		"${sanction}, nicht angewendet: iHorizon kann dieses Mitglied nicht bestrafen",
	warn_expire_note: "Verwarnungen verfallen nach ${days} Tagen",
	warnlist_expired: "verfallen",
	warnlist_card_active: "${active} aktiv · ${count} insgesamt",
	warnconfig_title: "Verwarnungseinstellungen",
	warnconfig_label_expiry: "Verfall",
	warnconfig_expiry_never: "Nie: Verwarnungen zählen für immer",
	warnconfig_expiry_days: "Nach ${days} Tagen",
	warnconfig_label_rules: "Automatische Strafen",
	warnconfig_no_rules: "Keine: Verwarnungen lösen nie selbst eine Strafe aus",
	warnconfig_rule_line: "**${count}** Verwarnungen → ${sanction}",
	warnconfig_saved: "Einstellungen gespeichert.",
	warnconfig_err_duration:
		"${emoji_No} Ein Timeout braucht eine Dauer von 1 Minute bis 28 Tagen (z. B. `1h`, `2d`).",
	warnconfig_err_count:
		"${emoji_No} Die Schwelle muss zwischen 1 und 100 Verwarnungen liegen.",
	warnconfig_err_rules:
		"${emoji_No} Höchstens 10 automatische Strafen: entferne zuerst eine.",
	warnconfig_err_expiry:
		"${emoji_No} Der Verfall muss zwischen 0 (nie) und 365 Tagen liegen.",
	warnconfig_err_sanction:
		"${emoji_No} Wähle eine Strafe für diese Schwelle (oder `none`, um sie zu entfernen).",
	warnconfig_hint:
		"Strafe hinzufügen: `/mod warnconfig threshold:3 sanction:timeout duration:1h` · entfernen: `sanction:none` · Verfall: `expire-days:30` (0 = nie)",
	clearwarn_card_title: "Verwarnungen gelöscht",
	clearwarn_card_desc:
		"Die ${count} Verwarnungen von ${member} wurden entfernt.",
	clear_allwarns_card_title: "Alle Verwarnungen gelöscht",
	mod_label_duration: "Dauer",
	mod_label_ends: "Endet",
	mod_label_channel: "Kanal",
	mod_label_messages: "Gelöschte Nachrichten",
	mod_label_target: "Gilt für",
	tempmute_card_title: "Mitglied im Timeout",
	unmute_card_title: "Timeout aufgehoben",
	unban_card_title: "Mitglied entbannt",
	tempban_card_title: "Mitglied vorübergehend gebannt",
	temprole_card_title: "Temporäre Rolle vergeben",
	clear_card_title: "Nachrichten gelöscht",
	lock_card_title: "Kanal gesperrt",
	unlock_card_title: "Kanal entsperrt",
	lockall_card_title: "Server gesperrt",
	unlockall_card_title: "Server entsperrt",
	lockall_failed_label: "Nicht geändert",
	rolepanel_card_done_title: "Rollen aktualisiert",
	rolepanel_label_added: "Hinzugefügt",
	rolepanel_label_removed: "Entfernt",
	rolepanel_label_refused: "Abgelehnt",

	// /stats rebuilt: Components V2 card and resvg pages
	stats_locale: "de-DE",
	stats_view_overview: "Überblick",
	stats_view_overview_desc: "Summen, Trend und Lieblingskanäle",
	stats_view_rhythm: "Rhythmus",
	stats_view_rhythm_desc: "Wann es passiert, Stunde für Stunde",
	stats_view_members: "Mitglieder",
	stats_view_members_desc: "Wer schreibt und wer im Voice ist",
	stats_view_channels: "Kanäle",
	stats_view_channels_desc: "Die aktivsten Text- und Sprachkanäle",
	stats_select_placeholder: "Ansicht wählen",
	stats_label_messages: "Nachrichten",
	stats_label_voice: "Zeit im Voice",
	stats_label_active_days: "Aktive Tage",
	stats_label_rank: "Rang",
	stats_label_active_members: "Aktive Mitglieder",
	stats_label_members: "Mitglieder",
	stats_label_peak: "Spitze",
	stats_label_avg_length: "Durchschnittliche Länge",
	stats_label_sessions: "Voice-Sitzungen",
	stats_label_longest_session: "Längste Sitzung",
	stats_label_best_streak: "Beste Serie",
	stats_note_change_up: "+${change} % ggü. Vorwoche",
	stats_note_change_down: "-${change} % ggü. Vorwoche",
	stats_note_new: "Neu diese Woche",
	stats_note_steady: "Wie letzte Woche",
	stats_note_streak: "${days} Tage in Folge",
	stats_note_rank_of: "von ${count} Mitgliedern",
	stats_note_unranked: "Noch ohne Rang",
	stats_note_chars: "Zeichen pro Nachricht",
	stats_note_avg_session: "${duration} im Schnitt",
	stats_note_days_in_row: "Tage in Folge",
	stats_chart_daily: "Tägliche Aktivität",
	stats_chart_voice_minutes: "Voice (Min.)",
	stats_chart_messages_per_day: "Nachrichten pro Tag",
	stats_text_channels: "Textkanäle",
	stats_voice_channels: "Sprachkanäle",
	stats_top_messages: "Die meisten Nachrichten",
	stats_top_voice: "Die meiste Voice-Zeit",
	stats_heat_messages: "Nachrichten",
	stats_heat_voice: "Voice",
	stats_peak_note: "Spitze: ${day} ${hour}",
	stats_empty: "Noch nichts",
	stats_footer_zone: "Zeiten in ${zone} · letzte 30 Tage",
	stats_title_user: "Aktivität von ${user}",
	stats_title_guild: "Aktivität auf ${guild}",
	stats_title_channel: "Aktivität in ${channel}",
	stats_title_compare: "${a} und ${b}",
	stats_title_top_messages: "Top-Nachrichten",
	stats_title_top_voice: "Top-Voice",
	stats_period_1d: "Letzte 24 Stunden",
	stats_period_7d: "Letzte 7 Tage",
	stats_period_30d: "Letzte 30 Tage",
	stats_insight_peak: "Am aktivsten am ${day} gegen ${hour}.",
	stats_insight_up: "${change} % mehr Nachrichten als letzte Woche.",
	stats_insight_down: "${change} % weniger Nachrichten als letzte Woche.",
	stats_insight_channel: "Lieblingskanal: ${channel}.",
	stats_insight_streak: "${days} Tage in Folge aktiv.",
	stats_insight_leader: "${user} führt mit ${value}.",
	stats_insight_compare:
		"${user} liegt bei ${count} von ${total} Werten vorn.",
	stats_insight_tie: "Kopf an Kopf.",
	stats_compare_same: "Wähle zwei verschiedene Mitglieder.",
	stats_wrong_channel: "Wähle einen Text- oder Sprachkanal.",

	// /stats rebuilt: Components V2 card and resvg pages
	stats_card_no_data:
		"In den letzten 30 Tagen wurde keine Aktivität erfasst.",

	// /music apo panel
	music_apo_panel_title: "Equalizer APO",
	music_apo_panel_on: "Modul an",
	music_apo_panel_off: "Modul aus",
	music_apo_panel_applied: "Standardmäßig angewendet: **${name}**",
	music_apo_panel_nothing_applied:
		"Keine Konfiguration standardmäßig angewendet",
	music_apo_panel_count:
		"${count}/${max} Konfigurationen · die angewendete formt alles, was der Server spielt",
	music_apo_panel_empty:
		"Noch keine Konfiguration. Füge mit dem Knopf unten eine Equalizer-APO-.txt-Datei hinzu.",
	music_apo_badge_applied: "Angewendet",
	music_apo_badge_frozen: "Eingefroren",
	music_apo_config_meta:
		"von ${user} · geändert ${time} · ${lines} Zeilen · ${size}",
	music_apo_button_manage: "Verwalten",
	music_apo_button_add: "Konfiguration hinzufügen",
	music_apo_button_enable: "Einschalten",
	music_apo_button_disable: "Ausschalten",
	music_apo_button_apply: "Standardmäßig anwenden",
	music_apo_button_unapply: "Nicht mehr anwenden",
	music_apo_button_rename: "Umbenennen",
	music_apo_button_replace: "Datei ersetzen",
	music_apo_button_freeze: "Einfrieren",
	music_apo_button_unfreeze: "Auftauen",
	music_apo_button_delete: "Löschen",
	music_apo_button_confirm_delete: "Endgültig löschen",
	music_apo_button_cancel: "Abbrechen",
	music_apo_frozen_note:
		"Eingefroren von ${user}: sie kann angewendet, aber nicht umbenannt, ersetzt oder gelöscht werden.",
	music_apo_confirm_delete:
		"**${name}** löschen? Das lässt sich nicht rückgängig machen.",
	music_apo_modal_add_title: "APO-Konfiguration hinzufügen",
	music_apo_modal_replace_title: "Datei ersetzen",
	music_apo_modal_rename_title: "Konfiguration umbenennen",
	music_apo_field_name: "Name",
	music_apo_field_name_desc: "Im Panel angezeigt, höchstens ${max} Zeichen",
	music_apo_field_file: "Equalizer-APO-Datei",
	music_apo_field_file_desc:
		"Eine .txt-Datei, höchstens ${kb} KiB und ${lines} Befehlszeilen",
	music_apo_no_permission:
		"${emoji} Nur Administratoren und Besitzer des Servers können seine APO-Konfigurationen verwalten.",
	music_apo_full:
		"${emoji} Dieser Server hat bereits ${max} Konfigurationen. Lösche zuerst eine.",
	music_apo_name_taken:
		"${emoji} Eine Konfiguration heißt bereits **${name}**.",
	music_apo_name_empty: "${emoji} Gib der Konfiguration einen Namen.",
	music_apo_not_txt: "${emoji} Sende eine .txt-Datei.",
	music_apo_too_big: "${emoji} Die Datei ist größer als ${kb} KiB.",
	music_apo_too_many_lines:
		"${emoji} Die Datei hat mehr als ${lines} Befehlszeilen.",
	music_apo_empty_file: "${emoji} Die Datei ist leer.",
	music_apo_frozen:
		"${emoji} **${name}** ist eingefroren: taue sie zuerst auf.",
	music_apo_cannot_unfreeze:
		"${emoji} Nur ${user}, die Serverbesitzer oder die Bot-Besitzer können sie auftauen.",
	music_apo_saved: "${emoji} **${name}** gespeichert (${stages} Stufen).",
	// /shards
	shards_title: "Shards",
	shards_description:
		"${botName} läuft auf ${shardCount} Shards: Jeder ist ein Prozess, der sich um einen Teil der Server kümmert.",
	shards_state: "Zustand",
	shards_here: "Dieser Server ist auf Shard **${shardId}**.",
	shards_browse: "Blättere, um jeden Shard zu sehen.",
	shards_this_server: "Shard dieses Servers",
	shards_share: "${percent} % der Server",
	shards_offline: "Dieser Shard antwortet nicht: Er startet neu oder hängt.",
	// /shards (bot owners) and the shard card
	shardinfo_title: "Shard-Informationen",
	shardinfo_location:
		"Dieser Server liegt auf Shard **${shardId}**. Befehl verarbeitet von Shard **${handlerShardId}**, Prozess `${pid}`.",
	shardinfo_member_data:
		"Mitgliederzahlen: **${exactCount}** exakt, **${approximateCount}** ungefähr, **${missingCount}** fehlend",
	shardinfo_offline_shards: "Shards ohne Antwort: ${shards}",
	shardinfo_section_unavailable: "Nicht verfügbare Server",
	shardinfo_section_approximate: "Server mit ungefährer Zahl",
	shardinfo_section_missing: "Server ohne Mitgliederdaten",
	shardinfo_card_title: "iHorizon-Shards",
	shardinfo_card_summary: "Erstellt von Shard ${shardId} · Prozess ${pid}",
	shardinfo_card_pill: "${onlineCount}/${shardCount} online",
	shardinfo_card_shard: "Shard ${shardId}",
	shardinfo_card_state_online: "Online",
	shardinfo_card_state_starting: "Verbindet",
	shardinfo_card_state_offline: "Offline",
	shardinfo_card_no_response: "Keine Antwort",
	shardinfo_card_servers: "Server",
	shardinfo_card_servers_unit: "Server",
	shardinfo_card_servers_detail: "${unavailableCount} nicht verfügbar",
	shardinfo_card_members: "Mitglieder",
	shardinfo_card_members_detail: "${averageCount} pro Server",
	shardinfo_card_ping: "Durchschn. Ping",
	shardinfo_card_ping_detail: "Höchster: ${ping}",
	shardinfo_card_shard_ping: "Ping",
	shardinfo_card_memory: "Speicher",
	shardinfo_card_memory_detail: "${size} pro Shard",
	shardinfo_card_voice: "Voice",
	shardinfo_card_voice_detail: "${channelCount} Kanäle",
	shardinfo_card_channels: "Kanäle",
	shardinfo_card_uptime: "Laufzeit",
	shardinfo_card_chart_servers: "Server pro Shard",
	shardinfo_card_chart_members: "Mitglieder pro Shard",
	shardinfo_card_chart_average: "Schnitt: ${value}",
	shardinfo_card_unit_day: "T",
	shardinfo_card_unit_hour: "Std",
	shardinfo_card_unit_minute: "Min",
	// ?status-embed
	status_panel_title: "# ${emoji_Logo} iHorizon-Status",
	status_panel_headline:
		"${state} **${label}** · ${upCount}/${totalCount} Dienste online",
	status_panel_label_operational: "Alle Systeme betriebsbereit",
	status_panel_label_maintenance: "Wartung läuft",
	status_panel_label_degraded: "Teilausfall",
	status_panel_label_major: "Schwerer Ausfall",
	status_panel_button: "Statusseite",
	status_panel_group: "### ${emoji_Server_Stats} ${name}",
	status_panel_group_core: "Kerndienste",
	status_panel_service_gateway: "HorizonGateway (API)",
	status_panel_service_wavyzon: "Wavyzon (Musik)",
	status_panel_service_website: "iHorizon-Webseite",
	status_panel_row: "${status} **${name}** · ${detail}",
	status_panel_row_detail: "`${ping} ms` · `${uptime}`",
	status_panel_row_offline: "Offline",
	status_panel_row_maintenance: "In Wartung",
	status_panel_row_pending: "Wird geprüft",
	status_panel_incident: "### ${emoji_Warning_Icon} ${title}\n${content}",
	status_panel_footer:
		"-# ${emoji_Timer} Aktualisiert ${time} · jede Minute erneuert",
	status_panel_kuma_unavailable:
		"-# ${emoji_Warn} Uptime Kuma ist nicht erreichbar, es werden die Prüfungen des Bots angezeigt.",
	status_panel_loading:
		"${emoji_Discord_Loading} Statuspanel wird geladen...",
	status_panel_card_title: "Infrastrukturstatus",
	status_panel_card_summary: "${upCount}/${totalCount} Dienste online",
	status_panel_card_uptime_24h: "Verfügbarkeit 24h",
	status_panel_card_uptime_30d: "Verfügbarkeit 30T",
	status_panel_card_response: "Mittlere Antwort",
	status_panel_card_ws: "Discord-Ping",
	status_panel_card_col_history: "Letzte 60 Prüfungen",
	status_panel_card_col_ping: "Ping",
	status_panel_card_col_uptime: "30T",
	status_panel_card_chart: "Mittlere Antwortzeit",

	// i18n sweep 2026-11: buttons, embeds and selects that were hard-coded
	button_invite_ihorizon: "iHorizon einladen",
	dm_only_server_desc:
		"# Hoppla!\n\nDu nutzt iHorizon in einer privaten Unterhaltung, aber dieser Befehl funktioniert nur auf einem Discord-Server.\n\nFüge mich zu einem Server hinzu, um ihn zu nutzen!",
	topgg_vote_button: "Für iHorizon abstimmen",
	dm_message_from: "Nachricht von ${guild}",
	dm_message_by: "Nachricht von ${user}",
	ticket_panel_button_saved: "Gespeichert",
	economy_balance_wallet_title: "Geldbörse von ${user}",
	reactionroles_help_embed_title: "Hilfe zu /reactionroles",
	command_error_title: "**Beim Befehl ist ein Problem aufgetreten.**",
	command_error_report: "**Bitte melde dieses Problem mit `/report`.**",
	command_cannot_answer_dm:
		"${emoji_No} Ich konnte auf deinen Befehl in ${channel} auf **${guildName}** nicht antworten: Mir fehlt dort ${permissions}. Bitte einen Server-Administrator, sie mir zu geben, oder nutze den Befehl in einem anderen Kanal.",
	guild_blacklisted_leave_desc:
		"Hallo <@${ownerId}>, es tut mir leid, aber du stehst auf der Blacklist von iHorizon.\nDeshalb verlasse ich deinen Server. Bei Fragen wende dich bitte an meine Entwickler.\n\nDanke für dein Verständnis.",
	owner_guild_title: "Server-Besitzer",
	var_discord_permission: "Discord-Berechtigung",
	rate_nothing: "nichts",
	embed_default_footer: "Fußzeile",
	music_history_file_title:
		"Musikverlauf von ${guild} (letzte 30 Tage, neueste zuerst)",
	music_history_requested_by: "angefragt von ${user}",
	music_history_live: "live",
	tempvoice_region_singapore: "Singapur",
	tempvoice_region_sydney: "Australien (Sydney)",
	tempvoice_region_russia: "Russland",
	tempvoice_region_india: "Indien",
	tempvoice_region_hongkong: "Hongkong",
	tempvoice_region_southafrica: "Südafrika",
	tempvoice_region_rotterdam: "Niederlande (Rotterdam)",
	tempvoice_region_japan: "Japan (Tokio)",
	tempvoice_region_southkorea: "Südkorea",
	tempvoice_region_useast: "USA Ost",
	tempvoice_region_ussouth: "USA Süd",
	tempvoice_region_uswest: "USA West",
	tempvoice_region_uscentral: "USA Mitte",
	tempvoice_region_brazil: "Brasilien",

	// logs V2 cards
	logs_ban_add_title: "Mitglied gebannt",
	logs_ban_remove_title: "Mitglied entbannt",
	logs_kick_title: "Mitglied gekickt",
	logs_boost_add_title: "Neuer Boost",
	logs_boost_remove_title: "Boost entfernt",
	logs_channel_update_title: "Kanal aktualisiert",
	logs_message_delete_title: "Nachricht gelöscht",
	logs_message_update_title: "Nachricht bearbeitet",
	logs_roles_update_title: "Rollen aktualisiert",
	logs_voice_title: "Sprachaktivität",
	logs_channel_label: "Kanal",
	logs_jump_to_message: "Zur Nachricht",
	logs_message_delete_embeds:
		"Die Embeds der Nachricht (${count}) stehen direkt darunter.",

	// schedule V2 cards
	schedule_reminder_title: "Erinnerung #${scheduleCode} ist fällig!",

	// invites V2 cards
	invites_reset_title: "Einladungsmanager zurücksetzen",

	// economy V2 cards
	economy_leaderboard_your_rank:
		"Dein Rang: **#${rank}** von ${count} · ${wealth}",
	economy_leaderboard_not_ranked: "Du bist noch nicht in der Rangliste.",
	economy_leaderboard_count: "${count} Mitglied(er) in der Rangliste",

	// guildconfig V2 cards
	guildconfig_perm_level: "Stufe ${level}",
	guildconfig_antiexe_enabled:
		"🔐 **Anti-Bin** aktiviert: ausführbare Dateien werden entfernt.",
	guildconfig_antiexe_disabled:
		"🔓 **Anti-Bin** deaktiviert: ausführbare Dateien sind wieder erlaubt.",
	guildconfig_list_react_title: "Automatische Reaktionen",

	// hard-coded strings
	warn_reason_piconly: "Automatische Sanktion: Nur-Bilder-Kanal",
	warn_reason_antiexe: "Anti-Exe: ausführbare Datei gesendet",
	warn_reason_punishpub: "Automatische Sanktion: Werbung",
	warn_reason_antispam: "Automatische Sanktion: Spam",
	automod_block_custom_message:
		"Diese Nachricht wurde von iHorizon blockiert",
	derogation_role_name: "verwaltet von iHorizon",
	ticket_transcript_footer: "Exportierte Nachrichten: {count}",
	music_playlist_fallback_name: "${platform}-Playlist",
	music_apo_node_unreachable:
		"der Audioserver ist nicht erreichbar (${message})",

	// owner list refusal
	owner_list_not_allowed:
		"Nur der Serverbesitzer und die Mitglieder der Besitzerliste des Servers können diesen Befehl verwenden.",

	// owner list & permission rules fix
	owner_list_only_discord_owner:
		"Nur der Serverbesitzer (der Discord-Besitzer) kann jemanden von der Owner-Liste entfernen oder ein Mitglied der Owner-Liste auf die Blacklist setzen.",

	// warnings fix
	warn_err_owner: "${emoji_No} Du kannst den Serverbesitzer nicht verwarnen.",
	warn_sanction_kept:
		"${sanction} nicht angewendet: Das laufende Timeout des Mitglieds dauert länger und bleibt bestehen (Ende ${until})",
	clear_allwarns_log_desc:
		"${count} Verwarnungen von ${members} Mitgliedern wurden entfernt.",

	// embeds fix
	embed_replace_not_bot_message:
		"Ich kann nur das Embed einer Nachricht ersetzen, die ich selbst gesendet habe!",
	embed_save_uploads_dropped:
		"-# Hochgeladene Bilder werden in einem gespeicherten Embed nicht behalten: Sie existieren nur in dieser Nachricht. Verwende einen Bildlink, damit das Bild überall angezeigt wird, wo diese ID verwendet wird.",

	// authrestore fix
	rc_forcejoin_nobody:
		"Alle verifizierten Mitglieder sind bereits auf diesem Server: Es gibt niemanden hinzuzufügen. Dein Schlüssel wurde nicht geändert.",
	rc_forcejoin_failed:
		"Der erzwungene Beitritt konnte nicht starten: HorizonGateway hat ihn abgelehnt oder ist nicht erreichbar. Niemand wurde hinzugefügt und dein Schlüssel wurde nicht geändert.",
	rc_forcejoin_stopped:
		"Der erzwungene Beitritt wurde vor dem Ende abgebrochen. Die oben gezählten Mitglieder wurden hinzugefügt, und dein Schlüssel wurde bereits ersetzt: Der neue folgt.",

	// logs fix
	logs_antispam_title_mute: "[AntiSpam] Neue Stummschaltung",
	logs_antispam_title_kick: "[AntiSpam] Neuer Kick",
	logs_antispam_title_ban: "[AntiSpam] Neuer Bann",
	logs_antispam_desc_mute: "${bot} hat ${user} **stummgeschaltet**",
	logs_antispam_desc_kick: "${bot} hat ${user} **gekickt**",
	logs_antispam_desc_ban: "${bot} hat ${user} **gebannt**",

	// backup refusal
	backup_use_not_allowed:
		"Nur der Serverbesitzer kann hier Backups verwenden. Er kann sie mit `/backup manage` für alle Administratoren freigeben.",

	// authrestore fix
	rc_set_key_already_set:
		"Dieser Server hat bereits einen AuthRestore-Schlüssel, deshalb habe ich keinen neuen erstellt: `/authrestore set` erneut auszuführen würde ihn ersetzen, und der aktuelle Schlüssel würde nicht mehr funktionieren.\nFür einen neuen Schlüssel führe zuerst `/authrestore delete` aus (entfernt den Verifizierungs-Button; bereits verifizierte Mitglieder bleiben erhalten) und danach erneut `/authrestore set`.",

	// google forms
	gforms_new_response: "Neue Antwort auf **${form}**",
	gforms_test_mark: "Testantwort: wird nicht in der Statistik gezählt",
	gforms_label_member: "Mitglied",
	gforms_member_not_found: "${query} (nicht auf dem Server gefunden)",
	gforms_label_submitted: "Gesendet",
	gforms_no_answer: "Keine Antwort",
	gforms_more_answers: "+${count} weitere Antworten",
	gforms_role_reason: "Google-Forms-Antwort (${name})",
	gforms_review_accept: "Annehmen",
	gforms_review_refuse: "Ablehnen",
	gforms_review_pending: "Wartet auf eine Entscheidung",
	gforms_review_accepted: "✅ Angenommen von ${user} ${time}",
	gforms_review_refused: "❌ Abgelehnt von ${user} ${time}",
	gforms_review_reason: "Grund: ${reason}",
	gforms_review_not_reviewer:
		"Nur die Prüfer dieses Formulars können entscheiden.",
	gforms_review_already: "Über diese Bewerbung wurde bereits entschieden.",
	gforms_review_not_found: "Diese Bewerbung gibt es nicht mehr.",
	gforms_review_modal_title: "Bewerbung ablehnen",
	gforms_review_modal_reason: "Grund (optional, wird an die Person gesendet)",
	gforms_review_dm_title: "Deine Bewerbung",
	gforms_review_dm_accepted:
		"Deine Bewerbung **${name}** auf **${guild}** wurde angenommen.",
	gforms_review_dm_refused:
		"Deine Bewerbung **${name}** auf **${guild}** wurde abgelehnt.",
	gforms_blacklist_refused: "❌ Automatisch abgelehnt: Blacklist (${list})",
	gforms_blacklist_no_roles: "Rollen nicht vergeben: Blacklist (${list})",
	gforms_blacklist_form: "dieses Formular",
	gforms_blacklist_server: "Server",
	gforms_blacklist_bot: "iHorizon global",
	gforms_blacklist_by: "Automatisch (Blacklist)",
	gforms_blacklist_reason: "Bewerber auf einer Blacklist (${list})",

	// /confession panel
	confession_panel_button_default_label: "Gestehen",
	confession_card_title: "Anonyme Geständnisse",
	confession_card_text:
		"Liegt dir etwas auf dem Herzen? Schreib es hier, niemand muss wissen, dass du es warst.",
	confession_card_anonymous:
		"**Standardmäßig anonym**: Dein Name erscheint nur, wenn du ihn im Formular zeigen willst.",
	confession_card_logs:
		"**Moderiert**: Wenn die Geständnis-Logs aktiv sind, kann das Serverteam sehen, wer ein Geständnis geschrieben hat.",
	confession_card_thread:
		"**Antworten**: Jedes Geständnis öffnet einen Thread, und sein Button lässt alle anonym antworten.",
	confession_card_cooldown: "**Zeit zwischen zwei Geständnissen**: ${time}",
	confession_card_paused: "Geständnisse sind gerade ausgeschaltet.",
	confession_card_signed: "Unterschrieben von ${author}",
	confession_card_unsigned: "Anonym",
	confession_reply_card: "Anonyme Antwort",
	confession_panel_title: "Geständnis-Panel",
	confession_panel_state_on: "Geständnisse sind aktiviert",
	confession_panel_state_off: "Geständnisse sind deaktiviert",
	confession_panel_field_channel: "Panel-Kanal",
	confession_panel_no_channel: "noch nicht gepostet",
	confession_panel_field_threads: "Diskussions-Threads",
	confession_panel_value_on: "an",
	confession_panel_value_off: "aus",
	confession_panel_field_cooldown: "Wartezeit",
	confession_panel_field_embed: "Embed",
	confession_panel_embed_default: "die Karte von iHorizon",
	confession_panel_embed_missing:
		"`${code}` nicht gefunden, das Standard-Embed wird angezeigt",
	confession_panel_field_button: "Button",
	confession_panel_channel_placeholder: "Panel posten in…",
	confession_panel_action_enable: "Aktivieren",
	confession_panel_action_disable: "Deaktivieren",
	confession_panel_action_threads_on: "Threads an",
	confession_panel_action_threads_off: "Threads aus",
	confession_panel_action_cooldown: "Wartezeit",
	confession_panel_action_edit_button: "Text & Emoji",
	confession_panel_action_reset_button: "Button zurücksetzen",
	confession_panel_action_embed: "Embed-Code",
	confession_panel_style_placeholder: "Button-Farbe",
	confession_panel_style_primary: "Blau",
	confession_panel_style_secondary: "Grau",
	confession_panel_style_success: "Grün",
	confession_panel_style_danger: "Rot",
	confession_panel_modal_cooldown_title: "Wartezeit für Geständnisse",
	confession_panel_modal_cooldown_label: "Zeit zwischen zwei Geständnissen",
	confession_panel_modal_cooldown_desc: "Zum Beispiel 30s, 10m oder 3h.",
	confession_panel_modal_button_title: "Panel-Button",
	confession_panel_modal_label_label: "Text",
	confession_panel_modal_label_desc: "1 bis 80 Zeichen. Leer: „${default}“.",
	confession_panel_modal_emoji_label: "Emoji",
	confession_panel_modal_emoji_desc:
		"Ein Unicode- oder Server-Emoji (<:name:id>). Leer: keins.",
	confession_panel_modal_embed_title: "Panel-Embed",
	confession_panel_modal_embed_label: "Embed-Code",
	confession_panel_modal_embed_desc:
		"Ein mit /embed gespeicherter Code. Leer: das Standard-Embed.",
	confession_panel_emoji_invalid:
		"Das ist kein Emoji, das auf einen Button passt.",
	confession_panel_emoji_unusable:
		"Ich kann dieses Emoji nicht verwenden: Es muss von diesem Server stammen.",
	confession_panel_embed_not_found:
		"Kein Embed mit dem Code `${code}` gefunden.",
	confession_panel_cooldown_invalid:
		"Diese Zeit ist ungültig. Nutze zum Beispiel 30s, 10m oder 3h.",
	confession_panel_channel_no_access:
		"Du musst ${channel} sehen und dort Nachrichten senden können.",
	confession_panel_send_failed:
		"Ich konnte das Panel nicht in ${channel} posten: Prüfe dort meine Berechtigungen.",
	confession_panel_posted: "Panel in ${channel} gepostet.",
	confession_panel_saved: "Gespeichert.",
	confession_panel_saved_refreshed:
		"Gespeichert, das gepostete Panel ist aktualisiert.",
	confession_panel_saved_not_refreshed:
		"Gespeichert. Das gepostete Panel konnte nicht aktualisiert werden: Wähle seinen Kanal erneut, um es neu zu posten.",
	confession_panel_expired:
		"Dieses Panel ist abgelaufen, führe den Befehl erneut aus.",

	// Music library on Discord: Love button, /music playlist
	music_love_button: "Gefällt mir",
	music_love_added:
		"${emoji_Player_Love} **${track}** ist jetzt in deinen ${playlist}.",
	music_love_already: "**${track}** ist schon in deinen ${playlist}.",
	music_love_remove_button: "Aus ${playlist} entfernen",
	music_love_removed: "**${track}** wurde aus deinen ${playlist} entfernt.",
	music_love_limit:
		"Deine ${playlist} sind voll (höchstens ${max}): entferne zuerst welche im Musikplayer des Dashboards.",
	music_love_unavailable:
		"**${track}** kann nicht zu deinen ${playlist} hinzugefügt werden.",
	music_playlist_title: "Deine Musikbibliothek",
	music_playlist_stats: "Playlists: ${playlists}/${max}",
	music_playlist_tracks: "Titel: ${count}",
	music_playlist_no_playlists:
		"Noch keine Playlist: erstelle sie im Musikplayer des Dashboards.",
	music_playlist_empty:
		"Deine Bibliothek ist noch leer. Drücke **${button}** im Musikplayer, um den laufenden Titel in deinen ${playlist} zu behalten, oder erstelle Playlists im Dashboard: ${url}",
	music_playlist_select: "Eine Playlist öffnen",
	music_playlist_play: "Abspielen",
	music_playlist_back: "Zurück",
	music_playlist_no_tracks: "Diese Liste ist leer.",
	music_playlist_queued:
		"**${name}** wurde zur Warteschlange hinzugefügt (Titel: ${count}).",
	music_playlist_not_found:
		"Keine Playlist mit diesem Namen gefunden: hier ist deine Bibliothek.",
	music_playlist_gone: "Diese Playlist gibt es nicht mehr.",

	// Boost message (/guildconfig set boost-message)
	boostmsg_panel_title: "Boost-Nachricht",
	boostmsg_panel_desc:
		"Danke Mitgliedern, die den Server boosten, und verabschiede dich, wenn ihr Boost endet.",
	boostmsg_side_boost: "Boost",
	boostmsg_side_unboost: "Boost beendet",
	boostmsg_field_status: "Status:",
	boostmsg_field_channel: "Kanal:",
	boostmsg_field_dm: "Direktnachricht:",
	boostmsg_field_text: "Text:",
	boostmsg_field_embed: "Embed:",
	boostmsg_field_message: "Nachricht",
	boostmsg_field_variables: "Variablen",
	boostmsg_on: "Aktiviert",
	boostmsg_off: "Deaktiviert",
	boostmsg_none: "Keine",
	boostmsg_default_label: "Standardtext",
	boostmsg_text_needed_hint: "Ohne Embed wird der Text trotzdem gesendet.",
	boostmsg_no_target_hint:
		"Aktiviert, aber nichts wird gesendet: Wähle einen Kanal oder aktiviere die Direktnachricht.",
	boostmsg_variables_help:
		"{boostCount}: Anzahl der Boosts des Servers · {boostTier}: Boost-Stufe (0 bis 3)",
	boostmsg_button_enable: "Aktivieren",
	boostmsg_button_disable: "Deaktivieren",
	boostmsg_button_dm_enable: "DM aktivieren",
	boostmsg_button_dm_disable: "DM deaktivieren",
	boostmsg_button_text_enable: "Text aktivieren",
	boostmsg_button_text_disable: "Text deaktivieren",
	boostmsg_button_message: "Nachricht bearbeiten",
	boostmsg_button_embed: "Embed-Code",
	boostmsg_button_test: "Test senden",
	boostmsg_channel_placeholder: "Kanal für die Nachricht (leer = keiner)",
	boostmsg_channel_invalid:
		"Dieser Kanal kann nicht genutzt werden: Wähle einen Text- oder Ankündigungskanal.",
	boostmsg_channel_no_access:
		"Du musst ${channel} sehen und dort schreiben können, um ihn zu wählen.",
	boostmsg_channel_bot_no_access:
		"Ich kann ${channel} nicht sehen oder dort schreiben: Gib mir zuerst Zugriff.",
	boostmsg_modal_message_title: "Boost-Nachricht",
	boostmsg_modal_message_label: "Nachricht (leer = Standardtext)",
	boostmsg_modal_embed_title: "Embed-Code",
	boostmsg_modal_embed_label: "Embed-Code (leer = kein Embed)",
	boostmsg_embed_not_found:
		"Unter dem Code `${embed_id}` ist kein Embed gespeichert: Nichts wurde geändert.",
	boostmsg_test_tag: "Test der Boost-Nachricht (${side})",
	boostmsg_test_nothing:
		"Nichts zu senden: Wähle einen Kanal oder aktiviere die Direktnachricht.",
	boostmsg_test_channel_ok: "Test in ${channel} gepostet.",
	boostmsg_test_channel_fail:
		"Der Test konnte nicht in ${channel} gepostet werden (fehlende Berechtigungen?).",
	boostmsg_test_dm_ok: "Test als Direktnachricht gesendet.",
	boostmsg_test_dm_fail:
		"Die Direktnachricht konnte nicht zugestellt werden (DMs geschlossen?).",
	boostmsg_default_boost:
		"💎 Vielen Dank, {memberMention}, dass du **{guildName}** boostest! Dank dir hat der Server jetzt {boostCount} Boosts (Stufe {boostTier}).",
	boostmsg_default_unboost:
		"{memberMention} boostet **{guildName}** nicht mehr. Danke für deine Unterstützung die ganze Zeit! 💜",

	// Bot banner (help, temporary voice panels): https://bot.ihorizon.org/assets/img/banner/ihrz_{lang}.png, rendered by the ihorizon-videos project
	banner_tagline: "Ein Bot. Alles drin."
} satisfies LanguageData;
