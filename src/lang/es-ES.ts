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
	guildconfig_ai_assistant_enabled: "El asistente de IA de iHorizon ahora está activado en este servidor.",
	guildconfig_ai_assistant_disabled: "El asistente de IA de iHorizon ahora está desactivado en este servidor — ya no responderá a las menciones.",
	// Basic language file for iHorizon Discord Bot
	// es-ES: Spanish

	// Variable
	var_member: "Miembros",
	var_user: "Usuario",
	var_author: "Autor",
	var_reason: "Razón",
	var_guild: "Guilda",
	var_sanction: "Sanción",
	var_time: "Tiempo",
	var_message: "Mensaje",
	var_no_set: "No establecido",
	var_none: "Ninguno",
	var_roles: "Roles",
	var_names: "Nombres",
	var_text_channel: "Canal de texto",
	var_voice_channel: "Canal de voz",
	var_creator: "Creador",
	var_doesnt_have_permissions:
		"No estás autorizado para hacer esto. Necesitas el permiso {permission}.",
	var_ihorizon: "iHorizon",
	var_developer: "Desarrollador",
	var_chance: "Suerte",
	var_other: "Otro",
	var_unknown: "Desconocido",
	var_secure: "Seguro",
	var_unsecure: "Inseguro",
	var_prefix: "Prefijo",
	var_slash: "Slash",
	var_discord: "Discord",
	var_network: "Red",
	var_latency: "Latencia",
	var_bot: "Bot",
	var_true: "Verdadero",
	var_false: "Falso",
	var_enabled: "Habilitado",
	var_disabled: "Deshabilitado",
	var_yes: "Sí",
	var_no: "No",
	var_colour: "Color",
	var_length: "Longitud",
	var_good: "Bueno",
	var_size: "Tamaño",
	var_level: "Nivel",
	var_add: "Agregar",
	var_remove: "Eliminar",
	var_edit: "Editar",
	var_confirm: "Confirmar",
	var_succes: "Éxito",
	var_page: "Página",
	var_previous: "Anterior",
	var_next: "Siguiente",
	var_permission: "Permiso",
	var_usage: "Uso",
	var_aliases: "Alias",
	var_dont_have_perm:
		"No tienes los permisos necesarios para hacer esto. (Requiere permiso {perm})",
	var_bot_missing_perm:
		"No puedo hacer esto aquí: me falta el permiso {perm}. Dáselo a mi rol y vuelve a intentarlo.",
	var_price: "Precio",
	var_boost: "Impulso",
	var_uses: "Usos",
	var_vc_stats: "Estadísticas de voz",
	var_1d: "1 día",
	var_7d: "7 días",
	var_14d: "14 días",
	var_year: "año(s)",
	var_mo: "mes(es)",
	var_w: "semana(s)",
	var_d: "día(s)",
	var_h: "hora(s)",
	var_m: "minuto(s)",
	var_s: "segundo(s)",
	var_ms: "milisegundo(s)",
	var_banned_user: "Usuario(s) Baneado(s)",
	var_no_one_banned: "Nadie está baneado en este servidor.",
	var_category: "Categoría",
	var_total: "Total",
	var_online_members: "Miembro(s) en línea",
	var_boost_level: "Nivel de impulso",
	var_features: "Funciones",
	var_guild_icon: "Ícono del servidor",
	var_guild_banner: "Banner del servidor",
	var_guild_splash: "Pantalla de bienvenida del servidor",
	var_unknown_guild_name: "Nombre de servidor desconocido",
	var_preview: "Vista previa",
	var_form: "Formulario",
	var_original_message: "Mensaje original",
	var_click_here: "Haz clic aquí",
	var_s_message: "mensaje de {nickname}",
	var_source: "Música de: ",
	var_online_call: "En llamada de voz",
	var_online: "En línea",
	var_stream: "Transmitiendo",
	var_boosts: "Boosts",
	var_muted: "Silenciado",
	var_camera: "Cámara activada",

	// Nombres de Permisos de Discord
	perm_createinstantinvite_name: "Crear invitación instantánea",
	perm_kickmembers_name: "Expulsar miembros",
	perm_banmembers_name: "Banear miembros",
	perm_administrator_name: "Administrador",
	perm_managechannels_name: "Gestionar canales",
	perm_manageguild_name: "Gestionar servidor",
	perm_addreactions_name: "Añadir reacciones",
	perm_viewauditlog_name: "Ver registro de auditoría",
	perm_priorityspeaker_name: "Prioridad de palabra",
	perm_stream_name: "Transmitir",
	perm_viewchannel_name: "Ver canales",
	perm_sendmessages_name: "Enviar mensajes",
	perm_sendttsmessages_name: "Enviar mensajes TTS",
	perm_managemessages_name: "Gestionar mensajes",
	perm_embedlinks_name: "Insertar enlaces",
	perm_attachfiles_name: "Adjuntar archivos",
	perm_readmessagehistory_name: "Leer historial de mensajes",
	perm_mentioneveryone_name: "Mencionar @everyone",
	perm_useexternalemojis_name: "Usar emojis externos",
	perm_viewguildinsights_name: "Ver análisis del servidor",
	perm_connect_name: "Conectar",
	perm_speak_name: "Hablar",
	perm_mutemembers_name: "Silenciar miembros",
	perm_deafenmembers_name: "Ensordecer miembros",
	perm_movemembers_name: "Mover miembros",
	perm_usevad_name: "Usar actividad de voz",
	perm_changenickname_name: "Cambiar apodo",
	perm_managenicknames_name: "Gestionar apodos",
	perm_manageroles_name: "Gestionar roles",
	perm_managewebhooks_name: "Gestionar webhooks",
	perm_manageemojisandstickers_name: "Gestionar emojis y stickers",
	perm_manageguildexpressions_name: "Gestionar expresiones del servidor",
	perm_useapplicationcommands_name: "Usar comandos de aplicación",
	perm_requesttospeak_name: "Solicitar hablar",
	perm_manageevents_name: "Gestionar eventos",
	perm_managethreads_name: "Gestionar hilos",
	perm_createpublicthreads_name: "Crear hilos públicos",
	perm_createprivatethreads_name: "Crear hilos privados",
	perm_useexternalstickers_name: "Usar stickers externos",
	perm_sendmessagesinthreads_name: "Enviar mensajes en hilos",
	perm_useembeddedactivities_name: "Usar actividades integradas",
	perm_moderatemembers_name: "Moderar miembros",
	perm_viewcreatormonetizationanalytics_name: "Ver análisis de monetización",
	perm_usesoundboard_name: "Usar tablero de sonidos",
	perm_createguildexpressions_name: "Crear expresiones del servidor",
	perm_createevents_name: "Crear eventos",
	perm_useexternalsounds_name: "Usar sonidos externos",
	perm_sendvoicemessages_name: "Enviar mensajes de voz",
	perm_sendpolls_name: "Enviar encuestas",
	perm_useexternalapps_name: "Usar aplicaciones externas",

	// Ticket commands
	// /add, /close, /delete, /sethereticket, /open, /remove, /transript, /disableticket
	ticket_disabled_command:
		"¡No puedes usar este comando porque un administrador ha deshabilitado los comandos de tickets!",

	// /add
	add_disabled_command:
		"¡No puedes usar este comando porque un administrador ha deshabilitado los comandos de tickets!",
	add_command_work: "¡Se agregó con éxito a ${memberTag} a tu ticket!",
	add_command_error: "Ha ocurrido un error, por favor intente nuevamente.",

	// /close
	close_disabled_command:
		"¡No puedes usar este comando porque un administrador ha deshabilitado los comandos de tickets!",
	close_title_sourcebin: "Transcripción del ticket por iHorizon",
	close_description_sourcebin: " ",
	close_error_command: "¡Ha ocurrido un error, por favor intente nuevamente!",
	close_command_work_channel:
		"Has cerrado tu ticket. iHorizon te envió la transcripción.",
	close_command_work_notify_channel: "¡El ticket se cerró con éxito!",
	close_command_error: "¡Ha ocurrido un error, por favor intente nuevamente!",
	close_not_in_ticket:
		"¡No puedes usar este comando fuera de un canal de ticket!",

	// /delete
	delete_disabled_command:
		"¡No puedes usar este comando porque un administrador ha deshabilitado los comandos de tickets!",
	delete_not_in_ticket:
		"¡No puedes usar este comando fuera de un canal de ticket!",
	ticket_deleted:
		"El ticket ${ticketOwnerMention} ha sido eliminado por <@${deletedByUserId}>. Aquí está la transcripción:",

	// /sethereticket
	sethereticket_panel_select_embed_desc:
		"# Nombre del panel\n```${panelName}```\n{msg}\n\n## Categoría\n```{category}```\n",

	// /open
	open_disabled_command:
		"¡No puedes usar este comando porque un administrador ha deshabilitado los comandos de tickets!",
	open_command_work: "¡Se reabrió con éxito ${channel}!",
	open_command_error: "¡Ha ocurrido un error, por favor intente nuevamente!",
	open_not_in_ticket:
		"¡No puedes usar este comando fuera de un canal de ticket!",

	// /remove
	remove_disabled_command:
		"¡No puedes usar este comando porque un administrador ha deshabilitado los comandos de tickets!",
	remove_not_in_ticket:
		"¡No puedes usar este comando fuera de un canal de ticket!",
	remove_command_error: "Ha ocurrido un error, por favor intente nuevamente.",
	remove_command_work: "¡Se eliminó con éxito a ${memberTag} de tu ticket!",

	// /transript
	transript_disabled_command:
		"¡No puedes usar este comando porque un administrador ha deshabilitado los comandos de tickets!",
	transript_name_sourcebin: " ",
	transript_title_sourcebin:
		"Transcripción del chat de ticket para ${channelName}",
	transript_command_error:
		"¡Ha ocurrido un error, por favor intente nuevamente!",
	transript_command_work:
		"Aquí tienes la transcripción del ticket. iHorizon te envió una copia de su contenido.",
	transript_not_in_ticket:
		"¡No puedes usar este comando fuera de un canal de ticket!",

	// /disableticket
	disableticket_not_admin:
		":x: | ¡Debes ser administrador de este servidor para solicitar este comando!",
	disableticket_logs_embed_title_disable:
		"Registros de desactivación de Ticket",
	disableticket_logs_embed_description_disable:
		"<@${authorId}> ¡ha desactivado los comandos de ticket!",
	disableticket_command_work_disable:
		"¡Has desactivado los comandos de ticket con éxito!",
	disableticket_logs_embed_title_enable: "Registros de activación de Ticket",
	disableticket_logs_embed_description_enable:
		"<@${authorId}> ¡ha activado los comandos de ticket!",
	disableticket_command_work_enable:
		"¡Has activado los comandos de ticket con éxito!",

	// /setticketcategory
	setticketcategory_not_admin:
		":x: | ¡Debes ser un administrador de este servidor para usar este comando!",
	setticketcategory_disabled_command:
		"No puedes usar este comando porque un administrador ha deshabilitado los comandos de ticket.",
	setticketcategory_not_a_category:
		"El canal especificado no es una categoría, por favor, inténtalo de nuevo.",
	setticketcategory_command_work:
		"<@${authorId}>, ¡has establecido la categoría para el canal de tickets como `${categoryName}`!",

	// /ticket log-channel
	ticket_logchannel_embed_title: "Canal de Registros de Tickets",
	ticket_logchannel_embed_desc:
		"${author}, ¡has configurado el canal de registros del módulo de Tickets a ${channel}!",

	// /ticket panel
	ticket_panel_default_placeholder:
		"Selecciona una categoría para abrir un ticket",
	ticket_panel_embed_title: "Panel de Tickets #",
	ticket_panel_embed_desc:
		"Personaliza un embed de ticket con opciones específicas",
	ticket_panel_saved_conf: "💾 Configuración Guardada",
	ticket_panel_related_embed: "🕸️ Embed relacionado",
	ticket_panel_role_to_ping: "📌 Rol para mencionar",
	ticket_panel_ping_user: "📎 Mencionar usuario",
	ticket_panel_placeholder: "🏷️ Marcador",
	ticket_panel_category: "📤 Categoría",
	ticket_panel_option_fields: "📔 Campos de Opciones",
	ticket_panel_form: "📝 Formulario",
	ticket_panel_panel_placeholder: "Elige opciones",
	ticket_panel_panel_1_label: "Guardar configuración actual",
	ticket_panel_panel_2_label: "Mostrar vista previa",
	ticket_panel_panel_3_label: "Cambiar embed relacionado actual",
	ticket_panel_panel_4_label: "Añadir/eliminar rol para mencionar",
	ticket_panel_panel_5_label: "Cambiar marcador",
	ticket_panel_panel_6_label: "Cambiar categoría",
	ticket_panel_panel_7_label: "Cambiar mención de usuario",
	ticket_panel_panel_8_label: "Añadir/Eliminar Campos de Opciones",
	ticket_panel_panel_9_label: "Cambiar formulario",
	ticket_panel_button_send: "Enviar embed",
	ticket_panel_change_category_channelSelect_placeholder:
		"Selecciona una categoría",
	ticket_panel_select_channel_to_send:
		"Selecciona un canal para enviar el embed",
	ticket_panel_change_placeholder_modal_title: "Cambiar Marcador",
	ticket_panel_change_placeholder_modal_placeholder: "Nuevo Marcador",
	ticket_panel_need_save_config:
		"Necesitas guardar la configuración actual antes de enviar el embed",
	ticket_panel_need_1_option:
		"Necesitas al menos una opción para enviar el embed",
	ticket_panel_related_embed_dont_exist: "El embed relacionado no existe",
	ticket_panel_channel_error:
		"El canal no existe o no tengo permiso para enviar mensajes en él",
	ticket_panel_embed_been_send: "El embed ha sido enviado al canal",
	ticket_panel_successfully_saved:
		"La configuración se ha guardado correctamente",
	ticket_panel_change_role_roleSelect_placeholder: "Selecciona un rol",
	ticket_panel_change_role_interaction_content:
		"Selecciona un rol para cambiar el rol que será mencionado cuando se abra un ticket",
	ticket_panel_change_embed_modal_title: "Cambiar Embed Relacionado",
	ticket_panel_change_embed_modal_placeholder: "ID del Embed",
	ticket_panel_change_embed_dont_exist: "El embed no existe",
	ticket_panel_change_option_select_placeholder: "Selecciona una opción",
	ticket_panel_change_option_select_1_label: "Añadir nuevo campo de opción",
	ticket_panel_change_option_select_2_label: "Eliminar campo de opción",
	ticket_panel_change_option_interaction_content:
		"Selecciona una opción para añadir o eliminar campos de opciones",
	ticket_panel_add_option_max_10:
		"No puedes añadir más de 10 campos de opciones",
	ticket_panel_add_option_modal_title: "Añadir campo de opción",
	ticket_panel_add_option_modal_field1_label: "Nombre",
	ticket_panel_add_option_modal_field2_label: "Descripción",
	ticket_panel_add_option_modal_field3_label: "Emoji",
	ticket_panel_remove_option_empty: "No hay campos de opciones para eliminar",
	ticket_panel_remove_option_select_placeholder:
		"Elige una opción para eliminar",
	ticket_panel_rempve_option_interaction_content:
		"Selecciona una opción para eliminar",
	ticket_panel_change_form_select_placeholder_1: "Añadir campo de formulario",
	ticket_panel_change_form_select_placeholder_2:
		"Eliminar campo de formulario",
	ticket_panel_change_form_interaction_content:
		"Selecciona una opción para añadir o eliminar campos de formulario",
	ticket_panel_add_form_max_3:
		"No puedes añadir más de 3 campos de formulario",
	ticket_panel_add_form_modal_title: "Añadir campo de formulario",
	ticket_panel_add_form_modal_field1_label: "Título de la Pregunta",
	ticket_panel_add_form_modal_field2_label: "Marcador de la Pregunta",
	ticket_panel_preview_message: "Vista previa del panel de tickets",
	ticket_panel_option_change_category:
		"Selecciona una opción para cambiar la categoría",
	ticket_panel_panel_10_label: "Cambiar categoría para una opción específica",
	ticket_panel_channel_panel_embed_id: "ID del embed del canal de tickets",
	ticket_panel_panel_11_label: "Cambiar panel de embed del canal de tickets",
	ticket_panel_select_user: "Menú para agregar miembros al ticket",
	ticket_panel_button_delete: "Botón para eliminar el ticket",
	ticket_panel_button_transcript: "Botón para crear una transcripción",
	ticket_panel_panel_12_label:
		"Mostrar menú para agregar/quitar miembros del ticket",
	ticket_panel_panel_13_label: "Mostrar botón para eliminar el ticket",
	ticket_panel_panel_14_label: "Mostrar botón de transcripción",
	ticket_panel_tip_about_variable1:
		"${emoji_VC_OpenChat} **¿Sabías que?** Cuando usas `/utils embed` para generar un embed, puedes introducir la variable **`{category}`**, que será reemplazada por la categoría elegida por el usuario.",
	ticket_panel_no_question_to_delete: "No hay preguntas para eliminar.",
	ticket_panel_chose_a_question: "Elige una pregunta",
	ticket_panel_select_question_to_delete:
		"Selecciona una pregunta para eliminar.",
	ticket_panel_panel_15_label: "Configurar un embed por opción",
	ticket_panel_panel_16_label: "Configurar un formulario por opción",
	ticket_panel_panel_17_label:
		"Configura los roles que se mencionarán por cada opción",
	ticket_panel_mode: "⚙️ Modo",
	ticket_panel_mode_simple: "Simple",
	ticket_panel_mode_advanced: "Avanzado",
	ticket_panel_mode_simple_desc:
		"Un botón abre un ticket, sin opciones ni preguntas.",
	ticket_panel_mode_advanced_desc:
		"Un menú con opciones, ajustes por opción y formularios.",
	ticket_panel_panel_18_label: "Cambiar de modo (simple / avanzado)",
	ticket_panel_panel_19_label: "Tipo de ticket (canal / hilo)",
	ticket_panel_panel_20_label: "Canal de los hilos",
	ticket_panel_panel_21_label: "Canal de los hilos de una opción",
	ticket_panel_ticket_type: "🧵 Tipo de ticket:",
	ticket_panel_ticket_type_channel: "un canal por ticket",
	ticket_panel_ticket_type_thread: "un hilo privado por ticket",
	ticket_panel_thread_channel: "🧵 Canal de los hilos",
	ticket_panel_thread_channel_default: "El canal del panel",
	ticket_panel_thread_channel_placeholder:
		"Elige el canal donde se abren los hilos de los tickets",
	ticket_panel_section_where: "📍 Dónde se abren los tickets",
	ticket_panel_section_who: "👥 Quién ve cada ticket",
	ticket_panel_section_notify: "🔔 Al abrirse",
	ticket_panel_section_inside: "🧩 Dentro del ticket",
	ticket_panel_who_author: "El miembro que lo abre",
	ticket_panel_who_channel_category:
		"Quien ve la categoría ${category}: el ticket copia sus permisos",
	ticket_panel_who_channel_nocategory:
		"Solo los administradores: sin categoría, el ticket solo está abierto al miembro",
	ticket_panel_who_thread_added:
		"**Añadidos al hilo (staff):** ${roles} · ${count} miembros",
	ticket_panel_who_thread_added_later:
		"**Añadidos al hilo (staff):** ${roles}, y los roles que gestionan hilos en el canal del panel (se comprueba al enviarlo)",
	ticket_panel_who_thread_managers:
		"**También pueden abrirlo:** quienes tienen Gestionar hilos en ${channel}, administradores incluidos",
	ticket_panel_ping_note_thread:
		"Mencionados al abrirse, y añadidos al hilo.",
	ticket_panel_ping_note_channel:
		"Solo mencionados: ven el ticket si ven la categoría.",
	ticket_thread_hub_title: "🎫 Tickets",
	ticket_thread_hub_desc:
		"Los tickets de este canal son hilos privados: solo sus miembros y el staff los ven. Haz clic para ver los tuyos.",
	ticket_thread_hub_button: "Ver los tickets",
	ticket_thread_summary_title: "Tickets de ${channel} · ${count}",
	ticket_thread_summary_empty: "No hay ningún ticket que puedas ver aquí.",
	ticket_thread_summary_open: "🟢 abierto",
	ticket_thread_summary_closed: "🔒 cerrado",
	ticket_thread_summary_line:
		"-# de ${author} · 💬 ${messages} mensajes · último mensaje ${last}",
	ticket_thread_summary_more: "y ${count} más…",
	ticket_thread_summary_members: "👥 ${members}",
	ticket_panel_thread_no_staff:
		"⚠️ No se añadirá a nadie del staff a los hilos: da Gestionar hilos en ${channel} a un rol de staff o pon miembros en los roles a mencionar.",
	ticket_panel_thread_no_managers:
		"⚠️ Nadie puede gestionar hilos en ${channel} (ningún rol con Gestionar hilos ni administrador): solo el propietario del servidor verá todos los hilos de tickets.",
	ticket_panel_option_change_thread_channel:
		"Elige una opción para cambiar el canal de sus hilos",
	ticket_thread_parent_missing:
		"El canal de los hilos de tickets de este panel ya no existe o no es un canal de texto: pide a un administrador que lo cambie en `/ticket panel`.",
	ticket_thread_bot_missing_perms:
		"No puedo abrir hilos de tickets en ${channel}: me falta ${permissions} allí.",
	ticket_open_failed:
		"No se pudo abrir tu ticket. Inténtalo de nuevo en un momento o avisa al staff.",
	ticket_panel_simple_default_title: "Soporte",
	ticket_panel_simple_default_desc:
		"¿Necesitas ayuda? Haz clic en el botón de abajo para abrir un ticket.",
	ticket_panel_manage_form_title:
		"Gestionar el formulario para la opción: **${optionName}**",
	ticket_panel_change_embed_options:
		"Selecciona una opción para editar el ID de embed del panel del canal.",
	ticket_panel_change_embed_options_null:
		"No hay opciones para editar el ID de embed del panel del canal.",
	ticket_panel_change_embed_options_chose:
		"Elige la categoría para editar el ID del panel del canal.",
	ticket_panel_add_a_question: "Añadir una pregunta",
	ticket_panel_remove_a_question: "Eliminar una pregunta",
	ticket_panel_option_invalid: "❌ Opción inválida.",
	ticket_panel_chose_option_to_form:
		"Selecciona una opción para configurar su formulario.",
	var_chose_option: "Elige una opción",
	ticket_panel_saved_and_sended_panel:
		"El panel de tickets #${panelCode} se ha enviado correctamente en ${channel}. Guarda el código por si necesitas modificar el panel.",
	var_title: "Título",
	var_action: "Acción",

	// /ticket rename
	ticket_rename_ok: "¡El canal del ticket ha sido renombrado!",
	ticket_rename_error: "Error al renombrar el canal de texto.",

	// /ticket unlink
	ticket_unlink_command_ok:
		"${emoji_Yes} | **El canal ahora está desvinculado del módulo de tickets.**",
	ticket_unlink_panel_edited_content:
		"Este canal era un ticket antiguo. El usuario {user} ha desvinculado este canal.",

	// /ticket remind
	ticket_remind_embed_title: "¡Oh-oh! Recordatorio de ticket",
	ticket_remind_embed_desc:
		"No has estado muy activo, no pasa nada, ¡pero tu ticket sigue en proceso! ¡Ven y respóndelo!",
	ticket_remind_embed_fields_1_name: "Última respuesta",
	ticket_remind_command_ok:
		"He enviado un mensaje de recordatorio al usuario.",
	var_never: "Nunca",
	// /ticket remind, the member menu, panels
	ticket_remind_no_reply_yet: "Aún sin respuesta",
	ticket_select_user_not_author:
		"Solo el autor de este ticket puede elegir sus miembros con este menú. El staff puede usar `/ticket add-member` y `/ticket remove-member`.",
	ticket_panel_no_longer_exists:
		"Este panel de tickets ya no existe. Pide al staff del servidor que publique uno nuevo.",
	ticket_panel_limit_reached:
		"Este servidor ya tiene ${panelCount} paneles de tickets, el máximo. Elimina uno antes de crear uno nuevo.",

	// Ranks commands
	// /xp, /setxpchannels, /disablexp

	// /disablexp
	disablexp_not_admin:
		":x: | Debes ser administrador de este servidor para solicitar este comando.",
	disablexp_logs_embed_title_disable: "Registros de desactivación de XP",
	disablexp_logs_embed_description_disable:
		"<@${authorId}> ha desactivado la XP.",
	disablexp_command_work_disable:
		"Has desactivado correctamente el mensaje de nivelación (XP).",
	disablexp_logs_embed_title_enable: "Registros de activación de XP",
	disablexp_logs_embed_description_enable:
		"<@${authorId}> ha activado la XP.",
	disablexp_command_work_enable:
		"Has habilitado correctamente el mensaje de nivelación (XP).",
	disablexp_command_work_disable_entierly:
		"¡Has desactivado con éxito el módulo de rangos! (No más mensajes y los usuarios no ganan niveles)",

	// /setxpchannels
	setxpchannels_not_admin:
		":x: | ¡Debes ser administrador de este servidor para solicitar este comando!",
	setxpchannels_logs_embed_title_disable: "Registros de SetXpChannels",
	setxpchannels_logs_embed_description_disable:
		"<@${authorId}> ha desactivado los canales personalizados de XP. He vuelto a la configuración predeterminada...",
	setxpchannels_already_disabled_disable:
		"¡Los canales personalizados de XP ya están desactivados!",
	setxpchannels_command_work_disable:
		"¡Has desactivado con éxito los canales personalizados de XP!",
	setxpchannels_command_error_disable:
		"Error: permisos faltantes o canal no existe",
	setxpchannels_logs_embed_title_enable: "Registros de SetXpChannels",
	setxpchannels_logs_embed_description_enable:
		"<@${authorId}> ha establecido los canales personalizados de XP en: <#${argsid}>",
	setxpchannels_valid_channel_message:
		"Debes especificar un canal válido para tus configuraciones.",
	setxpchannels_already_with_this_config:
		"¡Los canales personalizados de XP ya están configurados con esta ID de canal!",
	setxpchannels_confirmation_message:
		"**¡Canal de XP personalizado configurado aquí!**",
	setxpchannels_command_work_enable:
		"¡Has establecido con éxito los canales personalizados de XP en <#${argsid}>!",
	setxpchannels_command_error_enable:
		"Error: permisos faltantes o canal no existe",

	// /level
	level_embed_title: "__**Nivel de XP**__: `${userUsername}`",
	level_embed_fields1_name: ":arrow_up:・__Niveles:__",
	level_embed_fields1_value: "`${currentxp}/${xpNeeded}`",
	level_embed_fields2_name: ":money_with_wings:・__Experiencia:__",
	level_embed_fields2_value: "`${level}`",
	level_embed_description:
		"`${expNeededForLevelUp}` **puntos de experiencia necesarios para el próximo nivel!**",
	level_xp_needed_for_new_level: "XP hasta el siguiente nivel:",
	level_xp_total: "XP total:",

	// /ranks leaderboard
	ranks_leaderboard_top_txt: "Top #${i}",
	ranks_leaderboard_top_txt_raw: "Top #${i} ${rawText}\n",
	ranks_leaderboard_txt_text:
		"👤 ${user} `(${userGlobalName})`\n⭐ ➥ **Nivel**: `${level}`\n🔱 ➥ **XP Total**: `${xpTotal}`",
	ranks_leaderboard_embed_title:
		"🏆 Tabla de Clasificación de Leyendas del Servidor",
	ranks_leaderboard_embed_footer:
		"Página ${cPage} de ${totalPages} • Clasificado por XP Total",

	// /ranks ignore-channels
	ranks_ignorechannels_embed_title: "Configuraciones del Módulo de Rangos",
	ranks_ignorechannels_embed_desc:
		"Cuando se envían nuevos mensajes en uno de estos canales, el Módulo de Rangos los ignora.",

	// /ranks set-message
	ranksSetMessage_not_admin:
		":x: | ¡Debes ser administrador de este servidor para solicitar este comando!",
	ranksSetMessage_help_embed_title: "/ranks set-message ¡Ayuda!",
	ranksSetMessage_help_embed_description: "/ranks set-message",
	ranksSetMessage_help_embed_fields_name: "¿Cómo usar?",
	ranksSetMessage_logs_embed_title_on_enable: "Registros de RanksSetMessage",
	ranksSetMessage_logs_embed_description_on_enable:
		"<@${authorId}> configuró el mensaje de rangos!",
	ranksSetMessage_command_work_on_enable:
		"${emoji_GreenTick} | Mensaje de rangos configurado con éxito.",
	ranksSetMessage_logs_embed_title_on_disable: "Registros de RanksSetMessage",
	ranksSetMessage_logs_embed_description_on_disable:
		"<@${authorId}> eliminó el mensaje de rangos!",
	ranksSetMessage_command_work_on_disable:
		"${emoji_Yes} | Mensaje de rangos personalizado eliminado con éxito.",
	ranksSetMessage_command_work_ls: "El mensaje de rangos es:",
	ranksSetMessage_help_embed_fields_custom_name: "Mensaje personalizado",
	ranksSetMessage_help_embed_fields_custom_name_empy: "¡No establecido!",
	ranksSetMessage_help_embed_fields_default_name_empy:
		"Mensaje predeterminado",
	ranksSetMessage_help_embed_desc:
		"{memberUsername} => El nombre de usuario del miembro\n{memberMention} => Mencionar al miembro\n{memberCount} => Número de miembros en la guild\n{guildName} => El nombre de la guild\n{createdAt} => Fecha de creación de la cuenta en dd/mm/aaaa\n{xpLevel} => El nivel de XP del usuario\n{accountCreationTimestamp} => Marca de tiempo de la creación de la cuenta",
	ranksSetMessage_button_set_name: "Establecer mensaje",
	ranksSetMessage_buttom_del_name: "Mensaje predeterminado",
	ranksSetMessage_awaiting_response:
		"Escriba el nuevo mensaje de rangos personalizado.",
	ranksSetMessage_embed_fields_xpmessage: "Mensaje de rangos",

	// /ranks ranks-ureset
	reset_uranks_are_you_sure:
		"**¿Estás realmente seguro de que deseas eliminar todos los datos de rango?\nEsta acción es permanente y no podrás deshacerla.**\n**¡Esta acción es destructiva!!**",
	reset_uranks_logs_embed_title:
		"Registros del Módulo de Rangos (ACCIÓN PELIGROSA)",
	reset_uranks_logs_embed_desc:
		"${author} ha eliminado todos los datos del módulo de rangos para ${user}!",

	// /ranks config
	ranks_config_embed_title: "🏆 Configuración de Roles por Rangos",
	ranks_config_embed_desc:
		"¡Personaliza las recompensas de roles basadas en XP de tu servidor!",
	ranks_config_autofields_name: "🌟 Nivel ${level}",
	ranks_config_autofields_value:
		"Rol: <@&${roleId}>\n🔓 Desbloqueado al nivel ${level}",
	ranks_config_nofields_name: "🚫 No hay roles configurados",
	ranks_config_nofields_value:
		"¡Configura roles de rango para recompensar a los miembros activos!",
	ranks_config_help_footer:
		"Página ${currentPage} de ${totalPage} • Total de rangos: ${totalRanks}",
	ranks_config_btn_add_name: "Agregar Rol",
	ranks_config_btn_remove_name: "Eliminar Rol",
	ranks_config_add_max_roles:
		"Has alcanzado el número máximo de roles por rango (25).",
	ranks_config_add_role_menu_placeholder: "Seleccionar un rol",
	ranks_config_awaiting1_response:
		"Selecciona el rol que quieres asignar a un nivel específico.",
	ranks_config_add_modal_title: "Asignar Nivel al Rol",
	ranks_config_add_modal_fields1_placeholder: "Requisito de nivel",
	ranks_config_add_invalid_level:
		"¡Nivel no válido! Por favor, ingresa un número positivo.",
	ranks_config_add_invalid_role:
		"El rol {role} ya existe. Un rol solo puede asignarse a un nivel.",
	ranks_config_add_command_work:
		"¡Rol ${selectedRole} añadido para el nivel ${level}!",
	ranks_config_add_command_warn:
		"# ADVERTENCIA ⚠️ El rol ${selectedRole} tiene los siguientes permisos sensibles:\n\n${_}",
	ranks_config_remove_no_rank: "No hay roles configurados para eliminar.",
	ranks_config_var_level: "Nivel {level}",
	ranks_config_remove_string_menu_desc: "Eliminar rol en nivel ${level}",
	ranks_config_remove_string_menu1_placeholder:
		"Seleccionar un rol para eliminar",
	ranks_config_remove_awaiting_response:
		"Selecciona el rol que quieres eliminar.",
	ranks_config_remove_command_work:
		"¡Rol para el nivel ${levelToRemove} eliminado!",

	// Owner commands
	// /owner, /unowner, /blacklist, /unblacklist

	// /owner
	owner_not_owner:
		"No eres el propietario de iHorizon Projects. No puedes usar este comando.",
	owner_already_owner: "¡Este usuario ya es el propietario!",
	owner_is_now_owner:
		"¡${memberUsername} es ahora el propietario de iHorizon Projects!",

	// /unowner
	unowner_not_owner:
		"No eres el dueño de iHorizon Projects. No puedes utilizar este comando.",
	unowner_cant_unowner_creator:
		"No es posible quitarlo, él es el creador de iHorizon Projects.",
	unowner_command_work: "${memberUsername} ya no es dueño",

	// /blacklist
	blacklist_not_owner:
		"No eres el dueño de iHorizon Projects. No puedes utilizar este comando.",
	blacklist_bot_lol: "No puedo ponerme en la lista negra a mí mismo x)",
	blacklist_cant_blacklist_owner:
		"Solo los desarrolladores de iHorizon pueden añadir a un propietario del bot a la lista negra.",
	blacklist_command_work: "${memberUsername} ahora está en la lista negra",
	blacklist_blacklisted_but_can_ban_him:
		"${emoji_No} Ahora está en la lista negra, no se puede expulsar a este miembro aquí, ¿faltan permisos?",
	blacklist_already_blacklisted:
		"${memberUsername} ya está en la lista negra!",
	blacklist_no_one_blacklist:
		"${emoji_No} ¡No se ha encontrado a nadie en la lista negra!",
	blacklist_var_no_reason: "No se ha encontrado ninguna razón",
	blacklist_embed_title: "Lista Negra - Página ${page}",
	blacklist_command_work_shard:
		"✅ ${username} fue baneado en **${totalSuccess}** servidor(es) en todos los shards (`{score}`)",

	// /unblacklist
	unblacklist_not_owner:
		"No eres el dueño de iHorizon Projects. No puedes utilizar este comando.",
	unblacklist_command_work: "<@${memberId}> ya no está en la lista negra",
	unblacklist_not_blacklisted: "<@${memberId}> no estaba en la lista negra",
	unblacklist_unblacklisted_but_can_unban_him:
		"${emoji_No} Ahora no está en la lista negra, no se puede desbanear a este miembro aquí, ¿faltan permisos o ya está desbaned?",
	unblacklist_user_is_not_exist: "No pude encontrar al usuario",
	unblacklist_command_work_across_all_shard:
		"✅ ${bannedMemberUsername} fue desbaneado en **${totalSuccess}** servidor(es) en todos los shards (`${score}`)",

	// Invite Manager commands
	// /addinvites, /invites, /leaderboard, /removeinvites

	// /addinvites
	addinvites_confirmation_embed_description:
		"Se han agregado ${amount} invitaciones a ${user}",
	addinvites_logs_embed_title: "Registro del administrador de Invitaciones",
	addinvites_logs_embed_description:
		"<@${authorId}> ha agregado ${amount} invitaciones a <@${userId}> !",

	// /invites

	// /leaderboard

	// /removeinvites
	removeinvites_not_admin_embed_description:
		"¡Necesitas ser administrador para usar este comando!",
	removeinvites_confirmation_embed_description:
		"Se han eliminado ${amount} invitaciones a ${user}",
	removeinvites_logs_embed_title:
		"Registro del administrador de Invitaciones",
	removeinvites_logs_embed_description:
		"<@${authorId}> ha eliminado ${amount} invitaciones a <@${userId}> !",

	// /invites reset-all
	resetallinvites_warning_msg:
		"**¿Estás realmente seguro de eliminar todos los datos del InviteManager?\nEsta acción es permanente y no se puede deshacer.**\n**¡Esta acción es destructiva!!**",
	resetallinvites_yes_button: "Eliminar todo",
	resetallinvites_no_button: "Deshacer acción",
	resetallinvites_succes_on_delete: "¡Eliminado con éxito!",
	resetallinvites_logs_embed_title:
		"Registros del Invite Manager (ACCIÓN PELIGROSA)",
	resetallinvites_logs_embed_desc:
		"¡${author} ha eliminado todos los datos del Invite Manager!",

	// Bot commands
	// /about, /help, /kisakay, /links, /say, /shards

	// /links
	links_message: "Haga clic en los enlaces a continuación sobre mí!",
	links_website: "Mi sitio web",
	links_gitlab: "Mi GitLab",

	// /about
	about_tagline:
		"Moderación, protección, música, tickets y mucho más: ${botName} cuida servidores de Discord desde 2020.",
	about_tab_overview: "Resumen",
	about_tab_system: "Sistema",
	about_tab_latency: "Latencia",
	about_tab_updates: "Novedades",
	about_servers: "Servidores",
	about_members: "Miembros",
	about_channels: "Canales",
	about_shards: "Shards",
	about_shards_value:
		"${shardCount} (este servidor está en el shard ${shardId})",
	about_created: "Creado",
	about_creator: "Creado por",
	about_library: "Hecho con",
	about_invite_text:
		"¿Te gusta ${botName}? Añádelo a tu servidor, es gratis.",
	about_btn_invite: "Añadir a un servidor",
	about_hoster: "Alojado por",
	about_cpu: "CPU",
	about_memory: "Memoria",
	about_os: "SO",
	about_machine_started: "Máquina iniciada",
	about_bot_started: "Bot iniciado",
	about_version: "Versión del bot",
	about_bun: "Versión de Bun",
	about_latency_text:
		"Lo rápido que ${botName} llega a Discord y a la web, medido ahora mismo.",
	about_latency_measuring: "Midiendo…",
	about_latency_gateway: "Gateway de Discord",
	about_latency_website: "Web de iHorizon",
	about_latency_average: "Media",
	about_latency_down: "inaccesible",
	about_latency_again: "Medir de nuevo",
	about_updates_text:
		"Aquí están los últimos cambios y actualizaciones de iHorizon.",
	about_release: "Versión",
	about_commit: "Último commit",
	about_branch: "Rama",
	about_btn_releases: "Versiones",
	about_btn_commit: "Commit",
	about_btn_changelog: "Changelog (PDF)",
	about_changelog_missing:
		"Todavía no hay archivo de changelog para esta versión.",

	// /kisakay
	kisakay_message:
		"${emoji_Sparkles} Kisakay es tanto mi creadora como mi desarrolladora. Es gracias a ella y a su teclado que vine al mundo. ¡Le estoy profundamente agradecida!✨ ❤️❤️",

	// /andru
	andru_message:
		'Andru es un colaborador y desarrollador. "El todoterreno", gestiona el marketing, la comunidad...',

	// /Irisweb
	irisweb_message:
		"😼IrisWeb es mi segundo desarrollador/contribuyente , IrisWeb x Kisakay ❤️",

	// /help
	help_mod_fields: "Moderación",
	help_ranks_fields: "Rangos",
	help_fun_fields: "Diversión",
	help_utils_fields: "Utilidades",
	help_giveaway_fields: "Sorteo",
	help_bot_fields: "Bot",
	help_music_fields: "Música",
	help_backup_fields: "Copia de seguridad",
	help_guildconf_fields: "Configuración de servidor",
	help_prof_fields: "Personalización de perfil",
	help_economy_fields: "Economía",
	help_owner_fields: "Propietario",
	help_roler_fields: "Reacción de roles",
	help_invitem_fields: "Gestor de invitaciones",
	help_ticket_fields: "Tickets",
	help_memberc_fields: "Contador de miembros",
	help_newftrs_fields: "Nuevas funciones",
	help_mod_dsc:
		"> *Modera tu servidor de Discord sin estrés con los comandos de iHorizon.*",
	help_ranks_dsc:
		"> *Diviértete observando tu nivel de experiencia para ver quién es el más activo en el servidor.*",
	help_fun_dsc:
		"> *¿Encuentras Discord aburrido? ¡Muy bien, esta categoría es para ti! iHorizon te hará sonreír de nuevo.*",
	help_utils_dsc:
		"> *¿Necesitas comandos específicos útiles en ciertos casos? ¡Muy bien, aquí los tienes!*",
	help_giveaway_dsc:
		"> *¿Te sientes generoso? ¿Quieres ofrecer algo a tu comunidad? ¡Aquí están mis comandos para ayudarte!*",
	help_bot_dsc:
		"> *¿Eres curioso y quieres saber más sobre mí? ¡Estos comandos están aquí para eso!*",
	help_music_dsc: "> *¿Te gusta la música? ¡Aquí tienes un regalo :)*",
	help_backup_dsc:
		"> *¿Quieres una copia de seguridad rápida de tu servidor? ¡Aquí estoy!*",
	help_guildconf_dsc:
		"> *¿Quieres una configuración avanzada y fácil de implementar? ¡Aquí estoy :)*",
	help_prof_dsc:
		"> *¿Te gusta cuidar tu apariencia? ¡Aquí tienes comandos para asegurar un perfil magnífico entre los usuarios :)*",
	help_economy_dsc:
		"> *¿Eres consciente de tu bolsillo? ¿O simplemente quieres hacer compras? ¡Estoy aquí!*",
	help_owner_dsc:
		"> *¡Esta categoría está reservada para los propietarios y administradores del proyecto de iHorizon!*",
	help_roler_dsc:
		"> *¿Quieres configurar un rol de reacción para tu servidor? ¡Aquí estoy!*",
	help_invitem_dsc:
		"> *¿Quieres consultar las invitaciones de un miembro? ¡Está aquí!*",
	help_ticket_dsc:
		"> *¿Deseas crear un ticket o utilizar una de mis funciones dentro de él? ¡Por supuesto!*",
	help_memberc_dsc:
		"> *¿Quieres configurar salas de voz para contar los miembros? ¡Por supuesto :smile:*",
	help_newftrs_dsc:
		"> *¡Aquí tienes nuevas características muy interesantes!*",
	help_not_for_you: "Esta interacción no es para ti",
	help_root_tip:
		"Detalles de un subcomando (cómo usarlo, quién puede): ${command}",
	help_home_title: "${botName} · Ayuda",
	help_home_intro:
		"Todos los comandos, ordenados por categoría. Elige una categoría en el menú de abajo.",
	help_home_stats:
		"${emoji_Pin} ・ **${categoryCount}** categorías de comandos disponibles\n${emoji_Slash_Bot_Badge} ・ **${commandCount}** comandos Slash disponibles",
	help_home_creators: "${emoji_Crown} ・ **Creado por** ${owners}",
	help_home_tip:
		"${emoji_VC_Region} ・ ${botName} es **100% multilingüe** ・ ${command}",
	help_search_button: "Buscar un comando",
	help_details_button: "Detalles",
	help_usage_legend:
		"Las opciones dentro de [...] son obligatorias, mientras que las dentro de <...> son opcionales.",
	help_protection_fields: "Protección",
	help_protection_dsc:
		"> *Evite que los usuarios no autorizados realicen ciertas acciones para proteger el servidor.*",
	help_suggestion_fields: "Sugerencia",
	help_suggestion_dsc:
		"> *Concede a tus usuarios la capacidad de expresarse, permíteles enviar sugerencias en un canal dedicado.*",
	help_security_fields: "Seguridad",
	help_security_dsc:
		"> *Administre pruebas de captcha a sus nuevos miembros para asegurar el acceso a su servidor.*",
	help_schedule_fields: "Programación",
	help_schedule_dsc:
		"> *Crea recordatorios con mensajes preprogramados que el bot te enviará en un mensaje privado*",
	help_pfps_fields: "PFPS",
	help_pfps_dsc: "> *¡Envía un avatar de usuario al azar en el canal!*",
	help_voicedashboard_fields: "VoiceDashboard",
	help_voicedashboard_dsc:
		"> *¡Cree un canal de voz temporal personalizado con interfaz!*",
	help_select_menu: "¡Haz una selección!",
	help_select_menu_fields_desc: "${commandCount} Comandos",
	help_back_to_menu: "Menú principal",
	help_back_to_menu_desc: "Volver al menú principal",
	help_confession_dsc:
		"> *Deja que tus miembros compartan confesiones anónimas, con herramientas de moderación para que todo siga siendo respetuoso.*",
	help_confession_fields: "Confesión",
	help_antispam_dsc:
		"> *¿Aburrido del spam? ¡Genial! iHorizon está aquí para moderar el spam.*",
	help_antispam_fields: "AntiSpam",
	help_stats_fields: "Estadísticas del usuario",
	help_stats_dsc:
		"> *Mira la cantidad de mensajes y la actividad de voz de un usuario en un servidor*",
	help_notifier_dsc:
		"> *¡Recibe una notificación cuando un Youtuber o Streamer publique un video!*",
	help_notifier_fields: "Notificador",
	help_authrestore_fields: "AuthRestore",
	help_authrestore_dsc:
		"> *Verificación del servidor con OAuth2. Si tu servidor ha sido atacado o eliminado, ¡puedes recuperar a tus antiguos miembros con OAuth2!*",
	help_tags_fields: "Etiquetas personalizadas",
	help_tags_dsc:
		"> *Crea mensajes de etiquetas para tu servidor y úsalos en tu servidor.*",
	help_starboard_dsc:
		"> *Mira los mensajes más destacados de un servidor de Discord.*",
	help_starboard_fields: "StarBoard",
	help_blogger_dsc:
		"Sigue tus fuentes RSS favoritas y recibe notificaciones cuando se publique un nuevo artículo a través de iHorizon",
	help_blogger_fields: "Blogger",
	help_lastfm_dsc:
		"> *Conecta tu cuenta de Last.fm y haz scrobble automático de las canciones reproducidas por iHorizon mientras permanezcas en el canal de voz.*",
	help_lastfm_fields: "Scrobbler LastFM",
	help_honeypot_fields: "Honeypot",
	help_honeypot_dsc:
		"> *Configura un canal trampa para detectar cuentas comprometidas y limpiar automáticamente el spam reciente en tu servidor.*",

	// /h
	h_suite: "(Continuación)",
	h_suite_desc: "*Comandos continuados de la categoría*",
	helpall_no_perms_defined:
		"No hay permisos personalizados definidos en este servidor, por lo que `helpall` no sirve aquí — usa `${botPrefix}h` en su lugar.",
	helpall_no_access:
		"No tienes acceso a ningún comando con permisos en este servidor.",

	// /say
	say_footer_msg: "\n\nEnviado desde `/say` por ${author}",

	// /custom
	custom_avatar_reset:
		"Has decidido restablecer la foto de perfil del bot en el servidor. Los pies de página de los embeds volverán a su estado predeterminado, así como la foto de perfil del bot en el servidor.",
	custom_avatar_set:
		"${emoji_Yes} **Has decidido cambiar la foto de perfil del bot en el servidor. Los pies de página de los embeds ahora están modificados, así como la foto de perfil del bot en el servidor.**\n${emoji_Crown} Nuevo valor: `${x}`",
	custom_name_reset:
		"Has decidido restablecer el nombre del bot en el servidor. Los pies de página de los embeds volverán a su estado predeterminado, así como el nombre del bot en el servidor.",
	custom_name_set:
		"${emoji_Yes} **Has decidido cambiar el nombre del bot en el servidor. Los pies de página de los embeds ahora están modificados, así como el nombre del bot en el servidor.**\n${emoji_Crown} Nuevo valor: `${name}`",
	custom_desc_reset:
		"Has decidido restablecer la descripción del bot en el servidor. Los pies de página de los embeds volverán a su estado predeterminado, así como la descripción del bot en el servidor.",
	custom_desc_set:
		"${emoji_Yes} **Has decidido cambiar la descripción del bot en el servidor. Los pies de página de los embeds ahora están modificados, así como la descripción del bot en el servidor.**\n${emoji_Crown} Nuevo valor: `${desc}`",
	custom_banner_reset:
		"Has decidido restablecer el banner del bot en el servidor.",
	custom_banner_set:
		"${emoji_Yes} **Has decidido cambiar el banner del bot en el servidor.**\n${emoji_Crown} Nuevo valor: `${x}`",
	custom_sdk_only:
		"Este comando solo está disponible en producción para los servidores con la suscripción `Custom iHorizon Profile`.",
	custom_sdk_only_title: "Apoya a iHorizon con Custom iHorizon Profile",
	custom_sdk_only_description:
		"Nuestro bot es gratuito y de código abierto desde 2022. Necesitamos ingresos para seguir operando, desarrollando y alojando el bot. Nuestros costes de funcionamiento rondan los 500 EUR al año entre servidores, boosts, dominios y licencias.\n\nEl comando `/custom` te permite cambiar la identidad de iHorizon en tu servidor modificando el avatar, el nombre, el banner y la biografía. Al usarlo, la identidad visual de iHorizon desaparece de tu servidor.\n\nPor eso hemos añadido una suscripción integrada en Discord con un precio de 2.99 USD al mes.\n\nAl contratar esta suscripción, podrás usar este comando. Puedes verlo como un bot custom, un estilo OWN-IHRZ, pero estable, limpio y totalmente funcional.",

	// Fun commands
	// /caracteres, /cats, /hack, /hug, /kiss, /morse, /poll, /question, /slap

	// Fun Var
	fun_var_down_api: "Error: ¡La API está caída!",
	fun_var_good_sentence: "¡Por favor, envía una buena frase!",

	// /cats

	// /duck

	// /panda

	// /fox

	// /dolphin

	// /frog

	// /squirrel

	// /hack
	hack_embed_description: "¡<@${victimId}> hackeado por <@${authorId}>!",

	// /hug

	// /kiss

	// /poll
	poll_not_admin: "¡No tienes los permisos para hacer esto!",

	// /question
	question_not_full: "¡Ingresa una pregunta completa con 3 o más palabras!",
	question_s: [
		"Sí.",
		"No.",
		"No lo sé.",
		"¡No estoy seguro!",
		"¡Estás loco!",
		"No, gracias.",
		"No.",
		"Sí."
	],
	question_fields_input_embed: ":question: **Pregunta**",
	question_fields_output_embed: ":grey_exclamation: **Respuesta**:",
	question_embed_title: "__**Pregunta**__: ${authorUsername}",

	// /slap

	// /dogs
	dogs_embed_command_error: "Error al obtener la imagen de perro.",

	// /love
	love_embed_description:
		"**${user1Username}** + **${user2Username}** = __${randomNumber}%__ de amor 💗",
	love_command_error: "Se produjo un error al intentar crear la imagen",

	// /fun disable
	fun_disable_command_msg:
		"${author}, has ${action_type} la categoría de diversión!",
	fun_category_disable:
		"No puedes usar este comando, la categoría de comandos de diversión está deshabilitada.",

	// /fun gay

	// /fun stench

	// /fun rate

	// /fun caracteres
	fun_caracteres_command_ok:
		"¡Por favor, proporciona un texto para transformar!",
	fun_caracteres_embed_desc:
		"Texto original: **${inputText}**\n\nElige un estilo en el menú desplegable de abajo para transformar tu texto.",
	fun_caracteres_select_menu_placeholder: "Elige un estilo de fuente...",

	// /fun random dice

	// /fun random heads-tails
	fun_coinflip_result_heads: "Cara",
	fun_coinflip_result_tails: "Cruz",

	// /fun random number

	// +transgender

	// Economy commands
	// /addmoney, /balance, /daily, /monthly, /pay, /removemoney, /rob, /weekly, /work

	economy_cooldown_error:
		"¡Espera **${time}** antes de poder ejecutar este comando nuevamente!",

	// /addmoney
	addmoney_not_admin:
		"No puedes ejecutar este comando porque no tienes los permisos necesarios `ADMINISTRATOR`",
	addmoney_logs_embed_title: "Registros de economía",
	addmoney_logs_embed_description:
		"<@${authorId}> ¡Añadió ${amountValue} monedas a <@${userId}> !",
	addmoney_command_work:
		"Se agregaron con éxito `${amountValue}`$ a <@${userId}>",

	// /balance
	balance_dont_have_wallet: "👛 No tienes una billetera... !",
	balance_he_dont_have_wallet:
		"${emoji_Wallet} ${user} no tiene una billetera... !",
	balance_have_wallet: "👛 Tienes ${bal} moneda(s) !",
	balance_he_have_wallet: "${emoji_Wallet} ${user} tiene ${bal} moneda(s) !",
	balance_embed_fields1_name: "Banco",
	balance_embed_fields2_name: "En Saldo",

	// /daily
	daily_cooldown_error:
		"Lo siento, debes esperar **${time}** antes de ejecutar este comando nuevamente.",
	daily_embed_title: "Diario",
	daily_embed_description: "**Recompensa diaria**",
	daily_embed_fields: "Recogido",

	// /monthly
	monthly_cooldown_error:
		"Lo siento, debes esperar **${time}** antes de ejecutar este comando nuevamente.",
	monthly_embed_title: "Mensual",
	monthly_embed_description: "**Recompensa mensual**",
	monthly_embed_fields: "Recogido",

	// /pay
	pay_negative_number_error:
		"No se puede pagar con una cantidad negativa de dinero.",
	pay_dont_have_enought_to_give:
		"Eso es más dinero del que tienes en tu balance. Inténtalo de nuevo.",
	pay_command_work:
		"${authorUsername}, Has pagado correctamente a ${userUsername} `${amount}`$.",

	// /removemoney
	removemoney_not_admin:
		"No puedes ejecutar este comando porque no tienes los permisos necesarios `ADMINISTRADOR`",
	removemoney_embed_title: "¡Se ha eliminado dinero!",
	removemoney_embed_fields: "Cantidad",
	removemoney_embed_second_fields: "Saldo actualizado",
	removemoney_logs_embed_description:
		"<@${authorId}> ha eliminado ${amount} moneda(s) de <@${userId}> !",
	removemoney_logs_embed_title: "Registros de economía",

	// /rob
	rob_cooldown_error:
		"**¡Espera 50 minutos antes de volver a robar a alguien!**",
	rob_dont_enought_error: ":x: Necesitas al menos 250$ para robar a alguien.",
	rob_him_dont_enought_error:
		":x: ${userUsername} no tiene suficiente para robar.",
	rob_embed_description:
		"<@${authorId}> has robado a <@${userId}> ¡y te has escapado con ${random}!",

	// /weekly
	weekly_cooldown_error:
		"¡Lo siento, debes esperar **${time}** antes de volver a ejecutar este comando!",
	weekly_embed_title: "Diario",
	weekly_embed_description: "Recompensa semanal",
	weekly_embed_fields: "Recogido",

	// /work
	work_cooldown_error:
		"<@${authorId}>, **¡Espere ${time} minutos antes de robar a otro usuario nuevamente!**",
	work_embed_author: "${authorUsername}, ¡ha valido la pena!",
	work_embed_description:
		"${authorUsername}, has trabajado y ganado ${amount}$ !",

	// /withdraw
	withdraw_cannot_abuse:
		"${emoji_No} | ¡No puedes retirar una cantidad mayor de monedas de las que tienes en tu banco!",
	withdraw_embed_title: "Retiro de tu banco",
	withdraw_embed_desc:
		"${author}, has retirado ${toWithdraw}${emoji_Coin} de tu `banco`",
	withdraw_embed_fields1_name: "Banco",

	// /deposit
	deposit_cannot_abuse:
		"${emoji_No} | ¡No puedes depositar una cantidad mayor de monedas de las que tienes en tu billetera!",
	deposit_embed_title: "Depósito en tu banco",
	deposit_embed_desc:
		"${author}, has depositado ${toDeposit}${emoji_Coin} en tu `banco`",
	deposit_embed_fields1_name: "Banco",

	// /leaderboard
	economy_leaderboard_embed_title:
		"Clasificación económica de `${guildName}`",
	economy_leaderboard_embed_fields_value:
		"<@${userId}> - Banco: `${bank}`${emoji_Coin} | Saldo: `${money}`${emoji_Coin}",

	// /economy (money and cooldown commands)
	economy_action_in_progress:
		"${emoji_No} | Tu comando de economía anterior todavía se está ejecutando, inténtalo de nuevo en un momento.",

	// /economy disable
	economy_disable_not_admin:
		":x: | Debes ser un administrador de este servidor para ejecutar este comando.",
	economy_disable_already_disable:
		"<@${authorId}>, el Módulo de Economía ya está **desactivado**.",
	economy_disable_already_enable:
		"<@${authorId}>, el Módulo de Economía ya está **activado**.",
	economy_disable_set_enable:
		"<@${authorId}>, has activado exitosamente el Módulo de Economía.",
	economy_disable_set_disable:
		"<@${authorId}>, has desactivado exitosamente el Módulo de Economía.",
	economy_disable_logs_embed_desc:
		"<@${authorId}> ha cambiado el estado de activación a `${state}` del Módulo de Economía.",
	economy_disable_logs_embed_title: "Registros de Economía",

	// /economy boost-set
	economy_boost_role_not_found:
		"Rol no encontrada. Debes establecer un precio para el rol.",
	economy_boost_embed_title: "Sistema de Economía - Roles Comprables",
	economy_boost_embed_desc:
		"Todos los roles comprables están listados a continuación.",

	// /economy role add
	economy_role_add_no_role: "No hay roles comprables para eliminar.",
	economy_role_add_max_20_roles:
		"Solo puedes tener hasta 20 roles comprables.",
	economy_role_add_canceled: "El rol no se agregó a los roles comprables.",
	economy_role_add_prompt_dangerous:
		"¿Estás seguro de que quieres agregar este rol a los roles comprables?\n**Advertencia:** Este rol tiene permisos peligrosos.\nPermisos: ${stringDangerousPermissions}",

	// /economy shop
	economy_shop_embed_title: "🛍️ Tienda de `${guildName}`",
	economy_shop_embed_desc:
		"La tienda te permite comprar artículos/roles usando tu dinero. Puedes ver los roles disponibles para comprar a continuación.",
	economy_shop_not_available:
		"El rol seleccionado no está disponible para la compra.",
	economy_shop_already_own_role: "Ya tienes este rol.",
	economy_shop_not_enough_money:
		"No tienes suficiente dinero para comprar este rol.",
	economy_shop_role_add_failed:
		"No he podido darte este rol, así que no se te ha cobrado. Pide a un administrador que compruebe que aún existe y que está por debajo de mi rol más alto.",
	economy_shop_role_purchased:
		"Has comprado con éxito el rol **{roleName}** por **${rolePrice}** 💰.",
	economy_shop_unknown_role: "Rol desconocido",
	economy_shop_not_set:
		"No hay roles disponibles para comprar en este servidor. Por favor, contacta al administrador del servidor para más información.",
	economy_shop_already_owned: "Ya poseído",
	economy_shop_menu_placeholder: "Selecciona un rol para comprar",

	// /economy manage-rewards set-cooldown
	economy_manage_rewards_cooldown_invalid_time:
		"Formato de tiempo inválido. Usa un formato de tiempo válido.",
	economy_manage_rewards_cooldown_command_ok:
		"Se ha establecido correctamente el tiempo de reutilización de ${type} a ${stime}.",

	// /economy mange-rewards set-money
	economy_manage_rewards_set_money:
		"Se ha establecido correctamente el dinero de ${type} a ${money}.",

	// /economy role list
	economy_role_list_no_buyable_roles: "No hay roles comprables para mostrar.",
	economy_role_list_embed_title: "Sistema de Economía - Roles Comprables",
	economy_role_list_embed_desc: "Todos los roles comprables se listan abajo.",

	// /economy economy-ureset
	reset_ueconomy_are_you_sure:
		"**¿Estás realmente seguro de que quieres eliminar todos los datos de economía?\nEsta acción es permanente y no se puede deshacer.**\n**¡Esta acción es destructiva!**",
	reset_ueconomy_logs_embed_title:
		"Registros del módulo de economía (ACCIÓN PELIGROSA)",
	reset_ueconomy_logs_embed_desc:
		"${author} ha eliminado todos los datos del módulo de economía para ${user}!",

	// /economy economy-greset
	reset_geconomy_are_you_sure:
		"**¿Estás realmente seguro de que quieres eliminar todos los datos de economía de TODOS LOS MIEMBROS DEL SERVIDOR?\nEsta acción es permanente y no se puede deshacer.**\n**¡Esta acción es destructiva!**",
	reset_geconomy_logs_embed_title:
		"Registros del módulo de economía (ACCIÓN MUY PELIGROSA)",
	reset_geconomy_logs_embed_desc:
		"${author} ha eliminado todos los datos del módulo de economía para **TODOS**!",

	// Profil Customisation commands
	// /setprofilage, /setprofildescriptions, /profil

	// /setprofilage
	setprofilage_command_work:
		"**Tu edad de perfil se ha actualizado correctamente.**",

	// /setprofildescriptions
	setprofildescriptions_command_work:
		"**Tu descripción se ha actualizado correctamente.**",

	// /profil
	profil_not_description_set: "¡No se ha establecido una descripción!",
	profil_unknown: "Desconocido",
	profil_embed_title: "${emoji_Pin} **Perfil de ${memberTag}**",
	profil_embed_fields_nickname: "📝 ・ **Apodo**",
	profil_embed_fields_money: "🪙 ・ **Dinero**",
	profil_embed_fields_money_value: " monedas",
	profil_embed_fields_xplevels: "💳 ・ **Niveles de XP**",
	profil_embed_fields_xplevels_value: " Niveles de XP",
	profil_embed_fields_age: "🎂 ・ **Edad**",
	profil_embed_fields_age_value: " años",
	profil_embed_fields_gender: "👤 ・ __Género__",
	profil_embed_fields_pronouns: "📌 ・ __Pronombre__",
	profil_embed_fields_birthdate: "🎂 ・ __Fecha de cumpleaños__",
	profil_public_card_title: "${emoji_Sparkles} Tu tarjeta de perfil pública",
	profil_public_card_description:
		"Convierte tu perfil en una tarjeta para compartir en **discord.wf/@${username}** — tu biografía, tus enlaces y tus estadísticas de iHorizon, todo en una página.\n\n**[Consigue la tuya en el panel →](https://dash.ihorizon.org/settings/profile)**",

	// /perfil establecer-cumpleaños
	profil_birthday_month_button_label: "Establecer mes",
	profil_birthday_day_button_label: "Establecer día",
	profil_birthday_year_button_label: "Establecer año",
	profil_birthday_embed_title: "🎂 ・ ¡Establece tu cumpleaños!",
	profil_birthday_embed_introduction:
		"${emoji_Sparkles} **¡Como todo ser humano, tienes un cumpleaños!**${emoji_Sparkles}\n\n${emoji_Crown} ・ Hola, ${author}\n:tada: ・ ¡Para celebrarlo, es hora de establecerlo!\n",
	profil_birthday_embed_current_birthday:
		"${emoji_Pin} ・ **Cumpleaños actual**: `${birthdayMonth}/${birthdayDay}/${birthdayYear}` (en formato MM/DD/AAAA)",
	profil_birthday_modal1_title: "Ingresa tu año de nacimiento",
	profil_birthday_modal1_fields1_label: "Año",
	profil_birthday_invalid_year:
		"¡Año inválido! Por favor ingresa un año válido.",
	profil_birthday_year_already_set: "Tu año ya está establecido.",
	profil_birthday_year_set: "¡Tu año ha sido establecido!",
	profil_birthday_modal2_title: "Ingresa tu mes de nacimiento",
	profil_birthday_modal2_fields1_label: "Mes",
	profil_birthday_invalid_month:
		"¡Mes inválido! Por favor ingresa un mes válido.",
	profil_birthday_month_already_set: "Tu mes ya está establecido.",
	profil_birthday_month_set: "¡Tu mes ha sido establecido!",
	profil_birthday_modal3_title: "Ingresa tu día de nacimiento",
	profil_birthday_modal3_fields1_label: "Día",
	profil_birthday_invalid_day:
		"¡Día inválido! Por favor ingresa un día válido.",
	profil_birthday_day_already_set: "Tu día ya está establecido.",
	profil_birthday_day_set: "¡Tu día ha sido establecido!",

	// Utils commands
	// /serverinfo, /snipe, /userinfo, /renew

	// /serverinfo

	// /setrankroles
	setrankroles_not_admin:
		"${emoji_No} No eres un administrador de este servidor. ¡No puedes ejecutar este comando!",
	setrankroles_already_this_in_db:
		"${emoji_No} Los roles de clasificación ya están en la base de datos para este servidor.",
	setrankroles_not_roles_typed:
		"${emoji_No} No has incluido ningún rol en tu comando.",
	setrankroles_logs_embed_description_enable:
		"<@${authorId}> ha establecido el rol de clasificación en <@&${argsid}>",
	setrankroles_logs_embed_title_enable: "Establecer Rol de Clasificación",
	setrankroles_logs_embed_description_disable:
		"<@${authorId}> ha eliminado el rol de clasificación.",
	setrankroles_logs_embed_title_disable: "Establecer Rol de Clasificación",
	setrankroles_command_work_disable:
		"<@${authorId}>, has eliminado el rol de clasificación.",
	setrankroles_command_error:
		"${emoji_No} ¡La comando ha encontrado un error! Por favor, inténtalo de nuevo más tarde.",

	// /snipe
	snipe_no_previous_message_deleted:
		"¡No se ha eliminado ningún mensaje en este canal!",

	// /userinfo
	userinfo_wait_please: "${emoji_Timer} ¡Espera por favor...",
	userinfo_var_notfound: "`No encontrado`",
	userinfo_button_label: "Perfil de usuario",

	// /renew
	renew_channel_send_success: "¡${author} canal recreado!",
	renew_dont_have_permission: ":x: No se puede `¡No tienes permiso!`",
	renew_not_administrator:
		":x: **¡No eres un administrador para usar este comando!**",

	// /renewvc
	renewvc_not_in_voice:
		"${emoji_No} ¡Debes estar conectado a un canal de voz para usar este comando!",
	renewvc_region_success:
		"${emoji_Yes} ¡La región de voz de ${targetVc} se ha establecido en automático!",
	renewvc_dont_have_permission: ":x: No se puede `¡No tienes permiso!`",

	// /prevnames
	prevnames_undetected: "¡No se encontraron datos!",
	prevnames_not_admin:
		"¡No tienes el permiso `ADMINISTRATOR` para ejecutar este comando!",
	prevnames_data_erased:
		"Tus nombres de usuario anteriores se han eliminado por completo a pedido tuyo.",
	prevnames_embed_footer_text: "iHorizon | Página ${page}/${pageCount}",

	// /blockbot
	blockbot_not_owner: ":x: **Non sei il proprietario del server!**",
	blockbot_logs_enable_title: "Registro BlockBot",
	blockbot_logs_enable_description:
		"${author} (Il proprietario del server) ha __abilitato__ `BlockBot`. Ora il bot **non** può essere aggiunto a questo server!",
	blockbot_command_work_on_enable:
		"**Hai abilitato `BlockBot`**\nOra il bot **non** può essere aggiunto a questo server!",
	blockbot_command_work_on_disable:
		"**Hai disabilitato `BlockPub`**\nOra il bot può essere aggiunto a questo server!",
	blockbot_logs_disable_commmand_work: "Registro BlockBot",
	blockbot_logs_disable_description:
		"${author} (Il proprietario del server) ha __disabilitato__ `BlockBot`. Ora il bot può essere aggiunto a questo server!",

	// /banner
	banner_guild_no_banner: "El servidor no tiene banner.",
	banner_user_no_banner: "Este usuario no tiene banner.",

	// /massiverole
	massiverole_too_much_member:
		"Demasiados miembros, no puedo hacerlo debido a posibles limitaciones de velocidad.",

	// /nickrole
	nickrole_too_much_member:
		"Demasiados miembros, no se puede continuar debido a un posible límite de velocidad.",

	// /emoji
	emoji_send_new_emoji:
		"__¡Nuevo emoji creado__ con el nombre **${emojiName}** ! (${emoji})",
	emoji_send_err_emoji:
		"__Error al crear el nuevo emoji__ con el nombre **${emojiName}** !",

	// /derank
	derank_msg_failed: "Se produjo un error al eliminar los roles.",
	derank_no_role: "Este miembro no tiene roles para eliminar.",

	// /acción desbanear todo
	action_unban_all_no_banned_members: "No hay miembros baneados.",
	action_mass_job_running:
		"Ya hay una acción masiva de este tipo en curso en este servidor, espera a que termine.",
	util_talk_already_active:
		"El modo talk ya está activo en ${voiceChannel}: desactívalo primero.",

	// /acción deshacer desbanear

	// /vc
	vc_embed_desc:
		"## Estados de Voz\n`${voiceCount}` miembro(s) está(n) en el canal de voz:\n${emoji_iHorizon_Streaming} **=>** ${streaming}\n${emoji_iHorizon_Deaf} **=>** ${deafened}\n${emoji_iHorizon_Mute} **=>** ${muted}\n${emoji_iHorizon_Camera} **=>** ${video}\n## Estados de los Miembros\n`${memberCount}` miembro(s) están en la guilda:\n${emoji_DND} **=>** ${dnd}\n${emoji_Online} **=>** ${online}\n${emoji_Idle} **=>** ${idle}\n${emoji_Invisible} **=>** ${offline}\n## Estados de Boost\n`${boostCount}` boost(s) en la guilda,\n${members}",
	vc_embed_fields_1_name: "・Conteo de Miembros",
	vc_embed_fields_1_value: "```py\n${memberCount} miembros```",
	vc_embed_fields_2_name: "・Conteo de Canales",
	vc_embed_fields_2_value:
		"```py\n${textChannelSize} canal(es) de texto\n${voiceChannelSize} canal(es) de voz```",
	vc_embed_short_desc:
		"## Estados de Voz\n`${voiceCount}` miembro(s) están en el canal de voz:\n${emoji_iHorizon_Streaming} **=>** ${total_members_vc_streaming}\n${emoji_iHorizon_Deaf} **=>** ${total_members_vc_deaf}\n${emoji_iHorizon_Mute} **=>** ${total_members_vc_mute}\n${emoji_iHorizon_Camera} **=>** ${total_members_vc_video}\n## Estados de Miembros\n`${total_members_size}` miembro(s) están en el gremio:\n${emoji_DND} **=>** ${total_members_states_dnd}\n${emoji_Online} **=>** ${total_members_states_online}\n${emoji_Idle} **=>** ${total_members_states_idle}",

	// /massmove
	massmove_too_much_member:
		"¡Demasiados miembros, no puedo hacerlo debido a un posible límite de velocidad!",

	// /all-admins
	all_admins_nobody_admins: "¡No hay administradores en este servidor!",
	all_admins_unrank_button_label: "Desclasificar a todos",
	all_admins_unrank_not_owner:
		"Solo el dueño del servidor puede desclasificar a todos los administradores del servidor",

	// /allbots

	// /addrole
	utils_addrole_highter_or_egal_roles_msg:
		"${emoji_Stop} No puedes añadir un rol a un usuario que tiene un rol más alto que tú...",
	utils_addrole_command_ok:
		"${author} ha añadido con éxito el rol ${role} a ${user}",
	utils_addrole_not_wl:
		"${emoji_No} | El rol que deseas añadir al usuario no está en la lista blanca. Un administrador debe añadirlo primero! (usando `/utils wlroles`)",
	utils_addrole_cant_level:
		"El usuario no es admin y ¿quieres darle un rol de admin? ¿Estás de broma? ¿Quieres romper el servidor?",
	utils_addrole_try2brain:
		"El bot está demasiado abajo en la jerarquía de roles. No puedo darle ese rol tonto.",

	// /delrole
	utils_delrole_highter_or_egal_roles_msg:
		"${emoji_Stop} No puedes eliminar un rol de un usuario que tiene un rol más alto que tú...",
	utils_delrole_command_ok:
		"${author} ha eliminado con éxito el rol ${role} de ${user}",
	utils_delrole_not_wl:
		"${emoji_No} | El rol que deseas eliminar del usuario no está en la lista blanca. Un administrador debe añadirlo primero! (usando `/utils wlroles`)",
	utils_delrole_try2brain:
		"El bot está demasiado abajo en la jerarquía de roles. No puedo quitar ese rol tonto.",

	// /utils wlroles
	utils_wlroles_embed_title: "Roles en la lista blanca",
	utils_wlroles_embed_desc:
		"Estos son todos los roles permitidos que se pueden asignar con los comandos `addrole` y `delrole`!",
	utils_wlRoles_logsEmbed_title: "Módulo de Roles en Lista Blanca",
	utils_wlRoles_logsEmbed_desc:
		"${author} ha editado los roles de la lista blanca (para los comandos `addrole` y `delrole`)",
	utils_derogation_already_exists:
		"${emoji_No} La derogación ${role} ya está configurada correctamente",
	utils_derogation_created:
		"${emoji_Yes} La derogación ${role} ha sido creada. Canales sincronizados: `${updatedChannels}`. Fallos: `${failedChannels}`",
	utils_derogation_resynced:
		"${emoji_Yes} La derogación ${role} ya existía, resincronicé `${updatedChannels}` canales. Fallos: `${failedChannels}`",

	// /utils dm
	utils_dm:
		"${emoji_Yes} El mensaje fue enviado con éxito a ${targetMember}.",
	utils_dm_cant:
		"${emoji_No} No pude enviar un mensaje a ${targetMember}. Puede que haya bloqueado los mensajes privados o me haya bloqueado a mí.",

	// /utils pic-only
	utils_pic_only_embed_title: "Canales Solo Multimedia",
	utils_pic_only_emnbed_desc:
		"Canal donde solo se permiten imágenes/videos. Otros contenidos (como mensajes de texto) son bloqueados por el bot",
	utils_piconly_embed_fields_3_name: "Tiempo de espera",
	utils_piconly_select1_option1_label: "Cambiar tiempo de espera",
	utils_piconly_select1_option2_label: "Cambiar umbral",
	utils_piconly_modal1_title: "MediaOnly - Configuración de tiempo",
	utils_piconly_modal1_fields1_placeholder: "duración del silencio",
	utils_piconly_modal1_fields1_label: "Tiempo de silencio",
	utils_piconly_modal2_title: "MediaOnly - Configuración de umbral",
	utils_piconly_modal2_fields1_placeholder: "umbral antes del silencio",
	utils_piconly_modal2_fields1_label: "Umbral",
	utils_piconly_embed_fields2_placeholder:
		"Crear un hilo debajo de la imagen/video",
	utils_piconly_var_thread_name: "Hilo por {name}",

	// /zip-emojis
	zip_emojis_doesnt_have_perm: "No tienes permiso para gestionar emojis.",
	zip_emojis_command_work:
		"🎉 ¡Exportación completada en **${calcTime}**ms! Aquí está el archivo con ${emojiCount} emojis.",
	zip_emojis_command_error: "Se produjo un error al exportar los emojis.",

	// /zip-stickers
	zip_stickers_doesnt_have_perm: "No tienes permiso para gestionar stickers.",
	zip_stickers_command_work:
		"🎉 ¡Exportación completada en **${calcTime}**ms! Aquí está el archivo que contiene ${stickerCount} stickers.",
	zip_stickers_command_error:
		"Ocurrió un error mientras se exportaban los stickers.",

	// +sticker
	sticket_no_sticker:
		"No se encontró ningún sticker en el mensaje respondido.",
	sticket_command_work: "El sticker `${name}` se ha creado con éxito.",
	sticker_command_error:
		"No se pudo crear el sticker. Ocurrió un error: `${errMessage}`.",
	sticket_command_error2:
		"Por favor, responde a un mensaje que contenga un sticker.",

	// /util nick-kicker
	util_nick_kicker_embed_desc:
		"Cuando un miembro se une, si su apodo contiene una palabra específica, será expulsado",
	util_nick_kicker_words: "palabras",
	util_nick_kicker_select_to_remove: "Selecciona una palabra para eliminar",
	util_nick_kicker_remove_word: "Eliminar esta palabra",
	util_nick_kicker_no_word_to_remove: "No hay palabra para eliminar",
	util_nick_kicker_add_word: "Añadir Palabra",
	util_nick_kicker_words_max_15: "No puedes añadir más de 15 palabras",
	util_nick_kicker_disable: "Desactivar",
	util_nick_kicker_remove_word2: "Eliminar Palabra",
	util_nick_kicker_remove_desc: "Eliminar una palabra del expulsor de apodos",
	util_nick_kicker_add_desc: "Añadir una palabra al expulsor de apodos",
	util_nick_kicker_disable_desc: "Desactivar el expulsor de apodos",
	util_nick_kicker_enable_desc: "Activar el expulsor de apodos",

	// /util wakeup
	util_wakeup_yourself:
		"¿Hermano, eres tonto o qué? No me digas que estás dormido en el teclado mientras escribes este comando jajaja",
	util_wakeup_not_in_vc:
		"Hermano, el bot no va a clonar a ${userDisplayName} con la misma foto de perfil y banner para hacerte creer que se ha despertado... Si ni siquiera está en el canal de voz jaja",
	util_wakeup_command_work: "¡Vamos a despertar a ${user} !",

	// /util talk
	util_talk_not_in_vc:
		"Debes estar en un canal de voz para usar este comando.",
	util_talk_audit_reason: "Modo de conversación por voz activado",
	util_talk_logs_title: "Conversación por Voz",
	util_talk_logs_description:
		"${author} ha activado el modo conversación en ${voiceChannel} y silenció a ${mutedCount} miembro(s). ${skippedCount} miembro(s) fueron omitidos.",
	util_talk_command_work:
		"El modo conversación ahora está activado en ${voiceChannel}. ${mutedCount} miembro(s) fueron silenciados y ${skippedCount} miembro(s) fueron omitidos.",

	// /util untalk
	util_untalk_nothing_active:
		"No hay un modo conversación activo en este servidor.",
	util_untalk_audit_reason: "Modo de conversación por voz desactivado",
	util_untalk_logs_title: "Desactivar Conversación por Voz",
	util_untalk_logs_description:
		"${author} ha desactivado el modo conversación en ${voiceChannel} y quitó el silencio a ${unmutedCount} miembro(s).",
	util_untalk_command_work:
		"El modo conversación ha sido desactivado en ${voiceChannel}. ${unmutedCount} miembro(s) fueron reactivados.",

	// /util freeze
	util_freeze_logs_title: "Congelar Voz",
	util_freeze_logs_description:
		"${author} ha congelado el acceso a ${voiceChannel}.",
	util_freeze_command_work:
		"El canal de voz ${voiceChannel} ahora está congelado.",

	// /util wlvc
	util_wlvc_no_member:
		"Debes especificar un miembro permitido en el canal de voz congelado.",
	util_wlvc_no_freeze:
		"No hay ningún canal de voz congelado activo en este servidor.",
	util_wlvc_logs_title: "Permitir en Voz Congelada",
	util_wlvc_logs_description:
		"${author} ha permitido que ${member} se una al canal de voz congelado.",
	util_wlvc_command_work:
		"${member} ahora puede unirse al canal de voz congelado.",
	util_wlvc_list_title: "Lista blanca del congelado de voz",
	util_wlvc_list_desc:
		"Miembros que aún pueden hablar en ${channel} mientras está congelado.",
	util_wlvc_list_by: "Congelado por",
	util_wlvc_list_count: "Permitidos",
	util_wlvc_list_empty:
		"Nadie todavía: añade a alguien con `wlvc @miembro` y quítalo con `unwlvc @miembro`.",

	// /util unwlvc
	util_unwlvc_no_member:
		"Debes especificar un miembro para eliminarlo de la lista blanca del canal de voz congelado.",
	util_unwlvc_no_freeze:
		"No hay ningún canal de voz congelado activo en este servidor.",
	util_unwlvc_not_whitelisted:
		"${member} no está permitido en el canal de voz congelado.",
	util_unwlvc_logs_title: "Eliminar Permiso de Voz Congelada",
	util_unwlvc_logs_description:
		"${author} ha eliminado a ${member} de la lista blanca del canal de voz congelado.",
	util_unwlvc_command_work:
		"${member} ya no puede unirse al canal de voz congelado.",

	// /util unfreeze
	util_unfreeze_no_freeze:
		"No hay ningún canal de voz congelado activo en este servidor.",
	util_unfreeze_logs_title: "Descongelar Voz",
	util_unfreeze_logs_description:
		"${author} ha eliminado el congelamiento de voz activo.",
	util_unfreeze_command_work: "El canal de voz ya no está congelado.",

	// /util leash
	util_leash_too_naugthy:
		"Pequeño travieso, no puedes poner a más de ${max} personas en la correa :D",
	util_leah_already_owned:
		"Pequeño travieso, ya posees estas pequeñas maravillas :smirk:",
	util_leash_confirm_message:
		"${emoji_No} | ¡El miembro que quieres poner en la correa no está en un canal de voz!\n${emoji_Warning_Icon} | ¿Estás seguro de que quieres realizar esta acción?",
	util_leash_canceled_leash:
		"${emoji_Yes} | Configuración de correa cancelada",
	util_leash_confirmed_leash:
		"${emoji_Yes} | Has atado con éxito al usuario en este servidor :smirk:",

	// /util unleash
	util_unleash_not_in_leash:
		"${emoji_No} | ¡Este usuario no está bajo tu control!",
	util_unleash_command_ok:
		"${emoji_Yes} | Has liberado al usuario con éxito en este servidor :)",

	// /utilss leashlist
	util_leashlist_no_data:
		"${emoji_No} | No hay ninguna correa activa en este servidor.",
	util_leashlist_embed_title: "Correas activas",

	// /util lockname, /util unlockname
	util_lockname_not_in_guild:
		"${emoji_No} | ¡Este miembro no está en el servidor!",
	util_lockname_not_manageable:
		"${emoji_No} | ¡No tengo permiso para gestionar el apodo de este miembro!",
	util_lockname_already_locked:
		"${emoji_No} | ¡El apodo de este miembro ya está bloqueado!",
	util_lockname_success:
		"${emoji_Yes} | ¡El apodo de ${member} ahora está bloqueado como **${nick}**!",
	util_lockname_success_reset:
		"${emoji_Yes} | ¡El apodo de ${member} ahora está bloqueado!",
	util_unlockname_not_locked:
		"${emoji_No} | ¡El apodo de este miembro no está bloqueado!",
	util_unlockname_success:
		"${emoji_Yes} | ¡El apodo de ${member} ha sido desbloqueado!",
	util_lockname_logs_embed_title: "Logs de bloqueo de apodo",
	util_lockname_logs_embed_description:
		"<@${authorId}> bloqueó el apodo de <@${memberId}>",
	util_unlockname_logs_embed_description:
		"<@${authorId}> desbloqueó el apodo de <@${memberId}>",

	util_locknamelist_empty:
		"${emoji_No} | ¡Ningún apodo bloqueado en este servidor! `/utilss lockname` para crear uno.",
	util_locknamelist_embed_title: "Apodos bloqueados",

	// /util autorenew
	util_autorenew_time_too_short:
		"El tiempo entre una renovación de canal debe ser más de 1 minuto",
	util_autorenew_time_too_long:
		"El tiempo entre una renovación de canal debe ser menos de 30 días",
	util_autorenew_command_ok:
		"${emoji_Yes} ¡Ahora, el canal ${channel} se eliminará y creará automáticamente (renovará) cada ${time}!\nPara detener la renovación del canal, simplemente elimínalo tú mismo.",
	event_autorenew_channel_renewed: "¡AutoRenew ha renovado el canal!",
	event_autorenew_channel_warning:
		"El módulo AutoRenew está configurado para renovar este canal. Próxima renovación en ${time}.",

	// /util where
	var_video: "Vídeo",
	var_whereis: "Dónde está",
	util_not_in_vc: "Los miembros no están en un canal de voz",

	// /util allwebhooks
	util_no_webhooks: "No hay webhooks en este servidor.",
	util_allwebhooks_embed_title: "Todos los webhooks",
	util_allwebhooks_deleting: "Eliminando todos los webhooks...",
	util_allwebhooks_deleted: "**`${u}`** webhook(s) eliminados!",

	// /util unzip-emojis
	util_unzip_emojis_command_work:
		"🎉 ¡Descompresión completada en ${calcTime}ms! He creado ${emojiCount} emoji(s) en el servidor.",
	util_unzip_emojis_command_error:
		"Ocurrió un error al descomprimir los emojis.",
	util_unzip_emojis_command_no_file:
		"Por favor, adjunta un archivo zip que contenga emojis.",

	// /util vkick
	vkick_member_not_in_guild: "El miembro no está en el gremio.",
	vkick_not_in_vc: "El miembro no está en un canal de voz.",
	vkick_not_admin_kick:
		"No puedes desconectar a un administrador de un canal de voz.",
	vkick_logEmbed_title: "Expulsión de Voz",
	vkick_logEmbed_desc:
		"${author} ha desconectado a ${member} del canal de voz ${voiceChannel}.",
	vkick_command_work:
		"${author}, has desconectado exitosamente a ${member} de ${voiceChannel}.",

	// /util sync
	util_sync_embed_description_0:
		"Todos los canales de la categoría ya tienen los permisos sincronizados.",

	// /util securewebhook
	util_securewebhook_action_create: "URL de Webhook de Discord no válida",
	util_securewebhook_action_create_error:
		"Error al crear el webhook: `${status}`",
	util_securewebhook_action_create_ok:
		"Webhook creado con éxito\n> URL: ${url}\n> Uso: ${use}",
	util_securewebhook_action_delete_any: "No tienes ningún webhook",
	util_securewebhook_action_delete_not_owner:
		"No eres el propietario de este webhook",
	util_securewebhook_action_delete_error: "Error al eliminar el webhook",
	util_securewebhook_actiom_list_ok: ":star: __**Tus webhooks**__:\n",

	// /util admin-roles
	admin_roles_nobody_roles:
		"¡No hay ningún rol de administrador en este servidor!",
	admin_roles_remove_button_label: "Quitar admin de todos",
	admin_roles_remove_not_owner: "¡No eres el propietario del servidor!",

	// /util rolelimit
	util_rolelimit_bad_opt:
		"${emoji_No} | Las opciones proporcionadas no son válidas. Por favor, verifica tu entrada.",
	util_rolelimit_good:
		"${emoji_Crown} | Rol: ${role} | Miembros máximos: ${limit_count}\n- Los nuevos usuarios no podrán recibir este rol si ya lo tienen ${limit_count} miembros.",

	// /util inviteinfo
	util_inviteinfo_not_valid_invite:
		"Esta invitación `discord_invite` no es válida!",

	// /util cooldown
	util_cooldown_command_ok:
		"El modo lento del canal se ha establecido en ${duration_in_string}.",

	// /util role-members
	util_role_members_no_one: "No hay nadie con ese rol en el servidor",

	// /util vanity-generator
	util_vanity_generator_invalid_code:
		"El código URL Vanity `${VanityCode}` no es válido. La cadena debe ser alfanumérica y puede incluir guiones entre palabras. La longitud máxima es de 32 caracteres. Los guiones no pueden estar al inicio o al final de la cadena.",
	util_vanity_generator_already_claimed:
		"¡El código URL Vanity ya está tomado! Elige otro.",
	util_vanity_generator_command_err:
		"Ocurrió un error al crear el código vanity. Por favor, inténtalo de nuevo más tarde.",

	// +top
	utils_top_no_message: "No se encontraron mensajes en este canal",
	utils_top_command_ok:
		"El primer mensaje en este canal está [aquí](${link})",

	// +bringall
	bringall_no_from_channel:
		"Por favor, especifica un canal de voz de origen.",
	bringall_invalid_category: "Por favor, especifica una categoría válida.",
	bringall_no_voice_channels:
		"La categoría especificada no contiene canales de voz.",
	bringall_no_members: "No hay miembros en el canal de voz de origen.",

	// /util move
	util_move_not_in_vc:
		"El miembro que quieres mover no está conectado a ningún canal de voz",
	util_move_impossible_to_move_admin:
		"El miembro que quieres mover es administrador y tú no lo eres.",
	util_move_command_ok: "${member} ahora está en ${channel}",

	// Guild Config commands
	// /blockpub, /guildprofil, /setchannels, /setjoindm, /setjoinmessage, /setjoinroles, /setleavemessage, /setup

	// /blockpub
	blockpub_not_admin: ":x: | ¡Debes ser administrador de este servidor!",
	blockpub_now_enable:
		"📌 | El antipub ahora está activado (funciona para todos excepto para los administradores)",
	blockpub_now_disable: "📌 | El antipub ahora está desactivado!",

	// /guildprofil
	guildprofil_not_admin:
		":x: | Devi essere un amministratore di questo server!",
	guildprofil_not_set_reactionrole: "Non impostato!",
	guildprofil_set_reactionrole:
		"**ID messaggio:** `${i}` -> ${emoji} dà il ruolo <@&${rolesID}>\n",
	guildprofil_not_set_ticketFetched: "Non impostato!",
	guildprofil_set_ticketFetched: "",
	guildprofil_not_set_punishPub: "Non impostato!",
	guildprofil_set_punishPub:
		"`${punishementType}`: max: `${amountMax}` flag.",
	guildprofil_not_set_supportConfig: "Non impostato!",
	guildprofil_set_supportConfig:
		"`${input}` nella bio dà il ruolo <@&${rolesId}>.",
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
	guildprofil_not_set_blockpub: "Spento",
	guildprofil_set_blockpub: "Acceso",
	guildprofil_embed_description: "`Configurazione del server:` ${guildName}!",
	guildprofil_embed_fields_joinmessage: "Messaggio di benvenuto",
	guildprofil_embed_fields_leavemessage: "Messaggio di addio",
	guildprofil_embed_fields_setchannelsjoin: "Canale ingresso",
	guildprofil_embed_fields_setchannelsleave: "Canale uscita",
	guildprofil_embed_fields_joinroles: "Ruolo di ingresso",
	guildprofil_embed_fields_joinDmMessage: "Messaggio DM di benvenuto",
	guildprofil_embed_fields_blockpub: "Blocca pubblicità",
	guildprofil_embed_fields_punishPub: "Punizione pubblicità",
	guildprofil_embed_fields_supportConfig: "Supporto",
	guildprofil_embed_fields_ticketFetched: "Ticket",
	guildprofil_embed_fields_reactionrole: "Ruolo di reazione",
	guildprofil_not_logs_set: "Sin Canales de Registros Configurados",
	guildprofil_blockbot_on: "Bloqueo de Bots Habilitado",
	guildprofil_blockbot_off: "Bloqueo de Bots Deshabilitado",
	guildprofil_disable_xp: "Mensaje Desactivado",
	guildprofil_enable_xp: "Mensaje Habilitado",
	guildprofil_another_enable_xp:
		"Mensaje Habilitado para enviar en <#${xpChannels}>",
	guildprofil_embed_fields_blockbot: "Bloqueo de Bots",
	guildprofil_embed_fields_logs: "Registros",
	guildprofil_embed_fields_ranks: "Rangos",

	// /setchannels
	setchannels_not_admin:
		":x: | Devi essere un amministratore di questo server per richiedere questo comando!",
	setchannels_not_specified_args:
		"Devi specificare un canale valido per il tuo modulo.",
	setchannels_already_this_channel_on_join:
		"Il modulo è già configurato con questo canale!",
	setchannels_confirmation_message_on_join:
		"**Canale di ingresso impostato qui!** :tada:",
	setchannels_command_error_on_join:
		"Errore: permessi mancanti o il canale non esiste",
	setchannels_command_work_on_join:
		"Hai impostato con successo il modulo del canale di ingresso su <#${argsidId}>",
	setchannels_logs_embed_title_on_join: "Impostazioni del canale di ingresso",
	setchannels_logs_embed_description_on_join:
		"<@${authorId}> ha impostato il modulo del canale di ingresso su: <#${argsidId}>",
	setchannels_already_this_channel_on_leave:
		"Il modulo è già configurato con questo canale!",
	setchannels_confirmation_message_on_leave:
		"**Canale di uscita impostato qui!** :tada:",
	setchannels_command_error_on_leave:
		"Errore: permessi mancanti o il canale non esiste",
	setchannels_command_work_on_leave:
		"Hai impostato con successo il modulo del canale di uscita su <#${argsidId}>",
	setchannels_logs_embed_title_on_leave: "Impostazioni del canale di uscita",
	setchannels_logs_embed_description_on_leave:
		"<@${authorId}> ha impostato il canale di uscita su: <#${argsidId}>",
	setchannels_already_on_off:
		"Il canale di ingresso e di uscita è già disabilitato",
	setchannels_command_work_on_off:
		"Hai disabilitato con successo i canali di ingresso e di uscita!",
	setchannels_logs_embed_title_on_off: "Impostazioni del canale",
	setchannels_logs_embed_description_on_off:
		"<@${authorId}> ha eliminato tutte le configurazioni del canale di ingresso/uscita!",
	setchannels_button_join: "Cambiar canal de entrada",
	setchannels_button_leave: "Cambiar canal de salida",
	setchannels_button_delete: "Eliminar configuración",
	setchannels_embed_fields_value_join: "Canal de entrada",
	setchannels_embed_fields_value_leave: "Canal de salida",
	setchannels_not_a_text_channel:
		"${emoji_Warning_Icon} ¡El canal especificado no es un canal de texto!",
	setchannels_which_channel: "<@${authorId}>, ¿Qué canal deseas configurar?",
	setchannels_title_embed_panel:
		"Panel de configuración para los canales de la configuración del gremio",

	// /setjoindm
	setjoindm_not_admin:
		":x: | Devi essere un amministratore di questo server per richiedere questo comando!",
	setjoindm_logs_embed_title_on_enable: "Imposta Log JoinDm",
	setjoindm_logs_embed_description_on_enable:
		"<@${authorId}> ha impostato il messaggio di join dm!",
	setjoindm_not_specified_args_on_enable:
		"Devi specificare un messaggio valido per il tuo join dm.",
	setjoindm_confirmation_message_on_enable:
		"Hai impostato con successo il messaggio di join dm su : ```${dm_msg}``` e lo hai attivato!",
	setjoindm_command_error_on_enable:
		"Errore: autorizzazioni mancanti o il canale non esiste",
	setjoindm_logs_embed_title_on_disable: "Imposta Log JoinDm",
	setjoindm_logs_embed_description_on_disable:
		"<@${authorId}> ha disattivato il messaggio di join dm!",
	setjoindm_confirmation_message_on_disable:
		"Hai disattivato con successo il messaggio di join dm!",
	setjoindm_command_error_on_disable:
		"Errore: autorizzazioni mancanti o il canale non esiste",
	setjoindm_already_disable: "Il messaggio di join dm è già disattivato!",
	setjoindm_not_setup_ls: "Non c'è alcun messaggio di join dm impostato qui!",
	setjoindm_command_work_ls:
		"Il messaggio di join dm è: \n```${already_off}```",
	setjoindm_help_embed_title:
		"¡Ayuda para configurar el mensaje de unión por DM!",
	setjoindm_help_embed_desc:
		"{memberUsername} => El nombre de usuario del miembro\n{memberMention} => Mencionar al miembro\n{memberCount} => Número de miembros en la guild\n{guildName} => Nombre de la guild\n{createdAt} => Fecha de creación de la cuenta en dd/mm/aaaa\n{accountCreationTimestamp} => La marca de tiempo de la fecha de creación de la cuenta",
	setjoindm_buttom_set_name: "Establecer Mensaje",
	setjoindm_buttom_delete_name: "Eliminar Mensaje DM",
	setjoindm_awaiting_response:
		"Escriba el nuevo mensaje personalizado de unión por DM en el canal.",

	// /setjoinmessage
	setjoinmessage_not_admin:
		":x: | ¡Debes ser administrador de este servidor para solicitar estos comandos!",
	setjoinmessage_help_embed_title: "¡Ayuda de SetJoinMessage!",
	setjoinmessage_help_embed_description:
		"/setjoinmessage <Encender / Apagar / Mostrar el mensaje establecido> <mensaje de bienvenida>",
	setjoinmessage_help_embed_fields_name: "¿Cómo se usa?",
	setjoinmessage_help_embed_fields_value:
		"Usa `/setjoinmessage <Encender / Apagar / Mostrar el mensaje establecido> <mensaje>`\n{user} = Nombre de usuario del miembro\n{membercount} = cantidad de miembros del servidor\n{createdat} = fecha de creación de la cuenta del miembro\n{guild} = El nombre del servidor\n{inviter} = El nombre de usuario y discriminador del invitador\n{invites} = La cantidad de invitaciones realizadas por el invitador",
	setjoinmessage_logs_embed_title_on_enable: "Registros de SetJoinMessage",
	setjoinmessage_logs_embed_description_on_enable:
		"¡<@${authorId}> estableció el mensaje de bienvenida!",
	setjoinmessage_command_work_on_enable:
		"${emoji_GreenTick}  | Mensaje de bienvenida personalizado configurado con éxito.",
	setjoinmessage_logs_embed_title_on_disable: "Registros de SetJoinMessage",
	setjoinmessage_logs_embed_description_on_disable:
		"¡<@${authorId}> eliminó el mensaje de bienvenida!",
	setjoinmessage_command_work_on_disable:
		"${emoji_Yes} | Mensaje de bienvenida personalizado eliminado con éxito.",
	setjoinmessage_command_work_ls: "El mensaje de bienvenida es:",
	setjoinmessage_help_embed_fields_custom_name: "Mensaje Personalizado",
	setjoinmessage_help_embed_fields_custom_name_empy: "¡No establecido!",
	setjoinmessage_help_embed_fields_default_name_empy:
		"Mensaje Predeterminado",
	setjoinmessage_help_embed_desc:
		"{memberUsername} => El nombre de usuario del miembro\n{memberMention} => Mencionar al miembro\n{inviterUsername} => El nombre de usuario del invitador\n{inviterMention} => Mencionar al invitador\n{memberCount} => Número de miembros en la guild\n{invitesCount} => Número de invitaciones del invitador\n{guildName} => El nombre de la guild\n{createdAt} => Fecha de creación de la cuenta en dd/mm/aaaa\n{accountCreationTimestamp} => Marca de tiempo de la fecha de creación de la cuenta",
	setjoinmessage_button_set_name: "Establecer mensaje",
	setjoinmessage_buttom_del_name: "Mensaje predeterminado",
	setjoinmessage_awaiting_response:
		"Creó un nuevo mensaje de unión personalizado.",
	setjoinmessage_image_default_text:
		"Bienvenido {memberUsername} a {guildName}<br>Ahora somos {memberCount} en el servidor",
	setjoinmessage_change_image_button_title: "Cambiar Imagen",
	setjoinmessage_default_image_button_title: "Imagen Predeterminada",
	setjoinmessage_var_enable_image: "Habilitar Imagen",
	setjoinmessage_var_disable_image: "Eliminar Imagen",
	setjoinmessage_var_image_card: "Tarjeta de Mensaje de Bienvenida",
	setjoinmessage_change_image_propreties_background: "Cambiar Fondo",
	setjoinmessage_change_image_propreties_frame_color:
		"Cambiar Color del Marco Redondo",
	setjoinmessage_change_image_propreties_text_colour:
		"Cambiar Color del Texto",
	setjoinmessage_change_image_propreties_text_message:
		"Cambiar Mensaje de Texto",
	setjoinmessage_change_image_propreties_text_size:
		"Cambiar Tamaño del Texto",
	setjoinmessage_change_image_propreties_avatar_size:
		"Cambiar Tamaño del Avatar",
	setjoinmessage_modal_fields_background_url: "URL de la imagen de fondo",
	setjoinmessage_change_image_menu_frame_color_profil:
		"Basado en el color del perfil del usuario",
	setjoinmessage_change_image_menu_frame_status_profil:
		"Basado en el estado del usuario",
	setjoinmessage_modal_fields_hex_color: "color www.color-hex.com",
	setjoinmessage_modal_fields_message: "mensaje que quieres",
	setjoinmessage_var_text_size: "Tamaño del Texto: ",
	setjoinmessage_var_avatar_size: "Tamaño del Avatar: ",
	setjoinmessage_change_image_invalid_url:
		"URL de imagen no válida. Inténtelo con otro proveedor de imágenes.",

	// /setjoinroles
	setjoinroles_var_none: "Ninguno",
	setjoinroles_var_perm_admin: "Administrador",
	setjoinroles_var_perm_manage_guild: "Gestionar servidor",
	setjoinroles_var_perm_manage_role: "Gestionar roles",
	setjoinroles_var_perm_use_mention: "Usar @everyone @here y mencionar roles",
	setjoinroles_var_perm_ban_members: "Banear miembros",
	setjoinroles_var_perm_kick_members: "Expulsar miembros",
	setjoinroles_var_perm_manage_webhooks: "Gestionar webhooks",
	setjoinroles_var_perm_manage_channels: "Gestionar canales",
	setjoinroles_var_perm_manage_expression:
		"Gestionar emojis, stickers y soundboard",
	setjoinroles_var_perm_view_monetization_analytics:
		"Ver monetización y análisis del creador",
	setjoinroles_var_perm_issue: "No tengo permiso para gestionar roles.",
	setjoinroles_var_timesup: "Tiempo expirado para la selección de roles.",
	setjoinroles_warn_dangerous_perm:
		"Los siguientes roles tienen permisos peligrosos. ¿Realmente quieres asignarlos?",
	setjoinroles_warn_title: "¡Advertencia!",
	setjoinroles_timesup_button: "¡Se acabó el tiempo!",
	setjoinroles_action_canceled: "Acción cancelada",
	setjoinroles_too_highter_roles:
		"Los siguientes roles tienen una posición más alta que la mía.",
	setjoinroles_not_admin:
		":x: | ¡Debes ser administrador de este servidor para usar este comando!",
	setjoinroles_help_embed_title: "Módulo de roles de entrada",
	setjoinroles_help_embed_description:
		"Aquí están todos los roles que doy al nuevo miembro.",
	setjoinroles_help_embed_fields_1_name: "Todos los roles registrados",
	setjoinroles_logs_embed_title_on_enable: "Registros de roles de entrada",
	setjoinroles_logs_embed_description_on_enable:
		"<@${authorId}> ¡configuró los roles de entrada!",
	setjoinroles_already_on_enable:
		"¡Los roles de entrada ya están configurados con este rol!",

	// /welcomer
	welcomer_panel_title: "Bienvenida",
	welcomer_section_placeholder: "Elige qué configurar",
	welcomer_section_channels: "Canales",
	welcomer_embed_label: "Embed personalizado",
	welcomer_text_label: "Texto",
	welcomer_embed_set_button: "Establecer embed",
	welcomer_embed_remove_button: "Eliminar embed",
	welcomer_embed_modal_title: "Establecer embed personalizado",
	welcomer_embed_modal_label: "ID del embed (del creador de embeds)",
	welcomer_embed_not_found:
		"No se encontró ningún embed guardado con el ID `${embed_id}`. Crea uno primero con el creador de embeds.",
	welcomer_embed_set_ok:
		"El embed personalizado `${embed_id}` ahora se enviará para este evento. Variables como {memberMention} se reemplazan automáticamente.",
	welcomer_embed_removed_ok:
		"Embed personalizado eliminado. Volver a la tarjeta predeterminada.",
	welcomer_text_enable_button: "Activar texto",
	welcomer_text_disable_button: "Desactivar texto",
	welcomer_components_enable_button: "Activar Components",
	welcomer_components_disable_button: "Desactivar Components",
	welcomer_render_mode_label: "Modo de visualización",
	welcomer_render_mode_components: "Components (tarjeta)",
	welcomer_render_mode_simple: "Mensaje simple",

	// /setleavemessage
	setleavemessage_not_admin:
		":x: | ¡Debes ser administrador de este servidor para solicitar este comando!",
	setleavemessage_help_embed_title: "¡Ayuda de /setleavemessage!",
	setleavemessage_help_embed_description:
		"/setleavemessage <Activar/Desactivar/Mostrar el mensaje> <mensaje de salida>",
	setleavemessage_help_embed_fields_name: "¿Cómo se usa?",
	setleavemessage_help_embed_fields_value:
		"`Usa /setleavemessage <Power on /Power off/Show the message set> <message>`\n{user} = Nombre de usuario del miembro\n{membercount} = cantidad de miembros en el servidor\n{guild} = El nombre del servidor",
	setleavemessage_logs_embed_title_on_enable: "Registros de SetLeaveMessage",
	setleavemessage_logs_embed_description_on_enable:
		"¡<@${authorId}> estableció el mensaje de salida!",
	setleavemessage_command_work_on_enable:
		"${emoji_Yes} | Mensaje de salida personalizado establecido correctamente.",
	setleavemessage_logs_embed_title_on_disable: "Registros de SetLeaveMessage",
	setleavemessage_logs_embed_description_on_disable:
		"¡<@${authorId}> eliminó el mensaje de salida!",
	setleavemessage_command_work_on_disable:
		"${emoji_Yes} | Mensaje de salida personalizado eliminado correctamente.",
	setleavemessage_command_work_ls: "El mensaje de salida es:",
	setleavemessage_awaiting_response:
		"Escribe el nuevo mensaje de despedida personalizado en el canal.",

	// /setup
	setup_not_admin: ":x: | ¡Debes ser administrador de este servidor!",
	setup_command_work: "${emoji_Yes} | Configuración del canal",
	setup_command_error:
		"¡El bot ya ha configurado los canales de registro! O el bot no tiene permiso...",

	// /setlogschannel
	setlogschannel_not_admin:
		":x: | ¡Debes ser administrador de este servidor para usar este comando!",
	setlogschannel_not_specified_args:
		"Debes especificar un canal válido para tu módulo.",
	setlogschannel_confirmation_message:
		"${emoji_Yes} | ¡Ahora está configurado el `${typeOfLogs}` por <@${authorId}> !",
	setlogschannel_already_this_channel:
		"¡Este servidor ya tiene este canal para los registros de eventos!",
	setlogschannel_already_deleted:
		"¡Este servidor ya no tiene el canal `SERVER_LOGS`!",
	setlogschannel_command_error: "¿Error al ejecutar el comando?",
	setlogschannel_command_work:
		"¡Has configurado correctamente el `${typeOfLogs}` en <#${argsidId}> !",
	setlogschannel_utils_command_work:
		"¡Has configurado correctamente el `${typeOfLogs}` en ${argsidId} !",
	setlogschannel_command_work_on_delete:
		"¡Has eliminado correctamente todos los `SERVER_LOGS` en **${guildName}**!",
	setlogschannel_logs_embed_title: "Configuración de registros del servidor",
	setlogschannel_logs_embed_description_on_enable:
		"<@${authorId}> configuró el `${typeOfLogs}` en <#${argsidId}>",
	setlogschannel_logs_embed_title_on_off:
		"Configuración de registros del servidor",
	setlogschannel_logs_embed_description_on_off:
		"<@${authorId}> eliminó todos los `SERVER_LOGS` en el servidor!",
	setlogschannel_var_roles: "Registros de roles",
	setlogschannel_var_mods: "Registros de moderación",
	setlogschannel_var_voice: "Registros de voz",
	setlogschannel_var_msg: "Registros de mensajes",
	setlogschannel_var_boost: "Registros de Impulso",
	setlogschannel_var_tickets: "Registros de Tickets",
	setlogschannel_var_antispam: "Registros AntiSpam",
	setlogschannel_var_channel: "Registros del canal",
	setlogschannel_var_confession: "Registros de confesiones",
	setlogschannel_all_already_exist:
		"¡Todos los canales de registros ya están configurados!",
	setlogschannel_bot_missing_channel_permissions:
		"${emoji_No} | No puedo enviar registros en ${channel}, me faltan estos permisos allí: ${permissions}.",
	setlogschannel_bot_missing_permissions:
		"${emoji_No} | No puedo crear los canales de registros, me faltan estos permisos: ${permissions}.",
	setlogschannel_var_economy: "Registros de economía",
	logs_forum_post_intro:
		"Esta publicación recibe los **${logType}** del servidor. iHorizon escribe aquí cada nuevo log.",

	// /join-ghostping add
	joinghostping_add_already_set: "¡El canal ${channel} ya está configurado!",
	joinghostping_add_sent_to_channel:
		"A partir de ahora, cuando un miembro se una al servidor, enviaré un mensaje fantasma **aquí**.",
	joinghostping_add_ok_embed_title: "Módulo de Join GhostPing",
	joinghostping_add_ok_embed_desc:
		"¡Ahora enviaré un mensaje fantasma en este canal cada vez que un miembro se una al servidor!",
	joinghostping_add_ok_embed_fields_name: "Todos los canales registrados",
	joinghostping_add_logs_embed_title: "Registros de Join GhostPing",
	joinghostping_add_logs_embed_desc:
		"${author} ha añadido ${channel} al Módulo de Join GhostPing!",

	// /join-ghostping remove
	joinghostping_remove_isnt_set: "¡El canal ${channel} no está configurado!",
	joinghostping_remove_ok_embed_desc:
		"¡Los canales han sido eliminados del Módulo Join GhostPing!",
	joinghostping_remove_logs_embed_desc:
		"${author} ha eliminado ${channel} del Módulo Join GhostPing!",

	// /automod
	automod_panel_title: "Panel de control de AutoMod",
	automod_panel_desc:
		"Configura cada regla de AutoMod de iHorizon: actívalas o desactívalas, define su canal de registros y elige los roles que pueden omitirlas.",
	automod_panel_overview_title: "Reglas protegidas",
	automod_panel_select_placeholder: "Selecciona una regla para configurar",
	automod_panel_label_logs: "Canal de registros",
	automod_panel_label_bypass: "Roles de omisión",
	automod_panel_label_mention_limit: "Límite de menciones",
	automod_panel_rule_spam_name: "Spam de mensajes",
	automod_panel_rule_spam_desc:
		"Bloquea el flood y los mensajes repetidos en el servidor.",
	automod_panel_rule_mass_mention_name: "Menciones masivas",
	automod_panel_rule_mass_mention_desc:
		"Bloquea los mensajes con un número abusivo de menciones.",
	automod_panel_rule_antipub_name: "Enlaces y publicidad",
	automod_panel_rule_antipub_desc:
		"Bloquea enlaces publicitarios, con una lista segura (GitHub, Tenor, YouTube, ...).",
	automod_panel_rule_media_name: "Invitaciones de Discord",
	automod_panel_rule_media_desc:
		"Bloquea los enlaces de invitación a servidores de Discord enviados en los mensajes.",
	automod_panel_rule_telegram_name: "Enlaces de Telegram",
	automod_panel_rule_telegram_desc:
		"Bloquea los enlaces de Telegram (t.me, telegram.me, tg://...).",
	automod_panel_logs_placeholder:
		"Selecciona el canal que recibe los registros de esta regla",
	automod_panel_bypass_placeholder:
		"Selecciona los roles que omiten esta regla",
	automod_panel_enable_button: "Activar",
	automod_panel_disable_button: "Desactivar",
	automod_panel_back_button: "Atrás",
	automod_panel_refresh_button: "Actualizar",
	automod_panel_close_button: "Cerrar panel",
	automod_panel_rule_enabled: "¡La regla **${rule}** ahora está activada!",
	automod_panel_rule_disabled:
		"¡La regla **${rule}** ahora está desactivada!",
	automod_panel_bypass_saved:
		"¡Los roles de omisión de **${rule}** se han actualizado!",
	automod_panel_logs_saved:
		"Los registros de **${rule}** ahora se envían a ${channel}.",
	automod_panel_logs_reset:
		"¡El canal de registros de **${rule}** se ha eliminado!",
	automod_panel_api_error:
		"No pude aplicar este cambio, asegúrate de que tengo el permiso `Gestionar servidor` y de que las reglas de AutoMod predeterminadas de Discord estén desactivadas, e inténtalo de nuevo.",

	// /guildconfig block too-new-account
	too_new_account_dont_specified_time_on_enable:
		"¡No especificaste un tiempo! Para habilitar este módulo, se requiere una antigüedad mínima de la cuenta.",
	too_new_account_invalid_time_on_enable:
		"¡El tiempo que ingresaste no es válido! **Ejemplo de tiempo válido**: `3h; 30m; 4w; 4y` -> 3 horas; 30 minutos; 4 semanas; 4 años",
	too_new_account_logEmbed_title: "Módulo TooNewAccount",
	too_new_account_logEmbed_desc_on_enable:
		"${author} activó el módulo TooNewAccount. Las cuentas ahora deben tener al menos ${beautifulTime} de antigüedad, y un usuario será baneado cuando se una por `${maxJoin}`.ª vez.",
	too_new_account_command_work_on_enable:
		"${author}, los nuevos miembros que se unan a **${guildName}** con cuentas de menos de `${beautifulTime}` serán expulsados.",
	too_new_account_command_work_on_enable2:
		"\n-#  ${emoji_Sparkles} Después de que la cuenta se una al servidor **`${maxJoin}`** veces, será baneada.",
	too_new_account_logEmbed_desc_on_disable:
		"¡${author} ha deshabilitado el módulo!",
	too_new_account_command_work_on_disable:
		"${author}, el módulo ha sido deshabilitado con éxito. Ya no se comprobará la fecha de creación de nuevas cuentas de miembros.",

	// /guildconfig set-bot footer-name
	guildconfig_setbot_footername_footer_too_long_msg:
		"El pie de página del bot es demasiado largo, será demasiado feo para mostrar.",
	guildconfig_setbot_footername_is_good:
		"Cambiado con éxito, ¡todos los embeds de iHorizon usarán `${footerName}` como pie de página!",
	guildconfig_setbot_footername_is_reset:
		"El nombre del pie de página ha sido eliminado. Ahora todos los incrustados de iHorizon usarán el `nombre del bot`.",
	guildconfig_setbot_footername_not_found:
		"El nombre del pie de página no se encuentra. ¡Por favor, inténtelo de nuevo!",

	// /guildconfig set-bot footer-pfp
	guildconfig_setbot_footeravatar_is_good:
		"Cambiado con éxito, todos los embeds de iHorizon usarán `image` como pie de página!",
	guildconfig_setbot_footeravatar_incorect:
		"El archivo no corresponde a una imagen. Por favor, inténtelo de nuevo con una imagen.",
	guildconfig_setbot_footeravatar_is_reset:
		"El avatar del pie de página ha sido eliminado. Ahora todos los incrustados de iHorizon usarán el `avatar del bot`.",

	// /guildconfig set-bot prefix
	guildconfig_setbot_prefix_prefix_now_mention:
		"¡El prefijo del bot para los comandos ahora es mención! `@Ping-Me`",
	guildconfig_setbot_prefix_prefix_specify_prefix:
		"Necesitas especificar el prefijo del bot.",
	guildconfig_setbot_prefix_prefix_too_long:
		"El prefijo del bot es demasiado largo, será demasiado difícil de usar.",
	guildconfig_setbot_prefix_prefix_is_good:
		"El prefijo del bot se ha cambiado con éxito, ahora los comandos son utilizables con: `${formatedPrefix}`.",

	// /guildconfig config save
	guildconfig_config_save_check_dm:
		"Por favor, revisa tu DM. Si no has recibido el mensaje, intenta verificar si aceptas DMs.",
	guildconfig_config_save_user_msg:
		"¡Esta es la copia de seguridad de las configuraciones de `${guildName}`!",
	guildconfig_config_save_user_msg_2:
		"Aquí tienes el enlace para descargar la copia de seguridad del servidor!\n",

	// /guildconfig config restore
	guildconfig_config_restore_err_msg:
		"Hubo un error al descargar el archivo.",
	guildconfig_config_restore_msg:
		"Los datos han sido guardados en mi base de datos.",
	guildconfig_config_restore_wrong_guild:
		"Esta copia de seguridad no pertenece a este servidor o no es válida, por lo que no se ha restaurado.",

	// /perm add
	perm_add_args_error:
		"No has especificado los comandos a cambiar o el permiso a establecer.",

	// /perm list
	perm_list_embed_title: "Permisos de todos los usuarios:",
	perm_list_unknown_user: "Usuario desconocido (ID: ${userId})",
	perm_list_no_user: "No se encontró al usuario",
	var_command: "Comando",
	var_subcommand: "Subcomando",
	var_subcommand_group: "Grupo de subcomandos",
	var_unreachable_command: "Comando no encontrado",
	perm_list_no_command_set:
		"¡No hay comandos con permisos específicos establecidos en este servidor!",

	// /perm set
	perm_set_deleted: "${user} ha tenido su permiso **eliminado**!",
	perm_set_ok: "${user} ha cambiado su permiso a **`${perm}`**",
	perm_set_warn_message:
		"${author}, ¡no puedes otorgar permisos iguales o superiores a los tuyos!",
	perm_set_chng_perm_lvl: "Nivel de permiso cambiado",
	perm_set_add_role: "Rol agregado",
	perm_set_add_usr: "Usuario agregado",
	perm_rmv_role: "Rol eliminado",
	perm_rmv_usr: "Usuario eliminado",
	perm_set_command_reset: "Este comando ha sido restablecido",
	perm_set_no_modified: "No se modificaron permisos",
	perm_command_delete_dont_exist:
		"El comando especificado no tiene ningún permiso establecido.",
	perm_command_delete_command_deleted:
		"Permisos eliminados para el comando: `${commands}`",
	perm_command_delete_specify_command:
		"Necesitas especificar un comando para eliminar sus permisos.",
	perm_command_delete_all_one:
		"Necesitas especificar una opción para eliminar un permiso.",
	perm_command_delete_all_one_option:
		"Solo puedes especificar una opción para eliminar un permiso.",
	perm_command_delete_all_zero_change:
		"El tipo de permiso que especificaste no se utilizó en ningún comando.",
	perm_command_delete_all_command_ok:
		"\nSe eliminaron correctamente **${changeCount}** permisos anidados de tipo `${type}` (${value}) de la base de datos.",
	commandlimit_current_value: "${count} uso(s) por ${time}",
	commandlimit_invalid_value:
		"Los valores proporcionados para el límite del comando no son válidos.",
	commandlimit_missing_command: "Debes especificar un comando.",
	commandlimit_set_success:
		"El límite para `${command}` se ha establecido en `${limit}`.",
	commandlimit_reset_success:
		"El límite para `${command}` se ha restablecido.",
	commandlimit_reset_missing:
		"No hay ningún límite configurado para `${command}`.",
	commandlimit_list_title: "Límites de comandos configurados",
	commandlimit_list_item: "- `${command}`: ${limit}",
	commandlimit_list_empty:
		"No hay ningún límite de comando configurado en este servidor.",
	commandlimit_rate_limited:
		"Has alcanzado el límite para este comando. Inténtalo de nuevo en ${time}.",

	// /perm roles
	perm_roles_created_role: "Se han creado los siguientes roles: ${roles}",
	perm_roles_already_upate:
		"Todos los roles ya existen y están actualizados.",
	perm_roles_error: "Se produjo un error al crear o actualizar los roles.",
	perm_roles_not_owner:
		"Solo el propietario del servidor puede añadir roles de nivel de permiso.",

	// /perm edit-roles
	perm_edit_roles_command_ok:
		"El permiso ${permName} ha cambiado su rol a ${strRole}",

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
		"¡Debes especificar el mensaje que activará la reacción!",
	add_react_command_bad_word:
		"Esta palabra no se puede usar para una reacción automática: no debe contener un punto.",
	add_react_command_work:
		"<@${authorId}>, ora quando un membro invia `${message}`, il bot **reagirà** con {emoji}",

	// /list-react
	list_react_nothing_found: "Nessun dato trovato, aggiungi qualcosa prima.",
	list_react_embed_msg:
		"Quando qualcuno invia **`${key}`**, io **reagirò** con ${value}\n",

	// /autoreact
	autoreact_embed_title: "Configuración de Reacción Automática",
	autoreact_embed_desc:
		"Cuando se envíe un nuevo mensaje en el canal especificado, el bot reaccionará con los emojis especificados.",
	autoreact_embed_autofields_value: "Reacción: ${reaction}",
	autoreact_embed_autofields_none_value:
		"No se ha configurado ninguna reacción automática.",
	autoreact_embed_footer:
		"Página ${currentPage} de ${totalPage} • Total de Reacciones: ${totalReact}",
	autoreact_btn_add_name: "Agregar canal",
	autoreact_btn_remove_name: "Eliminar canal",
	autoreact_max_25:
		"Se pueden configurar un máximo de 25 reacciones automáticas.",
	autoreact_menu_add_place: "Selecciona un canal para agregar",
	autoreact_awaiting1_msg:
		"Por favor, selecciona un canal para agregar al módulo de reacciones automáticas.",
	autoreact_modal_title: "Configuración de Reacción Automática",
	autoreact_modal_fields1_label: "La reacción (emoji)",
	autoreact_invalid_emoji:
		"Emoji no válido. Por favor, introduce un emoji válido.",
	autoreact_add_command_ok:
		"La configuración de reacción automática ha sido establecida.",
	autoreact_remove_not_found:
		"No hay configuraciones de reacciones automáticas establecidas.",
	autoreact_menu_remove_place: "Selecciona un canal para eliminar",
	autoreact_awaiting_remove_msg:
		"Por favor, selecciona un canal para eliminar del módulo de reacciones automáticas.",
	autoreact_remove_command_ok:
		"La configuración de reacción automática para este canal ha sido eliminada.",

	// Member Count commands
	// /membercount

	// /membercount
	membercount_title: "Contadores de miembros",
	membercount_state_on:
		"${emoji_Yes} Contadores activos: ${counterCount}. iHorizon los actualiza cada 5 minutos.",
	membercount_state_off:
		"${emoji_No} Aún no hay contadores: elige uno abajo y luego su canal de voz, o deja que iHorizon lo cree.",
	membercount_counter_member: "Miembros",
	membercount_counter_online: "Miembros conectados",
	membercount_counter_bot: "Bots",
	membercount_counter_voice: "Miembros en voz",
	membercount_counter_boost: "Mejoras",
	membercount_counter_roles: "Roles",
	membercount_counter_channel: "Canales",
	membercount_help_member: "Todos los miembros del servidor, bots incluidos.",
	membercount_help_online: "Miembros conectados, ausentes u ocupados.",
	membercount_help_bot: "Bots del servidor.",
	membercount_help_voice: "Miembros en un canal de voz ahora mismo.",
	membercount_help_boost: "Mejoras del servidor.",
	membercount_help_roles: "Roles del servidor, @everyone incluido.",
	membercount_help_channel: "Canales del servidor, categorías incluidas.",
	membercount_default_member: "Miembros: {MemberCount}",
	membercount_default_online: "Conectados: {OnlineCount}",
	membercount_default_bot: "Bots: {BotCount}",
	membercount_default_voice: "En voz: {VoiceCount}",
	membercount_default_boost: "Mejoras: {BoostCount}",
	membercount_default_roles: "Roles: {RolesCount}",
	membercount_default_channel: "Canales: {ChannelCount}",
	membercount_name_hint:
		"En el nombre del canal, ${placeholder} se convierte en el número.",
	membercount_value_off: "Desactivado",
	membercount_value_gone: "canal eliminado",
	membercount_value_paused: "en pausa",
	membercount_pick_channel: "Canal de voz que muestra este contador",
	membercount_create: "Crear el canal",
	membercount_rename: "Cambiar el nombre",
	membercount_turn_off: "Desactivar",
	membercount_turn_on: "Activar",
	membercount_remove: "Quitar",
	membercount_modal_title: "Nombre del canal del contador",
	membercount_name_missing:
		"${emoji_No} El nombre necesita ${placeholder}: se convierte en el número.",
	membercount_channel_used:
		"${emoji_No} ${channel} ya muestra el contador **${counter}**.",
	membercount_channel_cant:
		"${emoji_No} iHorizon no puede renombrar ${channel}: dale ${permissions} en ese canal.",
	membercount_created:
		"${emoji_Yes} ${channel} creado arriba del servidor. Nadie puede unirse: solo muestra el número.",
	membercount_create_failed:
		"${emoji_No} iHorizon no pudo crear el canal: necesita el permiso Gestionar canales.",
	membercount_saved: "Guardado.",
	membercount_removed:
		"Contador quitado. Su canal se queda: elimínalo en Discord si ya no lo necesitas.",
	membercount_rename_limit:
		"Discord solo deja renombrar un canal dos veces cada 10 minutos: un cambio puede tardar unos minutos en verse.",
	membercount_expired: "Panel cerrado: vuelve a usar `/membercount`",
	membercount_log_title: "Contadores de miembros",
	membercount_log_desc:
		"<@${authorId}> cambió el contador **${counter}** con `/membercount`.",

	// Music commands
	// /p, /loop, /nowplaying, /pause, /resume, /skip, /stop, /queue, /shuffle

	music_library_liked_name: "Canciones que te gustan",
	music_audio_unavailable:
		"🔄 El servidor de música se está reiniciando. Tu música seguirá sola donde estaba en unos segundos, vuelve a intentarlo en un momento.",
	music_requester_only:
		"${emoji_No} Solo quien pidió esta canción, o un gestor del servidor, puede hacer eso.",
	music_manager_only:
		"${emoji_No} Solo un gestor del servidor puede hacer eso.",
	clear_queue_command_own:
		"${emoji_Security} Tus canciones salieron de la cola (${removed}). Las de los demás oyentes se quedan.",
	music_cannot:
		"${emoji_No} ¡Debes estar en el mismo canal de voz que yo para usar este comando!",

	// /p
	p_not_in_voice_channel:
		"¡Debes estar conectado a un canal de voz para usar este comando!",
	p_embed_title: "Sin resultados",
	p_not_allowed:
		"El enlace que ha enviado no es compatible con este bot. Utilice servicios de transmisión de música autorizados como Deezer, Spotify, Soundcloud, etc.",
	p_attachment_too_large:
		"${emoji_No} El archivo adjunto supera el límite de 10MB y no se puede leer.",

	// /loop
	loop_no_queue: "¡No hay ninguna lista de reproducción!",
	loop_command_work: "{mode} | Modo de bucle actualizado",

	// /nowplaying
	nowplaying_no_queue: "No se está reproduciendo nada",
	nowplaying_message_embed_title: "Reproduciendo ahora",
	nowplaying_resume_button: "¡${author} **reanuda** la música!",
	nowplaying_pause_button: "¡${author} **pausa** la música!",
	nowplaying_lyrics_button: "No se encontraron las letras de esta canción",
	nowplaying_stop_buttom: "¡${author} **detiene** la música!",
	nowplaying_header: "Sonando en ${channel}",
	nowplaying_requested_by: "Pedido por ${user}",
	nowplaying_paused: "En pausa",
	nowplaying_live: "Transmisión en directo",
	nowplaying_volume: "Volumen ${volume}%",
	nowplaying_loop_off: "Bucle desactivado",
	nowplaying_loop_track: "Bucle de la canción",
	nowplaying_loop_queue: "Bucle de la cola",
	nowplaying_queue_count: "${count} en la cola",
	nowplaying_up_next: "A continuación: ${track}",
	nowplaying_queue_end: "Última canción de la cola",
	nowplaying_ended: "Esta canción ya no se está reproduciendo.",
	nowplaying_button_pause: "Pausa",
	nowplaying_button_resume: "Reanudar",
	nowplaying_button_skip: "Saltar",
	nowplaying_button_stop: "Detener",
	nowplaying_button_lyrics: "Letra",
	nowplaying_button_open: "Abrir",
	nowplaying_skip_button: "¡${author} **saltó** la canción!",
	nowplaying_loop_button: "${author} cambió el modo de bucle: **${mode}**",

	// /pause
	pause_no_queue: "${emoji_Warning_Icon} - ¡No estás en un canal de voz!",
	pause_nothing_playing: "No hay nada reproduciéndose",
	pause_var_paused: "pausado",
	pause_var_err: "algo salió mal",

	// /resume
	resume_nothing_playing: "No hay nada reproduciéndose",
	resume_command_work: "Reanudado exitosamente",

	// /skip
	skip_not_in_voice_channel:
		"${emoji_Warning_Icon} - ¡No estás en un canal de voz!",
	skip_nothing_playing: "No hay nada reproduciéndose",
	skip_command_work: "Saltado {queue}",

	// /stop
	stop_nothing_playing: "nada se está reproduciendo",
	stop_command_work: "Lista de reproducción detenida",

	// /queue
	queue_iam_not_voicec: "No estoy en un canal de voz",
	queue_no_queue: "No hay ninguna cola",
	queue_title: "Cola",
	queue_time_left: "quedan ${duration}",
	queue_now_playing: "Reproduciendo",
	queue_up_next: "A continuación",
	queue_page: "Página ${page}/${pages}",
	queue_button_shuffle: "Mezclar",
	queue_button_refresh: "Actualizar",
	queue_jump_placeholder: "Saltar a una canción…",
	queue_shuffled: "¡${author} **mezcló** la cola!",
	queue_jumped: "¡${author} saltó a ${track}!",

	// /shuffle
	shuffle_no_queue: "No estoy en un canal de voz",
	shuffle_no_enought:
		"No hay suficientes canciones en la cola para **mezclar**",
	shuffle_command_work: "He **mezclado** la cola",

	// /music history
	history_no_entries: "No hay ninguna entrada en esta competencia.",
	history_title: "Escuchado recientemente en ${guild}",
	history_summary:
		"${count} canciones, ${duration} de música en los últimos 30 días",
	history_top_artist:
		"Artista más escuchado: **${artist}** (${count} reproducciones)",
	history_top_listener: "Más peticiones: ${user} (${count})",
	history_legacy_note:
		"Registrado antes de que se guardaran los detalles de las canciones:",
	history_page: "Página ${page} de ${pages}",
	history_kept: "Se guarda 30 días",
	history_button_previous: "Anterior",
	history_button_next: "Siguiente",
	history_button_export: "Exportar",
	history_button_clear: "Vaciar",
	history_clear_confirm:
		"${emoji} ¿Vaciar todo el historial musical de este servidor? No se puede deshacer.",
	history_button_confirm_clear: "Vaciar historial",
	history_button_cancel: "Cancelar",
	history_cleared: "${emoji} Se vació el historial musical de este servidor.",
	history_clear_forbidden:
		"${emoji} Necesitas el permiso Gestionar servidor para vaciar el historial.",
	history_not_yours:
		"${emoji} Estos botones son de quien abrió este historial. Usa /music history para tener el tuyo.",
	history_export_ready:
		"${emoji} El historial completo, del más reciente al más antiguo:",

	// /music lyrics
	lyrics_embed_title_unknown: "Título desconocido",
	lyrics_embed_author_name_unknown: "Autor desconocido",
	lyrics_not_found: "No se encontraron letras",

	// /music clear-queue
	clear_queue_command_ok:
		"${emoji_Security} | La cola de música de este servidor de Discord ha sido vaciada.",

	// /music trackinfo
	music_lyrics: "Letras",

	music_volume_command_ok:
		"${emoji_Yes} **volumen establecido en** `${query}`%",
	music_volume_default_saved:
		"${emoji_Yes} **Volumen predeterminado establecido en** `${query}`% — se aplica a las próximas pistas.",

	// /music dj
	music_dj_panel_title: "Rol DJ",
	music_dj_panel_desc:
		"Elige un rol DJ y luego selecciona qué acciones de música pueden controlar sus miembros, incluso cuando no hayan añadido ellos la pista a la cola. Los gestores del servidor siempre mantienen el control total.",
	music_dj_select_role: "Elige el rol DJ",
	music_dj_field_role: "Rol DJ",
	music_dj_no_role: "ninguno — elige uno abajo",
	music_dj_field_allowed: "Acciones permitidas",
	music_dj_none: "ninguna todavía",
	music_dj_action_skip: "Saltar",
	music_dj_action_previous: "Anterior",
	music_dj_action_pause: "Pausar / reanudar",
	music_dj_action_stop: "Detener",
	music_dj_action_shuffle: "Mezclar",
	music_dj_action_loop: "Bucle",
	music_dj_action_volume: "Volumen",
	music_dj_action_skipTo: "Ir a una pista",
	music_dj_action_clear: "Vaciar la cola",
	music_dj_action_removeOthers: "Quitar pistas de otros",

	// /music apo
	music_apo_download_failed:
		"${emoji_No} | No se pudo descargar el archivo, inténtalo de nuevo.",
	music_apo_no_node:
		"${emoji_No} | No hay ningún nodo de audio conectado ahora mismo.",
	music_apo_unsupported:
		"${emoji_No} | Este nodo de audio no admite filtros APO (necesita Wavyzon con el plugin `apo`).",
	music_apo_invalid:
		"${emoji_No} | El nodo de audio rechazó esta configuración: `${error}`",
	music_apo_warnings: "Líneas omitidas (${count}):",

	// Giveaway commands
	// /end, /start, /reroll

	// /end
	end_not_admin:
		"Debe tener permisos para administrar mensajes para finalizar este sorteo.",
	end_not_find_giveaway: "No se pudo encontrar un sorteo para `${gw}`.",
	end_confirmation_message:
		"El sorteo terminará en menos de (${timeEstimate}) segundos...",
	end_logs_embed_title: "Registros de sorteo",
	end_logs_embed_description:
		"<@${authorId}> finalizó sorteos con este ID: ${messageId}",
	end_command_error: "¡Este sorteo ya ha finalizado!",

	// /start
	start_not_perm:
		"Debes tener permisos para gestionar mensajes para iniciar un sorteo.",
	start_is_not_valid: "¡Debes especificar un número válido de ganadores!",
	start_confirmation_command: "Giveaway started in ${giveawayChannel}!",
	start_logs_embed_title: "Giveaway Logs",
	start_logs_embed_description:
		"<@${authorId}> started a giveways in: ${giveawayChannel}",
	start_time_not_valid:
		"${author}, la duración del sorteo que especificaste no es válida, ¡inténtalo de nuevo!",
	start_invalid_invites_req_value:
		"${emoji_No} | ¡El valor para 'invitaciones' es inválido! Debes especificar un número de invitaciones para entrar al sorteo!",
	start_invalid_messages_req_value:
		"${emoji_No} | ¡El valor para 'mensajes' es inválido! Debes especificar un número de mensajes para entrar al sorteo!",
	start_invalid_roles_req_value:
		"${emoji_No} | ¡El rol para 'roles' no se encuentra! Debes proporcionar una ID de rol para entrar al sorteo!",

	// /reroll
	reroll_not_perm:
		"Debes tener permisos para gestionar mensajes para relanzar este sorteo.",
	reroll_dont_find_giveaway: "Could not find a giveaway for `{args}` .",
	reroll_command_work: "Giveaway relaunched!",
	reroll_logs_embed_title: "Giveaways Logs",
	reroll_logs_embed_description:
		"<@${authorId}> reroll giveaways with this id: ${messageId}",
	reroll_command_error: "Error !",
	reroll_message_unreadable:
		"No puedo leer el mensaje de este sorteo: dame el permiso ${permission} en su canal y vuelve a intentarlo. El sorteo se conserva.",
	reroll_giveaway_not_over: "¡Este sorteo no ha terminado!",

	// /get-all
	gw_getall_embed_title: "Lista de Sorteo(s) para ${guildName}",
	gw_getall_embed_fields:
		"${Channel} [Ver aquí](${MessageURL}) \n**Expira en** ${ExpireIn}",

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
	gw_getdata_embed_fields_time: "Termina en",
	gw_getdata_embed_fields_entriesAmount: "Cantidad de Entradas",
	gw_getdata_embed_fields_winners: "Ganador(es)",
	gw_getdata_embed_fields_value_entriesAmount:
		"**${entries}** (usa `/gw list-entries giveaway-id:${giveawayId}` para más información)",
	gw_getdata_yes: "`Sí`",
	gw_getdata_no: "`No`",
	gw_doesnt_exit: "Los sorteos no son alcanzables o no existen.",

	// /go
	gw_go_panel_title: "Panel de Sorteos",
	gw_go_panel_desc:
		"Prepara tu sorteo a continuación y lánzalo. Usa los menús para editar cada ajuste.",
	gw_go_select_placeholder: "Editar un ajuste",
	gw_go_opt_prize: "Premio",
	gw_go_opt_duration: "Duración",
	gw_go_opt_winners: "Ganadores",
	gw_go_opt_requirement: "Requisito para participar",
	gw_go_opt_image: "Imagen de vista previa",
	gw_go_channel_placeholder: "Canal del sorteo",
	gw_go_launch_buttontitle: "Lanzar",
	gw_go_cancel_buttontitle: "Cancelar",
	gw_go_req_none: "Ninguno",
	gw_go_req_invites: "Invitaciones",
	gw_go_req_messages: "Mensajes",
	gw_go_req_roles: "Roles",
	gw_go_req_value_dsc: "Valor requerido: **${value}**",
	gw_go_started: "¡El sorteo ha comenzado en ${channel}!",
	gw_go_cancelled: "Panel cerrado, no se ha lanzado nada.",
	gw_go_expired: "El panel expiró antes de lanzar el sorteo.",
	gw_go_need_prize:
		"${emoji_No} | Debes establecer un premio antes de lanzar el sorteo!",
	gw_go_need_duration:
		"${emoji_No} | Debes establecer una duración válida antes de lanzar el sorteo!",
	gw_go_need_winners:
		"${emoji_No} | Debes establecer un número de ganadores válido antes de lanzar el sorteo!",
	gw_go_channel_error:
		"${emoji_No} | El canal seleccionado no puede recibir mensajes!",
	gw_go_invalid_image: "${emoji_No} | La URL de la imagen no es válida!",
	gw_go_modal_prize: "Establecer el premio",
	gw_go_modal_prize_label: "Premio",
	gw_go_modal_duration: "Establecer la duración",
	gw_go_modal_duration_label: "Duración (por ejemplo: 2d o 12h30)",
	gw_go_modal_winners: "Establecer el número de ganadores",
	gw_go_modal_winners_label: "Número de ganadores",
	gw_go_modal_req_title: "Requisito para participar",
	gw_go_modal_req_type_label: "Tipo de requisito",
	gw_go_modal_req_value_label: "Valor del requisito (ID de rol o número)",
	gw_go_modal_image: "Establecer la imagen de vista previa",
	gw_go_modal_image_label: "URL de la imagen",
	gw_go_modal_image_help:
		"Da el enlace de una imagen o envía un archivo. Con ambos, se usa el enlace.",
	gw_go_modal_image_file_label: "O envía una imagen",
	gw_go_modal_image_file_desc: "PNG, JPEG, GIF o WebP, 8 MB como máximo",
	gw_go_image_needed:
		"${emoji_No} | ¡Da el enlace de una imagen o envía un archivo!",
	gw_go_invalid_file:
		"${emoji_No} | Este archivo no se puede usar: ¡envía una imagen PNG, JPEG, GIF o WebP de 8 MB como máximo!",
	gw_go_image_file: "Imagen enviada",
	gw_go_opt_remove_image: "Quitar la imagen",
	gw_go_back_button: "Volver a la edición",
	gw_go_back_expires: "Este botón caduca ${time}.",

	gw_card_running: "Sorteo de ${host}",
	gw_card_over: "Sorteo terminado, de ${host}",
	gw_card_ends: "Termina",
	gw_card_ended: "Terminó",
	gw_card_hint: "Pulsa el botón para participar, púlsalo otra vez para salir",

	// /gw config
	gw_config_title: "Aspecto de los sorteos",
	gw_config_desc:
		"Elige el aspecto de los sorteos de este servidor. Un cambio se aplica a los sorteos iniciados después.",
	gw_config_style: "Aspecto",
	gw_config_style_embed: "Embed de iHorizon",
	gw_config_style_embed_dsc: "El aspecto clásico",
	gw_config_style_custom: "Tus embeds",
	gw_config_style_custom_dsc:
		"Embeds creados con /utils embed o en el dashboard",
	gw_config_style_card: "Tarjeta de iHorizon",
	gw_config_style_card_dsc:
		"Tarjeta moderna: imagen grande, datos claros, botones dentro",
	gw_config_running: "Mientras está activo",
	gw_config_ended: "Cuando ha terminado",
	gw_config_no_embed_hint:
		"Aún no hay ningún embed elegido: se usa el embed de iHorizon.",
	gw_config_variables: "Variables",
	gw_config_variables_help:
		"Las menciones y las fechas solo se muestran en la descripción y los campos de un embed.",
	gw_config_button_embeds: "Elegir los embeds",
	gw_config_button_preview_running: "Vista previa: activo",
	gw_config_button_preview_ended: "Vista previa: terminado",
	gw_config_modal_title: "Embeds de los sorteos",
	gw_config_modal_running_label: "Código del embed mientras está activo",
	gw_config_modal_ended_label: "Código del embed cuando ha terminado",
	gw_config_modal_desc: "Vacío: se usa el embed de iHorizon",
	gw_config_embed_not_found:
		"${emoji_No} | ¡No hay ningún embed guardado con el código `${embed_id}`!",
	gw_config_sample_prize: "Discord Nitro (1 mes)",

	// Moderation commands
	// /ban, /kick, /clear, /lock, /unlock, /avatar, /lockall,
	// /unban, /tempmute, /unmute

	// /avatar

	// /ban
	ban_not_permission: "${emoji_No} | No tienes permiso para banear miembros.",
	ban_dont_found_member: "🔍 | No se puede encontrar a este miembro.",
	ban_dont_have_perm_myself:
		"${emoji_No} | No tengo permiso para banear miembros.",
	ban_try_to_ban_yourself: "${emoji_No} | No puedes banearte a ti mismo.",
	ban_attempt_ban_higter_member:
		"${emoji_Stop} No puedes banear a un usuario que tiene un rol más alto que tú...",
	ban_cant_ban_member: "${emoji_No} | No puedo banear a ese miembro.",
	ban_message_to_the_banned_member:
		"Has sido baneado de este servidor: `${guildName}` por la razón: **`${reason}`**",
	ban_command_work: "<@${memberId}> ha sido baneado por <@${authorId}>",
	ban_logs_embed_title: "Registros de baneo",
	ban_logs_embed_description:
		"<@${memberId}> ha sido baneado por <@${authorId}>",

	// Servidor de apelaciones (GUILD.APPEAL): añadido a un MD de baneo, o enviado en un baneo silencioso
	appeal_server_ban_dm:
		"Puedes apelar este baneo en el servidor de apelaciones de este servidor: ${invite}",
	appeal_server_ban_dm_standalone:
		"Has sido baneado de **${guildName}**. Puedes apelar este baneo aquí: ${invite}",
	appeal_server_set:
		"${emoji_Yes} | El servidor de apelaciones ahora es **${guildName}**. Los miembros baneados recibirán una invitación a él antes del baneo.",
	appeal_server_disabled:
		"${emoji_Yes} | El servidor de apelaciones está desactivado. Los miembros baneados ya no recibirán una invitación de apelación.",
	appeal_server_invalid:
		"${emoji_No} | iHorizon no está en ese servidor, o no puede crear una invitación allí. Elige un servidor en el que esté iHorizon.",
	appeal_server_missing_arg:
		"${emoji_No} | Indica el ID del servidor de apelaciones, o `off` para desactivarlo.",

	// /kick
	kick_not_permission:
		"${emoji_No} | No tienes permiso para expulsar miembros.",
	kick_dont_have_permission:
		"${emoji_No} | No tengo permiso para expulsar miembros.",
	kick_attempt_kick_your_self:
		"${emoji_No} | ¡No puedes expulsarte a ti mismo!",
	kick_attempt_kick_higter_member:
		"${emoji_Stop} No puedes expulsar a usuarios con un rol más alto que el tuyo...",
	kick_message_to_the_banned_member:
		"Has sido expulsado de este servidor: **${guildName}** por `${authorUsername}`",
	kick_command_work: "${member} expulsado por ${author}",
	kick_logs_embed_title: "Registros de expulsión",
	kick_logs_embed_description: "${member} expulsado por <@${authorId}>",

	// /clear
	clear_dont_have_permission:
		"${emoji_No} | No tienes permiso para `MANAGE_MESSAGES`.",
	clear_max_message_limit:
		"${emoji_No} | ¡No puedo eliminar más de 99 mensajes a la vez!",
	clear_channel_message_deleted:
		"¡Se han eliminado ${messageCount} mensajes!",
	clear_logs_embed_title: "Registros de eliminación de mensajes",
	clear_logs_button_transcript: "Transcripción",
	clear_logs_embed_description:
		"<@${authorId}> ha eliminado ${messageCount} mensajes en <#${channelId}>",
	clear_command_no_message: "No hay mensajes para borrar en este canal",

	// /lock
	lock_dont_have_permission:
		"${emoji_No} | No tienes permiso para bloquear canales.",
	lock_logs_embed_title: "Registro de Bloqueos",
	lock_logs_embed_description: "<@${authorId}> bloqueó <#${channelId}>",

	// /unlock
	unlock_dont_have_permission:
		"${emoji_No} | No tienes permiso para desbloquear canales.",
	unlock_logs_embed_title: "Registro de Desbloqueos",
	unlock_logs_embed_description: "<@${authorId}> desbloqueó <#${channelId}>",

	// /lockall
	lockall_dont_have_permission:
		"${emoji_No} | No tienes permiso para bloquear todos los canales.",
	lockall_logs_embed_title: "Registro de Bloqueo de Todos los Canales",
	lockall_logs_embed_description: "<@${authorId}> bloqueó todos los canales!",

	// /unlockall
	unlockall_logs_embed_title: "Registro de Desbloqueo de Todos los Canales",
	unlockall_logs_embed_description:
		"<@${authorId}> desbloqueó todos los canales!",

	// /unban
	unban_dont_have_permission:
		"${emoji_No} | No tienes permiso para desbanear miembros.",
	unban_bot_dont_have_permission: "${emoji_No} | No tengo permiso.",
	unban_there_is_nobody_banned:
		"${emoji_No} | **¡No hay nadie baneado de este servidor!**",
	unban_the_member_is_not_banned:
		"${emoji_No} | **¡El ID indicado no está baneado de este servidor!**",
	unban_logs_embed_title: "Registro de Desbaneos",
	unban_logs_embed_description:
		"<@${userID}> ¡Ha sido desbaneado del servidor por <@${authorId}>!",
	unban_reason: "No se proporcionó ninguna razón.",

	// /tempmute
	tempmute_dont_have_permission:
		"${emoji_No} | No tienes permiso para silenciar temporalmente a los miembros.",
	tempmute_i_dont_have_permission: "${emoji_No} | No tengo permiso.",
	tempmute_cannot_mute_yourself:
		"${emoji_No} | ¡No puedes silenciarte a ti mismo!",
	tempmute_already_muted: "¡Este usuario ya está silenciado!",
	tempmute_unmuted_by_time: "<@${tomuteId}> ha sido desilenciado!",
	tempmute_logs_embed_title: "Registros de silencio temporal",
	tempmute_logs_embed_description:
		"<@${authorId}> silenció a <@${tomuteId}> durante ${duration}\n**Razón**: `${reason}`",
	tempmute_reason_create_roles:
		"¡Crea un rol de silencio temporal llamado 'muted'!",
	tempmute_tomute_is_admin:
		"${emoji_No} | El usuario tiene permisos de administrador, no puedo silenciarlo.",
	tempmute_tomute_highest_role_or_same:
		"${emoji_No} | **Mi rol en este servidor es inferior o igual a ${tomute}. No puedo moderar a este miembro.**",
	tempmute_cannot_mute_higher_role:
		"${emoji_No} | **${tomute}'s role is higher than or equal to yours. You cannot timeout this member.**",
	moderation_target_higher_role:
		"${emoji_No} | **El rol de ${member} es superior o igual al tuyo. No puedes hacer esto a este miembro.**",
	tempmute_tomute_max_time_passed:
		"\n-# ${emoji_VC_OpenChat} Discord tiene un límite de 28 días para un mute. He aplicado 28 días.",

	// /temprole
	temprole_dont_have_permission:
		"${emoji_No} | No tienes permiso para añadir roles temporales a los miembros.",
	temprole_i_dont_have_permission: "${emoji_No} | No tengo permiso.",
	temprole_cannot_add_yourself:
		"${emoji_No} | ¡No puedes asignarte un rol temporal a ti mismo!",
	temprole_already_has_role: "¡Este usuario ya tiene este rol temporal!",
	temprole_removed_by_time:
		"¡El rol temporal de <@${tomuteId}> ha sido removido!",
	temprole_logs_embed_title: "Registros de Roles Temporales",
	temprole_logs_embed_description:
		"<@${authorId}> asignó un rol temporal a <@${tomuteId}> por ${duration}\n**Razón**: `${reason}`",
	temprole_tomute_is_admin:
		"${emoji_No} | El usuario tiene permisos de administrador, no puedo asignarle un rol temporal.",
	temprole_tomute_highest_role_or_same:
		"${emoji_No} | **Mi rol en este servidor es inferior o igual al de ${tomute}. No puedo moderar a este miembro.**",
	temprole_tomute_max_time_passed:
		"\n-# ${emoji_VC_OpenChat} El tiempo máximo para un rol temporal es 1 año. He aplicado 1 año.",

	// /unmute
	unmute_dont_have_permission:
		"${emoji_No} | No tienes permiso para desilenciar a los miembros.",
	unmute_attempt_mute_your_self:
		"${emoji_No} | ¡No puedes silenciarte a ti mismo!",
	unmute_i_dont_have_permission: "${emoji_No} | No tengo permiso.",
	unmute_not_muted: "¡Este usuario no está silenciado!",
	unmute_muted_role_doesnt_exist:
		"El rol 'muted' no existe. Por favor, silencia al usuario antes de crear el rol de silencio...",
	unmute_logs_embed_title: "Registros de desilencio",
	unmute_logs_embed_description: "<@${authorId}> desilenció a <@${tomuteId}>",
	unmuteall_no_muted_members: "No se encontraron miembros silenciados.",
	unmuteall_audit_reason: "Desilenciar a todos",
	unmuteall_logs_embed_title: "Registros de desilenciar a todos",
	unmuteall_logs_embed_description:
		"<@${authorId}> desilenció a ${unmuted}/${total} miembros.",

	// /warn
	warn_dont_have_permission:
		"${emoji_No} | No tienes permiso para advertir a un miembro en este servidor de Discord.",

	// /unwarn
	unwarn_cannot_found:
		"${emoji_No} ¡${member} parece no tener ninguna advertencia en mi base de datos!",
	unwarn_cannot_found_id:
		"${emoji_No} ${member} el ID de advertencia que has proporcionado no está en mi base de datos",
	unwarn_logEmbed_title: "Registros de Retiro de Advertencias",
	unwarn_logEmbed_desc: "${author} ha retirado la advertencia de ${member}",
	unwarn_dont_have_permission:
		"${emoji_No} | No tienes permiso para eliminar una advertencia de un miembro en este servidor de Discord.",

	// /clear-allwarns
	clear_allwarns_confirmation_message:
		"**¿Estás realmente seguro de que quieres eliminar todos los datos de advertencias? Esta acción es permanente y no puedes deshacerla.** **¡¡Esta acción es destructiva!!**",
	clear_allwarns_command_ok:
		"Todas las advertencias en este servidor de Discord han sido eliminadas.",

	// /warnlist
	warnlist_no_data:
		"${emoji_No} ¡${member} parece no tener ninguna advertencia en mi base de datos!",
	warnlist_dont_have_permission:
		"${emoji_No} | No tienes permiso para gestionar las advertencias de los miembros en este servidor de Discord.",

	// /baninfo
	baninfo_not_banned: "El usuario no está baneado",
	baninfo_user_not_found: "Usuario no encontrado",
	var_banned_by: "Baneado por",
	var_ban_date: "Fecha del baneo",

	// /borrar-advertencias

	// /tempban
	tempban_dont_have_permission:
		"No tienes permiso para banear temporalmente a los miembros.",
	tempban_i_dont_have_permission:
		"No tengo permiso para banear a los miembros.",
	tempban_cannot_ban_yourself: "¡No puedes banearte a ti mismo!",
	tempban_already_banned: "¡Este usuario ya está temporalmente baneado!",
	tempban_unbanned_by_time: "¡**<@${userId}>** ha sido desbaneado!",
	tempban_logs_embed_title: "Registros de baneo temporal",
	tempban_logs_embed_description:
		"**<@${executorId}>** baneó temporalmente a **<@${userId}>** por **${duration}**\n**Razón**: `${reason}`",
	tempban_user_is_admin:
		"El usuario tiene permisos de administrador, no puedo banearlo.",
	tempban_user_highest_role_or_same:
		"Mi rol en este servidor es inferior o igual al de **${user}**. No puedo moderar a este miembro.",
	tempban_max_time_passed:
		"\n*El tiempo máximo para un baneo temporal es 1 año. He aplicado 1 año.*",
	tempban_user_not_in_guild:
		"Este usuario no está en el servidor pero aun así puede ser baneado.",

	// Backup commands
	// /backup

	// /backup
	backup_wait_please: "⏲ Espera por favor...",
	backup_not_admin:
		":x: | ¡Debes ser un administrador de este servidor para solicitar una copia de seguridad!",
	backup_i_dont_have_permission: "No tengo permiso `ADMINISTRATOR`",
	backup_command_work_on_creation:
		":white_check_mark: Copia de seguridad creada exitosamente.",
	backup_command_work_info_on_creation:
		"¡La copia de seguridad se ha creado! ID: `${id}`!",
	backup_logs_embed_title_on_creation: "Registros de copia de seguridad",
	backup_logs_embed_description_on_creation:
		"<@${authorId}> Crea una copia de seguridad !",
	backup_dont_have_perm_on_load:
		":x: | ¡Debes ser un administrador de este servidor para cargar una copia de seguridad!",
	backup_i_dont_have_perm_on_load: "No tengo permiso `ADMINISTRATOR`",
	backup_unvalid_id_on_load:
		":x: | ¡Debes especificar un ID de copia de seguridad válido!",
	backup_waiting_on_load: "${emoji_Yes} - Cargando...",
	backup_error_on_load:
		":x: | ¡Lo siento, ocurrió un error... Por favor, asegúrate de que tengo permisos de administrador!",
	backup_error_when_fetch_backup_on_load:
		":x: | ¡No se encontró copia de seguridad para ${backupID}!",
	backup_this_is_not_your_backup: "${emoji_No} | ¡Esto no es tu respaldo!",
	backup_backup_doesnt_exist: "ERROR? La copia de seguridad no existe.",
	backup_string_see_v:
		":placard:・Cantidad de categorías: `${categoryCount}`\n:hash:・Cantidad de canales: `${channelCount}`",
	backup_all_of_your_backup: "**Todas tus copias de seguridad:**",
	backup_string_see_another_v:
		":placard:・Cantidad de categorías: `${categoryCount}`\n:hash:・Cantidad de canales: `${channelCount}`",
	backup_load_confirm:
		"${author},\n# ACCIÓN EXTREMADAMENTE PELIGROSA\n# ¿Estás seguro de que quieres cargar esta copia de seguridad?\nEsto reemplazará todos los canales, roles, emojis, baneos, configuraciones... actuales de tu servidor.\n¡ESTA ACCIÓN ES IRREVERSIBLE!",
	backup_not_load:
		"La copia de seguridad no se cargó, la acción se canceló a tu solicitud.",

	// /backup delete
	backup_really_want:
		"${emoji_Warning_Icon} ¿Realmente quieres eliminar esta copia de seguridad?",
	backup_confirm_button: "Sí, eliminar esta copia de seguridad",
	backup_cancel_button: "Cancelar acción",
	backup_embed_title_succefully_deleted:
		"${emoji_Yes} ¡La copia de seguridad se eliminó correctamente!",
	backup_embed_title_cancel_deletion:
		"${emoji_Yes} ¡La copia de seguridad se mantuvo!",
	backup_embed_title_timesup_deletion:
		"${emoji_No} Se acabó el tiempo. ¡La copia de seguridad se mantuvo!",

	// /backup manage
	backup_manage_nique_tes_mort:
		"Acceso denegado. Este comando está reservado para el propietario del servidor.\n# No puedes desactivar la protección de copia de seguridad para comprometer la seguridad del servidor.\n# Cualquier intento de abuso será reportado y bloqueado.",
	backup_manage_admin: "todos los administradores",
	backup_manage_owner: "propietario del servidor",
	backup_manage_command_ok:
		"El módulo de copias de seguridad ha sido actualizado. Ahora, ${allowed_user_string} puede crear o cargar copias de seguridad en este servidor.",
	// /backup panels
	backup_component_settings: "Ajustes del servidor",
	backup_component_settings_desc:
		"Nombre, imágenes, niveles, canales del sistema, pantalla de bienvenida",
	backup_component_roles: "Roles",
	backup_component_roles_desc: "Orden, colores, iconos y permisos",
	backup_component_channels: "Canales",
	backup_component_channels_desc: "Categorías, texto, voz, foros e hilos",
	backup_component_permissions: "Permisos de canales",
	backup_component_permissions_desc:
		"Excepciones de roles y miembros en cada canal",
	backup_component_emojis: "Emojis",
	backup_component_emojis_desc:
		"Todos los emojis personalizados del servidor",
	backup_component_stickers: "Stickers",
	backup_component_stickers_desc:
		"Stickers estáticos y animados del servidor",
	backup_component_bans: "Baneos",
	backup_component_bans_desc: "Usuarios baneados y los motivos",
	backup_component_automod: "Reglas de AutoMod",
	backup_component_automod_desc:
		"Las reglas de moderación nativas de Discord",
	backup_component_events: "Eventos",
	backup_component_events_desc: "Eventos programados del servidor",
	backup_component_messages: "Mensajes",
	backup_component_messages_desc: "Los últimos 20 mensajes de cada canal",
	backup_component_members: "Miembros",
	backup_component_members_desc: "Apodos y roles de los miembros actuales",
	backup_select_placeholder: "Elige qué incluir",
	backup_usage: "${count}/${max} copias de seguridad usadas",
	backup_limit_reached:
		"Has alcanzado el límite de **${max} copias de seguridad**. Elimina una con `/backup delete` primero.",
	backup_busy:
		"Ya hay una operación de copia de seguridad en curso, inténtalo de nuevo en un momento.",
	backup_panel_expired:
		"Este panel ha caducado, vuelve a ejecutar el comando.",
	backup_btn_create: "Crear la copia de seguridad",
	backup_btn_all: "Seleccionar todo",
	backup_btn_load: "Borrar y restaurar",
	backup_btn_schedule_save: "Guardar la programación",
	backup_btn_schedule_disable: "Desactivar",
	backup_create_title: "Nueva copia de seguridad",
	backup_create_desc: "Elige qué guardar de **${guildName}**.",
	backup_create_progress:
		"${emoji} Creando la copia de seguridad, esto puede tardar un poco...",
	backup_create_cancelled: "Copia de seguridad cancelada.",
	backup_create_failed:
		"No se pudo guardar la copia de seguridad. No se ha añadido nada a tu lista.",
	backup_created_title: "Copia de seguridad creada",
	backup_created_desc:
		"El ID de tu copia de seguridad es `${id}`. Úsalo con `/backup load`.",
	backup_created_partial:
		"**No se pudo guardar, por lo que no se restaurará:** ${parts}",
	backup_load_title: "Restaurar una copia de seguridad",
	backup_load_desc:
		"Copia de seguridad de **${guildName}**, realizada el ${date}.",
	backup_load_warning:
		"**Esta acción es irreversible.** Todo lo seleccionado se elimina de este servidor y luego se restaura. Los roles se buscan por nombre y se actualizan, así que los miembros los conservan; los que no están en la copia de seguridad solo se eliminan si también se restauran los canales.",
	backup_load_progress:
		"${emoji} Restaurando, esto puede tardar varios minutos...",
	backup_load_done_title: "Copia de seguridad restaurada",
	backup_load_done_desc: "**${guildName}** ha sido restaurado.",
	backup_load_report_line: "${emoji} **${label}**: ${okCount} restaurados",
	backup_load_report_failed: "(${failedCount} fallidos)",
	backup_list_title: "Tus copias de seguridad",
	backup_list_empty:
		"Todavía no tienes ninguna copia de seguridad. Crea una con `/backup create`.",
	backup_list_entry:
		"**${guildName}** · ${mode} · ${date}\n`${id}`\n${categoryCount} categorías, ${channelCount} canales",
	backup_list_manual: "Manual",
	backup_list_auto: "Automática",
	backup_delete_title: "¿Eliminar esta copia de seguridad?",
	backup_delete_desc:
		"**${guildName}** `${id}`\n${categoryCount} categorías, ${channelCount} canales",
	backup_delete_done: "La copia de seguridad se ha eliminado.",
	backup_delete_cancelled: "La copia de seguridad se ha conservado.",
	backup_schedule_title: "Copias de seguridad automáticas",
	backup_schedule_desc:
		"Se guardan en tu cuenta y cuentan para tu límite. Solo se conservan las últimas ${maxAuto} copias de seguridad automáticas de este servidor.",
	backup_schedule_owner_only:
		"Solo el propietario del servidor puede programar copias de seguridad automáticas.",
	backup_schedule_status_on:
		"Activo: **${frequency}**, próxima copia de seguridad ${next}",
	backup_schedule_status_off:
		"No hay ninguna copia de seguridad automática programada.",
	backup_schedule_frequency_placeholder: "Elige la frecuencia",
	backup_frequency_1d: "Todos los días",
	backup_frequency_3d: "Cada 3 días",
	backup_frequency_1w: "Cada semana",
	backup_frequency_2w: "Cada 2 semanas",
	backup_frequency_1m: "Cada mes",
	backup_frequency_3m: "Cada 3 meses",
	backup_frequency_6m: "Cada 6 meses",
	backup_frequency_12m: "Cada año",
	backup_schedule_dm_limit:
		"Se ha omitido la copia de seguridad automática de **${guildName}**: has alcanzado el límite de ${max} copias de seguridad. Elimina una con `/backup delete`.",
	backup_schedule_dm_failed:
		"La copia de seguridad automática de **${guildName}** ha fallado. Se volverá a intentar en la próxima hora programada.",

	// Role Reactions
	// /reactionroles

	// /reactionroles
	reactionroles_dont_admin_added:
		":x: | ¡Debes ser un administrador de este servidor para solicitar este comando!",
	reactionroles_embed_message_description_added:
		"__¿Cómo usar?__\n/rolesreaction add `<id de mensaje>` `<reacción>` `<id de rol>`\n/rolesreaction remove `<id de mensaje>` `<reacción>`\n/rolesreaction list `<id de mensaje>`",
	reactionroles_missing_reaction_added:
		"Falta el argumento: emoji de reacción",
	reactionroles_invalid_emote_format_added:
		"${emoji_No} | ¡No puedes enviarme un `CUSTOM_EMOJI` en formato `<::xxx>`! ¡Solo necesito su ID!",
	reactionroles_logs_embed_title_added: "Registros de ReactionRoles",
	reactionroles_logs_embed_description_added:
		"<@${authorId}> ha configurado un rol de reacción: Mensaje: `${messagei}` | Reacción: `${reaction}` | Rol: ${role}",
	reactionroles_command_work_added:
		"${reaction} se ha agregado al mensaje de ${messagei} para dar el rol de ${role}",
	reactionroles_missing_remove: "Falta el argumento: emoji de reacción",
	reactionroles_missing_reaction_remove:
		"¡No se encontraron roles de reacción en mi base de datos!",
	reactionroles_cant_fetched_reaction_remove:
		"¡No se puede obtener la reacción seleccionada en este mensaje!",
	reactionroles_logs_embed_title_remove: "Registros de ReactionRoles",
	reactionroles_logs_embed_description_remove:
		"<@${authorId}> ha eliminado un rol de reacción: Mensaje: `${messagei}` | Reacción: `${reaction}`",
	reactionroles_command_work_remove:
		"${reaction} se ha eliminado del mensaje de ${messagei}",
	reactionroles_dont_message_found:
		"No puedo obtener el mensaje con el ID de tu mensaje actual, o el emoji que seleccionaste no está en un servidor donde yo esté!",

	// /buttonreaction
	buttonreaction_logs_embed_title_added: "Registros de ButtonReaction",
	buttonreaction_logs_embed_description_added:
		"<@${authorId}> estableció una reacción con el botón: Mensaje: `${messagei}` | Reacción: `${reaction}` | Rol: ${role}",
	buttonreaction_dont_message_found:
		"No se puede agregar este botón, ¡los roles parecen estar ya configurados en uno de los botones existentes!",
	buttonreaction_roles_not_found:
		"Faltan argumentos: ¡No has especificado los roles a establecer!",
	buttonreaction_message_other_user_error:
		"En Discord, el bot no puede modificar los componentes de un mensaje de otro usuario. Necesitas elegir un mensaje enviado por mí. Consejo: ¡Haz `/utils embed` para crear tu propio embed hermoso!",

	// /roleselect
	roleselect_invalid_message_id:
		"ID de mensaje no válido proporcionado. Por favor, proporcione un ID de mensaje válido.",
	roleselect_message_not_found:
		"Mensaje no encontrado en el canal especificado.",
	roleselect_default_placeholder: "Selecciona roles configurados",
	roleselect_menu1_placeholder: "Elige una acción",
	roleselect_menu1_add: "Agregar opción de rol",
	roleselect_menu1_remove: "Eliminar opción de rol",
	roleselect_menu1_change_placeholder:
		"Cambiar marcador de posición del menú",
	roleselect_menu1_save: "Guardar y aplicar configuración",
	roleselect_menu1_cancel: "Cancelar",
	roleselect_menu1_embed_title: "Configuración de selección de roles",
	roleselect_menu1_embed_description:
		"Cuando el usuario selecciona campos en el menú, recibirá el rol especificado.",
	roleselect_modal1_title: "Agregar opción de rol",
	roleselect_modal1_fields1_label: "Emoji",
	roleselect_modal1_fields1_placeholder:
		"Selecciona un emoji para esta opción de rol (opcional)",
	roleselect_modal1_fields2_label: "Título de la opción",
	roleselect_modal1_fields2_placeholder: "Título corto para la opción de rol",
	roleselect_modal1_fields3_label: "Descripción",
	roleselect_modal1_fields3_placeholder:
		"Describe la opción de rol (opcional)",
	roleselect_awaiting1_msg: "Selecciona un rol para esta opción",
	roleselect_awaiting1_menu_placeholder: "Elige un rol",
	roleselect_role_already_exist: "El rol ya existe en la configuración.",
	roleselect_no_role_found: "No hay opciones de rol para eliminar.",
	roleselect_all_role_removed:
		"Todas las opciones de rol han sido eliminadas.",
	roleselect_last_role_removed: "Última opción de rol eliminada con éxito.",
	roleselect_save_command_ok:
		"¡Configuración de selección de roles guardada con éxito!",
	roleselect_failed_to_save_config:
		"Error al guardar la configuración. Por favor, inténtalo de nuevo.",
	roleselect_canceled_command_ok:
		"Configuración de selección de roles cancelada.",
	roleselect_modal2_title: "Marcador de posición del menú",
	roleselect_modal2_label: "Marcador de posición",
	roleselect_modal2_placeholder: "Marcador de posición del menú de selección",

	// New feature commands
	// /punishpub, /report, /support

	// /punishpub
	punishpub_not_admin:
		":x: | ¡Debe ser un administrador de este servidor para solicitar este comando!",
	punishpub_too_hight_enable:
		"¡El monto es demasiado alto! ¡No se recomienda!",
	punishpub_negative_number_enable: "¡No puede escribir números negativos!",
	punishpub_zero_number_enable: "¡El número 0 no es posible!",
	punishpub_confirmation_message_enable:
		"¡Ha habilitado con éxito PunishPub con un recuento máximo de banderas de **${amount}** y un castigo de **${punishement}**!",
	punishpub_logs_embed_title: "Registros de PunishPub",
	punishpub_logs_embed_description:
		"<@${authorId}> ha activado PunishPub con un recuento máximo de banderas de ${amount} y un castigo de ${punishement} ¡en este servidor!",
	punishpub_confirmation_disable: "Ha deshabilitado correctamente PunishPub",
	punishpub_logs_embed_title_disable: "Registros de PunishPub",
	punishpub_logs_embed_description_disable:
		"<@${authorId}> ha desactivado PunishPub en este servidor!",

	// /report
	report_cooldown_command:
		"Lo siento, debes esperar **${time}** antes de ejecutar este comando.",
	report_owner_need:
		":x: | ¡Debe ser el propietario del servidor para poder ejecutar este comando!",
	report_specify: "Por favor, especifique el error. ¡Haz una buena oración!",
	report_command_work: "¡Gracias por enviar un error!",

	// /support
	support_not_admin:
		":x: | ¡Debe ser un administrador de este servidor para solicitar este comando!",
	support_card_on_title: "Rol de apoyo activado",
	support_card_on_desc:
		"Los miembros que cumplen la condición reciben ${role} y lo pierden cuando dejan de cumplirla.",
	support_card_condition: "Condición",
	support_card_keyword: "Buscado en el estado",
	support_card_role: "Rol",
	support_card_cond_bio: "El estado personalizado contiene la palabra clave",
	support_card_cond_tag: "Llevan la etiqueta del servidor",
	support_card_cond_both:
		"La palabra clave en el estado **y** la etiqueta del servidor",
	support_card_cond_either:
		"La palabra clave en el estado **o** la etiqueta del servidor",
	support_card_no_keyword:
		"Sin palabra clave ni invitación personalizada en este servidor: nadie puede cumplir la condición del estado. Vuelve a usar el comando con una palabra clave.",
	support_card_footer:
		"Los miembros conectados que ya cumplen la condición lo reciben ahora; después sigue cada cambio de estado.",
	support_card_footer_tag:
		"Los miembros que ya llevan la etiqueta lo reciben ahora, conectados o no; después sigue cada vez que alguien se pone la etiqueta, se la quita o la oculta.",
	support_card_footer_mixed:
		"Los miembros que ya cumplen la condición lo reciben ahora; después sigue cada cambio de estado y de etiqueta. Un estado solo se puede leer mientras el miembro está conectado.",
	support_card_off_title: "Rol de apoyo desactivado",
	support_card_off_desc:
		"Nadie recibirá el rol. Quienes lo tienen lo conservan.",
	support_command_not_role: ":x: | ¡No ha especificado el rol!",
	support_command_not_type:
		":x: | No especificaste el tipo de soporte que quieres en el perfil del usuario (bio = la biografía, ej. enlace del servidor; tag = la etiqueta del servidor)!",
	support_command_guild_not_have_tag:
		":x: | El servidor no tiene etiquetas actualmente.",

	// /setserverlang

	newsletter_dm_title: "iHorizon {version} - Release Notes",
	newsletter_dm_body:
		"Hola {owner},\n\nUna nueva versión mayor de iHorizon ha sido desplegada.\n\n**Versión**: {version}\n**Release**: {releaseUrl}\n\nEl changelog completo se adjunta como PDF.\n\n¿Necesitas ayuda? Únete a nuestro servidor de soporte: https://discord.gg/ihorizon\n-# Usa +updates para gestionar tu suscripción o el botón de abajo para cancelar.",
	newsletter_btn_unsubscribe: "Unsubscribe from newsletter",
	newsletter_btn_subscribe: "Subscribe to newsletter",
	newsletter_not_owner:
		"Ahah, me alegra saber que te intereso lo suficiente como para querer ver los cambios de mi código en tiempo real :3\n\n**Pero oye, primero tienes que añadirme a un servidor de Discord:**\n\n<https://discord.com/oauth2/authorize?client_id=${clientId}>\n**Así te mantendré al día.**\n\n> Otra alternativa: puedes unirte a discord.gg/ihorizon. Mis fundadoras hacen ping con el changelog en cada actualización. Tú decides :3",
	newsletter_toggle_enabled: "Newsletter notifications enabled.",
	newsletter_toggle_disabled: "Newsletter notifications disabled.",
	setserverlang_not_admin:
		":x: | ¡Debe ser un administrador de este servidor para solicitar este comando!",
	setserverlang_logs_embed_title_on_enable: "Registros de SetServerLang",
	setserverlang_logs_embed_description_on_enable:
		"<@${authorId}> ha establecido el idioma de iHorizon en **${type}**!",
	setserverlang_already: "¡Ya estoy en este idioma!",
	setserverlang_command_work_enable: "Mi idioma ahora es **${type}**",
	setserverlang_panel_title: "Selección de idioma",
	setserverlang_panel_description:
		"Selecciona el idioma que quieres que iHorizon use en este servidor.",
	setserverlang_panel_current: "Idioma actual",
	setserverlang_panel_select: "Elige un idioma...",
	setserverlang_panel_saved: "El idioma ha sido cambiado con éxito!",
	setserverlang_command_error_enable: "¡error!",

	// /embed
	embed_placeholder_string_select_menu_builder: "¿Qué quieres hacer?",
	embed_placeholder_option_copy_embed: "Copiar un embed",
	embed_placeholder_option_edit_title: "Editar el título",
	embed_placeholder_option_delete_title: "Eliminar el título",
	embed_placeholder_option_edit_description: "Editar la descripción",
	embed_placeholder_option_delete_description: "Eliminar la descripción",
	embed_placeholder_option_edit_author: "Editar el autor",
	embed_placeholder_option_delete_author: "Eliminar el autor",
	embed_placeholde_option_change_footer_image:
		"Cambiar el icono del pie de página",
	embed_placeholder_option_edit_footer: "Editar el pie de página",
	embed_placeholder_option_delete_footer: "Eliminar el pie de página",
	embed_placeholder_option_edit_thumbnail: "Editar la miniatura",
	embed_placeholder_option_edit_image: "Editar la imagen",
	embed_placeholder_option_edit_titleurl: "Editar la URL del título",
	embed_placeholder_option_edit_color: "Editar el color",
	embed_placeholder_option_delete_color: "Eliminar el color",
	embed_btn_save: "Guardar Embed",
	embed_btn_send: "Enviar Embed",
	embed_btn_cancel: "Cancelar",
	embed_interaction_not_for_you: "Esta interacción no es para ti",
	embed_first_message: "¿Qué deseas hacer?",
	embed_save_message:
		"<@${authorId}>, **¡Has decidido guardar la configuración del Embed!**```ID del Embed: ${embedId}```",
	embed_cancel_message:
		"<@${authorId}>, **¡Has decidido abandonar la configuración del Embed!**",
	embed_send_message:
		"<@${authorId}>, **¿En qué canal debo enviar este embed?**",
	embed_timeout_getbtn:
		"<@${authorId}>, **Has tardado demasiado en responder, ¡cancelo la operación en curso!**",
	embed_choose_0:
		"Envía el enlace del mensaje cuyo embed quieres copiar (clic derecho en el mensaje, Copiar enlace del mensaje).",
	embed_choose_1: "¿Qué título deseas incluir en tu Embed?",
	embed_choose_2: "¡Se ha eliminado correctamente el título del Embed!",
	embed_choose_3: "¿Qué descripción deseas incluir en tu Embed?",
	embed_choose_4: "¡Se ha eliminado correctamente la descripción del Embed!",
	embed_choose_5: "¿Qué autor deseas incluir en tu Embed?",
	embed_choose_6: "¡Se ha eliminado correctamente el autor del Embed!",
	embed_choose_7: "¿Qué pie de página deseas incluir en tu Embed?",
	embed_choose_7bis:
		"¿Qué icono de pie de página quieres incluir en tu embed?",
	embed_choose_8:
		"¡Se ha eliminado correctamente el pie de página del Embed!",
	embed_choose_9: "¿Qué imagen en miniatura deseas incluir en tu Embed?",
	embed_choose_10: "¿Qué imagen deseas incluir en tu Embed?",
	embed_choose_11: "¿Qué URL de título deseas incluir en tu Embed?",
	embed_choose_12:
		"¿Qué color deseas incluir en tu Embed? **www.color-hex.com**",
	embed_choose_12_error:
		"${emoji_No} | ¡Color inválido! Por favor, verifica **www.color-hex.com**",
	embed_choose_13: "¡Se ha eliminado correctamente el color del Embed!",
	embed_send_embed_work:
		"<@${authorId}>, **Has enviado con éxito el Embed al canal <#${messageContent}>!**",
	embed_copy_bad_guild_msg:
		"La guild donde está el mensaje no es la misma que ${guildName}",
	embed_copy_bad_channel_msg:
		"¡El canal donde está el mensaje es inalcanzable!",
	embed_copy_bad_message_msg: "¡El mensaje es inalcanzable!",
	embed_copy_bad_embed_message_msg: "¡El mensaje no tiene un embed!",
	embed_copy_bad_url_msg:
		"URL inválida, por favor intente nuevamente. El formato correcto es: https://discord.com/channels/${messageGuildId}/${channelId}/${id}",
	embed_btn_replace: "Reemplazar embed",
	embed_replace_question_msg:
		"¿Cuál es la nueva URL del mensaje donde se debe reemplazar el embed?",
	embed_replace_message:
		"{user}, el nuevo embed ha reemplazado el embed de {messageUrl}",

	// /rolesaver
	rolesaver_embed_title: "Módulo RoleSaver",
	rolesaver_embed_desc:
		"Cuando los miembros de la guild abandonan el servidor, sus roles se guardan en la base de datos. Ahora, cuando se reincorporan, iHorizon les devuelve sus roles.",
	rolesaver_embed_fields_1_name: "Habilitar",
	rolesaver_embed_fields_2_name: "Roles de administrador reestablecidos",
	rolesaver_embed_fields_3_name: "Tiempo de espera",
	rolesaver_on_off_already_set: "¡El módulo ya está deshabilitado!",
	rolesaver_on_off_embed_title: "Módulo RoleSaver",
	rolesaver_on_off_embed_desc:
		"Cuando los miembros de la guild abandonan el servidor, sus roles no se guardan en la base de datos. Ahora, iHorizon ya no restaura los roles antiguos a los miembros cuando regresan al servidor.",
	rolesaver_on_off_embed_fields_1_name: "Habilitar",

	// /nigthmode
	var_nm_role_app_dont_exist:
		"${emoji_Warning_Icon} El bot no tiene rol de aplicación. Por favor, vuelva a añadir el bot correctamente.\n",
	var_nm_role_app_not_high:
		"${emoji_Warning_Icon} El bot no es el rol más alto. Por favor, póngalo en la parte superior.\n",
	var_nm_role_app_not_admin:
		"${emoji_Warning_Icon} El rol del bot no tiene permisos de administrador.\n",
	var_nm_end_main: "El modo nocturno termina.\n\n",
	var_nm_start_main: "El modo nocturno está a punto de comenzar.\n\n",
	var_nm_edited_roles: "Los siguientes roles han sido modificados:",
	var_nm_running: "del inicio",
	var_nm_stopping: "de la parada",
	var_nm_running2: "comienza",
	var_nm_stopping2: "termina",
	var_nm_title: "Modo nocturno",
	var_nm_ping_embed_title: "El modo nocturno ${type}",
	var_nm_ping_embed_fields_0_name: "Franja horaria",
	var_nm_error_occured:
		"# Ha ocurrido un problema durante ${type} del modo nocturno.\n",
	nightmode_embed_desc:
		"# ⭐️ Modo Nocturno\n> *¿Qué es el modo nocturno?* El modo nocturno es una seguridad **[made by iHorizon](https://bot.ihorizon.org)** que permite desactivar todos los permisos de administrador en un servidor de Discord durante un período determinado.\n> *Por ejemplo, estás en un servidor de Discord con muchos staff, quieres quitar todos los permisos de administrador por la noche para evitar un raid, un snipe de vanity de Discord, etc.*\n> *Estás en el lugar correcto, querido. **iHorizon siempre será la solución.***\n\n---\n",
	nightmode_embed_fields_0_name: "Activar módulo",
	nightmode_embed_fields_1_name: "Notificar al propietario del servidor",
	nightmode_embed_fields_2_name: "¿Degradar los bots?",
	nightmode_embed_fields_3_name: "Bot en lista blanca",
	nightmode_embed_fields_4_name: "Franja horaria",
	nightmode_select_placeholder: "Configurar el modo nocturno en el servidor.",
	nightmode_select_0_label: "Activar modo nocturno",
	nightmode_select_0_desc: "Activar/Desactivar el modo nocturno.",
	nightmode_select_1_label: "Advertir al propietario del servidor",
	nightmode_select_1_desc:
		"Notificar al propietario del servidor durante la activación/desactivación",
	nightmode_select_2_label: "Configurar la franja horaria del modo nocturno",
	nightmode_select_2_desc:
		"Franja horaria donde los permisos de administrador se quitan automáticamente.",
	nightmode_select_3_label: "Degradar los bots",
	nightmode_select_3_desc: "¿Se deben degradar los bots durante la noche?",
	nightmode_select_4_label: "Cambiar la zona horaria (UTC)",
	nightmode_select_4_desc:
		"Si tienes una hora específica debes ponerla (formato número UTC)",
	nightmode_select1_placeholder:
		"Bot autorizado a ser admin durante la noche",
	nightmode_change_timezone_question:
		"Elige el UTC para tu servidor de Discord",
	nightmode_modal_hours_window_fields0_label:
		"Hora de inicio (ej: 21:30 o 2130)",
	nightmode_modal_hours_window_fields1_label:
		"Hora de fin (ej: 06:15 o 0615)",
	nightmode_modal_hours_window_title:
		"NightMode - Franja horaria (Formato 24h con minutos)",
	nightmode_invalid_hour_morning:
		"${emoji_No} La hora de inicio no es válida. Use el formato: 21:30 o 2130",
	nightmode_invalid_hour_night:
		"${emoji_No} La hora de fin no es válida. Use el formato: 06:15 o 0615",
	nightmode_utc_timezone_on: "zona horaria UTC en",

	// /git lines
	git_lines_avoiding_spam:
		"Lo siento, pero para prevenir el spam, limitamos el número de líneas mostradas a 50",
	git_lines_avoiding_limit:
		"Lo siento pero hay un límite de 2000 caracteres en Discord, así que no pudimos mostrar el fragmento deseado",
	git_lines_work: "✅ Git Lines está ahora habilitado.",
	git_lines_work_disabled: "❌ Git Lines está ahora deshabilitado.",
	git_lines_borred_warning:
		"\n-# ${emoji_VC_OpenChat} ¿Te molesto? ¡Puedes usar `/git lines` para desactivar este módulo!",

	// /counter config
	counter_config_command_action_on:
		"${author}, has configurado el módulo Contador en `Encendido`.\nSi el canal no existe, configúralo con el comando: **/counter channel**.",
	counter_config_command_action_off:
		"${author}, has configurado el módulo Contador en `Apagado`.",

	// /counter channel
	counter_channel_embed_title: "¡Módulo Contador configurado aquí!",
	counter_channel_embed_desc:
		"${author} ha configurado el módulo Contador aquí!\n¡Los usuarios ahora pueden contar en este canal!",
	counter_channel_command_work:
		"${author}, has configurado correctamente el módulo Contador en el canal ${channel}!",
	counter_channel_command_error:
		"${author}, el comando devolvió un error. ¡Por favor verifica que el canal especificado exista y que el módulo Contador esté habilitado!",

	counter_actual_number: "✨ **Número actual:** {number}",

	// Comandos de sugerencia
	// /configurarsugerencia, /sugerir

	// /sugerir aceptar
	suggest_accept_not_admin: "No eres un administrador.",
	suggest_acceptnot_good_channel:
		"¡Este comando debe ejecutarse en el canal del módulo de sugerencias (<#${channel}>)!\n¡Por favor verifica que el módulo de sugerencias no esté desactivado!",
	suggest_accept_not_found_db:
		"La sugerencia no se encontró en mi base de datos.",
	suggest_accept_already_replied: "Esta sugerencia ya ha sido respondida.",
	suggest_accept_embed_fields_to_put:
		"Respuesta de ${authorUsername} (Aceptando)",
	suggest_accept_command_work:
		"Has aceptado la sugerencia.\nhttps://discord.com/channels/${guildId}/${channelId}/${messageId}",
	suggest_accept_command_error:
		"La sugerencia no se encontró en el canal de Discord.",

	// /sugerir denegar
	suggest_deny_not_admin: "No eres un administrador.",
	suggest_deny_not_good_channel:
		"¡Este comando debe ejecutarse en el canal del módulo de sugerencias (<#${channel}>)!\n¡Por favor verifica que el módulo de sugerencias no esté desactivado!",
	suggest_deny_not_found_db:
		"La sugerencia no se encontró en mi base de datos.",
	suggest_deny_already_replied: "Esta sugerencia ya ha sido respondida.",
	suggest_deny_embed_fields_to_put:
		"Respuesta de ${authorUsername} (Denegando)",
	suggest_deny_command_work:
		"Has denegado la sugerencia.\nhttps://discord.com/channels/${guildId}/${channelId}/${messageId}",
	suggest_deny_command_error:
		"La sugerencia no se encontró en el canal de Discord.",

	// /sugerir responder
	suggest_reply_not_admin: "No eres un administrador.",
	suggest_reply_not_good_channel:
		"¡Este comando debe ejecutarse en el canal del módulo de sugerencias (<#${channel}>)!\n¡Por favor verifica que el módulo de sugerencias no esté desactivado!",
	suggest_replynot_found_db:
		"La sugerencia no se encontró en mi base de datos.",
	suggest_reply_already_replied: "Esta sugerencia ya ha sido respondida.",
	suggest_reply_embed_fields_to_put: "Respuesta de ${authorUsername}",
	suggest_reply_command_work:
		"Has enviado una respuesta a la sugerencia.\nhttps://discord.com/channels/${guildId}/${channelId}/${messageId}",
	suggest_reply_command_error:
		"La sugerencia no se encontró en el canal de Discord.",

	// /sugerir eliminar
	suggest_delete_not_delete: "No eres un administrador.",
	suggest_delete_not_good_channel:
		"¡Este comando debe ejecutarse en el canal del módulo de sugerencias (<#${channel}>)!\n¡Por favor verifica que el módulo de sugerencias no esté desactivado!",
	suggest_delete_not_found_db:
		"La sugerencia no se encontró en mi base de datos.",
	suggest_delete_command_work: "Has eliminado la sugerencia.",
	suggest_delete_command_error:
		"La sugerencia no se encontró en el canal de Discord.",

	// /configurarsugerencia desactivar
	// /suggest status
	suggest_not_staff: "No tienes permiso para gestionar las sugerencias.",
	suggest_status_pending: "Pendiente",
	suggest_status_reviewing: "En revisión",
	suggest_status_accepted: "Aceptada",
	suggest_status_planned: "Planificada",
	suggest_status_implemented: "Implementada",
	suggest_status_denied: "Rechazada",
	suggest_notify_status:
		"<@${authorId}>, tu sugerencia ahora está **${status}**.",
	suggest_notify_reply:
		"<@${authorId}>, el staff ha respondido a tu sugerencia.",
	suggest_button_reply: "Responder",
	suggest_modal_title: "Responder a la sugerencia",
	suggest_modal_label: "Tu mensaje",
	suggest_status_command_work:
		"La sugerencia ahora está **${status}**.\nhttps://discord.com/channels/${guildId}/${channelId}/${messageId}",

	// /suggest list
	suggest_list_title: "Sugerencias",
	suggest_list_empty: "No hay sugerencias que mostrar.",
	suggest_list_footer: "${shownCount} de ${totalCount}",

	// /setsuggest staff-role
	setsuggest_staff_role_set:
		"${author}, el rol de staff de sugerencias ahora es ${role}.",
	setsuggest_staff_role_removed:
		"${author}, se ha quitado el rol de staff de sugerencias.",

	setsuggest_disable_not_admin: "No eres un administrador.",
	setsuggest_disable_pw_on:
		"${author}, has habilitado el módulo de sugerencias.",
	setsuggest_disable_pw_off:
		"${author}, has deshabilitado el módulo de sugerencias.",

	// /configurarsugerencia canal
	setsuggest_channel_not_admin: "No eres un administrador.",
	setsuggest_channel_already_set_with_that:
		"${author}, el canal del módulo de sugerencias ya está configurado en ${channel}!",
	setsuggest_channel_embed_title:
		"Se ha establecido el módulo de sugerencias aquí.",
	setsuggest_channel_embed_desc:
		"Ahora, todos los usuarios que tienen permiso para enviar mensajes aquí pueden sugerir simplemente enviando un mensaje.",
	setsuggest_channel_command_work:
		"${author}, has establecido el canal del módulo de sugerencias en ${channel}.",

	// Comando de seguridad
	// /seguridad

	// /seguridad desactivar
	security_disable_not_admin: "¡No eres administrador!",
	security_disable_pw_on: "${author}, ¡has activado el módulo de seguridad!",
	security_disable_pw_off:
		"${author}, ¡has desactivado el módulo de seguridad!",

	// /seguridad rol-a-asignar
	security_role_to_give_not_admin: "¡No eres administrador!",
	security_role_to_give_command_work:
		"${author}, has establecido el rol ${role} para el módulo de seguridad.",

	// /seguridad canal
	security_channel_not_admin: "¡No eres administrador!",
	security_channel_command_work:
		"${author}, has establecido el canal ${channel} para el módulo de seguridad.",

	// /security captcha-mode
	security_captcha_mode_channel:
		"${author}, los captchas ahora se publican en el canal de verificación, a la vista de todos.",
	security_captcha_mode_thread:
		"${author}, cada nuevo miembro recibe ahora su captcha en un hilo privado de ${channel}, eliminado al superarlo o fallarlo.",
	security_captcha_mode_no_channel:
		"Elige primero el canal de verificación con `/security channel`.",
	security_captcha_mode_bot_missing_perms:
		"No puedo abrir hilos privados en ${channel}: me falta ${permissions} allí.",
	security_captcha_mode_members_missing_perms:
		"Los nuevos miembros aún no podrán responder: les falta ${permissions} en ${channel}.",

	// /security captcha-timeout
	security_captcha_timeout_set:
		"${author}, los nuevos miembros ahora tienen ${seconds} segundos para resolver su captcha.",
	security_captcha_timeout_invalid:
		"Elige cuántos segundos dura el captcha, entre 30 y 600.",

	// Comando de Programación
	// /programar

	// /programar
	schedule_menu_placeholder: "¿Qué deseas hacer?",
	schedule_menu_choice_0: "Crear Programación",
	schedule_menu_choice_1: "Eliminar Programación",
	schedule_menu_choice_2: "Eliminar Todas las Programaciones",
	schedule_menu_choice_3: "Listar Todas las Programaciones",
	schedule_modal_title: "Gestor de Programaciones",
	schedule_modal_fields_1_label: "¿El nombre de la Programación?",
	schedule_modal_fields_2_label: "¿La descripción de la Programación?",
	schedule_modal_fields_3_label: "¿Dentro de cuánto? (6d, 2h, 10m, 10s)",
	schedule_modal_fields_3_placeholder: "2h, 1d, 30m",
	schedule_delete_placeholder: "Elige el recordatorio que borrar",
	schedule_delete_pick:
		"Elige en el menú de abajo el recordatorio que quieres borrar.",
	schedule_deleteall_ask:
		"¿Borrar todos tus recordatorios? No se puede deshacer.",
	schedule_delete_not_found:
		"No hay una PROGRAMACIÓN (${arg0}) para este miembro.",
	schedule_delete_title_embed: "Eliminando una Programación (${arg0})",
	schedule_delete_confirm: "¡Programación eliminada!",
	schedule_deleteall_title_embed: "Eliminando todas las Programaciones",
	schedule_deleteall_desc_embed:
		"¡Todas tus Programaciones han sido eliminadas!",
	schedule_deleteall_confirm:
		"¡Todas tus programaciones han sido eliminadas!",
	schedule_deleteall_cancel: "¡La acción `ELIMINAR_TODAS` ha sido cancelada!",
	schedule_list_not_schedule: "No hay una PROGRAMACIÓN para este miembro.",
	schedule_list_title_embed: "Listando todas las Programaciones",
	schedule_list_fields_embed:
		"**Finalizado a**: ${expiresAt}```${title}``````${description}```\n",
	schedule_list_content_message:
		"¡Esta es la lista de todas tus programaciones!",
	schedule_create_title_embed: "Creando una Programación",
	schedule_create_not_number_time:
		"${author}, tu respuesta (el tiempo en el que deseas ser notificado acerca de esta programación) no es un número.",
	schedule_create_limit_reached:
		"${author}, ya tienes ${max} recordatorios. Elimina uno antes de crear otro.",
	schedule_create_embed_fields_name_confirm: "Fecha de Notificación",
	schedule_create_embed_title_confirm:
		"#${scheduleCode} ¡Programación Creada!",
	schedule_create_confirm_msg:
		"${author}, ¡tu programación ha sido creada!\nCódigo: `${scheduleCode}`",

	// Comando PFPS
	// /pfps channel, /pfps config

	// /pfps config
	pfps_config_not_admin:
		":x: No tienes permisos de administrador para ejecutar este comando",
	pfps_config_command_action_on:
		"${author}, has activado el módulo PFPS.\nSi el canal no existe, configúralo con el comando: **/pfps channel**.",
	pfps_config_command_action_off:
		"${author}, has desactivado el módulo PFPS.",

	// /pfps channel
	pfps_channel_not_admin:
		":x: No tienes permisos de administrador para ejecutar este comando",
	pfps_channel_embed_title: "¡Módulo PFPS configurado aquí!",
	pfps_channel_embed_desc:
		"${author} ha configurado el módulo PFPS aquí.\n¡Ahora, cada 30 segundos, iHorizon enviará el avatar de un usuario al azar en esta hermandad!\n¡Haré lo mejor que pueda!",
	pfps_channel_command_work:
		"${author}, has configurado con éxito el módulo PFPS en el canal ${channel} !",
	pfps_channel_command_error:
		"${author}, el comando ha devuelto un error. ¡Verifica que el canal que especificaste existe y que el módulo PFPP está habilitado!",

	// Protection Module
	// /protect, /allowlist add, /allowlist remove, /allowlist show

	// /protect panel
	authorization_actions_not_permited:
		"¡Solo el propietario del servidor puede editar la regla de autorización sobre el módulo de protección!",
	authorization_actions_everyone: "Todos",
	authorization_actions_allowlist: "Miembro(s) de la lista blanca",
	authorization_actions_nobody:
		"Nadie. (Excepto el propietario del servidor)",
	protect_panel_title: "Panel de control de Protect",
	protect_panel_desc:
		"Configura cada regla de protección: actívala o desactívala, elige quién puede omitirla y define la sanción aplicada al miembro responsable.",
	protect_panel_global_label: "Sanción global",
	protect_panel_global_hint: "Se aplica a cada regla sin su propia sanción",
	protect_panel_select_placeholder: "Selecciona una regla para configurar",
	protect_panel_mode_placeholder: "Selecciona quién puede omitir esta regla",
	protect_panel_sanction_placeholder: "Selecciona la sanción a aplicar",
	protect_panel_bypass_label: "Omisión",
	protect_panel_sanction_label: "Sanción",
	protect_panel_rule_help:
		"Cuando se activa esta regla, la acción se deshace automáticamente y la sanción se aplica al miembro responsable.",
	protect_panel_enable_button: "Activar",
	protect_panel_disable_button: "Desactivar",
	protect_panel_all_rules: "Todas las reglas",
	protect_panel_all_rules_desc: "Cambiar todas las reglas a la vez",
	protect_panel_all_status: "${enabledCount}/${ruleCount} reglas activadas",
	protect_panel_all_help:
		"La omisión y la sanción se aplican a todas las reglas activas a la vez.",
	protect_panel_all_mixed: "Variado",
	protect_panel_enable_all_button: "Activar todas",
	protect_panel_disable_all_button: "Desactivar todas",
	protect_panel_all_mode_saved:
		"**${ruleCount}** reglas ahora dejan pasar: **${mode}**.",
	protect_panel_all_sanction_saved:
		"La sanción de **${ruleCount}** reglas es ahora: **${sanction}**.",
	protect_panel_all_enabled:
		"¡**${ruleCount}** reglas están ahora activadas!",
	protect_panel_all_disabled:
		"¡**${ruleCount}** reglas están ahora desactivadas!",
	protect_panel_back_button: "Atrás",
	protect_panel_refresh_button: "Actualizar",
	protect_panel_close_button: "Cerrar panel",
	protect_panel_rule_enabled: "¡La regla **${rule}** ahora está activada!",
	protect_panel_rule_disabled:
		"¡La regla **${rule}** ahora está desactivada!",
	protect_panel_mode_saved:
		"La regla **${rule}** ahora la omiten: **${mode}**.",
	protect_panel_sanction_saved:
		"La sanción de **${rule}** ahora es: **${sanction}**.",
	protect_panel_global_saved: "La sanción global ahora es: **${sanction}**.",
	protect_panel_api_error:
		"No pude aplicar este cambio, asegúrate de que tenga el permiso `Administrador` e inténtalo de nuevo.",
	protect_panel_sanction_global: "Valor global por defecto",
	protect_panel_sanction_cancel: "Solo deshacer las acciones",
	protect_panel_sanction_derank: "Deshacer + Derank",
	protect_panel_sanction_ban: "Deshacer + Ban",
	protect_panel_sanction_kick: "Deshacer + Kick",
	protect_panel_sanction_mute: "Deshacer + Mute (10 min)",
	protect_panel_group_server: "Servidor y webhooks",
	protect_panel_group_channels: "Canales",
	protect_panel_group_roles: "Roles",
	protect_panel_group_members: "Miembros",
	protect_panel_rule_webhook_name: "Webhooks",
	protect_panel_rule_updateguild_name: "Ediciones del servidor",
	protect_panel_rule_createchannel_name: "Creación de canales",
	protect_panel_rule_updatechannel_name: "Ediciones de canales",
	protect_panel_rule_deletechannel_name: "Eliminación de canales",
	protect_panel_rule_createrole_name: "Creación de roles",
	protect_panel_rule_deleterole_name: "Eliminación de roles",
	protect_panel_rule_updaterole_name: "Ediciones de roles",
	protect_panel_rule_updatemember_name: "Ediciones de roles de miembros",
	protect_panel_rule_banmembers_name: "Banear miembros",
	protect_panel_rule_kickmember_name: "Expulsar miembros",
	protect_panel_rule_unbanmembers_name: "Desbanear miembros",
	protect_panel_rule_add_admin_roles_name: "Otorgación de roles admin",
	// /lista blanca mostrar
	allowlist_show_not_permited:
		"¡No tienes permitido usar este comando! ¡Debes estar en la lista blanca!",
	allowlist_show_embed_author: "Lista Blanca",

	// /lista blanca agregar
	allowlist_add_not_permited:
		"¡No estás autorizado para usar este comando! ¡Debes estar en la lista blanca!",
	allowlist_add_not_owner:
		"¡Solo el propietario del servidor puede agregar/eliminar usuarios de la lista blanca!",
	allowlist_add_already_in:
		"¡El miembro que deseas agregar de la lista blanca ya está en ella!",
	allowlist_add_command_work:
		"¡${member} ha sido agregado a la lista blanca!",

	// /lista blanca eliminar
	allowlist_delete_not_permited:
		"¡No estás autorizado para usar este comando! ¡Debes estar en la lista blanca!",
	allowlist_delete_not_owner:
		"¡Solo el propietario del servidor puede agregar/eliminar usuarios de la lista blanca!",
	allowlist_delete_member_unreachable:
		"¡El miembro que deseabas eliminar de la lista blanca no está disponible!",
	allowlist_delete_cant_remove_owner:
		"¡No es posible eliminar al propietario del servidor de la lista blanca!",
	allowlist_delete_isnt_in:
		"¡El miembro que deseas eliminar de la lista blanca no está en ella!",
	allowlist_delete_command_work:
		"¡${member} ha sido eliminado de la lista blanca!",

	// Custom Tag Module
	// /tag create, ... delete, ... edit, ... list, ... info

	tag_name: "Etiqueta",
	tag_embed_created_at: "Creado el",
	tag_embed_last_update: "Última actualización",
	tag_embed_last_updated_by: "Última actualización por",

	// /tag create
	tag_create_not_permited:
		"No tienes permiso para crear una etiqueta.\nNecesitas permisos de administrador o estar en la lista blanca (`tag wlroles-create`).",
	tag_create_not_good_name:
		"El nombre de la etiqueta no debe incluir espacios ni puntos y no debe exceder 16 caracteres.",
	tag_create_command_work: "La etiqueta `${tag_name}` ha sido creada.",
	tag_create_already_exist: "La etiqueta ya existe.",
	tag_create_embed_doesnt_exist: "El embed no existe.",

	// /tag delete
	tag_no_one_found: "¡No hay etiquetas guardadas en este servidor!",
	tag_delete_dnt_exist: "¡La etiqueta `${tag_name}` no existe!",
	tag_delete_command_ok: "La etiqueta `${tag_name}` ha sido eliminada.",

	// /tag info
	tag_doesnt_exist: "¡La etiqueta `${tag_name}` no existe!",

	// /tag wlcreate
	tag_wlcreate_embed_title: "Lista blanca crear - Etiquetas",
	tag_wlcreate_embed_desc:
		"Todos los roles que tienen permitido crear etiquetas.",

	// /tag wluse
	tag_wluse_embed_title: "Lista blanca usar - Etiquetas",
	tag_wluse_embed_desc:
		"Todos los roles que tienen permitido usar etiquetas.",

	// /tag list
	tag_list_no_anything: "¡No hay etiquetas guardadas en este servidor!",

	// /tag use
	tag_use_not_allowed:
		"No tienes permiso para usar la etiqueta `${tag_name}`.\nNecesitas permisos de administrador o puedes pedirle al propietario de la etiqueta <@${createBy}> que te agregue a la lista blanca (`tag wlroles-use`).",
	tag_use_empty:
		"La etiqueta `${tag_name}` está vacía: no tiene texto ni embed.",
	tag_use_command_work: "La etiqueta `${tag_name}` ha sido enviada.",

	// /tag edit
	tag_edit_error_perm:
		"Para modificar la etiqueta, necesitas tener permisos de administrador o ser el propietario de la etiqueta.",
	tag_edit_command_ok:
		"El nombre de la etiqueta actual se ha modificado de **`${current_tag_name}`** a **`${new_tag_name}`**",

	// Módulo TempVoice
	// /texto, /voz, /estado, /personal

	// Interfaz /voz para establecer el canal de texto
	tempvoice_if_text_not_admin:
		"<@${authorId}>, ¡no estás autorizado para usar este comando!",
	tempvoice_if_text_desc_embed:
		"## Interfaz TempVoice\nEsta **interfaz** se puede usar para gestionar canales de voz temporales.\n",
	tempvoice_if_text_fields_value_limit:
		"${emoji_VC_Limit} **Cambiar límite**",
	tempvoice_if_text_fields_value_name: "${emoji_VC_Name} **Cambiar nombre**",
	tempvoice_if_text_fields_value_region:
		"${emoji_VC_Region} **Cambiar región**",
	tempvoice_if_text_fields_value_trust: "${emoji_VC_Trust} **Confiar**",
	tempvoice_if_text_fields_value_untrust:
		"${emoji_VC_Untrust} **Desconfiar**",
	tempvoice_if_text_fields_value_block: "${emoji_VC_Block} **Bloquear**",
	tempvoice_if_text_fields_value_unblock:
		"${emoji_VC_Unblock} **Desbloquear**",
	tempvoice_if_text_fields_value_claim: "${emoji_VC_Claim} **Reclamar**",
	tempvoice_if_text_fields_value_privacy:
		"${emoji_VC_Privacy} **Privacidad**",
	tempvoice_if_text_fields_value_transfer:
		"${emoji_VC_Transfer} **Transferir**",
	tempvoice_if_text_fields_value_delete: "${emoji_VC_Delete} **Eliminar**",

	// Interfaz /voz para establecer el canal de voz
	tempvoice_vc_not_admin:
		"<@${authorId}>, ¡no estás autorizado para usar estos comandos!",

	// Interfaz /voz para establecer el rol de personal
	tempvoice_staff_not_admin:
		"<@${authorId}>, ¡no estás autorizado para usar este comando!",
	tempvoice_staff_desc_embed:
		"## Rol del personal de TempVoice\n¡Los roles aquí ahora pueden entrar en el canal y moderar!\n",

	// Módulo de Confesión
	// /cooldown, /disable, /channel

	// /confession channel
	confession_channel_command_work:
		"El panel de confesiones ha sido enviado a ${channel}",
	confession_channel_log_embed_title: "Módulo SetChannel de Confesión",
	confession_channel_log_embed_desc:
		"${author} ha configurado el canal en ${channel}",

	// /confession cooldown
	confession_coolodwn_command_work:
		"${author}, el tiempo de espera de la confesión ahora es de **${time}**!",
	confession_cooldown_log_embed_title: "Módulo SetCooldown de Confesión",
	confession_cooldown_log_embed_desc:
		"${author} ha establecido el tiempo de espera en `${time}`",

	// /confession disable
	confession_disable_command_work_on:
		"El módulo de confesión ahora está habilitado.",
	confession_disable_command_work_off:
		"El módulo de confesión ahora está deshabilitado.",
	confession_log_embed_title_on_enable: "Habilitar/Deshabilitar Confesión",
	confession_log_embed_desc_on_enable:
		"${author} ha habilitado el módulo de confesión!",
	confession_log_embed_desc_on_disabled:
		"${author} ha deshabilitado el módulo de confesión!",

	// /confession delete
	confession_sent_confirmation:
		"${emoji_Confession_Sent} Tu confesión **#${code}** ha sido publicada.",
	confession_not_found:
		"No se ha encontrado ninguna confesión con el código **#${code}**.",
	confession_delete_command_work:
		"La confesión **#${code}** ha sido eliminada.",
	confession_delete_log_embed_title: "Confesión eliminada",
	confession_delete_log_embed_desc:
		"${author} ha eliminado la confesión **#${code}**",

	// /confession ban
	confession_ban_command_work:
		"El autor de la confesión **#${code}** ya no puede confesarse en este servidor.",
	confession_ban_already:
		"El autor de la confesión **#${code}** ya está baneado.",
	confession_ban_author_expired:
		"Esta confesión es demasiado antigua: su autor se olvida tras 90 días.",
	confession_ban_log_embed_title: "Autor de confesión baneado",
	confession_ban_log_embed_desc:
		"${author} ha baneado al autor de la confesión **#${code}**",
	confession_banned_error:
		"Estás baneado del módulo de confesiones en este servidor.",

	// /confession unban
	confession_unban_command_work:
		"Se ha levantado el baneo vinculado a la confesión **#${code}**.",
	confession_unban_not_found:
		"Ningún baneo está vinculado a la confesión **#${code}**.",
	confession_unban_log_embed_title: "Autor de confesión desbaneado",
	confession_unban_log_embed_desc:
		"${author} ha levantado el baneo vinculado a la confesión **#${code}**",

	// /confession thread
	confession_thread_enabled:
		"A partir de ahora, cuando alguien confiese, creo un hilo de discusión debajo del embed.",
	confession_thread_disabled:
		"No creo un hilo de discusión debajo del embed.",

	// Módulo AntiSpam
	// /antispam manage

	// /antispam manage
	antispam_manage_embed_title: "Configuraciones del Módulo AntiSpam",
	antispam_manage_choices_1_label: "Habilitar módulo",
	antispam_manage_choices_1_desc: "Habilita o deshabilita el módulo antispam",
	antispam_manage_choices_2_label: "Ignorar Bots",
	antispam_manage_choices_2_desc: "Ignorar el spam de bots en el servidor",
	antispam_manage_choices_3_label: "Tipo de castigo",
	antispam_manage_choices_3_desc: "¿Qué tipo de sanción le daré al usuario?",
	antispam_manage_choices_4_label: "Tiempo de castigo",
	antispam_manage_choices_4_desc: "Cuánto tiempo dura la sanción",
	antispam_manage_choices_5_label: "Multiplicador de tiempo de castigo",
	antispam_manage_choices_5_desc:
		"Si la duración de la sanción se multiplica por cada castigo",
	antispam_manage_choices_6_label: "Eliminar mensajes",
	antispam_manage_choices_6_desc: "Eliminar el mensaje de spam",
	antispam_manage_choices_7_label: "Intervalo máximo de mensajes",
	antispam_manage_choices_7_desc:
		"Intervalo máximo entre mensajes para considerarlo como spam",
	antispam_manage_choices_8_label: "Máximo de mensajes duplicados",
	antispam_manage_choices_8_desc:
		"Cantidad máxima de mensajes duplicados antes de la sanción",
	antispam_manage_choices_9_label: "Intervalo máximo entre duplicados",
	antispam_manage_choices_9_desc:
		"El intervalo entre mensajes duplicados para marcar al usuario",
	antispam_manage_choices_10_label: "Máximo de mensajes similares",
	antispam_manage_choices_10_desc:
		"Cantidad máxima de mensajes similares antes de la sanción",
	antispam_manage_choices_12_label: "Umbral antes del castigo",
	antispam_manage_choices_12_desc: "El umbral máximo antes del castigo",
	antispam_manage_select_menu_punish_mute_label: "Silenciar Miembros",
	antispam_manage_modal_title: "Modal AntiSpam",
	antispam_manage_button_label: "Guardar configuración",
	antispam_manage_preset_level1_name: "Modo Relajado",
	antispam_manage_preset_level2_name: "Modo Guardián",
	antispam_manage_preset_level3_name: "Modo de Protección Extrema",
	antispam_manage_button_preset_label: "Cargar preajuste",
	antispam_manage_selectstring_preset_label: "Configuraciones predefinidas",

	// /antispam bypass-roles
	antispan_bypassroles_embed_desc:
		"Todos los roles a continuación pueden omitir el módulo antispam",

	// /antispam bypass-roles
	antispam_manage_ignored_channels_label: "Canales ignorados",
	antispam_ignorechannels_embed_desc:
		"Todos los mensajes enviados en uno de los canales a continuación pueden omitir el módulo antispam.",

	// Stats Module
	// /stats ustats

	// /stats ustats
	header_h1_value: "Estadísticas de mensajes de {author_username}",
	messages_word: "Mensajes",
	voice_activity: "Actividad de voz",
	minutes_word: "Minutos",
	top_voice: "Principales canales de voz",
	top_message: "Principales canales de mensajes",
	var_members: "miembro(s)",

	// Starboard Module
	// lazy

	// /starboard channel
	starboard_channel_command_ok:
		"${emoji_Yes} | **El canal de Starboard ahora está definido como: ${channel}**. Cuando los miembros del servidor reaccionen con '⭐' y el umbral de **`${threshold}`** sea superado, el mensaje se enviará a ${channel}!",

	// /starboard config
	starboard_config_command_ok:
		"${emoji_Yes} | **El módulo Starboard ahora está ${action}**",

	// /starboard threshold
	starboard_threshold_command_ok:
		"${emoji_Yes} | Cuando los miembros del servidor reaccionen con '⭐' y se supere el umbral de **`${amount}`**, el mensaje se enviará al canal especificado!",

	// /starboard create-thread
	starboard_create_thread_command_ok:
		"${emoji_Yes} | Cuando los miembros del servidor reaccionen con '⭐' y se supere el umbral de **`${amount}`**, el mensaje se enviará al canal especificado **`${action}`**",
	starboard_create_thread_yes: "y se creará un hilo de discusión",
	starboard_create_thread_no: "y no se creará un hilo de discusión",

	// /skullboard channel
	skullboard_channel_command_ok:
		"${emoji_Yes} | **El canal de Skullboard ahora está definido como: ${channel}**. Ahora, cuando los miembros del servidor reaccionen con '💀' a los mensajes y se supere el umbral de **`${threshold}`**, el mensaje se enviará a ${channel}!",

	// /skullboard config
	skullboard_config_command_ok:
		"${emoji_Yes} | **El módulo Skullboard ahora está ${action}**",

	// /skullboard threshold
	skullboard_threshold_command_ok:
		"${emoji_Yes} | Ahora, cuando los miembros del servidor reaccionen con '💀' a los mensajes y se supere el umbral de **`${amount}`**, el mensaje se enviará al canal especificado!",

	// /skullboard create-thread
	skullboard_create_thread_command_ok:
		"${emoji_Yes} | Ahora, cuando los miembros del servidor reaccionen con '💀' a los mensajes y se supere el umbral de **`${amount}`**, el mensaje se enviará al canal específico **`${action}`**",

	// Módulo de Notificaciones
	// autor de la notificación, configuración de la notificación

	// /notifier author add
	notifier_author_add_author_doesnt_exist:
		"El autor no existe. Por favor, verifica el ID.",

	// /notifier config channel
	notifier_config_channel_logsEmbed_title: "Módulo del Canal de Notificación",
	notifier_config_channel_logsEmbed_desc:
		"<@${authorId}> ha configurado el módulo del Canal de Notificación en ${channel}",
	notifier_config_message_command_ok:
		"Ahora, cuando un Streamer/YouTuber/Twitcher publique un video, enviaré un mensaje en ${channel}",

	// /notifier config message
	notifier_config_message_helpEmbed_title:
		"Mensaje de Notificación Personalizado",
	notifier_config_message_helpEmbed_desc:
		"{artistAuthor} => El nombre de usuario del Streamer/YouTuber\n{artistLink} => El enlace al canal del Streamer/YouTuber\n{mediaURL} => La URL del video del Streamer/YouTuber",
	notifier_config_message_embed_fields_notifyMessage:
		"Mensaje de Notificación",
	notifier_config_message_awaiting_response:
		"Escribe el mensaje de notificación.",
	notifier_config_message_command_work_on_enable:
		"${emoji_GreenTick} | Mensaje de notificación establecido con éxito.",

	// Módulo de Blogger

	blogger_generateBlogsEmbed_embed_desc:
		"Lista de fuentes RSS configuradas:\n\n",
	blogger_generateBlogsEmbed_embed_title: "📰 Configuración de Blogs RSS",
	blogger_generateConfigurationEmbed_embed_title:
		"📰 Configuración de Blogger",
	blogger_no_rss: "No hay fuentes RSS configuradas.",
	blogger_generateConfigurationEmbed_embed_fields_1_name: "Estado",
	blogger_generateConfigurationEmbed_embed_fields_2_name: "Blogs Totales",
	blogger_unknown_blog: "Blog desconocido",
	blogger_on_new_article_default_message:
		"📰 ¡Nuevo artículo publicado!\n**{articleTitle}** por {articleAuthor}\n{articleLink}",
	blogger_config_status_enabled:
		"✅ El módulo de Blogger ha sido **habilitado**. Se supervisarán las fuentes RSS.",
	blogger_config_status_disabled:
		"❌ El módulo de Blogger ha sido **deshabilitado**. No se supervisarán las fuentes RSS.",
	blogger_config_message_helpEmbed_desc:
		"{articleTitle} => El título del artículo\n{articleAuthor} => El autor del artículo\n{articleLink} => El enlace del artículo\n{blogName} => El nombre del blog",
	blogger_read_article: "Leer artículo",
	blogger_blog_add_invalid_channel:
		"Tipo de canal no válido. Por favor selecciona un canal de texto.",
	blogger_blog_add_success:
		"✅ ¡La fuente RSS **${validationName}** ha sido añadida! Las notificaciones se enviarán a ${channel} (ID: `${blogId}`)",
	blogger_blog_add_invalid_rss:
		"❌ La fuente RSS proporcionada es inválida o inaccesible. Revisa la URL e inténtalo de nuevo.",
	blogger_blog_remove_success:
		"✅ Se ha eliminado la fuente RSS con ID `${blogId}`.",
	blogger_blog_remove_not_found:
		"❌ No se encontró ninguna fuente RSS con este ID.",
	lastfm_module_not_configured:
		"${emoji_No} | El módulo de Last.fm no está configurado en el bot. Define `LASTFM_API_KEY` y `LASTFM_SHARED_SECRET` en el `.env` del bot.",
	lastfm_config_login_required:
		"${emoji_No} | Debes usar `/lastfm login` antes de activar el módulo.",
	lastfm_config_enabled:
		"${emoji_Yes} | El scrobbling de Last.fm ahora está activado para tu cuenta.",
	lastfm_config_disabled:
		"${emoji_Yes} | El scrobbling de Last.fm ahora está desactivado para tu cuenta.",
	lastfm_login_invalid_session:
		"${emoji_No} | Last.fm no devolvió una sesión válida.",
	lastfm_login_success:
		"${emoji_Yes} | Tu cuenta de Last.fm `${username}` ahora está conectada y el scrobbling ha sido activado.",
	lastfm_card_title: "${emoji_LastFM_Logo} Last.fm · ${user}",
	lastfm_status_not_linked:
		"Aún no hay ninguna cuenta de Last.fm enlazada. Enlaza la tuya con `/lastfm login`: cada canción que escuches con iHorizon en un canal de voz se registrará en tu perfil.",
	lastfm_status_now_title: "### ${emoji_Player_Listening} Escuchando",
	lastfm_track_line: "${title} — ${artist}",
	lastfm_status_now_scrobbled: "Registrado en tu perfil.",
	lastfm_status_now_short: "Menos de 30 segundos: Last.fm no lo acepta.",
	lastfm_status_now_paused: "En pausa: el scrobble espera a la música.",
	lastfm_status_now_pending: "Se registrará ${when} si sigues escuchando.",
	lastfm_field_account: "Cuenta",
	lastfm_field_scrobbling: "Scrobbling",
	lastfm_scrobbling_on: "${emoji_Yes} activado",
	lastfm_scrobbling_off: "${emoji_No} desactivado",
	lastfm_field_scrobbles: "Scrobbles",
	lastfm_field_linked: "Enlazada",
	lastfm_status_how:
		"Las canciones que escuchas con iHorizon van a tu perfil al oír la mitad (4 minutos como máximo), desde 30 segundos.",
	lastfm_button_profile: "Perfil de Last.fm",
	lastfm_period_7day: "últimos 7 días",
	lastfm_period_1month: "último mes",
	lastfm_period_3month: "últimos 3 meses",
	lastfm_period_6month: "últimos 6 meses",
	lastfm_period_12month: "último año",
	lastfm_period_overall: "desde siempre",
	lastfm_overview_title: "${emoji_LastFM_Logo} ${name}",
	lastfm_overview_subtitle: "${user} · ${account}",
	lastfm_overview_country: "${emoji_LastFM_Country} ${country}",
	lastfm_overview_since: "registrando desde el ${date}",
	lastfm_field_artists: "Artistas",
	lastfm_field_albums: "Álbumes",
	lastfm_field_tracks: "Canciones",
	lastfm_overview_recent: "### ${emoji_LastFM_Recent} Últimas canciones",
	lastfm_overview_now: "### ${emoji_Player_Listening} Sonando ahora",
	lastfm_overview_private: "Oculto en Last.fm.",
	lastfm_overview_empty: "Nada todavía.",
	lastfm_overview_top_artists: "### ${emoji_Micro} Top artistas · ${period}",
	lastfm_overview_top_tracks:
		"### ${emoji_Player_Playlist} Top canciones · ${period}",
	lastfm_overview_top_albums:
		"### ${emoji_LastFM_Album} Top álbumes · ${period}",
	lastfm_overview_plays: "${count} reproducciones",
	lastfm_overview_not_linked:
		"${user} aún no ha enlazado una cuenta de Last.fm (`/lastfm login`).",
	lastfm_overview_unavailable:
		"${emoji_No} Last.fm no ha respondido: inténtalo de nuevo en un momento.",
	lastfm_api_error_login:
		"${emoji_No} | No se pudo conectar con Last.fm: ${error}",
	lastfm_api_error_nowplaying:
		"${emoji_No} | No se pudo notificar a Last.fm el Now Playing: ${error}",
	lastfm_api_error_scrobble:
		"${emoji_No} | No se pudo hacer scrobble de esta canción: ${error}",
	lastfm_api_error_unknown: "error desconocido",

	// Module AuthRestore
	// role, set, delete, get, force-join

	rc_key_doesnt_exist:
		"${emoji_No} ¡El módulo AuthRestore con la clave: **${secretCode}** no existe!",
	rc_verify: "Verificar",
	rc_card_title: "AuthRestore",
	rc_card_tab_overview: "Resumen",
	rc_card_tab_members: "Miembros",
	rc_card_tab_stats: "Estadísticas",
	rc_card_role: "**Rol tras la verificación**: ${role}",
	rc_card_members:
		"**Miembros verificados**: ${memberCount} (${hereCount} en el servidor)",
	rc_card_key_uses: "**Usos de la clave**: ${useCount}",
	rc_card_created: "**Creado** ${date} por ${author}",
	rc_card_last: "**Última verificación**: ${date}",
	rc_card_key_note:
		"Mantén tu clave en privado: quien la tenga puede ver a tus miembros verificados y llevarlos a su propio servidor.",
	rc_card_members_empty: "Nadie se ha verificado todavía.",
	rc_card_member_verified: "verificado ${date}",
	rc_card_stats_failed:
		"No se pudieron dibujar las estadísticas. Vuelve a intentarlo en un momento.",
	rc_stats_last_30_days: "Últimos 30 días",
	rc_stats_here: "En el servidor",
	rc_card_role_title: "Rol actualizado",
	rc_card_role_changed:
		"Los miembros que se verifiquen a partir de ahora reciben ${role}. Los ya verificados conservan su rol.",
	rc_card_forcejoin_text:
		"Añade a todos los miembros verificados que aún no están en este servidor. Después, tu clave actual se sustituye por una nueva, que recibirás en privado.",
	rc_card_forcejoin_todo: "**Por añadir**: ${addCount}",
	rc_card_forcejoin_added: "**Añadidos**: ${addedCount} / ${addCount}",
	rc_card_forcejoin_running: "Añadiendo a los miembros…",
	rc_card_forcejoin_done: "Listo: se añadieron los miembros contados abajo.",
	rc_card_ready_title: "AuthRestore está listo",
	rc_card_ready_text:
		"Los miembros que pulsen **${verify}** en ${msgLink} e inicien sesión con Discord quedan guardados y reciben ${role}. Con tu clave, `/authrestore force-join` los devuelve a un servidor.",
	rc_card_key: "**Tu clave**: ||${secretCode}||",
	rc_img_created: "creado el ${date} por ${author}",
	rc_img_role: "Rol: ${role}",
	rc_img_trend: "frente a los 30 días anteriores",
	rc_img_summary:
		"${totalCount} en total · máximo de ${peakCount} el ${date}",
	rc_img_empty: "Ninguna verificación en los últimos 30 días",
	rc_img_last: "Última ${date}",
	rc_img_others: "Otros",
	rc_img_average: "${average} al día de media",
	rc_img_since: "desde el ${date}",

	// /verify
	verify_panel_title: "Verificación",
	verify_panel_desc:
		"¡Te damos la bienvenida a **${guild}**! Verifica tu cuenta para tener acceso: pulsa el botón e inicia sesión con Discord.",
	verify_panel_privacy:
		"Tu dirección IP nunca se guarda: solo una huella segura de tu conexión, ilegible y ligada a este servidor, que se conserva ${dayCount} días para detectar cuentas alternativas.",
	verify_panel_button: "Verificar",
	verify_panel_sent:
		"${emoji_Yes} El mensaje con el botón Verificar está en ${channel}.",
	verify_panel_missing: "Aún sin publicar",
	verify_error_no_site:
		"${emoji_No} Este bot no tiene página de verificación: define `VERIFY_URL` en su `.env`.",
	verify_error_channel:
		"${emoji_No} No puedo publicar en ese canal: revisa mis permisos allí.",
	verify_error_not_setup:
		"Elige primero el rol de verificado y activa la verificación con `/verify panel`.",
	verify_setup_title: "Verificación anti-multicuentas",
	verify_setup_on:
		"Activada: los nuevos miembros se verifican con el botón del panel.",
	verify_setup_off:
		"Desactivada: el botón del panel lo indica y nadie queda verificado.",
	verify_setup_role_unmanageable:
		"${emoji_No} No puedo dar ese rol: elige un rol por debajo del mío que no gestione ninguna integración.",
	verify_field_role: "Rol de verificado",
	verify_field_remove_role: "Rol retirado",
	verify_field_log: "Canal de registros",
	verify_field_alt: "Cuenta alternativa",
	verify_field_evasion: "Evasión de baneo",
	verify_field_retention: "Huellas conservadas",
	verify_field_authrestore: "Guardado para AuthRestore",
	verify_field_panel: "Mensaje de verificación",
	verify_retention_value: "${dayCount} días",
	verify_action_allow: "Se le deja entrar, con registro",
	verify_action_hold: "Retenido para el staff",
	verify_action_kick: "Expulsado",
	verify_action_ban: "Baneado",
	verify_log_title_verified: "Miembro verificado",
	verify_log_title_alt: "Posible cuenta alternativa",
	verify_log_title_evasion: "Evasión de baneo",
	verify_log_title_approved: "Miembro verificado (ya aprobado antes)",
	verify_log_member: "${member} (`${username}`, `${memberId}`)",
	verify_log_created: "Cuenta creada",
	verify_log_outcome: "Resultado",
	verify_log_authrestore: "AuthRestore",
	verify_log_authrestore_saved: "Guardado",
	verify_log_matches: "Misma conexión que",
	verify_log_banned: "baneado",
	verify_log_more: "y ${accountCount} más",
	verify_log_decided_by: "Decidido por ${author}",
	verify_outcome_verified: "Verificado, rol dado",
	verify_outcome_held: "Retenido: esperando al staff",
	verify_outcome_kicked: "Expulsado",
	verify_outcome_banned: "Baneado",
	verify_outcome_not_member: "No está en el servidor",
	verify_outcome_disabled: "Verificación desactivada",
	verify_outcome_bot: "Un bot",
	verify_outcome_approved: "Aprobado por el staff",
	verify_outcome_kicked_by_staff: "Expulsado por el staff",
	verify_outcome_banned_by_staff: "Baneado por el staff",
	verify_button_approve: "Aprobar",
	verify_button_kick: "Expulsar",
	verify_button_ban: "Banear",
	verify_decide_forbidden:
		"${emoji_No} No tienes permiso para eso, o este miembro está por encima de ti.",
	verify_decide_failed:
		"${emoji_No} No he podido hacerlo: revisa mis permisos y la posición de mi rol.",
	verify_reason_verified: "Verificación anti-multicuentas: verificado",
	verify_reason_approved:
		"Verificación anti-multicuentas: aprobado por el staff",
	verify_reason_alt: "Verificación anti-multicuentas: cuenta alternativa",
	verify_reason_evasion: "Verificación anti-multicuentas: evasión de baneo",
	verify_approve_done: "${emoji_Yes} ${member} está aprobado y verificado.",
	verify_approve_unknown:
		"${emoji_No} Este miembro nunca se ha verificado en este servidor.",
	verify_forget_done:
		"${emoji_Yes} Se ha borrado todo lo que la verificación guardaba de ${member}.",
	verify_forget_none: "No se guarda nada de ${member}.",
	verify_info_title: "Verificación de ${username}",
	verify_info_none:
		"${member} nunca se ha verificado en este servidor (o sus datos se borraron).",
	verify_info_status: "Estado",
	verify_info_at: "Última verificación",
	verify_info_approved_by: "Aprobado por",
	verify_info_no_match: "Ninguna otra cuenta comparte su conexión.",
	verify_status_verified: "Verificado",
	verify_status_alt: "Posible cuenta alternativa",
	verify_status_evasion: "Evasión de baneo",
	verify_status_approved: "Aprobado por el staff",
	verify_log_title_network: "Verificación desde una red compartida",
	verify_log_network: "Red",
	verify_network_tor: "Tor",
	verify_network_vpn: "VPN",
	verify_network_relay: "iCloud Private Relay",
	verify_network_hosting: "Empresa de alojamiento (VPN o proxy)",
	verify_outcome_vpn: "Rechazado: VPN o proxy, se le pidió desactivarlo",
	verify_field_vpn: "VPN, Tor o proxy",
	verify_action_refuse: "Rechazado (se le pide desactivarlo)",
	verify_dm_approved_title: "Estás verificado",
	verify_dm_approved_desc:
		"El staff de **${guild}** aprobó tu verificación: ya tienes acceso al servidor.",
	verify_dm_refused_title: "Verificación rechazada",
	verify_dm_kicked_desc:
		"El staff de **${guild}** rechazó tu verificación y te expulsó del servidor.",
	verify_dm_banned_desc:
		"El staff de **${guild}** rechazó tu verificación y te baneó del servidor.",
	verify_dm_open: "Abrir el servidor",
	verify_field_dm: "MD tras una decisión",
	verify_setup_authrestore_missing:
		"AuthRestore aún no está configurado en este servidor: créalo con `/authrestore set`. Hasta entonces, los miembros verificados no se guardan en él.",
	verify_authrestore_on: "Sí: se guarda a cada miembro verificado",
	verify_authrestore_not_setup:
		"Activado, pero AuthRestore no está configurado (`/authrestore set`)",
	verify_outcome_no_role: "Verificado, pero no pude dar el rol",
	verify_role_missing:
		"El rol de verificado ya no existe: elige otro con `/verify panel`.",
	verify_role_permission:
		"No tengo el permiso **Gestionar roles**: sin él no puedo dar ${role}.",
	verify_role_position:
		"${role} está al mismo nivel o por encima de mi rol más alto: en Ajustes del servidor › Roles, pon mi rol por encima.",
	verify_role_failed:
		"Discord no me dejó dar ${role}. Inténtalo de nuevo en un momento.",
	verify_role_then_approve:
		"Cuando esté arreglado, pulsa **Aprobar**: el miembro recibe el rol sin volver a verificarse.",
	verify_setup_same_role:
		"El rol que se da y el que se quita no pueden ser el mismo.",
	verify_cfg_role_none: "Aún sin elegir",
	verify_cfg_pick_role: "Elige un rol",
	verify_cfg_pick_channel: "Elige un canal",
	verify_cfg_expired: "Panel cerrado: vuelve a usar `/verify panel`",
	verify_cfg_turn_on: "Activar",
	verify_cfg_turn_off: "Desactivar",
	verify_cfg_repost: "Publicar el mensaje de nuevo",
	verify_cfg_open_page: "Abrir la página",
	verify_cfg_saved: "Guardado.",
	verify_cfg_need_role: "Elige primero el rol de verificado.",
	verify_cfg_log_title: "Ajustes de la verificación",
	verify_cfg_log_desc: "${author} cambió: **${setting}**",
	verify_role_dangerous:
		"${role} tiene permisos de moderación: cada miembro verificado los recibiría. Elige otro rol o quítale esos permisos.",
	verify_cfg_help_role:
		"Se da a los miembros una vez verificados. Debe estar por debajo de mi rol y no tener permisos de moderación.",
	verify_cfg_help_remove_role:
		"Se quita a los miembros una vez verificados, por ejemplo un rol «Sin verificar». Opcional: déjalo vacío para ninguno.",
	verify_cfg_help_log:
		"Cada verificación se publica aquí, con botones para el staff en los miembros retenidos. Déjalo vacío para ninguno.",
	verify_cfg_help_panel:
		"Canal del mensaje con el botón **Verificar**. Al elegir uno se publica ahí y se borra el anterior.",
	verify_cfg_help_alt:
		"Qué pasa con un miembro que comparte su conexión con otra cuenta del servidor.",
	verify_cfg_help_evasion:
		"Qué pasa con un miembro que comparte su conexión con una cuenta baneada.",
	verify_cfg_help_vpn:
		"Qué pasa con un miembro que se verifica a través de una VPN, Tor o un proxy.",
	verify_cfg_help_retention:
		"Cuánto tiempo se guardan las huellas de conexión. Después se borran solas.",
	verify_cfg_help_dm:
		"Si un miembro retenido recibe un MD cuando el staff lo aprueba, expulsa o banea.",
	verify_cfg_help_authrestore:
		"Cada miembro verificado también se guarda para AuthRestore, para que el servidor pueda traerlo de vuelta. Créalo antes con `/authrestore set`.",
	verify_pending_title: "Miembros esperando una decisión",
	verify_pending_count:
		"Miembros retenidos para el staff: ${memberCount}, los más recientes primero.",
	verify_pending_empty: "${emoji_Yes} Nadie espera una decisión.",
	verify_pending_since: "retenido ${time}",
	verify_pending_matches: "cuentas con la misma conexión: ${accountCount}",
	verify_pending_left: "se fue del servidor",
	verify_pending_pick: "Elige un miembro para decidir",
	verify_pending_back: "Volver a la lista",
	verify_pending_expired: "Lista cerrada: vuelve a usar `/verify pending`",
	verify_hold_alt: "Posible cuenta alternativa",
	verify_hold_evasion: "Evasión de baneo",
	verify_hold_role: "No se pudo dar el rol",
	verify_hold_network: "Red compartida (VPN, Tor, proxy)",
	verify_hold_action_failed: "La expulsión o el baneo automático falló",
	verify_info_held: "Esperando una decisión",
	verify_info_held_value: "${reason}, desde ${time}",
	verify_decide_role_above:
		"${emoji_No} ${role} está al nivel de tu rol más alto o por encima: no puedes darlo.",
	verify_decide_remove_role_above:
		"${emoji_No} ${role} está al nivel de tu rol más alto o por encima: no puedes quitarlo.",
	verify_decide_left:
		"${emoji_No} Este miembro se fue del servidor: ya no hay nada que decidir.",
	verify_decide_not_held:
		"${emoji_No} Este miembro no está esperando ninguna decisión.",
	verify_decide_already: "Ya se tomó una decisión sobre este miembro.",
	verify_decide_busy:
		"${emoji_No} Alguien está decidiendo sobre este miembro ahora mismo. Inténtalo de nuevo en un momento.",
	verify_decide_log_title: "Decisión de verificación",
	verify_decide_log_desc:
		"${author} decidió sobre ${member}: **${decision}**",
	verify_reason_network:
		"Verificación anti-multicuentas: red compartida (VPN, Tor, proxy)",
	verify_reason_refused:
		"Verificación anti-multicuentas: rechazado por el staff",
	verify_setup_no_log:
		"${emoji_Warning_Icon} No hay canal de registros: los miembros retenidos esperan en `/verify pending` y en el dashboard, pero nadie recibe aviso.",
	verify_setup_log_broken:
		"${emoji_Warning_Icon} No puedo publicar en ${channel}: se eliminó, o no puedo verlo, enviar mensajes ni insertar enlaces ahí. Los miembros retenidos siguen esperando en `/verify pending`.",

	// /authrestore role

	// /authrestore set
	rc_command_ok_dm:
		"# El código AuthRestore para ${guildName}\n```${secretCode}```",
	rc_command_dm_failed:
		"Intenté enviarte el código por mensaje privado, pero tienes bloqueados los DMs :/",
	rc_command_dm_ok:
		"¡En caso de que lo hayas perdido, te envié el código por mensaje privado!",
	rc_command_horizongw_down: "Error: HorizonGateway puede estar caído",

	// /authrestore delete
	rc_delete_config_not_found:
		"¡No se pudo encontrar la configuración del módulo en este servidor!",
	rc_delete_command_ok:
		'${author}, acabas de quitar el botón "AuthRestore": los miembros ya no pueden verificarse desde él. Tu clave y los miembros ya verificados se conservan, así que aún puedes traerlos de vuelta con `/authrestore force-join`.',

	// /authrestore get

	// /authrestore force-join
	rc_forceJoin_embed_title: "AuthRestore - Unión Forzada",
	rc_forceJoin_ws_end_renew_msg:
		"# LEER CUIDADOSAMENTE\nAQUÍ ESTÁ EL CÓDIGO PRIVADO QUE NO DEBE SER REVELADO A NADIE. UNA PERSONA CON ESTE CÓDIGO PODRÍA ELIMINARLO, AGREGAR MIEMBROS A SU SERVIDOR... GUÁRDELO EN UN LUGAR SEGURO. iHorizon NUNCA SE LO DARÁ DE NUEVO:\n```${value2}```",

	// Misc category
	// media manipulation

	// media cooldown
	media_gen_cooldown:
		"¡Necesitas esperar `1 minuto y 30 segundos` entre generación de medios!",
	media_gen_error_args: "Por favor, proporciona dos URLs de imagen válidas.",

	// es-ES.yml (Spanish - Spain)
	batch_ban_process:
		"🔄 Baneando a ${memberUsername} en ${guildCount} servidores...",
	batch_unban_process: "🔄 Desbaneando a ${bannedMemberCount} miembros...",
	batch_unblacklist_process:
		"🔄 Eliminando a ${bannedMemberUsername} de la lista negra en ${guildObjectCount} servidores...",
	unbanall_undo_command_err:
		"No hay miembros para volver a banear. Usa primero el comando de desbanear a todos.",

	// -----------------------------/ \-----------------------------
	// Eventos del Módulo de Confesión
	confession_module_modal_title: "Enviar una confesión",
	confession_module_modal_components1_label: "¿Qué quieres confesar?",
	confession_module_modal_components1_placeholder:
		"Escribe tu confesión aquí...",
	confession_module_modal_components2_label: "¿Es privado?",

	// Music Player Events
	even_mp_playerStart_tip:
		"> ${emoji_LastFM_Logo} ¿Sabías que puedes registrar tu música con `/lastfm` en iHorizon ? ${emoji_Sunglass}",
	event_mp_audioTrackAdd:
		"${emoji_Player_Queue_Add} - ¡${trackTitle} ha sido agregado a la cola!",
	event_mp_playerError: "Tengo problemas para conectarme => ${errorMessage}",
	event_mp_error:
		"Hubo un problema con la cola de canciones => ${errorMessage}",
	event_mp_emptyChannel:
		"${emoji_No} | Nadie está en el canal de voz, saliendo ...",
	event_mp_playerSkip: "${emoji_Music_Icon} - ¡Saltando **${trackTitle}**!",
	event_mp_emptyQueue:
		"${emoji_Warning_Icon} - ¡La música se detuvo porque no hay más música en la cola!",

	// Eventos de Creación de Canal
	event_channel_create_message_embed_title: "¡Configuración exitosa!",
	event_channel_create_message_embed_description:
		"El bot se ha configurado perfectamente. Ya no necesitas hacer nada (zen).\n\nTodos los registros de moderación relacionados con iHorizon se mostrarán aquí.",

	// Welcome Message Events
	event_welcomer_inviter:
		"{memberMention} (cuenta creada el {accountCreationTimestamp}) se ha unido al servidor. Fueron invitados por **{inviterUsername}** (**{invitesCount}** invitaciones), ahora somos {memberCount} en {guildName}",
	event_welcomer_default:
		"{memberMention} (cuenta creada el {accountCreationTimestamp}) se ha unido al servidor. Ahora somos {memberCount} en {guildName}",
	event_welcomer_oauth:
		"{memberMention} (cuenta creada el {accountCreationTimestamp}) se ha unido a través de **iHorizon** ({inviterUsername}), ahora somos {memberCount} en {guildName}",
	welcomer_oauth_dashboard: "el panel",
	welcomer_oauth_authrestore: "AuthRestore",
	welcomer_oauth_verify: "la verificación",

	// Eventos de Despedida
	event_goodbye_inviter:
		"`{memberUsername}` (cuenta creada el {accountCreationTimestamp}) abandona el servidor. Fueron invitados por **{inviterUsername}** (**{invitesCount}** invitaciones), ahora somos {memberCount} en {guildName}",
	event_goodbye_default:
		"`{memberUsername}` (cuenta creada el {accountCreationTimestamp}) abandona el servidor. Ahora somos {memberCount} en {guildName}",

	// Eventos de Nivel de XP
	event_xp_level_earn:
		"**GG**, {memberMention} has ganado +1 para el nivel de XP (Nivel: **{xpLevel}**)",
	event_xp_level_additional_info:
		"\n-#  ${emoji_VC_OpenChat} ¿Te resulta molesto este mensaje? Puedes desactivar este mensaje deshabilitando el sistema de niveles con el comando `/ranks config`",

	// Eventos del Módulo de Tickets
	event_ticket_embed_description:
		"¡Hola ${userUsername}! ¡Bienvenido a tu ticket! Por favor, sé paciente, te atenderemos en breve. Si deseas cerrar este ticket, ejecuta `/ticket close`",
	event_ticket_add_member:
		"${author}, has **añadido** ${addedMembers} al ticket ${channel} !",
	event_ticket_del_member:
		"${author}, has **eliminado** ${removedMembers} del ticket ${channel} !",
	event_ticket_button_name: "Crear Ticket",
	event_ticket_category_awaiting_response:
		"¿Cuál es la categoría [${emoji}] >> ${name}",
	event_ticket_reason_awaiting_response:
		"${author} ¿Debería el usuario indicar el motivo antes de crear el ticket?",
	event_ticket_create_reason_modal_title: "¿Cuál es el motivo de su ticket?",
	event_ticket_create_reason_modal_fields_1_label: "Motivo del ticket",
	event_ticket_reason_embed_desc: "# Motivo del ticket\n`${reason}`",

	// Eventos interactionCreate:
	iC_event_cooldown:
		"Cooldown, por favor, espere un poco entre los comandos!",
	iC_event_connection_error: "Error de conexión!",

	// Cooldown
	Msg_cooldown:
		"¿Podrías esperar un segundo antes de ejecutar un comando, por favor?",

	// Módulo de Ticket
	ticket_module_button_delete: "Eliminar Ticket",
	ticket_module_button_transcript: "Transcribir Ticket",
	ticket_module_button_addmember: "Agregar Miembro",
	ticket_module_button_removemember: "Eliminar Miembro",
	ticket_module_add_question:
		"¿A quién deseas agregar a tu ticket? (Especifica su ID de usuario)!",
	ticket_module_remove_question:
		"¿Quién es el usuario que deseas eliminar de tu ticket? (Especifica su ID de usuario)!",
	ticket_transcript_failed_to_send:
		"Intenté enviarle el archivo en un mensaje privado, pero has bloqueado tus DM :/",

	// Registros del Servidor
	event_srvLogs_banAdd_description:
		"<@${executorId}> **ha baneado a** <@${targetId}>",
	event_srvLogs_banAdd_fields_name: "Razón",
	event_srvLogs_banAdd_fields_value: "`{reason}`",
	event_srvLogs_banRemove_description:
		"<@${executorId}> **ha revocado el ban** de ${targetUsername}",
	event_srvLogs_guildMemberRemove_description:
		"<@${executorId}> **ha expulsado a** <@${targetId}>",
	event_srvLogs_guildMemberUpdate_description:
		"📤 <@${executorId}> ha eliminado el rol ${removedRoles} de ${oldMemberUserUsername}",
	event_srvLogs_guildMemberUpdate_2_description:
		"📥 <@${executorId}> ha añadido el rol ${addedRoles} a ${oldMemberUserUsername}",
	event_srvLogs_messageDelete_description:
		"**Mensaje eliminado en <#${messageChannelId}>**\n${messageContent}",
	event_srvLogs_messageUpdate_description:
		"**Mensaje editado** [en](xxx) **<#${oldMessageChannelId}>**",
	event_srvLogs_messageUpdate_footer_1: "Antes",
	event_srvLogs_messageUpdate_footer_2: "Después",
	event_srvLogs_voiceStateUpdate_description:
		"📤 <@${targetUserId}> ha abandonado el canal <#${OchannelID}>",
	event_srvLogs_voiceStateUpdate_2_description:
		"📥 <@${targetUserId}> ha entrado al canal <#${channelID}>",
	event_srvLogs_voiceStateUpdate_3_description:
		"<@${targetUserId}> ha silenciado sus auriculares en el canal <#${channelID}>",
	event_srvLogs_voiceStateUpdate_4_description:
		"<@${targetUserId}> ha quitado el silencio de sus auriculares en el canal <#${channelID}>",
	event_srvLogs_voiceStateUpdate_5_description:
		"<@${targetUserId}> se ha silenciado en el canal <#${channelID}>",
	event_srvLogs_voiceStateUpdate_6_description:
		"<@${targetUserId}> se ha quitado el silencio en el canal <#${channelID}>",
	event_srvLogs_channelUpdate_disabled_for:
		"-    ❌ ${perm} desactivada para ${target}\n",
	event_srvLogs_channelUpdate_enabled_for:
		"-    ✅ ${perm} activada para ${target}\n",
	event_srvLogs_channelUpdate_allowed_for:
		"-    ✅ ${perm} permitida para ${target}\n",
	event_srvLogs_channelUpdate_unallowed_for:
		"-    ❌ ${perm} no permitida para ${target}\n",
	event_srvLogs_channelUpdate_field_name: "🎫 Nombre: ${newChannelName}\n",
	event_srvLogs_channelUpdate_perm_added:
		"🛡 Permisos añadidos para ${target}:\n",
	event_srvLogs_channelUpdate_embed_desc: "${newChannel} ha sido actualizado",

	// Evento de Ascenso de Rango
	event_rank_role: "<@${messageAuthorId}>, ahora tienes el rol <@&${id}>",

	// Evento de sugerencia
	event_suggestion_too_short:
		"<@${authorId}>, una sugerencia debe contener al menos 5 palabras. Tu mensaje se eliminará en 10 segundos, cópialo si quieres reescribirlo.",
	event_suggestion_embed_author:
		"Nueva sugerencia de ${messageAuthorUsername}",

	// Evento de seguridad
	event_security_title: "¡Bienvenido a ${guild}!",
	event_security:
		"${member}, por favor escribe el captcha mostrado en este mensaje.",
	event_security_expiry:
		"{emoji} Expulsión automática ${timestamp} (**${attempts}** intento(s) restante(s)).",
	event_security_footer:
		"Esto solo toma unos segundos y ayuda a mantener segura nuestra comunidad.",
	event_security_kick_reason: "Proceso de seguridad fallido",

	// Evento de Ticket
	event_ticket_whenCreated_msg:
		"${author}, tu ticket ha sido creado, visita <#${channelId}> !",
	event_ticket_logsChannel_onCreation_embed_title:
		"Registro de Tickets - Creación del Panel",
	event_ticket_logsChannel_onCreation_embed_desc:
		"Se ha creado el Panel de Tickets llamado `${name}` en ${interaction} !",
	event_ticket_logsChannel_onCreationChannel_embed_title:
		"Registro de Tickets - Creación de Ticket",
	event_ticket_logsChannel_onCreationChannel_embed_desc:
		"Se ha creado un Ticket: ${author} (<#${channelId}>) !",
	event_ticket_logsChannel_onClose_embed_title:
		"Registro de Tickets - Cierre de Ticket",
	event_ticket_logsChannel_onClose_embed_desc:
		"El Ticket ha sido cerrado por ${author} (<#${channelId}>) !",
	event_ticket_logsChannel_onRemoveMember_embed_title:
		"Registro de Tickets - Eliminar Miembro de un Ticket",
	event_ticket_logsChannel_onRemoveMember_embed_desc:
		"${member} ha sido eliminado del Ticket por ${author} (<#${channelId}>) !",
	event_ticket_logsChannel_onAddMember_embed_title:
		"Registro de Tickets - Agregar Miembro a un Ticket",
	event_ticket_logsChannel_onAddMember_embed_desc:
		"${member} ha sido agregado al Ticket por ${author} (<#${channelId}>) !",
	event_ticket_logsChannel_onReopen_embed_title:
		"Registro de Tickets - Reabrir un Ticket",
	event_ticket_logsChannel_onReopen_embed_desc:
		"${author} ha vuelto a abrir un Ticket (<#${channelId}>) !",
	event_ticket_logsChannel_onDelete_embed_title:
		"Registro de Tickets - Eliminación de un Ticket",
	event_ticket_logsChannel_onDelete_embed_desc:
		"${author} ha eliminado un Ticket (#${channelName}) !",
	event_ticket_logsChannel_onLeave_embed_desc:
		"${author} ha abandonado el servidor: su ticket (#${channelName}) se ha cerrado y eliminado, la transcripción está adjunta.",
	event_ticket_logsChannel_onAddMember2_embed_title:
		"Registro de Tickets - Agregar/Eliminar Miembros de un Ticket",
	event_ticket_logsChannel_onAddMember2_embed_desc:
		"${author}\nEliminados: ${removedMembers}.\nAgregados: ${addedMembers}.\n en el Ticket (${channel}) !",
	event_ticket_already_opened:
		"¡Vaya, ya tienes un ticket abierto (<#${channelId}>)! Por favor, ciérralo antes de abrir uno nuevo.",

	// Evento de Sorteo
	event_gw_reroll_win_msg: "¡Felicidades ${winners}! ¡Ganaste **${prize}**!",
	event_gw_reroll_cannot_win_msg:
		"No hay participantes válidos, por lo que no se pudo determinar un ganador.",
	event_gw_finnish_msg: "¡Felicidades ${winners}! ¡Ganaste **${prize}**!",
	event_gw_finnish_cannot_msg:
		"No hay participantes válidos, por lo que no se pudo determinar un ganador.",
	event_gw_finnish_button_title: "Sorteo Finalizado",
	event_gw_entries_button_title: "Lista de participantes",
	event_gw_removeentries_msg: "${author}, ¡has abandonado este sorteo!",
	event_gw_leave_button_placeholder: "Salir del sorteo",
	event_gw_confirm_leave_msg:
		"${author}, ¿estás seguro de que quieres salir de este sorteo?",
	event_gw_embed_desc:
		"Termina: ${end_string} (${end_string2})\nOrganizado por: <@${hostedBy}>\nEntradas: **${entries}**\nGanadores: **${winners_amount}**",
	event_gw_ended_embed_desc:
		"Terminado: ${time1} (${time2})\nOrganizado por: <@${hostedBy}>\nEntradas **${entrieCount}**\nGanadores: ${winners}",
	event_gw_entries_words: "Entradas",
	event_gw_ended_word:
		"Terminado: ${ended} (${time2})\nOrganizado por: <@${hostedBy}>\nEntradas **${entries}**\nGanadores: ${winners}",
	event_gw_break_req:
		"${emoji_No} No cumples con las condiciones necesarias para participar en este sorteo.\nTipo: `${requirementType}`\nValor: `${requirementValue}`",

	// Evento de Registros de Impulso
	event_boostlog_add:
		"<@${newMemberUserId}> **acaba de potenciar** el servidor. (Total de impulsos: **${boostCount}**)",
	event_boostlog_sub:
		"<@${newMemberUserId}> **acaba de quitar su impulso** del servidor. (Total de impulsos: **${boostCount}**)",

	// Módulo de Economía
	economy_disable_msg:
		"<@${authorId}>, el `Módulo de Economía` en este servidor está **desactivado**. ¡Ya no puedes usar el módulo de economía!",

	// Permission Event
	event_permission_wrong:
		"${author}, ¡no tienes permiso para usar este comando! Permiso necesario: ${neededPerm}",

	// Módulo de TempVoice
	// Todos los componentes, globalVar...

	// Variable Global

	temporary_voice_title_embec:
		"## Modificaciones sobre tu canal de voz temporal",
	temporary_voice_unblocked_member: "Miembros desbloqueados",
	temporary_voice_blocked_mmeber: "Miembros bloqueados",
	temporary_voice_no_one: "Nadie",
	temporary_voice_new_member: "Nuevo propietario",
	temporary_voice_old_member: "Antiguo propietario",
	temporary_voice_modal_title: "iHorizon's VoiceDashboard",
	temporary_voice_new_userlimit: "Nuevo Límite de Usuario",
	temporary_voice_new_name: "Nuevo nombre",
	temporary_voice_new_region: "Nueva región",
	temporary_voice_untrusted_member: "Miembros no confiables",
	temporary_voice_trusted_member: "Miembros confiables",

	// Botones
	temporary_voice_block_button_menu_placeholder:
		"Los usuarios seleccionados no serán confiables para unirse",

	temporary_voice_delete_button_desc_embed:
		"## Eliminación del canal\n¡El canal ha sido eliminado con éxito!",

	temporary_voice_limit_button_menu_label:
		"¿Cuál es el límite de usuarios del canal?",
	temporary_voice_limit_button_not_integer:
		"${emoji_No} | La entrada no es un número",

	temporary_voice_name_button_menu_label: "¿Cuál es el nombre del canal?",

	temporary_voice_privacy_menu_placeholder:
		"Seleccione una opción de privacidad",
	temporary_voice_privacy_menu_lock_label: "Bloquear canal",
	temporary_voice_privacy_menu_lock_desc:
		"Solo los usuarios confiables podrán unirse a tu canal de voz",
	temporary_voice_privacy_menu_unlock_label: "Desbloquear canal",
	temporary_voice_privacy_menu_unlock_desc:
		"Todos podrán unirse a tu canal de voz",
	temporary_voice_privacy_menu_invisible_label: "Invisible",
	temporary_voice_privacy_menu_invisible_desc:
		"Solo los usuarios confiables podrán ver tu canal de voz",
	temporary_voice_privacy_menu_visible_label: "Visible",
	temporary_voice_privacy_menu_visible_desc:
		"Todos podrán ver tu canal de voz",
	temporary_voice_privacy_menu_closechat_label: "Cerrar chat",
	temporary_voice_privacy_menu_closechat_desc:
		"Solo los usuarios confiables podrán enviar mensajes en tu chat",
	temporary_voice_privacy_menu_openchat_label: "Abrir chat",
	temporary_voice_privacy_menu_openchat_desc:
		"Todos podrán enviar mensajes en tu chat",

	temporary_voice_region_menu_placeholder: "Selecciona una región",

	temporary_voice_transfer_menu_placeholder:
		"Usuario seleccionado para transferir el canal de voz",

	temporary_voice_transfer_trust_placeholder:
		"Los usuarios seleccionados serán confiables para unirse",

	temporary_voice_transfer_unblocked_placeholder:
		"Los usuarios seleccionados serán desbloqueados para unirse",

	temporary_voice_transfer_untrust_placeholder:
		"Los usuarios seleccionados no serán confiables para unirse",

	temporary_voice_channel_name: "Canal de {nickname}",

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
	tempvoice_cfg_remove_hub: "Quitar el canal de creación",
	tempvoice_cfg_saved: "TempVoice settings saved!",
	tempvoice_cfg_expired: "Configuration panel expired. Run /tempvoice again.",
	tempvoice_cfg_modal_title: "Set the channel name",
	tempvoice_cfg_modal_label: "Name | Variable: {Username}",
	// Módulo de Protección
	// Mensaje de evento

	protection_avoid_channel_delete:
		"**MODO DE PROTECCIÓN ACTIVADO**\n<@${channelGuildOwnerId}>, el canal ha sido recreado, <@${executorId}> intentó eliminar el canal!",
	protection_blockbot_embed_title: "⚠️ Peligro en ${memberGuildName} ⚠️",
	protection_blockbot_embed_desc:
		"# Advertencia de Adición de Bot\nAlguien ha intentado añadir un bot de Discord.",
	var_target_bot: "Bot objetivo",
	var_not_detected: "No detectado",

	// Módulo AntiSpam
	// Evento de mensaje

	// Mensaje de advertencia base
	antispam_base_warn_message:
		"Atención ${mentionedMembers}, estás haciendo spam y podrías ser sancionado.",

	// Mensajes de advertencia adicionales basados en el tipo de castigo
	antispam_more_ban_msg: " Si continúas, serás baneado del servidor.",
	antispam_more_mute_msg: " Si continúas, serás silenciado.",
	antispam_more_kick_msg: " Si continúas, serás expulsado del servidor.",

	// Incrustar registros de AntiSpam
	antispam_log_embed_title: "[AntiSpam] Nuevo ${actionType}",
	antispam_log_embed_desc: "${bot} ha **${actionType}** ${user}",

	// Comandos Híbridos
	// Mensaje de Evento

	hybridcommands_global_prefix_mention: "`@Ping-Me`",
	hybridcommands_global_prefix_cleaned_mention: "@Ping-Me ",
	hybridcommands_args_error_embed_desc:
		'```ts\nNombre del comando: ${currentCommandName}\n```\n```cs\n${botPrefix}${fullNameCommand} ${argsString}\n${errorPosition}\nError al enviar el argumento "${wrongArgumentName}".\n```',
	hybridcommands_embed_help_title: "${commandName} Ayuda de Inserción",
	hybridcommands_embed_help_fields_value:
		"**Alias:** ${aliases}\n**Uso:** ${use}",
	hybridcommands_embed_footer_text:
		"Las opciones dentro de [...] son obligatorias, mientras que las dentro de <...> son opcionales.\nUsa el comando: ${botPrefix}help [command] para más información.",

	ping_bot_show_info_msg:
		"Hola ${messageAuthor}, soy 100% en `Slash Command` (${emoji_Slash_Bot_Badge}) y usable en más de un 85% con comandos de prefijo. ¡Mi prefijo en **este servidor** es `${prefix}` !",
	ping_bot_show_info_msg_about_change_prefix:
		"\n-# ${emoji_VC_OpenChat} ¿No te gusta mi prefijo? Usa **`/guildconfig bot prefix`** para cambiarlo!",

	// Mention assistant ("@iHorizon <question>", src/core/modules/mentionAssistant.ts)
	ai_intro_title: "Pregúntame lo que quieras sobre iHorizon",
	ai_intro_text:
		"Respondo a partir de la documentación de iHorizon: sus comandos, sus módulos y el dashboard. Mencionadme al principio de un mensaje y os respondo aquí mismo, en inglés o en francés.",
	ai_intro_examples:
		"**Por ejemplo:**\n> ${botMention} ¿cómo creo un panel de tickets?\n> ${botMention} ¿cómo protejo mi servidor de las raids?",
	ai_intro_footer:
		"Las respuestas las escribe una IA y pueden contener errores: la documentación tiene la última palabra. Las preguntas se guardan 90 días para mejorar el asistente ([privacidad](https://bot.ihorizon.org/policy#assistant)).",
	ai_mention_disclaimer:
		"Respuesta escrita por el asistente de IA de iHorizon: puede contener errores. Las preguntas se guardan 90 días para mejorarlo ([privacidad](https://bot.ihorizon.org/policy#assistant)).",
	ai_mention_sources: "Fuentes: ${sources}",
	ai_mention_too_long:
		"Tu pregunta es demasiado larga para el asistente: ${maxCount} caracteres como máximo.",
	ai_mention_invalid:
		"El asistente no ha podido leer esta pregunta. Reformúlala en una o dos frases.",
	ai_mention_daily_limit:
		"Ya has hecho todas tus preguntas al asistente por hoy. Podrás volver a preguntar ${resetTime}.",
	ai_mention_slow_down:
		"Más despacio: el asistente acepta como máximo ${questionCount} preguntas cada ${minuteCount} minutos. Podrás volver a preguntar ${resetTime}.",
	ai_mention_one_at_a_time:
		"Todavía estoy respondiendo a tu pregunta anterior: espera mi respuesta antes de hacer otra.",
	ai_mention_busy:
		"El asistente tiene demasiadas preguntas ahora mismo. Inténtalo de nuevo en un minuto.",
	ai_mention_unavailable:
		"El asistente no está disponible ahora mismo. Inténtalo más tarde.",

	// Módulo de Notificaciones
	notifier_on_new_media_default_message:
		"@everyone **[{artistAuthor}](<{artistLink}>)** ha publicado un nuevo video [Haz clic aquí]({mediaURL})",
	notifier_on_new_media_default_button_label: "¡Míralo!",
	notifier_generateAuthorsEmbed_embed_desc:
		"Esta es la lista de todos los Streamers/YouTubers:\n",
	notifier_generateAuthorsEmbed_embed_title:
		"Todos los Streamers/YouTubers en el servidor",
	notifier_generateConfigurationEmbed_embed_title:
		"Configuración del Módulo de Notificación",
	notifier_generateConfigurationEmbed_embed_fields_1_name:
		"Canal de Notificación",
	notifier_generateConfigurationEmbed_embed_fields_2_name:
		"Mensaje de Notificación",

	// ButtonReaction
	buttonreaction_role_doesnt_exit:
		"¡El rol en mi base de datos ya no existe en el servidor!",
	buttonreaction_role_too_high:
		"¡El rol es demasiado alto, no puedo dar/quitar el rol. Necesito cambiar mis permisos!",
	buttonreaction_role_add: "Ahora tienes el rol ${role} :tada:",
	buttonreaction_role_remove: "Ya no tienes el rol ${role} ✅",
	rolepanel_setup_embed_title: "Configuración del panel de roles",
	rolepanel_setup_embed_desc:
		"Selecciona roles para añadir o quitar a ${member}. Si ${member} ya tiene un rol seleccionado, será retirado. Los roles no autorizados serán ignorados.",
	rolepanel_setup_embed_roles_field: "Roles permitidos",
	rolepanel_setup_embed_refused_field: "Roles rechazados",
	rolepanel_setup_select_placeholder: "Selecciona los roles a ofrecer",
	rolepanel_setup_apply_button: "Crear panel",
	rolepanel_setup_no_roles: "No se ha seleccionado ningún rol válido.",
	rolepanel_setup_saved: "El panel de roles ha sido enviado.",
	rolepanel_panel_embed_title: "Panel de roles",
	rolepanel_panel_embed_desc:
		"Elige los roles para añadir o quitar de tu perfil.",
	rolepanel_panel_select_placeholder: "Elige tus roles",
	rolepanel_role_managed_or_everyone: "Rol del sistema o @everyone",
	rolepanel_role_too_high_bot: "Rol más alto que el bot",
	rolepanel_role_too_high_user: "Rol más alto que tú",
	rolepanel_role_missing_permissions: "Permisos faltantes: ${permissions}",
	rolepanel_logs_embed_title_create: "Registros del panel de roles",
	rolepanel_logs_embed_desc_create:
		"<@${authorId}> creó un panel de roles (${messageId}) con: ${roles}",
	rolepanel_logs_embed_title_apply: "Registros de uso del panel de roles",
	rolepanel_logs_embed_desc_apply:
		"<@${authorId}> cambió los roles de <@${memberId}> mediante un panel. Añadidos: ${addedRoles} | Retirados: ${removedRoles}",

	// AuthRestore HTML
	rc_total_membres: "Miembros verificados",
	rc_total_key_used_count: "Usos de la clave",
	rc_recent_locales_distribution: "Idiomas",
	rc_recent_verifications: "Últimas verificaciones",
	rc_registration_over_time: "Verificaciones en 30 días",

	// Módulo SoloImágenes
	piconly_module_punish_msg:
		"${messageAuthor}, has sido silenciado durante 10 minutos por enviar demasiados mensajes sin imágenes en un canal exclusivo para imágenes.",
	piconly_module_warn_msg:
		"${messageAuthor}, este canal solo acepta mensajes que contengan imágenes (formatos aceptados: JPG, PNG, GIF, WEBP, BMP, TIFF). Advertencia ${userWarningCount}/${threshold}",
	piconly_module_timeout_reason:
		"Spam de mensajes sin imágenes en un canal exclusivo para imágenes",

	// Nick Kicker Event
	event_nick_kicker_kick_reason:
		"Palabra prohibida en el nombre de usuario - Expulsor de Apodos",
	event_nick_kicker_kick_msg:
		"En el servidor `${memberGuildName}`, tu nombre de usuario contiene una palabra prohibida. Has sido expulsado del servidor.",

	// Módulo de avatares
	pfps_embed_user_title: "Avatar de **usuario** de ${username}",
	pfps_embed_guild_title: "Avatar del **servidor** de ${username}",
	pfps_download_user_button: "Descargar avatar de usuario",
	pfps_download_guild_button: "Descargar avatar del servidor",
	// -----------------------------\ /-----------------------------

	// AddRoleReact Command
	addrolereact_role_not_found: "Rol no encontrado.",
	addrolereact_cannot_check_permissions:
		"No se pueden verificar sus permisos.",
	addrolereact_role_too_high:
		"No puede agregar un rol superior o igual a su rol más alto.",
	addrolereact_must_be_text_channel:
		"Este comando debe ejecutarse en un canal de texto.",
	addrolereact_message_not_found: "Mensaje no encontrado.",
	addrolereact_no_reactions: "Este mensaje no tiene reacciones.",
	addrolereact_adding_role: "Agregando rol {role} en progreso...",
	addrolereact_adding_role_progress:
		"Agregando rol {role} en progreso para {count} usuarios...",
	addrolereact_role_added:
		"Rol {role} agregado. {count} usuarios recibieron el rol.",
	addrolereact_error: "Error al ejecutar el comando.",

	// Comandos de ocultar/mostrar canales
	channel_hide_in_progress: "Ocultando el canal actual...",
	channel_hide_success: "El canal ha sido ocultado para @everyone",
	channel_hide_already_hidden: "Este canal ya está oculto para @everyone",
	channel_unhide_in_progress: "Mostrando el canal actual...",
	channel_unhide_success: "El canal ahora es visible para @everyone",
	channel_unhide_already_visible: "Este canal ya es visible para @everyone",
	channel_hideall_in_progress: "Ocultando todos los canales en progreso...",
	channel_hideall_success:
		"**¡Ocultación completada!**\n**Estadísticas:**\n• **{hiddenCount}** canales ocultados\n• **{errorCount}** errores encontrados",
	channel_hideall_error: "Ocurrió un error al ocultar los canales.",
	channel_unhideall_in_progress: "Mostrando todos los canales en progreso...",
	channel_unhideall_success:
		"**¡Mostrar completado!**\n**Estadísticas:**\n• **{unhiddenCount}** canales mostrados\n• **{errorCount}** errores encontrados",
	channel_unhideall_error: "Ocurrió un error al mostrar los canales.",

	// es-ES.yml (Spanish - Spain)
	new_guild_embed_title: [
		"¡Bienvenidos a vuestro servidor! 🎉",
		"¡Saludos, compañeros de Discord! 👋",
		"¡iHorizon se ha unido al chat! 💬",
		"¡Es un pájaro, es un avión, no, es iHorizon! 🦸‍♂",
		"¡Démosle una cálida bienvenida a iHorizon! 🔥",
		"¡Una nueva aventura comienza! 🚀",
		"¡Un miembro fantástico ha llegado! ✨"
	],
	guild_create_btn_website: "Sitio Web iHorizon",
	guild_create_btn_repos: "Repositorios iHorizon",
	guild_create_btn_support: "Servidor de Soporte",
	guild_create_btn_docs: "Documentación iHorizon",
	welcome_server_intro:
		"¡Gracias por recibirme! Soy **iHorizon**: moderación, tickets, música, protección, registros y mucho más, en un solo bot **gratuito** y de **código abierto**.",
	welcome_lang_title: "Idioma",
	welcome_lang_text:
		"Aquí hablo {language}, elegido según la región de tu servidor.\nPara cambiarlo, un administrador puede usar {command}: un panel permite elegir entre {count} idiomas.",
	welcome_start_title: "Primeros pasos",
	welcome_start_help:
		"{command} muestra todos los comandos, ordenados por categoría",
	welcome_start_dashboard:
		"El [panel]({url}) lo configura todo desde tu navegador",
	welcome_start_support:
		"¿Una pregunta o un error? Nuestro [servidor de soporte]({url}) está para ayudarte",
	welcome_footer:
		"Gratuito y de código abierto desde 2020 · bot.ihorizon.org",
	welcome_dm_title: "¡Gracias por añadir iHorizon!",
	welcome_dm_intro:
		"iHorizon acaba de llegar a {guild}. Aquí tienes todo lo necesario para empezar.",
	welcome_dm_outro:
		"> *Un bot gratuito puede hacerlo mejor que los bots de pago.*\nEso es iHorizon: una comunidad y un proyecto mantenidos por apasionados desde 2020. ¡Bienvenido a bordo!",
	welcome_btn_dashboard: "Panel",
	bot_server_bio:
		"{wink_emoji} **iHorizon Discord Bot** **`+{count} comandos`**\n> *« Hecho por personas desde 2022, para tu comunidad. »*\n**https://bot.ihorizon.org**",
	guild_leave_data_clear_notice_title: "iHorizon ha salido de ${guildName}",
	guild_leave_data_clear_notice_description:
		"Buaaa, esto es triste. Has expulsado al bot de `${guildName}`. Los datos del servidor se borrarán ${deleteAt} si iHorizon no vuelve antes.",
	guild_leave_data_clear_notice_message:
		"Buaaa, esto es triste. Has expulsado a iHorizon de `${guildName}`. Los datos se borrarán ${deleteAt}.",
	guild_leave_data_clear_cancelled_title: "iHorizon ha vuelto a ${guildName}",
	guild_leave_data_clear_cancelled_description:
		"Siiiii, gracias por volver a añadir iHorizon a `${guildName}`. La eliminación programada de datos se ha cancelado.",
	guild_leave_data_clear_cancelled_message:
		"Siiiii, gracias por volver a añadir iHorizon a `${guildName}`. Los datos de tu servidor están a salvo.",

	// Confession Event
	confession_embed_logs_title: "Nueva confesión",
	confession_channel_button_name: "Responder anónimamente",
	confession_1_embed_log_title: "Nueva respuesta a la confesión",

	// Context Menu Interaction
	global_unknown_message: "Mensaje no encontrado.",
	global_error: "❌ Error",
	global_not_atc:
		"El mensaje seleccionado no contiene ningún archivo adjunto.",
	global_not_valid_atc:
		"El archivo adjunto seleccionado no es un archivo de audio válido.",
	global_too_heavy_file:
		"El archivo MP4 generado es demasiado grande (${fileSize} MB). El límite de Discord es 25 MB.",
	global_convert_ok: "✅ Conversión exitosa",
	global_convert_ok_desc:
		"Tu archivo de audio ha sido convertido a MP4 (${fileSize} MB).",

	// Economy logs titles
	economy_logs_add_money_title: "Registros de economía - Añadir dinero",
	economy_logs_remove_money_title: "Registros de economía - Quitar dinero",
	economy_logs_boost_role_title: "Registros de economía - Impulso de rol",
	economy_logs_config_title:
		"Registros de economía - Configuración del módulo",
	economy_logs_role_add_title:
		"Registros de economía - Rol añadido a la tienda",
	economy_logs_role_remove_title:
		"Registros de economía - Rol eliminado de la tienda",
	economy_logs_pay_title: "Registros de economía - Pago",
	economy_logs_rob_title: "Registros de economía - Robo",
	economy_logs_set_cooldown_title:
		"Registros de economía - Establecer enfriamiento",
	economy_logs_set_money_title: "Registros de economía - Establecer dinero",
	economy_logs_withdraw_title: "Registros de economía - Retirada",
	economy_logs_deposit_title: "Registros de economía - Depósito",

	// Economy logs descriptions
	economy_logs_add_money_desc:
		"{author} añadió a {target} `{amount}$` {coin}",
	economy_logs_remove_money_desc:
		"{author} quitó a {target} `{amount}$` {coin}",
	economy_logs_boost_role_desc:
		"{author} estableció el impulso para el rol {role}. El impulso ahora es: `x{amount}`",
	economy_logs_config_desc: "{author} ha {state} el módulo de economía",
	economy_logs_role_add_desc:
		"{author} añadió el rol {role} a la tienda. Precio: `{amount}$`",
	economy_logs_role_remove_desc:
		"{author} eliminó el rol {role} de la tienda.",
	economy_logs_pay_desc: "{author} envió `{amount}$` a {target}",
	economy_logs_rob_desc: "{author} robó `{amount}$` a {target}",
	economy_logs_set_cooldown_desc:
		"{author} estableció el enfriamiento de `{type}` a **{time}**",
	economy_logs_set_money_desc:
		"{author} estableció el dinero de `{type}` a **{money}**",
	economy_logs_withdraw_desc: "{author} retiró **${money}** del banco",
	economy_logs_deposit_desc: "{author} depositó **${money}** en el banco",

	// Generic vars
	var_on: "activado",
	var_off: "desactivado",
	global_command_cooldown_msg:
		"${emoji} Debes esperar **${time}** entre cada uso de **`${ctxCommandPath}`**",

	counter_error_too_much_u:
		"<@${messageAuthorId}> SE EQUIVOCÓ EN **${number}**!! El siguiente número es **1**. **No puedes contar dos veces seguidas.**",
	counter_error_syntaxic:
		"<@${messageAuthorId}> COMETIÓ UN ERROR!! El siguiente número es **1**.",

	global_blacklist_msg_to_send:
		"Has sido baneado automáticamente de este servidor porque tu cuenta figura en la Global Blacklist de iHorizon.\n\nRazón: `${reason}`\n\nSegún la sección 3 de nuestros Términos de Servicio, los servidores que utilizan iHorizon aceptan que el bot aplique automáticamente las sanciones relacionadas con esta blacklist global.\n\nSi crees que esto es un error o deseas apelar esta decisión, puedes hacerlo aquí:\nAppeal: <https://bot.ihorizon.org/appeal>\n\nTérminos de Servicio: <https://bot.ihorizon.org/tos>",
	global_blacklist_reason:
		"Castigo del proyecto iHorizon - Lista negra | Razón: ${reason}",
	server_blacklist_msg_to_send:
		"Has sido baneado porque estás en la lista negra de este servidor.\nRazón: `${data2Reason}`",
	server_blacklist_reason: "Lista negra | Razón: ${data2Reason}",
	help_sticky_fields: "Sticky",
	help_sticky_dsc:
		"> *Mantén un mensaje importante siempre visible en tus canales con republicación automática.*",
	sticky_channel_command_error:
		"${emoji_No} | ${author}, no pude encontrar un canal de texto válido.",
	sticky_text_command_missing_message:
		"${emoji_No} | ${author}, debes proporcionar un mensaje sticky.",
	sticky_text_command_work:
		"${emoji_Yes} | ${author}, el mensaje sticky de texto ya está activo en ${channel}.",
	sticky_embed_command_embed_not_found:
		"${emoji_No} | ${author}, no pude encontrar el embed `${embed_id}`.",
	sticky_embed_command_work:
		"${emoji_Yes} | ${author}, el embed sticky `${embed_id}` ya está activo en ${channel}.",
	sticky_disable_command_not_found:
		"${emoji_No} | ${author}, no hay ningún mensaje sticky configurado en ${channel}.",
	sticky_disable_command_work:
		"${emoji_Yes} | ${author}, el mensaje sticky ha sido desactivado en ${channel}.",
	sticky_refresh_command_not_found:
		"${emoji_No} | ${author}, no hay ningún mensaje sticky configurado en ${channel}.",
	sticky_refresh_command_missing_embed:
		"${emoji_No} | ${author}, el mensaje sticky de ${channel} hace referencia a un embed que ya no existe.",
	sticky_refresh_command_missing_permissions:
		"${emoji_No} | ${author}, no puedo volver a publicar el mensaje sticky en ${channel}. Revisa mis permisos.",
	sticky_refresh_command_work:
		"${emoji_Yes} | ${author}, el mensaje sticky ha sido republicado en ${channel}.",
	sticky_show_command_not_found:
		"${emoji_No} | ${author}, no hay ningún mensaje sticky configurado en ${channel}.",
	sticky_show_embed_title: "Configuración del mensaje sticky",
	sticky_show_embed_fields_channel: "Canal",
	sticky_show_embed_fields_type: "Tipo",
	sticky_show_embed_fields_status: "Estado",
	sticky_show_embed_fields_message: "Mensaje",
	sticky_show_embed_fields_embed: "ID del embed",
	sticky_show_embed_fields_last_message: "ID del último mensaje sticky",
	sticky_list_embed_title: "Canales sticky",
	sticky_list_embed_desc_empty:
		"No hay ningún canal sticky configurado en este servidor.",
	sticky_list_embed_desc_line_text: "${channel} - Sticky de texto",
	sticky_list_embed_desc_line_embed:
		"${channel} - Sticky con embed (`${embed_id}`)",
	sticky_list_embed_desc_line_text_embed:
		"${channel} - Sticky de texto + embed (`${embed_id}`)",
	sticky_var_text: "Texto",
	sticky_var_embed: "Embed",
	sticky_var_text_embed: "Texto + embed",
	sticky_var_enabled: "Activado",
	sticky_var_disabled: "Desactivado",
	sticky_var_none: "Ninguno",

	// /honeypot config
	honeypot_config_not_allowed:
		"Debes ser administrador o estar en la allowlist para configurar Honeypot.",
	honeypot_config_embed_title: "Configuración de Honeypot",
	honeypot_config_embed_desc:
		"Configura el canal trampa, el canal de logs y la acción automática usada cuando comienza a enviar mensajes en el canal *Honeypot*.",
	honeypot_config_embed_field_status: "Estado",
	honeypot_config_embed_field_trap_channel: "Canal trampa",
	honeypot_config_embed_field_logs_channel: "Canal de logs",
	honeypot_config_embed_field_action: "Acción",
	honeypot_config_embed_field_message: "Mensaje enviado",
	honeypot_config_embed_field_notes: "Notas",
	honeypot_config_embed_field_credit: "Créditos",
	honeypot_config_notes_value:
		"- **Coloca el rol de iHorizon por encima de todos los roles de miembros.**\n- **Los canales Honeypot creados automáticamente se mueven a la parte superior del servidor.**\n- **Puedes renombrar el canal Honeypot sin romper el sistema.**",
	honeypot_config_credit_value: "*Inspirado en Honeypot por RiskyMH*\n${url}",
	honeypot_config_select_trap_placeholder: "Selecciona el canal trampa",
	honeypot_config_select_logs_placeholder: "Selecciona el canal de logs",
	honeypot_config_select_action_placeholder: "Selecciona la acción a aplicar",
	honeypot_config_button_send: "Enviar embed",
	honeypot_config_button_preview: "Ver vista previa",
	honeypot_config_button_enable: "Activar Honeypot",
	honeypot_config_button_disable: "Desactivar Honeypot",
	honeypot_config_send_success:
		"El embed de Honeypot ha sido enviado en ${channel}.",
	honeypot_config_enable_success:
		"Honeypot ahora está activado en ${channel}.",
	honeypot_config_disable_success: "Honeypot ahora está desactivado.",
	honeypot_config_missing_logs_channel:
		"Debes configurar un canal de logs antes de activar Honeypot.",
	honeypot_config_generic_error:
		"Se produjo un error al actualizar Honeypot.",
	honeypot_config_select_action_kick: "Expulsar usuarios",
	honeypot_config_select_action_ban: "Banear usuarios",
	honeypot_config_select_action_none: "Solo eliminar mensajes",
	honeypot_config_select_action_del_messages: "Eliminar mensajes",
	honeypot_default_channel_name: "🍯・chat-general",
	honeypot_action_none: "Solo eliminar mensajes",
	honeypot_action_failed: "Acción fallida",
	honeypot_dm_action_kicked: "¡fuiste expulsado!",
	honeypot_dm_action_banned: "¡fuiste baneado!",
	honeypot_dm_action_none: "tus mensajes fueron eliminados",
	honeypot_trap_embed_title: "NO ENVÍES MENSAJES EN ESTE CANAL",
	honeypot_trap_embed_desc:
		"*Este canal se utiliza para atrapar bots de spam.*\n*Cualquier mensaje enviado aquí **ACTIVARÁ** la protección automática del servidor.*",
	honeypot_trap_embed_footer:
		"Inspirado por el Honeypot de RiskyMH, ¡échale un vistazo!\n${url}",
	honeypot_trap_count_none: "Nadie sancionado todavía",
	honeypot_trap_count_one: "1 persona sancionada",
	honeypot_trap_count_other: "${caughtCount} personas sancionadas",
	honeypot_trap_count_never: "nunca",
	honeypot_trap_count_reply:
		"🍯 Sanciones de esta trampa: **${caughtCount}**\nÚltima sanción: ${last}",
	honeypot_dm_title: "Honeypot activado!",
	honeypot_dm_desc:
		"Un mensaje que enviaste en el canal *Honeypot* en el siguiente servidor: **`${guild}`** **activó** la protección configurada.\n\n__Acción tomada contra ti:__ **`${action}`**\n\n*Los mensajes que enviaste en las últimas 2 horas están siendo eliminados del servidor. Si crees que has sido hackeado, cambia tu contraseña y activa la 2FA en tu cuenta de Discord. Si fue un error de tu parte, por favor contacta al equipo del servidor para resolver el problema.*",
	honeypot_log_title: "Activación de Honeypot - ${action}",
	honeypot_log_field_author: "Autor",
	honeypot_log_field_channel: "Canal",
	honeypot_log_field_message: "Mensaje eliminado",
	honeypot_log_field_attachments: "Archivos adjuntos",
	honeypot_log_field_stickers: "Stickers",
	honeypot_log_field_embeds: "Embeds",
	honeypot_log_field_deleted_messages: "Mensajes eliminados",
	honeypot_log_field_triggered_messages: "Mensajes activadores",
	honeypot_log_field_dm_status: "Estado del MD",
	honeypot_log_field_result: "Resultado",
	honeypot_log_dm_open: "Entregado",
	honeypot_log_dm_closed: "Cerrado o inaccesible",
	honeypot_log_no_content: "Sin contenido de texto",
	honeypot_log_action_ban: "Usuario baneado",
	honeypot_log_action_kick: "Usuario expulsado",
	honeypot_log_action_none: "Sin acción tomada",

	// Modulo TTS
	// /tts join, /tts leave, /tts info, /tts lang

	help_tts_fields: "TTS",
	help_tts_dsc: "> *Convierte texto en voz en canales de voz con iHorizon!*",

	// /tts join
	tts_join_not_in_voice:
		"${emoji_No} Debes estar conectado a un canal de voz para usar este comando!",
	tts_join_already_enabled:
		"${emoji_No} El modulo TTS ya esta activado en este servidor!",
	tts_join_music_playing:
		"${emoji_No} Hay musica reproduciendose en este servidor. Por favor, deten la musica antes de activar TTS.",
	tts_join_enabled:
		"${emoji_Yes} El modo TTS ha sido activado en ${voiceChannel}!",
	tts_join_error: "${emoji_No} Ocurrio un error al activar el modo TTS.",
	tts_join_lang_fallback: "es-ES",

	// /tts leave
	tts_leave_not_active:
		"${emoji_No} El modulo TTS no esta activo actualmente en este servidor!",
	tts_leave_not_in_voice:
		"${emoji_No} Debes estar en el canal de voz TTS para desactivarlo!",
	tts_leave_disabled:
		"${emoji_Yes} El modo TTS ha sido desactivado en este servidor!",

	// /tts info
	tts_info_embed_title: "Informacion del Modulo TTS",
	tts_info_embed_description:
		"El modulo TTS (Text-to-Speech) permite a iHorizon leer mensajes en voz alta en un canal de voz. Cuando esta activado, cada mensaje enviado en el canal de texto configurado por miembros que estan en el canal de voz sera pronunciado por iHorizon.",
	tts_info_field_status: "Estado",
	tts_info_field_lang: "Idioma TTS",
	tts_info_field_howto: "Como usar",
	tts_info_howto_value:
		"Usa `/tts join` para iniciar TTS en tu canal de voz.\nUsa `/tts leave` para detener TTS.\nUsa `/tts lang` para cambiar el idioma de la voz.",

	// /tts lang
	tts_lang_not_active:
		"${emoji_No} El modulo TTS no esta activo actualmente en este servidor!",
	tts_lang_set:
		"${emoji_Yes} El idioma TTS ha sido configurado a `${language}`.",

	// TTS Embed
	tts_embed_title: "Modo TTS Activado",
	tts_embed_description:
		"El modulo TTS ahora esta activo en ${voiceChannel}.\nTodos los mensajes enviados aqui por miembros en el canal de voz seran leidos en voz alta.\n\n**Miembros en voz:** ${members}",
	tts_embed_footer: "Usa /tts leave para detener TTS",
	tts_join_not_text_based:
		"${emoji_No} Este canal de voz no admite mensajes de texto. Por favor, activa texto-en-voz o usa otro canal de voz.",
	tts_music_blocked:
		"${emoji_No} El modulo TTS esta actualmente activo. Por favor, desactiva TTS antes de reproducir musica.",
	tts_voice_status: "Modo TTS - Síntesis de Voz",

	// H24/7 module
	// /h247 join, /h247 leave

	help_h247_fields: "H24/7",
	help_h247_dsc: "> *¡Mantén a iHorizon conectado 24/7 en un canal de voz!*",

	// /h247 join
	h247_join_invalid_channel:
		"${emoji_No} ¡Por favor, indica un canal de voz válido!",
	h247_join_already_active:
		"${emoji_No} ¡El módulo H24/7 ya está activo en ${voiceChannel}!",
	h247_join_music_playing:
		"${emoji_No} Se está reproduciendo música en este servidor. Desactiva la música antes de activar el módulo H24/7.",
	h247_join_tts_active:
		"${emoji_No} El módulo TTS está actualmente activo en otro canal de voz. Desactiva el TTS antes de activar el módulo H24/7.",
	h247_joined:
		"${emoji_Yes} ¡iHorizon permanecerá conectado 24/7 en ${voiceChannel}!",
	h247_join_error: "${emoji_No} Ocurrió un error al activar el módulo H24/7.",

	// /h247 leave
	h247_leave_not_active:
		"${emoji_No} ¡El módulo H24/7 no está actualmente activo en este servidor!",
	h247_left:
		"${emoji_Yes} ¡El módulo H24/7 ha sido desactivado en este servidor!",
	h247_leave_error:
		"${emoji_No} Ocurrió un error al desactivar el módulo H24/7.",

	// /h247 info
	h247_info_embed_title: "Información del módulo H24/7",
	h247_info_embed_description:
		"El módulo H24/7 mantiene a iHorizon conectado a un canal de voz las 24 horas, incluso sin reproducir nada. Es útil para mantener la racha de actividad de voz del servidor.\nMientras este módulo esté activo, la música y el TTS solo funcionarán en el canal de voz H24/7.\nLa conexión se recupera automáticamente tras reinicios o cortes del reproductor.",
	h247_info_field_status: "Estado",
	h247_info_field_howto: "Cómo usarlo",
	h247_info_howto_value:
		"Usa `/h247 join` para estacionar a iHorizon en un canal de voz.\nUsa `/h247 leave` para desactivar el módulo.\nUsa `/h247 info` para mostrar este panel.",

	// /music play
	h247_play_refused:
		"${emoji_No} El módulo H24/7 está activo en este servidor. Únete al canal de voz H24/7 para reproducir música.",

	// /tts join
	h247_tts_refused:
		"${emoji_No} El módulo H24/7 está activo en este servidor. Únete al canal de voz H24/7 para activar el TTS.",
	gw_go_duration_too_low:
		"${emoji_No} | ¡La duración mínima es de 3 minutos!",

	// Components V2 cards: /avatar, /serverinfo, /allbots
	avatar_card_title: "Avatar de ${user}",
	card_download: "Descargar",
	serverinfo_label_owner: "Propietario",
	serverinfo_label_members: "Miembros",
	serverinfo_label_created: "Creado",
	serverinfo_label_joined: "Te uniste",
	serverinfo_label_roles: "Roles",
	serverinfo_label_channels: "Canales",
	serverinfo_label_boosts: "Mejoras",
	serverinfo_boost_value: "${count} (nivel ${tier})",
	serverinfo_label_verification: "Verificación",
	serverinfo_label_language: "Idioma",
	serverinfo_label_id: "ID",
	serverinfo_verif_none: "Ninguna",
	serverinfo_verif_low: "Baja",
	serverinfo_verif_medium: "Media",
	serverinfo_verif_high: "Alta",
	serverinfo_verif_highest: "Máxima",
	all_bots_card_title: "Bots en ${guild}",
	all_bots_card_count: "${count} bots",
	all_bots_none: "No hay ningún bot en este servidor.",

	// Components V2 cards: /unbanall, /media-only, /nick-kicker, /sync, /wlroles
	unbanall_card_progress: "Desbaneando a `${count}` miembros…",
	unbanall_card_undo_progress: "Volviendo a banear a `${count}` miembros…",
	unbanall_card_title: "Desbanear a todos",
	unbanall_card_undo_title: "Desbaneo deshecho",
	unbanall_label_unbanned: "Desbaneados",
	unbanall_label_banned: "Baneados de nuevo",
	unbanall_label_failed: "Fallidos",
	sync_card_title: "Permisos sincronizados",
	sync_card_desc: "Estos canales siguen ahora los permisos de ${category}:",
	media_only_card_title: "Canales solo multimedia",
	// /utils autopublish
	autopublish_card_title: "Publicación automática",
	autopublish_card_desc:
		"Los nuevos mensajes publicados en los canales de anuncios seleccionados se publican automáticamente en los servidores que los siguen.",
	autopublish_field_status: "Estado",
	autopublish_field_channels: "Canales de anuncios",
	autopublish_toggle_enable: "Activar",
	autopublish_toggle_disable: "Desactivar",
	autopublish_var_perm_issue: "No tengo permiso para gestionar los mensajes.",
	utils_label_save: "Guardar",
	nick_kicker_card_title: "Expulsión por apodo",
	nick_kicker_label_status: "Estado",
	nick_kicker_label_words: "Palabras",
	wlroles_card_title: "Roles permitidos",
	wlroles_card_warn_title: "Permisos peligrosos",
	wlroles_card_high_title: "Roles por encima del mío",

	// Components V2 cards: /userinfo, /banner, /inviteinfo, /serverpic, /where, /vc, /snipe
	userinfo_label_badges: "Insignias",
	userinfo_label_username: "Nombre de usuario",
	userinfo_label_created: "Cuenta creada",
	userinfo_label_joined: "Se unió al servidor",
	userinfo_label_nitro: "Nitro",
	userinfo_label_roles: "Roles",
	userinfo_label_id: "ID",
	userinfo_card_loading: "Cargando el perfil…",
	banner_card_guild_title: "Banner de ${guild}",
	banner_card_user_title: "Banner de ${user}",
	inviteinfo_label_channel: "Canal",
	inviteinfo_label_inviter: "Invitado por",
	inviteinfo_label_created: "Servidor creado",
	inviteinfo_label_expires: "Caduca",
	inviteinfo_label_members: "Miembros",
	inviteinfo_label_online: "En línea",
	inviteinfo_label_boosts: "Mejoras",
	inviteinfo_label_features: "Funciones",
	serverpic_card_title: "Icono de ${guild}",
	serverpic_card_no_icon: "Este servidor no tiene icono.",
	where_card_title: "Dónde está ${member}",
	where_label_member: "Miembro",
	where_label_channel: "Canal de voz",
	where_label_stream: "Transmitiendo",
	where_label_video: "Cámara",
	where_label_mute: "Micrófono silenciado",
	where_label_deaf: "Ensordecido",
	vc_card_title: "Actividad de voz",
	vc_label_members: "Miembros",
	vc_label_online: "En línea",
	vc_label_in_voice: "En voz",
	vc_label_streaming: "Transmitiendo",
	vc_label_boosts: "Mejoras",
	vc_label_camera: "Cámara encendida",
	vc_label_muted: "Silenciados",
	snipe_card_title: "Último mensaje eliminado",
	snipe_label_author: "Autor",
	snipe_label_sent: "Enviado",

	// Components V2 cards: /delrole, /derank, /massiverole, /massmove, /nickrole, /setmentionrole, /util bringall, /util move
	utils_label_member: "Miembro",
	utils_label_role: "Rol",
	utils_label_by: "Por",
	utils_label_failed: "Fallidos",
	utils_label_from: "Desde",
	utils_label_to: "Hacia",
	utils_label_moved: "Movidos",
	utils_label_name_filter: "El nombre contiene",
	derank_card_progress: "Quitando ${count} roles a ${member}…",
	derank_card_title: "Miembro degradado",
	derank_label_removed: "Roles quitados",
	massiverole_card_progress_add: "Añadiendo el rol a ${count} miembros…",
	massiverole_card_progress_sub: "Quitando el rol a ${count} miembros…",
	massiverole_card_title_add: "Rol dado a los miembros",
	massiverole_card_title_sub: "Rol quitado a los miembros",
	massiverole_label_added: "Lo recibieron",
	massiverole_label_already: "Ya lo tenían",
	massiverole_label_removed: "Lo perdieron",
	massiverole_label_without: "No lo tenían",
	nickrole_label_skipped: "Omitidos",
	massmove_card_title: "Miembros movidos",
	bringall_card_title: "Miembros repartidos",
	bringall_label_category: "Categoría",
	bringall_label_channels: "Canales de voz",
	setmentionrole_card_title: "Rol de mención activado",
	setmentionrole_card_desc: "Cuando un miembro me menciona, le doy este rol.",
	setmentionrole_card_note:
		"Solo los miembros cuyo nombre de usuario o nombre visible contenga este texto reciben el rol. Si lo quitan, se les quita el rol, y se les devuelve cuando lo vuelvan a poner.",

	// Components V2 cards: /admin-users, /admin-roles, /allwebhooks, /role-members, /prevnames, /emojis, /leashlist, /locknamelist
	card_bot: "Bot",
	card_working: "En curso…",
	card_label_requested_by: "Solicitado por",
	card_label_failed: "Fallidos",
	admin_users_card_title: "Administradores",
	admin_users_card_count: "${count} miembros con el permiso de Administrador",
	admin_users_card_only_bots: "Solo los bots tienen este permiso.",
	admin_users_button_hide_bots: "Ocultar bots",
	admin_users_button_show_bots: "Mostrar bots",
	admin_users_card_done_title: "Administradores degradados",
	admin_users_label_unranked: "Miembros degradados",
	admin_roles_card_title: "Roles de administrador",
	admin_roles_card_count: "${count} roles con el permiso de Administrador",
	admin_roles_card_managed: "Gestionado por una integración",
	admin_roles_card_done_title: "Permiso de administrador retirado",
	admin_roles_label_modified: "Roles modificados",
	allwebhooks_card_count: "${count} webhooks",
	allwebhooks_button_delete: "Eliminar todo",
	role_members_card_title: "Miembros de ${role}",
	role_members_card_count: "${count} miembros",
	prevnames_card_title: "Nombres anteriores de ${user}",
	prevnames_card_count: "${count} nombres registrados",
	prevnames_button_erase: "Borrar mi historial",
	prevnames_label_username: "Nombre de usuario",
	prevnames_label_display_name: "Nombre visible",
	prevnames_label_nickname: "Apodo en ${guild}",
	emoji_card_title: "Emojis añadidos",
	emoji_card_count: "${count} emojis creados en ${guild}",
	util_leashlist_card_count: "${count} correas activas",
	util_leashlist_card_expires: "Expira",
	util_locknamelist_card_count: "${count} apodos bloqueados",
	util_locknamelist_card_by: "Bloqueado por ${user}",

	// Components V2 cards: /invites, /leaderboard, /addinvites, /removeinvites
	invites_card_title: "Estadísticas de invitaciones",
	invites_label_total: "Total",
	invites_label_regular: "Normales",
	invites_label_left: "Se fueron",
	invites_label_bonus: "Bonus",
	invites_label_invited_by: "Invitado por",
	leaderboard_card_title: "Clasificación de invitaciones",
	leaderboard_card_count: "${count} miembros clasificados en ${guild}",
	leaderboard_card_your_rank:
		"Tu puesto: ${rank}/${count} con ${invites} invitaciones",
	leaderboard_card_not_ranked: "Todavía no estás clasificado.",
	leaderboard_card_empty:
		"Nadie tiene invitaciones en este servidor todavía.",
	leaderboard_card_generated: "Generado en ${elapsed} ms",

	// /invites inviter
	invites_inviter_card_title: "Conexiones de invitación",
	invites_inviter_invited_by_unknown:
		"Desconocido — se unió antes del seguimiento o mediante el enlace personalizado.",
	invites_inviter_invited_title: "Invitados (${count})",
	invites_inviter_none: "${target} aún no ha invitado a nadie.",
	invites_inviter_more: "y ${count} más",

	// Components V2 cards: /fun caracteres, catsay, hack, hug, kiss, slap, love, poll, question, tweet, youtube
	caracteres_card_title: "Elige un estilo de texto",
	caracteres_card_result_title: "Tu texto en ${style}",
	caracteres_label_original: "Original",
	caracteres_label_converted: "Transformado",
	catsay_card_title: "El gato ha hablado",
	hack_card_title: "Hackeo completado",
	hack_label_ip: "Dirección IP",
	hack_label_email: "Correo electrónico",
	hack_label_password: "Contraseña",
	hug_card_title: "Hora del abrazo",
	hug_card_desc: "${author} le da un gran abrazo a ${target}.",
	kiss_card_title: "Un beso",
	kiss_card_desc: "${author} le da un beso a ${target}.",
	slap_card_title: "Una bofetada",
	slap_card_desc: "${author} le da una bofetada a ${target}.",
	love_card_title: "Calculadora del amor",
	love_card_desc: "**${user1}** + **${user2}** = `${percent}%` de amor",
	poll_card_title: "Encuesta de ${author}",
	poll_card_vote: "Reacciona con ${yes} para sí o ${no} para no.",
	question_card_title: "${author} pregunta",
	question_label_question: "Pregunta",
	question_label_answer: "Respuesta",
	tweet_card_title: "Nueva publicación de ${user}",
	youtube_card_title: "Nuevo comentario de ${user}",

	// Components V2 cards: fun animal pictures (/cat /dog /dolphin /duck /fox /frog /panda /squirrel) and random results (/dice /heads-tails /number /rate /gay /trans /stench /transgender)
	fun_card_cat_title: "Miau",
	fun_card_dog_title: "Guau guau",
	fun_card_dolphin_title: "Iii-iii, clic clic",
	fun_card_duck_title: "Cuac cuac",
	fun_card_fox_title: "Wa-pa-pa-pa-pa",
	fun_card_frog_title: "Croac croac",
	fun_card_panda_title: "Mwaa",
	fun_card_squirrel_title: "Chic-chic",
	fun_card_animal_hint: "Una imagen al azar, solo para ti.",
	fun_card_dice_title: "Tirada de dados",
	fun_card_coinflip_title: "Cara o cruz",
	fun_card_number_title: "Número aleatorio",
	fun_card_gay_title: "Gay-ómetro",
	fun_card_trans_title: "Trans-ómetro",
	fun_card_stench_title: "Apest-ómetro",
	fun_card_rate_title: "Mi nota",
	fun_card_transgender_title: "Avatar del orgullo trans",
	fun_label_dice: "Dados",
	fun_label_rolls: "Tiradas",
	fun_label_total: "Total",
	fun_label_result: "Resultado",
	fun_label_range: "Rango",
	fun_label_score: "Puntuación",
	fun_label_rated: "Evaluado",

	// Components V2 cards: /ban, /kick, /baninfo, /banlist, /mutelist, /warnlist, /unwarn, /rolepanel
	mod_label_moderator: "Moderador",
	mod_label_warn_id: "ID de la advertencia",
	ban_card_title: "Miembro baneado",
	kick_card_title: "Miembro expulsado",
	baninfo_card_title: "Baneo de ${user}",
	banlist_card_title: "Miembros baneados",
	banlist_card_count: "${count} miembros baneados",
	mutelist_card_title: "Miembros aislados",
	mutelist_card_count: "${count} miembros aislados",
	mutelist_card_ends: "Termina ${time}",
	mutelist_button_unmute_all: "Quitar todos los aislamientos",
	mutelist_card_cleared_title: "Aislamientos quitados",
	mutelist_card_cleared_desc: "${count} miembros pueden volver a hablar.",
	warnlist_card_title: "Advertencias de ${user}",
	unwarn_card_title: "Advertencia eliminada",
	warn_card_title: "Miembro advertido",
	warn_err_self: "${emoji_No} No puedes advertirte a ti mismo.",
	warn_err_bot: "${emoji_No} No se puede advertir a los bots.",
	warn_err_above:
		"${emoji_No} No puedes advertir a un miembro cuyo rol más alto es igual o superior al tuyo.",
	warn_dm_title: "Has recibido una advertencia",
	warn_label_date: "Fecha",
	warn_label_active: "Advertencias activas",
	warn_label_note: "Nota del staff",
	warn_label_sanction: "Sanción automática",
	warn_auto_reason: "Sanción automática: ${count} advertencias",
	warn_sanction_timeout: "Aislamiento temporal (${duration})",
	warn_sanction_kick: "Expulsión",
	warn_sanction_ban: "Baneo",
	warn_sanction_failed:
		"${sanction}, no aplicada: iHorizon no puede sancionar a este miembro",
	warn_expire_note: "las advertencias caducan a los ${days} días",
	warnlist_expired: "caducada",
	warnlist_card_active: "${active} activas · ${count} en total",
	warnconfig_title: "Ajustes de advertencias",
	warnconfig_label_expiry: "Caducidad",
	warnconfig_expiry_never: "Nunca: las advertencias cuentan para siempre",
	warnconfig_expiry_days: "A los ${days} días",
	warnconfig_label_rules: "Sanciones automáticas",
	warnconfig_no_rules:
		"Ninguna: las advertencias nunca activan una sanción por sí solas",
	warnconfig_rule_line: "**${count}** advertencias → ${sanction}",
	warnconfig_saved: "Ajustes guardados.",
	warnconfig_err_duration:
		"${emoji_No} Un aislamiento necesita una duración de 1 minuto a 28 días (p. ej. `1h`, `2d`).",
	warnconfig_err_count:
		"${emoji_No} El umbral debe ir de 1 a 100 advertencias.",
	warnconfig_err_rules:
		"${emoji_No} 10 sanciones automáticas como máximo: quita una primero.",
	warnconfig_err_expiry:
		"${emoji_No} La caducidad debe ir de 0 (nunca) a 365 días.",
	warnconfig_err_sanction:
		"${emoji_No} Elige una sanción para este umbral (o `none` para quitarlo).",
	warnconfig_hint:
		"Añadir una sanción: `/mod warnconfig threshold:3 sanction:timeout duration:1h` · quitarla: `sanction:none` · caducidad: `expire-days:30` (0 = nunca)",
	clearwarn_card_title: "Advertencias borradas",
	clearwarn_card_desc:
		"Se han quitado las ${count} advertencias de ${member}.",
	clear_allwarns_card_title: "Todas las advertencias eliminadas",
	mod_label_duration: "Duración",
	mod_label_ends: "Termina",
	mod_label_channel: "Canal",
	mod_label_messages: "Mensajes eliminados",
	mod_label_target: "Se aplica a",
	tempmute_card_title: "Miembro aislado temporalmente",
	unmute_card_title: "Aislamiento retirado",
	unban_card_title: "Miembro desbaneado",
	tempban_card_title: "Miembro baneado temporalmente",
	temprole_card_title: "Rol temporal dado",
	clear_card_title: "Mensajes eliminados",
	lock_card_title: "Canal bloqueado",
	unlock_card_title: "Canal desbloqueado",
	lockall_card_title: "Servidor bloqueado",
	unlockall_card_title: "Servidor desbloqueado",
	lockall_failed_label: "Sin cambios",
	rolepanel_card_done_title: "Roles actualizados",
	rolepanel_label_added: "Añadidos",
	rolepanel_label_removed: "Quitados",
	rolepanel_label_refused: "Rechazados",

	// /stats rebuilt: Components V2 card and resvg pages
	stats_locale: "es-ES",
	stats_view_overview: "Resumen",
	stats_view_overview_desc: "Totales, tendencia y canales favoritos",
	stats_view_rhythm: "Ritmo",
	stats_view_rhythm_desc: "Cuándo ocurre, hora a hora",
	stats_view_members: "Miembros",
	stats_view_members_desc: "Quién escribe y quién está en voz",
	stats_view_channels: "Canales",
	stats_view_channels_desc: "Los canales de texto y voz más activos",
	stats_select_placeholder: "Elige una vista",
	stats_label_messages: "Mensajes",
	stats_label_voice: "Tiempo en voz",
	stats_label_active_days: "Días activos",
	stats_label_rank: "Puesto",
	stats_label_active_members: "Miembros activos",
	stats_label_members: "Miembros",
	stats_label_peak: "Pico",
	stats_label_avg_length: "Longitud media",
	stats_label_sessions: "Sesiones de voz",
	stats_label_longest_session: "Sesión más larga",
	stats_label_best_streak: "Mejor racha",
	stats_note_change_up: "+${change} % vs semana pasada",
	stats_note_change_down: "-${change} % vs semana pasada",
	stats_note_new: "Nuevo esta semana",
	stats_note_steady: "Igual que la semana pasada",
	stats_note_streak: "Racha de ${days} días",
	stats_note_rank_of: "de ${count} miembros",
	stats_note_unranked: "Aún sin puesto",
	stats_note_chars: "caracteres por mensaje",
	stats_note_avg_session: "${duration} de media",
	stats_note_days_in_row: "días seguidos",
	stats_chart_daily: "Actividad diaria",
	stats_chart_voice_minutes: "Voz (min)",
	stats_chart_messages_per_day: "Mensajes por día",
	stats_text_channels: "Canales de texto",
	stats_voice_channels: "Canales de voz",
	stats_top_messages: "Más mensajes",
	stats_top_voice: "Más tiempo en voz",
	stats_heat_messages: "Mensajes",
	stats_heat_voice: "Voz",
	stats_peak_note: "Pico: ${day} ${hour}",
	stats_empty: "Nada todavía",
	stats_footer_zone: "Horas en ${zone} · últimos 30 días",
	stats_title_user: "Actividad de ${user}",
	stats_title_guild: "Actividad en ${guild}",
	stats_title_channel: "Actividad en ${channel}",
	stats_title_compare: "${a} y ${b}",
	stats_title_top_messages: "Top mensajes",
	stats_title_top_voice: "Top voz",
	stats_period_1d: "Últimas 24 horas",
	stats_period_7d: "Últimos 7 días",
	stats_period_30d: "Últimos 30 días",
	stats_insight_peak: "Más activo el ${day} hacia las ${hour}.",
	stats_insight_up: "${change} % más mensajes que la semana pasada.",
	stats_insight_down: "${change} % menos mensajes que la semana pasada.",
	stats_insight_channel: "Canal favorito: ${channel}.",
	stats_insight_streak: "Activo ${days} días seguidos.",
	stats_insight_leader: "${user} lidera con ${value}.",
	stats_insight_compare:
		"${user} va por delante en ${count} de ${total} medidas.",
	stats_insight_tie: "Muy igualados.",
	stats_compare_same: "Elige dos miembros distintos.",
	stats_wrong_channel: "Elige un canal de texto o de voz.",

	// /stats rebuilt: Components V2 card and resvg pages
	stats_card_no_data: "No hay actividad registrada en los últimos 30 días.",

	// /music apo panel
	music_apo_panel_title: "Equalizer APO",
	music_apo_panel_on: "Módulo activado",
	music_apo_panel_off: "Módulo desactivado",
	music_apo_panel_applied: "Aplicada por defecto: **${name}**",
	music_apo_panel_nothing_applied:
		"Ninguna configuración aplicada por defecto",
	music_apo_panel_count:
		"${count}/${max} configuraciones · la aplicada moldea todo lo que suena en el servidor",
	music_apo_panel_empty:
		"Aún no hay configuraciones. Añade un archivo .txt de Equalizer APO con el botón de abajo.",
	music_apo_badge_applied: "Aplicada",
	music_apo_badge_frozen: "Congelada",
	music_apo_config_meta:
		"por ${user} · cambiada ${time} · ${lines} líneas · ${size}",
	music_apo_button_manage: "Gestionar",
	music_apo_button_add: "Añadir configuración",
	music_apo_button_enable: "Activar",
	music_apo_button_disable: "Desactivar",
	music_apo_button_apply: "Aplicar por defecto",
	music_apo_button_unapply: "Dejar de aplicar",
	music_apo_button_rename: "Renombrar",
	music_apo_button_replace: "Reemplazar archivo",
	music_apo_button_freeze: "Congelar",
	music_apo_button_unfreeze: "Descongelar",
	music_apo_button_delete: "Eliminar",
	music_apo_button_confirm_delete: "Eliminar definitivamente",
	music_apo_button_cancel: "Cancelar",
	music_apo_frozen_note:
		"Congelada por ${user}: se puede aplicar, pero no renombrar, reemplazar ni eliminar.",
	music_apo_confirm_delete: "¿Eliminar **${name}**? No se puede deshacer.",
	music_apo_modal_add_title: "Añadir configuración APO",
	music_apo_modal_replace_title: "Reemplazar el archivo",
	music_apo_modal_rename_title: "Renombrar la configuración",
	music_apo_field_name: "Nombre",
	music_apo_field_name_desc:
		"Se muestra en el panel, ${max} caracteres como máximo",
	music_apo_field_file: "Archivo de Equalizer APO",
	music_apo_field_file_desc:
		"Un archivo .txt, de ${kb} KiB y ${lines} líneas de comandos como máximo",
	music_apo_no_permission:
		"${emoji} Solo los administradores y dueños del servidor pueden gestionar sus configuraciones APO.",
	music_apo_full:
		"${emoji} Este servidor ya tiene ${max} configuraciones. Elimina una primero.",
	music_apo_name_taken:
		"${emoji} Ya hay una configuración llamada **${name}**.",
	music_apo_name_empty: "${emoji} Ponle un nombre a la configuración.",
	music_apo_not_txt: "${emoji} Envía un archivo .txt.",
	music_apo_too_big: "${emoji} El archivo supera los ${kb} KiB.",
	music_apo_too_many_lines:
		"${emoji} El archivo tiene más de ${lines} líneas de comandos.",
	music_apo_empty_file: "${emoji} El archivo está vacío.",
	music_apo_frozen:
		"${emoji} **${name}** está congelada: descongélala primero.",
	music_apo_cannot_unfreeze:
		"${emoji} Solo ${user}, los dueños del servidor o del bot pueden descongelarla.",
	music_apo_saved: "${emoji} **${name}** guardada (${stages} etapas).",
	// /shards
	shards_title: "Shards",
	shards_description:
		"${botName} funciona en ${shardCount} shards: cada uno es un proceso que se ocupa de una parte de los servidores.",
	shards_state: "Estado",
	shards_here: "Este servidor está en el shard **${shardId}**.",
	shards_browse: "Pasa las páginas para ver cada shard.",
	shards_this_server: "Shard de este servidor",
	shards_share: "${percent} % de los servidores",
	shards_offline:
		"Este shard no responde: se está reiniciando o está bloqueado.",
	// /shards (bot owners) and the shard card
	shardinfo_title: "Información de los shards",
	shardinfo_location:
		"Este servidor está en el shard **${shardId}**. Comando gestionado por el shard **${handlerShardId}**, proceso `${pid}`.",
	shardinfo_member_data:
		"Número de miembros: **${exactCount}** exactos, **${approximateCount}** aproximados, **${missingCount}** sin datos",
	shardinfo_offline_shards: "Shards sin respuesta: ${shards}",
	shardinfo_section_unavailable: "Servidores no disponibles",
	shardinfo_section_approximate: "Servidores con número aproximado",
	shardinfo_section_missing: "Servidores sin datos de miembros",
	shardinfo_card_title: "Shards de iHorizon",
	shardinfo_card_summary: "Generado por el shard ${shardId} · proceso ${pid}",
	shardinfo_card_pill: "${onlineCount}/${shardCount} en línea",
	shardinfo_card_shard: "Shard ${shardId}",
	shardinfo_card_state_online: "En línea",
	shardinfo_card_state_starting: "Conectando",
	shardinfo_card_state_offline: "Desconectado",
	shardinfo_card_no_response: "Sin respuesta",
	shardinfo_card_servers: "Servidores",
	shardinfo_card_servers_unit: "servidores",
	shardinfo_card_servers_detail: "${unavailableCount} no disponibles",
	shardinfo_card_members: "Miembros",
	shardinfo_card_members_detail: "${averageCount} por servidor",
	shardinfo_card_ping: "Ping medio",
	shardinfo_card_ping_detail: "Máximo: ${ping}",
	shardinfo_card_shard_ping: "Ping",
	shardinfo_card_memory: "Memoria",
	shardinfo_card_memory_detail: "${size} por shard",
	shardinfo_card_voice: "Voz",
	shardinfo_card_voice_detail: "${channelCount} canales",
	shardinfo_card_channels: "Canales",
	shardinfo_card_uptime: "Actividad",
	shardinfo_card_chart_servers: "Servidores por shard",
	shardinfo_card_chart_members: "Miembros por shard",
	shardinfo_card_chart_average: "Media: ${value}",
	shardinfo_card_unit_day: "d",
	shardinfo_card_unit_hour: "h",
	shardinfo_card_unit_minute: "min",
	// ?status-embed
	status_panel_title: "# ${emoji_Logo} Estado de iHorizon",
	status_panel_headline:
		"${state} **${label}** · ${upCount}/${totalCount} servicios en línea",
	status_panel_label_operational: "Todos los sistemas operativos",
	status_panel_label_maintenance: "Mantenimiento en curso",
	status_panel_label_degraded: "Interrupción parcial",
	status_panel_label_major: "Interrupción grave",
	status_panel_button: "Página de estado",
	status_panel_group: "### ${emoji_Server_Stats} ${name}",
	status_panel_group_core: "Servicios principales",
	status_panel_service_gateway: "HorizonGateway (API)",
	status_panel_service_wavyzon: "Wavyzon (música)",
	status_panel_service_website: "Sitio web de iHorizon",
	status_panel_row: "${status} **${name}** · ${detail}",
	status_panel_row_detail: "`${ping} ms` · `${uptime}`",
	status_panel_row_offline: "Sin conexión",
	status_panel_row_maintenance: "En mantenimiento",
	status_panel_row_pending: "Comprobando",
	status_panel_incident: "### ${emoji_Warning_Icon} ${title}\n${content}",
	status_panel_footer:
		"-# ${emoji_Timer} Actualizado ${time} · se renueva cada minuto",
	status_panel_kuma_unavailable:
		"-# ${emoji_Warn} Uptime Kuma no responde, se muestran las comprobaciones del bot.",
	status_panel_loading:
		"${emoji_Discord_Loading} Cargando el panel de estado...",
	status_panel_card_title: "Estado de la infraestructura",
	status_panel_card_summary: "${upCount}/${totalCount} servicios en línea",
	status_panel_card_uptime_24h: "Disponibilidad 24h",
	status_panel_card_uptime_30d: "Disponibilidad 30d",
	status_panel_card_response: "Respuesta media",
	status_panel_card_ws: "Ping de Discord",
	status_panel_card_col_history: "Últimas 60 comprobaciones",
	status_panel_card_col_ping: "Ping",
	status_panel_card_col_uptime: "30d",
	status_panel_card_chart: "Tiempo de respuesta medio",

	// i18n sweep 2026-11: buttons, embeds and selects that were hard-coded
	button_invite_ihorizon: "Invitar a iHorizon",
	dm_only_server_desc:
		"# ¡Uy!\n\nEstás usando iHorizon en una conversación privada, pero este comando solo funciona en un servidor de Discord.\n\n¡Añádeme a un servidor para usarlo!",
	topgg_vote_button: "Votar por iHorizon",
	dm_message_from: "Mensaje de ${guild}",
	dm_message_by: "Mensaje de ${user}",
	ticket_panel_button_saved: "Guardado",
	economy_balance_wallet_title: "Cartera de ${user}",
	reactionroles_help_embed_title: "Ayuda de /reactionroles",
	command_error_title: "**El comando tuvo un problema.**",
	command_error_report:
		"**Por favor, informa de este problema con `/report`.**",
	command_cannot_answer_dm:
		"${emoji_No} No pude responder a tu comando en ${channel} en **${guildName}**: me falta ${permissions} en ese canal. Pide a un administrador del servidor que me lo dé, o usa el comando en otro canal.",
	guild_blacklisted_leave_desc:
		"Hola <@${ownerId}>, lo siento, pero estás en la lista negra de iHorizon.\nPor eso abandono tu servidor. Si tienes preguntas, contacta con mis desarrolladores.\n\nGracias por tu comprensión.",
	owner_guild_title: "Propietarios del servidor",
	var_discord_permission: "Permiso de Discord",
	rate_nothing: "nada",
	embed_default_footer: "Pie de página",
	music_history_file_title:
		"Historial musical de ${guild} (últimos 30 días, de más reciente a más antiguo)",
	music_history_requested_by: "pedido por ${user}",
	music_history_live: "en directo",
	tempvoice_region_singapore: "Singapur",
	tempvoice_region_sydney: "Australia (Sídney)",
	tempvoice_region_russia: "Rusia",
	tempvoice_region_india: "India",
	tempvoice_region_hongkong: "Hong Kong",
	tempvoice_region_southafrica: "Sudáfrica",
	tempvoice_region_rotterdam: "Países Bajos (Róterdam)",
	tempvoice_region_japan: "Japón (Tokio)",
	tempvoice_region_southkorea: "Corea del Sur",
	tempvoice_region_useast: "EE. UU. Este",
	tempvoice_region_ussouth: "EE. UU. Sur",
	tempvoice_region_uswest: "EE. UU. Oeste",
	tempvoice_region_uscentral: "EE. UU. Centro",
	tempvoice_region_brazil: "Brasil",

	// logs V2 cards
	logs_ban_add_title: "Miembro baneado",
	logs_ban_remove_title: "Miembro desbaneado",
	logs_kick_title: "Miembro expulsado",
	logs_boost_add_title: "Nuevo boost",
	logs_boost_remove_title: "Boost retirado",
	logs_channel_update_title: "Canal actualizado",
	logs_message_delete_title: "Mensaje eliminado",
	logs_message_update_title: "Mensaje editado",
	logs_roles_update_title: "Roles actualizados",
	logs_voice_title: "Actividad de voz",
	logs_channel_label: "Canal",
	logs_jump_to_message: "Ir al mensaje",
	logs_message_delete_embeds:
		"Los embeds del mensaje (${count}) se muestran justo debajo.",

	// schedule V2 cards
	schedule_reminder_title: "¡El recordatorio #${scheduleCode} ha vencido!",

	// invites V2 cards
	invites_reset_title: "Restablecer el gestor de invitaciones",

	// economy V2 cards
	economy_leaderboard_your_rank:
		"Tu posición: **#${rank}** de ${count} · ${wealth}",
	economy_leaderboard_not_ranked: "Todavía no estás en la clasificación.",
	economy_leaderboard_count: "${count} miembro(s) clasificado(s)",

	// guildconfig V2 cards
	guildconfig_perm_level: "Nivel ${level}",
	guildconfig_antiexe_enabled:
		"🔐 **Anti-Bin** activado: los archivos ejecutables se eliminarán.",
	guildconfig_antiexe_disabled:
		"🔓 **Anti-Bin** desactivado: los archivos ejecutables vuelven a estar permitidos.",
	guildconfig_list_react_title: "Reacciones automáticas",

	// hard-coded strings
	warn_reason_piconly: "Sanción automática: canal solo de imágenes",
	warn_reason_antiexe: "Anti-Exe: envió un archivo ejecutable",
	warn_reason_punishpub: "Sanción automática: publicidad",
	warn_reason_antispam: "Sanción automática: spam",
	automod_block_custom_message: "iHorizon bloqueó este mensaje",
	derogation_role_name: "gestionado por iHorizon",
	ticket_transcript_footer: "Mensajes exportados: {count}",
	music_playlist_fallback_name: "Lista de ${platform}",
	music_apo_node_unreachable:
		"no se puede contactar con el servidor de audio (${message})",

	// owner list refusal
	owner_list_not_allowed:
		"Solo el propietario del servidor y los miembros de la lista de propietarios del servidor pueden usar este comando.",

	// owner list & permission rules fix
	owner_list_only_discord_owner:
		"Solo el propietario del servidor (el propietario en Discord) puede quitar a alguien de la lista de propietarios o poner en la lista negra a un miembro de esa lista.",

	// warnings fix
	warn_err_owner:
		"${emoji_No} No puedes advertir al propietario del servidor.",
	warn_sanction_kept:
		"${sanction} no aplicado: el aislamiento actual del miembro dura más y se mantiene (termina ${until})",
	clear_allwarns_log_desc:
		"Se han eliminado ${count} advertencias de ${members} miembros.",

	// embeds fix
	embed_replace_not_bot_message:
		"¡Solo puedo reemplazar el embed de un mensaje que yo mismo haya enviado!",
	embed_save_uploads_dropped:
		"-# Las imágenes subidas como archivo no se guardan en un embed guardado: solo existen en este mensaje. Usa un enlace de imagen para que se muestre en todos los lugares donde se use este ID.",

	// authrestore fix
	rc_forcejoin_nobody:
		"Todos los miembros verificados ya están en este servidor: no hay nadie que añadir. Tu clave no ha cambiado.",
	rc_forcejoin_failed:
		"La unión forzada no pudo empezar: HorizonGateway la rechazó o no responde. No se añadió a nadie y tu clave no ha cambiado.",
	rc_forcejoin_stopped:
		"La unión forzada se detuvo antes de terminar. Los miembros contados arriba se añadieron y tu clave ya se ha reemplazado: aquí va la nueva.",

	// logs fix
	logs_antispam_title_mute: "[AntiSpam] Nuevo silencio",
	logs_antispam_title_kick: "[AntiSpam] Nueva expulsión",
	logs_antispam_title_ban: "[AntiSpam] Nuevo baneo",
	logs_antispam_desc_mute: "${bot} ha **silenciado** a ${user}",
	logs_antispam_desc_kick: "${bot} ha **expulsado** a ${user}",
	logs_antispam_desc_ban: "${bot} ha **baneado** a ${user}",

	// backup refusal
	backup_use_not_allowed:
		"Solo el propietario del servidor puede usar las copias de seguridad aquí. Puede abrirlas a todos los administradores con `/backup manage`.",

	// authrestore fix
	rc_set_key_already_set:
		"Este servidor ya tiene una clave de AuthRestore, así que no he creado otra: volver a ejecutar `/authrestore set` la reemplazaría y la clave actual dejaría de funcionar.\nPara empezar de nuevo con otra clave, ejecuta primero `/authrestore delete` (quita el botón de verificación; los miembros ya verificados se conservan) y luego vuelve a ejecutar `/authrestore set`.",

	// google forms
	gforms_new_response: "Nueva respuesta a **${form}**",
	gforms_test_mark: "Respuesta de prueba: no se cuenta en las estadísticas",
	gforms_label_member: "Miembro",
	gforms_member_not_found: "${query} (no encontrado en el servidor)",
	gforms_label_submitted: "Enviada",
	gforms_no_answer: "Sin respuesta",
	gforms_more_answers: "+${count} respuestas más",
	gforms_role_reason: "Respuesta de Google Forms (${name})",
	gforms_review_accept: "Aceptar",
	gforms_review_refuse: "Rechazar",
	gforms_review_pending: "Esperando una decisión",
	gforms_review_accepted: "✅ Aceptada por ${user} ${time}",
	gforms_review_refused: "❌ Rechazada por ${user} ${time}",
	gforms_review_reason: "Motivo: ${reason}",
	gforms_review_not_reviewer:
		"Solo los revisores de este formulario pueden decidir.",
	gforms_review_already: "Esta solicitud ya ha sido decidida.",
	gforms_review_not_found: "Esta solicitud ya no existe.",
	gforms_review_modal_title: "Rechazar la solicitud",
	gforms_review_modal_reason: "Motivo (opcional, enviado al solicitante)",
	gforms_review_dm_title: "Tu solicitud",
	gforms_review_dm_accepted:
		"Tu solicitud **${name}** en **${guild}** ha sido aceptada.",
	gforms_review_dm_refused:
		"Tu solicitud **${name}** en **${guild}** ha sido rechazada.",
	gforms_blacklist_refused:
		"❌ Rechazada automáticamente: lista negra (${list})",
	gforms_blacklist_no_roles: "Roles no dados: lista negra (${list})",
	gforms_blacklist_form: "este formulario",
	gforms_blacklist_server: "servidor",
	gforms_blacklist_bot: "global de iHorizon",
	gforms_blacklist_by: "Automático (lista negra)",
	gforms_blacklist_reason: "Solicitante en una lista negra (${list})",

	// /confession panel
	confession_panel_button_default_label: "Confesar",
	confession_card_title: "Confesiones anónimas",
	confession_card_text:
		"¿Tienes algo en mente? Escríbelo aquí, nadie tiene por qué saber que fuiste tú.",
	confession_card_anonymous:
		"**Anónimo por defecto**: tu nombre solo aparece si eliges mostrarlo en el formulario.",
	confession_card_logs:
		"**Moderado**: si los registros de confesiones están activados, el equipo del servidor puede ver quién escribió una confesión.",
	confession_card_thread:
		"**Respuestas**: cada confesión abre un hilo, y su botón permite a todos responder de forma anónima.",
	confession_card_cooldown: "**Tiempo entre dos confesiones**: ${time}",
	confession_card_paused: "Las confesiones están desactivadas por ahora.",
	confession_card_signed: "Firmada por ${author}",
	confession_card_unsigned: "Anónima",
	confession_reply_card: "Respuesta anónima",
	confession_panel_title: "Panel de confesiones",
	confession_panel_state_on: "Las confesiones están activadas",
	confession_panel_state_off: "Las confesiones están desactivadas",
	confession_panel_field_channel: "Canal del panel",
	confession_panel_no_channel: "aún no publicado",
	confession_panel_field_threads: "Hilos de discusión",
	confession_panel_value_on: "activados",
	confession_panel_value_off: "desactivados",
	confession_panel_field_cooldown: "Tiempo de espera",
	confession_panel_field_embed: "Embed",
	confession_panel_embed_default: "la tarjeta de iHorizon",
	confession_panel_embed_missing:
		"`${code}` no encontrado, se muestra el embed predeterminado",
	confession_panel_field_button: "Botón",
	confession_panel_channel_placeholder: "Publicar el panel en…",
	confession_panel_action_enable: "Activar",
	confession_panel_action_disable: "Desactivar",
	confession_panel_action_threads_on: "Activar hilos",
	confession_panel_action_threads_off: "Desactivar hilos",
	confession_panel_action_cooldown: "Tiempo de espera",
	confession_panel_action_edit_button: "Texto y emoji",
	confession_panel_action_reset_button: "Restablecer botón",
	confession_panel_action_embed: "Código de embed",
	confession_panel_style_placeholder: "Color del botón",
	confession_panel_style_primary: "Azul",
	confession_panel_style_secondary: "Gris",
	confession_panel_style_success: "Verde",
	confession_panel_style_danger: "Rojo",
	confession_panel_modal_cooldown_title: "Espera entre confesiones",
	confession_panel_modal_cooldown_label: "Tiempo entre dos confesiones",
	confession_panel_modal_cooldown_desc: "Por ejemplo 30s, 10m o 3h.",
	confession_panel_modal_button_title: "Botón del panel",
	confession_panel_modal_label_label: "Texto",
	confession_panel_modal_label_desc:
		"De 1 a 80 caracteres. Vacío: «${default}».",
	confession_panel_modal_emoji_label: "Emoji",
	confession_panel_modal_emoji_desc:
		"Un emoji unicode o del servidor (<:nombre:id>). Vacío: ninguno.",
	confession_panel_modal_embed_title: "Embed del panel",
	confession_panel_modal_embed_label: "Código de embed",
	confession_panel_modal_embed_desc:
		"Un código guardado con /embed. Vacío: el embed predeterminado.",
	confession_panel_emoji_invalid:
		"Esto no es un emoji que se pueda poner en un botón.",
	confession_panel_emoji_unusable:
		"No puedo usar este emoji: debe ser de este servidor.",
	confession_panel_embed_not_found:
		"No se encontró ningún embed con el código `${code}`.",
	confession_panel_cooldown_invalid:
		"Este tiempo no es válido. Usa por ejemplo 30s, 10m o 3h.",
	confession_panel_channel_no_access:
		"Debes poder ver ${channel} y enviar mensajes allí.",
	confession_panel_send_failed:
		"No pude publicar el panel en ${channel}: revisa mis permisos allí.",
	confession_panel_posted: "Panel publicado en ${channel}.",
	confession_panel_saved: "Guardado.",
	confession_panel_saved_refreshed:
		"Guardado, el panel publicado está actualizado.",
	confession_panel_saved_not_refreshed:
		"Guardado. No se pudo actualizar el panel publicado: elige de nuevo su canal para volver a publicarlo.",
	confession_panel_expired:
		"Este panel ha caducado, vuelve a ejecutar el comando.",

	// Music library on Discord: Love button, /music playlist
	music_love_button: "Me gusta",
	music_love_added:
		"${emoji_Player_Love} **${track}** ya está en tus ${playlist}.",
	music_love_already: "**${track}** ya está en tus ${playlist}.",
	music_love_remove_button: "Quitar de ${playlist}",
	music_love_removed: "**${track}** se quitó de tus ${playlist}.",
	music_love_limit:
		"Tus ${playlist} están llenas (${max} como máximo): quita algunas primero desde el reproductor del panel.",
	music_love_unavailable:
		"**${track}** no se puede añadir a tus ${playlist}.",
	music_playlist_title: "Tu biblioteca musical",
	music_playlist_stats: "Playlists: ${playlists}/${max}",
	music_playlist_tracks: "Canciones: ${count}",
	music_playlist_no_playlists:
		"Aún no hay playlists: créalas desde el reproductor del panel.",
	music_playlist_empty:
		"Tu biblioteca está vacía por ahora. Pulsa **${button}** en el reproductor para guardar la canción actual en tus ${playlist}, o crea playlists en el panel: ${url}",
	music_playlist_select: "Abrir una playlist",
	music_playlist_play: "Reproducir",
	music_playlist_back: "Volver",
	music_playlist_no_tracks: "Esta lista está vacía.",
	music_playlist_queued:
		"**${name}** se añadió a la cola (canciones: ${count}).",
	music_playlist_not_found:
		"No se encontró ninguna playlist con ese nombre: aquí está tu biblioteca.",
	music_playlist_gone: "Esta playlist ya no existe.",

	// Boost message (/guildconfig set boost-message)
	boostmsg_panel_title: "Mensaje de mejora",
	boostmsg_panel_desc:
		"Agradece a los miembros que mejoran el servidor y despídete cuando su mejora termine.",
	boostmsg_side_boost: "Mejora",
	boostmsg_side_unboost: "Fin de mejora",
	boostmsg_field_status: "Estado:",
	boostmsg_field_channel: "Canal:",
	boostmsg_field_dm: "Mensaje directo:",
	boostmsg_field_text: "Texto:",
	boostmsg_field_embed: "Embed:",
	boostmsg_field_message: "Mensaje",
	boostmsg_field_variables: "Variables",
	boostmsg_on: "Activado",
	boostmsg_off: "Desactivado",
	boostmsg_none: "Ninguno",
	boostmsg_default_label: "texto predeterminado",
	boostmsg_text_needed_hint: "Sin embed, el texto se envía de todos modos.",
	boostmsg_no_target_hint:
		"Activado, pero no se enviará nada: elige un canal o activa el mensaje directo.",
	boostmsg_variables_help:
		"{boostCount}: número de mejoras del servidor · {boostTier}: nivel de mejora (0 a 3)",
	boostmsg_button_enable: "Activar",
	boostmsg_button_disable: "Desactivar",
	boostmsg_button_dm_enable: "Activar MD",
	boostmsg_button_dm_disable: "Desactivar MD",
	boostmsg_button_text_enable: "Activar texto",
	boostmsg_button_text_disable: "Desactivar texto",
	boostmsg_button_message: "Editar mensaje",
	boostmsg_button_embed: "Código de embed",
	boostmsg_button_test: "Enviar una prueba",
	boostmsg_channel_placeholder:
		"Canal donde se publica el mensaje (vacío = ninguno)",
	boostmsg_channel_invalid:
		"Este canal no se puede usar: elige un canal de texto o de anuncios.",
	boostmsg_channel_no_access:
		"Necesitas ver ${channel} y enviar mensajes allí para elegirlo.",
	boostmsg_channel_bot_no_access:
		"No puedo ver ${channel} ni enviar mensajes allí: dame acceso primero.",
	boostmsg_modal_message_title: "Mensaje de mejora",
	boostmsg_modal_message_label: "Mensaje (vacío = texto predeterminado)",
	boostmsg_modal_embed_title: "Código de embed",
	boostmsg_modal_embed_label: "Código de embed (vacío = ninguno)",
	boostmsg_embed_not_found:
		"No hay ningún embed guardado con el código `${embed_id}`: no se cambió nada.",
	boostmsg_test_tag: "Prueba del mensaje de mejora (${side})",
	boostmsg_test_nothing:
		"Nada que enviar: elige un canal o activa el mensaje directo.",
	boostmsg_test_channel_ok: "Prueba publicada en ${channel}.",
	boostmsg_test_channel_fail:
		"No se pudo publicar la prueba en ${channel} (¿faltan permisos?).",
	boostmsg_test_dm_ok: "Prueba enviada por mensaje directo.",
	boostmsg_test_dm_fail:
		"No se pudo entregar el MD (¿mensajes directos cerrados?).",
	boostmsg_default_boost:
		"💎 ¡Muchísimas gracias, {memberMention}, por mejorar **{guildName}**! Gracias a ti, el servidor tiene ahora {boostCount} mejoras (nivel {boostTier}).",
	boostmsg_default_unboost:
		"{memberMention} ya no mejora **{guildName}**. ¡Gracias por tu apoyo durante todo este tiempo! 💜",

	// Bot banner (help, temporary voice panels): https://bot.ihorizon.org/assets/img/banner/ihrz_{lang}.png, rendered by the ihorizon-videos project
	banner_tagline: "Un solo bot. Todo."
} satisfies LanguageData;
