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
	guildconfig_ai_assistant_enabled: "L'assistente IA di iHorizon ora è attivato in questo server.",
	guildconfig_ai_assistant_disabled: "L'assistente IA di iHorizon ora è disattivato in questo server — non risponderà più alle menzioni.",
	// Basic language file for iHorizon Discord Bot
	// it-IT: Italian

	// Variable
	var_member: "Membri",
	var_user: "Utente",
	var_author: "Autore",
	var_reason: "Motivo",
	var_guild: "Gilda",
	var_sanction: "Sanzione",
	var_time: "Tempo",
	var_message: "Messaggio",
	var_no_set: "Non impostato",
	var_none: "Nessuno",
	var_roles: "Ruoli",
	var_names: "Nomi",
	var_text_channel: "Canale testo",
	var_voice_channel: "Canale voce",
	var_creator: "Creatore",
	var_doesnt_have_permissions:
		"Non sei autorizzato a fare questo. Hai bisogno del permesso {permission}.",
	var_ihorizon: "iHorizon",
	var_developer: "Sviluppatore",
	var_chance: "Fortuna",
	var_other: "Altro",
	var_unknown: "Sconosciuto",
	var_secure: "Sicuro",
	var_unsecure: "Non sicuro",
	var_prefix: "Prefisso",
	var_slash: "Slash",
	var_discord: "Discord",
	var_network: "Rete",
	var_latency: "Latente",
	var_bot: "Bot",
	var_true: "Vero",
	var_false: "Falso",
	var_enabled: "Abilitato",
	var_disabled: "Disabilitato",
	var_yes: "Sì",
	var_no: "No",
	var_colour: "Colore",
	var_length: "Lunghezza",
	var_good: "Buono",
	var_size: "Dimensione",
	var_level: "Livello",
	var_add: "Aggiungi",
	var_remove: "Rimuovi",
	var_edit: "Modifica",
	var_confirm: "Conferma",
	var_succes: "Successo",
	var_page: "Pagina",
	var_previous: "Precedente",
	var_next: "Successiva",
	var_permission: "Permesso",
	var_usage: "Utilizzo",
	var_aliases: "Alias",
	var_dont_have_perm:
		"Non hai i permessi necessari per fare questo. (Richiede il permesso {perm})",
	var_bot_missing_perm:
		"Non posso farlo qui: mi manca il permesso {perm}. Assegnalo al mio ruolo e riprova.",
	var_price: "Prezzo",
	var_boost: "Potenziamento",
	var_uses: "Usi",
	var_vc_stats: "Statistiche vocali",
	var_1d: "1 giorno",
	var_7d: "7 giorni",
	var_14d: "14 giorni",
	var_year: "anno/i",
	var_mo: "mese/i",
	var_w: "settimana/e",
	var_d: "giorno/i",
	var_h: "ora/e",
	var_m: "minuto/i",
	var_s: "secondo/i",
	var_ms: "millisecondo/i",
	var_banned_user: "Utente/i Bannato/i",
	var_no_one_banned: "Nessuno è bannato in questo server.",
	var_category: "Categoria",
	var_total: "Totale",
	var_online_members: "Membro(i) online",
	var_boost_level: "Livello boost",
	var_features: "Funzionalità",
	var_guild_icon: "Icona del server",
	var_guild_banner: "Banner del server",
	var_guild_splash: "Splash del server",
	var_unknown_guild_name: "Nome server sconosciuto",
	var_preview: "Anteprima",
	var_form: "Modulo",
	var_original_message: "Messaggio originale",
	var_click_here: "Clicca qui",
	var_s_message: "messaggio di {nickname}",
	var_source: "Musica di: ",
	var_online_call: "In vocale",
	var_online: "Online",
	var_stream: "In streaming",
	var_boosts: "Boost",
	var_muted: "Disattivato",
	var_camera: "Fotocamera attiva",

	// Nomi dei Permessi Discord
	perm_createinstantinvite_name: "Crea invito istantaneo",
	perm_kickmembers_name: "Espelli membri",
	perm_banmembers_name: "Bandisci membri",
	perm_administrator_name: "Amministratore",
	perm_managechannels_name: "Gestisci canali",
	perm_manageguild_name: "Gestisci server",
	perm_addreactions_name: "Aggiungi reazioni",
	perm_viewauditlog_name: "Visualizza registro attività",
	perm_priorityspeaker_name: "Priorità di parola",
	perm_stream_name: "Trasmetti",
	perm_viewchannel_name: "Visualizza canali",
	perm_sendmessages_name: "Invia messaggi",
	perm_sendttsmessages_name: "Invia messaggi TTS",
	perm_managemessages_name: "Gestisci messaggi",
	perm_embedlinks_name: "Incorpora link",
	perm_attachfiles_name: "Allega file",
	perm_readmessagehistory_name: "Leggi cronologia messaggi",
	perm_mentioneveryone_name: "Menziona @everyone",
	perm_useexternalemojis_name: "Usa emoji esterni",
	perm_viewguildinsights_name: "Visualizza statistiche server",
	perm_connect_name: "Connetti",
	perm_speak_name: "Parla",
	perm_mutemembers_name: "Silenzia membri",
	perm_deafenmembers_name: "Disattiva audio membri",
	perm_movemembers_name: "Sposta membri",
	perm_usevad_name: "Usa attività vocale",
	perm_changenickname_name: "Cambia nickname",
	perm_managenicknames_name: "Gestisci nickname",
	perm_manageroles_name: "Gestisci ruoli",
	perm_managewebhooks_name: "Gestisci webhook",
	perm_manageemojisandstickers_name: "Gestisci emoji e sticker",
	perm_manageguildexpressions_name: "Gestisci espressioni server",
	perm_useapplicationcommands_name: "Usa comandi applicazione",
	perm_requesttospeak_name: "Richiedi di parlare",
	perm_manageevents_name: "Gestisci eventi",
	perm_managethreads_name: "Gestisci discussioni",
	perm_createpublicthreads_name: "Crea discussioni pubbliche",
	perm_createprivatethreads_name: "Crea discussioni private",
	perm_useexternalstickers_name: "Usa sticker esterni",
	perm_sendmessagesinthreads_name: "Invia messaggi nelle discussioni",
	perm_useembeddedactivities_name: "Usa attività integrate",
	perm_moderatemembers_name: "Modera membri",
	perm_viewcreatormonetizationanalytics_name:
		"Visualizza analisi monetizzazione",
	perm_usesoundboard_name: "Usa soundboard",
	perm_createguildexpressions_name: "Crea espressioni server",
	perm_createevents_name: "Crea eventi",
	perm_useexternalsounds_name: "Usa suoni esterni",
	perm_sendvoicemessages_name: "Invia messaggi vocali",
	perm_sendpolls_name: "Invia sondaggi",
	perm_useexternalapps_name: "Usa app esterne",

	// Ticket commands
	// /add, /close, /delete, /sethereticket, /open, /remove, /transript, /disableticket
	ticket_disabled_command:
		"Non puoi utilizzare questo comando perché un amministratore ha disabilitato i comandi per i ticket!",

	// /add
	add_disabled_command:
		"Non puoi utilizzare questo comando perché un amministratore ha disabilitato i comandi per i ticket!",
	add_command_work:
		"${memberTag} è stato aggiunto con successo al tuo ticket!",
	add_command_error: "Si è verificato un errore, per favore riprova.",

	// /close
	close_disabled_command:
		"Non puoi utilizzare questo comando perché un amministratore ha disabilitato i comandi per i ticket!",
	close_title_sourcebin: "Trascrizione del ticket da iHorizon",
	close_description_sourcebin: " ",
	close_error_command: "Si è verificato un errore, per favore riprova!",
	close_command_work_channel:
		"Hai chiuso il tuo ticket. iHorizon ti ha inviato la trascrizione",
	close_command_work_notify_channel: "Il ticket è stato chiuso con successo!",
	close_command_error: "Si è verificato un errore, per favore riprova!",
	close_not_in_ticket:
		"Non puoi utilizzare questo comando al di fuori di un canale ticket!",

	// /delete
	delete_disabled_command:
		"Non puoi utilizzare questo comando perché un amministratore ha disabilitato i comandi per i ticket!",
	delete_not_in_ticket:
		"Non puoi utilizzare questo comando al di fuori di un canale ticket!",
	ticket_deleted:
		"Il ticket ${ticketOwnerMention} è stato eliminato da <@${deletedByUserId}>. Ecco la trascrizione:",

	// /sethereticket
	sethereticket_panel_select_embed_desc:
		"# Nome del pannello\n```${panelName}```\n{msg}\n\n## Categoria\n```{category}```\n",

	// /open
	open_disabled_command:
		"Non puoi utilizzare questo comando perché un amministratore ha disabilitato i comandi per i ticket!",
	open_command_work: "${channel} è stato riaperto con successo",
	open_command_error: "Si è verificato un errore, per favore riprova!",
	open_not_in_ticket:
		"Non puoi utilizzare questo comando al di fuori di un canale ticket!",

	// /remove
	remove_disabled_command:
		"Non puoi utilizzare questo comando perché un amministratore ha disabilitato i comandi per i ticket!",
	remove_not_in_ticket:
		"Non puoi utilizzare questo comando al di fuori di un canale ticket!",
	remove_command_error: "Si è verificato un errore, per favore riprova!",
	remove_command_work:
		"${memberTag} è stato rimosso con successo dal tuo ticket!",

	// /transript
	transript_disabled_command:
		"Non puoi utilizzare questo comando perché un amministratore ha disabilitato i comandi per i ticket!",
	transript_name_sourcebin: " ",
	transript_title_sourcebin:
		"Trascrizione della chat ticket per ${channelName}",
	transript_command_error: "Si è verificato un errore, per favore riprova!",
	transript_command_work:
		"Ecco la trascrizione del ticket. iHorizon ti ha inviato una copia del suo contenuto.",
	transript_not_in_ticket:
		"Non puoi utilizzare questo comando al di fuori di un canale ticket!",

	// /disableticket
	disableticket_not_admin:
		":x: | Devi essere un amministratore di questo server per richiedere questo comando!",
	disableticket_logs_embed_title_disable: "Registri DisableTicket",
	disableticket_logs_embed_description_disable:
		"<@${authorId}> ha disattivato i comandi per i ticket!",
	disableticket_command_work_disable:
		"Hai disattivato con successo i comandi per i ticket!",
	disableticket_logs_embed_title_enable: "Registri EnableTicket",
	disableticket_logs_embed_description_enable:
		"<@${authorId}> ha attivato i comandi per i ticket!",
	disableticket_command_work_enable:
		"Hai attivato con successo i comandi per i ticket!",

	// /setticketcategory
	setticketcategory_not_admin:
		":x: | Devi essere un amministratore di questo server per richiedere questo comando!",
	setticketcategory_disabled_command:
		"Non puoi utilizzare questo comando perché un amministratore ha disabilitato i comandi dei ticket!",
	setticketcategory_not_a_category:
		"Il canale specificato non è una categoria, riprova.",
	setticketcategory_command_work:
		"<@${authorId}>, hai impostato la categoria per il canale dei ticket su `${categoryName}`!",

	// /ticket log-channel
	ticket_logchannel_embed_title: "Canale dei Log dei Ticket",
	ticket_logchannel_embed_desc:
		"${author}, hai impostato il canale dei log del modulo Ticket su ${channel}!",

	// /ticket panel
	ticket_panel_default_placeholder:
		"Seleziona una categoria per aprire un ticket",
	ticket_panel_embed_title: "Pannello Ticket #",
	ticket_panel_embed_desc:
		"Personalizza un embed del ticket con opzioni specifiche",
	ticket_panel_saved_conf: "💾 Configurazione Salvata",
	ticket_panel_related_embed: "🕸️ Embed correlato",
	ticket_panel_role_to_ping: "📌 Ruolo da menzionare",
	ticket_panel_ping_user: "📎 Menziona utente",
	ticket_panel_placeholder: "🏷️ Segnaposto",
	ticket_panel_category: "📤 Categoria",
	ticket_panel_option_fields: "📔 Campi Opzione",
	ticket_panel_form: "📝 Modulo",
	ticket_panel_panel_placeholder: "Scegli le opzioni",
	ticket_panel_panel_1_label: "Salva configurazione attuale",
	ticket_panel_panel_2_label: "Mostra anteprima",
	ticket_panel_panel_3_label: "Modifica embed correlato attuale",
	ticket_panel_panel_4_label: "Aggiungi/rimuovi ruolo da menzionare",
	ticket_panel_panel_5_label: "Modifica segnaposto",
	ticket_panel_panel_6_label: "Modifica categoria",
	ticket_panel_panel_7_label: "Modifica menzione utente",
	ticket_panel_panel_8_label: "Aggiungi/Rimuovi Campi Opzione",
	ticket_panel_panel_9_label: "Modifica modulo",
	ticket_panel_button_send: "Invia embed",
	ticket_panel_change_category_channelSelect_placeholder:
		"Seleziona una categoria",
	ticket_panel_select_channel_to_send:
		"Seleziona un canale dove inviare l'embed",
	ticket_panel_change_placeholder_modal_title: "Modifica Segnaposto",
	ticket_panel_change_placeholder_modal_placeholder: "Nuovo Segnaposto",
	ticket_panel_need_save_config:
		"Devi salvare la configurazione attuale prima di inviare l'embed",
	ticket_panel_need_1_option:
		"Hai bisogno di almeno un'opzione per inviare l'embed",
	ticket_panel_related_embed_dont_exist: "L'embed correlato non esiste",
	ticket_panel_channel_error:
		"Il canale non esiste o non ho il permesso di inviarvi messaggi",
	ticket_panel_embed_been_send: "L'embed è stato inviato nel canale",
	ticket_panel_successfully_saved:
		"La configurazione è stata salvata con successo",
	ticket_panel_change_role_roleSelect_placeholder: "Seleziona un ruolo",
	ticket_panel_change_role_interaction_content:
		"Seleziona un ruolo che verrà menzionato quando viene aperto un ticket",
	ticket_panel_change_embed_modal_title: "Modifica Embed Correlato",
	ticket_panel_change_embed_modal_placeholder: "ID dell'Embed",
	ticket_panel_change_embed_dont_exist: "L'embed non esiste",
	ticket_panel_change_option_select_placeholder: "Seleziona un'opzione",
	ticket_panel_change_option_select_1_label: "Aggiungi nuovo campo opzione",
	ticket_panel_change_option_select_2_label: "Rimuovi campo opzione",
	ticket_panel_change_option_interaction_content:
		"Seleziona un'opzione per aggiungere o rimuovere campi opzione",
	ticket_panel_add_option_max_10:
		"Non puoi aggiungere più di 10 campi opzione",
	ticket_panel_add_option_modal_title: "Aggiungi campo opzione",
	ticket_panel_add_option_modal_field1_label: "Nome",
	ticket_panel_add_option_modal_field2_label: "Descrizione",
	ticket_panel_add_option_modal_field3_label: "Emoji",
	ticket_panel_remove_option_empty: "Non ci sono campi opzione da rimuovere",
	ticket_panel_remove_option_select_placeholder:
		"Scegli un'opzione da rimuovere",
	ticket_panel_rempve_option_interaction_content:
		"Seleziona un'opzione da rimuovere",
	ticket_panel_change_form_select_placeholder_1: "Aggiungi campo modulo",
	ticket_panel_change_form_select_placeholder_2: "Rimuovi campo modulo",
	ticket_panel_change_form_interaction_content:
		"Seleziona un'opzione per aggiungere o rimuovere campi modulo",
	ticket_panel_add_form_max_3: "Non puoi aggiungere più di 3 campi modulo",
	ticket_panel_add_form_modal_title: "Aggiungi campo modulo",
	ticket_panel_add_form_modal_field1_label: "Titolo della Domanda",
	ticket_panel_add_form_modal_field2_label: "Segnaposto della Domanda",
	ticket_panel_preview_message: "Anteprima del pannello ticket",
	ticket_panel_option_change_category:
		"Seleziona un'opzione per cambiare categoria",
	ticket_panel_panel_10_label: "Cambia la categoria per un'opzione specifica",
	ticket_panel_channel_panel_embed_id: "ID embed del canale dei ticket",
	ticket_panel_panel_11_label:
		"Modifica pannello embed del canale dei ticket",
	ticket_panel_select_user: "Menu per aggiungere membri al ticket",
	ticket_panel_button_delete: "Pulsante per eliminare il ticket",
	ticket_panel_button_transcript: "Pulsante per creare una trascrizione",
	ticket_panel_panel_12_label:
		"Mostra il menu per aggiungere/rimuovere membri da un ticket",
	ticket_panel_panel_13_label: "Mostra il pulsante per eliminare un ticket",
	ticket_panel_panel_14_label: "Mostra il pulsante trascrizione",
	ticket_panel_tip_about_variable1:
		"${emoji_VC_OpenChat} **Lo sapevi?** Quando usi `/utils embed` per generare un embed, puoi introdurre la variabile **`{category}`**, che verrà sostituita dalla categoria scelta dall'utente.",
	ticket_panel_no_question_to_delete: "Nessuna domanda da eliminare.",
	ticket_panel_chose_a_question: "Scegli una domanda",
	ticket_panel_select_question_to_delete:
		"Seleziona una domanda da eliminare.",
	ticket_panel_panel_15_label: "Configura un embed per opzione",
	ticket_panel_panel_16_label: "Configura un modulo per opzione",
	ticket_panel_panel_17_label:
		"Configura i ruoli da menzionare per ogni opzione",
	ticket_panel_mode: "⚙️ Modalità",
	ticket_panel_mode_simple: "Semplice",
	ticket_panel_mode_advanced: "Avanzata",
	ticket_panel_mode_simple_desc:
		"Un pulsante apre un ticket, senza scelte né domande.",
	ticket_panel_mode_advanced_desc:
		"Un menu con opzioni, impostazioni per opzione e moduli.",
	ticket_panel_panel_18_label: "Cambia modalità (semplice / avanzata)",
	ticket_panel_panel_19_label: "Tipo di ticket (canale / thread)",
	ticket_panel_panel_20_label: "Canale dei thread",
	ticket_panel_panel_21_label: "Canale dei thread di un'opzione",
	ticket_panel_ticket_type: "🧵 Tipo di ticket:",
	ticket_panel_ticket_type_channel: "un canale per ticket",
	ticket_panel_ticket_type_thread: "un thread privato per ticket",
	ticket_panel_thread_channel: "🧵 Canale dei thread",
	ticket_panel_thread_channel_default: "Il canale del panel",
	ticket_panel_thread_channel_placeholder:
		"Scegli il canale in cui si aprono i thread dei ticket",
	ticket_panel_section_where: "📍 Dove si aprono i ticket",
	ticket_panel_section_who: "👥 Chi vede ogni ticket",
	ticket_panel_section_notify: "🔔 All'apertura",
	ticket_panel_section_inside: "🧩 Nel ticket",
	ticket_panel_who_author: "Il membro che lo apre",
	ticket_panel_who_channel_category:
		"Chi vede la categoria ${category}: il ticket ne copia i permessi",
	ticket_panel_who_channel_nocategory:
		"Solo gli amministratori: senza categoria, il ticket è aperto solo al membro",
	ticket_panel_who_thread_added:
		"**Aggiunti al thread (staff):** ${roles} · ${count} membri",
	ticket_panel_who_thread_added_later:
		"**Aggiunti al thread (staff):** ${roles} e i ruoli che gestiscono i thread nel canale del panel (verificato all'invio)",
	ticket_panel_who_thread_managers:
		"**Possono anche aprirlo:** chi ha Gestire i thread in ${channel}, amministratori compresi",
	ticket_panel_ping_note_thread:
		"Menzionati all'apertura e aggiunti al thread.",
	ticket_panel_ping_note_channel:
		"Solo menzionati: vedono il ticket se vedono la categoria.",
	ticket_thread_hub_title: "🎫 Ticket",
	ticket_thread_hub_desc:
		"I ticket di questo canale sono thread privati: solo i loro membri e lo staff li vedono. Clicca per vedere i tuoi.",
	ticket_thread_hub_button: "Vedi i ticket",
	ticket_thread_summary_title: "Ticket in ${channel} · ${count}",
	ticket_thread_summary_empty: "Nessun ticket che puoi vedere qui.",
	ticket_thread_summary_open: "🟢 aperto",
	ticket_thread_summary_closed: "🔒 chiuso",
	ticket_thread_summary_line:
		"-# di ${author} · 💬 ${messages} messaggi · ultimo messaggio ${last}",
	ticket_thread_summary_more: "e altri ${count}…",
	ticket_thread_summary_members: "👥 ${members}",
	ticket_panel_thread_no_staff:
		"⚠️ Nessuno dello staff verrà aggiunto ai thread: dai Gestire i thread in ${channel} a un ruolo dello staff o metti dei membri nei ruoli da menzionare.",
	ticket_panel_thread_no_managers:
		"⚠️ Nessuno può gestire i thread in ${channel} (nessun ruolo con Gestire i thread né amministratore): solo il proprietario del server vedrà tutti i thread dei ticket.",
	ticket_panel_option_change_thread_channel:
		"Scegli un'opzione per cambiare il canale dei suoi thread",
	ticket_thread_parent_missing:
		"Il canale dei thread dei ticket di questo panel non esiste più o non è un canale di testo: chiedi a un amministratore di cambiarlo in `/ticket panel`.",
	ticket_thread_bot_missing_perms:
		"Non posso aprire thread dei ticket in ${channel}: mi manca ${permissions}.",
	ticket_open_failed:
		"Non è stato possibile aprire il tuo ticket. Riprova tra poco o avvisa lo staff.",
	ticket_panel_simple_default_title: "Supporto",
	ticket_panel_simple_default_desc:
		"Hai bisogno di aiuto? Clicca il pulsante qui sotto per aprire un ticket.",
	ticket_panel_manage_form_title:
		"Gestisci il modulo per l'opzione: **${optionName}**",
	ticket_panel_change_embed_options:
		"Seleziona un'opzione per modificare l'ID embed del pannello del canale.",
	ticket_panel_change_embed_options_null:
		"Non ci sono opzioni per modificare l'ID embed del pannello del canale.",
	ticket_panel_change_embed_options_chose:
		"Scegli la categoria per modificare l'ID del pannello del canale.",
	ticket_panel_add_a_question: "Aggiungi una domanda",
	ticket_panel_remove_a_question: "Rimuovi una domanda",
	ticket_panel_option_invalid: "❌ Opzione non valida.",
	ticket_panel_chose_option_to_form:
		"Seleziona un'opzione per configurare il suo modulo.",
	var_chose_option: "Scegli un'opzione",
	ticket_panel_saved_and_sended_panel:
		"Il pannello ticket #${panelCode} è stato inviato correttamente in ${channel}. Conserva il codice nel caso tu debba modificare il pannello.",
	var_title: "Titolo",
	var_action: "Azione",

	// /ticket rename
	ticket_rename_ok: "Il canale del ticket è stato rinominato!",
	ticket_rename_error: "Errore durante la rinomina del canale di testo.",

	// /ticket unlink
	ticket_unlink_command_ok:
		"${emoji_Yes} | **Il canale è ora scollegato dal modulo ticket.**",
	ticket_unlink_panel_edited_content:
		"Questo canale era un vecchio ticket. L’utente {user} ha scollegato questo canale.",

	// /ticket remind
	ticket_remind_embed_title: "Oh-oh! Promemoria ticket",
	ticket_remind_embed_desc:
		"Non sei stato molto attivo, non è un problema, ma il tuo ticket è ancora in lavorazione! Vieni a rispondere!",
	ticket_remind_embed_fields_1_name: "Ultima risposta",
	ticket_remind_command_ok:
		"Ho inviato un messaggio di promemoria all'utente.",
	var_never: "Mai",
	// /ticket remind, the member menu, panels
	ticket_remind_no_reply_yet: "Ancora nessuna risposta",
	ticket_select_user_not_author:
		"Solo l'autore di questo ticket può scegliere i suoi membri con questo menu. Lo staff può usare `/ticket add-member` e `/ticket remove-member`.",
	ticket_panel_no_longer_exists:
		"Questo pannello dei ticket non esiste più. Chiedi allo staff del server di pubblicarne uno nuovo.",
	ticket_panel_limit_reached:
		"Questo server ha già ${panelCount} pannelli dei ticket, il massimo. Eliminane uno prima di crearne uno nuovo.",

	// Ranks commands
	// /xp, /setxpchannels, /disablexp

	// /disablexp
	disablexp_not_admin:
		":x: | Devi essere un amministratore di questo server per richiedere questo comando!",
	disablexp_logs_embed_title_disable: "Registri disattivazione XP",
	disablexp_logs_embed_description_disable:
		"<@${authorId}> ha disattivato l'XP!",
	disablexp_command_work_disable:
		"Hai disattivato con successo il messaggio di livellamento (XP)",
	disablexp_logs_embed_title_enable: "Registri attivazione XP",
	disablexp_logs_embed_description_enable: "<@${authorId}> ha attivato l'XP!",
	disablexp_command_work_enable:
		"Hai attivato con successo il messaggio di livellamento (XP)",
	disablexp_command_work_disable_entierly:
		"Hai disabilitato con successo il modulo dei livelli! (Nessun altro messaggio e gli utenti non guadagnano livelli)",

	// /setxpchannels
	setxpchannels_not_admin:
		":x: | Devi essere un amministratore del server per richiedere questo comando!",
	setxpchannels_logs_embed_title_disable: "Log di SetXpChannels",
	setxpchannels_logs_embed_description_disable:
		"<@${authorId}> ha disabilitato i canali di XP personalizzati. Ho impostato le impostazioni predefinite...",
	setxpchannels_already_disabled_disable:
		"I canali di XP personalizzati sono già disattivati!",
	setxpchannels_command_work_disable:
		"Hai disabilitato con successo il canale di XP personalizzato!",
	setxpchannels_command_error_disable:
		"Errore: autorizzazioni mancanti o il canale non esiste",
	setxpchannels_logs_embed_title_enable: "Log di SetXpChannels",
	setxpchannels_logs_embed_description_enable:
		"<@${authorId}> ha impostato i canali di XP personalizzati su: <#${argsid}>",
	setxpchannels_valid_channel_message:
		"Devi specificare un canale valido per le tue configurazioni.",
	setxpchannels_already_with_this_config:
		"I canali di XP personalizzati sono già configurati con questo ID di canale!",
	setxpchannels_confirmation_message:
		"**Canale di XP personalizzato impostato qui!**",
	setxpchannels_command_work_enable:
		"Hai impostato con successo il canale di XP personalizzato su <#${argsid}>",
	setxpchannels_command_error_enable:
		"Errore: autorizzazioni mancanti o il canale non esiste",

	// /level
	level_embed_title: "__**XP Livello**__: `${userUsername}`",
	level_embed_fields1_name: ":arrow_up:・__Livelli:__",
	level_embed_fields1_value: "`${currentxp}/${xpNeeded}`",
	level_embed_fields2_name: ":money_with_wings:・__Esperienza:__",
	level_embed_fields2_value: "`${level}`",
	level_embed_description:
		"`${expNeededForLevelUp}` **punti esperienza necessari per il prossimo livello!**",
	level_xp_needed_for_new_level: "XP per il prossimo livello:",
	level_xp_total: "XP totale:",

	// /ranks leaderboard
	ranks_leaderboard_top_txt: "Top #${i}",
	ranks_leaderboard_top_txt_raw: "Top #${i} ${rawText}\n",
	ranks_leaderboard_txt_text:
		"👤 ${user} `(${userGlobalName})`\n⭐ ➥ **Livello**: `${level}`\n🔱 ➥ **XP Totale**: `${xpTotal}`",
	ranks_leaderboard_embed_title: "🏆 Classifica delle Leggende del Server",
	ranks_leaderboard_embed_footer:
		"Pagina ${cPage} di ${totalPages} • Classificato per XP Totale",

	// /ranks ignore-channels
	ranks_ignorechannels_embed_title: "Configurazioni del Modulo Classifiche",
	ranks_ignorechannels_embed_desc:
		"Quando vengono inviati nuovi messaggi in uno di questi canali, il Modulo Classifiche li ignora.",

	// /ranks set-message
	ranksSetMessage_not_admin:
		":x: | Devi essere un amministratore di questo server per richiedere questo comando!",
	ranksSetMessage_help_embed_title: "/ranks set-message Aiuto!",
	ranksSetMessage_help_embed_description: "/ranks set-message",
	ranksSetMessage_help_embed_fields_name: "Come usare?",
	ranksSetMessage_logs_embed_title_on_enable: "Registri di RanksSetMessage",
	ranksSetMessage_logs_embed_description_on_enable:
		"<@${authorId}> ha impostato il messaggio dei ranghi!",
	ranksSetMessage_command_work_on_enable:
		"${emoji_GreenTick} | Messaggio dei ranghi impostato con successo.",
	ranksSetMessage_logs_embed_title_on_disable: "Registri di RanksSetMessage",
	ranksSetMessage_logs_embed_description_on_disable:
		"<@${authorId}> ha eliminato il messaggio dei ranghi!",
	ranksSetMessage_command_work_on_disable:
		"${emoji_Yes} | Messaggio dei ranghi personalizzato eliminato con successo.",
	ranksSetMessage_command_work_ls: "Il messaggio dei ranghi è:",
	ranksSetMessage_help_embed_fields_custom_name: "Messaggio personalizzato",
	ranksSetMessage_help_embed_fields_custom_name_empy: "Non impostato!",
	ranksSetMessage_help_embed_fields_default_name_empy:
		"Messaggio predefinito",
	ranksSetMessage_help_embed_desc:
		"{memberUsername} => Il nome utente del membro\n{memberMention} => Menziona il membro\n{memberCount} => Numero di membri della gilda\n{guildName} => Il nome della gilda\n{createdAt} => Data di creazione dell'account in gg/mm/aaaa\n{xpLevel} => Il livello di XP dell'utente\n{accountCreationTimestamp} => Timestamp della creazione dell'account",
	ranksSetMessage_button_set_name: "Imposta messaggio",
	ranksSetMessage_buttom_del_name: "Messaggio predefinito",
	ranksSetMessage_awaiting_response:
		"Scrivi il nuovo messaggio dei ranghi personalizzato.",
	ranksSetMessage_embed_fields_xpmessage: "Messaggio dei ranghi",

	// /ranks ranks-ureset
	reset_uranks_are_you_sure:
		"**Sei davvero sicuro di voler cancellare tutti i dati dei ranghi?\nQuesta azione è permanente e non potrai annullarla.**\n**Questa azione è distruttiva!!**",
	reset_uranks_logs_embed_title:
		"Log del Modulo dei Ranghi (AZIONE PERICOLOSA)",
	reset_uranks_logs_embed_desc:
		"${author} ha cancellato tutti i dati del modulo dei ranghi per ${user}!",

	// /ranks config
	ranks_config_embed_title: "🏆 Configurazione dei Ruoli per Livello",
	ranks_config_embed_desc:
		"Personalizza i premi di ruolo basati sull'XP del tuo server!",
	ranks_config_autofields_name: "🌟 Livello ${level}",
	ranks_config_autofields_value:
		"Ruolo: <@&${roleId}>\n🔓 Sbloccato al livello ${level}",
	ranks_config_nofields_name: "🚫 Nessun Ruolo Configurato",
	ranks_config_nofields_value:
		"Configura i ruoli di livello per premiare i membri attivi!",
	ranks_config_help_footer:
		"Pagina ${currentPage} di ${totalPage} • Totale Livelli: ${totalRanks}",
	ranks_config_btn_add_name: "Aggiungi Ruolo",
	ranks_config_btn_remove_name: "Rimuovi Ruolo",
	ranks_config_add_max_roles:
		"Hai raggiunto il numero massimo di ruoli per livello (25).",
	ranks_config_add_role_menu_placeholder: "Seleziona un ruolo",
	ranks_config_awaiting1_response:
		"Seleziona il ruolo che desideri assegnare a un livello specifico.",
	ranks_config_add_modal_title: "Imposta Livello per Ruolo",
	ranks_config_add_modal_fields1_placeholder: "Livello Richiesto",
	ranks_config_add_invalid_level:
		"Livello non valido! Inserisci un numero positivo.",
	ranks_config_add_invalid_role:
		"Il ruolo {role} esiste già. Un ruolo può essere assegnato a un solo livello.",
	ranks_config_add_command_work:
		"Ruolo ${selectedRole} aggiunto per il livello ${level}!",
	ranks_config_add_command_warn:
		"# AVVISO ⚠️ Il ruolo ${selectedRole} ha i seguenti permessi sensibili:\n\n${_}",
	ranks_config_remove_no_rank: "Non ci sono ruoli configurati da rimuovere.",
	ranks_config_var_level: "Livello {level}",
	ranks_config_remove_string_menu_desc: "Rimuovi ruolo al livello ${level}",
	ranks_config_remove_string_menu1_placeholder:
		"Seleziona un ruolo da rimuovere",
	ranks_config_remove_awaiting_response:
		"Seleziona il ruolo che desideri rimuovere.",
	ranks_config_remove_command_work:
		"Ruolo per il livello ${levelToRemove} rimosso!",

	// Owner commands
	// /owner, /unowner, /blacklist, /unblacklist

	// /owner
	owner_not_owner:
		"Non sei il proprietario dei progetti di iHorizon. Non puoi usare questo comando.",
	owner_already_owner: "Questo utente è già proprietario!",
	owner_is_now_owner:
		"${memberUsername} è ora proprietario dei progetti di iHorizon.",

	// /unowner
	unowner_not_owner:
		"Non sei il proprietario dei progetti di iHorizon. Non puoi usare questo comando.",
	unowner_cant_unowner_creator:
		"Non è possibile rimuoverlo, è il creatore dei progetti di iHorizon.",
	unowner_command_work: "${memberUsername} non è più proprietario",

	// /blacklist
	blacklist_not_owner:
		"Non sei il proprietario del progetto iHorizon. Non puoi usare questo comando.",
	blacklist_bot_lol: "Non posso inserire me stesso nella lista nera x)",
	blacklist_cant_blacklist_owner:
		"Solo gli sviluppatori di iHorizon possono mettere in blacklist un proprietario del bot.",
	blacklist_command_work:
		"${memberUsername} è stato inserito nella lista nera",
	blacklist_blacklisted_but_can_ban_him:
		"${emoji_No} È stato inserito nella lista nera, non posso bannare questo utente qui, mancano i permessi?",
	blacklist_already_blacklisted: "${memberUsername} è già nella lista nera!",
	blacklist_no_one_blacklist: "${emoji_No} Nessuno trovato nella lista nera!",
	blacklist_var_no_reason: "Nessuna motivazione trovata",
	blacklist_embed_title: "Lista Nera - Pagina ${page}",
	blacklist_command_work_shard:
		"✅ ${username} è stato bannato su **${totalSuccess}** server in tutti gli shard (`{score}`)",

	// /unblacklist
	unblacklist_not_owner:
		"Non sei il proprietario del progetto iHorizon. Non puoi utilizzare questo comando.",
	unblacklist_command_work: "<@${memberId}> non è più nella lista nera",
	unblacklist_not_blacklisted: "<@${memberId}> non era nella lista nera",
	unblacklist_unblacklisted_but_can_unban_him:
		"${emoji_No} È stato rimosso dalla lista nera, ma non è possibile sbloccare questo utente qui. Manca il permesso o è già stato sbloccato?",
	unblacklist_user_is_not_exist: "Non ho potuto trovare l'utente",
	unblacklist_command_work_across_all_shard:
		"✅ ${bannedMemberUsername} è stato sbannato su **${totalSuccess}** server in tutti gli shard (`${score}`)",

	// Invite Manager commands
	// /addinvites, /invites, /leaderboard, /removeinvites

	// /addinvites
	addinvites_confirmation_embed_description:
		"Aggiunti ${amount} inviti per ${user}",
	addinvites_logs_embed_title: "Log di Invite Manager",
	addinvites_logs_embed_description:
		"<@${authorId}> ha aggiunto ${amount} inviti a <@${userId}> !",

	// /invites

	// /leaderboard

	// /removeinvites
	removeinvites_not_admin_embed_description:
		"Devi essere amministratore per utilizzare questo comando!",
	removeinvites_confirmation_embed_description:
		"Rimosse ${amount} inviti per ${user}",
	removeinvites_logs_embed_title: "Log Manager Inviti",
	removeinvites_logs_embed_description:
		"<@${authorId}> ha rimosso ${amount} inviti per <@${userId}>!",

	// /invites reset-all
	resetallinvites_warning_msg:
		"**Sei davvero sicuro di voler eliminare tutti i dati di InviteManager?\nQuesta azione è permanente e non può essere annullata.**\n**Questa azione è distruttiva!!**",
	resetallinvites_yes_button: "Elimina tutto",
	resetallinvites_no_button: "Annulla azione",
	resetallinvites_succes_on_delete: "Eliminato con successo!",
	resetallinvites_logs_embed_title:
		"Log del Invite Manager (AZIONE PERICOLOSA)",
	resetallinvites_logs_embed_desc:
		"${author} ha eliminato tutti i dati di Invite Manager!",

	// Bot commands
	// /about, /help, /kisakay, /links, /say, /shards

	// /links
	links_message: "Clicca sui link qui sotto su di me!",
	links_website: "Il mio sito web",
	links_gitlab: "Il mio GitLab",

	// /about
	about_tagline:
		"Moderazione, protezione, musica, ticket e molto altro: ${botName} si prende cura dei server Discord dal 2020.",
	about_tab_overview: "Panoramica",
	about_tab_system: "Sistema",
	about_tab_latency: "Latenza",
	about_tab_updates: "Aggiornamenti",
	about_servers: "Server",
	about_members: "Membri",
	about_channels: "Canali",
	about_shards: "Shard",
	about_shards_value:
		"${shardCount} (questo server è sullo shard ${shardId})",
	about_created: "Creato",
	about_creator: "Creato da",
	about_library: "Realizzato con",
	about_invite_text:
		"Ti piace ${botName}? Aggiungilo al tuo server, è gratis.",
	about_btn_invite: "Aggiungi a un server",
	about_hoster: "Ospitato da",
	about_cpu: "CPU",
	about_memory: "Memoria",
	about_os: "Sistema operativo",
	about_machine_started: "Macchina avviata",
	about_bot_started: "Bot avviato",
	about_version: "Versione del bot",
	about_bun: "Versione di Bun",
	about_latency_text:
		"Quanto velocemente ${botName} raggiunge Discord e il web, misurato adesso.",
	about_latency_measuring: "Misurazione…",
	about_latency_gateway: "Gateway di Discord",
	about_latency_website: "Sito di iHorizon",
	about_latency_average: "Media",
	about_latency_down: "irraggiungibile",
	about_latency_again: "Misura di nuovo",
	about_updates_text:
		"Ecco gli ultimi cambiamenti e aggiornamenti per iHorizon.",
	about_release: "Versione",
	about_commit: "Ultimo commit",
	about_branch: "Branch",
	about_btn_releases: "Versioni",
	about_btn_commit: "Commit",
	about_btn_changelog: "Changelog (PDF)",
	about_changelog_missing:
		"Non c'è ancora un file di changelog per questa versione.",

	// /kisakay
	kisakay_message:
		"${emoji_Sparkles} Kisakay è sia la mia creatrice che la mia sviluppatrice. È grazie a lei e alla sua tastiera che sono nata. Le sono profondamente grata!✨ ❤️❤️",

	// /andru
	andru_message:
		'Andru è un collaboratore e sviluppatore. "Il tuttofare", gestisce il marketing, la comunità...',

	// /Irisweb
	irisweb_message:
		"😼IrisWeb è il mio secondo sviluppatore/contribuente , IrisWeb x Kisakay ❤️",

	// /help
	help_mod_fields: "Moderazione",
	help_ranks_fields: "Ranghi",
	help_fun_fields: "Divertimento",
	help_utils_fields: "Utility",
	help_giveaway_fields: "Giveaway",
	help_bot_fields: "Bot",
	help_music_fields: "Musica",
	help_backup_fields: "Backup",
	help_guildconf_fields: "Configurazione server",
	help_prof_fields: "Personalizzazione profilo",
	help_economy_fields: "Economia",
	help_owner_fields: "Proprietario",
	help_roler_fields: "Reazione ai ruoli",
	help_invitem_fields: "Gestione inviti",
	help_ticket_fields: "Ticket",
	help_memberc_fields: "Conteggio membri",
	help_newftrs_fields: "Nuova funzione",
	help_mod_dsc:
		"> *Modera il tuo server Discord senza stress con i comandi di iHorizon.*",
	help_ranks_dsc:
		"> *Divertiti a osservare il tuo livello di esperienza per vedere chi è il più attivo nel server!*",
	help_fun_dsc:
		"> *Trovi Discord noioso? Benissimo, questa categoria è fatta apposta per te! iHorizon saprà farti sorridere di nuovo!*",
	help_utils_dsc:
		"> *Hai bisogno di comandi specifici? Utili in determinati casi? Perfetto! Eccoli qui!*",
	help_giveaway_dsc:
		"> *Ti senti generoso? Vuoi offrire qualcosa alla tua comunità? Ecco i miei comandi per aiutarti!*",
	help_bot_dsc:
		"> *Sei curioso e vuoi saperne di più su di me? Questi comandi sono qui apposta!*",
	help_music_dsc:
		"> *Sei più orientato alla musica? Ecco un regalo per te :)*",
	help_backup_dsc: "> *Vuoi un backup rapido del tuo server? Eccomi qui!*",
	help_guildconf_dsc:
		"> *Desideri una configurazione avanzata e facile da impostare? Eccomi qua :)*",
	help_prof_dsc:
		"> *Ti piace curare la tua immagine? Ecco dei comandi per garantirti un profilo magnifico agli occhi degli utenti :)*",
	help_economy_dsc:
		"> *Stai attento al tuo portafoglio? O vuoi semplicemente fare degli acquisti? Sono qui per te :)*",
	help_owner_dsc:
		"> *Questa categoria è riservata ai proprietari e agli amministratori del progetto di iHorizon!*",
	help_roler_dsc:
		"> *Vuoi configurare un ruolo di reazione per il tuo server? Eccomi qui!!*",
	help_invitem_dsc: "> *Vuoi consultare gli inviti di un membro? È qui!*",
	help_ticket_dsc:
		"> *Desideri creare un ticket o utilizzare una delle mie funzioni al suo interno? Certo!*",
	help_memberc_dsc:
		"> *Vuoi configurare delle stanze vocali per il conteggio dei membri? Certamente :smile:*",
	help_newftrs_dsc: "> *Ecco delle nuove funzionalità molto interessanti!*",
	help_not_for_you: "Questa interazione non è per te",
	help_root_tip:
		"Dettagli di un sottocomando (come usarlo, chi può): ${command}",
	help_home_title: "${botName} · Aiuto",
	help_home_intro:
		"Tutti i comandi, divisi per categoria. Scegli una categoria nel menu qui sotto.",
	help_home_stats:
		"${emoji_Pin} ・ **${categoryCount}** categorie di comandi disponibili\n${emoji_Slash_Bot_Badge} ・ **${commandCount}** comandi Slash disponibili",
	help_home_creators: "${emoji_Crown} ・ **Creato da** ${owners}",
	help_home_tip:
		"${emoji_VC_Region} ・ ${botName} è **100% multilingue** ・ ${command}",
	help_search_button: "Cerca un comando",
	help_details_button: "Dettagli",
	help_usage_legend:
		"Le opzioni tra [...] sono obbligatorie, mentre quelle tra <...> sono facoltative.",
	help_protection_fields: "Protezione",
	help_protection_dsc:
		"> *Impedisci agli utenti non autorizzati di compiere determinate azioni al fine di proteggere il server.*",
	help_suggestion_fields: "Suggerimento",
	help_suggestion_dsc:
		"> *Concedi ai tuoi utenti la possibilità di esprimersi, permettendo loro di inviare suggerimenti in un canale dedicato!*",
	help_security_fields: "Sicurezza",
	help_security_dsc:
		"> *Amministra test captcha ai tuoi nuovi membri per garantire l'accesso sicuro al tuo server.*",
	help_schedule_fields: "Programma",
	help_schedule_dsc:
		"> *Crea promemoria con messaggi pre-programmati che il bot ti invierà in un messaggio privato*",
	help_pfps_fields: "PFPS",
	help_pfps_dsc: "> *Invia un avatar utente casuale nel canale!*",
	help_voicedashboard_fields: "VoiceDashboard",
	help_voicedashboard_dsc:
		"> *Crea un canale vocale temporaneo personalizzato con interfaccia!*",
	help_select_menu: "Fai una selezione!",
	help_select_menu_fields_desc: "${commandCount} Comandi",
	help_back_to_menu: "Menu principale",
	help_back_to_menu_desc: "Torna al menu principale",
	help_confession_dsc:
		"> *Lascia che i tuoi membri condividano confessioni anonime, con strumenti di moderazione per mantenere tutto rispettoso.*",
	help_confession_fields: "Confessione",
	help_antispam_dsc:
		"> *Stanco dello spam? Ottimo! iHorizon è qui per moderare lo spam!*",
	help_antispam_fields: "AntiSpam",
	help_stats_fields: "Statistiche utente",
	help_stats_dsc:
		"> *Visualizza il numero di messaggi e l'attività vocale di un utente in una gilda*",
	help_notifier_dsc:
		"> *Ricevi una notifica quando un Youtuber o Streamer pubblica un video!*",
	help_notifier_fields: "Notificatore",
	help_authrestore_fields: "AuthRestore",
	help_authrestore_dsc:
		"> *Verifica del server con oAuth2. Se il tuo server viene attaccato o terminato, puoi recuperare i tuoi vecchi membri con oAuth2!*",
	help_tags_fields: "Tag personalizzati",
	help_tags_dsc:
		"> *Crea messaggi di tag per il tuo server e usali nel tuo server!*",
	help_starboard_dsc:
		"> *Guarda i messaggi più stellati di un server Discord.*",
	help_starboard_fields: "StarBoard",
	help_blogger_dsc:
		"Segui i tuoi feed RSS preferiti e ricevi notifiche quando vengono pubblicati nuovi articoli tramite iHorizon",
	help_blogger_fields: "Blogger",
	help_lastfm_dsc:
		"> *Collega il tuo account Last.fm e fai scrobble automatico delle tracce riprodotte da iHorizon finché rimani nel canale vocale.*",
	help_lastfm_fields: "Scrobbler LastFM",
	help_honeypot_fields: "Honeypot",
	help_honeypot_dsc:
		"> *Configura un canale trappola per individuare gli account compromessi e pulire automaticamente lo spam recente sul tuo server.*",

	// /h
	h_suite: "(Continua)",
	h_suite_desc: "*Continua i comandi della categoria*",
	helpall_no_perms_defined:
		"Nessun permesso personalizzato è definito su questo server, quindi `helpall` è inutile qui — usa invece `${botPrefix}h`.",
	helpall_no_access:
		"Non hai accesso a nessun comando con permessi su questo server.",

	// /say
	say_footer_msg: "\n\nInviato da `/say` da ${author}",

	// /custom
	custom_avatar_reset:
		"Hai deciso di ripristinare l'immagine del profilo del bot sul server. I piè di pagina degli embed torneranno al loro stato predefinito, così come l'immagine del profilo del bot sul server.",
	custom_avatar_set:
		"${emoji_Yes} **Hai deciso di cambiare l'immagine del profilo del bot sul server. I piè di pagina degli embed sono ora modificati, così come l'immagine del profilo del bot sul server.**\n${emoji_Crown} Nuovo valore: `${x}`",
	custom_name_reset:
		"Hai deciso di ripristinare il nome del bot sul server. I piè di pagina degli embed torneranno al loro stato predefinito, così come il nome del bot sul server.",
	custom_name_set:
		"${emoji_Yes} **Hai deciso di cambiare il nome del bot sul server. I piè di pagina degli embed sono ora modificati, così come il nome del bot sul server.**\n${emoji_Crown} Nuovo valore: `${name}`",
	custom_desc_reset:
		"Hai deciso di ripristinare la descrizione del bot sul server. I piè di pagina degli embed torneranno al loro stato predefinito, così come la descrizione del bot sul server.",
	custom_desc_set:
		"${emoji_Yes} **Hai deciso di cambiare la descrizione del bot sul server. I piè di pagina degli embed sono ora modificati, così come la descrizione del bot sul server.**\n${emoji_Crown} Nuovo valore: `${desc}`",
	custom_banner_reset:
		"Hai deciso di ripristinare il banner del bot sul server.",
	custom_banner_set:
		"${emoji_Yes} **Hai deciso di cambiare il banner del bot sul server.**\n${emoji_Crown} Nuovo valore: `${x}`",
	custom_sdk_only:
		"Questo comando è disponibile in produzione solo per i server con l'abbonamento `Custom iHorizon Profile`.",
	custom_sdk_only_title: "Supporta iHorizon con Custom iHorizon Profile",
	custom_sdk_only_description:
		"Il nostro bot è gratuito e open source dal 2022. Abbiamo bisogno di entrate per continuare a gestire, sviluppare e ospitare il bot. I nostri costi operativi sono intorno ai 500 EUR all'anno tra server, boost, domini e licenze.\n\nIl comando `/custom` ti permette di cambiare l'identità di iHorizon nel tuo server modificando avatar, nome, banner e bio. Usandolo, l'identità visiva di iHorizon scompare dal tuo server.\n\nAbbiamo quindi introdotto un abbonamento integrato in Discord al prezzo di 2.99 USD al mese.\n\nAcquistando questo abbonamento, potrai usare questo comando. Consideralo come un bot custom, in stile OWN-IHRZ, ma stabile, pulito e pienamente funzionante.",

	// Fun commands
	// /caracteres, /cats, /hack, /hug, /kiss, /morse, /poll, /question, /slap

	// Fun Var
	fun_var_down_api: "Errore: L'API non è disponibile!",
	fun_var_good_sentence: "Per favore, invia una buona frase!",

	// /cats

	// /duck

	// /panda

	// /fox

	// /dolphin

	// /frog

	// /squirrel

	// /hack
	hack_embed_description:
		"<@${victimId}> è stato hackerato da <@${authorId}> !",

	// /hug

	// /kiss

	// /poll
	poll_not_admin: "Non hai i permessi per farlo!",

	// /question
	question_not_full: "Inserisci una domanda completa con almeno 3 parole!",
	question_s: [
		"Sì.",
		"No.",
		"Non lo so.",
		"Non sono sicuro/a!",
		"Sei pazzo/a!",
		"No grazie.",
		"No.",
		"Sì."
	],
	question_fields_input_embed: ":question:Domanda",
	question_fields_output_embed: ":grey_exclamation:Risposta:",
	question_embed_title: "Domanda: ${authorUsername}",

	// /slap

	// /dogs
	dogs_embed_command_error: "Errore nel recuperare l'immagine del cane.",

	// /love
	love_embed_description:
		"**${user1Username}** + **${user2Username}** = __${randomNumber}%__ di amore 💗",
	love_command_error:
		"Si è verificato un errore durante la creazione dell'immagine",

	// /fun disable
	fun_disable_command_msg:
		"${author}, hai ${action_type} la categoria divertimento!",
	fun_category_disable:
		"Non puoi usare questo comando, la categoria dei comandi divertimento è disabilitata.",

	// /fun gay

	// /fun stench

	// /fun rate

	// /fun caracteres
	fun_caracteres_command_ok: "Per favore, fornisci un testo da trasformare!",
	fun_caracteres_embed_desc:
		"Testo originale: **${inputText}**\n\nScegli uno stile dal menu a tendina qui sotto per trasformare il testo.",
	fun_caracteres_select_menu_placeholder: "Scegli uno stile di carattere...",

	// /fun random dice

	// /fun random heads-tails
	fun_coinflip_result_heads: "Testa",
	fun_coinflip_result_tails: "Croce",

	// /fun random number

	// +transgender

	// Economy commands
	// /addmoney, /balance, /daily, /monthly, /pay, /removemoney, /rob, /weekly, /work

	economy_cooldown_error:
		"Aspetta **${time}** prima di poter eseguire nuovamente questo comando!",

	// /addmoney
	addmoney_not_admin:
		"Non puoi eseguire questo comando perché non hai le autorizzazioni necessarie ADMINISTRATOR",
	addmoney_logs_embed_title: "Registri dell'economia",
	addmoney_logs_embed_description:
		"<@${authorId}> Ha aggiunto ${amountValue} moneta a <@${userId}> !",
	addmoney_command_work:
		"Aggiunti con successo `${amountValue}`$ a <@${userId}>",

	// /balance
	balance_dont_have_wallet: "👛 Non hai un portafoglio... !",
	balance_he_dont_have_wallet:
		"${emoji_Wallet} ${user} non ha un portafoglio... !",
	balance_have_wallet: "👛 Hai ${bal} monete !",
	balance_he_have_wallet: "${emoji_Wallet} ${user} ha ${bal} monete !",
	balance_embed_fields1_name: "Banca",
	balance_embed_fields2_name: "In Saldo",

	// /daily
	daily_cooldown_error:
		"Spiacenti, devi aspettare **${time}** prima di eseguire questo comando!",
	daily_embed_title: "Giornaliero",
	daily_embed_description: "**Ricompensa giornaliera**",
	daily_embed_fields: "Collezionato",

	// /monthly
	monthly_cooldown_error:
		"Spiacenti, devi aspettare **${time}** prima di eseguire questo comando!",
	monthly_embed_title: "Mensile",
	monthly_embed_description: "**Ricompensa Mensile**",
	monthly_embed_fields: "Collezionato",

	// /pay
	pay_negative_number_error: "Non è possibile inviare soldi negativi.",
	pay_dont_have_enought_to_give:
		"Non hai abbastanza soldi nel tuo conto. Riprova.",
	pay_command_work:
		"${authorUsername}, hai inviato con successo ${amount}$ a ${userUsername}.",

	// /removemoney
	removemoney_not_admin:
		"Non puoi eseguire questo comando perché non hai i permessi necessari ADMINISTRATOR",
	removemoney_embed_title: "Soldi Rimossi!",
	removemoney_embed_fields: "Quantità",
	removemoney_embed_second_fields: "Saldo Aggiornato",
	removemoney_logs_embed_description:
		"<@${authorId}> ha rimosso ${amount} monete di <@${userId}> !",
	removemoney_logs_embed_title: "Log Economia",

	// /rob
	rob_cooldown_error:
		"Attendi 50 minuti prima di derubare di nuovo un utente!",
	rob_dont_enought_error: ":x: Devi avere almeno 250$ per derubare qualcuno.",
	rob_him_dont_enought_error:
		":x: ${userUsername} non ha abbastanza soldi da poter essere derubato.",
	rob_embed_description:
		"<@${authorId}> hai derubato <@${userId}> e sei riuscito a scappare con ${random}!",

	// /weekly
	weekly_cooldown_error:
		"Mi dispiace, devi aspettare **${time}** prima di poter eseguire questo comando!",
	weekly_embed_title: "Settimanale",
	weekly_embed_description: "**Ricompensa Settimanale**",
	weekly_embed_fields: "Collezionato",

	// /work
	work_cooldown_error:
		"<@${authorId}>, **Aspetta ${time} minuti prima di rubare di nuovo un altro utente!**",
	work_embed_author: "${authorUsername}, ne è valsa la pena!",
	work_embed_description:
		"${authorUsername}, hai lavorato e guadagnato ${amount}$!",

	// /withdraw
	withdraw_cannot_abuse:
		"${emoji_No} | Non puoi prelevare una quantità maggiore di monete di quelle che hai nella tua banca!",
	withdraw_embed_title: "Prelievo dalla tua banca",
	withdraw_embed_desc:
		"${author}, hai prelevato ${toWithdraw}${emoji_Coin} dal tuo `banca`",
	withdraw_embed_fields1_name: "Banca",

	// /deposit
	deposit_cannot_abuse:
		"${emoji_No} | Non puoi depositare una quantità maggiore di monete di quelle che hai nel tuo portafoglio!",
	deposit_embed_title: "Deposito nella tua banca",
	deposit_embed_desc:
		"${author}, hai depositato ${toDeposit}${emoji_Coin} nel tuo `banca`",
	deposit_embed_fields1_name: "Banca",

	// /leaderboard
	economy_leaderboard_embed_title: "Classifica economica di `${guildName}`",
	economy_leaderboard_embed_fields_value:
		"<@${userId}> - Banca: `${bank}`${emoji_Coin} | Saldo: `${money}`${emoji_Coin}",

	// /economy (money and cooldown commands)
	economy_action_in_progress:
		"${emoji_No} | Il tuo comando economia precedente è ancora in corso, riprova tra un attimo.",

	// /economy disable
	economy_disable_not_admin:
		":x: | Devi essere un amministratore di questo server per eseguire questo comando!",
	economy_disable_already_disable:
		"<@${authorId}>, il Modulo Economia è già **disabilitato**!",
	economy_disable_already_enable:
		"<@${authorId}>, il Modulo Economia è già **abilitato**!",
	economy_disable_set_enable:
		"<@${authorId}>, hai abilitato con successo il Modulo Economia!",
	economy_disable_set_disable:
		"<@${authorId}>, hai disabilitato con successo il Modulo Economia!",
	economy_disable_logs_embed_desc:
		"<@${authorId}> ha impostato lo stato del Modulo Economia a `${state}`!",
	economy_disable_logs_embed_title: "Log Economia",

	// /economy boost-set
	economy_boost_role_not_found:
		"Ruolo non trovato. Devi impostare un prezzo per il ruolo.",
	economy_boost_embed_title: "Sistema Economico - Ruoli Acquistabili",
	economy_boost_embed_desc:
		"Tutti i ruoli acquistabili sono elencati di seguito.",

	// /economy role add
	economy_role_add_no_role: "Non ci sono ruoli acquistabili da eliminare.",
	economy_role_add_max_20_roles:
		"Puoi avere al massimo 20 ruoli acquistabili.",
	economy_role_add_canceled:
		"Il ruolo non è stato aggiunto ai ruoli acquistabili.",
	economy_role_add_prompt_dangerous:
		"Sei sicuro di voler aggiungere questo ruolo ai ruoli acquistabili?\n**Avviso:** Questo ruolo ha permessi pericolosi.\nPermessi: ${stringDangerousPermissions}",

	// /economy shop
	economy_shop_embed_title: "🛍️ Negozio di `${guildName}`",
	economy_shop_embed_desc:
		"Il negozio ti consente di acquistare oggetti/ruoli usando il tuo denaro. Puoi visualizzare i ruoli disponibili per l'acquisto qui sotto.",
	economy_shop_not_available:
		"Il ruolo selezionato non è disponibile per l'acquisto.",
	economy_shop_already_own_role: "Possiedi già questo ruolo.",
	economy_shop_not_enough_money:
		"Non hai abbastanza denaro per acquistare questo ruolo.",
	economy_shop_role_add_failed:
		"Non sono riuscito a darti questo ruolo, quindi non ti è stato addebitato nulla. Chiedi a un admin di verificare che esista ancora e che sia sotto il mio ruolo più alto.",
	economy_shop_role_purchased:
		"Hai acquistato con successo il ruolo **{roleName}** per **${rolePrice}** 💰.",
	economy_shop_unknown_role: "Ruolo sconosciuto",
	economy_shop_not_set:
		"Non ci sono ruoli disponibili per l'acquisto su questo server. Contatta l'amministratore del server per maggiori informazioni.",
	economy_shop_already_owned: "Già posseduto",
	economy_shop_menu_placeholder: "Seleziona un ruolo da acquistare",

	// /economy manage-rewards set-cooldown
	economy_manage_rewards_cooldown_invalid_time:
		"Formato orario non valido. Usa un formato orario valido.",
	economy_manage_rewards_cooldown_command_ok:
		"Il cooldown per ${type} è stato impostato correttamente a ${stime}.",

	// /economy mange-rewards set-money
	economy_manage_rewards_set_money:
		"Il denaro per ${type} è stato impostato correttamente a ${money}.",

	// /economy role list
	economy_role_list_no_buyable_roles:
		"Non ci sono ruoli acquistabili da mostrare.",
	economy_role_list_embed_title: "Sistema Economico - Ruoli Acquistabili",
	economy_role_list_embed_desc:
		"Tutti i ruoli acquistabili sono elencati qui sotto.",

	// /economy economy-ureset
	reset_ueconomy_are_you_sure:
		"**Sei davvero sicuro di voler eliminare tutti i dati dell'economia?\nQuesta azione è permanente e non può essere annullata.**\n**Questa azione è distruttiva!!**",
	reset_ueconomy_logs_embed_title:
		"Log del modulo economia (AZIONE PERICOLOSA)",
	reset_ueconomy_logs_embed_desc:
		"${author} ha eliminato tutti i dati del modulo economia per ${user}!",

	// /economy economy-greset
	reset_geconomy_are_you_sure:
		"**Sei davvero sicuro di voler eliminare tutti i dati dell'economia per TUTTI I MEMBRI DEL SERVER?\nQuesta azione è permanente e non può essere annullata.**\n**Questa azione è distruttiva!!**",
	reset_geconomy_logs_embed_title:
		"Log del modulo economia (AZIONE MOLTO PERICOLOSA)",
	reset_geconomy_logs_embed_desc:
		"${author} ha eliminato tutti i dati del modulo economia per **TUTTI**!",

	// Profil Customisation commands
	// /setprofilage, /setprofildescriptions, /profil

	// /setprofilage
	setprofilage_command_work:
		"**L'età del tuo profilo è stata aggiornata con successo.**",

	// /setprofildescriptions
	setprofildescriptions_command_work:
		"**La tua descrizione è stata aggiornata con successo.**",

	// /profil
	profil_not_description_set: "Descrizione non impostata!",
	profil_unknown: "Sconosciuto",
	profil_embed_title: "${emoji_Pin} __Profilo di ${memberTag}__",
	profil_embed_fields_nickname: "📝 ・ __Nickname__",
	profil_embed_fields_money: "🪙 ・ __Monete__",
	profil_embed_fields_money_value: " __monete__",
	profil_embed_fields_xplevels: "💳 ・ __Livelli XP__",
	profil_embed_fields_xplevels_value: " __livelli XP__",
	profil_embed_fields_age: "🎂 ・ __Età__",
	profil_embed_fields_age_value: " anni",
	profil_embed_fields_gender: "👤 ・ __Genere__",
	profil_embed_fields_pronouns: "📌 ・ __Pronome__",
	profil_embed_fields_birthdate: "🎂 ・ __Data del compleanno__",
	profil_public_card_title:
		"${emoji_Sparkles} La tua scheda profilo pubblica",
	profil_public_card_description:
		"Trasforma il tuo profilo in una scheda da condividere su **discord.wf/@${username}** — la tua bio, i tuoi link e le tue statistiche iHorizon, tutto in una pagina.\n\n**[Richiedi la tua nella dashboard →](https://dash.ihorizon.org/settings/profile)**",

	// /profilo imposta-compleanno
	profil_birthday_month_button_label: "Imposta mese",
	profil_birthday_day_button_label: "Imposta giorno",
	profil_birthday_year_button_label: "Imposta anno",
	profil_birthday_embed_title: "🎂 ・ Imposta il tuo compleanno!",
	profil_birthday_embed_introduction:
		"${emoji_Sparkles} **Come ogni essere umano, hai un compleanno!**${emoji_Sparkles}\n\n${emoji_Crown} ・ Ehi, ${author}\n:tada: ・ Per festeggiarlo, è ora di impostarlo!\n",
	profil_birthday_embed_current_birthday:
		"${emoji_Pin} ・ **Compleanno attuale**: `${birthdayMonth}/${birthdayDay}/${birthdayYear}` (nel formato MM/GG/AAAA)",
	profil_birthday_modal1_title: "Inserisci il tuo anno di nascita",
	profil_birthday_modal1_fields1_label: "Anno",
	profil_birthday_invalid_year: "Anno non valido! Inserisci un anno valido.",
	profil_birthday_year_already_set: "Il tuo anno è già impostato.",
	profil_birthday_year_set: "Il tuo anno è stato impostato!",
	profil_birthday_modal2_title: "Inserisci il tuo mese di nascita",
	profil_birthday_modal2_fields1_label: "Mese",
	profil_birthday_invalid_month: "Mese non valido! Inserisci un mese valido.",
	profil_birthday_month_already_set: "Il tuo mese è già impostato.",
	profil_birthday_month_set: "Il tuo mese è stato impostato!",
	profil_birthday_modal3_title: "Inserisci il tuo giorno di nascita",
	profil_birthday_modal3_fields1_label: "Giorno",
	profil_birthday_invalid_day:
		"Giorno non valido! Inserisci un giorno valido.",
	profil_birthday_day_already_set: "Il tuo giorno è già impostato.",
	profil_birthday_day_set: "Il tuo giorno è stato impostato!",

	// Utils commands
	// /serverinfo, /snipe, /userinfo, /renew

	// /serverinfo

	// /setrankroles
	setrankroles_not_admin:
		"${emoji_No} Non sei un amministratore di questo server. Non puoi eseguire questo comando!",
	setrankroles_already_this_in_db:
		"${emoji_No} I ruoli di classifica sono già presenti nel database di questo server.",
	setrankroles_not_roles_typed:
		"${emoji_No} Non hai specificato nessun ruolo nel tuo comando!",
	setrankroles_logs_embed_description_enable:
		"<@${authorId}> ha impostato il ruolo di classifica su <@&${argsid}>",
	setrankroles_logs_embed_title_enable: "Imposta Ruolo di Classifica",
	setrankroles_logs_embed_description_disable:
		"<@${authorId}> ha eliminato il ruolo di classifica!",
	setrankroles_logs_embed_title_disable: "Imposta Ruolo di Classifica",
	setrankroles_command_work_disable:
		"<@${authorId}>, hai eliminato il ruolo di classifica!",
	setrankroles_command_error:
		"${emoji_No} Si è verificato un errore durante l'esecuzione del comando! Riprova più tardi.",

	// /snipe
	snipe_no_previous_message_deleted:
		"Nessun messaggio eliminato in questo canale!",

	// /userinfo
	userinfo_wait_please: "${emoji_Timer} Attendere prego...",
	userinfo_var_notfound: "`Non trovato`",
	userinfo_button_label: "Profilo utente",

	// /renew
	renew_channel_send_success: "Canale ricreato da ${author}!",
	renew_dont_have_permission:
		":x: Non posso farlo Non ho i permessi necessari!",
	renew_not_administrator:
		":x: **Non sei un amministratore per utilizzare questo comando!**",

	// /renewvc
	renewvc_not_in_voice:
		"${emoji_No} Devi essere connesso a un canale vocale per usare questo comando!",
	renewvc_region_success:
		"${emoji_Yes} La regione vocale di ${targetVc} è stata impostata su automatica!",
	renewvc_dont_have_permission:
		":x: Non posso farlo Non ho i permessi necessari!",

	// /prevnames
	prevnames_undetected: "Nessun dato trovato!",
	prevnames_not_admin:
		"Non hai il permesso `ADMINISTRATOR` per eseguire questo comando!",
	prevnames_data_erased:
		"I tuoi vecchi nomi utente sono stati completamente eliminati su tua richiesta!",
	prevnames_embed_footer_text: "iHorizon | Pagina ${page}/${pageCount}",

	// /blockbot
	blockbot_not_owner: ":x: **¡No eres el propietario del servidor!**",
	blockbot_logs_enable_title: "Registro de BlockBot",
	blockbot_logs_enable_description:
		"${author} (El propietario del servidor) ha __habilitado__ `BlockBot`. ¡Ahora el bot **no** puede ser agregado a este servidor!",
	blockbot_command_work_on_enable:
		"**Has habilitado `BlockBot`**\nAhora el bot **no** puede ser agregado a este servidor!",
	blockbot_command_work_on_disable:
		"**Has deshabilitado `BlockBot`**\nAhora el bot puede ser agregado a este servidor!",
	blockbot_logs_disable_commmand_work: "Registro de BlockBot",
	blockbot_logs_disable_description:
		"${author} (El propietario del servidor) ha __deshabilitado__ `BlockBot`. Ahora el bot puede ser agregado a este servidor!",

	// /banner
	banner_guild_no_banner: "Il server non ha un banner.",
	banner_user_no_banner: "Questo utente non ha un banner.",

	// /massiverole
	massiverole_too_much_member:
		"Troppi membri, non posso farlo a causa di possibili limiti di velocità!",

	// /nickrole
	nickrole_too_much_member:
		"Troppi membri, non posso procedere a causa di un possibile limite di rate!",

	// /emoji
	emoji_send_new_emoji:
		"__Nuovo emoji creato__ con nome **${emojiName}** ! (${emoji})",
	emoji_send_err_emoji:
		"__Errore durante la creazione del nuovo emoji__ con nome **${emojiName}** !",

	// /derank
	derank_msg_failed:
		"Si è verificato un errore durante la rimozione dei ruoli.",
	derank_no_role: "Questo membro non ha ruoli da rimuovere.",

	// /azione sblocca tutto
	action_unban_all_no_banned_members: "Non ci sono membri bannati.",
	action_mass_job_running:
		"Un'azione di massa di questo tipo è già in corso su questo server, attendi che finisca.",
	util_talk_already_active:
		"La modalità talk è già attiva in ${voiceChannel}: disattivala prima.",

	// /azione annulla sblocco

	// /vc
	vc_embed_desc:
		"## Stati Vocali\n`${voiceCount}` membro(i) è nel canale vocale:\n${emoji_iHorizon_Streaming} **=>** ${streaming}\n${emoji_iHorizon_Deaf} **=>** ${deafened}\n${emoji_iHorizon_Mute} **=>** ${muted}\n${emoji_iHorizon_Camera} **=>** ${video}\n## Stati dei Membri\n`${memberCount}` membro(i) sono nella gilda:\n${emoji_DND} **=>** ${dnd}\n${emoji_Online} **=>** ${online}\n${emoji_Idle} **=>** ${idle}\n${emoji_Invisible} **=>** ${offline}\n## Stati dei Boost\n`${boostCount}` boost nella gilda,\n${members}",
	vc_embed_fields_1_name: "・Numero di Membri",
	vc_embed_fields_1_value: "```py\n${memberCount} membri```",
	vc_embed_fields_2_name: "・Numero di Canali",
	vc_embed_fields_2_value:
		"```py\n${textChannelSize} canale(i) di testo\n${voiceChannelSize} canale(i) vocale(i)```",
	vc_embed_short_desc:
		"## Stati Vocali\n`${voiceCount}` membro(i) è nel canale vocale:\n${emoji_iHorizon_Streaming} **=>** ${total_members_vc_streaming}\n${emoji_iHorizon_Deaf} **=>** ${total_members_vc_deaf}\n${emoji_iHorizon_Mute} **=>** ${total_members_vc_mute}\n${emoji_iHorizon_Camera} **=>** ${total_members_vc_video}\n## Stati dei Membri\n`${total_members_size}` membro(i) sono nella gilda:\n${emoji_DND} **=>** ${total_members_states_dnd}\n${emoji_Online} **=>** ${total_members_states_online}\n${emoji_Idle} **=>** ${total_members_states_idle}",

	// /massmove
	massmove_too_much_member:
		"Troppi membri, non posso farlo a causa di un possibile rate limiting!",

	// /all-admins
	all_admins_nobody_admins: "Non c'è nessun amministratore in questo server!",
	all_admins_unrank_button_label: "Declassa tutti",
	all_admins_unrank_not_owner:
		"Solo il proprietario del server può declassare tutti gli amministratori del server",

	// /allbots

	// /addrole
	utils_addrole_highter_or_egal_roles_msg:
		"${emoji_Stop} Non puoi aggiungere un ruolo a un utente che ha un ruolo più alto del tuo...",
	utils_addrole_command_ok:
		"${author} ha aggiunto con successo il ruolo ${role} a ${user}",
	utils_addrole_not_wl:
		"${emoji_No} | Il ruolo che vuoi aggiungere all'utente non è nella whitelist. Un amministratore deve aggiungerlo prima! (usando `/utils wlroles`)",
	utils_addrole_cant_level:
		"L’utente non è admin e vuoi dargli un ruolo da admin? Ma sei serio? Vuoi far saltare il server?",
	utils_addrole_try2brain:
		"Il bot è troppo in basso nella gerarchia dei ruoli. Non posso assegnargli quel ruolo ridicolo.",

	// /delrole
	utils_delrole_highter_or_egal_roles_msg:
		"${emoji_Stop} Non puoi rimuovere un ruolo a un utente che ha un ruolo più alto del tuo...",
	utils_delrole_command_ok:
		"${author} ha rimosso con successo il ruolo ${role} da ${user}",
	utils_delrole_not_wl:
		"${emoji_No} | Il ruolo che vuoi rimuovere dall'utente non è nella whitelist. Un amministratore deve aggiungerlo prima! (usando `/utils wlroles`)",
	utils_delrole_try2brain:
		"Il bot è troppo in basso nella gerarchia dei ruoli. Non posso rimuovere quel ruolo ridicolo.",

	// /utils wlroles
	utils_wlroles_embed_title: "Ruoli nella Whitelist",
	utils_wlroles_embed_desc:
		"Questi sono tutti i ruoli consentiti che possono essere assegnati con i comandi `addrole` e `delrole`!",
	utils_wlRoles_logsEmbed_title: "Modulo Ruoli Whitelist",
	utils_wlRoles_logsEmbed_desc:
		"${author} ha modificato i ruoli della whitelist (per i comandi `addrole` e `delrole`)",
	utils_derogation_already_exists:
		"${emoji_No} La deroga ${role} è già configurata correttamente",
	utils_derogation_created:
		"${emoji_Yes} La deroga ${role} è stata creata. Canali sincronizzati: `${updatedChannels}`. Errori: `${failedChannels}`",
	utils_derogation_resynced:
		"${emoji_Yes} La deroga ${role} esisteva già, ho risincronizzato `${updatedChannels}` canali. Errori: `${failedChannels}`",

	// /utils dm
	utils_dm:
		"${emoji_Yes} Il messaggio è stato inviato con successo a ${targetMember}.",
	utils_dm_cant:
		"${emoji_No} Non sono riuscito a inviare un messaggio a ${targetMember}. Potrebbe aver bloccato i messaggi privati o potrebbe aver bloccato me!",

	// /utils pic-only
	utils_pic_only_embed_title: "Canali Solo Media",
	utils_pic_only_emnbed_desc:
		"Canale in cui sono consentite solo immagini/video. Altri contenuti (come messaggi di testo) sono bloccati dal bot",
	utils_piconly_embed_fields_3_name: "Tempo di timeout",
	utils_piconly_select1_option1_label: "Modifica tempo di timeout",
	utils_piconly_select1_option2_label: "Modifica soglia",
	utils_piconly_modal1_title: "MediaOnly - Configurazione tempo",
	utils_piconly_modal1_fields1_placeholder: "durata del mute",
	utils_piconly_modal1_fields1_label: "Tempo di mute",
	utils_piconly_modal2_title: "MediaOnly - Configurazione soglia",
	utils_piconly_modal2_fields1_placeholder: "soglia prima del mute",
	utils_piconly_modal2_fields1_label: "Soglia",
	utils_piconly_embed_fields2_placeholder:
		"Crea un thread sotto l'immagine/video",
	utils_piconly_var_thread_name: "Thread di {name}",

	// /zip-emojis
	zip_emojis_doesnt_have_perm: "Non hai il permesso di gestire le emoji.",
	zip_emojis_command_work:
		"🎉 Esportazione completata in **${calcTime}**ms! Ecco l'archivio contenente ${emojiCount} emoji.",
	zip_emojis_command_error:
		"Si è verificato un errore durante l'esportazione delle emoji.",

	// /zip-stickers
	zip_stickers_doesnt_have_perm:
		"Non hai il permesso di gestire gli adesivi.",
	zip_stickers_command_work:
		"🎉 Esportazione completata in **${calcTime}**ms! Ecco l'archivio che contiene ${stickerCount} adesivi.",
	zip_stickers_command_error:
		"Si è verificato un errore durante l'esportazione degli adesivi.",

	// +sticker
	sticket_no_sticker:
		"Nessun adesivo trovato nel messaggio a cui hai risposto.",
	sticket_command_work: "L'adesivo `${name}` è stato creato con successo.",
	sticker_command_error:
		"Impossibile creare l'adesivo. Si è verificato un errore: `${errMessage}`.",
	sticket_command_error2: "Rispondi a un messaggio contenente un adesivo.",

	// /util nick-kicker
	util_nick_kicker_embed_desc:
		"Quando un membro si unisce, se il suo nickname contiene una parola specifica, verrà espulso",
	util_nick_kicker_words: "parole",
	util_nick_kicker_select_to_remove: "Seleziona una parola da rimuovere",
	util_nick_kicker_remove_word: "Rimuovi questa parola",
	util_nick_kicker_no_word_to_remove: "Non ci sono parole da rimuovere",
	util_nick_kicker_add_word: "Aggiungi Parola",
	util_nick_kicker_words_max_15: "Non puoi aggiungere più di 15 parole",
	util_nick_kicker_disable: "Disattiva",
	util_nick_kicker_remove_word2: "Rimuovi Parola",
	util_nick_kicker_remove_desc:
		"Rimuovi una parola dall'espulsore di nickname",
	util_nick_kicker_add_desc: "Aggiungi una parola all'espulsore di nickname",
	util_nick_kicker_disable_desc: "Disattiva l'espulsore di nickname",
	util_nick_kicker_enable_desc: "Attiva l'espulsore di nickname",

	// /util wakeup
	util_wakeup_yourself:
		"Fratello, sei scemo o cosa? Non dirmi che stai dormendo sulla tastiera mentre scrivi questo comando ahaha",
	util_wakeup_not_in_vc:
		"Fratello, il bot non clonerà ${userDisplayName} con la stessa foto e lo stesso banner per farti credere che si sia svegliato... Non è nemmeno in vocale lol",
	util_wakeup_command_work: "Cominciamo a svegliare ${user} !",

	// /util talk
	util_talk_not_in_vc:
		"Devi essere in un canale vocale per usare questo comando.",
	util_talk_audit_reason: "Modalità conversazione vocale attivata",
	util_talk_logs_title: "Conversazione Vocale",
	util_talk_logs_description:
		"${author} ha attivato la modalità conversazione in ${voiceChannel} e silenziato ${mutedCount} membro(i). ${skippedCount} membro(i) sono stati ignorati.",
	util_talk_command_work:
		"La modalità conversazione è ora attiva in ${voiceChannel}. ${mutedCount} membro(i) sono stati silenziati e ${skippedCount} membro(i) sono stati ignorati.",

	// /util untalk
	util_untalk_nothing_active:
		"Non c'è alcuna modalità conversazione attiva per questo server.",
	util_untalk_audit_reason: "Modalità conversazione vocale disattivata",
	util_untalk_logs_title: "Disattiva Conversazione Vocale",
	util_untalk_logs_description:
		"${author} ha disattivato la modalità conversazione in ${voiceChannel} e riattivato ${unmutedCount} membro(i).",
	util_untalk_command_work:
		"La modalità conversazione è stata disattivata in ${voiceChannel}. ${unmutedCount} membro(i) sono stati riattivati.",

	// /util freeze
	util_freeze_logs_title: "Congelamento Vocale",
	util_freeze_logs_description:
		"${author} ha congelato l'accesso a ${voiceChannel}.",
	util_freeze_command_work:
		"Il canale vocale ${voiceChannel} è ora congelato.",

	// /util wlvc
	util_wlvc_no_member:
		"Devi specificare un membro autorizzato nel canale vocale congelato.",
	util_wlvc_no_freeze:
		"Non esiste alcun canale vocale congelato attivo in questo server.",
	util_wlvc_logs_title: "Autorizzazione Congelamento Vocale",
	util_wlvc_logs_description:
		"${author} ha autorizzato ${member} a unirsi al canale vocale congelato.",
	util_wlvc_command_work:
		"${member} ora può unirsi al canale vocale congelato.",
	util_wlvc_list_title: "Whitelist del blocco vocale",
	util_wlvc_list_desc:
		"Membri che possono ancora parlare in ${channel} durante il blocco.",
	util_wlvc_list_by: "Bloccato da",
	util_wlvc_list_count: "Autorizzati",
	util_wlvc_list_empty:
		"Ancora nessuno: aggiungi qualcuno con `wlvc @membro`, rimuovilo con `unwlvc @membro`.",

	// /util unwlvc
	util_unwlvc_no_member:
		"Devi specificare un membro da rimuovere dalla whitelist del canale vocale congelato.",
	util_unwlvc_no_freeze:
		"Non esiste alcun canale vocale congelato attivo in questo server.",
	util_unwlvc_not_whitelisted:
		"${member} non è autorizzato nel canale vocale congelato.",
	util_unwlvc_logs_title: "Rimuovi Autorizzazione Congelamento Vocale",
	util_unwlvc_logs_description:
		"${author} ha rimosso ${member} dalla whitelist del canale vocale congelato.",
	util_unwlvc_command_work:
		"${member} non può più unirsi al canale vocale congelato.",

	// /util unfreeze
	util_unfreeze_no_freeze:
		"Non esiste alcun canale vocale congelato attivo in questo server.",
	util_unfreeze_logs_title: "Scongelamento Vocale",
	util_unfreeze_logs_description:
		"${author} ha rimosso il congelamento vocale attivo.",
	util_unfreeze_command_work: "Il canale vocale non è più congelato.",

	// /util leash
	util_leash_too_naugthy:
		"Piccolo birichino, non puoi mettere più di ${max} persone al guinzaglio :D",
	util_leah_already_owned:
		"Piccolo birichino, possiedi già queste piccole meraviglie :smirk:",
	util_leash_confirm_message:
		"${emoji_No} | Il membro che vuoi mettere al guinzaglio non è in un canale vocale!\n${emoji_Warning_Icon} | Sei sicuro di voler procedere con questa azione?",
	util_leash_canceled_leash:
		"${emoji_Yes} | Configurazione del guinzaglio annullata",
	util_leash_confirmed_leash:
		"${emoji_Yes} | Hai messo al guinzaglio con successo l'utente in questo server :smirk:",

	// /util unleash
	util_unleash_not_in_leash:
		"${emoji_No} | Questo utente non è sotto il tuo controllo!",
	util_unleash_command_ok:
		"${emoji_Yes} | Hai liberato con successo l'utente in questo server :)",

	// /utilss leashlist
	util_leashlist_no_data:
		"${emoji_No} | Non c'è nessun guinzaglio attivo in questo server.",
	util_leashlist_embed_title: "Guinzagli attivi",

	// /util lockname, /util unlockname
	util_lockname_not_in_guild: "${emoji_No} | Questo membro non è nel server!",
	util_lockname_not_manageable:
		"${emoji_No} | Non ho il permesso di gestire il soprannome di questo membro!",
	util_lockname_already_locked:
		"${emoji_No} | Il soprannome di questo membro è già bloccato!",
	util_lockname_success:
		"${emoji_Yes} | Il soprannome di ${member} è ora bloccato su **${nick}**!",
	util_lockname_success_reset:
		"${emoji_Yes} | Il soprannome di ${member} è ora bloccato!",
	util_unlockname_not_locked:
		"${emoji_No} | Il soprannome di questo membro non è bloccato!",
	util_unlockname_success:
		"${emoji_Yes} | Il soprannome di ${member} è stato sbloccato!",
	util_lockname_logs_embed_title: "Log blocco soprannomi",
	util_lockname_logs_embed_description:
		"<@${authorId}> ha bloccato il soprannome di <@${memberId}>",
	util_unlockname_logs_embed_description:
		"<@${authorId}> ha sbloccato il soprannome di <@${memberId}>",

	util_locknamelist_empty:
		"${emoji_No} | Nessun soprannome bloccato su questo server! `/utilss lockname` per crearne uno.",
	util_locknamelist_embed_title: "Soprannomi bloccati",

	// /util autorenew
	util_autorenew_time_too_short:
		"Il tempo tra un rinnovo del canale deve essere superiore a 1 minuto",
	util_autorenew_time_too_long:
		"Il tempo tra un rinnovo del canale deve essere inferiore a 30 giorni",
	util_autorenew_command_ok:
		"${emoji_Yes} Ora, il canale ${channel} verrà automaticamente eliminato-creato (rinnovato) ogni ${time}!\nPer interrompere il rinnovo del canale, eliminalo semplicemente tu stesso.",
	event_autorenew_channel_renewed: "AutoRenew ha rinnovato il canale!",
	event_autorenew_channel_warning:
		"Il modulo AutoRenew è configurato per rinnovare questo canale. Prossimo rinnovo in ${time}.",

	// /util where
	var_video: "Video",
	var_whereis: "Dov'è",
	util_not_in_vc: "I membri non sono in un canale vocale",

	// /util allwebhooks
	util_no_webhooks: "Non ci sono webhook in questo server.",
	util_allwebhooks_embed_title: "Tutti i webhook",
	util_allwebhooks_deleting: "Eliminando tutti i webhook...",
	util_allwebhooks_deleted: "**`${u}`** webhook(s) eliminato(i)!",

	// /util unzip-emojis
	util_unzip_emojis_command_work:
		"🎉 Decompressione completata in ${calcTime}ms! Ho creato ${emojiCount} emoji nel server.",
	util_unzip_emojis_command_error:
		"Si è verificato un errore durante la decompressione delle emoji.",
	util_unzip_emojis_command_no_file: "Allega un file zip contenente emoji.",

	// /util vkick
	vkick_member_not_in_guild: "Il membro non è nella gilda.",
	vkick_not_in_vc: "Il membro non è in un canale vocale.",
	vkick_not_admin_kick:
		"Non puoi disconnettere un amministratore da un canale vocale.",
	vkick_logEmbed_title: "Espulsione Vocale",
	vkick_logEmbed_desc:
		"${author} ha disconnesso ${member} dal canale vocale ${voiceChannel}.",
	vkick_command_work:
		"${author}, hai disconnesso con successo ${member} da ${voiceChannel}.",

	// /util sync
	util_sync_embed_description_0:
		"Tutti i canali nella categoria hanno già permessi sincronizzati.",

	// /util securewebhook
	util_securewebhook_action_create: "URL Webhook Discord non valido",
	util_securewebhook_action_create_error:
		"Errore durante la creazione del webhook: `${status}`",
	util_securewebhook_action_create_ok:
		"Webhook creato con successo\n> URL: ${url}\n> Utilizzo: ${use}",
	util_securewebhook_action_delete_any: "Non hai nessun webhook",
	util_securewebhook_action_delete_not_owner:
		"Non sei il proprietario di questo webhook",
	util_securewebhook_action_delete_error:
		"Errore durante l'eliminazione del webhook",
	util_securewebhook_actiom_list_ok: ":star: __**I tuoi webhook**__:\n",

	// /util admin-roles
	admin_roles_nobody_roles:
		"Non esiste alcun ruolo amministratore in questo server!",
	admin_roles_remove_button_label: "Rimuovi admin da tutti",
	admin_roles_remove_not_owner: "Non sei il proprietario del server!",

	// /util rolelimit
	util_rolelimit_bad_opt:
		"${emoji_No} | Le opzioni fornite non sono valide. Per favore, controlla l'input.",
	util_rolelimit_good:
		"${emoji_Crown} | Ruolo: ${role} | Membri massimi: ${limit_count}\n- I nuovi utenti non potranno ricevere questo ruolo se già ${limit_count} utenti lo possiedono.",

	// /util inviteinfo
	util_inviteinfo_not_valid_invite:
		"Questo invito `discord_invite` non è valido!",

	// /util cooldown
	util_cooldown_command_ok:
		"La modalità lenta del canale è stata impostata a ${duration_in_string}.",

	// /util role-members
	util_role_members_no_one: "Non c'è nessuno con quel ruolo sul server",

	// /util vanity-generator
	util_vanity_generator_invalid_code:
		"Il codice URL Vanity `${VanityCode}` non è valido. La stringa deve essere alfanumerica e può includere trattini tra le parole. La lunghezza massima è di 32 caratteri. I trattini non possono essere all'inizio o alla fine della stringa.",
	util_vanity_generator_already_claimed:
		"Il codice URL Vanity è già stato preso! Scegline un altro.",
	util_vanity_generator_command_err:
		"Si è verificato un errore durante la creazione del codice vanity. Riprova più tardi.",

	// +top
	utils_top_no_message: "Nessun messaggio trovato in questo canale",
	utils_top_command_ok:
		"Il primo messaggio in questo canale si trova [qui](${link})",

	// +bringall
	bringall_no_from_channel: "Specifica un canale vocale di origine.",
	bringall_invalid_category: "Specifica una categoria valida.",
	bringall_no_voice_channels:
		"La categoria specificata non contiene canali vocali.",
	bringall_no_members: "Non ci sono membri nel canale vocale di origine.",

	// /util move
	util_move_not_in_vc:
		"Il membro che vuoi spostare non è connesso a nessun canale vocale",
	util_move_impossible_to_move_admin:
		"Il membro che vuoi spostare è amministratore e tu non lo sei.",
	util_move_command_ok: "${member} è ora in ${channel}",

	// Guild Config commands
	// /blockpub, /guildprofil, /setchannels, /setjoindm, /setjoinmessage, /setjoinroles, /setleavemessage, /setup

	// /blockpub
	blockpub_not_admin: ":x: | Devi essere un amministratore di questo server!",
	blockpub_now_enable:
		"📌 | L'antipub è ora attivo (funziona per tutti tranne gli amministratori)",
	blockpub_now_disable: "📌 | L'antipub è ora disattivato!",

	// /guildprofil
	guildprofil_not_admin:
		":x: | Devi essere un amministratore di questo server!",
	guildprofil_not_set_reactionrole: "Non impostato!",
	guildprofil_set_reactionrole:
		"ID Messaggio: ${i} -> ${emoji} dà il ruolo <@&${rolesID}>.\n",
	guildprofil_not_set_ticketFetched: "Non impostato!",
	guildprofil_set_ticketFetched: "",
	guildprofil_not_set_punishPub: "Non impostato!",
	guildprofil_set_punishPub:
		"${punishementType}: massimo: ${amountMax} flags.",
	guildprofil_not_set_supportConfig: "Non impostato!",
	guildprofil_set_supportConfig:
		"${input} nella bio dà il ruolo <@&${rolesId}>.",
	guildprofil_not_set_setchannelsjoin: "Non impostato!",
	guildprofil_set_setchannelsjoin: "",
	guildprofil_not_set_setchannelsleave: "Non impostato!",
	guildprofil_set_setchannelsleave: "",
	guildprofil_not_set_joinmessage: "Non impostato!",
	guildprofil_set_joinmessage: "",
	guildprofil_not_set_leavemessage: "Non impostato!",
	guildprofil_set_leavemessage: "",
	guildprofil_not_set_joinroles: "Non impostato!",
	guildprofil_set_joinroles: "",
	guildprofil_not_set_joinDmMessage: "Non impostato!",
	guildprofil_set_joinDmMessage: "",
	guildprofil_not_set_blockpub: "Disattivato",
	guildprofil_set_blockpub: "Attivato",
	guildprofil_embed_description: "Configurazione server: ${guildName} !",
	guildprofil_embed_fields_joinmessage: "Messaggio di Benvenuto",
	guildprofil_embed_fields_leavemessage: "Messaggio di Addio",
	guildprofil_embed_fields_setchannelsjoin: "Canale Benvenuto",
	guildprofil_embed_fields_setchannelsleave: "Canale Addio",
	guildprofil_embed_fields_joinroles: "Ruolo di Benvenuto",
	guildprofil_embed_fields_joinDmMessage: "DM di Benvenuto",
	guildprofil_embed_fields_blockpub: "Blocco Pubblicità",
	guildprofil_embed_fields_punishPub: "Punizione Pubblicità",
	guildprofil_embed_fields_supportConfig: "Supporto",
	guildprofil_embed_fields_ticketFetched: "Ticket",
	guildprofil_embed_fields_reactionrole: "Reaction Role",
	guildprofil_not_logs_set: "Nessun Canale Log Impostato",
	guildprofil_blockbot_on: "Blocco Bot Abilitato",
	guildprofil_blockbot_off: "Blocco Bot Disabilitato",
	guildprofil_disable_xp: "Messaggio Disabilitato",
	guildprofil_enable_xp: "Messaggio Abilitato",
	guildprofil_another_enable_xp:
		"Messaggio Abilitato per l'invio in <#${xpChannels}>",
	guildprofil_embed_fields_blockbot: "Blocco Bot",
	guildprofil_embed_fields_logs: "Log",
	guildprofil_embed_fields_ranks: "Gradi",

	// /setchannels
	setchannels_not_admin:
		":x: | Devi essere un amministratore di questo server per richiedere questo comando!",
	setchannels_not_specified_args:
		"Devi specificare un canale valido per il tuo modulo.",
	setchannels_already_this_channel_on_join:
		"Il modulo è già configurato con questi canali!",
	setchannels_confirmation_message_on_join:
		"Canale di ingresso impostato qui! :tada:",
	setchannels_command_error_on_join:
		"Errore: autorizzazioni mancanti o canale inesistente",
	setchannels_command_work_on_join:
		"Hai impostato con successo il modulo di ingresso al canale <#${argsidId}>",
	setchannels_logs_embed_title_on_join: "Registri del canale impostati",
	setchannels_logs_embed_description_on_join:
		"<@${authorId}> ha impostato il modulo di ingresso al canale: <#${argsidId}>",
	setchannels_already_this_channel_on_leave:
		"Il modulo è già configurato con questi canali!",
	setchannels_confirmation_message_on_leave:
		"Canale di uscita impostato qui! :tada:",
	setchannels_command_error_on_leave:
		"Errore: autorizzazioni mancanti o canale inesistente",
	setchannels_command_work_on_leave:
		"Hai impostato con successo il modulo di uscita al canale <#${argsidId}>",
	setchannels_logs_embed_title_on_leave: "Registri del canale impostati",
	setchannels_logs_embed_description_on_leave:
		"<@${authorId}> ha impostato il modulo di uscita al canale: <#${argsidId}>",
	setchannels_already_on_off:
		"Il canale di ingresso e uscita è già disabilitato",
	setchannels_command_work_on_off:
		"Hai disabilitato con successo il canale di ingresso e uscita!",
	setchannels_logs_embed_title_on_off: "Registri del canale impostati",
	setchannels_logs_embed_description_on_off:
		"<@${authorId}> ha eliminato tutte le configurazioni dei canali di ingresso e uscita!",
	setchannels_button_join: "Cambia canale di ingresso",
	setchannels_button_leave: "Cambia canale di uscita",
	setchannels_button_delete: "Elimina configurazione",
	setchannels_embed_fields_value_join: "Canale di ingresso",
	setchannels_embed_fields_value_leave: "Canale di uscita",
	setchannels_not_a_text_channel:
		"${emoji_Warning_Icon} Il canale specificato non è un canale di testo!",
	setchannels_which_channel:
		"<@${authorId}>, Quale canale desideri installare?",
	setchannels_title_embed_panel:
		"Pannello di configurazione per i canali della configurazione della gilda",

	// /setjoindm
	setjoindm_not_admin:
		":x: | Devi essere un amministratore di questo server per richiedere questo comando!",
	setjoindm_logs_embed_title_on_enable:
		"Registri di impostazione messaggio di benvenuto",
	setjoindm_logs_embed_description_on_enable:
		"<@${authorId}> ha impostato il messaggio di benvenuto!",
	setjoindm_not_specified_args_on_enable:
		"Devi specificare un messaggio valido per il tuo messaggio di benvenuto.",
	setjoindm_confirmation_message_on_enable:
		"Hai impostato con successo il messaggio di benvenuto su: ```${dm_msg}``` e lo hai abilitato!",
	setjoindm_command_error_on_enable:
		"Errore: permessi mancanti o il canale non esiste",
	setjoindm_logs_embed_title_on_disable:
		"Registri di impostazione messaggio di benvenuto",
	setjoindm_logs_embed_description_on_disable:
		"<@${authorId}> ha disabilitato il messaggio di benvenuto!",
	setjoindm_confirmation_message_on_disable:
		"Hai disabilitato con successo il messaggio di benvenuto!",
	setjoindm_command_error_on_disable:
		"Errore: permessi mancanti o il canale non esiste",
	setjoindm_already_disable: "Il messaggio di benvenuto è già disabilitato!",
	setjoindm_not_setup_ls:
		"Non è stato impostato alcun messaggio di benvenuto qui!",
	setjoindm_command_work_ls: "Il messaggio di benvenuto è: \n${already_off}",
	setjoindm_help_embed_title:
		"Guida per impostare il messaggio di unione DM!",
	setjoindm_help_embed_desc:
		"{memberUsername} => Il nome utente del membro\n{memberMention} => Menziona il membro\n{memberCount} => Numero di membri nella gilda\n{guildName} => Nome della gilda\n{createdAt} => Data di creazione dell'account in gg/mm/aaaa\n{accountCreationTimestamp} => Il timestamp della data di creazione dell'account",
	setjoindm_buttom_set_name: "Imposta Messaggio",
	setjoindm_buttom_delete_name: "Elimina Messaggio DM",
	setjoindm_awaiting_response:
		"Scrivi il nuovo messaggio personalizzato di unione DM nel canale.",

	// /setjoinmessage
	setjoinmessage_not_admin:
		":x: | Devi essere un amministratore di questo server per richiedere questo comando per i canali di benvenuto!",
	setjoinmessage_help_embed_title: "Aiuto per setjoinmessage!",
	setjoinmessage_help_embed_description:
		"/setjoinmessage <Power on /Power off/Mostra il messaggio impostato> <messaggio di benvenuto>",
	setjoinmessage_help_embed_fields_name: "Come usarlo?",
	setjoinmessage_help_embed_fields_value:
		"Usa /setjoinmessage <Power on /Power off/Mostra il messaggio impostato> <messaggio>\n{user} = Nome utente del membro\n{membercount} = Conteggio membri del server\n{createdat} = Data di creazione dell'account del membro\n{guild} = Il nome del server\n{inviter} = Nome utente e discriminante dell'invitante\n{invites} = Il numero di inviti dell'invitante",
	setjoinmessage_logs_embed_title_on_enable: "Log di setjoinmessage",
	setjoinmessage_logs_embed_description_on_enable:
		"<@${authorId}> ha impostato il messaggio di benvenuto!",
	setjoinmessage_command_work_on_enable:
		"${emoji_GreenTick}  | Messaggio di benvenuto personalizzato impostato con successo.",
	setjoinmessage_logs_embed_title_on_disable: "Log di setjoinmessage",
	setjoinmessage_logs_embed_description_on_disable:
		"<@${authorId}> ha eliminato il messaggio di benvenuto!",
	setjoinmessage_command_work_on_disable:
		"${emoji_Yes} | Messaggio di benvenuto personalizzato eliminato con successo.",
	setjoinmessage_command_work_ls: "Il messaggio di benvenuto impostato è:",
	setjoinmessage_help_embed_fields_custom_name: "Messaggio Personalizzato",
	setjoinmessage_help_embed_fields_custom_name_empy: "Non impostato!",
	setjoinmessage_help_embed_fields_default_name_empy: "Messaggio Predefinito",
	setjoinmessage_help_embed_desc:
		"{memberUsername} => Il nome utente del membro\n{memberMention} => Menziona il membro\n{inviterUsername} => Il nome utente dell'invitante\n{inviterMention} => Menziona l'invitante\n{memberCount} => Numero di membri nella gilda\n{invitesCount} => Numero di inviti dell'invitante\n{guildName} => Il nome della gilda\n{createdAt} => Data di creazione dell'account in gg/mm/aaaa\n{accountCreationTimestamp} => Timestamp della data di creazione dell'account",
	setjoinmessage_button_set_name: "Imposta messaggio",
	setjoinmessage_buttom_del_name: "Messaggio predefinito",
	setjoinmessage_awaiting_response: "Scrivi il nuovo messaggio di benvenuto.",
	setjoinmessage_image_default_text:
		"Benvenuto {memberUsername} su {guildName}<br>Ora siamo {memberCount} nel server",
	setjoinmessage_change_image_button_title: "Cambia Immagine",
	setjoinmessage_default_image_button_title: "Immagine Predefinita",
	setjoinmessage_var_enable_image: "Abilita Immagine",
	setjoinmessage_var_disable_image: "Elimina Immagine",
	setjoinmessage_var_image_card: "Carta del Messaggio di Benvenuto",
	setjoinmessage_change_image_propreties_background: "Cambia Sfondo",
	setjoinmessage_change_image_propreties_frame_color:
		"Cambia Colore del Bordo Rotondo",
	setjoinmessage_change_image_propreties_text_colour:
		"Cambia Colore del Testo",
	setjoinmessage_change_image_propreties_text_message:
		"Cambia Messaggio di Testo",
	setjoinmessage_change_image_propreties_text_size:
		"Cambia Dimensione del Testo",
	setjoinmessage_change_image_propreties_avatar_size:
		"Cambia Dimensione dell'Avatar",
	setjoinmessage_modal_fields_background_url: "URL dell'immagine di sfondo",
	setjoinmessage_change_image_menu_frame_color_profil:
		"Basato sul colore del profilo utente",
	setjoinmessage_change_image_menu_frame_status_profil:
		"Basato sullo stato dell'utente",
	setjoinmessage_modal_fields_hex_color: "colore www.color-hex.com",
	setjoinmessage_modal_fields_message: "messaggio che vuoi",
	setjoinmessage_var_text_size: "Dimensione del Testo: ",
	setjoinmessage_var_avatar_size: "Dimensione dell'Avatar: ",
	setjoinmessage_change_image_invalid_url:
		"URL dell'immagine non valida. Prova con un altro fornitore di immagini.",

	// /setjoinroles
	setjoinroles_var_none: "Nessuno",
	setjoinroles_var_perm_admin: "Amministratore",
	setjoinroles_var_perm_manage_guild: "Gestisci il server",
	setjoinroles_var_perm_manage_role: "Gestisci i ruoli",
	setjoinroles_var_perm_use_mention: "Usa @everyone @here e menziona i ruoli",
	setjoinroles_var_perm_ban_members: "Bandisci membri",
	setjoinroles_var_perm_kick_members: "Espelli membri",
	setjoinroles_var_perm_manage_webhooks: "Gestisci i webhooks",
	setjoinroles_var_perm_manage_channels: "Gestisci i canali",
	setjoinroles_var_perm_manage_expression:
		"Gestisci emoji, adesivi e soundboard",
	setjoinroles_var_perm_view_monetization_analytics:
		"Visualizza la monetizzazione e le analisi del creatore",
	setjoinroles_var_perm_issue: "Non ho il permesso di gestire i ruoli.",
	setjoinroles_var_timesup: "Tempo scaduto per la selezione del ruolo.",
	setjoinroles_warn_dangerous_perm:
		"I seguenti ruoli hanno permessi pericolosi. Vuoi davvero assegnarli?",
	setjoinroles_warn_title: "Attenzione!",
	setjoinroles_timesup_button: "Tempo scaduto!",
	setjoinroles_action_canceled: "Azione annullata",
	setjoinroles_too_highter_roles:
		"I seguenti ruoli hanno una posizione più alta rispetto alla mia.",
	setjoinroles_not_admin:
		":x: | Devi essere un amministratore di questo server per utilizzare questo comando!",
	setjoinroles_help_embed_title: "Modulo ruoli di ingresso",
	setjoinroles_help_embed_description:
		"Ecco tutti i ruoli che do al nuovo membro.",
	setjoinroles_help_embed_fields_1_name: "Tutti i ruoli registrati",
	setjoinroles_logs_embed_title_on_enable: "Registri dei ruoli di ingresso",
	setjoinroles_logs_embed_description_on_enable:
		"<@${authorId}> ha impostato i ruoli di ingresso!",
	setjoinroles_already_on_enable:
		"I ruoli di ingresso sono già configurati con questo ruolo!",

	// /welcomer
	welcomer_panel_title: "Benvenuto",
	welcomer_section_placeholder: "Scegli cosa configurare",
	welcomer_section_channels: "Canali",
	welcomer_embed_label: "Embed personalizzato",
	welcomer_text_label: "Testo",
	welcomer_embed_set_button: "Imposta embed",
	welcomer_embed_remove_button: "Rimuovi embed",
	welcomer_embed_modal_title: "Imposta un embed personalizzato",
	welcomer_embed_modal_label: "ID dell'embed (dal creatore di embed)",
	welcomer_embed_not_found:
		"Nessun embed salvato trovato con l'ID `${embed_id}`. Creane prima uno con il creatore di embed.",
	welcomer_embed_set_ok:
		"L'embed personalizzato `${embed_id}` verrà ora inviato per questo evento. Variabili come {memberMention} vengono sostituite automaticamente.",
	welcomer_embed_removed_ok:
		"Embed personalizzato rimosso. Torna alla scheda predefinita.",
	welcomer_text_enable_button: "Attiva testo",
	welcomer_text_disable_button: "Disattiva testo",
	welcomer_components_enable_button: "Attiva Components",
	welcomer_components_disable_button: "Disattiva Components",
	welcomer_render_mode_label: "Modalità di visualizzazione",
	welcomer_render_mode_components: "Components (scheda)",
	welcomer_render_mode_simple: "Messaggio semplice",

	// /setleavemessage
	setleavemessage_not_admin:
		":x: | Devi essere un amministratore di questo server per richiedere i comandi dei canali di benvenuto!",
	setleavemessage_help_embed_title: "/setleavemessage Aiuto!",
	setleavemessage_help_embed_description:
		"/setleavemessage <Accendi /Spegni/Mostra il messaggio impostato> <messaggio di uscita>",
	setleavemessage_help_embed_fields_name: "come si usa?",
	setleavemessage_help_embed_fields_value:
		"Usa /setleavemessage <Accendi /Spegni/Mostra il messaggio impostato> <messaggio>\n{user} = Nome utente del membro\n{membercount} = numero di membri del server\n{guild} = Nome del server",
	setleavemessage_logs_embed_title_on_enable: "SetLeaveMessage Logs",
	setleavemessage_logs_embed_description_on_enable:
		"<@${authorId}> ha impostato il messaggio di uscita!",
	setleavemessage_command_work_on_enable:
		"${emoji_Yes} | Messaggio di uscita personalizzato impostato con successo.",
	setleavemessage_logs_embed_title_on_disable: "SetLeaveMessage Logs",
	setleavemessage_logs_embed_description_on_disable:
		"<@${authorId}> ha eliminato il messaggio di uscita!",
	setleavemessage_command_work_on_disable:
		"${emoji_Yes} | Messaggio di uscita personalizzato eliminato con successo.",
	setleavemessage_command_work_ls: "Il messaggio di uscita è:",
	setleavemessage_awaiting_response: "Scrivi il nuovo messaggio di congedo.",

	// /setup
	setup_not_admin: ":x: | Devi essere un amministratore di questo server!",
	setup_command_work:
		"${emoji_Yes} | Canali di setup configurati con successo.",
	setup_command_error:
		"Il bot ha già configurato i canali di log! Oppure il bot non ha le autorizzazioni necessarie...",

	// /setlogschannel
	setlogschannel_not_admin:
		":x: | Devi essere un amministratore di questo server per utilizzare questo comando!",
	setlogschannel_not_specified_args:
		"Devi specificare un canale valido per il tuo modulo.",
	setlogschannel_confirmation_message:
		"${emoji_Yes} | Ora è stato impostato il canale per `${typeOfLogs}`, configurato da <@${authorId}> !",
	setlogschannel_already_this_channel:
		"Questo server ha già questo canale per i log!",
	setlogschannel_already_deleted:
		"Questo server non ha più il canale `SERVER_LOGS`!",
	setlogschannel_command_error: "Errore durante l'esecuzione del comando?",
	setlogschannel_command_work:
		"Hai configurato correttamente `${typeOfLogs}` in <#${argsidId}> !",
	setlogschannel_utils_command_work:
		"Hai configurato correttamente `${typeOfLogs}` in ${argsidId} !",
	setlogschannel_command_work_on_delete:
		"Hai eliminato correttamente tutti i `SERVER_LOGS` in **${guildName}**",
	setlogschannel_logs_embed_title: "Impostazione ServerLogs",
	setlogschannel_logs_embed_description_on_enable:
		"<@${authorId}> ha impostato `${typeOfLogs}` su <#${argsidId}>",
	setlogschannel_logs_embed_title_on_off: "Impostazione ServerLogs",
	setlogschannel_logs_embed_description_on_off:
		"<@${authorId}> ha eliminato tutti i `SERVER_LOGS` nel server!",
	setlogschannel_var_roles: "Log dei ruoli",
	setlogschannel_var_mods: "Log di moderazione",
	setlogschannel_var_voice: "Log vocali",
	setlogschannel_var_msg: "Log dei messaggi",
	setlogschannel_var_boost: "Log degli Boost",
	setlogschannel_var_tickets: "Log dei Ticket",
	setlogschannel_var_antispam: "Registri AntiSpam",
	setlogschannel_var_channel: "Registri del canale",
	setlogschannel_var_confession: "Registri delle confessioni",
	setlogschannel_all_already_exist:
		"Tutti i canali di log sono già configurati!",
	setlogschannel_bot_missing_channel_permissions:
		"${emoji_No} | Non posso inviare log in ${channel}, mi mancano questi permessi lì: ${permissions}.",
	setlogschannel_bot_missing_permissions:
		"${emoji_No} | Non posso creare i canali di log, mi mancano questi permessi: ${permissions}.",
	setlogschannel_var_economy: "Registri economia",
	logs_forum_post_intro:
		"Questo post riceve i **${logType}** del server. iHorizon scrive qui ogni nuovo log.",

	// /join-ghostping add
	joinghostping_add_already_set: "Il canale ${channel} è già impostato!",
	joinghostping_add_sent_to_channel:
		"Da ora in poi, quando un membro si unisce al server, invierò un messaggio fantasma **qui**.",
	joinghostping_add_ok_embed_title: "Modulo Join GhostPing",
	joinghostping_add_ok_embed_desc:
		"Ora invierò un messaggio fantasma in questo canale ogni volta che un membro si unisce al server!",
	joinghostping_add_ok_embed_fields_name: "Tutti i canali registrati",
	joinghostping_add_logs_embed_title: "Log di Join GhostPing",
	joinghostping_add_logs_embed_desc:
		"${author} ha aggiunto ${channel} al Modulo Join GhostPing!",

	// /join-ghostping remove
	joinghostping_remove_isnt_set: "Il canale ${channel} non è impostato!",
	joinghostping_remove_ok_embed_desc:
		"I canali sono stati rimossi dal Modulo Join GhostPing!",
	joinghostping_remove_logs_embed_desc:
		"${author} ha rimosso ${channel} dal Modulo Join GhostPing!",

	// /automod
	automod_panel_title: "Pannello di controllo AutoMod",
	automod_panel_desc:
		"Configura ogni regola AutoMod di iHorizon: attivala o disattivala, imposta il suo canale dei log e scegli i ruoli che possono bypassarla.",
	automod_panel_overview_title: "Regole protette",
	automod_panel_select_placeholder: "Seleziona una regola da configurare",
	automod_panel_label_logs: "Canale dei log",
	automod_panel_label_bypass: "Ruoli di bypass",
	automod_panel_label_mention_limit: "Limite di menzioni",
	automod_panel_rule_spam_name: "Spam di messaggi",
	automod_panel_rule_spam_desc:
		"Blocca flood e messaggi ripetuti sul server.",
	automod_panel_rule_mass_mention_name: "Menzioni di massa",
	automod_panel_rule_mass_mention_desc:
		"Blocca i messaggi con un numero eccessivo di menzioni.",
	automod_panel_rule_antipub_name: "Link e pubblicità",
	automod_panel_rule_antipub_desc:
		"Blocca i link pubblicitari, con una lista sicura (GitHub, Tenor, YouTube, ...).",
	automod_panel_rule_media_name: "Inviti Discord",
	automod_panel_rule_media_desc:
		"Blocca i link di invito ai server Discord inviati nei messaggi.",
	automod_panel_rule_telegram_name: "Link Telegram",
	automod_panel_rule_telegram_desc:
		"Blocca i link Telegram (t.me, telegram.me, tg://...).",
	automod_panel_logs_placeholder:
		"Seleziona il canale che riceve i log di questa regola",
	automod_panel_bypass_placeholder:
		"Seleziona i ruoli che bypassano questa regola",
	automod_panel_enable_button: "Attiva",
	automod_panel_disable_button: "Disattiva",
	automod_panel_back_button: "Indietro",
	automod_panel_refresh_button: "Aggiorna",
	automod_panel_close_button: "Chiudi pannello",
	automod_panel_rule_enabled: "La regola **${rule}** è ora attiva!",
	automod_panel_rule_disabled: "La regola **${rule}** è ora disattiva!",
	automod_panel_bypass_saved:
		"I ruoli di bypass di **${rule}** sono stati aggiornati!",
	automod_panel_logs_saved:
		"I log di **${rule}** ora vengono inviati in ${channel}.",
	automod_panel_logs_reset:
		"Il canale dei log di **${rule}** è stato rimosso!",
	automod_panel_api_error:
		"Non ho potuto applicare questa modifica, assicurati che abbia il permesso `Gestisci server` e che le regole AutoMod predefinite di Discord siano disattivate, poi riprova.",

	// /guildconfig block too-new-account
	too_new_account_dont_specified_time_on_enable:
		"Non hai specificato un tempo. Per abilitare questo modulo è richiesto un'età minima dell'account!",
	too_new_account_invalid_time_on_enable:
		"Il tempo inserito non è valido! **Esempio di tempo valido**: `3h; 30m; 4w; 4y` -> 3 ore; 30 minuti; 4 settimane; 4 anni",
	too_new_account_logEmbed_title: "Modulo TooNewAccount",
	too_new_account_logEmbed_desc_on_enable:
		"${author} ha attivato il modulo TooNewAccount. Gli account devono ora avere almeno ${beautifulTime} di età e, quando un utente si unisce per la `${maxJoin}`ª volta, verrà bannato.",
	too_new_account_command_work_on_enable:
		"${author}, i nuovi membri che si uniscono a **${guildName}** con account più giovani di `${beautifulTime}` saranno ora espulsi.",
	too_new_account_command_work_on_enable2:
		"\n-#  ${emoji_Sparkles} Dopo che l'account si unisce al server **`${maxJoin}`** volte, verrà bannato.",
	too_new_account_logEmbed_desc_on_disable:
		"${author} ha disabilitato il modulo!",
	too_new_account_command_work_on_disable:
		"${author}, il modulo è stato disabilitato con successo. La data di creazione dei nuovi account dei membri non sarà più verificata.",

	// /guildconfig set-bot footer-name
	guildconfig_setbot_footername_footer_too_long_msg:
		"Il piè di pagina del bot è troppo lungo, sarà troppo brutto da visualizzare.",
	guildconfig_setbot_footername_is_good:
		"Modificato con successo, tutti gli embed di iHorizon useranno `${footerName}` come piè di pagina!",
	guildconfig_setbot_footername_is_reset:
		"Il nome del piè di pagina è stato eliminato. Ora tutti gli embed di iHorizon utilizzeranno il `nome del bot`.",
	guildconfig_setbot_footername_not_found:
		"Il nome del piè di pagina non è stato trovato. Per favore, riprova!",

	// /guildconfig set-bot footer-pfp
	guildconfig_setbot_footeravatar_is_good:
		"Modificato con successo, tutti gli embed di iHorizon useranno `image` come piè di pagina!",
	guildconfig_setbot_footeravatar_incorect:
		"Il file non corrisponde a un'immagine. Per favore, riprova con un'immagine.",
	guildconfig_setbot_footeravatar_is_reset:
		"L'avatar del piè di pagina è stato eliminato. Ora tutti gli embed di iHorizon utilizzeranno l'`avatar del bot`.",

	// /guildconfig set-bot prefix
	guildconfig_setbot_prefix_prefix_now_mention:
		"Il prefisso del bot per i comandi ora è menzione! `@Ping-Me`",
	guildconfig_setbot_prefix_prefix_specify_prefix:
		"È necessario specificare il prefisso del bot.",
	guildconfig_setbot_prefix_prefix_too_long:
		"Il prefisso del bot è troppo lungo, sarà troppo difficile da usare.",
	guildconfig_setbot_prefix_prefix_is_good:
		"Il prefisso del bot è stato cambiato con successo, ora i comandi sono utilizzabili con: `${formatedPrefix}`.",

	// /guildconfig config save
	guildconfig_config_save_check_dm:
		"Per favore, controlla i tuoi DM. Se non hai ricevuto il messaggio, verifica se accetti i DM.",
	guildconfig_config_save_user_msg:
		"Questo è il backup delle configurazioni di `${guildName}`!",
	guildconfig_config_save_user_msg_2:
		"Ecco il link per scaricare il backup del server!\n",

	// /guildconfig config restore
	guildconfig_config_restore_err_msg:
		"Si è verificato un errore durante il download del file.",
	guildconfig_config_restore_msg:
		"I dati sono stati salvati nel mio database.",
	guildconfig_config_restore_wrong_guild:
		"Questo backup non appartiene a questo server o non è valido, quindi non è stato ripristinato.",

	// /perm add
	perm_add_args_error:
		"Non hai specificato i comandi da modificare o il permesso da impostare.",

	// /perm list
	perm_list_embed_title: "Permessi di tutti gli utenti:",
	perm_list_unknown_user: "Utente sconosciuto (ID: ${userId})",
	perm_list_no_user: "Utente non trovato",
	var_command: "Comando",
	var_subcommand: "Sottocomando",
	var_subcommand_group: "Gruppo di sottocomandi",
	var_unreachable_command: "Comando non trovato",
	perm_list_no_command_set:
		"Non ci sono comandi con permessi specifici impostati in questo server!",

	// /perm set
	perm_set_deleted: "${user} ha avuto il permesso **eliminato**!",
	perm_set_ok: "${user} ha cambiato il permesso a **`${perm}`**",
	perm_set_warn_message:
		"${author}, non puoi concedere permessi uguali o superiori ai tuoi!",
	perm_set_chng_perm_lvl: "Livello di permesso modificato",
	perm_set_add_role: "Ruolo aggiunto",
	perm_set_add_usr: "Utente aggiunto",
	perm_rmv_role: "Ruolo rimosso",
	perm_rmv_usr: "Utente rimosso",
	perm_set_command_reset: "Questo comando è stato reimpostato",
	perm_set_no_modified: "Nessun permesso modificato",
	perm_command_delete_dont_exist:
		"Il comando specificato non ha alcun permesso impostato.",
	perm_command_delete_command_deleted:
		"Permessi eliminati per il comando: `${commands}`",
	perm_command_delete_specify_command:
		"È necessario specificare un comando per eliminare i suoi permessi.",
	perm_command_delete_all_one:
		"È necessario specificare un'opzione per eliminare un permesso.",
	perm_command_delete_all_one_option:
		"È possibile specificare solo un'opzione per eliminare un permesso.",
	perm_command_delete_all_zero_change:
		"Il tipo di permesso specificato non è stato utilizzato in alcun comando.",
	perm_command_delete_all_command_ok:
		"\nEliminate con successo **${changeCount}** autorizzazioni annidate di tipo `${type}` (${value}) dal database.",
	commandlimit_current_value: "${count} use(s) per ${time}",
	commandlimit_invalid_value:
		"I valori forniti per il limite del comando non sono validi.",
	commandlimit_missing_command: "Devi specificare un comando.",
	commandlimit_set_success:
		"Il limite di `${command}` è stato impostato su `${limit}`.",
	commandlimit_reset_success:
		"Il limite di `${command}` è stato reimpostato.",
	commandlimit_reset_missing: "Nessun limite è configurato per `${command}`.",
	commandlimit_list_title: "Limiti dei comandi configurati",
	commandlimit_list_item: "- `${command}`: ${limit}",
	commandlimit_list_empty:
		"Nessun limite di comando è configurato in questo server.",
	commandlimit_rate_limited:
		"Hai raggiunto il limite per questo comando. Riprova tra ${time}.",

	// /perm roles
	perm_roles_created_role: "I seguenti ruoli sono stati creati: ${roles}",
	perm_roles_already_upate: "Tutti i ruoli esistono già e sono aggiornati.",
	perm_roles_error:
		"Si è verificato un errore durante la creazione o l'aggiornamento dei ruoli.",
	perm_roles_not_owner:
		"Solo il proprietario del server può aggiungere ruoli di livello di autorizzazione.",

	// /perm edit-roles
	perm_edit_roles_command_ok:
		"Il permesso ${permName} ha visto il suo ruolo modificato in ${strRole}",

	// /toggle-react
	toggle_react_command_work:
		"<@${authorId}>, ora quando un membro invia un messaggio di benvenuto, il bot **{activeMsg}**",
	toggle_react_doesnt_react: "non reagirà più",
	toggle_react_react: "reagirà",

	// /remove-react
	remove_react_command_work:
		"<@${authorId}>, ora quando un membro invia `${message}`, il bot **non reagirà più**.",

	// /add-react
	add_react_command_err_emojis:
		"L'emoji `{emoji}` della reazione non è valido!",
	add_react_command_err_message:
		"Devi specificare il messaggio che attiverà la reazione!",
	add_react_command_bad_word:
		"Questa parola non può essere usata per una reazione automatica: non deve contenere un punto.",
	add_react_command_work:
		"<@${authorId}>, ora quando un membro invia `${message}`, il bot **reagirà** con {emoji}",

	// /list-react
	list_react_nothing_found: "Nessun dato trovato, aggiungi qualcosa prima.",
	list_react_embed_msg:
		"Quando qualcuno invia **`${key}`**, io **reagirò** con ${value}\n",

	// /autoreact
	autoreact_embed_title: "Configurazione Autoreact",
	autoreact_embed_desc:
		"Quando viene inviato un nuovo messaggio nel canale specificato, il bot reagirà con le emoji specificate.",
	autoreact_embed_autofields_value: "Reazione: ${reaction}",
	autoreact_embed_autofields_none_value:
		"Nessuna configurazione di autoreact impostata.",
	autoreact_embed_footer:
		"Pagina ${currentPage} di ${totalPage} • Totale Reazioni: ${totalReact}",
	autoreact_btn_add_name: "Aggiungi canale",
	autoreact_btn_remove_name: "Rimuovi canale",
	autoreact_max_25:
		"È possibile impostare un massimo di 25 configurazioni di autoreact.",
	autoreact_menu_add_place: "Seleziona un canale da aggiungere",
	autoreact_awaiting1_msg:
		"Seleziona un canale da aggiungere al modulo di autoreact.",
	autoreact_modal_title: "Configurazione Autoreact",
	autoreact_modal_fields1_label: "La reazione (emoji)",
	autoreact_invalid_emoji: "Emoji non valida. Inserisci un'emoji valida.",
	autoreact_add_command_ok:
		"La configurazione dell'autoreact è stata impostata.",
	autoreact_remove_not_found:
		"Nessuna configurazione di autoreact impostata.",
	autoreact_menu_remove_place: "Seleziona un canale da rimuovere",
	autoreact_awaiting_remove_msg:
		"Seleziona un canale da rimuovere dal modulo di autoreact.",
	autoreact_remove_command_ok:
		"La configurazione dell'autoreact per questo canale è stata rimossa.",

	// Member Count commands
	// /membercount

	// /membercount
	membercount_title: "Contatori dei membri",
	membercount_state_on:
		"${emoji_Yes} Contatori attivi: ${counterCount}. iHorizon li aggiorna ogni 5 minuti.",
	membercount_state_off:
		"${emoji_No} Ancora nessun contatore: scegline uno qui sotto e poi il suo canale vocale, oppure lascia che iHorizon lo crei.",
	membercount_counter_member: "Membri",
	membercount_counter_online: "Membri online",
	membercount_counter_bot: "Bot",
	membercount_counter_voice: "Membri in vocale",
	membercount_counter_boost: "Boost",
	membercount_counter_roles: "Ruoli",
	membercount_counter_channel: "Canali",
	membercount_help_member: "Tutti i membri del server, bot inclusi.",
	membercount_help_online: "Membri online, assenti o occupati.",
	membercount_help_bot: "Bot del server.",
	membercount_help_voice: "Membri in un canale vocale in questo momento.",
	membercount_help_boost: "Boost del server.",
	membercount_help_roles: "Ruoli del server, @everyone incluso.",
	membercount_help_channel: "Canali del server, categorie incluse.",
	membercount_default_member: "Membri: {MemberCount}",
	membercount_default_online: "Online: {OnlineCount}",
	membercount_default_bot: "Bot: {BotCount}",
	membercount_default_voice: "In vocale: {VoiceCount}",
	membercount_default_boost: "Boost: {BoostCount}",
	membercount_default_roles: "Ruoli: {RolesCount}",
	membercount_default_channel: "Canali: {ChannelCount}",
	membercount_name_hint:
		"Nel nome del canale, ${placeholder} diventa il numero.",
	membercount_value_off: "Disattivato",
	membercount_value_gone: "canale eliminato",
	membercount_value_paused: "in pausa",
	membercount_pick_channel: "Canale vocale che mostra questo contatore",
	membercount_create: "Crea il canale",
	membercount_rename: "Cambia il nome",
	membercount_turn_off: "Disattiva",
	membercount_turn_on: "Attiva",
	membercount_remove: "Rimuovi",
	membercount_modal_title: "Nome del canale del contatore",
	membercount_name_missing:
		"${emoji_No} Il nome deve contenere ${placeholder}: diventa il numero.",
	membercount_channel_used:
		"${emoji_No} ${channel} mostra già il contatore **${counter}**.",
	membercount_channel_cant:
		"${emoji_No} iHorizon non può rinominare ${channel}: dagli ${permissions} in quel canale.",
	membercount_created:
		"${emoji_Yes} ${channel} creato in cima al server. Nessuno può entrarci: mostra solo il numero.",
	membercount_create_failed:
		"${emoji_No} iHorizon non è riuscito a creare il canale: gli serve il permesso Gestisci canali.",
	membercount_saved: "Salvato.",
	membercount_removed:
		"Contatore rimosso. Il suo canale resta: eliminalo su Discord se non ti serve più.",
	membercount_rename_limit:
		"Discord permette di rinominare un canale solo due volte ogni 10 minuti: una modifica può richiedere qualche minuto.",
	membercount_expired: "Pannello chiuso: usa di nuovo `/membercount`",
	membercount_log_title: "Contatori dei membri",
	membercount_log_desc:
		"<@${authorId}> ha modificato il contatore **${counter}** con `/membercount`.",

	// Music commands
	// /p, /loop, /nowplaying, /pause, /resume, /skip, /stop, /queue, /shuffle

	music_library_liked_name: "Brani preferiti",
	music_audio_unavailable:
		"🔄 Il server musicale si sta riavviando. La musica riprenderà da sola da dove era tra qualche secondo, riprova tra un attimo.",
	music_requester_only:
		"${emoji_No} Solo chi ha richiesto questo brano, o un gestore del server, può farlo.",
	music_manager_only: "${emoji_No} Solo un gestore del server può farlo.",
	clear_queue_command_own:
		"${emoji_Security} I tuoi brani hanno lasciato la coda (${removed}). Quelli degli altri restano.",
	music_cannot:
		"${emoji_No} Devi essere nello stesso canale vocale con me per usare questo comando!",

	// /p
	p_not_in_voice_channel:
		"Devi essere connesso a un canale vocale per utilizzare questo comando!",
	p_embed_title: "Nessun risultato",
	p_not_allowed:
		"Il link che hai inviato non è supportato da questo bot. Si prega di utilizzare i servizi di streaming audio autorizzati come Deezer, Spotify, Soundcloud, ecc.",
	p_attachment_too_large:
		"${emoji_No} Il file allegato supera il limite di 10MB e non può essere letto.",

	// /loop
	loop_no_queue: "Non c'è coda!",
	loop_command_work: "{mode} | Modalità loop aggiornata",

	// /nowplaying
	nowplaying_no_queue: "Non c'è nulla in riproduzione",
	nowplaying_message_embed_title: "In riproduzione",
	nowplaying_resume_button: "${author} **riprende** la musica!",
	nowplaying_pause_button: "${author} **mette in pausa** la musica!",
	nowplaying_lyrics_button:
		"I testi di questa canzone non sono stati trovati",
	nowplaying_stop_buttom: "${author} **ferma** la musica!",
	nowplaying_header: "In riproduzione in ${channel}",
	nowplaying_requested_by: "Richiesto da ${user}",
	nowplaying_paused: "In pausa",
	nowplaying_live: "Diretta",
	nowplaying_volume: "Volume ${volume}%",
	nowplaying_loop_off: "Ripetizione disattivata",
	nowplaying_loop_track: "Ripeti il brano",
	nowplaying_loop_queue: "Ripeti la coda",
	nowplaying_queue_count: "${count} in coda",
	nowplaying_up_next: "Prossimo: ${track}",
	nowplaying_queue_end: "Ultimo brano della coda",
	nowplaying_ended: "Questo brano non è più in riproduzione.",
	nowplaying_button_pause: "Pausa",
	nowplaying_button_resume: "Riprendi",
	nowplaying_button_skip: "Salta",
	nowplaying_button_stop: "Ferma",
	nowplaying_button_lyrics: "Testo",
	nowplaying_button_open: "Apri",
	nowplaying_skip_button: "${author} **ha saltato** il brano!",
	nowplaying_loop_button:
		"${author} ha cambiato la modalità di ripetizione: **${mode}**",

	// /pause
	pause_no_queue: "${emoji_Warning_Icon} - You're not in a voice channel !",
	pause_nothing_playing: "There is nothing playing",
	pause_var_paused: "pausato",
	pause_var_err: "qualcosa è andato storto",

	// /resume
	resume_nothing_playing: "There is nothing playing",
	resume_command_work: "resumed successfully",

	// /skip
	skip_not_in_voice_channel:
		"${emoji_Warning_Icon} - Non sei in un canale vocale!",
	skip_nothing_playing: "Non c'è nulla in riproduzione",
	skip_command_work: "Saltata {queue}",

	// /stop
	stop_nothing_playing: "Nessuna traccia in riproduzione",
	stop_command_work: "Coda fermata",

	// /queue
	queue_iam_not_voicec: "Non sono in un canale vocale",
	queue_no_queue: "Non c'è alcuna coda",
	queue_title: "Coda",
	queue_time_left: "${duration} rimanenti",
	queue_now_playing: "In riproduzione",
	queue_up_next: "A seguire",
	queue_page: "Pagina ${page}/${pages}",
	queue_button_shuffle: "Mescola",
	queue_button_refresh: "Aggiorna",
	queue_jump_placeholder: "Salta a un brano…",
	queue_shuffled: "${author} ha **mescolato** la coda!",
	queue_jumped: "${author} è passato a ${track}!",

	// /shuffle
	shuffle_no_queue: "Non sono in un canale vocale",
	shuffle_no_enought:
		"Non ci sono **abbastanza tracce** nella coda per **mescolare**",
	shuffle_command_work: "Ho **mescolato** la coda",

	// /music history
	history_no_entries: "Non ci sono voci in questa competizione.",
	history_title: "Ascoltato di recente su ${guild}",
	history_summary:
		"${count} brani, ${duration} di musica negli ultimi 30 giorni",
	history_top_artist:
		"Artista più ascoltato: **${artist}** (${count} ascolti)",
	history_top_listener: "Più richieste: ${user} (${count})",
	history_legacy_note:
		"Registrato prima che i dettagli dei brani venissero salvati:",
	history_page: "Pagina ${page} di ${pages}",
	history_kept: "Conservato per 30 giorni",
	history_button_previous: "Precedente",
	history_button_next: "Successiva",
	history_button_export: "Esporta",
	history_button_clear: "Svuota",
	history_clear_confirm:
		"${emoji} Svuotare tutta la cronologia musicale di questo server? Non si può annullare.",
	history_button_confirm_clear: "Svuota cronologia",
	history_button_cancel: "Annulla",
	history_cleared:
		"${emoji} La cronologia musicale di questo server è stata svuotata.",
	history_clear_forbidden:
		"${emoji} Serve il permesso Gestisci server per svuotare la cronologia.",
	history_not_yours:
		"${emoji} Questi pulsanti appartengono a chi ha aperto questa cronologia. Usa /music history per la tua.",
	history_export_ready: "${emoji} La cronologia completa, dalla più recente:",

	// /music lyrics
	lyrics_embed_title_unknown: "Titolo sconosciuto",
	lyrics_embed_author_name_unknown: "Autore sconosciuto",
	lyrics_not_found: "Testi non trovati",

	// /music clear-queue
	clear_queue_command_ok:
		"${emoji_Security} | La coda musicale di questo server Discord è stata svuotata.",

	// /music trackinfo
	music_lyrics: "Testi",

	music_volume_command_ok: "${emoji_Yes} **volume impostato su** `${query}`%",
	music_volume_default_saved:
		"${emoji_Yes} **Volume predefinito impostato su** `${query}`% — si applica alle prossime tracce.",

	// /music dj
	music_dj_panel_title: "Ruolo DJ",
	music_dj_panel_desc:
		"Scegli un ruolo DJ, poi seleziona quali azioni musicali i suoi membri possono controllare — anche quando non sono stati loro ad aggiungere il brano alla coda. I gestori del server mantengono sempre il controllo totale.",
	music_dj_select_role: "Scegli il ruolo DJ",
	music_dj_field_role: "Ruolo DJ",
	music_dj_no_role: "nessuno — scegline uno qui sotto",
	music_dj_field_allowed: "Azioni consentite",
	music_dj_none: "ancora nessuna",
	music_dj_action_skip: "Salta",
	music_dj_action_previous: "Precedente",
	music_dj_action_pause: "Pausa / riprendi",
	music_dj_action_stop: "Ferma",
	music_dj_action_shuffle: "Mescola",
	music_dj_action_loop: "Ripeti",
	music_dj_action_volume: "Volume",
	music_dj_action_skipTo: "Vai a un brano",
	music_dj_action_clear: "Svuota la coda",
	music_dj_action_removeOthers: "Rimuovi i brani degli altri",

	// /music apo
	music_apo_download_failed:
		"${emoji_No} | Impossibile scaricare il file, riprova.",
	music_apo_no_node: "${emoji_No} | Nessun nodo audio è connesso al momento.",
	music_apo_unsupported:
		"${emoji_No} | Questo nodo audio non supporta i filtri APO (serve Wavyzon con il plugin `apo`).",
	music_apo_invalid:
		"${emoji_No} | Il nodo audio ha rifiutato questa configurazione: `${error}`",
	music_apo_warnings: "Righe ignorate (${count}):",
	// Giveaway commands
	// /end, /start, /reroll

	// /end
	end_not_admin:
		"Devi avere i permessi per gestire i messaggi per terminare questo giveaway.",
	end_not_find_giveaway: "Impossibile trovare un giveaway per ${gw}.",
	end_confirmation_message:
		"Il giveaway terminerà tra meno di (${timeEstimate}) secondi...",
	end_logs_embed_title: "Registri Giveaway",
	end_logs_embed_description:
		"<@${authorId}> ha terminato i giveaway con questo id: ${messageId}",
	end_command_error: "Questo giveaway è già terminato!",

	// /start
	start_not_perm:
		"Devi avere i permessi per gestire i messaggi per avviare i giveaway.",
	start_is_not_valid: "Devi specificare un numero valido di vincitori!",
	start_confirmation_command:
		"Il giveaway è stato avviato in ${giveawayChannel}!",
	start_logs_embed_title: "Registri Giveaway",
	start_logs_embed_description:
		"<@${authorId}> ha avviato un giveaway in: ${giveawayChannel}",
	start_time_not_valid:
		"${author}, la durata del giveaway che hai specificato non è valida, riprova!",
	start_invalid_invites_req_value:
		"${emoji_No} | Il valore per 'inviti' non è valido! Devi specificare un numero di inviti per partecipare al giveaway!",
	start_invalid_messages_req_value:
		"${emoji_No} | Il valore per 'messaggi' non è valido! Devi specificare un numero di messaggi per partecipare al giveaway!",
	start_invalid_roles_req_value:
		"${emoji_No} | Il ruolo per 'ruoli' non è trovato! Devi fornire un ID di ruolo per partecipare al giveaway!",

	// /reroll
	reroll_not_perm:
		"Devi avere i permessi per gestire i messaggi per eseguire nuovamente questo giveaway.",
	reroll_dont_find_giveaway: "Non ho trovato alcun giveaway con id {args}.",
	reroll_command_work: "Giveaway ripartito!",
	reroll_logs_embed_title: "Logs Giveaways",
	reroll_logs_embed_description:
		"<@${authorId}> ha rifatto il giveaway con questo id: ${messageId}",
	reroll_command_error: "Errore!",
	reroll_message_unreadable:
		"Non riesco a leggere il messaggio di questo giveaway: dammi il permesso ${permission} nel suo canale e riprova. Il giveaway viene conservato.",
	reroll_giveaway_not_over: "Questo giveaway non è ancora terminato!",

	// /get-all
	gw_getall_embed_title: "Lista de Sorteo(s) para ${guildName}",
	gw_getall_embed_fields:
		"${Channel} [Ver aquí](${MessageURL}) \n**Caduca en** ${ExpireIn}",

	// /get-data
	gw_getdata_embed_title: "¡Información del Sorteo!",
	gw_getdata_embed_fields_channel: "Canal",
	gw_getdata_embed_fields_amountWinner: "Cantidad de Ganadores",
	gw_getdata_embed_fields_value_amountWinner: "`${winnerCount}` ganador(es)",
	gw_getdata_embed_fields_prize: "Premio",
	gw_getdata_embed_fields_value_prize: "`${prize}`",
	gw_getdata_embed_fields_hostedBy: "Organizado por",
	gw_getdata_embed_fields_isEnded: "¿Ha terminado?",
	gw_getdata_embed_fields_isValid: "¿Es válido?",
	gw_getdata_embed_fields_time: "Finaliza en",
	gw_getdata_embed_fields_entriesAmount: "Cantidad de Entradas",
	gw_getdata_embed_fields_winners: "Vincitore(i)",
	gw_getdata_embed_fields_value_entriesAmount:
		"**${entries}** (usa `/gw list-entries giveaway-id:${giveawayId}` para más información)",
	gw_getdata_yes: "`Sí`",
	gw_getdata_no: "`No`",
	gw_doesnt_exit: "I regali non sono raggiungibili o non esistono.",

	// /go
	gw_go_panel_title: "Pannello Giveaway",
	gw_go_panel_desc:
		"Prepara qui sotto il tuo giveaway e poi avvialo. Usa i menu per modificare ogni impostazione.",
	gw_go_select_placeholder: "Modifica un'impostazione",
	gw_go_opt_prize: "Premio",
	gw_go_opt_duration: "Durata",
	gw_go_opt_winners: "Vincitori",
	gw_go_opt_requirement: "Requisito di partecipazione",
	gw_go_opt_image: "Immagine di anteprima",
	gw_go_channel_placeholder: "Canale del giveaway",
	gw_go_launch_buttontitle: "Avvia",
	gw_go_cancel_buttontitle: "Annulla",
	gw_go_req_none: "Nessuno",
	gw_go_req_invites: "Inviti",
	gw_go_req_messages: "Messaggi",
	gw_go_req_roles: "Ruoli",
	gw_go_req_value_dsc: "Valore richiesto: **${value}**",
	gw_go_started: "Il giveaway è iniziato in ${channel}!",
	gw_go_cancelled: "Pannello chiuso, non è stato avviato nulla.",
	gw_go_expired: "Il pannello è scaduto prima dell'avvio del giveaway.",
	gw_go_need_prize:
		"${emoji_No} | Devi impostare un premio prima di avviare il giveaway!",
	gw_go_need_duration:
		"${emoji_No} | Devi impostare una durata valida prima di avviare il giveaway!",
	gw_go_need_winners:
		"${emoji_No} | Devi impostare un numero di vincitori valido prima di avviare il giveaway!",
	gw_go_channel_error:
		"${emoji_No} | Il canale selezionato non può ricevere messaggi!",
	gw_go_invalid_image: "${emoji_No} | Questo URL immagine non è valido!",
	gw_go_modal_prize: "Imposta il premio",
	gw_go_modal_prize_label: "Premio",
	gw_go_modal_duration: "Imposta la durata",
	gw_go_modal_duration_label: "Durata (per esempio: 2d o 12h30)",
	gw_go_modal_winners: "Imposta il numero di vincitori",
	gw_go_modal_winners_label: "Numero di vincitori",
	gw_go_modal_req_title: "Requisito di partecipazione",
	gw_go_modal_req_type_label: "Tipo di requisito",
	gw_go_modal_req_value_label: "Valore del requisito (ID del ruolo o numero)",
	gw_go_modal_image: "Imposta l'immagine di anteprima",
	gw_go_modal_image_label: "URL dell'immagine",
	gw_go_modal_image_help:
		"Dai il link di un'immagine o invia un file. Con entrambi, viene usato il link.",
	gw_go_modal_image_file_label: "Oppure invia un'immagine",
	gw_go_modal_image_file_desc: "PNG, JPEG, GIF o WebP, massimo 8 MB",
	gw_go_image_needed:
		"${emoji_No} | Dai il link di un'immagine o invia un file!",
	gw_go_invalid_file:
		"${emoji_No} | Questo file non può essere usato: invia un'immagine PNG, JPEG, GIF o WebP di massimo 8 MB!",
	gw_go_image_file: "Immagine inviata",
	gw_go_opt_remove_image: "Rimuovi l'immagine",
	gw_go_back_button: "Torna alla modifica",
	gw_go_back_expires: "Questo pulsante scade ${time}.",

	gw_card_running: "Giveaway di ${host}",
	gw_card_over: "Giveaway finito, di ${host}",
	gw_card_ends: "Termina",
	gw_card_ended: "Terminato",
	gw_card_hint:
		"Premi il pulsante per partecipare, premilo di nuovo per uscire",

	// /gw config
	gw_config_title: "Aspetto dei giveaway",
	gw_config_desc:
		"Scegli l'aspetto dei giveaway di questo server. Una modifica vale per i giveaway avviati dopo.",
	gw_config_style: "Aspetto",
	gw_config_style_embed: "Embed di iHorizon",
	gw_config_style_embed_dsc: "L'aspetto classico",
	gw_config_style_custom: "I tuoi embed",
	gw_config_style_custom_dsc:
		"Embed creati con /utils embed o nella dashboard",
	gw_config_style_card: "Scheda di iHorizon",
	gw_config_style_card_dsc:
		"Scheda moderna: immagine grande, info chiare, pulsanti dentro",
	gw_config_running: "Mentre è in corso",
	gw_config_ended: "Una volta finito",
	gw_config_no_embed_hint:
		"Nessun embed scelto per ora: viene usato l'embed di iHorizon.",
	gw_config_variables: "Variabili",
	gw_config_variables_help:
		"Le menzioni e le date si vedono solo nella descrizione e nei campi di un embed.",
	gw_config_button_embeds: "Scegli gli embed",
	gw_config_button_preview_running: "Anteprima: in corso",
	gw_config_button_preview_ended: "Anteprima: finito",
	gw_config_modal_title: "Embed dei giveaway",
	gw_config_modal_running_label: "Codice dell'embed mentre è in corso",
	gw_config_modal_ended_label: "Codice dell'embed una volta finito",
	gw_config_modal_desc: "Vuoto: viene usato l'embed di iHorizon",
	gw_config_embed_not_found:
		"${emoji_No} | Nessun embed è salvato con il codice `${embed_id}`!",
	gw_config_sample_prize: "Discord Nitro (1 mese)",

	// Moderation commands
	// /ban, /kick, /clear, /lock, /unlock, /avatar, /lockall,
	// /unban, /tempmute, /unmute

	// /avatar

	// /ban
	ban_not_permission:
		"${emoji_No} | Non hai il permesso di bannare i membri.",
	ban_dont_found_member: "🔍 | Impossibile trovare questo membro",
	ban_dont_have_perm_myself:
		"${emoji_No} | Non ho il permesso di bannare i membri!",
	ban_try_to_ban_yourself: "${emoji_No} | Non puoi bannare te stesso!",
	ban_attempt_ban_higter_member:
		"${emoji_Stop} Non puoi bannare un utente con un ruolo superiore al tuo...",
	ban_cant_ban_member: "${emoji_No} | Non posso bannare quel membro",
	ban_message_to_the_banned_member:
		"Sei stato bannato da questo server: `${guildName}` per il motivo: **`${reason}`**",
	ban_command_work: "<@${memberId}> bannato da <@${authorId}>",
	ban_logs_embed_title: "Log del Ban",
	ban_logs_embed_description: "<@${memberId}> bannato da <@${authorId}>",

	// Server dei ricorsi (GUILD.APPEAL): aggiunto a un DM di ban, o inviato in caso di ban silenzioso
	appeal_server_ban_dm:
		"Puoi fare ricorso contro questo ban sul server dei ricorsi di questo server: ${invite}",
	appeal_server_ban_dm_standalone:
		"Sei stato bannato da **${guildName}**. Puoi fare ricorso contro questo ban qui: ${invite}",
	appeal_server_set:
		"${emoji_Yes} | Il server dei ricorsi ora è **${guildName}**. I membri bannati riceveranno un invito ad esso prima del ban.",
	appeal_server_disabled:
		"${emoji_Yes} | Il server dei ricorsi è disattivato. I membri bannati non riceveranno più un invito per il ricorso.",
	appeal_server_invalid:
		"${emoji_No} | iHorizon non è in quel server, oppure non può crearvi un invito. Scegli un server in cui è presente iHorizon.",
	appeal_server_missing_arg:
		"${emoji_No} | Fornisci l'ID del server dei ricorsi, oppure `off` per disattivarlo.",

	// /kick
	kick_not_permission:
		"${emoji_No} | Non hai il permesso di espellere i membri.",
	kick_dont_have_permission:
		"${emoji_No} | Non ho il permesso di espellere i membri!",
	kick_attempt_kick_your_self: "${emoji_No} | Non puoi espellere te stesso!",
	kick_attempt_kick_higter_member:
		"${emoji_Stop} Non puoi espellere un utente con un ruolo superiore al tuo...",
	kick_message_to_the_banned_member:
		"Sei stato espulso da questo server: ${guildName} da ${authorUsername}",
	kick_command_work: "${member} è stato espulso da ${author}",
	kick_logs_embed_title: "Log di Espulsioni",
	kick_logs_embed_description: "${member} espulso da <@${authorId}>",

	// /clear
	clear_dont_have_permission:
		"${emoji_No} | Non hai il permesso di MANAGE_MESSAGES.",
	clear_max_message_limit:
		"${emoji_No} | Non posso eliminare più di 99 messaggi in una volta!",
	clear_channel_message_deleted: "${messageCount} messaggi eliminati!",
	clear_logs_embed_title: "Log eliminazione messaggi",
	clear_logs_button_transcript: "Trascrizione",
	clear_logs_embed_description:
		"<@${authorId}> ha eliminato ${messageCount} messaggi in <#${channelId}>",
	clear_command_no_message:
		"Non ci sono messaggi da eliminare in questo canale",

	// /lock
	lock_dont_have_permission:
		"${emoji_No} | Non hai i permessi per bloccare i canali.",
	lock_logs_embed_title: "Log di Blocco",
	lock_logs_embed_description:
		"<@${authorId}> ha bloccato il canale <#${channelId}>",

	// /unlock
	unlock_dont_have_permission:
		"${emoji_No} | Non hai il permesso di sbloccare il canale.",
	unlock_logs_embed_title: "Log di sblocco",
	unlock_logs_embed_description:
		"<@${authorId}> ha sbloccato <#${channelId}>",

	// /lockall
	lockall_dont_have_permission:
		"${emoji_No} | Non hai il permesso di bloccare tutti i canali.",
	lockall_logs_embed_title: "Log Blocco Canali",
	lockall_logs_embed_description:
		"<@${authorId}> ha bloccato tutti i canali!",

	// /unlockall
	unlockall_logs_embed_title: "Log Sblocco Canali",
	unlockall_logs_embed_description:
		"<@${authorId}> ha sbloccato tutti i canali!",

	// /unban
	unban_dont_have_permission:
		"${emoji_No} | Non hai il permesso di sbannare i membri.",
	unban_bot_dont_have_permission:
		"${emoji_No} | Non ho il permesso di sbannare i membri.",
	unban_there_is_nobody_banned:
		"${emoji_No} | **Non c'è nessuno sbannato da questo server!**",
	unban_the_member_is_not_banned:
		"${emoji_No} | **L'ID indicato non è stato sbannato da questo server!**",
	unban_logs_embed_title: "Unban Logs",
	unban_logs_embed_description:
		"<@${userID}> è stato sbannato dal server da <@${authorId}>!",
	unban_reason: "Nessuna ragione è stata fornita.",

	// /tempmute
	tempmute_dont_have_permission:
		"${emoji_No} | Non hai il permesso di mutare temporaneamente i membri.",
	tempmute_i_dont_have_permission: "${emoji_No} | Non ho il permesso.",
	tempmute_cannot_mute_yourself: "${emoji_No} | Non puoi mutare te stesso!",
	tempmute_already_muted: "Questo utente è già mutato!",
	tempmute_unmuted_by_time: "<@${tomuteId}> è stato smutato!",
	tempmute_logs_embed_title: "Log Tempmute",
	tempmute_logs_embed_description:
		"<@${authorId}> ha silenziato <@${tomuteId}> per ${duration}\n**Motivo**: `${reason}`",
	tempmute_reason_create_roles: "Creazione del ruolo temporaneo di muting!",
	tempmute_tomute_is_admin:
		"${emoji_No} | L'utente ha i permessi di amministratore, non posso mutarlo.",
	tempmute_tomute_highest_role_or_same:
		"${emoji_No} | **Il mio ruolo su questo server è inferiore o uguale a ${tomute}. Non posso moderare questo membro.**",
	tempmute_cannot_mute_higher_role:
		"${emoji_No} | **${tomute}'s role is higher than or equal to yours. You cannot timeout this member.**",
	moderation_target_higher_role:
		"${emoji_No} | **Il ruolo di ${member} è superiore o uguale al tuo. Non puoi farlo a questo membro.**",
	tempmute_tomute_max_time_passed:
		"\n-# ${emoji_VC_OpenChat} Discord ha un limite di 28 giorni per un mute. Ho applicato 28 giorni.",

	// /temprole
	temprole_dont_have_permission:
		"${emoji_No} | Non hai il permesso di aggiungere ruoli temporanei ai membri.",
	temprole_i_dont_have_permission: "${emoji_No} | Non ho il permesso.",
	temprole_cannot_add_yourself:
		"${emoji_No} | Non puoi aggiungere un ruolo temporaneo a te stesso!",
	temprole_already_has_role: "Questo utente ha già questo ruolo temporaneo!",
	temprole_removed_by_time:
		"Il ruolo temporaneo di <@${tomuteId}> è stato rimosso!",
	temprole_logs_embed_title: "Log Ruoli Temporanei",
	temprole_logs_embed_description:
		"<@${authorId}> ha aggiunto un ruolo temporaneo a <@${tomuteId}> per ${duration}\n**Motivo**: `${reason}`",
	temprole_tomute_is_admin:
		"${emoji_No} | L'utente ha permessi da amministratore, non posso assegnargli un ruolo temporaneo.",
	temprole_tomute_highest_role_or_same:
		"${emoji_No} | **Il mio ruolo su questo server è inferiore o uguale a ${tomute}. Non posso moderare questo membro.**",
	temprole_tomute_max_time_passed:
		"\n-# ${emoji_VC_OpenChat} Il tempo massimo per un ruolo temporaneo è 1 anno. Ho applicato 1 anno.",

	// /unmute
	unmute_dont_have_permission:
		"${emoji_No} | Non hai il permesso di smutare i membri.",
	unmute_attempt_mute_your_self: "${emoji_No} | Non puoi smutarti da solo!",
	unmute_i_dont_have_permission: "${emoji_No} | Non ho il permesso.",
	unmute_not_muted: "Questo utente non è mutato!",
	unmute_muted_role_doesnt_exist:
		"Il ruolo mutato non esiste. Per favore muta l'utente prima di creare il ruolo per la muta...",
	unmute_logs_embed_title: "Unmute Logs",
	unmute_logs_embed_description: "<@${authorId}> smuta <@${tomuteId}>.",
	unmuteall_no_muted_members: "Non sono stati trovati membri mutati.",
	unmuteall_audit_reason: "Smuta tutti",
	unmuteall_logs_embed_title: "Log smuta tutti",
	unmuteall_logs_embed_description:
		"<@${authorId}> ha smutato ${unmuted}/${total} membri.",

	// /warn
	warn_dont_have_permission:
		"${emoji_No} | Non hai il permesso di avvertire un membro in questo server Discord.",

	// /unwarn
	unwarn_cannot_found:
		"${emoji_No} ${member} sembra non avere avvertimenti nel mio database!",
	unwarn_cannot_found_id:
		"${emoji_No} ${member} l'ID dell'avvertimento che hai fornito non è nel mio database",
	unwarn_logEmbed_title: "Registro Rimozioni Avvertimenti",
	unwarn_logEmbed_desc: "${author} ha rimosso l'avvertimento di ${member}",
	unwarn_dont_have_permission:
		"${emoji_No} | Non hai il permesso di rimuovere un avvertimento da un membro in questo server Discord.",

	// /clear-allwarns
	clear_allwarns_confirmation_message:
		"**Sei davvero sicuro di voler eliminare tutti i dati degli avvertimenti? Questa azione è permanente e non può essere annullata.** **Questa azione è distruttiva!!**",
	clear_allwarns_command_ok:
		"Tutti gli avvertimenti in questo server Discord sono stati eliminati.",

	// /warnlist
	warnlist_no_data:
		"${emoji_No} ${member} sembra non avere avvertimenti nel mio database!",
	warnlist_dont_have_permission:
		"${emoji_No} | Non hai il permesso di gestire gli avvertimenti dei membri in questo server Discord.",

	// /baninfo
	baninfo_not_banned: "L'utente non è bannato",
	baninfo_user_not_found: "Utente non trovato",
	var_banned_by: "Bannato da",
	var_ban_date: "Data del ban",

	// /cancella-avvertimenti

	// /tempban
	tempban_dont_have_permission:
		"Non hai il permesso di bannare temporaneamente i membri.",
	tempban_i_dont_have_permission: "Non ho il permesso di bannare i membri.",
	tempban_cannot_ban_yourself: "Non puoi bannare te stesso!",
	tempban_already_banned: "Questo utente è già temporaneamente bannato!",
	tempban_unbanned_by_time: "**<@${userId}>** è stato sbannato!",
	tempban_logs_embed_title: "Log del ban temporaneo",
	tempban_logs_embed_description:
		"**<@${executorId}>** ha bannato temporaneamente **<@${userId}>** per **${duration}**\n**Motivo**: `${reason}`",
	tempban_user_is_admin:
		"L'utente ha permessi da amministratore, non posso bannarlo.",
	tempban_user_highest_role_or_same:
		"Il mio ruolo su questo server è inferiore o uguale a quello di **${user}**. Non posso moderare questo membro.",
	tempban_max_time_passed:
		"\n*Il tempo massimo per un ban temporaneo è 1 anno. Ho applicato 1 anno.*",
	tempban_user_not_in_guild:
		"Questo utente non è nel server ma può comunque essere bannato.",

	// Backup commands
	// /backup

	// /backup
	backup_wait_please: "⏲ Attendere prego...",
	backup_not_admin:
		":x: | Devi essere amministratore di questo server per richiedere un backup!",
	backup_i_dont_have_permission: "Non ho il permesso di AMMINISTRATORE",
	backup_command_work_on_creation:
		":white_check_mark: Backup creato con successo.",
	backup_command_work_info_on_creation:
		"Il backup è stato creato! ID: ${id}!",
	backup_logs_embed_title_on_creation: "Log Backup",
	backup_logs_embed_description_on_creation:
		"<@${authorId}> ha creato un backup!",
	backup_dont_have_perm_on_load:
		":x: | Devi essere amministratore di questo server per caricare un backup!",
	backup_i_dont_have_perm_on_load: "Non ho il permesso di AMMINISTRATORE",
	backup_unvalid_id_on_load: ":x: | Devi specificare un ID backup valido!",
	backup_waiting_on_load: "${emoji_Yes} - Caricamento in corso...",
	backup_error_on_load:
		":x: | Spiacenti, si è verificato un errore... Controlla che abbia i permessi di amministratore!",
	backup_error_when_fetch_backup_on_load:
		":x: | Nessun backup trovato per ${backupID} !",
	backup_this_is_not_your_backup: "${emoji_No} | Questo non è il tuo backup!",
	backup_backup_doesnt_exist: "ERRORE? Il backup non esiste.",
	backup_string_see_v:
		":placard:・Numero di categorie: `${categoryCount}`\n:hash:・Numero di canali: `${channelCount}`",
	backup_all_of_your_backup: "**Tutti i tuoi backup:**",
	backup_string_see_another_v:
		":placard:・Numero di categorie: `${categoryCount}`\n:hash:・Numero di canali: `${channelCount}`",
	backup_load_confirm:
		"${author},\n# AZIONE ESTREMAMENTE PERICOLOSA\n# Sei sicuro di voler caricare questo backup?\nQuesto sostituirà tutti i canali, ruoli, emoji, ban, configurazioni... attuali del tuo server.\nQUESTA AZIONE È IRREVERSIBILE!",
	backup_not_load:
		"Il backup non è stato caricato, l'azione è stata annullata su tua richiesta.",

	// /backup delete
	backup_really_want:
		"${emoji_Warning_Icon} Vuoi davvero eliminare questo backup?",
	backup_confirm_button: "Sì, elimina questo backup",
	backup_cancel_button: "Annulla l'azione",
	backup_embed_title_succefully_deleted:
		"${emoji_Yes} Il backup è stato eliminato con successo!",
	backup_embed_title_cancel_deletion:
		"${emoji_Yes} Il backup è stato mantenuto!",
	backup_embed_title_timesup_deletion:
		"${emoji_No} Il tempo è scaduto. Il backup è stato mantenuto!",

	// /backup manage
	backup_manage_nique_tes_mort:
		"Accesso negato. Questo comando è riservato al proprietario del server.\n# Non puoi disattivare la protezione del backup per compromettere la sicurezza del server.\n# Qualsiasi tentativo di abuso sarà segnalato e bloccato.",
	backup_manage_admin: "tutti gli amministratori",
	backup_manage_owner: "proprietario del server",
	backup_manage_command_ok:
		"Il modulo di backup è stato aggiornato. D'ora in poi, ${allowed_user_string} può creare o caricare backup su questo server.",
	// /backup panels
	backup_component_settings: "Impostazioni del server",
	backup_component_settings_desc:
		"Nome, immagini, livelli, canali di sistema, schermata di benvenuto",
	backup_component_roles: "Ruoli",
	backup_component_roles_desc: "Ordine, colori, icone e permessi",
	backup_component_channels: "Canali",
	backup_component_channels_desc: "Categorie, testo, voce, forum e thread",
	backup_component_permissions: "Permessi dei canali",
	backup_component_permissions_desc:
		"Eccezioni per ruoli e membri su ogni canale",
	backup_component_emojis: "Emoji",
	backup_component_emojis_desc: "Tutte le emoji personalizzate del server",
	backup_component_stickers: "Sticker",
	backup_component_stickers_desc: "Sticker statici e animati del server",
	backup_component_bans: "Ban",
	backup_component_bans_desc: "Utenti bannati e relativi motivi",
	backup_component_automod: "Regole AutoMod",
	backup_component_automod_desc: "Le regole di moderazione native di Discord",
	backup_component_events: "Eventi",
	backup_component_events_desc: "Eventi programmati del server",
	backup_component_messages: "Messaggi",
	backup_component_messages_desc: "Gli ultimi 20 messaggi di ogni canale",
	backup_component_members: "Membri",
	backup_component_members_desc: "Nickname e ruoli dei membri attuali",
	backup_select_placeholder: "Scegli cosa includere",
	backup_usage: "${count}/${max} backup utilizzati",
	backup_limit_reached:
		"Hai raggiunto il limite di **${max} backup**. Eliminane prima uno con `/backup delete`.",
	backup_busy:
		"È già in corso un'operazione di backup, riprova tra un momento.",
	backup_panel_expired:
		"Questo pannello è scaduto, esegui di nuovo il comando.",
	backup_btn_create: "Crea il backup",
	backup_btn_all: "Seleziona tutto",
	backup_btn_load: "Cancella e ripristina",
	backup_btn_schedule_save: "Salva la pianificazione",
	backup_btn_schedule_disable: "Disattiva",
	backup_create_title: "Nuovo backup",
	backup_create_desc: "Scegli cosa salvare di **${guildName}**.",
	backup_create_progress:
		"${emoji} Creazione del backup, potrebbe volerci un po'...",
	backup_create_cancelled: "Backup annullato.",
	backup_create_failed:
		"Impossibile salvare il backup. Non è stato aggiunto nulla alla tua lista.",
	backup_created_title: "Backup creato",
	backup_created_desc:
		"L'ID del tuo backup è `${id}`. Usalo con `/backup load`.",
	backup_created_partial:
		"**Non è stato possibile salvare, quindi non verrà ripristinato:** ${parts}",
	backup_load_title: "Ripristina un backup",
	backup_load_desc: "Backup di **${guildName}**, effettuato il ${date}.",
	backup_load_warning:
		"**Questa azione è irreversibile.** Tutto ciò che è selezionato viene eliminato da questo server e poi ripristinato. I ruoli vengono trovati per nome e aggiornati, quindi i membri li mantengono; quelli assenti dal backup vengono rimossi solo se si ripristinano anche i canali.",
	backup_load_progress:
		"${emoji} Ripristino in corso, potrebbero volerci diversi minuti...",
	backup_load_done_title: "Backup ripristinato",
	backup_load_done_desc: "**${guildName}** è stato ripristinato.",
	backup_load_report_line: "${emoji} **${label}**: ${okCount} ripristinati",
	backup_load_report_failed: "(${failedCount} non riusciti)",
	backup_list_title: "I tuoi backup",
	backup_list_empty:
		"Non hai ancora nessun backup. Creane uno con `/backup create`.",
	backup_list_entry:
		"**${guildName}** · ${mode} · ${date}\n`${id}`\n${categoryCount} categorie, ${channelCount} canali",
	backup_list_manual: "Manuale",
	backup_list_auto: "Automatico",
	backup_delete_title: "Eliminare questo backup?",
	backup_delete_desc:
		"**${guildName}** `${id}`\n${categoryCount} categorie, ${channelCount} canali",
	backup_delete_done: "Il backup è stato eliminato.",
	backup_delete_cancelled: "Il backup è stato conservato.",
	backup_schedule_title: "Backup automatici",
	backup_schedule_desc:
		"Vengono salvati sul tuo account e contano ai fini del tuo limite. Vengono conservati solo gli ultimi ${maxAuto} backup automatici di questo server.",
	backup_schedule_owner_only:
		"Solo il proprietario del server può programmare i backup automatici.",
	backup_schedule_status_on:
		"Attivo: **${frequency}**, prossimo backup ${next}",
	backup_schedule_status_off: "Nessun backup automatico programmato.",
	backup_schedule_frequency_placeholder: "Scegli la frequenza",
	backup_frequency_1d: "Ogni giorno",
	backup_frequency_3d: "Ogni 3 giorni",
	backup_frequency_1w: "Ogni settimana",
	backup_frequency_2w: "Ogni 2 settimane",
	backup_frequency_1m: "Ogni mese",
	backup_frequency_3m: "Ogni 3 mesi",
	backup_frequency_6m: "Ogni 6 mesi",
	backup_frequency_12m: "Ogni anno",
	backup_schedule_dm_limit:
		"Il backup automatico di **${guildName}** è stato saltato: hai raggiunto il limite di ${max} backup. Eliminane uno con `/backup delete`.",
	backup_schedule_dm_failed:
		"Il backup automatico di **${guildName}** non è riuscito. Verrà ritentato alla prossima scadenza programmata.",

	// Role Reactions
	// /reactionroles

	// /reactionroles
	reactionroles_dont_admin_added:
		":x: | Devi essere un amministratore di questo server per richiedere i comandi dei canali di benvenuto!",
	reactionroles_embed_message_description_added:
		"come si usa?\n/rolesreaction add <id messaggio> <reazione> <id ruolo>\n/rolesreaction remove <id messaggio> <reazione>\n/rolesreaction list <id messaggio>",
	reactionroles_missing_reaction_added:
		"Argomento mancante: Emoji della reazione",
	reactionroles_invalid_emote_format_added:
		"${emoji_No} | Non puoi inviarmi un CUSTOM_EMOJI nel formato <::xxx>! Ho bisogno solo del loro ID!",
	reactionroles_logs_embed_title_added: "Log ReactionRoles",
	reactionroles_logs_embed_description_added:
		"<@${authorId}> ha impostato una reaction role: Messaggio: ${messagei} | Reazione: ${reaction} | Ruolo: ${role}",
	reactionroles_command_work_added:
		"${reaction} è stato aggiunto al messaggio ${messagei} per dare il ruolo ${role}",
	reactionroles_missing_remove: "Argomento mancante: Emoji della reazione",
	reactionroles_missing_reaction_remove:
		"Reaction Roles non trovata nel mio database...",
	reactionroles_cant_fetched_reaction_remove:
		"Impossibile recuperare la reazione mirata su questo messaggio!",
	reactionroles_logs_embed_title_remove: "Log ReactionRoles",
	reactionroles_logs_embed_description_remove:
		"<@${authorId}> ha eliminato una reaction role: Messaggio: ${messagei} | Reazione: ${reaction}",
	reactionroles_command_work_remove:
		"${reaction} è stato eliminato dal messaggio ${messagei}",
	reactionroles_dont_message_found:
		"Non riesco a ottenere il messaggio con l'ID del tuo messaggio attuale, oppure l'emoji che hai selezionato non è su un server in cui mi trovo!",

	// /buttonreaction
	buttonreaction_logs_embed_title_added: "Registri di ButtonReaction",
	buttonreaction_logs_embed_description_added:
		"<@${authorId}> ha impostato una reazione con il pulsante: Messaggio: `${messagei}` | Reazione: `${reaction}` | Ruolo: ${role}",
	buttonreaction_dont_message_found:
		"Impossibile aggiungere questo pulsante, sembra che i ruoli siano già stati impostati in uno dei pulsanti esistenti!",
	buttonreaction_roles_not_found:
		"Argomenti mancanti: Non hai specificato i ruoli da impostare!",
	buttonreaction_message_other_user_error:
		"In Discord, il bot non può modificare i componenti di un messaggio di un altro utente. Devi scegliere un messaggio inviato da me. Suggerimento: Fai `/utils embed` per creare il tuo bel embed!",

	// /roleselect
	roleselect_invalid_message_id:
		"ID del messaggio non valido fornito. Si prega di fornire un ID valido.",
	roleselect_message_not_found:
		"Messaggio non trovato nel canale specificato.",
	roleselect_default_placeholder: "Seleziona ruoli configurati",
	roleselect_menu1_placeholder: "Scegli un'azione",
	roleselect_menu1_add: "Aggiungi opzione di ruolo",
	roleselect_menu1_remove: "Rimuovi opzione di ruolo",
	roleselect_menu1_change_placeholder: "Cambia segnaposto del menu",
	roleselect_menu1_save: "Salva e applica la configurazione",
	roleselect_menu1_cancel: "Annulla",
	roleselect_menu1_embed_title: "Configurazione selezione ruoli",
	roleselect_menu1_embed_description:
		"Quando l'utente seleziona un'opzione, riceverà il ruolo specificato.",
	roleselect_modal1_title: "Aggiungi opzione di ruolo",
	roleselect_modal1_fields1_label: "Emoji",
	roleselect_modal1_fields1_placeholder:
		"Seleziona un'emoji per questa opzione di ruolo (facoltativo)",
	roleselect_modal1_fields2_label: "Titolo dell'opzione",
	roleselect_modal1_fields2_placeholder:
		"Titolo breve per l'opzione di ruolo",
	roleselect_modal1_fields3_label: "Descrizione",
	roleselect_modal1_fields3_placeholder:
		"Descrivi l'opzione di ruolo (facoltativo)",
	roleselect_awaiting1_msg: "Seleziona un ruolo per questa opzione",
	roleselect_awaiting1_menu_placeholder: "Scegli un ruolo",
	roleselect_role_already_exist: "Il ruolo esiste già nella configurazione.",
	roleselect_no_role_found: "Nessuna opzione di ruolo da rimuovere.",
	roleselect_all_role_removed:
		"Tutte le opzioni di ruolo sono state rimosse.",
	roleselect_last_role_removed:
		"Ultima opzione di ruolo rimossa con successo.",
	roleselect_save_command_ok:
		"Configurazione di selezione dei ruoli salvata con successo!",
	roleselect_failed_to_save_config:
		"Errore nel salvataggio della configurazione. Riprova.",
	roleselect_canceled_command_ok:
		"Configurazione di selezione dei ruoli annullata.",
	roleselect_modal2_title: "Segnaposto del menu",
	roleselect_modal2_label: "Segnaposto",
	roleselect_modal2_placeholder: "Segnaposto del menu",

	// New feature commands
	// /punishpub, /report, /support

	// /punishpub
	punishpub_not_admin:
		":x: | Devi essere un amministratore del server per richiedere questo comando!",
	punishpub_too_hight_enable:
		"La quantità inserita è troppo alta! Non è consigliabile!",
	punishpub_negative_number_enable: "Non puoi inserire numeri negativi!",
	punishpub_zero_number_enable: "Il numero 0 non è valido!",
	punishpub_confirmation_message_enable:
		"Hai attivato correttamente PunishPub con un massimo di ${amount} segnalazioni e una punizione di **${punishement}**!",
	punishpub_logs_embed_title: "Log di PunishPub",
	punishpub_logs_embed_description:
		"<@${authorId}> ha attivato PunishPUB con un massimo di ${amount} segnalazioni e una punizione di ${punishement}!",
	punishpub_confirmation_disable: "Hai disattivato correttamente PunishPub",
	punishpub_logs_embed_title_disable: "Log di PunishPub",
	punishpub_logs_embed_description_disable:
		"<@${authorId}> ha disattivato PunishPUB!",

	// /report
	report_cooldown_command:
		"Spiacente, devi aspettare **${time}** prima di eseguire questo comando!",
	report_owner_need:
		":x: | Devi essere il proprietario del server per poter eseguire questo comando!",
	report_specify:
		"**Per favore specifica il bug. Per favore, crea una buona frase!**",
	report_command_work: "**Grazie per aver segnalato un bug**!",

	// /support
	support_not_admin:
		":x: | Devi essere un amministratore di questo server per richiedere questi comandi!",
	support_card_on_title: "Ruolo sostenitore attivato",
	support_card_on_desc:
		"I membri che soddisfano la condizione ricevono ${role} e lo perdono quando smettono.",
	support_card_condition: "Condizione",
	support_card_keyword: "Cercato nello stato",
	support_card_role: "Ruolo",
	support_card_cond_bio: "Lo stato personalizzato contiene la parola chiave",
	support_card_cond_tag: "Indossano il tag del server",
	support_card_cond_both:
		"La parola chiave nello stato **e** il tag del server",
	support_card_cond_either:
		"La parola chiave nello stato **o** il tag del server",
	support_card_no_keyword:
		"Nessuna parola chiave e nessun invito personalizzato su questo server: nessuno può soddisfare la condizione dello stato. Riesegui il comando con una parola chiave.",
	support_card_footer:
		"I membri online che soddisfano già la condizione lo ricevono ora, poi segue ogni cambio di stato.",
	support_card_footer_tag:
		"I membri che indossano già il tag lo ricevono ora, online o no, poi segue ogni volta che qualcuno mette, toglie o nasconde il tag.",
	support_card_footer_mixed:
		"I membri che soddisfano già la condizione lo ricevono ora, poi segue ogni cambio di stato e di tag. Uno stato si può leggere solo quando il membro è online.",
	support_card_off_title: "Ruolo sostenitore disattivato",
	support_card_off_desc:
		"Nessuno riceverà più il ruolo. Chi lo ha lo mantiene.",
	support_command_not_role: ":x: | Non hai specificato il ruolo!",
	support_command_not_type:
		":x: | Non hai specificato il tipo di supporto che desideri nel profilo utente (bio = biografia, es. link del server; tag = il tag Discord del server)!",
	support_command_guild_not_have_tag:
		":x: | Il server attualmente non ha tag.",

	// /setserverlang

	newsletter_dm_title: "iHorizon {version} - Release Notes",
	newsletter_dm_body:
		"Ciao {owner},\n\nUna nuova versione maggiore di iHorizon è stata rilasciata.\n\n**Versione**: {version}\n**Release**: {releaseUrl}\n\nIl changelog completo è allegato come PDF.\n\nHai bisogno di aiuto? Unisciti al nostro server di supporto: https://discord.gg/ihorizon\n-# Usa +updates per gestire il tuo abbonamento o il pulsante qui sotto per disiscriverti.",
	newsletter_btn_unsubscribe: "Unsubscribe from newsletter",
	newsletter_btn_subscribe: "Subscribe to newsletter",
	newsletter_not_owner:
		"Ahah, sono felice di sapere che ti interesso abbastanza da voler vedere i cambiamenti del mio codice in tempo reale :3\n\n**Ma hey, devi aggiungermi su un server Discord prima:**\n\n<https://discord.com/oauth2/authorize?client_id=${clientId}>\n**Ti terrò aggiornato così.**\n\n> Un'altra alternativa: puoi unirti a discord.gg/ihorizon. Le mie fondatrici fanno ping con il changelog ad ogni aggiornamento. A te la scelta :3",
	newsletter_toggle_enabled: "Newsletter notifications enabled.",
	newsletter_toggle_disabled: "Newsletter notifications disabled.",
	setserverlang_not_admin:
		":x: | Devi essere un amministratore del server per richiedere questo comando!",
	setserverlang_logs_embed_title_on_enable: "SetServerLang Log",
	setserverlang_logs_embed_description_on_enable:
		"<@${authorId}> ha impostato la lingua di iHorizon su ${type}!",
	setserverlang_already: "Sono già in questa lingua!",
	setserverlang_command_work_enable: "La mia lingua è ora su ${type}",
	setserverlang_panel_title: "Selezione lingua",
	setserverlang_panel_description:
		"Seleziona la lingua che vuoi che iHorizon usi su questo server.",
	setserverlang_panel_current: "Lingua attuale",
	setserverlang_panel_select: "Scegli una lingua...",
	setserverlang_panel_saved: "La lingua è stata cambiata con successo!",
	setserverlang_command_error_enable: "errore!",

	// /embed
	embed_placeholder_string_select_menu_builder: "Cosa vuoi fare?",
	embed_placeholder_option_copy_embed: "Copia un embed",
	embed_placeholder_option_edit_title: "Modifica il titolo",
	embed_placeholder_option_delete_title: "Elimina il titolo",
	embed_placeholder_option_edit_description: "Modifica la descrizione",
	embed_placeholder_option_delete_description: "Elimina la descrizione",
	embed_placeholder_option_edit_author: "Modifica l'autore",
	embed_placeholder_option_delete_author: "Elimina l'autore",
	embed_placeholde_option_change_footer_image: "Cambia l'icona del footer",
	embed_placeholder_option_edit_footer: "Modifica il piè di pagina",
	embed_placeholder_option_delete_footer: "Elimina il piè di pagina",
	embed_placeholder_option_edit_thumbnail: "Modifica l'immagine in miniatura",
	embed_placeholder_option_edit_image: "Modifica l'immagine",
	embed_placeholder_option_edit_titleurl: "Modifica l'URL del titolo",
	embed_placeholder_option_edit_color: "Modifica il colore",
	embed_placeholder_option_delete_color: "Elimina il colore",
	embed_btn_save: "Salva l'Embed",
	embed_btn_send: "Invia l'Embed",
	embed_btn_cancel: "Annulla",
	embed_interaction_not_for_you: "Questa interazione non è per te",
	embed_first_message: "Cosa vuoi fare?",
	embed_save_message:
		"<@${authorId}>, **Hai deciso di salvare la configurazione dell'Embed!**```ID dell'Embed: ${embedId}```",
	embed_cancel_message:
		"<@${authorId}>, **Hai deciso di interrompere la configurazione dell'Embed!**",
	embed_send_message:
		"<@${authorId}>, **In quale canale dovrei inviare questo embed?**",
	embed_timeout_getbtn:
		"<@${authorId}>, **Hai impiegato troppo tempo per rispondere, interrompo l'operazione in corso!**",
	embed_choose_0:
		"Invia il link del messaggio di cui vuoi copiare l'embed (clic destro sul messaggio, Copia link del messaggio).",
	embed_choose_1: "Quale titolo desideri includere nel tuo Embed?",
	embed_choose_2: "Il titolo dell'Embed è stato eliminato con successo!",
	embed_choose_3: "Quale descrizione desideri includere nel tuo Embed?",
	embed_choose_4: "La descrizione dell'Embed è stata eliminata con successo!",
	embed_choose_5: "Quale autore desideri includere nel tuo Embed?",
	embed_choose_6: "L'autore dell'Embed è stato eliminato con successo!",
	embed_choose_7: "Quale piè di pagina desideri includere nel tuo Embed?",
	embed_choose_7bis: "Quale icona del footer vuoi includere nel tuo embed?",
	embed_choose_8:
		"Il piè di pagina dell'Embed è stato eliminato con successo!",
	embed_choose_9:
		"Quale immagine in miniatura desideri includere nel tuo Embed?",
	embed_choose_10: "Quale immagine desideri includere nel tuo Embed?",
	embed_choose_11: "Quale URL del titolo desideri includere nel tuo Embed?",
	embed_choose_12:
		"Quale colore desideri includere nel tuo Embed? **www.color-hex.com**",
	embed_choose_12_error:
		"${emoji_No} | Colore non valido! Controlla **www.color-hex.com**",
	embed_choose_13: "Il colore dell'Embed è stato eliminato con successo!",
	embed_send_embed_work:
		"<@${authorId}>, **Hai inviato con successo l'Embed al canale <#${messageContent}>!**",
	embed_copy_bad_guild_msg:
		"La gilda in cui si trova il messaggio non è la stessa di ${guildName}",
	embed_copy_bad_channel_msg:
		"Il canale in cui si trova il messaggio è irraggiungibile!",
	embed_copy_bad_message_msg: "Il messaggio è irraggiungibile!",
	embed_copy_bad_embed_message_msg: "Il messaggio non ha un embed!",
	embed_copy_bad_url_msg:
		"URL non valida, si prega di riprovare. Il formato corretto è: https://discord.com/channels/${messageGuildId}/${channelId}/${id}",
	embed_btn_replace: "Sostituisci l'embed",
	embed_replace_question_msg:
		"Qual è il nuovo URL del messaggio in cui è necessario sostituire l'embed?",
	embed_replace_message:
		"{user}, il nuovo embed ha sostituito l'embed di {messageUrl}",

	// /rolesaver
	rolesaver_embed_title: "Modulo RoleSaver",
	rolesaver_embed_desc:
		"Quando i membri della gilda lasciano il server, i loro ruoli vengono salvati nel database. Ora, quando rientrano, iHorizon restituisce loro i ruoli.",
	rolesaver_embed_fields_1_name: "Abilitare",
	rolesaver_embed_fields_2_name: "Ruoli di amministratore riattribuiti",
	rolesaver_embed_fields_3_name: "Timeout",
	rolesaver_on_off_already_set: "Il modulo è già disabilitato!",
	rolesaver_on_off_embed_title: "Modulo RoleSaver",
	rolesaver_on_off_embed_desc:
		"Quando i membri della gilda lasciano il server, i loro ruoli non vengono salvati nel database. Ora, iHorizon non ripristina più i vecchi ruoli ai membri quando rientrano nel server.",
	rolesaver_on_off_embed_fields_1_name: "Abilitare",

	// /nigthmode
	var_nm_role_app_dont_exist:
		"${emoji_Warning_Icon} Il bot non ha un ruolo applicazione. Si prega di riaggiungere il bot correttamente.\n",
	var_nm_role_app_not_high:
		"${emoji_Warning_Icon} Il bot non è il ruolo più alto. Si prega di metterlo in cima.\n",
	var_nm_role_app_not_admin:
		"${emoji_Warning_Icon} Il ruolo del bot non ha permessi di amministratore.\n",
	var_nm_end_main: "La modalità notturna sta terminando.\n\n",
	var_nm_start_main: "La modalità notturna sta per iniziare.\n\n",
	var_nm_edited_roles: "I seguenti ruoli sono stati modificati:",
	var_nm_running: "avvio",
	var_nm_stopping: "arresto",
	var_nm_running2: "inizia",
	var_nm_stopping2: "termina",
	var_nm_title: "Modalità Notturna",
	var_nm_ping_embed_title: "La modalità notturna ${type}",
	var_nm_ping_embed_fields_0_name: "Intervallo di Tempo",
	var_nm_error_occured:
		"# Si è verificato un problema durante la ${type} modalità notturna.\n",
	nightmode_embed_desc:
		"# ⭐️ Modalità Notturna\n> *Cos'è la modalità notturna?* La modalità notturna è una sicurezza **[creata da iHorizon](https://bot.ihorizon.org)** che permette di disabilitare tutti i permessi di amministratore su un server Discord durante un periodo dato.\n> *Ad esempio, sei su un server Discord con molti staff, vuoi rimuovere tutti i permessi di admin di notte per evitare un raid, uno snipe di vanity Discord, ecc*\n> *Sei nel posto giusto mio caro. **iHorizon sarà sempre la soluzione.***\n\n---\n",
	nightmode_embed_fields_0_name: "Attiva Modulo",
	nightmode_embed_fields_1_name: "Notifica al proprietario del server",
	nightmode_embed_fields_2_name: "Degradare i bot?",
	nightmode_embed_fields_3_name: "Bot in lista bianca",
	nightmode_embed_fields_4_name: "Intervallo di Tempo",
	nightmode_select_placeholder: "Configura la modalità notturna sul server.",
	nightmode_select_0_label: "Attiva modalità notturna",
	nightmode_select_0_desc: "Attiva/Disattiva la modalità notturna.",
	nightmode_select_1_label: "Avvisa il proprietario del server",
	nightmode_select_1_desc:
		"Notifica il proprietario del server durante l'attivazione/disattivazione",
	nightmode_select_2_label:
		"Configura l'intervallo di tempo della modalità notturna",
	nightmode_select_2_desc:
		"Intervallo di tempo in cui i permessi di admin vengono rimossi automaticamente.",
	nightmode_select_3_label: "Degrada i bot",
	nightmode_select_3_desc:
		"I bot dovrebbero essere degradati durante la notte?",
	nightmode_select_4_label: "Cambia fuso orario (UTC)",
	nightmode_select_4_desc:
		"Se hai un orario specifico devi impostarlo (formato numero UTC)",
	nightmode_select1_placeholder:
		"Bot autorizzati ad essere admin durante la notte",
	nightmode_change_timezone_question: "Scegli UTC per il tuo server Discord",
	nightmode_modal_hours_window_fields0_label:
		"Ora di Inizio (es: 21:30 o 2130)",
	nightmode_modal_hours_window_fields1_label:
		"Ora di Fine (es: 06:15 o 0615)",
	nightmode_modal_hours_window_title:
		"Modalità Notturna - Intervallo di Tempo (formato 24h con minuti)",
	nightmode_invalid_hour_morning:
		"${emoji_No} L'ora di inizio non è valida. Usa il formato: 21:30 o 2130",
	nightmode_invalid_hour_night:
		"${emoji_No} L'ora di fine non è valida. Usa il formato: 06:15 o 0615",
	nightmode_utc_timezone_on: "fuso orario UTC su",

	// /git lines
	git_lines_avoiding_spam:
		"Spiacenti, ma per prevenire lo spam, limitiamo il numero di righe visualizzate a 50",
	git_lines_avoiding_limit:
		"Spiacenti ma c'è un limite di 2000 caratteri su Discord, quindi non siamo riusciti a visualizzare lo snippet desiderato",
	git_lines_work: "✅ Git Lines è ora abilitato.",
	git_lines_work_disabled: "❌ Git Lines è ora disabilitato.",
	git_lines_borred_warning:
		"\n-# ${emoji_VC_OpenChat} Ti disturbo? Puoi usare `/git lines` per disabilitare questo modulo!",

	// /counter config
	counter_config_command_action_on:
		"${author}, hai impostato il modulo Contatore su `Acceso`.\nSe il canale non esiste, configuralo con il comando: **/counter channel**.",
	counter_config_command_action_off:
		"${author}, hai impostato il modulo Contatore su `Spento`.",

	// /counter channel
	counter_channel_embed_title: "Modulo Contatore impostato qui!",
	counter_channel_embed_desc:
		"${author} ha impostato il modulo Contatore qui!\nGli utenti ora possono contare in questo canale!",
	counter_channel_command_work:
		"${author}, hai impostato correttamente il modulo Contatore nel canale ${channel}!",
	counter_channel_command_error:
		"${author}, il comando ha restituito un errore. Verifica che il canale specificato esista e che il modulo Contatore sia abilitato!",

	counter_actual_number: "✨ **Numero attuale:** {number}",

	// Comandi per i suggerimenti
	// /impostasuggerimento, /suggerisci

	// /suggerisci accetta
	suggest_accept_not_admin: "Non sei un amministratore!",
	suggest_acceptnot_good_channel:
		"Questa comando deve essere eseguita nel canale del modulo suggerimenti (<#${channel}>)!\nPer favore verifica che il modulo suggerimenti non sia disabilitato!",
	suggest_accept_not_found_db:
		"Il suggerimento non è stato trovato nel mio database!",
	suggest_accept_already_replied:
		"Questo suggerimento ha già ricevuto una risposta!",
	suggest_accept_embed_fields_to_put:
		"Risposta di ${authorUsername} (Accettazione)",
	suggest_accept_command_work:
		"Hai accettato il suggerimento !\nhttps://discord.com/channels/${guildId}/${channelId}/${messageId}",
	suggest_accept_command_error:
		"Il suggerimento non è stato trovato nel canale Discord!",

	// /suggerisci rifiuta
	suggest_deny_not_admin: "Non sei un amministratore!",
	suggest_deny_not_good_channel:
		"Questa comando deve essere eseguita nel canale del modulo suggerimenti (<#${channel}>)!\nPer favore verifica che il modulo suggerimenti non sia disabilitato!",
	suggest_deny_not_found_db:
		"Il suggerimento non è stato trovato nel mio database!",
	suggest_deny_already_replied:
		"Questo suggerimento ha già ricevuto una risposta!",
	suggest_deny_embed_fields_to_put: "Risposta di ${authorUsername} (Rifiuto)",
	suggest_deny_command_work:
		"Hai rifiutato il suggerimento !\nhttps://discord.com/channels/${guildId}/${channelId}/${messageId}",
	suggest_deny_command_error:
		"Il suggerimento non è stato trovato nel canale Discord!",

	// /suggerisci risposta
	suggest_reply_not_admin: "Non sei un amministratore!",
	suggest_reply_not_good_channel:
		"Questa comando deve essere eseguita nel canale del modulo suggerimenti (<#${channel}>)!\nPer favore verifica che il modulo suggerimenti non sia disabilitato!",
	suggest_replynot_found_db:
		"Il suggerimento non è stato trovato nel mio database!",
	suggest_reply_already_replied:
		"Questo suggerimento ha già ricevuto una risposta!",
	suggest_reply_embed_fields_to_put: "Risposta di ${authorUsername}",
	suggest_reply_command_work:
		"Hai inviato una risposta al suggerimento !\nhttps://discord.com/channels/${guildId}/${channelId}/${messageId}",
	suggest_reply_command_error:
		"Il suggerimento non è stato trovato nel canale Discord!",

	// /suggerisci elimina
	suggest_delete_not_delete: "Non sei un amministratore!",
	suggest_delete_not_good_channel:
		"Questa comando deve essere eseguita nel canale del modulo suggerimenti (<#${channel}>)!\nPer favore verifica che il modulo suggerimenti non sia disabilitato!",
	suggest_delete_not_found_db:
		"Il suggerimento non è stato trovato nel mio database!",
	suggest_delete_command_work: "Hai eliminato il suggerimento !",
	suggest_delete_command_error:
		"Il suggerimento non è stato trovato nel canale Discord!",

	// /impostasuggerimento disattiva
	// /suggest status
	suggest_not_staff: "Non hai il permesso di gestire i suggerimenti.",
	suggest_status_pending: "In attesa",
	suggest_status_reviewing: "In revisione",
	suggest_status_accepted: "Accettato",
	suggest_status_planned: "Pianificato",
	suggest_status_implemented: "Implementato",
	suggest_status_denied: "Rifiutato",
	suggest_notify_status:
		"<@${authorId}>, il tuo suggerimento ora è **${status}**.",
	suggest_notify_reply:
		"<@${authorId}>, lo staff ha risposto al tuo suggerimento.",
	suggest_button_reply: "Rispondi",
	suggest_modal_title: "Rispondi al suggerimento",
	suggest_modal_label: "Il tuo messaggio",
	suggest_status_command_work:
		"Il suggerimento ora è **${status}**.\nhttps://discord.com/channels/${guildId}/${channelId}/${messageId}",

	// /suggest list
	suggest_list_title: "Suggerimenti",
	suggest_list_empty: "Nessun suggerimento da mostrare.",
	suggest_list_footer: "${shownCount} di ${totalCount}",

	// /setsuggest staff-role
	setsuggest_staff_role_set:
		"${author}, il ruolo staff dei suggerimenti ora è ${role}.",
	setsuggest_staff_role_removed:
		"${author}, il ruolo staff dei suggerimenti è stato rimosso.",

	setsuggest_disable_not_admin: "Non sei un amministratore!",
	setsuggest_disable_pw_on: "${author}, hai attivato il modulo suggerimenti!",
	setsuggest_disable_pw_off:
		"${author}, hai disattivato il modulo suggerimenti!",

	// /impostasuggerimento canale
	setsuggest_channel_not_admin: "Non sei un amministratore!",
	setsuggest_channel_already_set_with_that:
		"${author}, il canale del modulo suggerimenti è già configurato in ${channel} !",
	setsuggest_channel_embed_title:
		"Il modulo suggerimenti è stato impostato qui !",
	setsuggest_channel_embed_desc:
		"Ora, tutti gli utenti autorizzati ad inviare messaggi qui possono suggerire semplicemente inviando un messaggio!",
	setsuggest_channel_command_work:
		"${author}, hai impostato il canale del modulo suggerimenti su ${channel}!",

	// Comando di sicurezza
	// /sicurezza

	// /sicurezza disattiva
	security_disable_not_admin: "Non sei un amministratore!",
	security_disable_pw_on: "${author}, hai attivato il modulo di sicurezza!",
	security_disable_pw_off:
		"${author}, hai disattivato il modulo di sicurezza.",

	// /sicurezza ruolo-da-assegnare
	security_role_to_give_not_admin: "Non sei un amministratore!",
	security_role_to_give_command_work:
		"${author}, hai impostato il ruolo ${role} per il modulo di sicurezza!",

	// /sicurezza canale
	security_channel_not_admin: "Non sei un amministratore!",
	security_channel_command_work:
		"${author}, hai impostato il canale ${channel} per il modulo di sicurezza!",

	// /security captcha-mode
	security_captcha_mode_channel:
		"${author}, i captcha vengono ora pubblicati nel canale di verifica, visibili a tutti.",
	security_captcha_mode_thread:
		"${author}, ogni nuovo membro riceve ora il captcha in un thread privato di ${channel}, eliminato una volta superato o fallito.",
	security_captcha_mode_no_channel:
		"Scegli prima il canale di verifica con `/security channel`.",
	security_captcha_mode_bot_missing_perms:
		"Non posso aprire thread privati in ${channel}: lì mi manca ${permissions}.",
	security_captcha_mode_members_missing_perms:
		"I nuovi membri non potranno ancora rispondere: manca loro ${permissions} in ${channel}.",

	// /security captcha-timeout
	security_captcha_timeout_set:
		"${author}, i nuovi membri ora hanno ${seconds} secondi per risolvere il loro captcha.",
	security_captcha_timeout_invalid:
		"Scegli quanti secondi dura il captcha, tra 30 e 600.",

	// Comando di Pianificazione
	// /pianifica

	// /pianifica
	schedule_menu_placeholder: "Cosa vuoi fare?",
	schedule_menu_choice_0: "Crea Pianificazione",
	schedule_menu_choice_1: "Elimina Pianificazione",
	schedule_menu_choice_2: "Elimina Tutte le Pianificazioni",
	schedule_menu_choice_3: "Elenca Tutte le Pianificazioni",
	schedule_modal_title: "Gestore Pianificazioni",
	schedule_modal_fields_1_label: "Nome della Pianificazione?",
	schedule_modal_fields_2_label: "Descrizione della Pianificazione?",
	schedule_modal_fields_3_label: "Tra quanto? (6d, 2h, 10m, 10s)",
	schedule_modal_fields_3_placeholder: "2h, 1d, 30m",
	schedule_delete_placeholder: "Scegli il promemoria da eliminare",
	schedule_delete_pick:
		"Scegli nel menu qui sotto il promemoria da eliminare.",
	schedule_deleteall_ask:
		"Eliminare tutti i tuoi promemoria? Non si può annullare.",
	schedule_delete_not_found:
		"Non esiste una PIANIFICAZIONE (${arg0}) per questo membro!",
	schedule_delete_title_embed: "Eliminazione di una Pianificazione (${arg0})",
	schedule_delete_confirm: "Pianificazione eliminata!",
	schedule_deleteall_title_embed: "Eliminazione di Tutte le Pianificazioni",
	schedule_deleteall_desc_embed:
		"Tutte le tue Pianificazioni sono state eliminate!",
	schedule_deleteall_confirm:
		"Tutte le tue pianificazioni sono state eliminate!",
	schedule_deleteall_cancel: "L'azione `ELIMINA_TUTTE` è stata annullata!",
	schedule_list_not_schedule:
		"Non esiste una PIANIFICAZIONE per questo membro!",
	schedule_list_title_embed: "Elenca tutte le Pianificazioni",
	schedule_list_fields_embed:
		"**Terminato il**: ${expiresAt}```${title}``````${description}```\n",
	schedule_list_content_message:
		"Questa è la lista di tutte le tue pianificazioni!",
	schedule_create_title_embed: "Creazione di una Pianificazione",
	schedule_create_not_number_time:
		"${author}, la tua risposta (il tempo in cui desideri ricevere la notifica per questa pianificazione) non è un numero!",
	schedule_create_limit_reached:
		"${author}, hai già ${max} promemoria. Eliminane uno prima di crearne uno nuovo.",
	schedule_create_embed_fields_name_confirm: "Data di Notifica",
	schedule_create_embed_title_confirm:
		"Pianificazione #${scheduleCode} creata!",
	schedule_create_confirm_msg:
		"${author}, la tua pianificazione è stata creata!\nCodice: `${scheduleCode}`",

	// Comando PFPS
	// /pfps channel, /pfps config

	// /pfps config
	pfps_config_not_admin:
		":x: Non hai le autorizzazioni di amministratore per eseguire questo comando",
	pfps_config_command_action_on:
		"${author}, hai impostato il modulo PFPS su 'Acceso'.\nSe il canale non esiste, configuralo con il comando: **/pfps channel**.",
	pfps_config_command_action_off:
		"${author}, hai impostato il modulo PFPS su 'Spento'.",

	// /pfps channel
	pfps_channel_not_admin:
		":x: Non hai le autorizzazioni di amministratore per eseguire questo comando",
	pfps_channel_embed_title: "Modulo PFPS impostato qui!",
	pfps_channel_embed_desc:
		"${author} ha impostato il modulo PFPS qui!\nOra ogni 15 secondi, iHorizon invierà un avatar di un utente casuale in questa gilda!\nFarò del mio meglio!",
	pfps_channel_command_work:
		"${author}, hai impostato con successo il modulo PFPS nel canale ${channel} !",
	pfps_channel_command_error:
		"${author}, il comando ha restituito un errore. Verifica che il canale specificato esista e che il modulo PFPP sia attivo!",

	// Protection Module
	// /protect, /allowlist add, /allowlist remove, /allowlist show

	// /protect panel
	authorization_actions_not_permited:
		"Solo il proprietario del server può modificare la regola di autorizzazione del modulo di protezione!",
	authorization_actions_everyone: "Tutti",
	authorization_actions_allowlist: "Membro(i) della lista bianca",
	authorization_actions_nobody:
		"Nessuno. (Tranne il proprietario del server)",
	protect_panel_title: "Pannello di controllo Protect",
	protect_panel_desc:
		"Configura ogni regola di protezione: attivala o disattivala, scegli chi può bypassarla e imposta la sanzione applicata al membro responsabile.",
	protect_panel_global_label: "Sanzione globale",
	protect_panel_global_hint:
		"Si applica a ogni regola senza sanzione propria",
	protect_panel_select_placeholder: "Seleziona una regola da configurare",
	protect_panel_mode_placeholder: "Seleziona chi può bypassare questa regola",
	protect_panel_sanction_placeholder: "Seleziona la sanzione da applicare",
	protect_panel_bypass_label: "Bypass",
	protect_panel_sanction_label: "Sanzione",
	protect_panel_rule_help:
		"Quando questa regola viene attivata, l'azione viene annullata automaticamente e la sanzione viene applicata al membro responsabile.",
	protect_panel_enable_button: "Attiva",
	protect_panel_disable_button: "Disattiva",
	protect_panel_all_rules: "Tutte le regole",
	protect_panel_all_rules_desc: "Modifica tutte le regole in una volta",
	protect_panel_all_status: "${enabledCount}/${ruleCount} regole attivate",
	protect_panel_all_help:
		"L'esclusione e la sanzione valgono per tutte le regole attive in una volta.",
	protect_panel_all_mixed: "Misto",
	protect_panel_enable_all_button: "Attiva tutte",
	protect_panel_disable_all_button: "Disattiva tutte",
	protect_panel_all_mode_saved:
		"**${ruleCount}** regole ora lasciano passare: **${mode}**.",
	protect_panel_all_sanction_saved:
		"La sanzione di **${ruleCount}** regole è ora: **${sanction}**.",
	protect_panel_all_enabled: "**${ruleCount}** regole sono ora attivate!",
	protect_panel_all_disabled: "**${ruleCount}** regole sono ora disattivate!",
	protect_panel_back_button: "Indietro",
	protect_panel_refresh_button: "Aggiorna",
	protect_panel_close_button: "Chiudi pannello",
	protect_panel_rule_enabled: "La regola **${rule}** è ora attiva!",
	protect_panel_rule_disabled: "La regola **${rule}** è ora disattiva!",
	protect_panel_mode_saved:
		"La regola **${rule}** ora viene bypassata da: **${mode}**.",
	protect_panel_sanction_saved:
		"La sanzione di **${rule}** ora è: **${sanction}**.",
	protect_panel_global_saved: "La sanzione globale ora è: **${sanction}**.",
	protect_panel_api_error:
		"Non ho potuto applicare questa modifica, assicurati che abbia il permesso `Amministratore` e riprova.",
	protect_panel_sanction_global: "Valore globale predefinito",
	protect_panel_sanction_cancel: "Annulla solo le azioni",
	protect_panel_sanction_derank: "Annulla + Derank",
	protect_panel_sanction_ban: "Annulla + Ban",
	protect_panel_sanction_kick: "Annulla + Kick",
	protect_panel_sanction_mute: "Annulla + Mute (10 min)",
	protect_panel_group_server: "Server e webhook",
	protect_panel_group_channels: "Canali",
	protect_panel_group_roles: "Ruoli",
	protect_panel_group_members: "Membri",
	protect_panel_rule_webhook_name: "Webhook",
	protect_panel_rule_updateguild_name: "Modifiche al server",
	protect_panel_rule_createchannel_name: "Creazione canali",
	protect_panel_rule_updatechannel_name: "Modifiche ai canali",
	protect_panel_rule_deletechannel_name: "Eliminazione canali",
	protect_panel_rule_createrole_name: "Creazione ruoli",
	protect_panel_rule_deleterole_name: "Eliminazione ruoli",
	protect_panel_rule_updaterole_name: "Modifiche ai ruoli",
	protect_panel_rule_updatemember_name: "Modifiche ai ruoli dei membri",
	protect_panel_rule_banmembers_name: "Bannare membri",
	protect_panel_rule_kickmember_name: "Espellere membri",
	protect_panel_rule_unbanmembers_name: "Sbannare membri",
	protect_panel_rule_add_admin_roles_name: "Concessione ruoli admin",
	// /lista bianca mostra
	allowlist_show_not_permited:
		"Non sei autorizzato a usare questo comando! Devi essere nella lista bianca!",
	allowlist_show_embed_author: "Lista bianca",

	// /aggiungi alla lista bianca
	allowlist_add_not_permited:
		"Non sei autorizzato a usare questo comando! Devi essere nella lista bianca!",
	allowlist_add_not_owner:
		"Solo il proprietario del server può aggiungere/rimuovere utenti dalla lista bianca!",
	allowlist_add_already_in:
		"Il membro che vuoi aggiungere dalla lista bianca è già presente!",
	allowlist_add_command_work: "${member} è stato aggiunto alla lista bianca!",

	// /elimina dalla lista bianca
	allowlist_delete_not_permited:
		"Non sei autorizzato a usare questo comando! Devi essere nella lista bianca!",
	allowlist_delete_not_owner:
		"Solo il proprietario del server può aggiungere/rimuovere utenti dalla lista bianca!",
	allowlist_delete_member_unreachable:
		"Il membro che volevi rimuovere dalla lista bianca non è raggiungibile!",
	allowlist_delete_cant_remove_owner:
		"Non è possibile rimuovere il proprietario del server dalla lista bianca!",
	allowlist_delete_isnt_in:
		"Il membro che vuoi rimuovere dalla lista bianca non è presente!",
	allowlist_delete_command_work:
		"${member} è stato rimosso dalla lista bianca!",

	// Custom Tag Module
	// /tag create, ... delete, ... edit, ... list, ... info

	tag_name: "Tag",
	tag_embed_created_at: "Creato il",
	tag_embed_last_update: "Ultimo aggiornamento",
	tag_embed_last_updated_by: "Ultimo aggiornamento da",

	// /tag create
	tag_create_not_permited:
		"Non hai il permesso di creare un tag.\nHai bisogno dei permessi di amministratore o di essere nella whitelist (`tag wlroles-create`).",
	tag_create_not_good_name:
		"Il nome del tag non deve contenere spazi né punti e non deve superare i 16 caratteri.",
	tag_create_command_work: "Il tag `${tag_name}` è stato creato.",
	tag_create_already_exist: "Il tag esiste già.",
	tag_create_embed_doesnt_exist: "L'embed non esiste.",

	// /tag delete
	tag_no_one_found: "Non ci sono tag salvati in questo server!",
	tag_delete_dnt_exist: "Il tag `${tag_name}` non esiste.",
	tag_delete_command_ok: "Il tag `${tag_name}` è stato eliminato.",

	// /tag info
	tag_doesnt_exist: "Il tag `${tag_name}` non esiste!",

	// /tag wlcreate
	tag_wlcreate_embed_title: "Whitelist creazione - Tag",
	tag_wlcreate_embed_desc: "Tutti i ruoli che possono creare tag.",

	// /tag wluse
	tag_wluse_embed_title: "Whitelist utilizzo - Tag",
	tag_wluse_embed_desc: "Tutti i ruoli che possono utilizzare tag.",

	// /tag list
	tag_list_no_anything: "Non ci sono tag salvati in questo server!",

	// /tag use
	tag_use_not_allowed:
		"Non hai il permesso di utilizzare il tag `${tag_name}`.\nHai bisogno dei permessi di amministratore o puoi chiedere al proprietario del tag <@${createBy}> di aggiungerti alla whitelist (`tag wlroles-use`).",
	tag_use_empty: "Il tag `${tag_name}` è vuoto: non ha né testo né embed.",
	tag_use_command_work: "Il tag `${tag_name}` è stato inviato.",

	// /tag edit
	tag_edit_error_perm:
		"Per modificare il tag, devi avere i permessi di amministratore o essere il proprietario del tag.",
	tag_edit_command_ok:
		"Il nome del tag corrente è stato modificato da **`${current_tag_name}`** a **`${new_tag_name}`**",

	// Modulo TempVoice
	// /testo, /voce, /stato, /personale

	// Interfaccia /voce per impostare il canale di testo
	tempvoice_if_text_not_admin:
		"<@${authorId}>, non sei autorizzato a usare questo comando!",
	tempvoice_if_text_desc_embed:
		"## Interfaccia TempVoice\nQuesta **interfaccia** può essere utilizzata per gestire canali vocali temporanei.\n",
	tempvoice_if_text_fields_value_limit:
		"${emoji_VC_Limit} **Modifica limite**",
	tempvoice_if_text_fields_value_name: "${emoji_VC_Name} **Modifica nome**",
	tempvoice_if_text_fields_value_region:
		"${emoji_VC_Region} **Modifica regione**",
	tempvoice_if_text_fields_value_trust: "${emoji_VC_Trust} **Affidabilità**",
	tempvoice_if_text_fields_value_untrust:
		"${emoji_VC_Untrust} **Non fidarsi**",
	tempvoice_if_text_fields_value_block: "${emoji_VC_Block} **Blocca**",
	tempvoice_if_text_fields_value_unblock: "${emoji_VC_Unblock} **Sblocca**",
	tempvoice_if_text_fields_value_claim: "${emoji_VC_Claim} **Richiedi**",
	tempvoice_if_text_fields_value_privacy: "${emoji_VC_Privacy} **Privacy**",
	tempvoice_if_text_fields_value_transfer:
		"${emoji_VC_Transfer} **Trasferisci**",
	tempvoice_if_text_fields_value_delete: "${emoji_VC_Delete} **Elimina**",

	// Interfaccia /voce per impostare il canale vocale
	tempvoice_vc_not_admin:
		"<@${authorId}>, non sei autorizzato a usare questi comandi!",

	// Interfaccia /voce per impostare il ruolo dello staff
	tempvoice_staff_not_admin:
		"<@${authorId}>, non sei autorizzato a usare questo comando!",
	tempvoice_staff_desc_embed:
		"## Ruolo dello staff TempVoice\nI ruoli qui ora possono entrare nel canale e moderarlo!\n",

	// Modulo Confessioni
	// /cooldown, /disable, /channel

	// /confession channel
	confession_channel_command_work:
		"Il pannello delle confessioni è stato inviato a ${channel}",
	confession_channel_log_embed_title: "Modulo SetChannel Confessioni",
	confession_channel_log_embed_desc:
		"${author} ha impostato il canale su ${channel}",

	// /confession cooldown
	confession_coolodwn_command_work:
		"${author}, il tempo di attesa per la confessione è ora di **${time}**!",
	confession_cooldown_log_embed_title: "Modulo SetCooldown Confessioni",
	confession_cooldown_log_embed_desc:
		"${author} ha impostato il tempo di attesa su `${time}`",

	// /confession disable
	confession_disable_command_work_on:
		"Il modulo delle confessioni è ora abilitato.",
	confession_disable_command_work_off:
		"Il modulo delle confessioni è ora disabilitato.",
	confession_log_embed_title_on_enable: "Abilita/Disabilita Confessioni",
	confession_log_embed_desc_on_enable:
		"${author} ha abilitato il modulo delle confessioni!",
	confession_log_embed_desc_on_disabled:
		"${author} ha disabilitato il modulo delle confessioni!",

	// /confession delete
	confession_sent_confirmation:
		"${emoji_Confession_Sent} La tua confessione **#${code}** è stata pubblicata.",
	confession_not_found:
		"Nessuna confessione trovata con il codice **#${code}**.",
	confession_delete_command_work:
		"La confessione **#${code}** è stata eliminata.",
	confession_delete_log_embed_title: "Confessione eliminata",
	confession_delete_log_embed_desc:
		"${author} ha eliminato la confessione **#${code}**",

	// /confession ban
	confession_ban_command_work:
		"L'autore della confessione **#${code}** non può più confessarsi su questo server.",
	confession_ban_already:
		"L'autore della confessione **#${code}** è già bannato.",
	confession_ban_author_expired:
		"Questa confessione è troppo vecchia: il suo autore viene dimenticato dopo 90 giorni.",
	confession_ban_log_embed_title: "Autore di confessione bannato",
	confession_ban_log_embed_desc:
		"${author} ha bannato l'autore della confessione **#${code}**",
	confession_banned_error:
		"Sei bannato dal modulo confessioni su questo server.",

	// /confession unban
	confession_unban_command_work:
		"Il ban collegato alla confessione **#${code}** è stato revocato.",
	confession_unban_not_found:
		"Nessun ban è collegato alla confessione **#${code}**.",
	confession_unban_log_embed_title: "Autore di confessione sbannato",
	confession_unban_log_embed_desc:
		"${author} ha revocato il ban collegato alla confessione **#${code}**",

	// /confession thread
	confession_thread_enabled:
		"D'ora in poi, quando qualcuno confessa, creo un thread di discussione sotto l'embed.",
	confession_thread_disabled:
		"Non creo un thread di discussione sotto l'embed.",

	// Modulo AntiSpam
	// /antispam manage

	// /antispam manage
	antispam_manage_embed_title: "Configurazioni del Modulo AntiSpam",
	antispam_manage_choices_1_label: "Abilita modulo",
	antispam_manage_choices_1_desc: "Abilita o disabilita il modulo antispam",
	antispam_manage_choices_2_label: "Ignora i Bot",
	antispam_manage_choices_2_desc: "Ignora lo spamming dei bot nel server",
	antispam_manage_choices_3_label: "Tipo di punizione",
	antispam_manage_choices_3_desc: "Che tipo di sanzione darò all'utente?",
	antispam_manage_choices_4_label: "Tempo di punizione",
	antispam_manage_choices_4_desc: "Quanto dura la sanzione",
	antispam_manage_choices_5_label: "Moltiplicatore del tempo di punizione",
	antispam_manage_choices_5_desc:
		"Se la durata della sanzione viene moltiplicata per ogni punizione",
	antispam_manage_choices_6_label: "Rimuovi messaggi",
	antispam_manage_choices_6_desc: "Elimina il messaggio di spam",
	antispam_manage_choices_7_label: "Intervallo massimo tra i messaggi",
	antispam_manage_choices_7_desc:
		"Intervallo massimo tra i messaggi per considerarli spam",
	antispam_manage_choices_8_label: "Max messaggi duplicati",
	antispam_manage_choices_8_desc:
		"Quantità massima di messaggi duplicati prima della sanzione",
	antispam_manage_choices_9_label: "Intervallo massimo tra duplicati",
	antispam_manage_choices_9_desc:
		"L'intervallo tra messaggi duplicati per segnalare l'utente",
	antispam_manage_choices_10_label: "Max messaggi simili",
	antispam_manage_choices_10_desc:
		"Quantità massima di messaggi simili prima della sanzione",
	antispam_manage_choices_12_label: "Soglia prima della punizione",
	antispam_manage_choices_12_desc: "La soglia massima prima della punizione",
	antispam_manage_select_menu_punish_mute_label: "Silenzia membri",
	antispam_manage_modal_title: "Modale AntiSpam",
	antispam_manage_button_label: "Salva configurazione",
	antispam_manage_preset_level1_name: "Modalità Rilassata",
	antispam_manage_preset_level2_name: "Modalità Guardia",
	antispam_manage_preset_level3_name: "Modalità Protezione Estrema",
	antispam_manage_button_preset_label: "Carica preimpostazione",
	antispam_manage_selectstring_preset_label: "Configurazioni predefinite",

	// /antispam bypass-roles
	antispan_bypassroles_embed_desc:
		"Tutti i ruoli sottostanti possono bypassare il modulo antispam",

	// /antispam bypass-roles
	antispam_manage_ignored_channels_label: "Canali ignorati",
	antispam_ignorechannels_embed_desc:
		"Tutti i messaggi inviati in uno dei canali sottostanti possono bypassare il modulo antispam.",

	// Stats Module
	// /stats ustats

	// /stats ustats
	header_h1_value: "Statistiche dei messaggi di {author_username}",
	messages_word: "Messaggi",
	voice_activity: "Attività vocale",
	minutes_word: "Minuti",
	top_voice: "Canali vocali principali",
	top_message: "Canali di messaggi principali",
	var_members: "membro/i",

	// Starboard Module
	// lazy

	// /starboard channel
	starboard_channel_command_ok:
		"${emoji_Yes} | **Il canale Starboard è ora impostato su: ${channel}**. Quando i membri del server reagiranno con '⭐' e la soglia di **`${threshold}`** sarà superata, il messaggio verrà inviato a ${channel}!",

	// /starboard config
	starboard_config_command_ok:
		"${emoji_Yes} | **Il modulo Starboard è ora ${action}**",

	// /starboard threshold
	starboard_threshold_command_ok:
		"${emoji_Yes} | Quando i membri del server reagiranno con '⭐' e la soglia di **`${amount}`** sarà superata, il messaggio verrà inviato al canale specificato!",

	// /starboard create-thread
	starboard_create_thread_command_ok:
		"${emoji_Yes} | Quando i membri del server reagiranno con '⭐' e la soglia di **`${amount}`** sarà superata, il messaggio verrà inviato al canale specificato **`${action}`**",
	starboard_create_thread_yes: "e verrà creato un thread di discussione",
	starboard_create_thread_no:
		"e non verrà creato alcun thread di discussione",

	// /skullboard channel
	skullboard_channel_command_ok:
		"${emoji_Yes} | **Il canale Skullboard è ora definito come: ${channel}**. Ora, quando i membri del server reagiscono con '💀' ai messaggi e la soglia di **`${threshold}`** viene superata, il messaggio viene inviato a ${channel}!",

	// /skullboard config
	skullboard_config_command_ok:
		"${emoji_Yes} | **Il modulo Skullboard è ora ${action}**",

	// /skullboard threshold
	skullboard_threshold_command_ok:
		"${emoji_Yes} | Ora, quando i membri del server reagiscono con '💀' ai messaggi e la soglia di **`${amount}`** viene superata, il messaggio viene inviato al canale specificato!",

	// /skullboard create-thread
	skullboard_create_thread_command_ok:
		"${emoji_Yes} | Ora, quando i membri del server reagiscono con '💀' ai messaggi e la soglia di **`${amount}`** viene superata, il messaggio viene inviato al canale specifico **`${action}`**",

	// Modulo di Notifica
	// autore della notifica, configurazione della notifica

	// /notifier author add
	notifier_author_add_author_doesnt_exist:
		"L'autore non esiste. Verifica l'ID.",

	// /notifier config channel
	notifier_config_channel_logsEmbed_title: "Modulo del Canale di Notifica",
	notifier_config_channel_logsEmbed_desc:
		"<@${authorId}> ha impostato il modulo del Canale di Notifica su ${channel}",
	notifier_config_message_command_ok:
		"Ora, quando uno Streamer/YouTuber/Twitcher pubblica un video, invierò un messaggio in ${channel}",

	// /notifier config message
	notifier_config_message_helpEmbed_title:
		"Messaggio di Notifica Personalizzato",
	notifier_config_message_helpEmbed_desc:
		"{artistAuthor} => Il nome utente dello Streamer/YouTuber\n{artistLink} => Il link al canale dello Streamer/YouTuber\n{mediaURL} => L'URL del video dello Streamer/YouTuber",
	notifier_config_message_embed_fields_notifyMessage: "Messaggio di Notifica",
	notifier_config_message_awaiting_response:
		"Scrivi il messaggio di notifica.",
	notifier_config_message_command_work_on_enable:
		"${emoji_GreenTick} | Messaggio di notifica impostato con successo.",

	// Modulo Blogger

	blogger_generateBlogsEmbed_embed_desc:
		"Elenco dei feed RSS configurati:\n\n",
	blogger_generateBlogsEmbed_embed_title: "📰 Configurazione Blog RSS",
	blogger_generateConfigurationEmbed_embed_title: "📰 Configurazione Blogger",
	blogger_no_rss: "Nessun feed RSS configurato.",
	blogger_generateConfigurationEmbed_embed_fields_1_name: "Stato",
	blogger_generateConfigurationEmbed_embed_fields_2_name: "Totale Blog",
	blogger_unknown_blog: "Blog sconosciuto",
	blogger_on_new_article_default_message:
		"📰 Nuovo articolo pubblicato!\n**{articleTitle}** di {articleAuthor}\n{articleLink}",
	blogger_config_status_enabled:
		"✅ Il modulo Blogger è stato **abilitato**. I feed RSS verranno monitorati.",
	blogger_config_status_disabled:
		"❌ Il modulo Blogger è stato **disabilitato**. I feed RSS non verranno monitorati.",
	blogger_config_message_helpEmbed_desc:
		"{articleTitle} => Il titolo dell'articolo\n{articleAuthor} => L'autore dell'articolo\n{articleLink} => Il link dell'articolo\n{blogName} => Il nome del blog",
	blogger_read_article: "Leggi articolo",
	blogger_blog_add_invalid_channel:
		"Tipo di canale non valido. Seleziona un canale di testo.",
	blogger_blog_add_success:
		"✅ Il feed RSS **${validationName}** è stato aggiunto! Le notifiche saranno inviate a ${channel} (ID: `${blogId}`)",
	blogger_blog_add_invalid_rss:
		"❌ Il feed RSS fornito non è valido o non è raggiungibile. Controlla l’URL e riprova.",
	blogger_blog_remove_success:
		"✅ Il feed RSS con ID `${blogId}` è stato rimosso.",
	blogger_blog_remove_not_found: "❌ Nessun feed RSS trovato con questo ID.",
	lastfm_module_not_configured:
		"${emoji_No} | Il modulo Last.fm non è configurato sul bot. Imposta `LASTFM_API_KEY` e `LASTFM_SHARED_SECRET` nel file `.env` del bot.",
	lastfm_config_login_required:
		"${emoji_No} | Devi usare `/lastfm login` prima di attivare il modulo.",
	lastfm_config_enabled:
		"${emoji_Yes} | Lo scrobbling di Last.fm è ora attivato per il tuo account.",
	lastfm_config_disabled:
		"${emoji_Yes} | Lo scrobbling di Last.fm è ora disattivato per il tuo account.",
	lastfm_login_invalid_session:
		"${emoji_No} | Last.fm non ha restituito una sessione valida.",
	lastfm_login_success:
		"${emoji_Yes} | Il tuo account Last.fm `${username}` è ora collegato e lo scrobbling è stato attivato.",
	lastfm_card_title: "${emoji_LastFM_Logo} Last.fm · ${user}",
	lastfm_status_not_linked:
		"Nessun account Last.fm collegato. Collega il tuo con `/lastfm login`: ogni brano che ascolti con iHorizon in un canale vocale verrà registrato sul tuo profilo.",
	lastfm_status_now_title: "### ${emoji_Player_Listening} In ascolto",
	lastfm_track_line: "${title} — ${artist}",
	lastfm_status_now_scrobbled: "Registrato sul tuo profilo.",
	lastfm_status_now_short: "Meno di 30 secondi: Last.fm non lo accetta.",
	lastfm_status_now_paused: "In pausa: lo scrobble aspetta la musica.",
	lastfm_status_now_pending: "Registrato ${when}, se continui ad ascoltare.",
	lastfm_field_account: "Account",
	lastfm_field_scrobbling: "Scrobbling",
	lastfm_scrobbling_on: "${emoji_Yes} attivo",
	lastfm_scrobbling_off: "${emoji_No} disattivo",
	lastfm_field_scrobbles: "Scrobble",
	lastfm_field_linked: "Collegato",
	lastfm_status_how:
		"I brani ascoltati con iHorizon vanno sul tuo profilo dopo averne sentito metà (al massimo 4 minuti), da 30 secondi in su.",
	lastfm_button_profile: "Profilo Last.fm",
	lastfm_period_7day: "ultimi 7 giorni",
	lastfm_period_1month: "ultimo mese",
	lastfm_period_3month: "ultimi 3 mesi",
	lastfm_period_6month: "ultimi 6 mesi",
	lastfm_period_12month: "ultimo anno",
	lastfm_period_overall: "da sempre",
	lastfm_overview_title: "${emoji_LastFM_Logo} ${name}",
	lastfm_overview_subtitle: "${user} · ${account}",
	lastfm_overview_country: "${emoji_LastFM_Country} ${country}",
	lastfm_overview_since: "registra dal ${date}",
	lastfm_field_artists: "Artisti",
	lastfm_field_albums: "Album",
	lastfm_field_tracks: "Brani",
	lastfm_overview_recent: "### ${emoji_LastFM_Recent} Ultimi brani",
	lastfm_overview_now: "### ${emoji_Player_Listening} In riproduzione",
	lastfm_overview_private: "Nascosto su Last.fm.",
	lastfm_overview_empty: "Ancora niente.",
	lastfm_overview_top_artists: "### ${emoji_Micro} Top artisti · ${period}",
	lastfm_overview_top_tracks:
		"### ${emoji_Player_Playlist} Top brani · ${period}",
	lastfm_overview_top_albums:
		"### ${emoji_LastFM_Album} Top album · ${period}",
	lastfm_overview_plays: "${count} ascolti",
	lastfm_overview_not_linked:
		"${user} non ha ancora collegato un account Last.fm (`/lastfm login`).",
	lastfm_overview_unavailable:
		"${emoji_No} Last.fm non ha risposto: riprova tra un momento.",
	lastfm_api_error_login:
		"${emoji_No} | Impossibile connettersi a Last.fm: ${error}",
	lastfm_api_error_nowplaying:
		"${emoji_No} | Impossibile notificare il Now Playing a Last.fm: ${error}",
	lastfm_api_error_scrobble:
		"${emoji_No} | Impossibile eseguire lo scrobble di questo brano: ${error}",
	lastfm_api_error_unknown: "errore sconosciuto",

	// Module AuthRestore
	// role, set, delete, get, force-join

	rc_key_doesnt_exist:
		"${emoji_No} Il modulo AuthRestore con la chiave: **${secretCode}** non esiste!",
	rc_verify: "Verifica",
	rc_card_title: "AuthRestore",
	rc_card_tab_overview: "Panoramica",
	rc_card_tab_members: "Membri",
	rc_card_tab_stats: "Statistiche",
	rc_card_role: "**Ruolo dopo la verifica**: ${role}",
	rc_card_members:
		"**Membri verificati**: ${memberCount} (${hereCount} sul server)",
	rc_card_key_uses: "**Utilizzi della chiave**: ${useCount}",
	rc_card_created: "**Creato** ${date} da ${author}",
	rc_card_last: "**Ultima verifica**: ${date}",
	rc_card_key_note:
		"Tieni la tua chiave privata: chi ce l'ha può vedere i tuoi membri verificati e portarli sul proprio server.",
	rc_card_members_empty: "Nessuno si è ancora verificato.",
	rc_card_member_verified: "verificato ${date}",
	rc_card_stats_failed:
		"Non è stato possibile disegnare le statistiche. Riprova tra un momento.",
	rc_stats_last_30_days: "Ultimi 30 giorni",
	rc_stats_here: "Sul server",
	rc_card_role_title: "Ruolo aggiornato",
	rc_card_role_changed:
		"I membri che si verificano da ora in poi ricevono ${role}. Quelli già verificati mantengono il loro ruolo.",
	rc_card_forcejoin_text:
		"Aggiunge tutti i membri verificati che non sono ancora su questo server. La tua chiave attuale viene poi sostituita da una nuova, che ricevi in privato.",
	rc_card_forcejoin_todo: "**Da aggiungere**: ${addCount}",
	rc_card_forcejoin_added: "**Aggiunti**: ${addedCount} / ${addCount}",
	rc_card_forcejoin_running: "Aggiunta dei membri in corso…",
	rc_card_forcejoin_done:
		"Fatto: i membri contati qui sotto sono stati aggiunti.",
	rc_card_ready_title: "AuthRestore è pronto",
	rc_card_ready_text:
		"I membri che cliccano **${verify}** in ${msgLink} e accedono con Discord vengono salvati e ricevono ${role}. Con la tua chiave, `/authrestore force-join` li riporta su un server.",
	rc_card_key: "**La tua chiave**: ||${secretCode}||",
	rc_img_created: "creato il ${date} da ${author}",
	rc_img_role: "Ruolo: ${role}",
	rc_img_trend: "rispetto ai 30 giorni prima",
	rc_img_summary: "${totalCount} in tutto · picco di ${peakCount} il ${date}",
	rc_img_empty: "Nessuna verifica negli ultimi 30 giorni",
	rc_img_last: "Ultima ${date}",
	rc_img_others: "Altre",
	rc_img_average: "${average} al giorno in media",
	rc_img_since: "dal ${date}",

	// /verify
	verify_panel_title: "Verifica",
	verify_panel_desc:
		"Ti diamo il benvenuto su **${guild}**! Verifica il tuo account per entrare: premi il pulsante e accedi con Discord.",
	verify_panel_privacy:
		"Il tuo indirizzo IP non viene mai salvato: solo un'impronta sicura della tua connessione, illeggibile e legata a questo server, conservata ${dayCount} giorni per individuare gli account secondari.",
	verify_panel_button: "Verifica",
	verify_panel_sent:
		"${emoji_Yes} Il messaggio con il pulsante Verifica è in ${channel}.",
	verify_panel_missing: "Non ancora pubblicato",
	verify_error_no_site:
		"${emoji_No} Questo bot non ha una pagina di verifica: imposta `VERIFY_URL` nel suo `.env`.",
	verify_error_channel:
		"${emoji_No} Non posso scrivere in quel canale: controlla i miei permessi lì.",
	verify_error_not_setup:
		"Scegli prima il ruolo verificato e attiva la verifica con `/verify panel`.",
	verify_setup_title: "Verifica anti-account secondari",
	verify_setup_on:
		"Attivata: i nuovi membri si verificano con il pulsante del pannello.",
	verify_setup_off:
		"Disattivata: il pulsante del pannello lo indica e nessuno viene verificato.",
	verify_setup_role_unmanageable:
		"${emoji_No} Non posso dare quel ruolo: scegline uno sotto il mio che nessuna integrazione gestisce.",
	verify_field_role: "Ruolo dei verificati",
	verify_field_remove_role: "Ruolo rimosso",
	verify_field_log: "Canale dei log",
	verify_field_alt: "Account secondario",
	verify_field_evasion: "Elusione del ban",
	verify_field_retention: "Impronte conservate",
	verify_field_authrestore: "Salvato per AuthRestore",
	verify_field_panel: "Messaggio di verifica",
	verify_retention_value: "${dayCount} giorni",
	verify_action_allow: "Fatto entrare, registrato nei log",
	verify_action_hold: "Trattenuto per lo staff",
	verify_action_kick: "Espulso",
	verify_action_ban: "Bannato",
	verify_log_title_verified: "Membro verificato",
	verify_log_title_alt: "Possibile account secondario",
	verify_log_title_evasion: "Elusione del ban",
	verify_log_title_approved: "Membro verificato (già approvato)",
	verify_log_member: "${member} (`${username}`, `${memberId}`)",
	verify_log_created: "Account creato",
	verify_log_outcome: "Esito",
	verify_log_authrestore: "AuthRestore",
	verify_log_authrestore_saved: "Salvato",
	verify_log_matches: "Stessa connessione di",
	verify_log_banned: "bannato",
	verify_log_more: "e altri ${accountCount}",
	verify_log_decided_by: "Deciso da ${author}",
	verify_outcome_verified: "Verificato, ruolo assegnato",
	verify_outcome_held: "In attesa: deve decidere lo staff",
	verify_outcome_kicked: "Espulso",
	verify_outcome_banned: "Bannato",
	verify_outcome_not_member: "Non è nel server",
	verify_outcome_disabled: "Verifica disattivata",
	verify_outcome_bot: "Un bot",
	verify_outcome_approved: "Approvato dallo staff",
	verify_outcome_kicked_by_staff: "Espulso dallo staff",
	verify_outcome_banned_by_staff: "Bannato dallo staff",
	verify_button_approve: "Approva",
	verify_button_kick: "Espelli",
	verify_button_ban: "Banna",
	verify_decide_forbidden:
		"${emoji_No} Non hai il permesso per farlo, oppure questo membro è sopra di te.",
	verify_decide_failed:
		"${emoji_No} Non ci sono riuscito: controlla i miei permessi e la posizione del mio ruolo.",
	verify_reason_verified: "Verifica anti-account secondari: verificato",
	verify_reason_approved:
		"Verifica anti-account secondari: approvato dallo staff",
	verify_reason_alt: "Verifica anti-account secondari: account secondario",
	verify_reason_evasion: "Verifica anti-account secondari: elusione del ban",
	verify_approve_done: "${emoji_Yes} ${member} è approvato e verificato.",
	verify_approve_unknown:
		"${emoji_No} Questo membro non si è mai verificato su questo server.",
	verify_forget_done:
		"${emoji_Yes} Tutto ciò che la verifica conservava su ${member} è stato cancellato.",
	verify_forget_none: "Non è conservato nulla su ${member}.",
	verify_info_title: "Verifica di ${username}",
	verify_info_none:
		"${member} non si è mai verificato su questo server (o i suoi dati sono stati cancellati).",
	verify_info_status: "Stato",
	verify_info_at: "Ultima verifica",
	verify_info_approved_by: "Approvato da",
	verify_info_no_match: "Nessun altro account condivide la sua connessione.",
	verify_status_verified: "Verificato",
	verify_status_alt: "Possibile account secondario",
	verify_status_evasion: "Elusione del ban",
	verify_status_approved: "Approvato dallo staff",
	verify_log_title_network: "Verifica da una rete condivisa",
	verify_log_network: "Rete",
	verify_network_tor: "Tor",
	verify_network_vpn: "VPN",
	verify_network_relay: "iCloud Private Relay",
	verify_network_hosting: "Società di hosting (VPN o proxy)",
	verify_outcome_vpn: "Rifiutato: VPN o proxy, invitato a disattivarlo",
	verify_field_vpn: "VPN, Tor o proxy",
	verify_action_refuse: "Rifiutato (invitato a disattivarlo)",
	verify_dm_approved_title: "Sei verificato",
	verify_dm_approved_desc:
		"Lo staff di **${guild}** ha approvato la tua verifica: ora hai accesso al server.",
	verify_dm_refused_title: "Verifica rifiutata",
	verify_dm_kicked_desc:
		"Lo staff di **${guild}** ha rifiutato la tua verifica e ti ha espulso dal server.",
	verify_dm_banned_desc:
		"Lo staff di **${guild}** ha rifiutato la tua verifica e ti ha bannato dal server.",
	verify_dm_open: "Apri il server",
	verify_field_dm: "DM dopo una decisione",
	verify_setup_authrestore_missing:
		"AuthRestore non è ancora configurato su questo server: crealo con `/authrestore set`. Fino ad allora, i membri verificati non vengono salvati.",
	verify_authrestore_on: "Sì: ogni membro verificato viene salvato",
	verify_authrestore_not_setup:
		"Attivo, ma AuthRestore non è configurato (`/authrestore set`)",
	verify_outcome_no_role: "Verificato, ma non sono riuscito a dare il ruolo",
	verify_role_missing:
		"Il ruolo verificato non esiste più: scegline un altro con `/verify panel`.",
	verify_role_permission:
		"Non ho il permesso **Gestisci ruoli**: senza, non posso dare ${role}.",
	verify_role_position:
		"${role} è allo stesso livello o sopra il mio ruolo più alto: in Impostazioni server › Ruoli, sposta il mio ruolo sopra.",
	verify_role_failed:
		"Discord ha rifiutato di farmi dare ${role}. Riprova tra un momento.",
	verify_role_then_approve:
		"Una volta risolto, premi **Approva**: il membro riceve il ruolo senza verificarsi di nuovo.",
	verify_setup_same_role:
		"Il ruolo da dare e quello da togliere non possono essere lo stesso.",
	verify_cfg_role_none: "Non ancora scelto",
	verify_cfg_pick_role: "Scegli un ruolo",
	verify_cfg_pick_channel: "Scegli un canale",
	verify_cfg_expired: "Pannello chiuso: esegui di nuovo `/verify panel`",
	verify_cfg_turn_on: "Attiva",
	verify_cfg_turn_off: "Disattiva",
	verify_cfg_repost: "Pubblica di nuovo il messaggio",
	verify_cfg_open_page: "Apri la pagina",
	verify_cfg_saved: "Salvato.",
	verify_cfg_need_role: "Scegli prima il ruolo verificato.",
	verify_cfg_log_title: "Impostazioni della verifica",
	verify_cfg_log_desc: "${author} ha modificato: **${setting}**",
	verify_role_dangerous:
		"${role} ha permessi di moderazione: ogni membro verificato li riceverebbe. Scegli un altro ruolo o toglili a questo.",
	verify_cfg_help_role:
		"Dato ai membri una volta verificati. Deve stare sotto il mio ruolo e non avere permessi di moderazione.",
	verify_cfg_help_remove_role:
		"Tolto ai membri una volta verificati, per esempio un ruolo «Non verificato». Facoltativo: lascia vuoto per nessuno.",
	verify_cfg_help_log:
		"Ogni verifica viene pubblicata qui, con i pulsanti per lo staff sui membri trattenuti. Lascia vuoto per nessuno.",
	verify_cfg_help_panel:
		"Canale del messaggio con il pulsante **Verifica**. Sceglierne uno lo pubblica lì ed elimina il vecchio.",
	verify_cfg_help_alt:
		"Cosa succede a un membro che condivide la connessione con un altro account del server.",
	verify_cfg_help_evasion:
		"Cosa succede a un membro che condivide la connessione con un account bannato.",
	verify_cfg_help_vpn:
		"Cosa succede a un membro che si verifica tramite VPN, Tor o un proxy.",
	verify_cfg_help_retention:
		"Per quanto tempo si conservano le impronte di connessione. Poi si cancellano da sole.",
	verify_cfg_help_dm:
		"Se un membro trattenuto riceve un MP quando lo staff lo approva, lo espelle o lo banna.",
	verify_cfg_help_authrestore:
		"Ogni membro verificato viene salvato anche per AuthRestore, così il server può riportarlo indietro. Crealo prima con `/authrestore set`.",
	verify_pending_title: "Membri in attesa di una decisione",
	verify_pending_count:
		"Membri trattenuti per lo staff: ${memberCount}, dai più recenti.",
	verify_pending_empty: "${emoji_Yes} Nessuno è in attesa di una decisione.",
	verify_pending_since: "trattenuto ${time}",
	verify_pending_matches: "account sulla stessa connessione: ${accountCount}",
	verify_pending_left: "ha lasciato il server",
	verify_pending_pick: "Scegli un membro su cui decidere",
	verify_pending_back: "Torna alla lista",
	verify_pending_expired: "Lista chiusa: usa di nuovo `/verify pending`",
	verify_hold_alt: "Possibile account secondario",
	verify_hold_evasion: "Elusione del ban",
	verify_hold_role: "Non è stato possibile assegnare il ruolo",
	verify_hold_network: "Rete condivisa (VPN, Tor, proxy)",
	verify_hold_action_failed:
		"L'espulsione o il ban automatico non è riuscito",
	verify_info_held: "In attesa di una decisione",
	verify_info_held_value: "${reason}, da ${time}",
	verify_decide_role_above:
		"${emoji_No} ${role} è allo stesso livello o sopra il tuo ruolo più alto: non puoi assegnarlo.",
	verify_decide_remove_role_above:
		"${emoji_No} ${role} è allo stesso livello o sopra il tuo ruolo più alto: non puoi toglierlo.",
	verify_decide_left:
		"${emoji_No} Questo membro ha lasciato il server: non c'è più niente da decidere.",
	verify_decide_not_held:
		"${emoji_No} Questo membro non è in attesa di una decisione.",
	verify_decide_already: "Su questo membro è già stata presa una decisione.",
	verify_decide_busy:
		"${emoji_No} Qualcuno sta già decidendo su questo membro. Riprova tra un attimo.",
	verify_decide_log_title: "Decisione di verifica",
	verify_decide_log_desc: "${author} ha deciso su ${member}: **${decision}**",
	verify_reason_network:
		"Verifica anti-account secondari: rete condivisa (VPN, Tor, proxy)",
	verify_reason_refused:
		"Verifica anti-account secondari: rifiutato dallo staff",
	verify_setup_no_log:
		"${emoji_Warning_Icon} Nessun canale dei log: i membri trattenuti aspettano in `/verify pending` e nella dashboard, ma nessuno viene avvisato.",
	verify_setup_log_broken:
		"${emoji_Warning_Icon} Non posso pubblicare in ${channel}: è stato eliminato, oppure non posso vederlo, inviarci messaggi o incorporare link. I membri trattenuti aspettano comunque in `/verify pending`.",

	// /authrestore role

	// /authrestore set
	rc_command_ok_dm:
		"# Il codice AuthRestore per ${guildName}\n```${secretCode}```",
	rc_command_dm_failed:
		"Ho provato a inviarti il codice in un messaggio privato, ma hai i DM bloccati :/",
	rc_command_dm_ok:
		"Nel caso te lo fossi perso, ti ho inviato il codice in un messaggio privato!",
	rc_command_horizongw_down: "Errore: HorizonGateway potrebbe essere offline",

	// /authrestore delete
	rc_delete_config_not_found:
		"La configurazione del modulo su questo server non è stata trovata!",
	rc_delete_command_ok:
		'${author}, hai appena rimosso il pulsante "AuthRestore": i membri non possono più verificarsi da lì. La tua chiave e i membri già verificati restano, quindi puoi ancora riportarli con `/authrestore force-join`.',

	// /authrestore get

	// /authrestore force-join
	rc_forceJoin_embed_title: "AuthRestore - Unione Forzata",
	rc_forceJoin_ws_end_renew_msg:
		"# LEGGI ATTENTAMENTE\nECCO IL CODICE PRIVATO CHE NON DEVE ESSERE RIVELATO A NESSUNO. UNA PERSONA CON QUESTO CODICE POTREBBE ELIMINARLO, AGGIUNGERE MEMBRI AL PROPRIO SERVER... CONSERVALO IN UN POSTO SICURO. iHorizon NON TE LO DARÀ MAI PIÙ:\n```${value2}```",

	// Categoria Varie
	// manipolazione dei media

	// cooldown media
	media_gen_cooldown:
		"Devi aspettare `1 minuto e 30 secondi` tra una generazione di media e l'altra!",
	media_gen_error_args: "Per favore, fornisci due URL di immagini valide.",

	// it-IT.yml (Italian - Italy)
	batch_ban_process:
		"🔄 Bannando ${memberUsername} su ${guildCount} server...",
	batch_unban_process: "🔄 Sbannando ${bannedMemberCount} membri...",
	batch_unblacklist_process:
		"🔄 Rimuovendo ${bannedMemberUsername} dalla blacklist su ${guildObjectCount} server...",
	unbanall_undo_command_err:
		"Nessun membro da ribannare. Usa prima il comando per unbanare tutti.",

	// -----------------------------/ \-----------------------------
	// Eventi del Modulo Confessioni
	confession_module_modal_title: "Invia una confessione",
	confession_module_modal_components1_label: "Cosa vuoi confessare?",
	confession_module_modal_components1_placeholder:
		"Scrivi qui la tua confessione...",
	confession_module_modal_components2_label: "È privata?",

	// Music Player Events
	even_mp_playerStart_tip:
		"> ${emoji_LastFM_Logo} Lo sapevi che puoi fare lo scrobble della tua musica con `/lastfm` su iHorizon ? ${emoji_Sunglass}",
	event_mp_audioTrackAdd:
		"${emoji_Player_Queue_Add} - ${trackTitle} è stato aggiunto alla coda di riproduzione!",
	event_mp_playerError:
		"Sto avendo problemi di connessione => ${errorMessage}",
	event_mp_error:
		"Si è verificato un problema con la coda di riproduzione della canzone => ${errorMessage}",
	event_mp_emptyChannel: "${emoji_No} | Nessuno è nel canale vocale, esco...",
	event_mp_playerSkip: "${emoji_Music_Icon} - Salto di `${trackTitle}` !",
	event_mp_emptyQueue:
		"${emoji_Warning_Icon} - La musica si è fermata poiché non ci sono più brani nella coda di riproduzione!",

	// Channel Create Events
	event_channel_create_message_embed_title: "Setup effettuato con successo!",
	event_channel_create_message_embed_description:
		"Il bot è stato configurato perfettamente. Non devi fare più niente (zen).\n\nTutti i log relativi alla moderazione di iHorizon saranno mostrati qui.",

	// Welcome Message Events
	event_welcomer_inviter:
		"{memberMention} (account creato il {accountCreationTimestamp}) si è unito al server. Sono stati invitati da **{inviterUsername}** (**{invitesCount}** inviti), siamo ora {memberCount} in {guildName}",
	event_welcomer_default:
		"{memberMention} (account creato il {accountCreationTimestamp}) si è unito al server. Siamo ora {memberCount} in {guildName}",
	event_welcomer_oauth:
		"{memberMention} (account creato il {accountCreationTimestamp}) si è unito tramite **iHorizon** ({inviterUsername}), siamo ora {memberCount} in {guildName}",
	welcomer_oauth_dashboard: "la dashboard",
	welcomer_oauth_authrestore: "AuthRestore",
	welcomer_oauth_verify: "la verifica",

	// Goodbye Message Events
	event_goodbye_inviter:
		"`{memberUsername}` (account creato il {accountCreationTimestamp}) lascia la gilda. Sono stati invitati da **{inviterUsername}** (**{invitesCount}** inviti), siamo ora {memberCount} in {guildName}",
	event_goodbye_default:
		"`{memberUsername}` (account creato il {accountCreationTimestamp}) lascia la gilda. Siamo ora {memberCount} in {guildName}",

	// XP Level Events
	event_xp_level_earn:
		"**GG**, {memberMention} sei salito di livello (Livello: **{xpLevel}**)",
	event_xp_level_additional_info:
		"\n-#  ${emoji_VC_OpenChat} Trovi fastidioso questo messaggio? Puoi disattivarlo disabilitando il sistema dei livelli con il comando `/ranks config`",

	// Ticket Module Events:
	event_ticket_embed_description:
		"Ciao ${userUsername}, benvenuto al tuo ticket! Sii paziente, saremo con te al più presto. Se vuoi chiudere questo ticket, esegui `/ticket close`.",
	event_ticket_add_member:
		"${author}, hai **aggiunto** ${addedMembers} al ticket ${channel} !",
	event_ticket_del_member:
		"${author}, hai **rimosso** ${removedMembers} dal ticket ${channel} !",
	event_ticket_button_name: "Crea Ticket",
	event_ticket_category_awaiting_response:
		"Quale categoria [${emoji}] >> ${name}",
	event_ticket_reason_awaiting_response:
		"${author} l'utente deve fornire un motivo prima di creare un ticket?",
	event_ticket_create_reason_modal_title: "Qual è il motivo del tuo ticket?",
	event_ticket_create_reason_modal_fields_1_label: "Motivo del ticket",
	event_ticket_reason_embed_desc: "# Motivo del ticket\n`${reason}`",

	// Eventi di interactionCreate:
	iC_event_cooldown: "Cooldown, attendere un po' tra i comandi!",
	iC_event_connection_error: "Errore di connessione!",

	// Cooldown
	Msg_cooldown:
		"Puoi pazientare un secondo prima di eseguire un comando, per favore?",

	// Modulo Ticket
	ticket_module_button_delete: "Elimina Ticket",
	ticket_module_button_transcript: "Trascrivi Ticket",
	ticket_module_button_addmember: "Aggiungi Membro",
	ticket_module_button_removemember: "Rimuovi Membro",
	ticket_module_add_question:
		"Chi vuoi aggiungere al tuo ticket? (Specificare l'ID utente)!",
	ticket_module_remove_question:
		"Chi è l'utente che desideri rimuovere dal tuo ticket? (Specificare l'ID utente)!",
	ticket_transcript_failed_to_send:
		"Ho provato a inviarti il file in un messaggio privato, ma hai bloccato i tuoi DM :/",

	// Registri del Server
	event_srvLogs_banAdd_description:
		"<@${executorId}> **ha bannato** <@${targetId}>",
	event_srvLogs_banAdd_fields_name: "Motivo",
	event_srvLogs_banAdd_fields_value: "`{reason}`",
	event_srvLogs_banRemove_description:
		"<@${executorId}> **ha revocato il ban** di ${targetUsername}",
	event_srvLogs_guildMemberRemove_description:
		"<@${executorId}> **ha cacciato** <@${targetId}>",
	event_srvLogs_guildMemberUpdate_description:
		"📤 <@${executorId}> ha rimosso il ruolo ${removedRoles} da ${oldMemberUserUsername}",
	event_srvLogs_guildMemberUpdate_2_description:
		"📥 <@${executorId}> ha aggiunto il ruolo ${addedRoles} a ${oldMemberUserUsername}",
	event_srvLogs_messageDelete_description:
		"**Messaggio eliminato in <#${messageChannelId}>**\n${messageContent}",
	event_srvLogs_messageUpdate_description:
		"**Messaggio modificato** [in](xxx) **<#${oldMessageChannelId}>**",
	event_srvLogs_messageUpdate_footer_1: "Prima",
	event_srvLogs_messageUpdate_footer_2: "Dopo",
	event_srvLogs_voiceStateUpdate_description:
		"📤 <@${targetUserId}> ha lasciato il canale <#${OchannelID}>",
	event_srvLogs_voiceStateUpdate_2_description:
		"📥 <@${targetUserId}> si è unito al canale <#${channelID}>",
	event_srvLogs_voiceStateUpdate_3_description:
		"<@${targetUserId}> ha messo in muto le cuffie nel canale <#${channelID}>",
	event_srvLogs_voiceStateUpdate_4_description:
		"<@${targetUserId}> ha tolto il muto alle cuffie nel canale <#${channelID}>",
	event_srvLogs_voiceStateUpdate_5_description:
		"<@${targetUserId}> si è messo in muto nel canale <#${channelID}>",
	event_srvLogs_voiceStateUpdate_6_description:
		"<@${targetUserId}> si è tolto il muto nel canale <#${channelID}>",
	event_srvLogs_channelUpdate_disabled_for:
		"-    ❌ ${perm} disabilitata per ${target}\n",
	event_srvLogs_channelUpdate_enabled_for:
		"-    ✅ ${perm} abilitata per ${target}\n",
	event_srvLogs_channelUpdate_allowed_for:
		"-    ✅ ${perm} consentita per ${target}\n",
	event_srvLogs_channelUpdate_unallowed_for:
		"-    ❌ ${perm} non consentita per ${target}\n",
	event_srvLogs_channelUpdate_field_name: "🎫 Nome: ${newChannelName}\n",
	event_srvLogs_channelUpdate_perm_added:
		"🛡 Permessi aggiunti per ${target}:\n",
	event_srvLogs_channelUpdate_embed_desc: "${newChannel} è stato aggiornato",

	// Evento di Promozione di Livello
	event_rank_role: "<@${messageAuthorId}>, ora hai il ruolo <@&${id}>",

	// Evento suggerimento
	event_suggestion_too_short:
		"<@${authorId}>, un suggerimento deve contenere almeno 5 parole. Il tuo messaggio verrà eliminato tra 10 secondi, copialo se vuoi riscriverlo.",
	event_suggestion_embed_author:
		"Nuovo suggerimento da ${messageAuthorUsername}",

	// Evento di sicurezza
	event_security_title: "Benvenuto su ${guild}!",
	event_security:
		"${member}, inserisci il captcha mostrato in questo messaggio.",
	event_security_expiry:
		"{emoji} Espulsione automatica ${timestamp} (**${attempts}** tentativo/i rimanente/i).",
	event_security_footer:
		"Richiede solo pochi secondi e aiuta a mantenere sicura la nostra comunità.",
	event_security_kick_reason: "Procedura di sicurezza non superata",

	// Evento biglietto
	event_ticket_whenCreated_msg:
		"${author}, il tuo biglietto è stato creato, visita <#${channelId}>!",
	event_ticket_logsChannel_onCreation_embed_title:
		"Registro dei ticket - Creazione del pannello",
	event_ticket_logsChannel_onCreation_embed_desc:
		"Pannello ticket chiamato `${name}` in ${interaction} è stato creato!",
	event_ticket_logsChannel_onCreationChannel_embed_title:
		"Registro dei ticket - Creazione del ticket",
	event_ticket_logsChannel_onCreationChannel_embed_desc:
		"Ticket creati: ${author} (<#${channelId}>)!",
	event_ticket_logsChannel_onClose_embed_title:
		"Registro dei ticket - Chiusura del ticket",
	event_ticket_logsChannel_onClose_embed_desc:
		"Il ticket è stato chiuso da ${author} (<#${channelId}>)!",
	event_ticket_logsChannel_onRemoveMember_embed_title:
		"Registro dei ticket - Rimozione di un membro da un ticket",
	event_ticket_logsChannel_onRemoveMember_embed_desc:
		"${member} è stato rimosso dal ticket da ${author} (<#${channelId}>)!",
	event_ticket_logsChannel_onAddMember_embed_title:
		"Registro dei ticket - Aggiunta di un membro a un ticket",
	event_ticket_logsChannel_onAddMember_embed_desc:
		"${member} è stato aggiunto al ticket da ${author} (<#${channelId}>)!",
	event_ticket_logsChannel_onReopen_embed_title:
		"Registro dei ticket - Riapertura di un ticket",
	event_ticket_logsChannel_onReopen_embed_desc:
		"${author} ha riaperto un ticket (<#${channelId}>)!",
	event_ticket_logsChannel_onDelete_embed_title:
		"Registro dei ticket - Eliminazione di un ticket",
	event_ticket_logsChannel_onDelete_embed_desc:
		"${author} ha eliminato un ticket (#${channelName})!",
	event_ticket_logsChannel_onLeave_embed_desc:
		"${author} ha lasciato il server: il suo ticket (#${channelName}) è stato chiuso ed eliminato, la trascrizione è allegata.",
	event_ticket_logsChannel_onAddMember2_embed_title:
		"Registro dei ticket - Aggiunta/Rimozione membri di un ticket",
	event_ticket_logsChannel_onAddMember2_embed_desc:
		"${author}\nRimossi: ${removedMembers}.\nAggiunti: ${addedMembers}.\n nel ticket (${channel})!",
	event_ticket_already_opened:
		"Ops, hai già un ticket aperto (<#${channelId}>)! Chiudilo prima di aprirne uno nuovo.",

	// Evento Giveaway
	event_gw_reroll_win_msg:
		"Congratulazioni ${winners}! Hai vinto **${prize}**!",
	event_gw_reroll_cannot_win_msg:
		"Nessun partecipante valido, quindi il vincitore non può essere determinato!",
	event_gw_finnish_msg: "Congratulazioni ${winners}! Hai vinto **${prize}**!",
	event_gw_finnish_cannot_msg:
		"Nessun partecipante valido, quindi il vincitore non può essere determinato!",
	event_gw_finnish_button_title: "Giveaway Concluso",
	event_gw_entries_button_title: "Elenco partecipanti",
	event_gw_removeentries_msg: "${author}, hai lasciato questo giveaway!",
	event_gw_leave_button_placeholder: "Lascia Giveaway",
	event_gw_confirm_leave_msg:
		"${author}, sei sicuro di voler lasciare questo giveaway?",
	event_gw_embed_desc:
		"Termina: ${end_string} (${end_string2})\nOspitato da: <@${hostedBy}>\nPartecipazioni: **${entries}**\nVincitori: **${winners_amount}**",
	event_gw_ended_embed_desc:
		"Terminato: ${time1} (${time2})\nOspitato da: <@${hostedBy}>\nPartecipanti **${entrieCount}**\nVincitori: ${winners}",
	event_gw_entries_words: "Partecipazioni",
	event_gw_ended_word:
		"Terminato: ${ended} (${time2})\nOspitato da: <@${hostedBy}>\nPartecipazioni **${entries}**\nVincitori: ${winners}",
	event_gw_break_req:
		"${emoji_No} Non soddisfi le condizioni necessarie per partecipare a questo giveaway.\nTipo: `${requirementType}`\nValore: `${requirementValue}`",

	// Evento di Log degli Boost
	event_boostlog_add:
		"<@${newMemberUserId}> **ha appena boostato** il server! (Totale boosts: **${boostCount}**)",
	event_boostlog_sub:
		"<@${newMemberUserId}> **ha appena rimosso il suo boost** dal server! (Totale boosts: **${boostCount}**)",

	// Modulo Economia
	economy_disable_msg:
		"<@${authorId}>, il `Modulo Economia` in questo server è **disabilitato**. Non puoi più utilizzare il modulo economico!",

	// Permission Event
	event_permission_wrong:
		"${author}, non sei autorizzato a usare questo comando! Permesso necessario: ${neededPerm}",

	// Modulo TempVoice
	// Tutti i componenti, variabili globali...

	// Variabili globali

	temporary_voice_title_embec: "## Modifiche al tuo canale vocale temporaneo",
	temporary_voice_unblocked_member: "Membri sbloccati",
	temporary_voice_blocked_mmeber: "Membri bloccati",
	temporary_voice_no_one: "Nessuno",
	temporary_voice_new_member: "Nuovo proprietario",
	temporary_voice_old_member: "Vecchio proprietario",
	temporary_voice_modal_title: "Dashboard vocale di iHorizon",
	temporary_voice_new_userlimit: "Nuovo limite utente",
	temporary_voice_new_name: "Nuovo nome",
	temporary_voice_new_region: "Nuova regione",
	temporary_voice_untrusted_member: "Membri non attendibili",
	temporary_voice_trusted_member: "Membri attendibili",

	// Pulsanti
	temporary_voice_block_button_menu_placeholder:
		"Gli utenti selezionati non saranno attendibili per unirsi",

	temporary_voice_delete_button_desc_embed:
		"## Eliminazione del canale\nIl canale è stato eliminato con successo!",

	temporary_voice_limit_button_menu_label:
		"Qual è il limite utenti del canale?",
	temporary_voice_limit_button_not_integer:
		"${emoji_No} | L'input non è un numero",

	temporary_voice_name_button_menu_label: "Qual è il nome del canale?",

	temporary_voice_privacy_menu_placeholder: "Seleziona un'opzione di privacy",
	temporary_voice_privacy_menu_lock_label: "Blocca il canale",
	temporary_voice_privacy_menu_lock_desc:
		"Solo gli utenti attendibili potranno unirsi al tuo canale vocale",
	temporary_voice_privacy_menu_unlock_label: "Sblocca il canale",
	temporary_voice_privacy_menu_unlock_desc:
		"Tutti potranno unirsi al tuo canale vocale",
	temporary_voice_privacy_menu_invisible_label: "Invisibile",
	temporary_voice_privacy_menu_invisible_desc:
		"Solo gli utenti attendibili potranno visualizzare il tuo canale vocale",
	temporary_voice_privacy_menu_visible_label: "Visibile",
	temporary_voice_privacy_menu_visible_desc:
		"Tutti potranno visualizzare il tuo canale vocale",
	temporary_voice_privacy_menu_closechat_label: "Chiudi chat",
	temporary_voice_privacy_menu_closechat_desc:
		"Solo gli utenti attendibili potranno inviare messaggi nella tua chat",
	temporary_voice_privacy_menu_openchat_label: "Apri chat",
	temporary_voice_privacy_menu_openchat_desc:
		"Tutti potranno inviare messaggi nella tua chat",

	temporary_voice_region_menu_placeholder: "Seleziona una regione",

	temporary_voice_transfer_menu_placeholder:
		"Utente selezionato per trasferire il canale vocale",

	temporary_voice_transfer_trust_placeholder:
		"Gli utenti selezionati saranno attendibili per unirsi",

	temporary_voice_transfer_unblocked_placeholder:
		"Gli utenti selezionati saranno autorizzati a unirsi",

	temporary_voice_transfer_untrust_placeholder:
		"Gli utenti selezionati non saranno attendibili per unirsi",

	temporary_voice_channel_name: "Canale di {nickname}",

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
	tempvoice_cfg_remove_hub: "Rimuovi il canale di creazione",
	tempvoice_cfg_saved: "TempVoice settings saved!",
	tempvoice_cfg_expired: "Configuration panel expired. Run /tempvoice again.",
	tempvoice_cfg_modal_title: "Set the channel name",
	tempvoice_cfg_modal_label: "Name | Variable: {Username}",
	// Modulo di Protezione
	// Messaggio di evento

	protection_avoid_channel_delete:
		"**MODALITÀ PROTEZIONE ATTIVA**\n<@${channelGuildOwnerId}>, il canale è stato ricreato, <@${executorId}> ha tentato di eliminare il canale!",
	protection_blockbot_embed_title: "⚠️ Pericolo in ${memberGuildName} ⚠️",
	protection_blockbot_embed_desc:
		"# Avviso Aggiunta Bot\nQualcuno ha cercato di aggiungere un bot Discord.",
	var_target_bot: "Bot di destinazione",
	var_not_detected: "Non rilevato",

	// Modulo AntiSpam
	// Evento messaggio

	// Messaggio di avviso base
	antispam_base_warn_message:
		"Attenzione ${mentionedMembers}, stai spammando e potresti essere punito.",

	// Messaggi di avviso aggiuntivi in base al tipo di punizione
	antispam_more_ban_msg: " Se continui, verrai bannato dal server.",
	antispam_more_mute_msg: " Se continui, verrai mutato.",
	antispam_more_kick_msg: " Se continui, verrai espulso dal server.",

	// Embed dei log di AntiSpam
	antispam_log_embed_title: "[AntiSpam] Nuovo ${actionType}",
	antispam_log_embed_desc: "${bot} ha **${actionType}** ${user}",

	// Comandi Ibridi
	// Messaggio di Evento

	hybridcommands_global_prefix_mention: "`@Ping-Me`",
	hybridcommands_global_prefix_cleaned_mention: "@Ping-Me ",
	hybridcommands_args_error_embed_desc:
		"```ts\nNome del comando: ${currentCommandName}\n```\n```cs\n${botPrefix}${fullNameCommand} ${argsString}\n${errorPosition}\nErrore durante l'invio dell'argomento \"${wrongArgumentName}\".\n```",
	hybridcommands_embed_help_title:
		"Incorporamento di Aiuto di ${commandName}",
	hybridcommands_embed_help_fields_value:
		"**Alias:** ${aliases}\n**Uso:** ${use}",
	hybridcommands_embed_footer_text:
		"Le opzioni tra [...] sono obbligatorie, mentre quelle tra <...> sono facoltative.\nUsa il comando: ${botPrefix}help [command] per ulteriori informazioni.",

	ping_bot_show_info_msg:
		"Ciao ${messageAuthor}, sono al 100% in `Slash Command` (${emoji_Slash_Bot_Badge}) e utilizzabile al 85% in comando prefisso. Il mio prefisso su **questo server** è `${prefix}` !",
	ping_bot_show_info_msg_about_change_prefix:
		"\n-# ${emoji_VC_OpenChat} Il mio prefisso ti dà fastidio? Usa **`/guildconfig bot prefix`** per cambiarlo!",

	// Mention assistant ("@iHorizon <question>", src/core/modules/mentionAssistant.ts)
	ai_intro_title: "Chiedetemi tutto su iHorizon",
	ai_intro_text:
		"Rispondo in base alla documentazione di iHorizon: i suoi comandi, i suoi moduli e la dashboard. Menzionatemi all'inizio di un messaggio e vi rispondo qui, in inglese o in francese.",
	ai_intro_examples:
		"**Per esempio:**\n> ${botMention} come creo un pannello dei ticket?\n> ${botMention} come proteggo il mio server dai raid?",
	ai_intro_footer:
		"Le risposte sono scritte da un'IA e possono contenere errori: fa fede la documentazione. Le domande vengono conservate 90 giorni per migliorare l'assistente ([privacy](https://bot.ihorizon.org/policy#assistant)).",
	ai_mention_disclaimer:
		"Risposta scritta dall'assistente IA di iHorizon: potrebbe contenere errori. Le domande vengono conservate 90 giorni per migliorarlo ([privacy](https://bot.ihorizon.org/policy#assistant)).",
	ai_mention_sources: "Fonti: ${sources}",
	ai_mention_too_long:
		"La tua domanda è troppo lunga per l'assistente: massimo ${maxCount} caratteri.",
	ai_mention_invalid:
		"L'assistente non è riuscito a leggere questa domanda. Riformulala in una o due frasi.",
	ai_mention_daily_limit:
		"Hai già fatto all'assistente tutte le domande di oggi. Potrai chiedere di nuovo ${resetTime}.",
	ai_mention_slow_down:
		"Piano: l'assistente accetta al massimo ${questionCount} domande ogni ${minuteCount} minuti. Potrai chiedere di nuovo ${resetTime}.",
	ai_mention_one_at_a_time:
		"Sto ancora rispondendo alla tua domanda precedente: aspetta la mia risposta prima di farne un'altra.",
	ai_mention_busy:
		"L'assistente ha troppe domande in questo momento. Riprova tra un minuto.",
	ai_mention_unavailable:
		"L'assistente non è disponibile al momento. Riprova più tardi.",

	// Modulo di Notifica
	notifier_on_new_media_default_message:
		"@everyone **[{artistAuthor}](<{artistLink}>)** ha pubblicato un nuovo video [Clicca qui]({mediaURL})",
	notifier_on_new_media_default_button_label: "Guarda!",
	notifier_generateAuthorsEmbed_embed_desc:
		"Questa è la lista di tutti gli Streamer/YouTuber:\n",
	notifier_generateAuthorsEmbed_embed_title:
		"Tutti gli Streamer/YouTuber nel server",
	notifier_generateConfigurationEmbed_embed_title:
		"Configurazione del Modulo di Notifica",
	notifier_generateConfigurationEmbed_embed_fields_1_name:
		"Canale di Notifica",
	notifier_generateConfigurationEmbed_embed_fields_2_name:
		"Messaggio di Notifica",

	// ButtonReaction
	buttonreaction_role_doesnt_exit:
		"Il ruolo nel mio database non esiste più nel server!",
	buttonreaction_role_too_high:
		"Il ruolo è troppo alto, non posso dare/rimuovere il ruolo. Devo cambiare i miei permessi!",
	buttonreaction_role_add: "Hai ora il ruolo ${role} :tada:",
	buttonreaction_role_remove: "Non hai più il ruolo ${role} ✅",
	rolepanel_setup_embed_title: "Configurazione pannello ruoli",
	rolepanel_setup_embed_desc:
		"Seleziona i ruoli da aggiungere o rimuovere da ${member}. Se ${member} ha già un ruolo selezionato, verrà rimosso. I ruoli non autorizzati saranno ignorati.",
	rolepanel_setup_embed_roles_field: "Ruoli consentiti",
	rolepanel_setup_embed_refused_field: "Ruoli rifiutati",
	rolepanel_setup_select_placeholder: "Seleziona i ruoli da offrire",
	rolepanel_setup_apply_button: "Crea pannello",
	rolepanel_setup_no_roles: "Nessun ruolo valido è stato selezionato.",
	rolepanel_setup_saved: "Il pannello dei ruoli è stato inviato.",
	rolepanel_panel_embed_title: "Pannello ruoli",
	rolepanel_panel_embed_desc:
		"Scegli i ruoli da aggiungere o rimuovere dal tuo profilo.",
	rolepanel_panel_select_placeholder: "Scegli i tuoi ruoli",
	rolepanel_role_managed_or_everyone: "Ruolo di sistema o @everyone",
	rolepanel_role_too_high_bot: "Ruolo più alto del bot",
	rolepanel_role_too_high_user: "Ruolo più alto del tuo",
	rolepanel_role_missing_permissions: "Permessi mancanti: ${permissions}",
	rolepanel_logs_embed_title_create: "Log pannello ruoli",
	rolepanel_logs_embed_desc_create:
		"<@${authorId}> ha creato un pannello ruoli (${messageId}) con: ${roles}",
	rolepanel_logs_embed_title_apply: "Log utilizzo pannello ruoli",
	rolepanel_logs_embed_desc_apply:
		"<@${authorId}> ha modificato i ruoli di <@${memberId}> tramite un pannello. Aggiunti: ${addedRoles} | Rimossi: ${removedRoles}",

	// AuthRestore HTML
	rc_total_membres: "Membri verificati",
	rc_total_key_used_count: "Utilizzi della chiave",
	rc_recent_locales_distribution: "Lingue",
	rc_recent_verifications: "Ultime verifiche",
	rc_registration_over_time: "Verifiche in 30 giorni",

	// Modulo SoloImmagini
	piconly_module_punish_msg:
		"${messageAuthor}, sei stato silenziato per 10 minuti per aver inviato troppi messaggi senza immagini in un canale dedicato alle immagini.",
	piconly_module_warn_msg:
		"${messageAuthor}, questo canale accetta solo messaggi contenenti immagini (formati accettati: JPG, PNG, GIF, WEBP, BMP, TIFF). Avviso ${userWarningCount}/${threshold}",
	piconly_module_timeout_reason:
		"Spam di messaggi senza immagini in un canale solo immagini",

	// Nick Kicker Event
	event_nick_kicker_kick_reason:
		"Parola vietata nel nome utente - Espulsore di Nickname",
	event_nick_kicker_kick_msg:
		"Nel server `${memberGuildName}`, il tuo nome utente contiene una parola vietata. Sei stato espulso dal server.",

	// Modulo avatar
	pfps_embed_user_title: "Avatar **utente** di ${username}",
	pfps_embed_guild_title: "Avatar **server** di ${username}",
	pfps_download_user_button: "Scarica avatar utente",
	pfps_download_guild_button: "Scarica avatar server",
	// -----------------------------\ /-----------------------------

	// AddRoleReact Command
	addrolereact_role_not_found: "Ruolo non trovato.",
	addrolereact_cannot_check_permissions:
		"Impossibile verificare i tuoi permessi.",
	addrolereact_role_too_high:
		"Non puoi aggiungere un ruolo superiore o uguale al tuo ruolo più alto.",
	addrolereact_must_be_text_channel:
		"Questo comando deve essere eseguito in un canale di testo.",
	addrolereact_message_not_found: "Messaggio non trovato.",
	addrolereact_no_reactions: "Questo messaggio non ha reazioni.",
	addrolereact_adding_role: "Aggiunta del ruolo {role} in corso...",
	addrolereact_adding_role_progress:
		"Aggiunta del ruolo {role} in corso per {count} utenti...",
	addrolereact_role_added:
		"Ruolo {role} aggiunto. {count} utenti hanno ricevuto il ruolo.",
	addrolereact_error: "Errore durante l'esecuzione del comando.",

	// Comandi nascondi/mostra canali
	channel_hide_in_progress: "Nascondendo il canale corrente...",
	channel_hide_success: "Il canale è stato nascosto per @everyone",
	channel_hide_already_hidden: "Questo canale è già nascosto per @everyone",
	channel_unhide_in_progress: "Mostrando il canale corrente...",
	channel_unhide_success: "Il canale è ora visibile per @everyone",
	channel_unhide_already_visible:
		"Questo canale è già visibile per @everyone",
	channel_hideall_in_progress: "Nascondendo tutti i canali in corso...",
	channel_hideall_success:
		"**Nascondimento completato!**\n**Statistiche:**\n• **{hiddenCount}** canali nascosti\n• **{errorCount}** errori riscontrati",
	channel_hideall_error:
		"Si è verificato un errore durante il nascondimento dei canali.",
	channel_unhideall_in_progress: "Mostrando tutti i canali in corso...",
	channel_unhideall_success:
		"**Visualizzazione completata!**\n**Statistiche:**\n• **{unhiddenCount}** canali mostrati\n• **{errorCount}** errori riscontrati",
	channel_unhideall_error:
		"Si è verificato un errore durante la visualizzazione dei canali.",

	// it-IT.yml (Italian - Italy)
	new_guild_embed_title: [
		"Benvenuti nel vostro server! 🎉",
		"Saluti, cari amici di Discord! 👋",
		"iHorizon è entrato nella chat! 💬",
		"È un uccello, è un aereo, no, è iHorizon! 🦸‍♂",
		"Diamo un caloroso benvenuto a iHorizon! 🔥",
		"Una nuova avventura inizia! 🚀",
		"Un membro fantastico è arrivato! ✨"
	],
	guild_create_btn_website: "Sito Web iHorizon",
	guild_create_btn_repos: "Repository iHorizon",
	guild_create_btn_support: "Server di Supporto",
	guild_create_btn_docs: "Documentazione iHorizon",
	welcome_server_intro:
		"Grazie per l'invito! Sono **iHorizon**: moderazione, ticket, musica, protezione, log e molto altro, in un solo bot **gratuito** e **open source**.",
	welcome_lang_title: "Lingua",
	welcome_lang_text:
		"Qui parlo {language}, scelta in base alla regione del tuo server.\nPer cambiarla, un amministratore può usare {command}: un pannello permette di scegliere tra {count} lingue.",
	welcome_start_title: "Per iniziare",
	welcome_start_help:
		"{command} elenca tutti i comandi, divisi per categoria",
	welcome_start_dashboard:
		"La [dashboard]({url}) configura tutto dal tuo browser",
	welcome_start_support:
		"Una domanda o un bug? Il nostro [server di supporto]({url}) è qui per te",
	welcome_footer: "Gratuito e open source dal 2020 · bot.ihorizon.org",
	welcome_dm_title: "Grazie per aver aggiunto iHorizon!",
	welcome_dm_intro:
		"iHorizon è appena arrivato su {guild}. Ecco tutto quello che serve per iniziare.",
	welcome_dm_outro:
		"> *Un bot gratuito può fare meglio dei bot a pagamento.*\nQuesto è iHorizon: una community e un progetto portati avanti da appassionati dal 2020. Benvenuto a bordo!",
	welcome_btn_dashboard: "Dashboard",
	bot_server_bio:
		"{wink_emoji} **iHorizon Discord Bot** **`+{count} comandi`**\n> *« Fatto da persone dal 2022, per la tua comunità. »*\n**https://bot.ihorizon.org**",
	guild_leave_data_clear_notice_title: "iHorizon ha lasciato ${guildName}",
	guild_leave_data_clear_notice_description:
		"Buaa, è triste. Hai espulso il bot da `${guildName}`. I dati del server saranno cancellati ${deleteAt} se iHorizon non torna prima.",
	guild_leave_data_clear_notice_message:
		"Buaa, è triste. Hai espulso iHorizon da `${guildName}`. I dati saranno cancellati ${deleteAt}.",
	guild_leave_data_clear_cancelled_title:
		"iHorizon è tornato su ${guildName}",
	guild_leave_data_clear_cancelled_description:
		"Siiii, grazie per aver aggiunto di nuovo iHorizon a `${guildName}`. L'eliminazione programmata dei dati è stata annullata.",
	guild_leave_data_clear_cancelled_message:
		"Siiii, grazie per aver aggiunto di nuovo iHorizon a `${guildName}`. I dati del tuo server sono al sicuro.",

	// Confession Event
	confession_embed_logs_title: "Nuova confessione",
	confession_channel_button_name: "Rispondi in modo anonimo",
	confession_1_embed_log_title: "Nuova risposta alla confessione",

	// Context Menu Interaction
	global_unknown_message: "Messaggio non trovato.",
	global_error: "❌ Errore",
	global_not_atc: "Il messaggio selezionato non contiene alcun allegato.",
	global_not_valid_atc: "L'allegato selezionato non è un file audio valido.",
	global_too_heavy_file:
		"Il file MP4 generato è troppo grande (${fileSize} MB). Il limite di Discord è 25 MB.",
	global_convert_ok: "✅ Conversione riuscita",
	global_convert_ok_desc:
		"Il tuo file audio è stato convertito in MP4 (${fileSize} MB).",

	// Economy logs titles
	economy_logs_add_money_title: "Log Economia - Aggiunta di denaro",
	economy_logs_remove_money_title: "Log Economia - Rimozione di denaro",
	economy_logs_boost_role_title: "Log Economia - Potenziamento ruolo",
	economy_logs_config_title: "Log Economia - Configurazione modulo",
	economy_logs_role_add_title: "Log Economia - Ruolo aggiunto al negozio",
	economy_logs_role_remove_title: "Log Economia - Ruolo rimosso dal negozio",
	economy_logs_pay_title: "Log Economia - Pagamento",
	economy_logs_rob_title: "Log Economia - Rapina",
	economy_logs_set_cooldown_title: "Log Economia - Imposta cooldown",
	economy_logs_set_money_title: "Log Economia - Imposta denaro",
	economy_logs_withdraw_title: "Log Economia - Prelievo",
	economy_logs_deposit_title: "Log Economia - Deposito",

	// Economy logs descriptions
	economy_logs_add_money_desc:
		"{author} ha aggiunto a {target} `{amount}$` {coin}",
	economy_logs_remove_money_desc:
		"{author} ha rimosso da {target} `{amount}$` {coin}",
	economy_logs_boost_role_desc:
		"{author} ha impostato il potenziamento per il ruolo {role}. Il boost ora è: `x{amount}`",
	economy_logs_config_desc: "{author} ha {state} il modulo economia",
	economy_logs_role_add_desc:
		"{author} ha aggiunto il ruolo {role} al negozio. Prezzo: `{amount}$`",
	economy_logs_role_remove_desc:
		"{author} ha rimosso il ruolo {role} dal negozio.",
	economy_logs_pay_desc: "{author} ha inviato `{amount}$` a {target}",
	economy_logs_rob_desc: "{author} ha rapinato `{amount}$` a {target}",
	economy_logs_set_cooldown_desc:
		"{author} ha impostato il cooldown di `{type}` a **{time}**",
	economy_logs_set_money_desc:
		"{author} ha impostato il denaro di `{type}` a **{money}**",
	economy_logs_withdraw_desc:
		"{author} ha prelevato **${money}** dalla banca",
	economy_logs_deposit_desc: "{author} ha depositato **${money}** in banca",

	// Generic vars
	var_on: "abilitato",
	var_off: "disabilitato",
	global_command_cooldown_msg:
		"${emoji} Devi aspettare **${time}** tra ogni utilizzo di **`${ctxCommandPath}`**",

	counter_error_too_much_u:
		"<@${messageAuthorId}> HA SBAGLIATO A **${number}**!! Il prossimo numero è **1**. **Non puoi contare due volte di fila.**",
	counter_error_syntaxic:
		"<@${messageAuthorId}> HA COMMESSO UN ERRORE!! Il prossimo numero è **1**. **Questo canale di conteggio è in modalità Solo-Numeri**",

	global_blacklist_msg_to_send:
		"Sei stato automaticamente bannato da questo server perché il tuo account è presente nella Global Blacklist di iHorizon.\n\nMotivo: `${reason}`\n\nSecondo la sezione 3 dei nostri Termini di Servizio, i server che utilizzano iHorizon accettano che il bot possa applicare automaticamente le sanzioni relative a questa blacklist globale.\n\nSe pensi che si tratti di un errore o desideri contestare questa decisione, puoi fare appello qui:\nAppeal: <https://bot.ihorizon.org/appeal>\n\nTermini di Servizio: <https://bot.ihorizon.org/tos>",
	global_blacklist_reason:
		"Punizione del progetto iHorizon - Blacklist | Motivo: ${reason}",
	server_blacklist_msg_to_send:
		"Sei stato bannato perché sei nella blacklist di questo server.\nMotivo: `${data2Reason}`",
	server_blacklist_reason: "Blacklist | Motivo: ${data2Reason}",
	help_sticky_fields: "Sticky",
	help_sticky_dsc:
		"> *Mantieni un messaggio importante sempre visibile nei tuoi canali con il repost automatico.*",
	sticky_channel_command_error:
		"${emoji_No} | ${author}, non sono riuscito a trovare un canale di testo valido.",
	sticky_text_command_missing_message:
		"${emoji_No} | ${author}, devi fornire un messaggio sticky.",
	sticky_text_command_work:
		"${emoji_Yes} | ${author}, il messaggio sticky di testo è ora attivo in ${channel}.",
	sticky_embed_command_embed_not_found:
		"${emoji_No} | ${author}, non sono riuscito a trovare l'embed `${embed_id}`.",
	sticky_embed_command_work:
		"${emoji_Yes} | ${author}, l'embed sticky `${embed_id}` è ora attivo in ${channel}.",
	sticky_disable_command_not_found:
		"${emoji_No} | ${author}, non c'è alcun messaggio sticky configurato in ${channel}.",
	sticky_disable_command_work:
		"${emoji_Yes} | ${author}, il messaggio sticky è stato disattivato in ${channel}.",
	sticky_refresh_command_not_found:
		"${emoji_No} | ${author}, non c'è alcun messaggio sticky configurato in ${channel}.",
	sticky_refresh_command_missing_embed:
		"${emoji_No} | ${author}, il messaggio sticky in ${channel} fa riferimento a un embed che non esiste più.",
	sticky_refresh_command_missing_permissions:
		"${emoji_No} | ${author}, non posso ripubblicare il messaggio sticky in ${channel}. Controlla i miei permessi.",
	sticky_refresh_command_work:
		"${emoji_Yes} | ${author}, il messaggio sticky è stato ripubblicato in ${channel}.",
	sticky_show_command_not_found:
		"${emoji_No} | ${author}, non c'è alcun messaggio sticky configurato in ${channel}.",
	sticky_show_embed_title: "Configurazione del messaggio sticky",
	sticky_show_embed_fields_channel: "Canale",
	sticky_show_embed_fields_type: "Tipo",
	sticky_show_embed_fields_status: "Stato",
	sticky_show_embed_fields_message: "Messaggio",
	sticky_show_embed_fields_embed: "ID embed",
	sticky_show_embed_fields_last_message: "ID dell'ultimo messaggio sticky",
	sticky_list_embed_title: "Canali sticky",
	sticky_list_embed_desc_empty:
		"Non è configurato alcun canale sticky su questo server.",
	sticky_list_embed_desc_line_text: "${channel} - Sticky di testo",
	sticky_list_embed_desc_line_embed:
		"${channel} - Sticky con embed (`${embed_id}`)",
	sticky_list_embed_desc_line_text_embed:
		"${channel} - Sticky testo + embed (`${embed_id}`)",
	sticky_var_text: "Testo",
	sticky_var_embed: "Embed",
	sticky_var_text_embed: "Testo + embed",
	sticky_var_enabled: "Attivo",
	sticky_var_disabled: "Disattivo",
	sticky_var_none: "Nessuno",

	// /honeypot config
	honeypot_config_not_allowed:
		"Devi essere amministratore o essere nella allowlist per configurare Honeypot.",
	honeypot_config_embed_title: "Configurazione di Honeypot",
	honeypot_config_embed_desc:
		"Configura il canale trappola, il canale dei log e l'azione automatica usata quando qualcuno inizia a inviare messaggi nel canale *Honeypot*.",
	honeypot_config_embed_field_status: "Stato",
	honeypot_config_embed_field_trap_channel: "Canale trappola",
	honeypot_config_embed_field_logs_channel: "Canale dei log",
	honeypot_config_embed_field_action: "Azione",
	honeypot_config_embed_field_message: "Messaggio inviato",
	honeypot_config_embed_field_notes: "Note",
	honeypot_config_embed_field_credit: "Crediti",
	honeypot_config_notes_value:
		"- **Posiziona il ruolo di iHorizon sopra tutti i ruoli dei membri.**\n- **I canali Honeypot creati automaticamente vengono spostati in cima al server.**\n- **Puoi rinominare il canale Honeypot senza rompere il sistema.**",
	honeypot_config_credit_value: "*Ispirato a Honeypot di RiskyMH*\n${url}",
	honeypot_config_select_trap_placeholder: "Seleziona il canale trappola",
	honeypot_config_select_logs_placeholder: "Seleziona il canale dei log",
	honeypot_config_select_action_placeholder:
		"Seleziona l'azione da applicare",
	honeypot_config_button_send: "Invia embed",
	honeypot_config_button_preview: "Anteprima",
	honeypot_config_button_enable: "Attiva Honeypot",
	honeypot_config_button_disable: "Disattiva Honeypot",
	honeypot_config_send_success:
		"L'embed di Honeypot è stato inviato in ${channel}.",
	honeypot_config_enable_success: "Honeypot è ora attivo in ${channel}.",
	honeypot_config_disable_success: "Honeypot è ora disattivato.",
	honeypot_config_missing_logs_channel:
		"Devi configurare un canale dei log prima di attivare Honeypot.",
	honeypot_config_generic_error:
		"Si è verificato un errore durante l'aggiornamento di Honeypot.",
	honeypot_config_select_action_kick: "Espellere utenti",
	honeypot_config_select_action_ban: "Bannare utenti",
	honeypot_config_select_action_none: "Elimina solo i messaggi",
	honeypot_config_select_action_del_messages: "Elimina messaggi",
	honeypot_default_channel_name: "🍯・chat-generale",
	honeypot_action_none: "Elimina solo i messaggi",
	honeypot_action_failed: "Azione non riuscita",
	honeypot_dm_action_kicked: "sei stato cacciato!",
	honeypot_dm_action_banned: "sei stato bannato!",
	honeypot_dm_action_none: "i tuoi messaggi sono stati eliminati",
	honeypot_trap_embed_title: "NON INVIARE MESSAGGI IN QUESTO CANALE",
	honeypot_trap_embed_desc:
		"*Questo canale viene utilizzato per catturare bot spam.*\n*Qualsiasi messaggio inviato qui **ATTIVERÀ** la protezione automatica del server.*",
	honeypot_trap_embed_footer:
		"Ispirato dall'Honeypot di RiskyMH, dagli un'occhiata!\n${url}",
	honeypot_trap_count_none: "Nessuno sanzionato finora",
	honeypot_trap_count_one: "1 persona sanzionata",
	honeypot_trap_count_other: "${caughtCount} persone sanzionate",
	honeypot_trap_count_never: "mai",
	honeypot_trap_count_reply:
		"🍯 Sanzioni di questa trappola: **${caughtCount}**\nUltima sanzione: ${last}",
	honeypot_dm_title: "Honeypot attivato!",
	honeypot_dm_desc:
		"Un messaggio che hai inviato nel canale *Honeypot* sul seguente server: **`${guild}`** **attivato** la protezione configurata.\n\n__Azione intrapresa contro di te:__ **`${action}`**\n\n*I messaggi che hai inviato nelle ultime 2 ore stanno per essere rimossi dal server. Se credi di essere stato hackerato, cambia la tua password e attiva la 2FA sul tuo account Discord. Se è stato un errore da parte tua, contatta il team del server per risolvere il problema.*",
	honeypot_log_title: "Attivazione Honeypot - ${action}",
	honeypot_log_field_author: "Autore",
	honeypot_log_field_channel: "Canale",
	honeypot_log_field_message: "Messaggio eliminato",
	honeypot_log_field_attachments: "Allegati",
	honeypot_log_field_stickers: "Sticker",
	honeypot_log_field_embeds: "Embed",
	honeypot_log_field_deleted_messages: "Messaggi eliminati",
	honeypot_log_field_triggered_messages: "Messaggi attivati",
	honeypot_log_field_dm_status: "Stato DM",
	honeypot_log_field_result: "Risultato",
	honeypot_log_dm_open: "Consegnato",
	honeypot_log_dm_closed: "Chiuso o non raggiungibile",
	honeypot_log_no_content: "Nessun contenuto testuale",
	honeypot_log_action_ban: "Utente bannato",
	honeypot_log_action_kick: "Utente espulso",
	honeypot_log_action_none: "Nessuna azione intrapresa",

	// Modulo TTS
	// /tts join, /tts leave, /tts info, /tts lang

	help_tts_fields: "TTS",
	help_tts_dsc:
		"> *Trasforma il testo in voce nei canali vocali con iHorizon!*",

	// /tts join
	tts_join_not_in_voice:
		"${emoji_No} Devi essere connesso a un canale vocale per usare questo comando!",
	tts_join_already_enabled:
		"${emoji_No} Il modulo TTS e gia attivo su questo server!",
	tts_join_music_playing:
		"${emoji_No} C'e musica in riproduzione su questo server. Ferma la musica prima di attivare TTS.",
	tts_join_enabled:
		"${emoji_Yes} La modalita TTS e stata attivata in ${voiceChannel}!",
	tts_join_error:
		"${emoji_No} Si e verificato un errore durante l'attivazione della modalita TTS.",
	tts_join_lang_fallback: "it-IT",

	// /tts leave
	tts_leave_not_active:
		"${emoji_No} Il modulo TTS non e attualmente attivo su questo server!",
	tts_leave_not_in_voice:
		"${emoji_No} Devi essere nel canale vocale TTS per disattivarlo!",
	tts_leave_disabled:
		"${emoji_Yes} La modalita TTS e stata disattivata su questo server!",

	// /tts info
	tts_info_embed_title: "Informazioni Modulo TTS",
	tts_info_embed_description:
		"Il modulo TTS (Text-to-Speech) permette a iHorizon di leggere i messaggi ad alta voce in un canale vocale. Quando e attivo, ogni messaggio inviato nel canale di testo configurato dai membri presenti nel canale vocale sara pronunciato da iHorizon.",
	tts_info_field_status: "Stato",
	tts_info_field_lang: "Lingua TTS",
	tts_info_field_howto: "Come usare",
	tts_info_howto_value:
		"Usa `/tts join` per avviare TTS nel tuo canale vocale.\nUsa `/tts leave` per fermare TTS.\nUsa `/tts lang` per cambiare la lingua della voce.",

	// /tts lang
	tts_lang_not_active:
		"${emoji_No} Il modulo TTS non e attualmente attivo su questo server!",
	tts_lang_set:
		"${emoji_Yes} La lingua TTS e stata impostata su `${language}`.",

	// TTS Embed
	tts_embed_title: "Modalita TTS Attivata",
	tts_embed_description:
		"Il modulo TTS e ora attivo in ${voiceChannel}.\nTutti i messaggi inviati qui dai membri nel canale vocale saranno letti ad alta voce.\n\n**Membri in voce:** ${members}",
	tts_embed_footer: "Usa /tts leave per fermare TTS",
	tts_join_not_text_based:
		"${emoji_No} Questo canale vocale non supporta i messaggi di testo. Per favore, abilita il testo nel canale vocale o usa un altro canale vocale.",
	tts_music_blocked:
		"${emoji_No} Il modulo TTS e attualmente attivo. Per favore, disattiva TTS prima di riprodurre musica.",
	tts_voice_status: "Modalità TTS - Sintesi Vocale",

	// H24/7 module
	// /h247 join, /h247 leave

	help_h247_fields: "H24/7",
	help_h247_dsc:
		"> *Mantieni iHorizon connesso 24 ore su 24 in un canale vocale!*",

	// /h247 join
	h247_join_invalid_channel:
		"${emoji_No} Per favore, indica un canale vocale valido!",
	h247_join_already_active:
		"${emoji_No} Il modulo H24/7 è già attivo in ${voiceChannel}!",
	h247_join_music_playing:
		"${emoji_No} In questo server è in riproduzione della musica. Disattiva la musica prima di attivare il modulo H24/7.",
	h247_join_tts_active:
		"${emoji_No} Il modulo TTS è attualmente attivo in un altro canale vocale. Disattiva il TTS prima di attivare il modulo H24/7.",
	h247_joined:
		"${emoji_Yes} iHorizon resterà connesso 24/7 in ${voiceChannel}!",
	h247_join_error:
		"${emoji_No} Si è verificato un errore durante l'attivazione del modulo H24/7.",

	// /h247 leave
	h247_leave_not_active:
		"${emoji_No} Il modulo H24/7 non è attualmente attivo su questo server!",
	h247_left:
		"${emoji_Yes} Il modulo H24/7 è stato disattivato su questo server!",
	h247_leave_error:
		"${emoji_No} Si è verificato un errore durante la disattivazione del modulo H24/7.",

	// /h247 info
	h247_info_embed_title: "Informazioni sul modulo H24/7",
	h247_info_embed_description:
		"Il modulo H24/7 mantiene iHorizon connesso a un canale vocale 24 ore su 24, anche senza riproduzioni in corso. È utile per mantenere la serie di attività vocale del server.\nFinché questo modulo è attivo, musica e TTS possono funzionare solo nel canale vocale H24/7.\nLa connessione si ripristina automaticamente dopo riavvii o arresti del player.",
	h247_info_field_status: "Stato",
	h247_info_field_howto: "Come si usa",
	h247_info_howto_value:
		"Usa `/h247 join` per parcheggiare iHorizon in un canale vocale.\nUsa `/h247 leave` per disattivare il modulo.\nUsa `/h247 info` per mostrare questo pannello.",

	// /music play
	h247_play_refused:
		"${emoji_No} Il modulo H24/7 è attivo su questo server. Entra nel canale vocale H24/7 per riprodurre musica!",

	// /tts join
	h247_tts_refused:
		"${emoji_No} Il modulo H24/7 è attivo su questo server. Entra nel canale vocale H24/7 per attivare il TTS!",
	gw_go_duration_too_low: "${emoji_No} | La durata minima è di 3 minuti!",

	// Components V2 cards: /avatar, /serverinfo, /allbots
	avatar_card_title: "Avatar di ${user}",
	card_download: "Scarica",
	serverinfo_label_owner: "Proprietario",
	serverinfo_label_members: "Membri",
	serverinfo_label_created: "Creato",
	serverinfo_label_joined: "Ti sei unito",
	serverinfo_label_roles: "Ruoli",
	serverinfo_label_channels: "Canali",
	serverinfo_label_boosts: "Potenziamenti",
	serverinfo_boost_value: "${count} (livello ${tier})",
	serverinfo_label_verification: "Verifica",
	serverinfo_label_language: "Lingua",
	serverinfo_label_id: "ID",
	serverinfo_verif_none: "Nessuna",
	serverinfo_verif_low: "Bassa",
	serverinfo_verif_medium: "Media",
	serverinfo_verif_high: "Alta",
	serverinfo_verif_highest: "Massima",
	all_bots_card_title: "Bot su ${guild}",
	all_bots_card_count: "${count} bot",
	all_bots_none: "Non c'è nessun bot su questo server.",

	// Components V2 cards: /unbanall, /media-only, /nick-kicker, /sync, /wlroles
	unbanall_card_progress: "Rimozione del ban per `${count}` membri…",
	unbanall_card_undo_progress: "Nuovo ban per `${count}` membri…",
	unbanall_card_title: "Rimuovi tutti i ban",
	unbanall_card_undo_title: "Rimozione dei ban annullata",
	unbanall_label_unbanned: "Sbannati",
	unbanall_label_banned: "Bannati di nuovo",
	unbanall_label_failed: "Non riusciti",
	sync_card_title: "Permessi sincronizzati",
	sync_card_desc: "Questi canali ora seguono i permessi di ${category}:",
	media_only_card_title: "Canali solo media",
	// /utils autopublish
	autopublish_card_title: "Pubblicazione automatica",
	autopublish_card_desc:
		"I nuovi messaggi inviati nei canali degli annunci selezionati vengono pubblicati automaticamente nei server che li seguono.",
	autopublish_field_status: "Stato",
	autopublish_field_channels: "Canali degli annunci",
	autopublish_toggle_enable: "Attiva",
	autopublish_toggle_disable: "Disattiva",
	autopublish_var_perm_issue: "Non ho il permesso di gestire i messaggi.",
	utils_label_save: "Salva",
	nick_kicker_card_title: "Espulsione per nickname",
	nick_kicker_label_status: "Stato",
	nick_kicker_label_words: "Parole",
	wlroles_card_title: "Ruoli consentiti",
	wlroles_card_warn_title: "Permessi pericolosi",
	wlroles_card_high_title: "Ruoli sopra il mio",

	// Components V2 cards: /userinfo, /banner, /inviteinfo, /serverpic, /where, /vc, /snipe
	userinfo_label_badges: "Distintivi",
	userinfo_label_username: "Nome utente",
	userinfo_label_created: "Account creato",
	userinfo_label_joined: "Entrato nel server",
	userinfo_label_nitro: "Nitro",
	userinfo_label_roles: "Ruoli",
	userinfo_label_id: "ID",
	userinfo_card_loading: "Caricamento del profilo…",
	banner_card_guild_title: "Banner di ${guild}",
	banner_card_user_title: "Banner di ${user}",
	inviteinfo_label_channel: "Canale",
	inviteinfo_label_inviter: "Invitato da",
	inviteinfo_label_created: "Server creato",
	inviteinfo_label_expires: "Scade",
	inviteinfo_label_members: "Membri",
	inviteinfo_label_online: "Online",
	inviteinfo_label_boosts: "Boost",
	inviteinfo_label_features: "Funzionalità",
	serverpic_card_title: "Icona di ${guild}",
	serverpic_card_no_icon: "Questo server non ha un'icona.",
	where_card_title: "Dov'è ${member}",
	where_label_member: "Membro",
	where_label_channel: "Canale vocale",
	where_label_stream: "In streaming",
	where_label_video: "Fotocamera",
	where_label_mute: "Microfono disattivato",
	where_label_deaf: "Audio disattivato",
	vc_card_title: "Attività vocale",
	vc_label_members: "Membri",
	vc_label_online: "Online",
	vc_label_in_voice: "In vocale",
	vc_label_streaming: "In streaming",
	vc_label_boosts: "Boost",
	vc_label_camera: "Fotocamera accesa",
	vc_label_muted: "Silenziati",
	snipe_card_title: "Ultimo messaggio eliminato",
	snipe_label_author: "Autore",
	snipe_label_sent: "Inviato",

	// Components V2 cards: /delrole, /derank, /massiverole, /massmove, /nickrole, /setmentionrole, /util bringall, /util move
	utils_label_member: "Membro",
	utils_label_role: "Ruolo",
	utils_label_by: "Da",
	utils_label_failed: "Non riusciti",
	utils_label_from: "Da",
	utils_label_to: "Verso",
	utils_label_moved: "Spostati",
	utils_label_name_filter: "Il nome contiene",
	derank_card_progress: "Rimozione di ${count} ruoli da ${member}…",
	derank_card_title: "Membro declassato",
	derank_label_removed: "Ruoli rimossi",
	massiverole_card_progress_add: "Aggiunta del ruolo a ${count} membri…",
	massiverole_card_progress_sub: "Rimozione del ruolo da ${count} membri…",
	massiverole_card_title_add: "Ruolo assegnato ai membri",
	massiverole_card_title_sub: "Ruolo rimosso dai membri",
	massiverole_label_added: "Lo hanno ricevuto",
	massiverole_label_already: "Lo avevano già",
	massiverole_label_removed: "Lo hanno perso",
	massiverole_label_without: "Non lo avevano",
	nickrole_label_skipped: "Saltati",
	massmove_card_title: "Membri spostati",
	bringall_card_title: "Membri distribuiti",
	bringall_label_category: "Categoria",
	bringall_label_channels: "Canali vocali",
	setmentionrole_card_title: "Ruolo di menzione attivato",
	setmentionrole_card_desc:
		"Quando un membro mi menziona, gli do questo ruolo.",
	setmentionrole_card_note:
		"Solo i membri il cui nome utente o nome visualizzato contiene questo testo ricevono il ruolo. Se lo tolgono, il ruolo viene rimosso e restituito quando lo rimettono.",

	// Components V2 cards: /admin-users, /admin-roles, /allwebhooks, /role-members, /prevnames, /emojis, /leashlist, /locknamelist
	card_bot: "Bot",
	card_working: "In corso…",
	card_label_requested_by: "Richiesto da",
	card_label_failed: "Falliti",
	admin_users_card_title: "Amministratori",
	admin_users_card_count: "${count} membri con il permesso Amministratore",
	admin_users_card_only_bots: "Solo i bot hanno questo permesso.",
	admin_users_button_hide_bots: "Nascondi i bot",
	admin_users_button_show_bots: "Mostra i bot",
	admin_users_card_done_title: "Amministratori declassati",
	admin_users_label_unranked: "Membri declassati",
	admin_roles_card_title: "Ruoli amministratore",
	admin_roles_card_count: "${count} ruoli con il permesso Amministratore",
	admin_roles_card_managed: "Gestito da un'integrazione",
	admin_roles_card_done_title: "Permesso amministratore rimosso",
	admin_roles_label_modified: "Ruoli modificati",
	allwebhooks_card_count: "${count} webhook",
	allwebhooks_button_delete: "Elimina tutto",
	role_members_card_title: "Membri di ${role}",
	role_members_card_count: "${count} membri",
	prevnames_card_title: "Nomi precedenti di ${user}",
	prevnames_card_count: "${count} nomi registrati",
	prevnames_button_erase: "Cancella la mia cronologia",
	prevnames_label_username: "Nome utente",
	prevnames_label_display_name: "Nome visualizzato",
	prevnames_label_nickname: "Soprannome in ${guild}",
	emoji_card_title: "Emoji aggiunte",
	emoji_card_count: "${count} emoji create in ${guild}",
	util_leashlist_card_count: "${count} guinzagli attivi",
	util_leashlist_card_expires: "Scade",
	util_locknamelist_card_count: "${count} soprannomi bloccati",
	util_locknamelist_card_by: "Bloccato da ${user}",

	// Components V2 cards: /invites, /leaderboard, /addinvites, /removeinvites
	invites_card_title: "Statistiche inviti",
	invites_label_total: "Totale",
	invites_label_regular: "Normali",
	invites_label_left: "Usciti",
	invites_label_bonus: "Bonus",
	invites_label_invited_by: "Invitato da",
	leaderboard_card_title: "Classifica degli inviti",
	leaderboard_card_count: "${count} membri in classifica su ${guild}",
	leaderboard_card_your_rank:
		"La tua posizione: ${rank}/${count} con ${invites} inviti",
	leaderboard_card_not_ranked: "Non sei ancora in classifica.",
	leaderboard_card_empty: "Nessuno ha ancora inviti su questo server.",
	leaderboard_card_generated: "Generato in ${elapsed} ms",

	// /invites inviter
	invites_inviter_card_title: "Connessioni di invito",
	invites_inviter_invited_by_unknown:
		"Sconosciuto — entrato prima del tracciamento o tramite il link personalizzato.",
	invites_inviter_invited_title: "Invitati (${count})",
	invites_inviter_none: "${target} non ha ancora invitato nessuno.",
	invites_inviter_more: "e altri ${count}",

	// Components V2 cards: /fun caracteres, catsay, hack, hug, kiss, slap, love, poll, question, tweet, youtube
	caracteres_card_title: "Scegli uno stile di testo",
	caracteres_card_result_title: "Il tuo testo in ${style}",
	caracteres_label_original: "Originale",
	caracteres_label_converted: "Trasformato",
	catsay_card_title: "Il gatto ha parlato",
	hack_card_title: "Hack completato",
	hack_label_ip: "Indirizzo IP",
	hack_label_email: "Email",
	hack_label_password: "Password",
	hug_card_title: "Tempo di abbracci",
	hug_card_desc: "${author} abbraccia forte ${target}.",
	kiss_card_title: "Un bacio",
	kiss_card_desc: "${author} dà un bacio a ${target}.",
	slap_card_title: "Uno schiaffo",
	slap_card_desc: "${author} dà uno schiaffo a ${target}.",
	love_card_title: "Calcolatore dell'amore",
	love_card_desc: "**${user1}** + **${user2}** = `${percent}%` di amore",
	poll_card_title: "Sondaggio di ${author}",
	poll_card_vote: "Reagisci con ${yes} per sì o ${no} per no.",
	question_card_title: "${author} chiede",
	question_label_question: "Domanda",
	question_label_answer: "Risposta",
	tweet_card_title: "Nuovo post di ${user}",
	youtube_card_title: "Nuovo commento di ${user}",

	// Components V2 cards: fun animal pictures (/cat /dog /dolphin /duck /fox /frog /panda /squirrel) and random results (/dice /heads-tails /number /rate /gay /trans /stench /transgender)
	fun_card_cat_title: "Miao",
	fun_card_dog_title: "Bau bau",
	fun_card_dolphin_title: "Iii-iii, clic clic",
	fun_card_duck_title: "Qua qua",
	fun_card_fox_title: "Wa-pa-pa-pa-pa",
	fun_card_frog_title: "Cra cra",
	fun_card_panda_title: "Mwaa",
	fun_card_squirrel_title: "Cic-cic",
	fun_card_animal_hint: "Un'immagine a caso, solo per te.",
	fun_card_dice_title: "Lancio di dadi",
	fun_card_coinflip_title: "Testa o croce",
	fun_card_number_title: "Numero casuale",
	fun_card_gay_title: "Gay-ometro",
	fun_card_trans_title: "Trans-ometro",
	fun_card_stench_title: "Puzz-ometro",
	fun_card_rate_title: "Il mio voto",
	fun_card_transgender_title: "Avatar del pride trans",
	fun_label_dice: "Dadi",
	fun_label_rolls: "Lanci",
	fun_label_total: "Totale",
	fun_label_result: "Risultato",
	fun_label_range: "Intervallo",
	fun_label_score: "Punteggio",
	fun_label_rated: "Valutato",

	// Components V2 cards: /ban, /kick, /baninfo, /banlist, /mutelist, /warnlist, /unwarn, /rolepanel
	mod_label_moderator: "Moderatore",
	mod_label_warn_id: "ID avvertimento",
	ban_card_title: "Membro bannato",
	kick_card_title: "Membro espulso",
	baninfo_card_title: "Ban di ${user}",
	banlist_card_title: "Membri bannati",
	banlist_card_count: "${count} membri bannati",
	mutelist_card_title: "Membri in timeout",
	mutelist_card_count: "${count} membri in timeout",
	mutelist_card_ends: "Termina ${time}",
	mutelist_button_unmute_all: "Rimuovi tutti i timeout",
	mutelist_card_cleared_title: "Timeout rimossi",
	mutelist_card_cleared_desc: "${count} membri possono di nuovo parlare.",
	warnlist_card_title: "Avvertimenti di ${user}",
	unwarn_card_title: "Avvertimento rimosso",
	warn_card_title: "Membro avvertito",
	warn_err_self: "${emoji_No} Non puoi avvertire te stesso.",
	warn_err_bot: "${emoji_No} I bot non possono essere avvertiti.",
	warn_err_above:
		"${emoji_No} Non puoi avvertire un membro il cui ruolo più alto è uguale o superiore al tuo.",
	warn_dm_title: "Hai ricevuto un avvertimento",
	warn_label_date: "Data",
	warn_label_active: "Avvertimenti attivi",
	warn_label_note: "Nota dello staff",
	warn_label_sanction: "Sanzione automatica",
	warn_auto_reason: "Sanzione automatica: ${count} avvertimenti",
	warn_sanction_timeout: "Timeout (${duration})",
	warn_sanction_kick: "Espulsione",
	warn_sanction_ban: "Ban",
	warn_sanction_failed:
		"${sanction}, non applicata: iHorizon non può sanzionare questo membro",
	warn_expire_note: "gli avvertimenti scadono dopo ${days} giorni",
	warnlist_expired: "scaduto",
	warnlist_card_active: "${active} attivi · ${count} in totale",
	warnconfig_title: "Impostazioni degli avvertimenti",
	warnconfig_label_expiry: "Scadenza",
	warnconfig_expiry_never: "Mai: gli avvertimenti contano per sempre",
	warnconfig_expiry_days: "Dopo ${days} giorni",
	warnconfig_label_rules: "Sanzioni automatiche",
	warnconfig_no_rules:
		"Nessuna: gli avvertimenti non attivano mai una sanzione da soli",
	warnconfig_rule_line: "**${count}** avvertimenti → ${sanction}",
	warnconfig_saved: "Impostazioni salvate.",
	warnconfig_err_duration:
		"${emoji_No} Un timeout richiede una durata da 1 minuto a 28 giorni (es. `1h`, `2d`).",
	warnconfig_err_count:
		"${emoji_No} La soglia deve andare da 1 a 100 avvertimenti.",
	warnconfig_err_rules:
		"${emoji_No} 10 sanzioni automatiche al massimo: rimuovine una prima.",
	warnconfig_err_expiry:
		"${emoji_No} La scadenza deve andare da 0 (mai) a 365 giorni.",
	warnconfig_err_sanction:
		"${emoji_No} Scegli una sanzione per questa soglia (o `none` per rimuoverla).",
	warnconfig_hint:
		"Aggiungi una sanzione: `/mod warnconfig threshold:3 sanction:timeout duration:1h` · rimuovila: `sanction:none` · scadenza: `expire-days:30` (0 = mai)",
	clearwarn_card_title: "Avvertimenti cancellati",
	clearwarn_card_desc:
		"I ${count} avvertimenti di ${member} sono stati rimossi.",
	clear_allwarns_card_title: "Tutti gli avvertimenti eliminati",
	mod_label_duration: "Durata",
	mod_label_ends: "Termina",
	mod_label_channel: "Canale",
	mod_label_messages: "Messaggi eliminati",
	mod_label_target: "Si applica a",
	tempmute_card_title: "Membro in timeout",
	unmute_card_title: "Timeout rimosso",
	unban_card_title: "Membro sbannato",
	tempban_card_title: "Membro bannato temporaneamente",
	temprole_card_title: "Ruolo temporaneo assegnato",
	clear_card_title: "Messaggi eliminati",
	lock_card_title: "Canale bloccato",
	unlock_card_title: "Canale sbloccato",
	lockall_card_title: "Server bloccato",
	unlockall_card_title: "Server sbloccato",
	lockall_failed_label: "Non modificati",
	rolepanel_card_done_title: "Ruoli aggiornati",
	rolepanel_label_added: "Aggiunti",
	rolepanel_label_removed: "Rimossi",
	rolepanel_label_refused: "Rifiutati",

	// /stats rebuilt: Components V2 card and resvg pages
	stats_locale: "it-IT",
	stats_view_overview: "Panoramica",
	stats_view_overview_desc: "Totali, andamento e canali preferiti",
	stats_view_rhythm: "Ritmo",
	stats_view_rhythm_desc: "Quando succede, ora per ora",
	stats_view_members: "Membri",
	stats_view_members_desc: "Chi scrive e chi sta in vocale",
	stats_view_channels: "Canali",
	stats_view_channels_desc: "I canali testuali e vocali più attivi",
	stats_select_placeholder: "Scegli una vista",
	stats_label_messages: "Messaggi",
	stats_label_voice: "Tempo in vocale",
	stats_label_active_days: "Giorni attivi",
	stats_label_rank: "Posizione",
	stats_label_active_members: "Membri attivi",
	stats_label_members: "Membri",
	stats_label_peak: "Picco",
	stats_label_avg_length: "Lunghezza media",
	stats_label_sessions: "Sessioni vocali",
	stats_label_longest_session: "Sessione più lunga",
	stats_label_best_streak: "Serie migliore",
	stats_note_change_up: "+${change} % vs settimana scorsa",
	stats_note_change_down: "-${change} % vs settimana scorsa",
	stats_note_new: "Nuovo questa settimana",
	stats_note_steady: "Come la settimana scorsa",
	stats_note_streak: "Serie di ${days} giorni",
	stats_note_rank_of: "su ${count} membri",
	stats_note_unranked: "Non ancora in classifica",
	stats_note_chars: "caratteri per messaggio",
	stats_note_avg_session: "${duration} in media",
	stats_note_days_in_row: "giorni di fila",
	stats_chart_daily: "Attività giornaliera",
	stats_chart_voice_minutes: "Vocale (min)",
	stats_chart_messages_per_day: "Messaggi al giorno",
	stats_text_channels: "Canali testuali",
	stats_voice_channels: "Canali vocali",
	stats_top_messages: "Più messaggi",
	stats_top_voice: "Più tempo in vocale",
	stats_heat_messages: "Messaggi",
	stats_heat_voice: "Vocale",
	stats_peak_note: "Picco: ${day} ${hour}",
	stats_empty: "Ancora niente",
	stats_footer_zone: "Orari in ${zone} · ultimi 30 giorni",
	stats_title_user: "Attività di ${user}",
	stats_title_guild: "Attività su ${guild}",
	stats_title_channel: "Attività in ${channel}",
	stats_title_compare: "${a} e ${b}",
	stats_title_top_messages: "Top messaggi",
	stats_title_top_voice: "Top vocale",
	stats_period_1d: "Ultime 24 ore",
	stats_period_7d: "Ultimi 7 giorni",
	stats_period_30d: "Ultimi 30 giorni",
	stats_insight_peak: "Più attivo il ${day} verso le ${hour}.",
	stats_insight_up: "${change} % di messaggi in più della settimana scorsa.",
	stats_insight_down:
		"${change} % di messaggi in meno della settimana scorsa.",
	stats_insight_channel: "Canale preferito: ${channel}.",
	stats_insight_streak: "Attivo ${days} giorni di fila.",
	stats_insight_leader: "${user} è in testa con ${value}.",
	stats_insight_compare: "${user} è avanti su ${count} misure su ${total}.",
	stats_insight_tie: "Testa a testa.",
	stats_compare_same: "Scegli due membri diversi.",
	stats_wrong_channel: "Scegli un canale testuale o vocale.",

	// /stats rebuilt: Components V2 card and resvg pages
	stats_card_no_data: "Nessuna attività registrata negli ultimi 30 giorni.",

	// /music apo panel
	music_apo_panel_title: "Equalizer APO",
	music_apo_panel_on: "Modulo attivo",
	music_apo_panel_off: "Modulo disattivato",
	music_apo_panel_applied: "Applicata di default: **${name}**",
	music_apo_panel_nothing_applied:
		"Nessuna configurazione applicata di default",
	music_apo_panel_count:
		"${count}/${max} configurazioni · quella applicata modella tutto ciò che il server riproduce",
	music_apo_panel_empty:
		"Ancora nessuna configurazione. Aggiungi un file .txt di Equalizer APO con il pulsante qui sotto.",
	music_apo_badge_applied: "Applicata",
	music_apo_badge_frozen: "Congelata",
	music_apo_config_meta:
		"di ${user} · modificata ${time} · ${lines} righe · ${size}",
	music_apo_button_manage: "Gestisci",
	music_apo_button_add: "Aggiungi configurazione",
	music_apo_button_enable: "Attiva",
	music_apo_button_disable: "Disattiva",
	music_apo_button_apply: "Applica di default",
	music_apo_button_unapply: "Non applicare più",
	music_apo_button_rename: "Rinomina",
	music_apo_button_replace: "Sostituisci file",
	music_apo_button_freeze: "Congela",
	music_apo_button_unfreeze: "Scongela",
	music_apo_button_delete: "Elimina",
	music_apo_button_confirm_delete: "Elimina definitivamente",
	music_apo_button_cancel: "Annulla",
	music_apo_frozen_note:
		"Congelata da ${user}: si può applicare, non rinominare, sostituire o eliminare.",
	music_apo_confirm_delete: "Eliminare **${name}**? Non si può annullare.",
	music_apo_modal_add_title: "Aggiungi configurazione APO",
	music_apo_modal_replace_title: "Sostituisci il file",
	music_apo_modal_rename_title: "Rinomina la configurazione",
	music_apo_field_name: "Nome",
	music_apo_field_name_desc:
		"Mostrato nel pannello, al massimo ${max} caratteri",
	music_apo_field_file: "File di Equalizer APO",
	music_apo_field_file_desc:
		"Un file .txt, al massimo ${kb} KiB e ${lines} righe di comandi",
	music_apo_no_permission:
		"${emoji} Solo gli amministratori e i proprietari del server possono gestire le sue configurazioni APO.",
	music_apo_full:
		"${emoji} Questo server ha già ${max} configurazioni. Eliminane prima una.",
	music_apo_name_taken:
		"${emoji} Esiste già una configurazione chiamata **${name}**.",
	music_apo_name_empty: "${emoji} Dai un nome alla configurazione.",
	music_apo_not_txt: "${emoji} Invia un file .txt.",
	music_apo_too_big: "${emoji} Il file supera i ${kb} KiB.",
	music_apo_too_many_lines:
		"${emoji} Il file ha più di ${lines} righe di comandi.",
	music_apo_empty_file: "${emoji} Il file è vuoto.",
	music_apo_frozen: "${emoji} **${name}** è congelata: prima scongelala.",
	music_apo_cannot_unfreeze:
		"${emoji} Solo ${user}, i proprietari del server o del bot possono scongelarla.",
	music_apo_saved: "${emoji} **${name}** salvata (${stages} fasi).",
	// /shards
	shards_title: "Shard",
	shards_description:
		"${botName} gira su ${shardCount} shard: ognuno è un processo che segue una parte dei server.",
	shards_state: "Stato",
	shards_here: "Questo server è sullo shard **${shardId}**.",
	shards_browse: "Sfoglia le pagine per vedere ogni shard.",
	shards_this_server: "Lo shard di questo server",
	shards_share: "${percent}% dei server",
	shards_offline:
		"Questo shard non risponde: si sta riavviando o è bloccato.",
	// /shards (bot owners) and the shard card
	shardinfo_title: "Informazioni sugli shard",
	shardinfo_location:
		"Questo server si trova sullo shard **${shardId}**. Comando gestito dallo shard **${handlerShardId}**, processo `${pid}`.",
	shardinfo_member_data:
		"Numero di membri: **${exactCount}** esatti, **${approximateCount}** approssimativi, **${missingCount}** mancanti",
	shardinfo_offline_shards: "Shard senza risposta: ${shards}",
	shardinfo_section_unavailable: "Server non disponibili",
	shardinfo_section_approximate: "Server con numero approssimativo",
	shardinfo_section_missing: "Server senza dati sui membri",
	shardinfo_card_title: "Shard di iHorizon",
	shardinfo_card_summary: "Generato dallo shard ${shardId} · processo ${pid}",
	shardinfo_card_pill: "${onlineCount}/${shardCount} online",
	shardinfo_card_shard: "Shard ${shardId}",
	shardinfo_card_state_online: "Online",
	shardinfo_card_state_starting: "Connessione",
	shardinfo_card_state_offline: "Offline",
	shardinfo_card_no_response: "Nessuna risposta",
	shardinfo_card_servers: "Server",
	shardinfo_card_servers_unit: "server",
	shardinfo_card_servers_detail: "${unavailableCount} non disponibili",
	shardinfo_card_members: "Membri",
	shardinfo_card_members_detail: "${averageCount} per server",
	shardinfo_card_ping: "Ping medio",
	shardinfo_card_ping_detail: "Massimo: ${ping}",
	shardinfo_card_shard_ping: "Ping",
	shardinfo_card_memory: "Memoria",
	shardinfo_card_memory_detail: "${size} per shard",
	shardinfo_card_voice: "Vocale",
	shardinfo_card_voice_detail: "${channelCount} canali",
	shardinfo_card_channels: "Canali",
	shardinfo_card_uptime: "Attività",
	shardinfo_card_chart_servers: "Server per shard",
	shardinfo_card_chart_members: "Membri per shard",
	shardinfo_card_chart_average: "Media: ${value}",
	shardinfo_card_unit_day: "g",
	shardinfo_card_unit_hour: "h",
	shardinfo_card_unit_minute: "min",
	// ?status-embed
	status_panel_title: "# ${emoji_Logo} Stato di iHorizon",
	status_panel_headline:
		"${state} **${label}** · ${upCount}/${totalCount} servizi online",
	status_panel_label_operational: "Tutti i sistemi operativi",
	status_panel_label_maintenance: "Manutenzione in corso",
	status_panel_label_degraded: "Interruzione parziale",
	status_panel_label_major: "Interruzione grave",
	status_panel_button: "Pagina di stato",
	status_panel_group: "### ${emoji_Server_Stats} ${name}",
	status_panel_group_core: "Servizi principali",
	status_panel_service_gateway: "HorizonGateway (API)",
	status_panel_service_wavyzon: "Wavyzon (musica)",
	status_panel_service_website: "Sito di iHorizon",
	status_panel_row: "${status} **${name}** · ${detail}",
	status_panel_row_detail: "`${ping} ms` · `${uptime}`",
	status_panel_row_offline: "Offline",
	status_panel_row_maintenance: "In manutenzione",
	status_panel_row_pending: "Verifica in corso",
	status_panel_incident: "### ${emoji_Warning_Icon} ${title}\n${content}",
	status_panel_footer:
		"-# ${emoji_Timer} Aggiornato ${time} · si rinnova ogni minuto",
	status_panel_kuma_unavailable:
		"-# ${emoji_Warn} Uptime Kuma non è raggiungibile, vengono mostrati i controlli del bot.",
	status_panel_loading:
		"${emoji_Discord_Loading} Caricamento del pannello di stato...",
	status_panel_card_title: "Stato dell'infrastruttura",
	status_panel_card_summary: "${upCount}/${totalCount} servizi online",
	status_panel_card_uptime_24h: "Disponibilità 24h",
	status_panel_card_uptime_30d: "Disponibilità 30g",
	status_panel_card_response: "Risposta media",
	status_panel_card_ws: "Ping Discord",
	status_panel_card_col_history: "Ultimi 60 controlli",
	status_panel_card_col_ping: "Ping",
	status_panel_card_col_uptime: "30g",
	status_panel_card_chart: "Tempo di risposta medio",

	// i18n sweep 2026-11: buttons, embeds and selects that were hard-coded
	button_invite_ihorizon: "Invita iHorizon",
	dm_only_server_desc:
		"# Ops!\n\nStai usando iHorizon in una conversazione privata, ma questo comando funziona solo in un server Discord.\n\nAggiungimi a un server per usarlo!",
	topgg_vote_button: "Vota per iHorizon",
	dm_message_from: "Messaggio da ${guild}",
	dm_message_by: "Messaggio di ${user}",
	ticket_panel_button_saved: "Salvato",
	economy_balance_wallet_title: "Portafoglio di ${user}",
	reactionroles_help_embed_title: "Aiuto di /reactionroles",
	command_error_title: "**Il comando ha incontrato un problema.**",
	command_error_report: "**Segnala questo problema con `/report`.**",
	command_cannot_answer_dm:
		"${emoji_No} Non ho potuto rispondere al tuo comando in ${channel} su **${guildName}**: mi manca ${permissions} in quel canale. Chiedi a un amministratore del server di darmeli, oppure usa il comando in un altro canale.",
	guild_blacklisted_leave_desc:
		"Gentile <@${ownerId}>, mi dispiace, ma sei nella blacklist di iHorizon.\nPer questo lascio il tuo server. Per qualsiasi domanda, contatta i miei sviluppatori.\n\nGrazie per la comprensione.",
	owner_guild_title: "Proprietari del server",
	var_discord_permission: "Permesso Discord",
	rate_nothing: "niente",
	embed_default_footer: "Piè di pagina",
	music_history_file_title:
		"Cronologia musicale di ${guild} (ultimi 30 giorni, dal più recente)",
	music_history_requested_by: "richiesto da ${user}",
	music_history_live: "in diretta",
	tempvoice_region_singapore: "Singapore",
	tempvoice_region_sydney: "Australia (Sydney)",
	tempvoice_region_russia: "Russia",
	tempvoice_region_india: "India",
	tempvoice_region_hongkong: "Hong Kong",
	tempvoice_region_southafrica: "Sudafrica",
	tempvoice_region_rotterdam: "Paesi Bassi (Rotterdam)",
	tempvoice_region_japan: "Giappone (Tokyo)",
	tempvoice_region_southkorea: "Corea del Sud",
	tempvoice_region_useast: "USA Est",
	tempvoice_region_ussouth: "USA Sud",
	tempvoice_region_uswest: "USA Ovest",
	tempvoice_region_uscentral: "USA Centro",
	tempvoice_region_brazil: "Brasile",

	// logs V2 cards
	logs_ban_add_title: "Membro bannato",
	logs_ban_remove_title: "Membro sbannato",
	logs_kick_title: "Membro espulso",
	logs_boost_add_title: "Nuovo boost",
	logs_boost_remove_title: "Boost rimosso",
	logs_channel_update_title: "Canale aggiornato",
	logs_message_delete_title: "Messaggio eliminato",
	logs_message_update_title: "Messaggio modificato",
	logs_roles_update_title: "Ruoli aggiornati",
	logs_voice_title: "Attività vocale",
	logs_channel_label: "Canale",
	logs_jump_to_message: "Vai al messaggio",
	logs_message_delete_embeds:
		"Gli embed del messaggio (${count}) sono mostrati qui sotto.",

	// schedule V2 cards
	schedule_reminder_title: "Il promemoria #${scheduleCode} è scaduto!",

	// invites V2 cards
	invites_reset_title: "Reimposta il gestore degli inviti",

	// economy V2 cards
	economy_leaderboard_your_rank:
		"La tua posizione: **#${rank}** su ${count} · ${wealth}",
	economy_leaderboard_not_ranked: "Non sei ancora in classifica.",
	economy_leaderboard_count: "${count} membro/i in classifica",

	// guildconfig V2 cards
	guildconfig_perm_level: "Livello ${level}",
	guildconfig_antiexe_enabled:
		"🔐 **Anti-Bin** attivato: i file eseguibili verranno rimossi.",
	guildconfig_antiexe_disabled:
		"🔓 **Anti-Bin** disattivato: i file eseguibili sono di nuovo consentiti.",
	guildconfig_list_react_title: "Reazioni automatiche",

	// hard-coded strings
	warn_reason_piconly: "Sanzione automatica: canale solo immagini",
	warn_reason_antiexe: "Anti-Exe: inviato un file eseguibile",
	warn_reason_punishpub: "Sanzione automatica: pubblicità",
	warn_reason_antispam: "Sanzione automatica: spam",
	automod_block_custom_message:
		"Questo messaggio è stato bloccato da iHorizon",
	derogation_role_name: "gestito da iHorizon",
	ticket_transcript_footer: "Messaggi esportati: {count}",
	music_playlist_fallback_name: "Playlist ${platform}",
	music_apo_node_unreachable:
		"il server audio non è raggiungibile (${message})",

	// owner list refusal
	owner_list_not_allowed:
		"Solo il proprietario del server e i membri della lista dei proprietari del server possono usare questo comando.",

	// owner list & permission rules fix
	owner_list_only_discord_owner:
		"Solo il proprietario del server (il proprietario su Discord) può rimuovere qualcuno dalla lista dei proprietari o mettere in blacklist un membro di quella lista.",

	// warnings fix
	warn_err_owner:
		"${emoji_No} Non puoi avvertire il proprietario del server.",
	warn_sanction_kept:
		"${sanction} non applicato: il timeout attuale del membro dura di più e viene mantenuto (fine ${until})",
	clear_allwarns_log_desc:
		"Sono stati rimossi ${count} avvertimenti di ${members} membri.",

	// embeds fix
	embed_replace_not_bot_message:
		"Posso sostituire solo l'embed di un messaggio che ho inviato io!",
	embed_save_uploads_dropped:
		"-# Le immagini caricate come file non vengono conservate in un embed salvato: esistono solo in questo messaggio. Usa un link all'immagine perché venga mostrata ovunque sia usato questo ID.",

	// authrestore fix
	rc_forcejoin_nobody:
		"Tutti i membri verificati sono già su questo server: non c'è nessuno da aggiungere. La tua chiave non è cambiata.",
	rc_forcejoin_failed:
		"L'ingresso forzato non è potuto partire: HorizonGateway l'ha rifiutato o non è raggiungibile. Nessuno è stato aggiunto e la tua chiave non è cambiata.",
	rc_forcejoin_stopped:
		"L'ingresso forzato si è fermato prima della fine. I membri contati sopra sono stati aggiunti e la tua chiave è già stata sostituita: ecco la nuova.",

	// logs fix
	logs_antispam_title_mute: "[AntiSpam] Nuovo silenziamento",
	logs_antispam_title_kick: "[AntiSpam] Nuova espulsione",
	logs_antispam_title_ban: "[AntiSpam] Nuovo ban",
	logs_antispam_desc_mute: "${bot} ha **silenziato** ${user}",
	logs_antispam_desc_kick: "${bot} ha **espulso** ${user}",
	logs_antispam_desc_ban: "${bot} ha **bannato** ${user}",

	// backup refusal
	backup_use_not_allowed:
		"Solo il proprietario del server può usare i backup qui. Può aprirli a tutti gli amministratori con `/backup manage`.",

	// authrestore fix
	rc_set_key_already_set:
		"Questo server ha già una chiave AuthRestore, quindi non ne ho creata una nuova: rieseguire `/authrestore set` la sostituirebbe e la chiave attuale smetterebbe di funzionare.\nPer ripartire con una nuova chiave, esegui prima `/authrestore delete` (rimuove il pulsante di verifica; i membri già verificati vengono mantenuti), poi esegui di nuovo `/authrestore set`.",

	// google forms
	gforms_new_response: "Nuova risposta a **${form}**",
	gforms_test_mark: "Risposta di prova: non conteggiata nelle statistiche",
	gforms_label_member: "Membro",
	gforms_member_not_found: "${query} (non trovato sul server)",
	gforms_label_submitted: "Inviata",
	gforms_no_answer: "Nessuna risposta",
	gforms_more_answers: "+${count} altre risposte",
	gforms_role_reason: "Risposta Google Forms (${name})",
	gforms_review_accept: "Accetta",
	gforms_review_refuse: "Rifiuta",
	gforms_review_pending: "In attesa di una decisione",
	gforms_review_accepted: "✅ Accettata da ${user} ${time}",
	gforms_review_refused: "❌ Rifiutata da ${user} ${time}",
	gforms_review_reason: "Motivo: ${reason}",
	gforms_review_not_reviewer:
		"Solo i revisori di questo modulo possono decidere.",
	gforms_review_already: "Questa candidatura è già stata valutata.",
	gforms_review_not_found: "Questa candidatura non esiste più.",
	gforms_review_modal_title: "Rifiuta la candidatura",
	gforms_review_modal_reason: "Motivo (facoltativo, inviato al candidato)",
	gforms_review_dm_title: "La tua candidatura",
	gforms_review_dm_accepted:
		"La tua candidatura **${name}** su **${guild}** è stata accettata.",
	gforms_review_dm_refused:
		"La tua candidatura **${name}** su **${guild}** è stata rifiutata.",
	gforms_blacklist_refused:
		"❌ Rifiutata automaticamente: blacklist (${list})",
	gforms_blacklist_no_roles: "Ruoli non assegnati: blacklist (${list})",
	gforms_blacklist_form: "questo modulo",
	gforms_blacklist_server: "server",
	gforms_blacklist_bot: "globale di iHorizon",
	gforms_blacklist_by: "Automatico (blacklist)",
	gforms_blacklist_reason: "Candidato in una blacklist (${list})",

	// /confession panel
	confession_panel_button_default_label: "Confessa",
	confession_card_title: "Confessioni anonime",
	confession_card_text:
		"Hai qualcosa da dire? Scrivilo qui, nessuno deve sapere che sei stato tu.",
	confession_card_anonymous:
		"**Anonima per impostazione predefinita**: il tuo nome appare solo se scegli di mostrarlo nel modulo.",
	confession_card_logs:
		"**Moderata**: se i log delle confessioni sono attivi, lo staff del server può vedere chi ha scritto una confessione.",
	confession_card_thread:
		"**Risposte**: ogni confessione apre un thread, e il suo pulsante permette a tutti di rispondere in modo anonimo.",
	confession_card_cooldown: "**Tempo tra due confessioni**: ${time}",
	confession_card_paused: "Le confessioni sono disattivate per ora.",
	confession_card_signed: "Firmata da ${author}",
	confession_card_unsigned: "Anonima",
	confession_reply_card: "Risposta anonima",
	confession_panel_title: "Pannello confessioni",
	confession_panel_state_on: "Le confessioni sono attive",
	confession_panel_state_off: "Le confessioni sono disattivate",
	confession_panel_field_channel: "Canale del pannello",
	confession_panel_no_channel: "non ancora pubblicato",
	confession_panel_field_threads: "Thread di discussione",
	confession_panel_value_on: "attivi",
	confession_panel_value_off: "disattivati",
	confession_panel_field_cooldown: "Tempo di attesa",
	confession_panel_field_embed: "Embed",
	confession_panel_embed_default: "la scheda di iHorizon",
	confession_panel_embed_missing:
		"`${code}` non trovato, viene mostrato l'embed predefinito",
	confession_panel_field_button: "Pulsante",
	confession_panel_channel_placeholder: "Pubblica il pannello in…",
	confession_panel_action_enable: "Attiva",
	confession_panel_action_disable: "Disattiva",
	confession_panel_action_threads_on: "Attiva thread",
	confession_panel_action_threads_off: "Disattiva thread",
	confession_panel_action_cooldown: "Tempo di attesa",
	confession_panel_action_edit_button: "Testo ed emoji",
	confession_panel_action_reset_button: "Ripristina pulsante",
	confession_panel_action_embed: "Codice embed",
	confession_panel_style_placeholder: "Colore del pulsante",
	confession_panel_style_primary: "Blu",
	confession_panel_style_secondary: "Grigio",
	confession_panel_style_success: "Verde",
	confession_panel_style_danger: "Rosso",
	confession_panel_modal_cooldown_title: "Attesa tra le confessioni",
	confession_panel_modal_cooldown_label: "Tempo tra due confessioni",
	confession_panel_modal_cooldown_desc: "Per esempio 30s, 10m o 3h.",
	confession_panel_modal_button_title: "Pulsante del pannello",
	confession_panel_modal_label_label: "Testo",
	confession_panel_modal_label_desc:
		"Da 1 a 80 caratteri. Vuoto: «${default}».",
	confession_panel_modal_emoji_label: "Emoji",
	confession_panel_modal_emoji_desc:
		"Un'emoji unicode o del server (<:nome:id>). Vuoto: nessuna.",
	confession_panel_modal_embed_title: "Embed del pannello",
	confession_panel_modal_embed_label: "Codice embed",
	confession_panel_modal_embed_desc:
		"Un codice salvato con /embed. Vuoto: l'embed predefinito.",
	confession_panel_emoji_invalid:
		"Questa non è un'emoji utilizzabile su un pulsante.",
	confession_panel_emoji_unusable:
		"Non posso usare questa emoji: deve provenire da questo server.",
	confession_panel_embed_not_found:
		"Nessun embed trovato con il codice `${code}`.",
	confession_panel_cooldown_invalid:
		"Questo tempo non è valido. Usa per esempio 30s, 10m o 3h.",
	confession_panel_channel_no_access:
		"Devi poter vedere ${channel} e inviarvi messaggi.",
	confession_panel_send_failed:
		"Non ho potuto pubblicare il pannello in ${channel}: controlla i miei permessi lì.",
	confession_panel_posted: "Pannello pubblicato in ${channel}.",
	confession_panel_saved: "Salvato.",
	confession_panel_saved_refreshed:
		"Salvato, il pannello pubblicato è aggiornato.",
	confession_panel_saved_not_refreshed:
		"Salvato. Non è stato possibile aggiornare il pannello pubblicato: scegli di nuovo il suo canale per ripubblicarlo.",
	confession_panel_expired:
		"Questo pannello è scaduto, esegui di nuovo il comando.",

	// Music library on Discord: Love button, /music playlist
	music_love_button: "Mi piace",
	music_love_added:
		"${emoji_Player_Love} **${track}** ora è tra i tuoi ${playlist}.",
	music_love_already: "**${track}** è già tra i tuoi ${playlist}.",
	music_love_remove_button: "Rimuovi da ${playlist}",
	music_love_removed: "**${track}** è stato rimosso dai tuoi ${playlist}.",
	music_love_limit:
		"I tuoi ${playlist} sono pieni (al massimo ${max}): rimuovine qualcuno dal lettore della dashboard.",
	music_love_unavailable:
		"**${track}** non può essere aggiunto ai tuoi ${playlist}.",
	music_playlist_title: "La tua libreria musicale",
	music_playlist_stats: "Playlist: ${playlists}/${max}",
	music_playlist_tracks: "Brani: ${count}",
	music_playlist_no_playlists:
		"Ancora nessuna playlist: creale dal lettore della dashboard.",
	music_playlist_empty:
		"La tua libreria è vuota per ora. Premi **${button}** sul lettore per tenere il brano in riproduzione nei tuoi ${playlist}, oppure crea playlist sulla dashboard: ${url}",
	music_playlist_select: "Apri una playlist",
	music_playlist_play: "Riproduci",
	music_playlist_back: "Indietro",
	music_playlist_no_tracks: "Questa lista è vuota.",
	music_playlist_queued:
		"**${name}** è stato aggiunto alla coda (brani: ${count}).",
	music_playlist_not_found:
		"Nessuna playlist trovata con questo nome: ecco la tua libreria.",
	music_playlist_gone: "Questa playlist non esiste più.",

	// Boost message (/guildconfig set boost-message)
	boostmsg_panel_title: "Messaggio di boost",
	boostmsg_panel_desc:
		"Ringrazia i membri che potenziano il server e salutali quando il loro boost finisce.",
	boostmsg_side_boost: "Boost",
	boostmsg_side_unboost: "Fine del boost",
	boostmsg_field_status: "Stato:",
	boostmsg_field_channel: "Canale:",
	boostmsg_field_dm: "Messaggio privato:",
	boostmsg_field_text: "Testo:",
	boostmsg_field_embed: "Embed:",
	boostmsg_field_message: "Messaggio",
	boostmsg_field_variables: "Variabili",
	boostmsg_on: "Attivo",
	boostmsg_off: "Disattivo",
	boostmsg_none: "Nessuno",
	boostmsg_default_label: "testo predefinito",
	boostmsg_text_needed_hint: "Senza embed, il testo viene comunque inviato.",
	boostmsg_no_target_hint:
		"Attivo, ma non verrà inviato nulla: scegli un canale o attiva il messaggio privato.",
	boostmsg_variables_help:
		"{boostCount}: numero di boost del server · {boostTier}: livello di boost (da 0 a 3)",
	boostmsg_button_enable: "Attiva",
	boostmsg_button_disable: "Disattiva",
	boostmsg_button_dm_enable: "Attiva DM",
	boostmsg_button_dm_disable: "Disattiva DM",
	boostmsg_button_text_enable: "Attiva testo",
	boostmsg_button_text_disable: "Disattiva testo",
	boostmsg_button_message: "Modifica messaggio",
	boostmsg_button_embed: "Codice embed",
	boostmsg_button_test: "Invia un test",
	boostmsg_channel_placeholder:
		"Canale dove pubblicare il messaggio (vuoto = nessuno)",
	boostmsg_channel_invalid:
		"Questo canale non può essere usato: scegli un canale testuale o di annunci.",
	boostmsg_channel_no_access:
		"Devi poter vedere ${channel} e scriverci per sceglierlo.",
	boostmsg_channel_bot_no_access:
		"Non posso vedere ${channel} o scriverci: dammi prima l'accesso.",
	boostmsg_modal_message_title: "Messaggio di boost",
	boostmsg_modal_message_label: "Messaggio (vuoto = testo predefinito)",
	boostmsg_modal_embed_title: "Codice embed",
	boostmsg_modal_embed_label: "Codice embed (vuoto = nessuno)",
	boostmsg_embed_not_found:
		"Nessun embed salvato con il codice `${embed_id}`: non è stato modificato nulla.",
	boostmsg_test_tag: "Test del messaggio di boost (${side})",
	boostmsg_test_nothing:
		"Niente da inviare: scegli un canale o attiva il messaggio privato.",
	boostmsg_test_channel_ok: "Test pubblicato in ${channel}.",
	boostmsg_test_channel_fail:
		"Impossibile pubblicare il test in ${channel} (permessi mancanti?).",
	boostmsg_test_dm_ok: "Test inviato in messaggio privato.",
	boostmsg_test_dm_fail:
		"Impossibile consegnare il DM (messaggi privati chiusi?).",
	boostmsg_default_boost:
		"💎 Grazie mille {memberMention} per aver potenziato **{guildName}**! Grazie a te, il server ora ha {boostCount} boost (livello {boostTier}).",
	boostmsg_default_unboost:
		"{memberMention} non potenzia più **{guildName}**. Grazie per il tuo supporto in tutto questo tempo! 💜",

	// Bot banner (help, temporary voice panels): https://bot.ihorizon.org/assets/img/banner/ihrz_{lang}.png, rendered by the ihorizon-videos project
	banner_tagline: "Un solo bot. Tutto."
} satisfies LanguageData;
