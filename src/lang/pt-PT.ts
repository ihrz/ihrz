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
	guildconfig_ai_assistant_enabled: "O assistente de IA do iHorizon está agora ativado neste servidor.",
	guildconfig_ai_assistant_disabled: "O assistente de IA do iHorizon está agora desativado neste servidor — deixará de responder a menções.",
	// Basic language file for iHorizon Discord Bot
	// pt-PT: Português

	// Variable
	var_member: "Membros",
	var_user: "Usuário",
	var_author: "Autor",
	var_reason: "Razão",
	var_guild: "Guilda",
	var_sanction: "Sanção",
	var_time: "Tempo",
	var_message: "Mensagem",
	var_no_set: "Não definido",
	var_none: "Nenhum",
	var_roles: "Papéis",
	var_names: "Nomes",
	var_text_channel: "Canal de texto",
	var_voice_channel: "Canal de voz",
	var_creator: "Criador",
	var_doesnt_have_permissions:
		"Você não está autorizado a fazer isso. Você precisa da permissão {permission}.",
	var_ihorizon: "iHorizon",
	var_developer: "Desenvolvedor",
	var_chance: "Sorte",
	var_other: "Outro",
	var_unknown: "Desconhecido",
	var_secure: "Seguro",
	var_unsecure: "Inseguro",
	var_prefix: "Prefixo",
	var_slash: "Barra",
	var_discord: "Discord",
	var_network: "Rede",
	var_latency: "Latência",
	var_bot: "Bot",
	var_true: "Verdadeiro",
	var_false: "Falso",
	var_enabled: "Habilitado",
	var_disabled: "Desabilitado",
	var_yes: "Sim",
	var_no: "Não",
	var_colour: "Cor",
	var_length: "Comprimento",
	var_good: "Bom",
	var_size: "Tamanho",
	var_level: "Nível",
	var_add: "Adicionar",
	var_remove: "Remover",
	var_edit: "Editar",
	var_confirm: "Confirmar",
	var_succes: "Sucesso",
	var_page: "Página",
	var_previous: "Anterior",
	var_next: "Seguinte",
	var_permission: "Permissão",
	var_usage: "Uso",
	var_aliases: "Apelidos",
	var_dont_have_perm:
		"Não tem as permissões necessárias para fazer isto. (Requer permissão {perm})",
	var_bot_missing_perm:
		"Não consigo fazer isto aqui: falta-me a permissão {perm}. Atribui-a ao meu cargo e tenta novamente.",
	var_price: "Preço",
	var_boost: "Impulso",
	var_uses: "Usos",
	var_vc_stats: "Estatísticas de voz",
	var_1d: "1 dia",
	var_7d: "7 dias",
	var_14d: "14 dias",
	var_year: "ano(s)",
	var_mo: "mês(es)",
	var_w: "semana(s)",
	var_d: "dia(s)",
	var_h: "hora(s)",
	var_m: "minuto(s)",
	var_s: "segundo(s)",
	var_ms: "milissegundo(s)",
	var_banned_user: "Utilizador(es) Banido(s)",
	var_no_one_banned: "Ninguém está banido neste servidor.",
	var_category: "Categoria",
	var_total: "Total",
	var_online_members: "Membro(s) online",
	var_boost_level: "Nível de impulso",
	var_features: "Funcionalidades",
	var_guild_icon: "Ícone do servidor",
	var_guild_banner: "Banner do servidor",
	var_guild_splash: "Tela inicial do servidor",
	var_unknown_guild_name: "Nome de servidor desconhecido",
	var_preview: "Pré-visualização",
	var_form: "Formulário",
	var_original_message: "Mensagem original",
	var_click_here: "Clique aqui",
	var_s_message: "mensagem de {nickname}",
	var_source: "Música de: ",
	var_online_call: "Em chamada de voz",
	var_online: "Online",
	var_stream: "Em transmissão",
	var_boosts: "Boosts",
	var_muted: "Silenciado",
	var_camera: "Câmara ligada",

	// Discord Permission Name
	perm_createinstantinvite_name: "Criar Convite Instantâneo",
	perm_kickmembers_name: "Expulsar Membros",
	perm_banmembers_name: "Banir Membros",
	perm_administrator_name: "Administrador",
	perm_managechannels_name: "Gerenciar Canais",
	perm_manageguild_name: "Gerenciar Servidor",
	perm_addreactions_name: "Adicionar Reações",
	perm_viewauditlog_name: "Visualizar Registro de Auditoria",
	perm_priorityspeaker_name: "Falar com Prioridade",
	perm_stream_name: "Transmitir",
	perm_viewchannel_name: "Ver Canal",
	perm_sendmessages_name: "Enviar Mensagens",
	perm_sendttsmessages_name: "Enviar Mensagens TTS",
	perm_managemessages_name: "Gerenciar Mensagens",
	perm_embedlinks_name: "Inserir Links",
	perm_attachfiles_name: "Anexar Arquivos",
	perm_readmessagehistory_name: "Ler Histórico de Mensagens",
	perm_mentioneveryone_name: "Mencionar Todos",
	perm_useexternalemojis_name: "Usar Emojis Externos",
	perm_viewguildinsights_name: "Ver Insights do Servidor",
	perm_connect_name: "Conectar",
	perm_speak_name: "Falar",
	perm_mutemembers_name: "Silenciar Membros",
	perm_deafenmembers_name: "Ensurdecer Membros",
	perm_movemembers_name: "Mover Membros",
	perm_usevad_name: "Usar Atividade de Voz",
	perm_changenickname_name: "Alterar Apelido",
	perm_managenicknames_name: "Gerenciar Apelidos",
	perm_manageroles_name: "Gerenciar Funções",
	perm_managewebhooks_name: "Gerenciar Webhooks",
	perm_manageemojisandstickers_name: "Gerenciar Emojis e Figurinhas",
	perm_manageguildexpressions_name: "Gerenciar Expressões do Servidor",
	perm_useapplicationcommands_name: "Usar Comandos de Aplicativo",
	perm_requesttospeak_name: "Solicitar Falar",
	perm_manageevents_name: "Gerenciar Eventos",
	perm_managethreads_name: "Gerenciar Tópicos",
	perm_createpublicthreads_name: "Criar Tópicos Públicos",
	perm_createprivatethreads_name: "Criar Tópicos Privados",
	perm_useexternalstickers_name: "Usar Figurinhas Externas",
	perm_sendmessagesinthreads_name: "Enviar Mensagens em Tópicos",
	perm_useembeddedactivities_name: "Usar Atividades Incorporadas",
	perm_moderatemembers_name: "Moderar Membros",
	perm_viewcreatormonetizationanalytics_name:
		"Visualizar Análises de Monetização",
	perm_usesoundboard_name: "Usar Mesa de Som",
	perm_createguildexpressions_name: "Criar Expressões do Servidor",
	perm_createevents_name: "Criar Eventos",
	perm_useexternalsounds_name: "Usar Sons Externos",
	perm_sendvoicemessages_name: "Enviar Mensagens de Voz",
	perm_sendpolls_name: "Enviar Enquetes",
	perm_useexternalapps_name: "Usar Aplicativos Externos",

	// Comandos de ticket
	// /add, /close, /delete, /sethereticket, /open, /remove, /transript, /disableticket
	ticket_disabled_command:
		"Você não pode usar este comando porque um Administrador desativou os comandos de ticket!",

	// /add
	add_disabled_command:
		"Você não pode usar este comando porque um Administrador desativou os comandos de ticket!",
	add_command_work: "${memberTag} foi adicionado ao seu ticket com sucesso!",
	add_command_error: "Ocorreu um erro, por favor tente novamente",

	// /close
	close_disabled_command:
		"Você não pode usar este comando porque um Administrador desativou os comandos de ticket!",
	close_title_sourcebin: "Ticket transcrito pelo iHorizon",
	close_description_sourcebin: " ",
	close_error_command: "Ocorreu um erro, por favor tente novamente!",
	close_command_work_channel:
		"Você fechou o seu ticket. O iHorizon enviou-lhe a transcrição",
	close_command_work_notify_channel: "O ticket foi fechado com sucesso!",
	close_command_error: "Ocorreu um erro, por favor tente novamente!",
	close_not_in_ticket:
		"Você não pode usar este comando fora de um canal de ticket!",

	// /delete
	delete_disabled_command:
		"Você não pode usar este comando porque um Administrador desativou os comandos de ticket!",
	delete_not_in_ticket:
		"Você não pode usar este comando fora de um canal de ticket!",
	ticket_deleted:
		"O ticket ${ticketOwnerMention} foi eliminado por <@${deletedByUserId}>. Aqui está a transcrição:",

	// /sethereticket
	sethereticket_panel_select_embed_desc:
		"# Nome do Painel\n```${panelName}```\n{msg}\n\n## Categoria\n```{category}```\n",

	// /open
	open_disabled_command:
		"Você não pode usar este comando porque um Administrador desativou os comandos de ticket!",
	open_command_work: "Reabriu ${channel} com sucesso!",
	open_command_error: "Ocorreu um erro, por favor tente novamente!",
	open_not_in_ticket:
		"Você não pode usar este comando fora de um canal de ticket!",

	// /remove
	remove_disabled_command:
		"Você não pode usar este comando porque um Administrador desativou os comandos de ticket!",
	remove_not_in_ticket:
		"Você não pode usar este comando fora de um canal de ticket!",
	remove_command_error: "Ocorreu um erro, por favor tente novamente",
	remove_command_work: "${memberTag} foi removido do seu ticket com sucesso!",

	// /transript
	transript_disabled_command:
		"Você não pode usar este comando porque um Administrador desativou os comandos de ticket!",
	transript_name_sourcebin: " ",
	transript_title_sourcebin:
		"Transcrição do chat do ticket para ${channelName}",
	transript_command_error: "Ocorreu um erro, por favor tente novamente!",
	transript_command_work:
		"Aqui está a transcrição do ticket. O iHorizon enviou-lhe uma cópia do seu conteúdo.",
	transript_not_in_ticket:
		"Você não pode usar este comando fora de um canal de ticket!",

	// /disableticket
	disableticket_not_admin:
		":x: | Você deve ser um administrador deste servidor para usar este comando!",
	disableticket_logs_embed_title_disable: "Logs de Desativação de Ticket",
	disableticket_logs_embed_description_disable:
		"<@${authorId}> desativou os comandos de ticket!",
	disableticket_command_work_disable:
		"Você desativou os comandos de ticket com sucesso!",
	disableticket_logs_embed_title_enable: "Logs de Ativação de Ticket",
	disableticket_logs_embed_description_enable:
		"<@${authorId}> ativou os comandos de ticket!",
	disableticket_command_work_enable:
		"Você ativou os comandos de ticket com sucesso!",

	// /setticketcategory
	setticketcategory_not_admin:
		":x: | Você deve ser um administrador deste servidor para usar este comando!",
	setticketcategory_disabled_command:
		"Você não pode usar este comando porque um Administrador desativou os comandos de ticket!",
	setticketcategory_not_a_category:
		"O canal especificado não é uma Categoria, por favor tente novamente.",
	setticketcategory_command_work:
		"<@${authorId}>, você configurou a Categoria para o canal de ticket para `${categoryName}`!",

	// /ticket log-channel
	ticket_logchannel_embed_title: "Canal de Logs de Ticket",
	ticket_logchannel_embed_desc:
		"${author}, você configurou o canal de logs do módulo de ticket para ${channel}!",

	// /ticket panel
	ticket_panel_default_placeholder:
		"Selecione uma categoria para abrir um ticket",
	ticket_panel_embed_title: "Painel de Tickets #",
	ticket_panel_embed_desc:
		"Personalize um embed de ticket com opções específicas",
	ticket_panel_saved_conf: "💾 Configuração Guardada",
	ticket_panel_related_embed: "🕸️ Embed relacionado",
	ticket_panel_role_to_ping: "📌 Cargo para mencionar",
	ticket_panel_ping_user: "📎 Mencionar utilizador",
	ticket_panel_placeholder: "🏷️ Marcador",
	ticket_panel_category: "📤 Categoria",
	ticket_panel_option_fields: "📔 Campos de Opções",
	ticket_panel_form: "📝 Formulário",
	ticket_panel_panel_placeholder: "Escolha as opções",
	ticket_panel_panel_1_label: "Guardar configuração atual",
	ticket_panel_panel_2_label: "Mostrar pré-visualização",
	ticket_panel_panel_3_label: "Alterar embed relacionado atual",
	ticket_panel_panel_4_label: "Adicionar/remover cargo para mencionar",
	ticket_panel_panel_5_label: "Alterar marcador",
	ticket_panel_panel_6_label: "Alterar categoria",
	ticket_panel_panel_7_label: "Alterar menção de utilizador",
	ticket_panel_panel_8_label: "Adicionar/Remover Campos de Opções",
	ticket_panel_panel_9_label: "Alterar formulário",
	ticket_panel_button_send: "Enviar embed",
	ticket_panel_change_category_channelSelect_placeholder:
		"Selecione uma categoria",
	ticket_panel_select_channel_to_send:
		"Selecione um canal para enviar o embed",
	ticket_panel_change_placeholder_modal_title: "Alterar Marcador",
	ticket_panel_change_placeholder_modal_placeholder: "Novo Marcador",
	ticket_panel_need_save_config:
		"Precisa de guardar a configuração atual antes de enviar o embed",
	ticket_panel_need_1_option:
		"Precisa de pelo menos uma opção para enviar o embed",
	ticket_panel_related_embed_dont_exist: "O embed relacionado não existe",
	ticket_panel_channel_error:
		"O canal não existe ou não tenho permissão para enviar mensagens nele",
	ticket_panel_embed_been_send: "O embed foi enviado para o canal",
	ticket_panel_successfully_saved: "A configuração foi guardada com sucesso",
	ticket_panel_change_role_roleSelect_placeholder: "Selecione um cargo",
	ticket_panel_change_role_interaction_content:
		"Selecione um cargo para alterar o cargo que será mencionado quando um ticket for aberto",
	ticket_panel_change_embed_modal_title: "Alterar Embed Relacionado",
	ticket_panel_change_embed_modal_placeholder: "ID do Embed",
	ticket_panel_change_embed_dont_exist: "O embed não existe",
	ticket_panel_change_option_select_placeholder: "Selecione uma opção",
	ticket_panel_change_option_select_1_label: "Adicionar novo campo de opção",
	ticket_panel_change_option_select_2_label: "Remover campo de opção",
	ticket_panel_change_option_interaction_content:
		"Selecione uma opção para adicionar ou remover campos de opções",
	ticket_panel_add_option_max_10:
		"Não pode adicionar mais de 10 campos de opções",
	ticket_panel_add_option_modal_title: "Adicionar campo de opção",
	ticket_panel_add_option_modal_field1_label: "Nome",
	ticket_panel_add_option_modal_field2_label: "Descrição",
	ticket_panel_add_option_modal_field3_label: "Emoji",
	ticket_panel_remove_option_empty: "Não há campos de opções para remover",
	ticket_panel_remove_option_select_placeholder:
		"Escolha uma opção para remover",
	ticket_panel_rempve_option_interaction_content:
		"Selecione uma opção para remover",
	ticket_panel_change_form_select_placeholder_1:
		"Adicionar campo de formulário",
	ticket_panel_change_form_select_placeholder_2:
		"Remover campo de formulário",
	ticket_panel_change_form_interaction_content:
		"Selecione uma opção para adicionar ou remover campos de formulário",
	ticket_panel_add_form_max_3:
		"Não pode adicionar mais de 3 campos de formulário",
	ticket_panel_add_form_modal_title: "Adicionar campo de formulário",
	ticket_panel_add_form_modal_field1_label: "Título da Pergunta",
	ticket_panel_add_form_modal_field2_label: "Marcador da Pergunta",
	ticket_panel_preview_message: "Pré-visualização do painel de tickets",
	ticket_panel_option_change_category:
		"Selecione uma opção para alterar a categoria",
	ticket_panel_panel_10_label: "Alterar categoria para uma opção específica",
	ticket_panel_channel_panel_embed_id:
		"ID de incorporação do canal de tickets",
	ticket_panel_panel_11_label:
		"Alterar painel de incorporação do canal de tickets",
	ticket_panel_select_user: "Menu para adicionar membros ao ticket",
	ticket_panel_button_delete: "Botão para apagar o ticket",
	ticket_panel_button_transcript: "Botão para criar uma transcrição",
	ticket_panel_panel_12_label:
		"Mostrar menu para adicionar/remover membros de um ticket",
	ticket_panel_panel_13_label: "Mostrar botão para apagar um ticket",
	ticket_panel_panel_14_label: "Mostrar botão de transcrição",
	ticket_panel_tip_about_variable1:
		"${emoji_VC_OpenChat} **Sabia que?** Quando usa `/utils embed` para gerar um embed, pode introduzir a variável **`{category}`**, que será substituída pela categoria escolhida pelo utilizador.",
	ticket_panel_no_question_to_delete: "Não há perguntas para apagar.",
	ticket_panel_chose_a_question: "Escolhe uma pergunta",
	ticket_panel_select_question_to_delete:
		"Seleciona uma pergunta para apagar.",
	ticket_panel_panel_15_label: "Configurar um embed por opção",
	ticket_panel_panel_16_label: "Configurar um formulário por opção",
	ticket_panel_panel_17_label:
		"Configura os cargos a mencionar por cada opção",
	ticket_panel_mode: "⚙️ Modo",
	ticket_panel_mode_simple: "Simples",
	ticket_panel_mode_advanced: "Avançado",
	ticket_panel_mode_simple_desc:
		"Um botão abre um ticket, sem escolhas nem perguntas.",
	ticket_panel_mode_advanced_desc:
		"Um menu com opções, definições por opção e formulários.",
	ticket_panel_panel_18_label: "Mudar de modo (simples / avançado)",
	ticket_panel_panel_19_label: "Tipo de ticket (canal / tópico)",
	ticket_panel_panel_20_label: "Canal dos tópicos",
	ticket_panel_panel_21_label: "Canal dos tópicos de uma opção",
	ticket_panel_ticket_type: "🧵 Tipo de ticket:",
	ticket_panel_ticket_type_channel: "um canal por ticket",
	ticket_panel_ticket_type_thread: "um tópico privado por ticket",
	ticket_panel_thread_channel: "🧵 Canal dos tópicos",
	ticket_panel_thread_channel_default: "O canal do painel",
	ticket_panel_thread_channel_placeholder:
		"Escolhe o canal onde se abrem os tópicos dos tickets",
	ticket_panel_section_where: "📍 Onde se abrem os tickets",
	ticket_panel_section_who: "👥 Quem vê cada ticket",
	ticket_panel_section_notify: "🔔 Ao abrir",
	ticket_panel_section_inside: "🧩 Dentro do ticket",
	ticket_panel_who_author: "O membro que o abre",
	ticket_panel_who_channel_category:
		"Quem vê a categoria ${category}: o ticket copia as suas permissões",
	ticket_panel_who_channel_nocategory:
		"Só os administradores: sem categoria, o ticket só está aberto ao membro",
	ticket_panel_who_thread_added:
		"**Adicionados ao tópico (equipa):** ${roles} · ${count} membros",
	ticket_panel_who_thread_added_later:
		"**Adicionados ao tópico (equipa):** ${roles}, e os cargos que gerem tópicos no canal do painel (verificado no envio)",
	ticket_panel_who_thread_managers:
		"**Também o podem abrir:** quem tem Gerir tópicos em ${channel}, administradores incluídos",
	ticket_panel_ping_note_thread:
		"Mencionados ao abrir e adicionados ao tópico.",
	ticket_panel_ping_note_channel:
		"Só mencionados: veem o ticket se virem a categoria.",
	ticket_thread_hub_title: "🎫 Tickets",
	ticket_thread_hub_desc:
		"Os tickets deste canal são tópicos privados: só os seus membros e a equipa os veem. Clica para veres os teus.",
	ticket_thread_hub_button: "Ver os tickets",
	ticket_thread_summary_title: "Tickets de ${channel} · ${count}",
	ticket_thread_summary_empty: "Nenhum ticket que possas ver aqui.",
	ticket_thread_summary_open: "🟢 aberto",
	ticket_thread_summary_closed: "🔒 fechado",
	ticket_thread_summary_line:
		"-# de ${author} · 💬 ${messages} mensagens · última mensagem ${last}",
	ticket_thread_summary_more: "e mais ${count}…",
	ticket_thread_summary_members: "👥 ${members}",
	ticket_panel_thread_no_staff:
		"⚠️ Ninguém da equipa será adicionado aos tópicos: dá Gerir tópicos em ${channel} a um cargo da equipa ou põe membros nos cargos a mencionar.",
	ticket_panel_thread_no_managers:
		"⚠️ Ninguém pode gerir tópicos em ${channel} (nenhum cargo com Gerir tópicos nem administrador): só o dono do servidor verá todos os tópicos de tickets.",
	ticket_panel_option_change_thread_channel:
		"Escolhe uma opção para mudar o canal dos seus tópicos",
	ticket_thread_parent_missing:
		"O canal dos tópicos de tickets deste painel já não existe ou não é um canal de texto: pede a um administrador para o mudar em `/ticket panel`.",
	ticket_thread_bot_missing_perms:
		"Não consigo abrir tópicos de tickets em ${channel}: falta-me ${permissions}.",
	ticket_open_failed:
		"Não foi possível abrir o teu ticket. Tenta de novo daqui a pouco ou avisa a equipa.",
	ticket_panel_simple_default_title: "Suporte",
	ticket_panel_simple_default_desc:
		"Precisas de ajuda? Clica no botão abaixo para abrir um ticket.",
	ticket_panel_manage_form_title:
		"Gerir o formulário para a opção: **${optionName}**",
	ticket_panel_change_embed_options:
		"Seleciona uma opção para editar o ID de embed do painel do canal.",
	ticket_panel_change_embed_options_null:
		"Não há opções para editar o ID de embed do painel do canal.",
	ticket_panel_change_embed_options_chose:
		"Escolhe a categoria para editar o ID do painel do canal.",
	ticket_panel_add_a_question: "Adicionar uma pergunta",
	ticket_panel_remove_a_question: "Remover uma pergunta",
	ticket_panel_option_invalid: "❌ Opção inválida.",
	ticket_panel_chose_option_to_form:
		"Seleciona uma opção para configurar o seu formulário.",
	var_chose_option: "Escolhe uma opção",
	ticket_panel_saved_and_sended_panel:
		"O painel de tickets #${panelCode} foi enviado com sucesso em ${channel}. Guarda o código caso precises de modificar o painel.",
	var_title: "Título",
	var_action: "Ação",

	// /ticket rename
	ticket_rename_ok: "O canal do ticket foi renomeado!",
	ticket_rename_error: "Erro ao renomear o canal de texto.",

	// /ticket unlink
	ticket_unlink_command_ok:
		"${emoji_Yes} | **O canal foi desvinculado do módulo de tickets.**",
	ticket_unlink_panel_edited_content:
		"Este canal era um ticket antigo. O utilizador {user} desvinculou este canal.",

	// /ticket remind
	ticket_remind_embed_title: "Oh-oh! Lembrete de ticket",
	ticket_remind_embed_desc:
		"Não tens estado muito ativo, não há problema, mas o teu ticket ainda está em processamento! Vem responder!",
	ticket_remind_embed_fields_1_name: "Última resposta",
	ticket_remind_command_ok: "Enviei uma mensagem de lembrete ao utilizador.",
	var_never: "Nunca",
	// /ticket remind, the member menu, panels
	ticket_remind_no_reply_yet: "Ainda sem resposta",
	ticket_select_user_not_author:
		"Só o autor deste ticket pode escolher os seus membros com este menu. A equipa pode usar `/ticket add-member` e `/ticket remove-member`.",
	ticket_panel_no_longer_exists:
		"Este painel de tickets já não existe. Peça à equipa do servidor que publique um novo.",
	ticket_panel_limit_reached:
		"Este servidor já tem ${panelCount} painéis de tickets, o máximo. Elimine um antes de criar um novo.",

	// Comandos de Níveis
	// /level, /setxpchannels, /disablexp

	// /disablexp
	disablexp_not_admin:
		":x: | Você deve ser um administrador deste servidor para usar este comando!",
	disablexp_logs_embed_title_disable: "Logs de Desativação de XP",
	disablexp_logs_embed_description_disable: "<@${authorId}> desativou o XP!",
	disablexp_command_work_disable:
		"Você desativou com sucesso as mensagens de nível (XP)",
	disablexp_logs_embed_title_enable: "Logs de Ativação de XP",
	disablexp_logs_embed_description_enable: "<@${authorId}> ativou o XP!",
	disablexp_command_work_enable:
		"Você ativou com sucesso as mensagens de nível (XP)",
	disablexp_command_work_disable_entierly:
		"Você desativou o módulo de níveis com sucesso! (Sem mais mensagens, e os usuários não ganham nível)",

	// /setxpchannels
	setxpchannels_not_admin:
		":x: | Você deve ser um administrador deste servidor para usar este comando!",
	setxpchannels_logs_embed_title_disable: "Logs de Canais de XP",
	setxpchannels_logs_embed_description_disable:
		"<@${authorId}> desativou os canais de xp personalizados. Voltei para as configurações padrão...",
	setxpchannels_already_disabled_disable:
		"Os canais de xp personalizados já estão desativados!",
	setxpchannels_command_work_disable:
		"Você desativou com sucesso o canal de xp personalizado!",
	setxpchannels_command_error_disable:
		"Erro: permissões ausentes ou canal não existe",
	setxpchannels_logs_embed_title_enable: "Logs de Canais de XP",
	setxpchannels_logs_embed_description_enable:
		"<@${authorId}> configurou os canais de xp personalizados para: <#${argsid}>",
	setxpchannels_valid_channel_message:
		"Você deve especificar um canal válido para suas configurações.",
	setxpchannels_already_with_this_config:
		"Os canais de xp personalizados já estão configurados com este id de canal!",
	setxpchannels_confirmation_message:
		"**Canal de XP personalizado configurado aqui!**",
	setxpchannels_command_work_enable:
		"Você configurou com sucesso o canal de xp personalizado para <#${argsid}>",
	setxpchannels_command_error_enable:
		"Erro: permissões ausentes ou canal não existe",

	// /level
	level_embed_title: "__**Nível de XP**__: `${userUsername}`",
	level_embed_fields1_name: ":arrow_up:・__Níveis:__",
	level_embed_fields1_value: "`${currentxp}/${xpNeeded}`",
	level_embed_fields2_name: ":money_with_wings:・__Experiência:__",
	level_embed_fields2_value: "`${level}`",
	level_embed_description:
		"`${expNeededForLevelUp}` **pontos de experiência necessários para o próximo nível!**",
	level_xp_needed_for_new_level: "XP até o próximo nível:",
	level_xp_total: "XP total:",

	// /ranks leaderboard
	ranks_leaderboard_top_txt: "Top #${i}",
	ranks_leaderboard_top_txt_raw: "Top #${i} ${rawText}\n",
	ranks_leaderboard_txt_text:
		"👤 ${user} `(${userGlobalName})`\n⭐ ➥ **Nível**: `${level}`\n🔱 ➥ **XP Total**: `${xpTotal}`",
	ranks_leaderboard_embed_title: "🏆 Classificação de Lendas do Servidor",
	ranks_leaderboard_embed_footer:
		"Página ${cPage} de ${totalPages} • Classificado por XP Total",

	// /ranks ignore-channels
	ranks_ignorechannels_embed_title:
		"Configurações do Módulo de Classificações",
	ranks_ignorechannels_embed_desc:
		"Quando novas mensagens são enviadas em um desses canais, o Módulo de Classificações as ignora.",

	// /ranks set-message
	ranksSetMessage_not_admin:
		":x: | Você deve ser um administrador deste servidor para solicitar este comando!",
	ranksSetMessage_help_embed_title: "/ranks set-message Ajuda!",
	ranksSetMessage_help_embed_description: "/ranks set-message",
	ranksSetMessage_help_embed_fields_name: "Como usar?",
	ranksSetMessage_logs_embed_title_on_enable: "Logs de RanksSetMessage",
	ranksSetMessage_logs_embed_description_on_enable:
		"<@${authorId}> definiu a mensagem de ranks!",
	ranksSetMessage_command_work_on_enable:
		"${emoji_GreenTick} | Mensagem de ranks definida com sucesso.",
	ranksSetMessage_logs_embed_title_on_disable: "Logs de RanksSetMessage",
	ranksSetMessage_logs_embed_description_on_disable:
		"<@${authorId}> deletou a mensagem de ranks!",
	ranksSetMessage_command_work_on_disable:
		"${emoji_Yes} | Mensagem de ranks personalizada deletada com sucesso.",
	ranksSetMessage_command_work_ls: "A mensagem de ranks é:",
	ranksSetMessage_help_embed_fields_custom_name: "Mensagem personalizada",
	ranksSetMessage_help_embed_fields_custom_name_empy: "Não definida!",
	ranksSetMessage_help_embed_fields_default_name_empy: "Mensagem padrão",
	ranksSetMessage_help_embed_desc:
		"{memberUsername} => Nome de usuário do membro\n{memberMention} => Mencionar o membro\n{memberCount} => Número de membros na guilda\n{guildName} => Nome da guilda\n{createdAt} => Data de criação da conta em dd/mm/aaaa\n{xpLevel} => Nível de XP do usuário\n{accountCreationTimestamp} => Timestamp da criação da conta",
	ranksSetMessage_button_set_name: "Definir mensagem",
	ranksSetMessage_buttom_del_name: "Mensagem padrão",
	ranksSetMessage_awaiting_response:
		"Escreva a nova mensagem de ranks personalizada.",
	ranksSetMessage_embed_fields_xpmessage: "Mensagem de ranks",

	// /ranks ranks-ureset
	reset_uranks_are_you_sure:
		"**Tem a certeza de que deseja apagar todos os dados de rank?\nEsta ação é permanente e não pode ser desfeita.**\n**Esta ação é destrutiva!!**",
	reset_uranks_logs_embed_title:
		"Registos do Módulo de Ranks (AÇÃO PERIGOSA)",
	reset_uranks_logs_embed_desc:
		"${author} apagou todos os dados do módulo de ranks para ${user}!",

	// /ranks config
	ranks_config_embed_title: "🏆 Configuração de Roles por Nível",
	ranks_config_embed_desc:
		"Personalize as recompensas baseadas em XP do seu servidor!",
	ranks_config_autofields_name: "🌟 Nível ${level}",
	ranks_config_autofields_value:
		"Role: <@&${roleId}>\n🔓 Desbloqueado no nível ${level}",
	ranks_config_nofields_name: "🚫 Nenhum Role Configurado",
	ranks_config_nofields_value:
		"Configure roles para recompensar os membros ativos!",
	ranks_config_help_footer:
		"Página ${currentPage} de ${totalPage} • Total de Níveis: ${totalRanks}",
	ranks_config_btn_add_name: "Adicionar Role",
	ranks_config_btn_remove_name: "Remover Role",
	ranks_config_add_max_roles:
		"Você alcançou o número máximo de roles por nível (25).",
	ranks_config_add_role_menu_placeholder: "Selecione um role",
	ranks_config_awaiting1_response:
		"Selecione o role que deseja atribuir a um nível específico.",
	ranks_config_add_modal_title: "Definir Nível para o Role",
	ranks_config_add_modal_fields1_placeholder: "Requisito de nível",
	ranks_config_add_invalid_level:
		"Nível inválido! Insira um número positivo.",
	ranks_config_add_invalid_role:
		"O role {role} já existe. Um role só pode ser atribuído a um único nível.",
	ranks_config_add_command_work:
		"Role ${selectedRole} adicionado para o nível ${level}!",
	ranks_config_add_command_warn:
		"# AVISO ⚠️ O role ${selectedRole} possui as seguintes permissões sensíveis:\n\n${_}",
	ranks_config_remove_no_rank: "Não há roles configurados para remover.",
	ranks_config_var_level: "Nível {level}",
	ranks_config_remove_string_menu_desc: "Remover role no nível ${level}",
	ranks_config_remove_string_menu1_placeholder:
		"Selecione um role para remover",
	ranks_config_remove_awaiting_response:
		"Selecione o role que deseja remover.",
	ranks_config_remove_command_work:
		"Role para o nível ${levelToRemove} foi removido!",

	// Comandos do Proprietário
	// /owner, /unowner, /blacklist, /unblacklist

	// /owner
	owner_not_owner:
		"Você não é dono dos Projetos iHorizon. Você não pode usar este comando.",
	owner_already_owner: "Este usuário já é dono!",
	owner_is_now_owner: "${memberUsername} agora é dono dos Projetos iHorizon",

	// /unowner
	unowner_not_owner:
		"Você não é dono dos Projetos iHorizon. Você não pode usar este comando.",
	unowner_cant_unowner_creator:
		"Não é possível remover este usuário, ele é o Criador dos Projetos iHorizon.",
	unowner_command_work: "${memberUsername} não é mais dono",

	// /blacklist
	blacklist_not_owner:
		"Você não é dono dos Projetos iHorizon. Você não pode usar este comando.",
	blacklist_bot_lol: "Não posso me colocar na lista negra x)",
	blacklist_cant_blacklist_owner:
		"Só os programadores do iHorizon podem colocar um dono do bot na lista negra.",
	blacklist_command_work: "${memberUsername} agora está na lista negra",
	blacklist_blacklisted_but_can_ban_him:
		"${emoji_No} Agora está na lista negra, não consigo banir este membro aqui, falta permissão?",
	blacklist_already_blacklisted: "${memberUsername} já está na lista negra!",
	blacklist_no_one_blacklist:
		"${emoji_No} Não foram encontrados usuários na lista negra!",
	blacklist_var_no_reason: "Nenhum motivo encontrado",
	blacklist_embed_title: "Lista Negra - Página ${page}",
	blacklist_command_work_shard:
		"✅ ${username} foi banido em **${totalSuccess}** servidor(es) em todos os shards (`{score}`)",

	// /unblacklist
	unblacklist_not_owner:
		"Você não é dono dos Projetos iHorizon. Você não pode usar este comando.",
	unblacklist_command_work: "<@${memberId}> não está mais na lista negra",
	unblacklist_not_blacklisted: "<@${memberId}> não estava na lista negra",
	unblacklist_unblacklisted_but_can_unban_him:
		"${emoji_No} Agora está fora da lista negra, não consigo remover o banimento deste membro aqui, falta permissão ou já foi removido?",
	unblacklist_user_is_not_exist: "Não consegui encontrar o usuário",
	unblacklist_command_work_across_all_shard:
		"✅ ${bannedMemberUsername} foi desbanido em **${totalSuccess}** servidor(es) em todos os shards (`${score}`)",

	// Comandos do Gerenciador de Convites
	// /addinvites, /invites, /leaderboard, /removeinvites

	// /addinvites
	addinvites_confirmation_embed_description:
		"Adicionados ${amount} convites para ${user}",
	addinvites_logs_embed_title: "Logs do Gerenciador de Convites",
	addinvites_logs_embed_description:
		"<@${authorId}> adicionou ${amount} convites para <@${userId}> !",

	// /invites

	// /leaderboard

	// /removeinvites
	removeinvites_not_admin_embed_description:
		"Você precisa ser administrador para usar isso!",
	removeinvites_confirmation_embed_description:
		"Removidos ${amount} convites de ${user}",
	removeinvites_logs_embed_title: "Logs do Gerenciador de Convites",
	removeinvites_logs_embed_description:
		"<@${authorId}> removeu ${amount} convites de <@${userId}> !",

	// /invites reset-all
	resetallinvites_warning_msg:
		"**Tem certeza de que deseja excluir todos os dados do InviteManager?\nEsta ação é permanente e não pode ser desfeita.**\n**Esta ação é destrutiva!!**",
	resetallinvites_yes_button: "Excluir tudo",
	resetallinvites_no_button: "Desfazer ação",
	resetallinvites_succes_on_delete: "Excluído com sucesso!",
	resetallinvites_logs_embed_title: "Logs do Invite Manager (AÇÃO PERIGOSA)",
	resetallinvites_logs_embed_desc:
		"${author} excluiu todos os dados do Invite Manager!",

	// Comandos do Bot
	// /about, /help, /kisakay, /links, /say, /shards

	// /links
	links_message: "Clique nos links abaixo sobre mim!",
	links_website: "Meu Website",
	links_gitlab: "Meu GitLab",

	// /about
	about_tagline:
		"Moderação, proteção, música, tickets e muito mais: o ${botName} cuida de servidores Discord desde 2020.",
	about_tab_overview: "Visão geral",
	about_tab_system: "Sistema",
	about_tab_latency: "Latência",
	about_tab_updates: "Novidades",
	about_servers: "Servidores",
	about_members: "Membros",
	about_channels: "Canais",
	about_shards: "Shards",
	about_shards_value:
		"${shardCount} (este servidor está no shard ${shardId})",
	about_created: "Criado",
	about_creator: "Criado por",
	about_library: "Feito com",
	about_invite_text:
		"Gosta do ${botName}? Adicione-o ao seu servidor, é grátis.",
	about_btn_invite: "Adicionar a um servidor",
	about_hoster: "Hospedado por",
	about_cpu: "CPU",
	about_memory: "Memória",
	about_os: "SO",
	about_machine_started: "Máquina iniciada",
	about_bot_started: "Bot iniciado",
	about_version: "Versão do bot",
	about_bun: "Versão do Bun",
	about_latency_text:
		"A rapidez com que o ${botName} chega ao Discord e à web, medida agora mesmo.",
	about_latency_measuring: "Medindo…",
	about_latency_gateway: "Gateway do Discord",
	about_latency_website: "Site do iHorizon",
	about_latency_average: "Média",
	about_latency_down: "inacessível",
	about_latency_again: "Medir outra vez",
	about_updates_text:
		"Aqui estão as últimas alterações e atualizações do iHorizon.",
	about_release: "Versão",
	about_commit: "Último commit",
	about_branch: "Ramo",
	about_btn_releases: "Versões",
	about_btn_commit: "Commit",
	about_btn_changelog: "Changelog (PDF)",
	about_changelog_missing:
		"Ainda não há arquivo de changelog para esta versão.",

	// /kisakay
	kisakay_message:
		"${emoji_Sparkles} Kisakay é minha criadora e desenvolvedora. É graças a ela e seu teclado que eu existo. Sou profundamente grata a ela!✨ ❤️❤️",

	// /andru
	andru_message:
		'Andru é um colaborador e desenvolvedor. "O faz-tudo", ele gerencia o marketing, a comunidade...',

	// /Irisweb
	irisweb_message:
		"😼IrisWeb é minha segunda desenvolvedora/contribuidora, IrisWeb x Kisakay ❤️",

	// /help
	help_mod_fields: "Moderação",
	help_ranks_fields: "Ranks",
	help_fun_fields: "Diversão",
	help_utils_fields: "Utilidades",
	help_giveaway_fields: "Sorteios",
	help_bot_fields: "Bot",
	help_music_fields: "Música",
	help_backup_fields: "Backup",
	help_guildconf_fields: "Configuração do Servidor",
	help_prof_fields: "Personalização de Perfil",
	help_economy_fields: "Economia",
	help_owner_fields: "Dono",
	help_roler_fields: "Reação de Cargo",
	help_invitem_fields: "Gerenciador de Convites",
	help_ticket_fields: "Ticket",
	help_memberc_fields: "Contagem de Membros",
	help_newftrs_fields: "Novos Recursos",
	help_mod_dsc:
		"> *Modere seu servidor Discord sem estresse com os comandos do iHorizon.*",
	help_ranks_dsc:
		"> *Divirta-se acompanhando seu nível de experiência para ver quem é o mais ativo no servidor!*",
	help_fun_dsc:
		"> *Acha o Discord chato? Tudo bem, esta categoria é feita para você! O iHorizon trará um sorriso de volta ao seu rosto!*",
	help_utils_dsc:
		"> *Precisa de comandos específicos que são úteis em certos casos? Certo! Aqui estão eles!*",
	help_giveaway_dsc:
		"> *Sentindo-se generoso? Quer dar algo à sua comunidade? Aqui estão meus comandos para te ajudar!*",
	help_bot_dsc:
		"> *Você está curioso e quer saber mais sobre mim? Estes comandos estão aqui para isso!*",
	help_music_dsc:
		"> *Você gosta de música? Aqui está um presente para você :)*",
	help_backup_dsc:
		"> *Precisa de um backup rápido do seu servidor? Aqui estou!*",
	help_guildconf_dsc:
		"> *Procurando por uma configuração avançada e fácil de configurar? Aqui estou eu :3*",
	help_prof_dsc:
		"> *Você se importa com sua aparência? Aqui estão alguns comandospara garantir que você tenha um perfil magnífico entre os usuários :)*",
	help_economy_dsc:
		"> *Você está atento à sua carteira? Ou simplesmente quer fazer compras? Estou aqui :)*",
	help_owner_dsc:
		"> *Esta categoria é reservada para proprietários e administradores do projeto iHorizon!*",
	help_roler_dsc:
		"> *Quer configurar um cargo de reação para seu servidor? Aqui estou!*",
	help_invitem_dsc: "> *Quer verificar os convites de um membro? Está aqui!*",
	help_ticket_dsc:
		"> *Gostaria de criar um ticket ou usar uma das minhas funções dentro dele? Claro!*",
	help_memberc_dsc:
		"> *Quer configurar canais de voz para contagem de membros? Claro :smile:*",
	help_newftrs_dsc:
		"> *Aqui estão alguns recursos novos e muito interessantes!*",
	help_not_for_you: "Esta interação não é para você",
	help_root_tip:
		"Detalhes de um subcomando (como usar, quem pode): ${command}",
	help_home_title: "${botName} · Ajuda",
	help_home_intro:
		"Todos os comandos, organizados por categoria. Escolhe uma categoria no menu abaixo.",
	help_home_stats:
		"${emoji_Pin} ・ **${categoryCount}** Categorias de Comandos disponíveis\n${emoji_Slash_Bot_Badge} ・ **${commandCount}** Comandos de Barra disponíveis",
	help_home_creators: "${emoji_Crown} ・ **Criado por** ${owners}",
	help_home_tip:
		"${emoji_VC_Region} ・ ${botName} é **100% multilíngue** ・ ${command}",
	help_search_button: "Procurar um comando",
	help_details_button: "Detalhes",
	help_usage_legend:
		"As opções dentro de [...] são obrigatórias, enquanto aquelas dentro de <...> são opcionais.",
	help_protection_fields: "Proteção",
	help_protection_dsc:
		"> *Impeça que usuários que não estão na lista de permissões realizem determinadas ações para proteger o servidor.*",
	help_suggestion_fields: "Sugestão",
	help_suggestion_dsc:
		"> *Conceda aos seus usuários a capacidade de se expressar, capacite-os a enviar sugestões em um canal dedicado!*",
	help_security_fields: "Segurança",
	help_security_dsc:
		"> *Administre testes de captcha para seus novos membros para garantir o acesso ao seu servidor.*",
	help_schedule_fields: "Agendamento",
	help_schedule_dsc:
		"> *Crie lembretes com mensagens pré-programadas que o bot enviará para você em uma mensagem privada*",
	help_pfps_fields: "PFPS",
	help_pfps_dsc: "> *Enviar avatar de usuário aleatório no canal!*",
	help_voicedashboard_fields: "Painel de Voz",
	help_voicedashboard_dsc:
		"> *Crie um canal de voz temporário personalizado com interface!*",
	help_select_menu: "Faça uma seleção!",
	help_select_menu_fields_desc: "${commandCount} Comandos",
	help_back_to_menu: "Menu Principal",
	help_back_to_menu_desc: "Voltar ao menu inicial",
	help_confession_dsc:
		"> *Deixe seus membros compartilharem confissões anônimas, com ferramentas de moderação para manter tudo respeitoso.*",
	help_confession_fields: "Confissão",
	help_antispam_dsc:
		"> *Cansado de spam? Ótimo! O iHorizon está aqui para moderar alguns spams!*",
	help_antispam_fields: "AntiSpam",
	help_stats_fields: "Estatísticas do usuário",
	help_stats_dsc:
		"> *Veja a quantidade de mensagens e a atividade de voz de um usuário em uma guilda*",
	help_notifier_dsc:
		"> *Seja notificado quando um Youtuber ou Streamer publicar um vídeo!*",
	help_notifier_fields: "Notificador",
	help_authrestore_fields: "AuthRestore",
	help_authrestore_dsc:
		"> *Verificação do servidor com oAuth2. Se o seu servidor foi invadido ou excluído, você pode recuperar seus antigos membros com oAuth2!*",
	help_tags_fields: "Tags personalizadas",
	help_tags_dsc:
		"> *Crie mensagens de tags para o seu servidor e use-as no seu servidor!*",
	help_starboard_dsc:
		"> *Vê as mensagens mais estreladas de um servidor Discord.*",
	help_starboard_fields: "StarBoard",
	help_blogger_dsc:
		"Segue os teus feeds RSS favoritos e recebe notificações quando novos artigos forem publicados através do iHorizon",
	help_blogger_fields: "Blogger",
	help_lastfm_dsc:
		"> *Liga a tua conta Last.fm e faz scrobble automático das músicas reproduzidas pelo iHorizon enquanto permaneceres no canal de voz.*",
	help_lastfm_fields: "Scrobbler LastFM",
	help_honeypot_fields: "Honeypot",
	help_honeypot_dsc:
		"> *Configura um canal armadilha para detetar contas comprometidas e limpar automaticamente o spam recente no teu servidor.*",

	// /h
	h_suite: "(Continuação)",
	h_suite_desc: "*Continuação dos comandos da categoria*",
	helpall_no_perms_defined:
		"Não há permissões personalizadas definidas neste servidor, por isso o `helpall` é inútil aqui — usa `${botPrefix}h` em vez disso.",
	helpall_no_access:
		"Não tens acesso a nenhum comando com permissões neste servidor.",

	// /say
	say_footer_msg: "\n\nEnviado de `/say` por ${author}",

	// /custom
	custom_avatar_reset:
		"Decidiu redefinir a foto de perfil do bot no servidor. Os rodapés dos embeds voltarão ao seu estado padrão, assim como a foto de perfil do bot no servidor.",
	custom_avatar_set:
		"${emoji_Yes} **Decidiu alterar a foto de perfil do bot no servidor. Os rodapés dos embeds estão agora modificados, assim como a foto de perfil do bot no servidor.**\n${emoji_Crown} Novo valor: `${x}`",
	custom_name_reset:
		"Decidiu redefinir o nome do bot no servidor. Os rodapés dos embeds voltarão ao seu estado padrão, assim como o nome do bot no servidor.",
	custom_name_set:
		"${emoji_Yes} **Decidiu alterar o nome do bot no servidor. Os rodapés dos embeds estão agora modificados, assim como o nome do bot no servidor.**\n${emoji_Crown} Novo valor: `${name}`",
	custom_desc_reset:
		"Decidiu redefinir a descrição do bot no servidor. Os rodapés dos embeds voltarão ao seu estado padrão, assim como a descrição do bot no servidor.",
	custom_desc_set:
		"${emoji_Yes} **Decidiu alterar a descrição do bot no servidor. Os rodapés dos embeds estão agora modificados, assim como a descrição do bot no servidor.**\n${emoji_Crown} Novo valor: `${desc}`",
	custom_banner_reset: "Decidiu redefinir o banner do bot no servidor.",
	custom_banner_set:
		"${emoji_Yes} **Decidiu alterar o banner do bot no servidor.**\n${emoji_Crown} Novo valor: `${x}`",
	custom_sdk_only:
		"Este comando só está disponível em produção para servidores com a subscrição `Custom iHorizon Profile`.",
	custom_sdk_only_title: "Apoie o iHorizon com Custom iHorizon Profile",
	custom_sdk_only_description:
		"O nosso bot é gratuito e open source desde 2022. Precisamos de receita para continuar a operar, desenvolver e alojar o bot. Os nossos custos de funcionamento rondam os 500 EUR por ano em servidores, boosts, domínios e licenças.\n\nO comando `/custom` permite-lhe alterar a identidade do iHorizon no seu servidor ao modificar o avatar, o nome, o banner e a bio. Ao utilizá-lo, a identidade visual do iHorizon desaparece do seu servidor.\n\nPor isso, criámos uma subscrição integrada no Discord com o preço de 2.99 USD por mês.\n\nAo adquirir esta subscrição, poderá utilizar este comando. Veja isto como um bot custom, num estilo OWN-IHRZ, mas estável, limpo e totalmente funcional.",

	// Comandos divertidos
	// /caracteres, /cats, /hack, /hug, /kiss, /morse, /poll, /question, /slap

	// Variáveis divertidas
	fun_var_down_api: "Erro: A API está fora do ar!",
	fun_var_good_sentence: "Por favor, envie uma frase boa!",

	// /cats

	// /duck

	// /panda

	// /fox

	// /dolphin

	// /frog

	// /squirrel

	// /hack
	hack_embed_description: "<@${victimId}> foi hackeado por <@${authorId}>!",

	// /hug

	// /kiss

	// /poll
	poll_not_admin: "Você não tem permissão para fazer isso!",

	// /question
	question_not_full: "Digite uma pergunta completa com 3 ou mais palavras!",
	question_s: [
		"Sim.",
		"Não.",
		"Eu não sei.",
		"Não tenho certeza!",
		"Você está louco!",
		"Não, obrigado.",
		"Não.",
		"Sim."
	],
	question_fields_input_embed: ":question:__**Pergunta**__",
	question_fields_output_embed: ":grey_exclamation:__**Resposta:**__",
	question_embed_title: "__**Pergunta**__: `${authorUsername}`",

	// /slap

	// /dogs
	dogs_embed_command_error: "Erro ao recuperar a imagem do gato.",

	// /love
	love_embed_description:
		"**${user1Username}** + **${user2Username}** = __${randomNumber}%__ de amor 💗",
	love_command_error: "Ocorreu um erro ao tentar criar a imagem",

	// /fun disable
	fun_disable_command_msg:
		"${author}, você ${action_type} a categoria de diversão!",
	fun_category_disable:
		"Você não pode usar este comando, a categoria de comandos de diversão está desativada.",

	// /fun gay

	// /fun stench

	// /fun rate

	// /fun caracteres
	fun_caracteres_command_ok: "Por favor, insira um texto para transformar!",
	fun_caracteres_embed_desc:
		"Texto original: **${inputText}**\n\nEscolhe um estilo no menu suspenso abaixo para transformar o teu texto.",
	fun_caracteres_select_menu_placeholder: "Escolhe um estilo de fonte...",

	// /fun random dice

	// /fun random heads-tails
	fun_coinflip_result_heads: "Cara",
	fun_coinflip_result_tails: "Coroa",

	// /fun random number

	// +transgender

	// Comandos de economia
	// /addmoney, /balance, /daily, /monthly, /pay, /removemoney, /rob, /weekly, /work

	economy_cooldown_error:
		"Espere **${time}** antes de poder executar este comando novamente!",

	// /addmoney
	addmoney_not_admin:
		"Você não pode executar este comando porque não tem as permissões necessárias `ADMINISTRADOR`",
	addmoney_logs_embed_title: "Registros de Economia",
	addmoney_logs_embed_description:
		"<@${authorId}> adicionou ${amountValue} moeda para <@${userId}>!",
	addmoney_command_work:
		"Adicionado com sucesso `${amountValue}`$ para <@${userId}>",

	// /balance
	balance_dont_have_wallet: "👛 Você não tem uma carteira...!",
	balance_he_dont_have_wallet:
		"${emoji_Wallet} ${user} não tem uma carteira...!",
	balance_have_wallet: "👛 Você tem ${bal} moeda(s)!",
	balance_he_have_wallet: "${emoji_Wallet} ${user} tem ${bal} moeda(s)!",
	balance_embed_fields1_name: "Banco",
	balance_embed_fields2_name: "No Saldo",

	// /daily
	daily_cooldown_error:
		"Desculpe, você deve esperar **${time}** antes de executar este comando novamente!",
	daily_embed_title: "Diário",
	daily_embed_description: "**Recompensa Diária**",
	daily_embed_fields: "Coletado",

	// /monthly
	monthly_cooldown_error:
		"Desculpe, você deve esperar **${time}** antes de executar este comando novamente!",
	monthly_embed_title: "Mensal",
	monthly_embed_description: "**Recompensa Mensal**",
	monthly_embed_fields: "Coletado",

	// /pay
	pay_negative_number_error: "Não é possível pagar valores negativos.",
	pay_dont_have_enought_to_give:
		"Isso é mais dinheiro do que você tem no seu saldo. Tente novamente.",
	pay_command_work:
		"${authorUsername}, você pagou com sucesso para ${userUsername} `${amount}`$.",

	// /removemoney
	removemoney_not_admin:
		"Você não pode executar este comando porque não tem as permissões necessárias `ADMINISTRADOR`",
	removemoney_embed_title: "Dinheiro Removido!",
	removemoney_embed_fields: "Quantia",
	removemoney_embed_second_fields: "Saldo Atualizado",
	removemoney_logs_embed_description:
		"<@${authorId}> removeu ${amount} moeda de <@${userId}>!",
	removemoney_logs_embed_title: "Registros de Economia",

	// /rob
	rob_cooldown_error:
		"**Espere 50 minutos antes de roubar outro usuário novamente!**",
	rob_dont_enought_error:
		":x: Você precisa de pelo menos 250$ para roubar alguém.",
	rob_him_dont_enought_error:
		":x: ${userUsername} não tem o suficiente para ser roubado.",
	rob_embed_description:
		"<@${authorId}> você roubou <@${userId}> e fugiu com ${random}!",

	// /weekly
	weekly_cooldown_error:
		"Desculpe, você deve esperar **${time}** antes de executar este comando novamente!",
	weekly_embed_title: "Semanal",
	weekly_embed_description: "**Recompensa Semanal**",
	weekly_embed_fields: "Coletado",

	// /work
	work_cooldown_error:
		"<@${authorId}>, **Espere ${time} minutos antes de roubar outro usuário novamente!**",
	work_embed_author: "${authorUsername}, valeu a pena!",
	work_embed_description:
		"${authorUsername}, você trabalhou e ganhou ${amount}$!",

	// /withdraw
	withdraw_cannot_abuse:
		"${emoji_No} | Você não pode sacar uma quantidade maior de moedas do que você tem no seu banco!",
	withdraw_embed_title: "Saque do seu banco",
	withdraw_embed_desc:
		"${author}, você sacou ${toWithdraw}${emoji_Coin} do seu `banco`",
	withdraw_embed_fields1_name: "Banco",

	// /deposit
	deposit_cannot_abuse:
		"${emoji_No} | Você não pode depositar uma quantidade maior de moedas do que você tem na sua carteira!",
	deposit_embed_title: "Depósito no seu banco",
	deposit_embed_desc:
		"${author}, você depositou ${toDeposit}${emoji_Coin} no seu `banco`",
	deposit_embed_fields1_name: "Banco",

	// /leaderboard
	economy_leaderboard_embed_title:
		"Classificação de Economia de `${guildName}`",
	economy_leaderboard_embed_fields_value:
		"<@${userId}> - Banco: `${bank}`${emoji_Coin} | Saldo: `${money}`${emoji_Coin}",

	// /economy (money and cooldown commands)
	economy_action_in_progress:
		"${emoji_No} | O teu comando de economia anterior ainda está em execução, tenta novamente daqui a pouco.",

	// /economy disable
	economy_disable_not_admin:
		":x: | Você deve ser um administrador deste servidor para executar este comando!",
	economy_disable_already_disable:
		"<@${authorId}>, o Módulo de Economia já está **desativado**!",
	economy_disable_already_enable:
		"<@${authorId}>, o Módulo de Economia já está **ativado**!",
	economy_disable_set_enable:
		"<@${authorId}>, você **ativou** com sucesso o Módulo de Economia!",
	economy_disable_set_disable:
		"<@${authorId}>, você **desativou** com sucesso o Módulo de Economia!",
	economy_disable_logs_embed_desc:
		"<@${authorId}> alterou para `${state}` o Módulo de Economia!",
	economy_disable_logs_embed_title: "Registros de Economia",

	// /economy boost-set
	economy_boost_role_not_found:
		"Papel não encontrado. Você deve definir um preço para o papel.",
	economy_boost_embed_title: "Sistema Econômico - Papéis Compráveis",
	economy_boost_embed_desc:
		"Todos os papéis compráveis estão listados abaixo.",

	// /economy role add
	economy_role_add_no_role: "Não há papéis compráveis para excluir.",
	economy_role_add_max_20_roles:
		"Você pode ter no máximo 20 papéis compráveis.",
	economy_role_add_canceled:
		"O papel não foi adicionado aos papéis compráveis.",
	economy_role_add_prompt_dangerous:
		"Tem certeza de que deseja adicionar este papel aos papéis compráveis?\n**Aviso:** Este papel possui permissões perigosas.\nPermissões: ${stringDangerousPermissions}",

	// /economy shop
	economy_shop_embed_title: "🛍️ Loja de `${guildName}`",
	economy_shop_embed_desc:
		"A loja permite que você compre itens/papéis usando seu dinheiro. Você pode visualizar os papéis disponíveis para compra abaixo.",
	economy_shop_not_available:
		"O papel selecionado não está disponível para compra.",
	economy_shop_already_own_role: "Você já possui este papel.",
	economy_shop_not_enough_money:
		"Você não tem dinheiro suficiente para comprar este papel.",
	economy_shop_role_add_failed:
		"Não consegui dar-te este cargo, por isso não foste cobrado. Pede a um admin para verificar se ainda existe e se está abaixo do meu cargo mais alto.",
	economy_shop_role_purchased:
		"Você comprou com sucesso o papel **{roleName}** por **${rolePrice}** 💰.",
	economy_shop_unknown_role: "Papel desconhecido",
	economy_shop_not_set:
		"Não há papéis disponíveis para compra neste servidor. Entre em contato com o administrador do servidor para mais informações.",
	economy_shop_already_owned: "Já possuído",
	economy_shop_menu_placeholder: "Selecione um papel para comprar",

	// /economy manage-rewards set-cooldown
	economy_manage_rewards_cooldown_invalid_time:
		"Formato de tempo inválido. Utilize um formato de tempo válido.",
	economy_manage_rewards_cooldown_command_ok:
		"O tempo de cooldown para ${type} foi definido para ${stime} com sucesso.",

	// /economy mange-rewards set-money
	economy_manage_rewards_set_money:
		"O dinheiro para ${type} foi definido com sucesso para ${money}.",

	// /economy role list
	economy_role_list_no_buyable_roles:
		"Não há cargos compráveis para mostrar.",
	economy_role_list_embed_title: "Sistema de Economia - Cargos Compráveis",
	economy_role_list_embed_desc:
		"Todos os cargos compráveis estão listados abaixo.",

	// /economy economy-ureset
	reset_ueconomy_are_you_sure:
		"**Tens a certeza absoluta de que queres eliminar todos os dados da economia?\nEsta ação é permanente e não pode ser revertida.**\n**Esta ação é destrutiva!!**",
	reset_ueconomy_logs_embed_title:
		"Registos do módulo de economia (AÇÃO PERIGOSA)",
	reset_ueconomy_logs_embed_desc:
		"${author} eliminou todos os dados do módulo de economia para ${user}!",

	// /economy economy-greset
	reset_geconomy_are_you_sure:
		"**Tens a certeza absoluta de que queres eliminar todos os dados da economia de TODOS OS MEMBROS DO SERVIDOR?\nEsta ação é permanente e não pode ser revertida.**\n**Esta ação é destrutiva!!**",
	reset_geconomy_logs_embed_title:
		"Registos do módulo de economia (AÇÃO MUITO PERIGOSA)",
	reset_geconomy_logs_embed_desc:
		"${author} eliminou todos os dados do módulo de economia para **TODOS**!",

	// Comandos de personalização de perfil
	// /setprofilage, /setprofildescriptions, /profil

	// /setprofilage
	setprofilage_command_work:
		"**Sua idade de perfil foi atualizada com sucesso.**",

	// /setprofildescriptions
	setprofildescriptions_command_work:
		"**Sua descrição foi atualizada com sucesso.**",

	// /profil
	profil_not_description_set: "Nenhuma descrição definida!",
	profil_unknown: "Desconhecido",
	profil_embed_title: "${emoji_Pin} __Perfil de ${memberTag}__",
	profil_embed_fields_nickname: "📝 ・ __Apelido__",
	profil_embed_fields_money: "🪙 ・ __Dinheiro__",
	profil_embed_fields_money_value: " moedas",
	profil_embed_fields_xplevels: "💳 ・ __Níveis de XP__",
	profil_embed_fields_xplevels_value: " Níveis de XP",
	profil_embed_fields_age: "🎂 ・ __Idade__",
	profil_embed_fields_age_value: " anos",
	profil_embed_fields_gender: "👤 ・ __Gênero__",
	profil_embed_fields_pronouns: "📌 ・ __Pronome__",
	profil_embed_fields_birthdate: "🎂 ・ __Data do aniversário__",
	profil_public_card_title:
		"${emoji_Sparkles} O teu cartão de perfil público",
	profil_public_card_description:
		"Transforma o teu perfil num cartão para partilhar em **discord.wf/@${username}** — a tua bio, os teus links e as tuas estatísticas iHorizon, tudo numa só página.\n\n**[Cria o teu no dashboard →](https://dash.ihorizon.org/settings/profile)**",

	// /perfil definir-aniversário
	profil_birthday_month_button_label: "Definir mês",
	profil_birthday_day_button_label: "Definir dia",
	profil_birthday_year_button_label: "Definir ano",
	profil_birthday_embed_title: "🎂 ・ Define o teu aniversário!",
	profil_birthday_embed_introduction:
		"${emoji_Sparkles} **Como todo ser humano, tens um aniversário!**${emoji_Sparkles}\n\n${emoji_Crown} ・ Olá, ${author}\n:tada: ・ Para celebrá-lo, é hora de defini-lo!\n",
	profil_birthday_embed_current_birthday:
		"${emoji_Pin} ・ **Aniversário atual**: `${birthdayMonth}/${birthdayDay}/${birthdayYear}` (no formato MM/DD/AAAA)",
	profil_birthday_modal1_title: "Insere o teu ano de nascimento",
	profil_birthday_modal1_fields1_label: "Ano",
	profil_birthday_invalid_year:
		"Ano inválido! Por favor, insere um ano válido.",
	profil_birthday_year_already_set: "O teu ano já está definido.",
	profil_birthday_year_set: "O teu ano foi definido!",
	profil_birthday_modal2_title: "Insere o teu mês de nascimento",
	profil_birthday_modal2_fields1_label: "Mês",
	profil_birthday_invalid_month:
		"Mês inválido! Por favor, insere um mês válido.",
	profil_birthday_month_already_set: "O teu mês já está definido.",
	profil_birthday_month_set: "O teu mês foi definido!",
	profil_birthday_modal3_title: "Insere o teu dia de nascimento",
	profil_birthday_modal3_fields1_label: "Dia",
	profil_birthday_invalid_day:
		"Dia inválido! Por favor, insere um dia válido.",
	profil_birthday_day_already_set: "O teu dia já está definido.",
	profil_birthday_day_set: "O teu dia foi definido!",

	// Comandos de utilidades
	// /serverinfo, /snipe, /userinfo, /renew

	// /serverinfo

	// /setrankroles
	setrankroles_not_admin:
		"${emoji_No} Você não é um administrador deste servidor. Você não pode executar este comando!",
	setrankroles_already_this_in_db:
		"${emoji_No} As funções de classificação já estão no banco de dados para este servidor.",
	setrankroles_not_roles_typed:
		"${emoji_No} Você não incluiu nenhuma função no seu comando!",
	setrankroles_logs_embed_description_enable:
		"<@${authorId}> definiu a função de classificação para <@&${argsid}>",
	setrankroles_logs_embed_title_enable: "Definir Função de Classificação",
	setrankroles_logs_embed_description_disable:
		"<@${authorId}> deletou a função de classificação!",
	setrankroles_logs_embed_title_disable: "Definir Função de Classificação",
	setrankroles_command_work_disable:
		"<@${authorId}>, você deletou a função de classificação!",
	setrankroles_command_error:
		"${emoji_No} O comando encontrou um erro! Por favor, tente novamente mais tarde.",

	// /snipe
	snipe_no_previous_message_deleted: "Nenhuma mensagem deletada neste canal!",

	// /userinfo
	userinfo_wait_please: "${emoji_Timer} Aguarde, por favor...",
	userinfo_var_notfound: "`Não encontrado`",
	userinfo_button_label: "Perfil do Usuário",

	// /renew
	renew_channel_send_success: "${author} canal recriado!",
	renew_dont_have_permission: ":x: **Não pode** `Sem permissão!`",
	renew_not_administrator:
		":x: **Você não é um administrador para usar este comando!**",

	// /renewvc
	renewvc_not_in_voice:
		"${emoji_No} Tens de estar ligado a um canal de voz para usar este comando!",
	renewvc_region_success:
		"${emoji_Yes} A região de voz de ${targetVc} foi definida como automática!",
	renewvc_dont_have_permission: ":x: **Não pode** `Sem permissão!`",

	// /prevnames
	prevnames_undetected: "Nenhum dado encontrado!",
	prevnames_not_admin:
		"Você não tem permissão de `ADMINISTRADOR` para executar este comando!",
	prevnames_data_erased:
		"Seus nomes de usuário anteriores foram completamente deletados a seu pedido!",
	prevnames_embed_footer_text: "iHorizon | Página ${page}/${pageCount}",

	// /blockbot
	blockbot_not_owner: ":x: **Você não é o proprietário do servidor!**",
	blockbot_logs_enable_title: "Log de Bloqueio de Bot",
	blockbot_logs_enable_description:
		"${author} (O proprietário do servidor) __ativou__ `BlockBot`. Agora, bots **não podem** ser adicionados nesta guilda!",
	blockbot_command_work_on_enable:
		"**Você ativou o `BlockBot`**\nAgora, bots **não podem** ser adicionados nesta guilda!",
	blockbot_command_work_on_disable:
		"**Você desativou o `BlockBot`**\nAgora, bots **podem** ser adicionados nesta guilda!",
	blockbot_logs_disable_commmand_work: "Log de Bloqueio de Bot",
	blockbot_logs_disable_description:
		"${author} (O proprietário do servidor) __desativou__ `BlockBot`. Agora, bots **podem** ser adicionados nesta guilda!",

	// /banner
	banner_guild_no_banner: "O servidor não tem banner.",
	banner_user_no_banner: "Este utilizador não tem banner.",

	// /massiverole
	massiverole_too_much_member:
		"Muitos membros, não é possível executar devido a possível limitação de taxa!",

	// /nickrole
	nickrole_too_much_member:
		"Muitos membros, não é possível prosseguir devido à possível limitação de taxa!",

	// /emoji
	emoji_send_new_emoji:
		"__Novo emoji criado__ com o nome **${emojiName}**! (${emoji})",
	emoji_send_err_emoji:
		"__Erro ao criar novo emoji__ com o nome **${emojiName}**!",

	// /derank
	derank_msg_failed: "Ocorreu um erro ao remover funções.",
	derank_no_role: "Este membro não tem funções para remover.",

	// /action unban all
	action_unban_all_no_banned_members: "Não há membros banidos.",
	action_mass_job_running:
		"Já está a decorrer uma ação em massa deste tipo neste servidor, aguarde que termine.",
	util_talk_already_active:
		"O modo talk já está ativo em ${voiceChannel}: desative-o primeiro.",

	// /action unban undo

	// /vc
	vc_embed_desc:
		"## Estados de Voz\n`${voiceCount}` membro(s) estão no canal de voz :\n${emoji_iHorizon_Streaming} **=>** ${streaming}\n${emoji_iHorizon_Deaf} **=>** ${deafened}\n${emoji_iHorizon_Mute} **=>** ${muted}\n${emoji_iHorizon_Camera} **=>** ${video}\n## Estados dos Membros\n`${memberCount}` membro(s) estão na guilda :\n${emoji_DND} **=>** ${dnd}\n${emoji_Online} **=>** ${online}\n${emoji_Idle} **=>** ${idle}\n${emoji_Invisible} **=>** ${offline}\n## Estados de Boost\n`${boostCount}` boost(s) na guilda,\n${members}",
	vc_embed_fields_1_name: "・Contagem de Membros",
	vc_embed_fields_1_value: "```py\n${memberCount} membros```",
	vc_embed_fields_2_name: "・Contagem de Canais",
	vc_embed_fields_2_value:
		"```py\n${textChannelSize} canal(is) de texto\n${voiceChannelSize} canal(is) de voz```",
	vc_embed_short_desc:
		"## Estados de Voz\n`${voiceCount}` membro(s) está no canal de voz:\n${emoji_iHorizon_Streaming} **=>** ${total_members_vc_streaming}\n${emoji_iHorizon_Deaf} **=>** ${total_members_vc_deaf}\n${emoji_iHorizon_Mute} **=>** ${total_members_vc_mute}\n${emoji_iHorizon_Camera} **=>** ${total_members_vc_video}\n## Estados dos Membros\n`${total_members_size}` membro(s) estão na guilda:\n${emoji_DND} **=>** ${total_members_states_dnd}\n${emoji_Online} **=>** ${total_members_states_online}\n${emoji_Idle} **=>** ${total_members_states_idle}",

	// /massmove
	massmove_too_much_member:
		"Muitos membros, não é possível executar devido a possível limitação de taxa!",

	// /all-admins
	all_admins_nobody_admins: "Não há nenhum administrador neste servidor!",
	all_admins_unrank_button_label: "Desclassificar todos",
	all_admins_unrank_not_owner:
		"Somente o proprietário do servidor pode desclassificar todos os administradores do servidor",

	// /allbots

	// /addrole
	utils_addrole_highter_or_egal_roles_msg:
		"${emoji_Stop} Você não pode adicionar um cargo a um usuário que tem um cargo superior ao seu...",
	utils_addrole_command_ok:
		"${author} adicionou com sucesso o cargo ${role} a ${user}",
	utils_addrole_not_wl:
		"${emoji_No} | O cargo que você deseja adicionar ao usuário não está na lista de permissões. Um administrador deve adicioná-lo primeiro! (usando `/utils wlroles`)",
	utils_addrole_cant_level:
		"Esse utilizador não é admin e queres dar-lhe um cargo de admin? Estás a gozar comigo? Queres lixar o servidor?",
	utils_addrole_try2brain:
		"O bot está demasiado abaixo na hierarquia de cargos. Não consigo atribuir esse cargo estúpido.",

	// /delrole
	utils_delrole_highter_or_egal_roles_msg:
		"${emoji_Stop} Você não pode remover um cargo de um usuário que tem um cargo superior ao seu...",
	utils_delrole_command_ok:
		"${author} removeu com sucesso o cargo ${role} de ${user}",
	utils_delrole_not_wl:
		"${emoji_No} | O cargo que você deseja remover do usuário não está na lista de permissões. Um administrador deve adicioná-lo primeiro! (usando `/utils wlroles`)",
	utils_delrole_try2brain:
		"O bot está demasiado abaixo na hierarquia de cargos. Não consigo remover esse cargo estúpido.",

	// /utils wlroles
	utils_wlroles_embed_title: "Cargos Permitidos",
	utils_wlroles_embed_desc:
		"Aqui estão todos os cargos permitidos que podem ser atribuídos com os comandos `addrole` e `delrole`!",
	utils_wlRoles_logsEmbed_title: "Módulo de Cargos Permitidos",
	utils_wlRoles_logsEmbed_desc:
		"${author} editou os cargos permitidos (para os comandos `addrole` e `delrole`)",
	utils_derogation_already_exists:
		"${emoji_No} O cargo de derrogação ${role} já está configurado corretamente",
	utils_derogation_created:
		"${emoji_Yes} O cargo de derrogação ${role} foi criado. Canais sincronizados: `${updatedChannels}`. Falhas: `${failedChannels}`",
	utils_derogation_resynced:
		"${emoji_Yes} O cargo de derrogação ${role} já existia, ressincronizei `${updatedChannels}` canais. Falhas: `${failedChannels}`",

	// /utils
	utils_dm:
		"${emoji_Yes} A mensagem foi enviada com sucesso para ${targetMember}.",
	utils_dm_cant:
		"${emoji_No} Não consegui enviar uma mensagem para ${targetMember}. Ele pode ter bloqueado mensagens privadas, ou pode ter me bloqueado!",

	// /utils pic-only
	utils_pic_only_embed_title: "Canais Apenas de Média",
	utils_pic_only_emnbed_desc:
		"Canal onde apenas imagens/vídeos são permitidos. Outros conteúdos (como mensagens de texto) são bloqueados pelo bot",
	utils_piconly_embed_fields_3_name: "Tempo de timeout",
	utils_piconly_select1_option1_label: "Alterar tempo de timeout",
	utils_piconly_select1_option2_label: "Alterar limite",
	utils_piconly_modal1_title: "MediaOnly - Configuração de tempo",
	utils_piconly_modal1_fields1_placeholder: "duração do mute",
	utils_piconly_modal1_fields1_label: "Tempo de mute",
	utils_piconly_modal2_title: "MediaOnly - Configuração de limite",
	utils_piconly_modal2_fields1_placeholder: "limite antes do mute",
	utils_piconly_modal2_fields1_label: "Limite",
	utils_piconly_embed_fields2_placeholder:
		"Criar uma thread abaixo da imagem/vídeo",
	utils_piconly_var_thread_name: "Thread por {name}",

	// /zip-emojis
	zip_emojis_doesnt_have_perm: "Não tem permissão para gerir emojis.",
	zip_emojis_command_work:
		"🎉 Exportação concluída em **${calcTime}**ms! Aqui está o arquivo com ${emojiCount} emojis.",
	zip_emojis_command_error: "Ocorreu um erro ao exportar os emojis.",

	// /zip-stickers
	zip_stickers_doesnt_have_perm:
		"Você não tem permissão para gerenciar adesivos.",
	zip_stickers_command_work:
		"🎉 Exportação concluída em **${calcTime}**ms! Aqui está o arquivo contendo ${stickerCount} adesivos.",
	zip_stickers_command_error: "Ocorreu um erro ao exportar os adesivos.",

	// +sticker
	sticket_no_sticker: "Nenhum adesivo encontrado na mensagem respondida.",
	sticket_command_work: "O adesivo `${name}` foi criado com sucesso.",
	sticker_command_error:
		"Não foi possível criar o adesivo. Ocorreu um erro: `${errMessage}`.",
	sticket_command_error2:
		"Por favor, responda a uma mensagem que contenha um adesivo.",

	// /util nick-kicker
	util_nick_kicker_embed_desc:
		"Quando um membro se junta, se o seu apelido contiver uma palavra específica, será expulso",
	util_nick_kicker_words: "palavras",
	util_nick_kicker_select_to_remove: "Selecione uma palavra para remover",
	util_nick_kicker_remove_word: "Remover esta palavra",
	util_nick_kicker_no_word_to_remove: "Não há palavra para remover",
	util_nick_kicker_add_word: "Adicionar Palavra",
	util_nick_kicker_words_max_15: "Não pode adicionar mais de 15 palavras",
	util_nick_kicker_disable: "Desativar",
	util_nick_kicker_remove_word2: "Remover Palavra",
	util_nick_kicker_remove_desc: "Remover uma palavra do expulsor de apelidos",
	util_nick_kicker_add_desc: "Adicionar uma palavra ao expulsor de apelidos",
	util_nick_kicker_disable_desc: "Desativar o expulsor de apelidos",
	util_nick_kicker_enable_desc: "Ativar o expulsor de apelidos",

	// /util wakeup
	util_wakeup_yourself:
		"Mano, estás a brincar ou quê? Não me digas que estás a dormir no teclado enquanto escreves este comando lol",
	util_wakeup_not_in_vc:
		"Mano, o bot não vai clonar ${userDisplayName} com a mesma foto de perfil e banner para te fazer acreditar que acordou... Nem sequer está na call lol",
	util_wakeup_command_work: "Bora acordar o ${user} !",

	// /util talk
	util_talk_not_in_vc:
		"Tens de estar num canal de voz para usar este comando.",
	util_talk_audit_reason: "Modo de conversa por voz ativado",
	util_talk_logs_title: "Conversa por Voz",
	util_talk_logs_description:
		"${author} ativou o modo de conversa em ${voiceChannel} e silenciou ${mutedCount} membro(s). ${skippedCount} membro(s) foram ignorados.",
	util_talk_command_work:
		"O modo de conversa está agora ativado em ${voiceChannel}. ${mutedCount} membro(s) foram silenciados e ${skippedCount} membro(s) foram ignorados.",

	// /util untalk
	util_untalk_nothing_active:
		"Não existe nenhum modo de conversa ativo neste servidor.",
	util_untalk_audit_reason: "Modo de conversa por voz desativado",
	util_untalk_logs_title: "Desativar Conversa por Voz",
	util_untalk_logs_description:
		"${author} desativou o modo de conversa em ${voiceChannel} e removeu o silêncio de ${unmutedCount} membro(s).",
	util_untalk_command_work:
		"O modo de conversa foi desativado em ${voiceChannel}. ${unmutedCount} membro(s) deixaram de estar silenciados.",

	// /util freeze
	util_freeze_logs_title: "Congelamento de Voz",
	util_freeze_logs_description:
		"${author} congelou o acesso a ${voiceChannel}.",
	util_freeze_command_work:
		"O canal de voz ${voiceChannel} está agora congelado.",

	// /util wlvc
	util_wlvc_no_member:
		"Tens de especificar um membro para permitir no canal de voz congelado.",
	util_wlvc_no_freeze:
		"Não existe nenhum canal de voz congelado ativo neste servidor.",
	util_wlvc_logs_title: "Permissão de Congelamento de Voz",
	util_wlvc_logs_description:
		"${author} permitiu que ${member} entrasse no canal de voz congelado.",
	util_wlvc_command_work:
		"${member} pode agora entrar no canal de voz congelado.",
	util_wlvc_list_title: "Lista branca do congelamento de voz",
	util_wlvc_list_desc:
		"Membros que ainda podem falar em ${channel} enquanto está congelado.",
	util_wlvc_list_by: "Congelado por",
	util_wlvc_list_count: "Autorizados",
	util_wlvc_list_empty:
		"Ninguém ainda: adiciona alguém com `wlvc @membro` e remove com `unwlvc @membro`.",

	// /util unwlvc
	util_unwlvc_no_member:
		"Tens de especificar um membro para remover da lista branca do canal de voz congelado.",
	util_unwlvc_no_freeze:
		"Não existe nenhum canal de voz congelado ativo neste servidor.",
	util_unwlvc_not_whitelisted:
		"${member} não está autorizado no canal de voz congelado.",
	util_unwlvc_logs_title: "Remover Permissão de Congelamento de Voz",
	util_unwlvc_logs_description:
		"${author} removeu ${member} da lista branca do canal de voz congelado.",
	util_unwlvc_command_work:
		"${member} já não pode entrar no canal de voz congelado.",

	// /util unfreeze
	util_unfreeze_no_freeze:
		"Não existe nenhum canal de voz congelado ativo neste servidor.",
	util_unfreeze_logs_title: "Descongelamento de Voz",
	util_unfreeze_logs_description:
		"${author} removeu o congelamento de voz ativo.",
	util_unfreeze_command_work: "O canal de voz já não está congelado.",

	// /util leash
	util_leash_too_naugthy:
		"Pecadorzinho, não podes colocar mais de ${max} pessoas na trela :D",
	util_leah_already_owned:
		"Pecadorzinho, já possuis estas pequenas maravilhas :smirk:",
	util_leash_confirm_message:
		"${emoji_No} | O membro que queres colocar na trela não está num canal de voz!\n${emoji_Warning_Icon} | Tens a certeza de que queres proceder com esta ação?",
	util_leash_canceled_leash: "${emoji_Yes} | Configuração da trela cancelada",
	util_leash_confirmed_leash:
		"${emoji_Yes} | Você colocou a trela no usuário com sucesso neste servidor :smirk:",

	// /util unleash
	util_unleash_not_in_leash:
		"${emoji_No} | Este usuário não está sob seu controle!",
	util_unleash_command_ok:
		"${emoji_Yes} | Você libertou o usuário com sucesso neste servidor :)",

	// /utilss leashlist
	util_leashlist_no_data:
		"${emoji_No} | Não existe nenhuma trela ativa neste servidor.",
	util_leashlist_embed_title: "Trelas ativas",

	// /util lockname, /util unlockname
	util_lockname_not_in_guild:
		"${emoji_No} | Este membro não está no servidor!",
	util_lockname_not_manageable:
		"${emoji_No} | Não tenho autorização para gerir a alcunha deste membro!",
	util_lockname_already_locked:
		"${emoji_No} | A alcunha deste membro já está bloqueada!",
	util_lockname_success:
		"${emoji_Yes} | A alcunha de ${member} está agora bloqueada em **${nick}**!",
	util_lockname_success_reset:
		"${emoji_Yes} | A alcunha de ${member} está agora bloqueada!",
	util_unlockname_not_locked:
		"${emoji_No} | A alcunha deste membro não está bloqueada!",
	util_unlockname_success:
		"${emoji_Yes} | A alcunha de ${member} foi desbloqueada!",
	util_lockname_logs_embed_title: "Logs de bloqueio de alcunha",
	util_lockname_logs_embed_description:
		"<@${authorId}> bloqueou a alcunha de <@${memberId}>",
	util_unlockname_logs_embed_description:
		"<@${authorId}> desbloqueou a alcunha de <@${memberId}>",

	util_locknamelist_empty:
		"${emoji_No} | Nenhuma alcunha bloqueada neste servidor! `/utilss lockname` para criar uma.",
	util_locknamelist_embed_title: "Alcunhas bloqueadas",

	// /util autorenew
	util_autorenew_time_too_short:
		"O tempo entre uma renovação de canal deve ser superior a 1 minuto",
	util_autorenew_time_too_long:
		"O tempo entre uma renovação de canal deve ser inferior a 30 dias",
	util_autorenew_command_ok:
		"${emoji_Yes} Agora, o canal ${channel} será automaticamente eliminado-criado (renovado) a cada ${time}!\nPara parar a renovação do canal, basta eliminá-lo você mesmo.",
	event_autorenew_channel_renewed: "O AutoRenew renovou o canal!",
	event_autorenew_channel_warning:
		"O módulo AutoRenew está configurado para renovar este canal. Próxima renovação em ${time}.",

	// /util where
	var_video: "Vídeo",
	var_whereis: "Onde está",
	util_not_in_vc: "Os membros não estão num canal de voz",

	// /util allwebhooks
	util_no_webhooks: "Não há webhooks neste servidor.",
	util_allwebhooks_embed_title: "Todos os webhooks",
	util_allwebhooks_deleting: "Excluindo todos os webhooks...",
	util_allwebhooks_deleted: "**`${u}`** webhook(s) excluído(s)!",

	// /util unzip-emojis
	util_unzip_emojis_command_work:
		"🎉 Descompressão concluída em ${calcTime}ms! Criei ${emojiCount} emoji(s) na guilda.",
	util_unzip_emojis_command_error:
		"Ocorreu um erro ao descomprimir os emojis.",
	util_unzip_emojis_command_no_file:
		"Por favor, anexe um ficheiro zip contendo emojis.",

	// /util vkick
	vkick_member_not_in_guild: "O membro não está na guilda.",
	vkick_not_in_vc: "O membro não está em um canal de voz.",
	vkick_not_admin_kick:
		"Você não pode desconectar um administrador de um canal de voz.",
	vkick_logEmbed_title: "Expulsão de Voz",
	vkick_logEmbed_desc:
		"${author} desconectou ${member} do canal de voz ${voiceChannel}.",
	vkick_command_work:
		"${author}, você desconectou com sucesso ${member} de ${voiceChannel}.",

	// /util sync
	util_sync_embed_description_0:
		"Todos os canais na categoria já têm permissões sincronizadas.",

	// /util securewebhook
	util_securewebhook_action_create: "URL de Webhook do Discord inválido",
	util_securewebhook_action_create_error:
		"Erro ao criar o webhook: `${status}`",
	util_securewebhook_action_create_ok:
		"Webhook criado com sucesso\n> URL: ${url}\n> Uso: ${use}",
	util_securewebhook_action_delete_any: "Não tem nenhum webhook",
	util_securewebhook_action_delete_not_owner:
		"Não é o proprietário deste webhook",
	util_securewebhook_action_delete_error: "Erro ao eliminar o webhook",
	util_securewebhook_actiom_list_ok: ":star: __**Os seus webhooks**__:\n",

	// /util admin-roles
	admin_roles_nobody_roles:
		"Não existe nenhum cargo de administrador neste servidor!",
	admin_roles_remove_button_label: "Remover admin de todos",
	admin_roles_remove_not_owner: "Tu não és o proprietário do servidor!",

	// /util rolelimit
	util_rolelimit_bad_opt:
		"${emoji_No} | As opções fornecidas são inválidas. Por favor, verifique a sua entrada.",
	util_rolelimit_good:
		"${emoji_Crown} | Função: ${role} | Máximo de membros: ${limit_count}\n- Novos utilizadores não poderão receber esta função se já houver ${limit_count} membros com ela.",

	// /util inviteinfo
	util_inviteinfo_not_valid_invite:
		"Este convite `discord_invite` não é válido!",

	// /util cooldown
	util_cooldown_command_ok:
		"O modo lento do canal foi definido para ${duration_in_string}.",

	// /util role-members
	util_role_members_no_one: "Não há ninguém com esse cargo no servidor",

	// /util vanity-generator
	util_vanity_generator_invalid_code:
		"O código URL Vanity `${VanityCode}` é inválido. A string deve ser alfanumérica e pode incluir hífens entre palavras. O comprimento máximo é de 32 caracteres. Os hífens não podem estar no início ou no fim da string.",
	util_vanity_generator_already_claimed:
		"O código URL Vanity já está em uso! Escolha outro.",
	util_vanity_generator_command_err:
		"Ocorreu um erro ao criar o código vanity. Por favor, tente novamente mais tarde.",

	// +top
	utils_top_no_message: "Nenhuma mensagem encontrada neste canal",
	utils_top_command_ok:
		"A primeira mensagem neste canal está [aqui](${link})",

	// +bringall
	bringall_no_from_channel:
		"Por favor, especifica um canal de voz de origem.",
	bringall_invalid_category: "Por favor, especifica uma categoria válida.",
	bringall_no_voice_channels:
		"A categoria especificada não contém canais de voz.",
	bringall_no_members: "Não há membros no canal de voz de origem.",

	// /util move
	util_move_not_in_vc:
		"O membro que queres mover não está ligado a nenhum canal de voz",
	util_move_impossible_to_move_admin:
		"O membro que queres mover é administrador, e tu não és administrador.",
	util_move_command_ok: "${member} está agora em ${channel}",

	// Guild Config commands
	// /blockpub, /guildprofil, /setchannels, /setjoindm, /setjoinmessage, /setjoinroles, /setleavemessage, /setup

	// /blockpub
	blockpub_not_admin: ":x: | Você deve ser um administrador deste servidor!",
	blockpub_now_enable:
		"📌 | O antipub agora está funcional (Funciona para todos, exceto administrador)",
	blockpub_now_disable: "📌 | O antipub agora está desativado!",

	// /guildprofil
	guildprofil_not_admin:
		":x: | Você deve ser um administrador deste servidor!",
	guildprofil_not_set_reactionrole: "Não definido!",
	guildprofil_set_reactionrole:
		"**MessageID**: `${i}` -> ${emoji} dá o cargo <@&${rolesID}> \n",
	guildprofil_not_set_ticketFetched: "Não definido!",
	guildprofil_set_ticketFetched: "",
	guildprofil_not_set_punishPub: "Não definido!",
	guildprofil_set_punishPub:
		"`${punishementType}`: máx: `${amountMax}` flags.",
	guildprofil_not_set_supportConfig: "Não definido!",
	guildprofil_set_supportConfig:
		"`${input}` na bio dá o cargo <@&${rolesId}>.",
	guildprofil_not_set_setchannelsjoin: "Não definido!",
	guildprofil_set_setchannelsjoin: "",
	guildprofil_not_set_setchannelsleave: "Não definido!",
	guildprofil_set_setchannelsleave: "",
	guildprofil_not_set_joinmessage: "Não definido!",
	guildprofil_set_joinmessage: "",
	guildprofil_not_set_leavemessage: "Não definido!",
	guildprofil_set_leavemessage: "",
	guildprofil_not_set_joinroles: "Não definido!",
	guildprofil_set_joinroles: "",
	guildprofil_not_set_joinDmMessage: "Não definido!",
	guildprofil_set_joinDmMessage: "",
	guildprofil_not_set_blockpub: "Desligado",
	guildprofil_set_blockpub: "Ligado",
	guildprofil_embed_description: "`Configuração da Guilda:` ${guildName} !",
	guildprofil_embed_fields_joinmessage: "Mensagem de Boas-Vindas",
	guildprofil_embed_fields_leavemessage: "Mensagem de Despedida",
	guildprofil_embed_fields_setchannelsjoin: "Canal de Boas-Vindas",
	guildprofil_embed_fields_setchannelsleave: "Canal de Despedida",
	guildprofil_embed_fields_joinroles: "Cargos de Boas-Vindas",
	guildprofil_embed_fields_joinDmMessage: "Mensagem de Boas-Vindas no DM",
	guildprofil_embed_fields_blockpub: "Bloquear Publicidade",
	guildprofil_embed_fields_punishPub: "Punir Publicidade",
	guildprofil_embed_fields_supportConfig: "Suporte",
	guildprofil_embed_fields_ticketFetched: "Tickets",
	guildprofil_embed_fields_reactionrole: "Cargo de Reação",
	guildprofil_not_logs_set: "Nenhum Canal de Logs Definido",
	guildprofil_blockbot_on: "Bloqueio de Bot Ativado",
	guildprofil_blockbot_off: "Bloqueio de Bot Desativado",
	guildprofil_disable_xp: "Mensagem Desativada",
	guildprofil_enable_xp: "Mensagem Ativada",
	guildprofil_another_enable_xp:
		"Mensagem Ativada enviando em <#${xpChannels}>",
	guildprofil_embed_fields_blockbot: "Bloquear Bot",
	guildprofil_embed_fields_logs: "Logs",
	guildprofil_embed_fields_ranks: "Ranks",

	// /setchannels
	setchannels_not_admin:
		":x: | Você deve ser um administrador deste servidor para solicitar este comando!",
	setchannels_not_specified_args:
		"Você deve especificar um canal válido para seu módulo.",
	setchannels_already_this_channel_on_join:
		"O módulo já está configurado com este canal!",
	setchannels_confirmation_message_on_join:
		"**Canal de boas-vindas definido aqui!** :tada:",
	setchannels_command_error_on_join:
		"Erro: permissões ausentes ou canal não existe",
	setchannels_command_work_on_join:
		"Você definiu com sucesso o módulo de canal de boas-vindas para <#${argsidId}>",
	setchannels_logs_embed_title_on_join: "Logs do Canal Definido",
	setchannels_logs_embed_description_on_join:
		"<@${authorId}> definiu o módulo de canal de boas-vindas para: <#${argsidId}>",
	setchannels_already_this_channel_on_leave:
		"O módulo já está configurado com este canal!",
	setchannels_confirmation_message_on_leave:
		"**Canal de despedida definido aqui!** :tada:",
	setchannels_command_error_on_leave:
		"Erro: permissões ausentes ou canal não existe",
	setchannels_command_work_on_leave:
		"Você definiu com sucesso o módulo de canal de despedida para <#${argsidId}>",
	setchannels_logs_embed_title_on_leave: "Logs do Canal Definido",
	setchannels_logs_embed_description_on_leave:
		"<@${authorId}> definiu o canal de despedida para: <#${argsidId}>",
	setchannels_already_on_off:
		"Os canais de boas-vindas e despedida já estão desativados",
	setchannels_command_work_on_off:
		"Você desativou com sucesso os canais de boas-vindas e despedida!",
	setchannels_logs_embed_title_on_off: "Logs do Canal Definido",
	setchannels_logs_embed_description_on_off:
		"<@${authorId}> excluiu todas as configurações de canal de boas-vindas/despedida!",
	setchannels_button_join: "Alterar Canal de Boas-Vindas",
	setchannels_button_leave: "Alterar Canal de Despedida",
	setchannels_button_delete: "Excluir Configuração",
	setchannels_embed_fields_value_join: "Canal de Boas-Vindas",
	setchannels_embed_fields_value_leave: "Canal de Despedida",
	setchannels_not_a_text_channel:
		"${emoji_Warning_Icon} O canal especificado não é um canal de texto!",
	setchannels_which_channel:
		"<@${authorId}>, Qual canal você deseja configurar?",
	setchannels_title_embed_panel:
		"Painel de Configuração para Canais do GuildConfig",

	// /setjoindm
	setjoindm_not_admin:
		":x: | Você deve ser um administrador deste servidor para solicitar este comando!",
	setjoindm_logs_embed_title_on_enable: "Logs do Set JoinDm",
	setjoindm_logs_embed_description_on_enable:
		"<@${authorId}> definiu a mensagem de boas-vindas no DM!",
	setjoindm_not_specified_args_on_enable:
		"Você deve especificar uma mensagem válida para o seu DM de boas-vindas.",
	setjoindm_confirmation_message_on_enable:
		"Você definiu com sucesso o DM de boas-vindas para: ```${dm_msg}``` E ativou-o",
	setjoindm_command_error_on_enable:
		"Erro: permissões ausentes ou canal não existe",
	setjoindm_logs_embed_title_on_disable: "Logs do Set JoinDm",
	setjoindm_logs_embed_description_on_disable:
		"<@${authorId}> desativou a mensagem de boas-vindas no DM!",
	setjoindm_confirmation_message_on_disable:
		"Você desativou com sucesso o DM de boas-vindas!",
	setjoindm_command_error_on_disable:
		"Erro: permissões ausentes ou canal não existe",
	setjoindm_already_disable:
		"A mensagem de boas-vindas no DM já está desativada!",
	setjoindm_not_setup_ls: "Não há configuração de DM de boas-vindas aqui!",
	setjoindm_command_work_ls:
		"A mensagem de boas-vindas no DM é: \n```${already_off}```",
	setjoindm_help_embed_title: "Ajuda de Mensagem de Boas-Vindas no DM!",
	setjoindm_help_embed_desc:
		"{memberUsername} => Nome de usuário do membro\n{memberMention} => Mencionar o membro\n{memberCount} => Número de membros na guilda\n{guildName} => Nome da guilda\n{createdAt} => Data de criação da conta em dd/mm/aaaa\n{accountCreationTimestamp} => Timestamp da data de criação da conta",
	setjoindm_buttom_set_name: "Definir Mensagem",
	setjoindm_buttom_delete_name: "Excluir Mensagem de DM",
	setjoindm_awaiting_response:
		"Escreva a nova mensagem de boas-vindas no DM no canal.",

	// /setjoinmessage
	setjoinmessage_not_admin:
		":x: | Você deve ser um administrador deste servidor para solicitar este comando!",
	setjoinmessage_help_embed_title: "Ajuda de mensagem de boas-vindas!",
	setjoinmessage_help_embed_description:
		"/setjoinmessage <Ligar / Desligar / Mostrar mensagem definida> <mensagem de boas-vindas>",
	setjoinmessage_help_embed_fields_name: "como usar?",
	setjoinmessage_help_embed_fields_value:
		"Use ```/setjoinmessage <Ligar / Desligar / Mostrar mensagem definida> <mensagem>```\n{user} = Nome de usuário do Membro\n{membercount} = contagem de membros da guilda\n{createdat} = data de criação da conta do membro\n{guild} = Nome da Guilda\n{inviter} = Nome de usuário e discriminador do convidante\n{invites} = Contagem de convites do usuário",
	setjoinmessage_logs_embed_title_on_enable:
		"Logs de Mensagem de Boas-Vindas",
	setjoinmessage_logs_embed_description_on_enable:
		"<@${authorId}> definiu a mensagem de boas-vindas!",
	setjoinmessage_command_work_on_enable:
		"${emoji_GreenTick}  | Mensagem de boas-vindas personalizada definida com sucesso.",
	setjoinmessage_logs_embed_title_on_disable:
		"Logs de Mensagem de Boas-Vindas",
	setjoinmessage_logs_embed_description_on_disable:
		"<@${authorId}> excluiu a mensagem de boas-vindas!",
	setjoinmessage_command_work_on_disable:
		"${emoji_Yes} | Mensagem de boas-vindas personalizada excluída com sucesso.",
	setjoinmessage_command_work_ls: "A mensagem de boas-vindas é:",
	setjoinmessage_help_embed_fields_custom_name: "Mensagem Personalizada",
	setjoinmessage_help_embed_fields_custom_name_empy: "Não Definido!",
	setjoinmessage_help_embed_fields_default_name_empy: "Mensagem Padrão",
	setjoinmessage_help_embed_desc:
		"{memberUsername} => Nome de usuário do membro\n{memberMention} => Mencionar o membro\n{inviterUsername} => Nome de usuário do convidador\n{inviterMention} => Mencionar o convidador\n{memberCount} => Número de membros na guilda\n{invitesCount} => Número de convites do convidador\n{guildName} => Nome da guilda\n{createdAt} => Data de criação da conta em dd/mm/aaaa\n{accountCreationTimestamp} => Timestamp da data de criação da conta",
	setjoinmessage_button_set_name: "Definir mensagem",
	setjoinmessage_buttom_del_name: "Mensagem Padrão",
	setjoinmessage_awaiting_response: "Escreva a nova mensagem de boas-vindas.",
	setjoinmessage_image_default_text:
		"Bem-vindo {memberUsername} ao {guildName}<br>Agora somos {memberCount} na guilda",
	setjoinmessage_change_image_button_title: "Mudar Imagem",
	setjoinmessage_default_image_button_title: "Imagem Padrão",
	setjoinmessage_var_enable_image: "Ativar Imagem",
	setjoinmessage_var_disable_image: "Excluir Imagem",
	setjoinmessage_var_image_card: "Cartão de Mensagem de Boas-Vindas",
	setjoinmessage_change_image_propreties_background: "Mudar Fundo",
	setjoinmessage_change_image_propreties_frame_color:
		"Mudar Cor do Quadro Redondo",
	setjoinmessage_change_image_propreties_text_colour: "Mudar Cor do Texto",
	setjoinmessage_change_image_propreties_text_message:
		"Mudar Mensagem de Texto",
	setjoinmessage_change_image_propreties_text_size: "Mudar Tamanho do Texto",
	setjoinmessage_change_image_propreties_avatar_size:
		"Mudar Tamanho do Avatar",
	setjoinmessage_modal_fields_background_url: "URL da imagem de fundo",
	setjoinmessage_change_image_menu_frame_color_profil:
		"Baseado na cor do perfil do usuário",
	setjoinmessage_change_image_menu_frame_status_profil:
		"Baseado no status do usuário",
	setjoinmessage_modal_fields_hex_color: "cor www.color-hex.com",
	setjoinmessage_modal_fields_message: "mensagem que você deseja",
	setjoinmessage_var_text_size: "Tamanho do Texto: ",
	setjoinmessage_var_avatar_size: "Tamanho do Avatar: ",
	setjoinmessage_change_image_invalid_url:
		"URL da imagem inválido. Tente com outro provedor de imagens.",

	// /setjoinroles
	setjoinroles_var_none: "Nenhum",
	setjoinroles_var_perm_admin: "Administrador",
	setjoinroles_var_perm_manage_guild: "Gerenciar Servidor",
	setjoinroles_var_perm_manage_role: "Gerenciar Cargos",
	setjoinroles_var_perm_use_mention:
		"Usar @everyone @here e mencionar cargos",
	setjoinroles_var_perm_ban_members: "Banir Membros",
	setjoinroles_var_perm_kick_members: "Expulsar Membros",
	setjoinroles_var_perm_manage_webhooks: "Gerenciar Webhooks",
	setjoinroles_var_perm_manage_channels: "Gerenciar Canais",
	setjoinroles_var_perm_manage_expression:
		"Gerenciar Emojis, Figurinhas e Soundboard",
	setjoinroles_var_perm_view_monetization_analytics:
		"Ver monetização e análises do criador",
	setjoinroles_var_perm_issue: "Não tenho permissão para gerenciar cargos.",
	setjoinroles_var_timesup: "Tempo esgotado para seleção de cargo.",
	setjoinroles_warn_dangerous_perm:
		"Os seguintes cargos têm permissões perigosas. Você realmente quer atribuí-los?",
	setjoinroles_warn_title: "Aviso!",
	setjoinroles_timesup_button: "Tempo esgotado!",
	setjoinroles_action_canceled: "Ação cancelada",
	setjoinroles_too_highter_roles:
		"Os seguintes cargos têm uma posição superior à minha.",
	setjoinroles_not_admin:
		":x: | Você deve ser um administrador deste servidor para solicitar estes comandos!",
	setjoinroles_help_embed_title: "Módulo JoinRoles",
	setjoinroles_help_embed_description:
		"Aqui estão todos os cargos que eu atribuo ao novo membro",
	setjoinroles_help_embed_fields_1_name: "Todos os cargos registrados",
	setjoinroles_logs_embed_title_on_enable: "Logs de SetJoinRoles",
	setjoinroles_logs_embed_description_on_enable:
		"<@${authorId}> configurou os cargos de entrada!",
	setjoinroles_already_on_enable:
		"Os cargos de entrada já estão configurados com este cargo!",

	// /welcomer
	welcomer_panel_title: "Boas-vindas",
	welcomer_section_placeholder: "Escolhe o que configurar",
	welcomer_section_channels: "Canais",
	welcomer_embed_label: "Embed personalizado",
	welcomer_text_label: "Texto",
	welcomer_embed_set_button: "Definir embed",
	welcomer_embed_remove_button: "Remover embed",
	welcomer_embed_modal_title: "Definir um embed personalizado",
	welcomer_embed_modal_label: "ID do embed (do criador de embeds)",
	welcomer_embed_not_found:
		"Nenhum embed guardado encontrado com o ID `${embed_id}`. Cria um primeiro com o criador de embeds.",
	welcomer_embed_set_ok:
		"O embed personalizado `${embed_id}` será agora enviado para este evento. Variáveis como {memberMention} são substituídas automaticamente.",
	welcomer_embed_removed_ok:
		"Embed personalizado removido. Voltar ao cartão predefinido.",
	welcomer_text_enable_button: "Ativar texto",
	welcomer_text_disable_button: "Desativar texto",
	welcomer_components_enable_button: "Ativar Components",
	welcomer_components_disable_button: "Desativar Components",
	welcomer_render_mode_label: "Modo de apresentação",
	welcomer_render_mode_components: "Components (cartão)",
	welcomer_render_mode_simple: "Mensagem simples",

	// /setleavemessage
	setleavemessage_not_admin:
		":x: | Você deve ser um administrador deste servidor para solicitar estes comandos!",
	setleavemessage_help_embed_title: "Ajuda do /setleavemessage!",
	setleavemessage_help_embed_description:
		"/setleavemessage <Ligar / Desligar / Mostrar mensagem definida> <mensagem de saída>",
	setleavemessage_help_embed_fields_name: "como usar?",
	setleavemessage_help_embed_fields_value:
		"Use ```/setleavemessage <Ligar / Desligar / Mostrar mensagem definida> <mensagem>```\n{user} = Nome de usuário do Membro\n{membercount} = contagem de membros da guilda\n{guild} = Nome da Guilda",
	setleavemessage_logs_embed_title_on_enable: "Logs de SetLeaveMessage",
	setleavemessage_logs_embed_description_on_enable:
		"<@${authorId}> definiu a mensagem de saída!",
	setleavemessage_command_work_on_enable:
		"${emoji_Yes} | Mensagem de saída personalizada definida com sucesso.",
	setleavemessage_logs_embed_title_on_disable: "Logs de SetLeaveMessage",
	setleavemessage_logs_embed_description_on_disable:
		"<@${authorId}> excluiu a mensagem de saída!",
	setleavemessage_command_work_on_disable:
		"${emoji_Yes} | Mensagem de saída personalizada excluída com sucesso.",
	setleavemessage_command_work_ls: "A mensagem de saída é:",
	setleavemessage_awaiting_response:
		"Escreva a nova mensagem de saída personalizada.",

	// /setup
	setup_not_admin: ":x: | Você deve ser um administrador deste servidor!",
	setup_command_work: "${emoji_Yes} | Configuração de Canal",
	setup_command_error:
		"O bot já configurou os canais de logs! Ou o bot não tem permissão...",

	// /setlogschannel
	setlogschannel_not_admin:
		":x: | Você deve ser um administrador deste servidor para solicitar estes comandos!",
	setlogschannel_not_specified_args:
		"Você deve especificar um canal válido para o seu módulo.",
	setlogschannel_confirmation_message:
		"${emoji_Yes} | Agora aqui é para os `${typeOfLogs}`, configurado por <@${authorId}>!",
	setlogschannel_already_this_channel:
		"Este servidor já tem este canal para logs!",
	setlogschannel_already_deleted: "Este servidor já não tem `SERVER_LOGS`!",
	setlogschannel_command_error: "erro?",
	setlogschannel_command_work:
		"Você configurou com sucesso os `${typeOfLogs}` em <#${argsidId}>!",
	setlogschannel_utils_command_work:
		"Você configurou com sucesso os `${typeOfLogs}` em ${argsidId}!",
	setlogschannel_command_work_on_delete:
		"Você deletou com sucesso todos os `SERVER_LOGS` em **${guildName}**",
	setlogschannel_logs_embed_title: "Configurar ServerLogs",
	setlogschannel_logs_embed_description_on_enable:
		"<@${authorId}> configurou `${typeOfLogs}` para <#${argsidId}>",
	setlogschannel_logs_embed_title_on_off: "Configurar ServerLogs",
	setlogschannel_logs_embed_description_on_off:
		"<@${authorId}> deletou todos os `SERVER_LOGS` na guilda!",
	setlogschannel_var_roles: "Registos de Cargos",
	setlogschannel_var_mods: "Registos de Moderação",
	setlogschannel_var_voice: "Registos de Voz",
	setlogschannel_var_msg: "Registos de Mensagens",
	setlogschannel_var_boost: "Registos de Boost",
	setlogschannel_var_tickets: "Registos de Tickets",
	setlogschannel_var_antispam: "Registos de AntiSpam",
	setlogschannel_var_channel: "Registos do canal",
	setlogschannel_var_confession: "Registos de confissões",
	setlogschannel_all_already_exist:
		"Todos os canais de logs já estão configurados!",
	setlogschannel_bot_missing_channel_permissions:
		"${emoji_No} | Não consigo enviar logs em ${channel}, faltam-me estas permissões nesse canal: ${permissions}.",
	setlogschannel_bot_missing_permissions:
		"${emoji_No} | Não consigo criar os canais de logs, faltam-me estas permissões: ${permissions}.",
	setlogschannel_var_economy: "Registos de economia",
	logs_forum_post_intro:
		"Esta publicação recebe os **${logType}** do servidor. O iHorizon escreve aqui cada novo log.",

	// /join-ghostping add
	joinghostping_add_already_set: "O canal ${channel} já está configurado!",
	joinghostping_add_sent_to_channel:
		"A partir de agora, quando um membro entrar na guilda, enviarei uma mensagem fantasma **aqui**.",
	joinghostping_add_ok_embed_title: "Módulo Join GhostPing",
	joinghostping_add_ok_embed_desc:
		"Agora enviarei uma mensagem fantasma neste canal sempre que um membro entrar na guilda!",
	joinghostping_add_ok_embed_fields_name: "Todos os canais registrados",
	joinghostping_add_logs_embed_title: "Logs de Join GhostPing",
	joinghostping_add_logs_embed_desc:
		"${author} adicionou ${channel} ao Módulo Join GhostPing!",

	// /join-ghostping remove
	joinghostping_remove_isnt_set: "O canal ${channel} não está configurado!",
	joinghostping_remove_ok_embed_desc:
		"Os canais foram removidos do Módulo Join GhostPing!",
	joinghostping_remove_logs_embed_desc:
		"${author} removeu ${channel} do Módulo Join GhostPing!",

	// /automod
	automod_panel_title: "Painel de controlo do AutoMod",
	automod_panel_desc:
		"Configura cada regra do AutoMod da iHorizon: ativa ou desativa-as, define o seu canal de registos e escolhe os papéis que podem contorná-las.",
	automod_panel_overview_title: "Regras protegidas",
	automod_panel_select_placeholder: "Seleciona uma regra para configurar",
	automod_panel_label_logs: "Canal de registos",
	automod_panel_label_bypass: "Papéis de contorno",
	automod_panel_label_mention_limit: "Limite de menções",
	automod_panel_rule_spam_name: "Spam de mensagens",
	automod_panel_rule_spam_desc:
		"Bloqueia flood e mensagens repetidas no servidor.",
	automod_panel_rule_mass_mention_name: "Menções em massa",
	automod_panel_rule_mass_mention_desc:
		"Bloqueia mensagens com um número abusivo de menções.",
	automod_panel_rule_antipub_name: "Ligações e publicidade",
	automod_panel_rule_antipub_desc:
		"Bloqueia ligações publicitárias, com uma lista segura (GitHub, Tenor, YouTube, ...).",
	automod_panel_rule_media_name: "Convites de Discord",
	automod_panel_rule_media_desc:
		"Bloqueia ligações de convite de servidores de Discord enviadas nas mensagens.",
	automod_panel_rule_telegram_name: "Ligações de Telegram",
	automod_panel_rule_telegram_desc:
		"Bloqueia ligações de Telegram (t.me, telegram.me, tg://...).",
	automod_panel_logs_placeholder:
		"Seleciona o canal que recebe os registos desta regra",
	automod_panel_bypass_placeholder:
		"Seleciona os papéis que contornam esta regra",
	automod_panel_enable_button: "Ativar",
	automod_panel_disable_button: "Desativar",
	automod_panel_back_button: "Voltar",
	automod_panel_refresh_button: "Atualizar",
	automod_panel_close_button: "Fechar painel",
	automod_panel_rule_enabled: "A regra **${rule}** está agora ativada!",
	automod_panel_rule_disabled: "A regra **${rule}** está agora desativada!",
	automod_panel_bypass_saved:
		"Os papéis de contorno de **${rule}** foram atualizados!",
	automod_panel_logs_saved:
		"Os registos de **${rule}** passaram a ser enviados em ${channel}.",
	automod_panel_logs_reset:
		"O canal de registos de **${rule}** foi removido!",
	automod_panel_api_error:
		"Não consegui aplicar esta alteração. Certifica-te de que tenho a permissão `Gerir servidor` e de que as regras predefinidas do AutoMod do Discord estão desativadas, e tenta novamente.",

	// /guildconfig block too-new-account
	too_new_account_dont_specified_time_on_enable:
		"Você não especificou um tempo. Para ativar este módulo, é necessário uma idade mínima da conta!",
	too_new_account_invalid_time_on_enable:
		"O tempo que você inseriu não é válido! **Exemplo de tempo válido**: `3h; 30m; 4w; 4y` -> 3 horas; 30 minutos; 4 semanas; 4 anos",
	too_new_account_logEmbed_title: "Módulo TooNewAccount",
	too_new_account_logEmbed_desc_on_enable:
		"${author} ativou o módulo TooNewAccount. As contas agora devem ter pelo menos ${beautifulTime} de idade, e um utilizador será banido quando entrar pela `${maxJoin}`.ª vez.",
	too_new_account_command_work_on_enable:
		"${author}, novos membros que entrarem em **${guildName}** com contas criadas há menos de `${beautifulTime}` serão expulsos.",
	too_new_account_command_work_on_enable2:
		"\n-#  ${emoji_Sparkles} Após a conta entrar no servidor **`${maxJoin}`** vezes, será banida.",
	too_new_account_logEmbed_desc_on_disable: "${author} desativou o módulo!",
	too_new_account_command_work_on_disable:
		"${author}, o módulo foi desativado com sucesso. As datas de criação das contas dos novos membros não serão mais verificadas.",

	// /guildconfig set-bot footer-name
	guildconfig_setbot_footername_footer_too_long_msg:
		"O rodapé do bot é muito longo, será muito feio para exibir.",
	guildconfig_setbot_footername_is_good:
		"Alterado com sucesso, todos os embeds do iHorizon usarão `${footerName}` como rodapé!",
	guildconfig_setbot_footername_is_reset:
		"O nome do rodapé foi excluído. Agora todas as incorporações do iHorizon usarão o `nome do bot`.",
	guildconfig_setbot_footername_not_found:
		"O nome do rodapé não foi encontrado. Por favor, tente novamente!",

	// /guildconfig set-bot footer-pfp
	guildconfig_setbot_footeravatar_is_good:
		"Alterado com sucesso, todos os embeds do iHorizon usarão `image` como rodapé!",
	guildconfig_setbot_footeravatar_incorect:
		"O arquivo não corresponde a uma imagem. Por favor, tente novamente com uma imagem.",
	guildconfig_setbot_footeravatar_is_reset:
		"O avatar do rodapé foi excluído. Agora todas as incorporações do iHorizon usarão o `avatar do bot`.",

	// /guildconfig set-bot prefix
	guildconfig_setbot_prefix_prefix_now_mention:
		"O prefixo do bot para comandos agora é menção! `@Ping-Me`",
	guildconfig_setbot_prefix_prefix_specify_prefix:
		"Você precisa especificar o prefixo do bot.",
	guildconfig_setbot_prefix_prefix_too_long:
		"O prefixo do bot é muito longo, será muito difícil de usar.",
	guildconfig_setbot_prefix_prefix_is_good:
		"O prefixo do bot foi alterado com sucesso, agora os comandos são utilizáveis com: `${formatedPrefix}`.",

	// /guildconfig config save
	guildconfig_config_save_check_dm:
		"Por favor, verifique suas mensagens diretas. Se você não recebeu a mensagem, verifique se você aceita DMs.",
	guildconfig_config_save_user_msg:
		"Este é o backup das configurações de `${guildName}`!",
	guildconfig_config_save_user_msg_2:
		"Aqui está o link para baixar o backup do servidor!\n",

	// /guildconfig config restore
	guildconfig_config_restore_err_msg: "Ocorreu um erro ao baixar o arquivo.",
	guildconfig_config_restore_msg:
		"Os dados foram salvos no meu banco de dados.",
	guildconfig_config_restore_wrong_guild:
		"Esta cópia de segurança não pertence a este servidor ou não é válida, por isso não foi restaurada.",

	// /perm add
	perm_add_args_error:
		"Você não especificou os comandos a serem alterados ou a permissão a ser definida.",

	// /perm list
	perm_list_embed_title: "Permissões de todos os usuários:",
	perm_list_unknown_user: "Usuário desconhecido (ID: ${userId})",
	perm_list_no_user: "Usuário não encontrado",
	var_command: "Comando",
	var_subcommand: "Subcomando",
	var_subcommand_group: "Grupo de subcomandos",
	var_unreachable_command: "Comando não encontrado",
	perm_list_no_command_set:
		"Não há comandos com permissões específicas definidas neste servidor!",

	// /perm set
	perm_set_deleted: "${user} teve sua permissão **excluída**!",
	perm_set_ok: "${user} teve sua permissão alterada para **`${perm}`**",
	perm_set_warn_message:
		"${author}, você não pode conceder permissões iguais ou superiores às suas!",
	perm_set_chng_perm_lvl: "Nível de permissão alterado",
	perm_set_add_role: "Papel adicionado",
	perm_set_add_usr: "Usuário adicionado",
	perm_rmv_role: "Papel removido",
	perm_rmv_usr: "Usuário removido",
	perm_set_command_reset: "Este comando foi redefinido",
	perm_set_no_modified: "Nenhuma permissão modificada",
	perm_command_delete_dont_exist:
		"O comando especificado não tem nenhuma permissão definida.",
	perm_command_delete_command_deleted:
		"Permissões eliminadas para o comando: `${commands}`",
	perm_command_delete_specify_command:
		"Precisa de especificar um comando para eliminar as suas permissões.",
	perm_command_delete_all_one:
		"Precisa de especificar uma opção para eliminar uma permissão.",
	perm_command_delete_all_one_option:
		"Só pode especificar uma opção para eliminar uma permissão.",
	perm_command_delete_all_zero_change:
		"O tipo de permissão que especificou não foi utilizado em nenhum comando.",
	perm_command_delete_all_command_ok:
		"\nForam eliminadas com sucesso **${changeCount}** permissões aninhadas do tipo `${type}` (${value}) da base de dados.",
	commandlimit_current_value: "${count} use(s) per ${time}",
	commandlimit_invalid_value:
		"Os valores fornecidos para o limite do comando são inválidos.",
	commandlimit_missing_command: "Você precisa especificar um comando.",
	commandlimit_set_success:
		"O limite de `${command}` foi definido para `${limit}`.",
	commandlimit_reset_success: "O limite de `${command}` foi redefinido.",
	commandlimit_reset_missing:
		"Nenhum limite está configurado para `${command}`.",
	commandlimit_list_title: "Limites de comandos configurados",
	commandlimit_list_item: "- `${command}`: ${limit}",
	commandlimit_list_empty:
		"Nenhum limite de comando está configurado neste servidor.",
	commandlimit_rate_limited:
		"Você atingiu o limite deste comando. Tente novamente em ${time}.",

	// /perm roles
	perm_roles_created_role: "Созданы следующие роли: ${roles}",
	perm_roles_already_upate: "Все роли уже существуют и актуальны.",
	perm_roles_error: "Произошла ошибка при создании или обновлении ролей.",
	perm_roles_not_owner:
		"Apenas o proprietário do servidor pode adicionar funções de nível de permissão.",

	// /perm edit-roles
	perm_edit_roles_command_ok:
		"A permissão ${permName} teve o seu papel alterado para ${strRole}",

	// /toggle-react
	toggle_react_command_work:
		"<@${authorId}>, agora quando um membro enviar uma mensagem de boas-vindas, o bot **{activeMsg}**",
	toggle_react_doesnt_react: "não reagirá mais",
	toggle_react_react: "reagirá",

	// /remove-react
	remove_react_command_work:
		"<@${authorId}>, agora quando um membro enviar `${message}`, o bot **não reagirá mais**.",

	// /add-react
	add_react_command_err_emojis: "O emoji `{emoji}` da reação não é válido!",
	add_react_command_err_message:
		"Tens de especificar a mensagem que vai ativar a reação!",
	add_react_command_bad_word:
		"Esta palavra não pode ser usada numa reação automática: não deve conter um ponto.",
	add_react_command_work:
		"<@${authorId}>, agora quando um membro enviar `${message}`, o bot **reagirá** com {emoji}",

	// /list-react
	list_react_nothing_found:
		"Nenhum dado encontrado, por favor adicione alguns primeiro.",
	list_react_embed_msg:
		"Quando alguém envia **`${key}`**, eu **reagirei** com ${value}\n",

	// /autoreact
	autoreact_embed_title: "Configuração de Reação Automática",
	autoreact_embed_desc:
		"Quando uma nova mensagem é enviada no canal especificado, o bot reagirá com os emojis especificados.",
	autoreact_embed_autofields_value: "Reação: ${reaction}",
	autoreact_embed_autofields_none_value:
		"Nenhuma configuração de reação automática definida.",
	autoreact_embed_footer:
		"Página ${currentPage} de ${totalPage} • Total de Reações: ${totalReact}",
	autoreact_btn_add_name: "Adicionar canal",
	autoreact_btn_remove_name: "Remover canal",
	autoreact_max_25:
		"É possível configurar um máximo de 25 reações automáticas.",
	autoreact_menu_add_place: "Selecione um canal para adicionar",
	autoreact_awaiting1_msg:
		"Selecione um canal para adicionar ao módulo de reação automática.",
	autoreact_modal_title: "Configuração de Reação Automática",
	autoreact_modal_fields1_label: "A reação (emoji)",
	autoreact_invalid_emoji:
		"Emoji inválido. Por favor, insira um emoji válido.",
	autoreact_add_command_ok:
		"A configuração de reação automática foi definida.",
	autoreact_remove_not_found:
		"Nenhuma configuração de reação automática definida.",
	autoreact_menu_remove_place: "Selecione um canal para remover",
	autoreact_awaiting_remove_msg:
		"Selecione um canal para remover do módulo de reação automática.",
	autoreact_remove_command_ok:
		"A configuração de reação automática para este canal foi removida.",

	// Member Count commands
	// /membercount

	// /membercount
	membercount_title: "Contadores de membros",
	membercount_state_on:
		"${emoji_Yes} Contadores ativos: ${counterCount}. O iHorizon atualiza-os a cada 5 minutos.",
	membercount_state_off:
		"${emoji_No} Ainda não há contadores: escolhe um abaixo e depois o canal de voz, ou deixa o iHorizon criá-lo.",
	membercount_counter_member: "Membros",
	membercount_counter_online: "Membros online",
	membercount_counter_bot: "Bots",
	membercount_counter_voice: "Membros em voz",
	membercount_counter_boost: "Boosts",
	membercount_counter_roles: "Cargos",
	membercount_counter_channel: "Canais",
	membercount_help_member: "Todos os membros do servidor, bots incluídos.",
	membercount_help_online: "Membros online, ausentes ou ocupados.",
	membercount_help_bot: "Bots do servidor.",
	membercount_help_voice: "Membros num canal de voz neste momento.",
	membercount_help_boost: "Boosts do servidor.",
	membercount_help_roles: "Cargos do servidor, @everyone incluído.",
	membercount_help_channel: "Canais do servidor, categorias incluídas.",
	membercount_default_member: "Membros: {MemberCount}",
	membercount_default_online: "Online: {OnlineCount}",
	membercount_default_bot: "Bots: {BotCount}",
	membercount_default_voice: "Em voz: {VoiceCount}",
	membercount_default_boost: "Boosts: {BoostCount}",
	membercount_default_roles: "Cargos: {RolesCount}",
	membercount_default_channel: "Canais: {ChannelCount}",
	membercount_name_hint:
		"No nome do canal, ${placeholder} passa a ser o número.",
	membercount_value_off: "Desativado",
	membercount_value_gone: "canal eliminado",
	membercount_value_paused: "em pausa",
	membercount_pick_channel: "Canal de voz que mostra este contador",
	membercount_create: "Criar o canal",
	membercount_rename: "Mudar o nome",
	membercount_turn_off: "Desativar",
	membercount_turn_on: "Ativar",
	membercount_remove: "Remover",
	membercount_modal_title: "Nome do canal do contador",
	membercount_name_missing:
		"${emoji_No} O nome precisa de ${placeholder}: passa a ser o número.",
	membercount_channel_used:
		"${emoji_No} ${channel} já mostra o contador **${counter}**.",
	membercount_channel_cant:
		"${emoji_No} O iHorizon não consegue mudar o nome de ${channel}: dá-lhe ${permissions} nesse canal.",
	membercount_created:
		"${emoji_Yes} ${channel} criado no topo do servidor. Ninguém pode entrar: só mostra o número.",
	membercount_create_failed:
		"${emoji_No} O iHorizon não conseguiu criar o canal: precisa da permissão Gerir canais.",
	membercount_saved: "Guardado.",
	membercount_removed:
		"Contador removido. O canal fica: elimina-o no Discord se já não precisares dele.",
	membercount_rename_limit:
		"O Discord só deixa mudar o nome de um canal duas vezes a cada 10 minutos: uma alteração pode demorar alguns minutos.",
	membercount_expired: "Painel fechado: usa `/membercount` de novo",
	membercount_log_title: "Contadores de membros",
	membercount_log_desc:
		"<@${authorId}> alterou o contador **${counter}** com `/membercount`.",

	// Music commands
	// /p, /loop, /nowplaying, /pause, /resume, /skip, /stop, /queue, /shuffle

	music_library_liked_name: "Músicas favoritas",
	music_audio_unavailable:
		"🔄 O servidor de música está a reiniciar. A tua música continua sozinha onde estava daqui a uns segundos, tenta de novo daqui a pouco.",
	music_requester_only:
		"${emoji_No} Só quem pediu esta música, ou um gestor do servidor, pode fazer isso.",
	music_manager_only: "${emoji_No} Só um gestor do servidor pode fazer isso.",
	clear_queue_command_own:
		"${emoji_Security} As tuas músicas saíram da fila (${removed}). As dos outros ouvintes ficam.",
	music_cannot:
		"${emoji_No} Você precisa estar no mesmo canal de voz que eu para usar este comando!",

	// /p
	p_not_in_voice_channel:
		"Você precisa estar conectado a um canal de voz para usar este comando!",
	p_embed_title: "Nenhum resultado",
	p_not_allowed:
		"O link que você enviou não é suportado por este bot. Use serviços de streaming de música autorizados, como Deezer, Spotify, Soundcloud, etc.",
	p_attachment_too_large:
		"${emoji_No} O ficheiro anexado excede o limite de 10MB e não pode ser lido.",

	// /loop
	loop_no_queue: "Não há fila!",
	loop_command_work: "{mode} | Updated loop mode",

	// /nowplaying
	nowplaying_no_queue: "Nada está sendo reproduzido no momento",
	nowplaying_message_embed_title: "Now playing",
	nowplaying_resume_button: "${author} **resume** the music!",
	nowplaying_pause_button: "${author} **pause** the music!",
	nowplaying_lyrics_button: "A letra desta música não foi encontrada",
	nowplaying_stop_buttom: "${author} **stop** the music!",
	nowplaying_header: "A tocar em ${channel}",
	nowplaying_requested_by: "Pedido por ${user}",
	nowplaying_paused: "Em pausa",
	nowplaying_live: "Transmissão em direto",
	nowplaying_volume: "Volume ${volume}%",
	nowplaying_loop_off: "Repetição desligada",
	nowplaying_loop_track: "Repetir a faixa",
	nowplaying_loop_queue: "Repetir a fila",
	nowplaying_queue_count: "${count} na fila",
	nowplaying_up_next: "A seguir: ${track}",
	nowplaying_queue_end: "Última faixa da fila",
	nowplaying_ended: "Esta faixa já não está a tocar.",
	nowplaying_button_pause: "Pausa",
	nowplaying_button_resume: "Retomar",
	nowplaying_button_skip: "Saltar",
	nowplaying_button_stop: "Parar",
	nowplaying_button_lyrics: "Letra",
	nowplaying_button_open: "Abrir",
	nowplaying_skip_button: "${author} **saltou** a faixa!",
	nowplaying_loop_button:
		"${author} alterou o modo de repetição: **${mode}**",

	// /pause
	pause_no_queue: "${emoji_Warning_Icon} - You're not in a voice channel !",
	pause_nothing_playing: "There is nothing playing",
	pause_var_paused: "paused",
	pause_var_err: "something went wrong",

	// /resume
	resume_nothing_playing: "There is nothing playing",
	resume_command_work: "resumed successfully",

	// /skip
	skip_not_in_voice_channel:
		"${emoji_Warning_Icon} - You're not in a voice channel !",
	skip_nothing_playing: "There is nothing playing",
	skip_command_work: "Skipped {queue}",

	// /stop
	stop_nothing_playing: "nothing playing",
	stop_command_work: "Queue stopped",

	// /queue
	queue_iam_not_voicec: "I am not in a voice channel",
	queue_no_queue: "Não há fila",
	queue_title: "Fila",
	queue_time_left: "faltam ${duration}",
	queue_now_playing: "A tocar",
	queue_up_next: "A seguir",
	queue_page: "Página ${page}/${pages}",
	queue_button_shuffle: "Baralhar",
	queue_button_refresh: "Atualizar",
	queue_jump_placeholder: "Saltar para uma faixa…",
	queue_shuffled: "${author} **baralhou** a fila!",
	queue_jumped: "${author} saltou para ${track}!",

	// /shuffle
	shuffle_no_queue: "Não estou em um canal de voz",
	shuffle_no_enought:
		"Não há **faixas suficientes** na fila para **embaralhar**",
	shuffle_command_work: "Eu **embaralhei** a fila",

	// /music history
	history_no_entries: "Não há nenhuma entrada no histórico de músicas.",
	history_title: "Ouvido recentemente em ${guild}",
	history_summary:
		"${count} faixas, ${duration} de música nos últimos 30 dias",
	history_top_artist:
		"Artista mais ouvido: **${artist}** (${count} reproduções)",
	history_top_listener: "Mais pedidos: ${user} (${count})",
	history_legacy_note:
		"Registado antes de os detalhes das faixas serem guardados:",
	history_page: "Página ${page} de ${pages}",
	history_kept: "Guardado durante 30 dias",
	history_button_previous: "Anterior",
	history_button_next: "Seguinte",
	history_button_export: "Exportar",
	history_button_clear: "Limpar",
	history_clear_confirm:
		"${emoji} Limpar todo o histórico musical deste servidor? Não pode ser desfeito.",
	history_button_confirm_clear: "Limpar histórico",
	history_button_cancel: "Cancelar",
	history_cleared: "${emoji} O histórico musical deste servidor foi limpo.",
	history_clear_forbidden:
		"${emoji} Precisas da permissão Gerir servidor para limpar o histórico.",
	history_not_yours:
		"${emoji} Estes botões pertencem a quem abriu este histórico. Usa /music history para teres o teu.",
	history_export_ready:
		"${emoji} O histórico completo, do mais recente ao mais antigo:",

	// /music lyrics
	lyrics_embed_title_unknown: "Unknown title",
	lyrics_embed_author_name_unknown: "Unknown author",
	lyrics_not_found: "No lyrics found",

	// /music clear-queue
	clear_queue_command_ok:
		"${emoji_Security} | A fila de música deste servidor do Discord foi limpa.",

	// /music trackinfo
	music_lyrics: "Letras",

	music_volume_command_ok:
		"${emoji_Yes} **volume definido para** `${query}`%",
	music_volume_default_saved:
		"${emoji_Yes} **Volume predefinido definido para** `${query}`% — aplica-se às próximas faixas.",

	// /music dj
	music_dj_panel_title: "Cargo DJ",
	music_dj_panel_desc:
		"Escolhe um cargo DJ e depois seleciona que ações de música os seus membros podem controlar — mesmo quando não foram eles a adicionar a faixa à fila. Os gestores do servidor mantêm sempre o controlo total.",
	music_dj_select_role: "Escolher o cargo DJ",
	music_dj_field_role: "Cargo DJ",
	music_dj_no_role: "nenhum — escolhe um abaixo",
	music_dj_field_allowed: "Ações permitidas",
	music_dj_none: "nenhuma ainda",
	music_dj_action_skip: "Saltar",
	music_dj_action_previous: "Anterior",
	music_dj_action_pause: "Pausar / retomar",
	music_dj_action_stop: "Parar",
	music_dj_action_shuffle: "Baralhar",
	music_dj_action_loop: "Repetir",
	music_dj_action_volume: "Volume",
	music_dj_action_skipTo: "Ir para uma faixa",
	music_dj_action_clear: "Esvaziar a fila",
	music_dj_action_removeOthers: "Remover faixas de outros",

	// /music apo
	music_apo_download_failed:
		"${emoji_No} | Não foi possível transferir o ficheiro, tenta de novo.",
	music_apo_no_node:
		"${emoji_No} | Nenhum nó de áudio está ligado neste momento.",
	music_apo_unsupported:
		"${emoji_No} | Este nó de áudio não suporta filtros APO (precisa do Wavyzon com o plugin `apo`).",
	music_apo_invalid:
		"${emoji_No} | O nó de áudio recusou esta configuração: `${error}`",
	music_apo_warnings: "Linhas ignoradas (${count}):",

	// Giveaway commands
	// /end, /start, /reroll

	// /end
	end_not_admin:
		"Você precisa da permissão de gerir mensagens para encerrar este giveaway.",
	end_not_find_giveaway:
		"Não foi possível encontrar um giveaway para `${gw}`.",
	end_confirmation_message:
		"O giveaway será encerrado em menos de (${timeEstimate}) segundos...",
	end_logs_embed_title: "Giveaway Logs",
	end_logs_embed_description:
		"<@${authorId}> ended giveaways with this id: ${messageId}",
	end_command_error: "Este giveaway já foi encerrado!",

	// /start
	start_not_perm:
		"Você precisa da permissão de gerir mensagens para iniciar um giveaway.",
	start_is_not_valid:
		"Você precisa especificar um número válido de vencedores!",
	start_confirmation_command: "Giveaway iniciado em ${giveawayChannel}!",
	start_logs_embed_title: "Giveaway Logs",
	start_logs_embed_description:
		"<@${authorId}> started a giveways in: ${giveawayChannel}",
	start_time_not_valid:
		"${author}, a duração do giveaway que você especificou é inválida, tente novamente!",
	start_invalid_invites_req_value:
		"${emoji_No} | O valor para 'convites' é inválido! É necessário especificar um número de convites para entrar no sorteio!",
	start_invalid_messages_req_value:
		"${emoji_No} | O valor para 'mensagens' é inválido! É necessário especificar um número de mensagens para entrar no sorteio!",
	start_invalid_roles_req_value:
		"${emoji_No} | A função para o valor 'roles' não foi encontrada! É necessário fornecer um ID de função para entrar no sorteio!",

	// /reroll
	reroll_not_perm:
		"Você precisa da permissão de gerir mensagens para relançar este giveaway.",
	reroll_dont_find_giveaway: "Could not find a giveaway for `{args}` .",
	reroll_command_work: "Giveaway relançado!",
	reroll_logs_embed_title: "Giveaways Logs",
	reroll_logs_embed_description:
		"<@${authorId}> reroll giveaways with this id: ${messageId}",
	reroll_command_error: "Error !",
	reroll_message_unreadable:
		"Não consigo ler a mensagem deste sorteio: dá-me a permissão ${permission} no canal dele e tenta novamente. O sorteio é mantido.",
	reroll_giveaway_not_over: "Este giveaway ainda não terminou!",

	// /get-all
	gw_getall_embed_title: "Lista de Giveaway(s) de ${guildName}",
	gw_getall_embed_fields:
		"${Channel} [See Here](${MessageURL}) \n**Expire In** ${ExpireIn}",

	// /get-data
	gw_getdata_embed_title: "Giveaway Info!",
	gw_getdata_embed_fields_channel: "Channel",
	gw_getdata_embed_fields_amountWinner: "Winners Amount",
	gw_getdata_embed_fields_value_amountWinner: "`${winnerCount}` winner(s)",
	gw_getdata_embed_fields_prize: "Prize",
	gw_getdata_embed_fields_value_prize: "`${prize}`",
	gw_getdata_embed_fields_hostedBy: "Hosted by",
	gw_getdata_embed_fields_isEnded: "Is Ended ?",
	gw_getdata_embed_fields_isValid: "Is Valid ?",
	gw_getdata_embed_fields_time: "End at",
	gw_getdata_embed_fields_entriesAmount: "Entries Amount",
	gw_getdata_embed_fields_winners: "Winner(s)",
	gw_getdata_embed_fields_value_entriesAmount:
		"**${entries}** (use `/gw list-entries giveaway-id:${giveawayId}` para mais informações)",
	gw_getdata_yes: "`Yes`",
	gw_getdata_no: "`No`",
	gw_doesnt_exit: "Os brindes estão inacessíveis ou não existem.",

	// /go
	gw_go_panel_title: "Painel de Sorteios",
	gw_go_panel_desc:
		"Prepara o teu sorteio abaixo e depois lança-o. Usa os menus para editar cada definição.",
	gw_go_select_placeholder: "Editar uma definição",
	gw_go_opt_prize: "Prémio",
	gw_go_opt_duration: "Duração",
	gw_go_opt_winners: "Vencedores",
	gw_go_opt_requirement: "Requisito para participar",
	gw_go_opt_image: "Imagem de pré-visualização",
	gw_go_channel_placeholder: "Canal do sorteio",
	gw_go_launch_buttontitle: "Lançar",
	gw_go_cancel_buttontitle: "Cancelar",
	gw_go_req_none: "Nenhum",
	gw_go_req_invites: "Convites",
	gw_go_req_messages: "Mensagens",
	gw_go_req_roles: "Cargos",
	gw_go_req_value_dsc: "Valor exigido: **${value}**",
	gw_go_started: "O sorteio começou em ${channel}!",
	gw_go_cancelled: "Painel fechado, nada foi lançado.",
	gw_go_expired: "O painel expirou antes de lançar o sorteio.",
	gw_go_need_prize:
		"${emoji_No} | Tens de definir um prémio antes de lançar o sorteio!",
	gw_go_need_duration:
		"${emoji_No} | Tens de definir uma duração válida antes de lançar o sorteio!",
	gw_go_need_winners:
		"${emoji_No} | Tens de definir um número de vencedores válido antes de lançar o sorteio!",
	gw_go_channel_error:
		"${emoji_No} | O canal selecionado não pode receber mensagens!",
	gw_go_invalid_image: "${emoji_No} | Este URL de imagem não é válido!",
	gw_go_modal_prize: "Definir o prémio",
	gw_go_modal_prize_label: "Prémio",
	gw_go_modal_duration: "Definir a duração",
	gw_go_modal_duration_label: "Duração (por exemplo: 2d ou 12h30)",
	gw_go_modal_winners: "Definir o número de vencedores",
	gw_go_modal_winners_label: "Número de vencedores",
	gw_go_modal_req_title: "Requisito para participar",
	gw_go_modal_req_type_label: "Tipo de requisito",
	gw_go_modal_req_value_label: "Valor do requisito (ID do cargo ou número)",
	gw_go_modal_image: "Definir a imagem de pré-visualização",
	gw_go_modal_image_label: "URL da imagem",
	gw_go_modal_image_help:
		"Indica o link de uma imagem ou envia um ficheiro. Com os dois, é usado o link.",
	gw_go_modal_image_file_label: "Ou envia uma imagem",
	gw_go_modal_image_file_desc: "PNG, JPEG, GIF ou WebP, 8 MB no máximo",
	gw_go_image_needed:
		"${emoji_No} | Indica o link de uma imagem ou envia um ficheiro!",
	gw_go_invalid_file:
		"${emoji_No} | Este ficheiro não pode ser usado: envia uma imagem PNG, JPEG, GIF ou WebP de 8 MB no máximo!",
	gw_go_image_file: "Imagem enviada",
	gw_go_opt_remove_image: "Remover a imagem",
	gw_go_back_button: "Voltar à edição",
	gw_go_back_expires: "Este botão expira ${time}.",

	gw_card_running: "Sorteio de ${host}",
	gw_card_over: "Sorteio terminado, de ${host}",
	gw_card_ends: "Termina",
	gw_card_ended: "Terminou",
	gw_card_hint:
		"Carrega no botão para participar, carrega outra vez para sair",

	// /gw config
	gw_config_title: "Aspeto dos sorteios",
	gw_config_desc:
		"Escolhe o aspeto dos sorteios deste servidor. Uma alteração aplica-se aos sorteios iniciados depois.",
	gw_config_style: "Aspeto",
	gw_config_style_embed: "Embed do iHorizon",
	gw_config_style_embed_dsc: "O aspeto clássico",
	gw_config_style_custom: "Os teus embeds",
	gw_config_style_custom_dsc:
		"Embeds criados com /utils embed ou no dashboard",
	gw_config_style_card: "Cartão do iHorizon",
	gw_config_style_card_dsc:
		"Cartão moderno: imagem grande, dados claros, botões dentro",
	gw_config_running: "Enquanto decorre",
	gw_config_ended: "Depois de terminar",
	gw_config_no_embed_hint:
		"Ainda não há nenhum embed escolhido: é usado o embed do iHorizon.",
	gw_config_variables: "Variáveis",
	gw_config_variables_help:
		"As menções e as datas só aparecem na descrição e nos campos de um embed.",
	gw_config_button_embeds: "Escolher os embeds",
	gw_config_button_preview_running: "Pré-visualizar: a decorrer",
	gw_config_button_preview_ended: "Pré-visualizar: terminado",
	gw_config_modal_title: "Embeds dos sorteios",
	gw_config_modal_running_label: "Código do embed enquanto decorre",
	gw_config_modal_ended_label: "Código do embed depois de terminar",
	gw_config_modal_desc: "Vazio: é usado o embed do iHorizon",
	gw_config_embed_not_found:
		"${emoji_No} | Nenhum embed está guardado com o código `${embed_id}`!",
	gw_config_sample_prize: "Discord Nitro (1 mês)",

	// Comandos de moderação
	// /ban, /kick, /clear, /lock, /unlock, /avatar, /lockall,
	// /unban, /tempmute, /unmute

	// /avatar

	// /ban
	ban_not_permission:
		"${emoji_No} | Você não tem permissão para banir membros.",
	ban_dont_found_member: "🔍 | Não foi possível encontrar este membro",
	ban_dont_have_perm_myself:
		"${emoji_No} | Eu não tenho permissão para banir membros!",
	ban_try_to_ban_yourself: "${emoji_No} | Você não pode banir a si mesmo!",
	ban_attempt_ban_higter_member:
		"${emoji_Stop} Você não pode banir um usuário com um cargo superior ao seu...",
	ban_cant_ban_member: "${emoji_No} | Eu não posso banir esse membro",
	ban_message_to_the_banned_member:
		"Foste banido deste servidor: `${guildName}` pelo motivo: **`${reason}`**",
	ban_command_work: "<@${memberId}> banido por <@${authorId}>",
	ban_logs_embed_title: "Logs de Banimento",
	ban_logs_embed_description: "<@${memberId}> banido por <@${authorId}>",

	// Servidor de recursos (GUILD.APPEAL): anexado a uma DM de banimento, ou enviado num banimento silencioso
	appeal_server_ban_dm:
		"Você pode recorrer deste banimento no servidor de recursos deste servidor: ${invite}",
	appeal_server_ban_dm_standalone:
		"Você foi banido de **${guildName}**. Você pode recorrer deste banimento aqui: ${invite}",
	appeal_server_set:
		"${emoji_Yes} | O servidor de recursos agora é **${guildName}**. Os membros banidos receberão um convite para ele antes do banimento.",
	appeal_server_disabled:
		"${emoji_Yes} | O servidor de recursos está desativado. Os membros banidos não receberão mais um convite de recurso.",
	appeal_server_invalid:
		"${emoji_No} | O iHorizon não está nesse servidor, ou não consegue criar um convite lá. Escolha um servidor em que o iHorizon esteja.",
	appeal_server_missing_arg:
		"${emoji_No} | Forneça o ID do servidor de recursos, ou `off` para desativá-lo.",

	// /kick
	kick_not_permission:
		"${emoji_No} | Você não tem permissão para expulsar membros.",
	kick_dont_have_permission:
		"${emoji_No} | Eu não tenho permissão para expulsar membros!",
	kick_attempt_kick_your_self: "${emoji_No} | Você não pode se expulsar!",
	kick_attempt_kick_higter_member:
		"${emoji_Stop} Você não pode expulsar um usuário com um cargo superior ao seu...",
	kick_message_to_the_banned_member:
		"Você foi expulso deste servidor: **${guildName}** por `${authorUsername}`",
	kick_command_work: "${member} expulso por ${author}",
	kick_logs_embed_title: "Logs de Expulsão",
	kick_logs_embed_description: "${member} expulso por <@${authorId}>",

	// /clear
	clear_dont_have_permission:
		"${emoji_No} | Você não tem permissão `MANAGE_MESSAGES`.",
	clear_max_message_limit:
		"${emoji_No} | Eu não posso deletar mais de 99 mensagens de uma vez!",
	clear_channel_message_deleted: "${messageCount} mensagens deletadas!",
	clear_logs_embed_title: "Logs de Mensagens Limpas",
	clear_logs_button_transcript: "Transcrição",
	clear_logs_embed_description:
		"<@${authorId}> limpou ${messageCount} mensagens em <#${channelId}>",
	clear_command_no_message: "Não há mensagens para apagar neste canal",

	// /lock
	lock_dont_have_permission:
		"${emoji_No} | Você não tem permissão para bloquear canais.",
	lock_logs_embed_title: "Logs de Bloqueio",
	lock_logs_embed_description: "<@${authorId}> bloqueou <#${channelId}>",

	// /unlock
	unlock_dont_have_permission:
		"${emoji_No} | Você não tem permissão para desbloquear canais.",
	unlock_logs_embed_title: "Logs de Desbloqueio",
	unlock_logs_embed_description: "<@${authorId}> desbloqueou <#${channelId}>",

	// /lockall
	lockall_dont_have_permission:
		"${emoji_No} | Você não tem permissão para bloquear todos os canais.",
	lockall_logs_embed_title: "Logs de Bloqueio Geral",
	lockall_logs_embed_description: "<@${authorId}> bloqueou todos os canais!",

	// /unlockall
	unlockall_logs_embed_title: "Logs de Desbloqueio Geral",
	unlockall_logs_embed_description:
		"<@${authorId}> desbloqueou todos os canais!",

	// /unban
	unban_dont_have_permission:
		"${emoji_No} | Você não tem permissão para desbanir membros.",
	unban_bot_dont_have_permission: "${emoji_No} | Eu não tenho permissão.",
	unban_there_is_nobody_banned:
		"${emoji_No} | **Não há ninguém banido deste servidor!**",
	unban_the_member_is_not_banned:
		"${emoji_No} | **O ID informado não está banido deste servidor**!",
	unban_logs_embed_title: "Logs de Desbanimento",
	unban_logs_embed_description:
		"<@${userID}> foi desbanido do servidor por <@${authorId}>!",
	unban_reason: "Nenhuma razão foi fornecida.",

	// /tempmute
	tempmute_dont_have_permission:
		"${emoji_No} | Você não tem permissão para silenciar temporariamente membros.",
	tempmute_i_dont_have_permission: "${emoji_No} | Eu não tenho permissão.",
	tempmute_cannot_mute_yourself:
		"${emoji_No} | Você não pode silenciar a si mesmo!",
	tempmute_already_muted: "Este usuário já está silenciado!",
	tempmute_unmuted_by_time: "<@${tomuteId}> foi desilenciado!",
	tempmute_logs_embed_title: "Logs de Silenciamento Temporário",
	tempmute_logs_embed_description:
		"<@${authorId}> silenciou <@${tomuteId}> por ${duration}\n**Motivo**: `${reason}`",
	tempmute_reason_create_roles: "Criar cargo de silenciamento temporário!",
	tempmute_tomute_is_admin:
		"${emoji_No} | O utilizador tem permissões de administrador, não o posso silenciar.",
	tempmute_tomute_highest_role_or_same:
		"${emoji_No} | **O meu cargo neste servidor é inferior ou igual a ${tomute}. Não consigo moderar este membro.**",
	tempmute_cannot_mute_higher_role:
		"${emoji_No} | **${tomute}'s role is higher than or equal to yours. You cannot timeout this member.**",
	moderation_target_higher_role:
		"${emoji_No} | **O cargo de ${member} é superior ou igual ao teu. Não podes fazer isto a este membro.**",
	tempmute_tomute_max_time_passed:
		"\n-# ${emoji_VC_OpenChat} O Discord tem um limite de 28 dias para um mute. Apliquei 28 dias.",

	// /temprole
	temprole_dont_have_permission:
		"${emoji_No} | Não tens permissão para adicionar cargos temporários aos membros.",
	temprole_i_dont_have_permission: "${emoji_No} | Não tenho permissão.",
	temprole_cannot_add_yourself:
		"${emoji_No} | Não podes atribuir um cargo temporário a ti próprio!",
	temprole_already_has_role: "Este utilizador já tem este cargo temporário!",
	temprole_removed_by_time:
		"O cargo temporário de <@${tomuteId}> foi removido!",
	temprole_logs_embed_title: "Registos de Cargos Temporários",
	temprole_logs_embed_description:
		"<@${authorId}> atribuiu um cargo temporário a <@${tomuteId}> durante ${duration}\n**Motivo**: `${reason}`",
	temprole_tomute_is_admin:
		"${emoji_No} | O utilizador tem permissões de administrador, não posso atribuir-lhe um cargo temporário.",
	temprole_tomute_highest_role_or_same:
		"${emoji_No} | **O meu cargo neste servidor é inferior ou igual a ${tomute}. Não posso moderar este membro.**",
	temprole_tomute_max_time_passed:
		"\n-# ${emoji_VC_OpenChat} O tempo máximo para um cargo temporário é 1 ano. Apliquei 1 ano.",

	// /unmute
	unmute_dont_have_permission:
		"${emoji_No} | Você não tem permissão para desilenciar membros.",
	unmute_attempt_mute_your_self:
		"${emoji_No} | Você não pode silenciar a si mesmo!",
	unmute_i_dont_have_permission: "${emoji_No} | Eu não tenho permissão.",
	unmute_not_muted: "Este usuário não está silenciado!",
	unmute_muted_role_doesnt_exist:
		"O cargo `silenciado` não existe. Por favor, silencie o usuário **antes** da criação dos cargos de silenciamento...",
	unmute_logs_embed_title: "Logs de Desilenciamento",
	unmute_logs_embed_description: "<@${authorId}> desilenciou <@${tomuteId}>",
	unmuteall_no_muted_members: "Nenhum membro silenciado foi encontrado.",
	unmuteall_audit_reason: "Desilenciar todos",
	unmuteall_logs_embed_title: "Logs de desilenciar todos",
	unmuteall_logs_embed_description:
		"<@${authorId}> desilenciou ${unmuted}/${total} membros.",

	// /warn
	warn_dont_have_permission:
		"${emoji_No} | Você não tem permissão para advertir um membro neste servidor do Discord.",

	// /unwarn
	unwarn_cannot_found:
		"${emoji_No} ${member} parece não ter nenhuma advertência no meu banco de dados!",
	unwarn_cannot_found_id:
		"${emoji_No} ${member} o ID de advertência que você forneceu não está no meu banco de dados",
	unwarn_logEmbed_title: "Registros de Remoção de Advertências",
	unwarn_logEmbed_desc: "${author} removeu a advertência de ${member}",
	unwarn_dont_have_permission:
		"${emoji_No} | Você não tem permissão para remover uma advertência de um membro neste servidor do Discord.",

	// /clear-allwarns
	clear_allwarns_confirmation_message:
		"**Tem certeza de que deseja excluir todos os dados de advertências? Esta ação é permanente e não pode ser desfeita.** **Esta ação é destrutiva!!**",
	clear_allwarns_command_ok:
		"Todas as advertências neste servidor do Discord foram excluídas.",

	// /warnlist
	warnlist_no_data:
		"${emoji_No} ${member} parece não ter nenhuma advertência no meu banco de dados!",
	warnlist_dont_have_permission:
		"${emoji_No} | Você não tem permissão para gerenciar as advertências dos membros neste servidor do Discord.",

	// /baninfo
	baninfo_not_banned: "O utilizador não está banido",
	baninfo_user_not_found: "Utilizador não encontrado",
	var_banned_by: "Banido por",
	var_ban_date: "Data da banição",

	// /limpar-avisos

	// /tempban
	tempban_dont_have_permission:
		"Não tens permissão para banir membros temporariamente.",
	tempban_i_dont_have_permission: "Não tenho permissão para banir membros.",
	tempban_cannot_ban_yourself: "Não podes banir-te a ti próprio!",
	tempban_already_banned: "Este utilizador já está temporariamente banido!",
	tempban_unbanned_by_time: "**<@${userId}>** foi desbanido!",
	tempban_logs_embed_title: "Registos de banimento temporário",
	tempban_logs_embed_description:
		"**<@${executorId}>** baniu temporariamente **<@${userId}>** por **${duration}**\n**Razão**: `${reason}`",
	tempban_user_is_admin:
		"O utilizador tem permissões de administrador, não posso bani-lo.",
	tempban_user_highest_role_or_same:
		"O meu cargo neste servidor é inferior ou igual ao de **${user}**. Não posso moderar este membro.",
	tempban_max_time_passed:
		"\n*O tempo máximo para um banimento temporário é 1 ano. Apliquei 1 ano.*",
	tempban_user_not_in_guild:
		"Este utilizador não está no servidor mas pode ser banido.",

	// Comandos de backup
	// /backup

	// /backup
	backup_wait_please: "⏲ Aguarde, por favor...",
	backup_not_admin:
		":x: | Você deve ser um administrador deste servidor para solicitar um backup!",
	backup_i_dont_have_permission: "Eu não tenho permissão `ADMINISTRATOR`",
	backup_command_work_on_creation:
		":white_check_mark: Backup criado com sucesso.",
	backup_command_work_info_on_creation: "O backup foi criado! ID: `${id}`!",
	backup_logs_embed_title_on_creation: "Logs de Backup",
	backup_logs_embed_description_on_creation:
		"<@${authorId}> criou um backup!",
	backup_dont_have_perm_on_load:
		":x: | Você deve ser um administrador deste servidor para carregar um backup!",
	backup_i_dont_have_perm_on_load: "Eu não tenho permissão `ADMINISTRATOR`",
	backup_unvalid_id_on_load:
		":x: | Você deve especificar um ID de backup válido!",
	backup_waiting_on_load: "${emoji_Yes} - Carregando...",
	backup_error_on_load:
		":x: | Desculpe, ocorreu um erro... Verifique se eu tenho permissões de administrador!",
	backup_error_when_fetch_backup_on_load:
		":x: | Nenhum backup encontrado para ${backupID}!",
	backup_this_is_not_your_backup: "${emoji_No} | Este não é o seu backup!",
	backup_backup_doesnt_exist: "ERRO? O backup não existe.",
	backup_string_see_v:
		":placard:・Quantidade de Categorias: `${categoryCount}`\n:hash:・Quantidade de Canais: `${channelCount}`",
	backup_all_of_your_backup: "**Todos os seus backups:**",
	backup_string_see_another_v:
		":placard:・Quantidade de Categorias: `${categoryCount}`\n:hash:・Quantidade de Canais: `${channelCount}`",
	backup_load_confirm:
		"${author},\n# AÇÃO EXTREMAMENTE PERIGOSA\n# Tem a certeza de que deseja carregar este backup?\nIsto substituirá todos os canais, cargos, emojis, banimentos, configurações... atuais do seu servidor.\nESTA AÇÃO É IRREVERSÍVEL!",
	backup_not_load:
		"O backup não foi carregado, a ação foi cancelada a seu pedido.",

	// /backup delete
	backup_really_want:
		"${emoji_Warning_Icon} Você realmente quer deletar este backup?",
	backup_confirm_button: "Sim, deletar este backup",
	backup_cancel_button: "Cancelar Ação",
	backup_embed_title_succefully_deleted:
		"${emoji_Yes} O backup foi deletado com sucesso!",
	backup_embed_title_cancel_deletion: "${emoji_Yes} O backup foi mantido!",
	backup_embed_title_timesup_deletion:
		"${emoji_No} O tempo esgotou. O backup foi mantido!",

	// /backup manage
	backup_manage_nique_tes_mort:
		"Acesso negado. Este comando é reservado ao proprietário do servidor.\n# Não pode desativar a proteção de backups para comprometer a segurança do servidor.\n# Qualquer tentativa de abuso será reportada e bloqueada.",
	backup_manage_admin: "todos os administradores",
	backup_manage_owner: "proprietário do servidor",
	backup_manage_command_ok:
		"O módulo de backup foi atualizado. A partir de agora, ${allowed_user_string} pode criar/carregar backups neste servidor.",
	// /backup panels
	backup_component_settings: "Definições do servidor",
	backup_component_settings_desc:
		"Nome, imagens, níveis, canais de sistema, ecrã de boas-vindas",
	backup_component_roles: "Cargos",
	backup_component_roles_desc: "Ordem, cores, ícones e permissões",
	backup_component_channels: "Canais",
	backup_component_channels_desc: "Categorias, texto, voz, fóruns e tópicos",
	backup_component_permissions: "Permissões dos canais",
	backup_component_permissions_desc:
		"Exceções de cargos e membros em cada canal",
	backup_component_emojis: "Emojis",
	backup_component_emojis_desc: "Todos os emojis personalizados do servidor",
	backup_component_stickers: "Stickers",
	backup_component_stickers_desc: "Stickers estáticos e animados do servidor",
	backup_component_bans: "Banimentos",
	backup_component_bans_desc: "Utilizadores banidos e os motivos",
	backup_component_automod: "Regras do AutoMod",
	backup_component_automod_desc: "As regras de moderação nativas do Discord",
	backup_component_events: "Eventos",
	backup_component_events_desc: "Eventos agendados do servidor",
	backup_component_messages: "Mensagens",
	backup_component_messages_desc: "As últimas 20 mensagens de cada canal",
	backup_component_members: "Membros",
	backup_component_members_desc: "Alcunhas e cargos dos membros atuais",
	backup_select_placeholder: "Escolhe o que incluir",
	backup_usage: "${count}/${max} backups utilizados",
	backup_limit_reached:
		"Atingiste o limite de **${max} backups**. Elimina um com `/backup delete` primeiro.",
	backup_busy:
		"Já está a decorrer uma operação de backup, tenta novamente daqui a pouco.",
	backup_panel_expired: "Este painel expirou, executa o comando novamente.",
	backup_btn_create: "Criar o backup",
	backup_btn_all: "Selecionar tudo",
	backup_btn_load: "Apagar e restaurar",
	backup_btn_schedule_save: "Guardar o agendamento",
	backup_btn_schedule_disable: "Desativar",
	backup_create_title: "Novo backup",
	backup_create_desc: "Escolhe o que guardar de **${guildName}**.",
	backup_create_progress:
		"${emoji} A criar o backup, isto pode demorar um pouco...",
	backup_create_cancelled: "Backup cancelado.",
	backup_create_failed:
		"Não foi possível guardar o backup. Nada foi adicionado à tua lista.",
	backup_created_title: "Backup criado",
	backup_created_desc:
		"O ID do teu backup é `${id}`. Usa-o com `/backup load`.",
	backup_created_partial:
		"**Não foi possível guardar, por isso não será restaurado:** ${parts}",
	backup_load_title: "Restaurar um backup",
	backup_load_desc: "Backup de **${guildName}**, feito em ${date}.",
	backup_load_warning:
		"**Esta ação é irreversível.** Tudo o que for selecionado é eliminado deste servidor e depois restaurado. Os cargos são encontrados pelo nome e atualizados, por isso os membros mantêm-nos; os que não estão no backup só são removidos se os canais também forem restaurados.",
	backup_load_progress:
		"${emoji} A restaurar, isto pode demorar vários minutos...",
	backup_load_done_title: "Backup restaurado",
	backup_load_done_desc: "**${guildName}** foi restaurado.",
	backup_load_report_line: "${emoji} **${label}**: ${okCount} restaurados",
	backup_load_report_failed: "(${failedCount} falharam)",
	backup_list_title: "Os teus backups",
	backup_list_empty:
		"Ainda não tens nenhum backup. Cria um com `/backup create`.",
	backup_list_entry:
		"**${guildName}** · ${mode} · ${date}\n`${id}`\n${categoryCount} categorias, ${channelCount} canais",
	backup_list_manual: "Manual",
	backup_list_auto: "Automático",
	backup_delete_title: "Eliminar este backup?",
	backup_delete_desc:
		"**${guildName}** `${id}`\n${categoryCount} categorias, ${channelCount} canais",
	backup_delete_done: "O backup foi eliminado.",
	backup_delete_cancelled: "O backup foi mantido.",
	backup_schedule_title: "Backups automáticos",
	backup_schedule_desc:
		"São guardados na tua conta e contam para o teu limite. Apenas os últimos ${maxAuto} backups automáticos deste servidor são mantidos.",
	backup_schedule_owner_only:
		"Apenas o dono do servidor pode agendar backups automáticos.",
	backup_schedule_status_on:
		"Ativo: **${frequency}**, próximo backup ${next}",
	backup_schedule_status_off: "Nenhum backup automático agendado.",
	backup_schedule_frequency_placeholder: "Escolhe a frequência",
	backup_frequency_1d: "Todos os dias",
	backup_frequency_3d: "A cada 3 dias",
	backup_frequency_1w: "Todas as semanas",
	backup_frequency_2w: "A cada 2 semanas",
	backup_frequency_1m: "Todos os meses",
	backup_frequency_3m: "A cada 3 meses",
	backup_frequency_6m: "A cada 6 meses",
	backup_frequency_12m: "Todos os anos",
	backup_schedule_dm_limit:
		"O backup automático de **${guildName}** foi ignorado: atingiste o limite de ${max} backups. Elimina um com `/backup delete`.",
	backup_schedule_dm_failed:
		"O backup automático de **${guildName}** falhou. Será tentado novamente na próxima hora agendada.",

	// Reações de Funções
	// /reactionroles

	// /reactionroles
	reactionroles_dont_admin_added:
		":x: | Você deve ser um administrador deste servidor para solicitar estes comandos!",
	reactionroles_embed_message_description_added:
		"__Como usar ?__\n/rolesreaction add `<message id>` `<reaction>` `<rolesid>`\n/rolesreaction remove `<message id>` `<reaction>`\n/rolesreaction list `<message id>`",
	reactionroles_missing_reaction_added: "Argumento ausente: Emoji da Reação",
	reactionroles_invalid_emote_format_added:
		"${emoji_No} | Você não pode me enviar um `CUSTOM_EMOJI` no formato `<::xxx>`! Eu preciso apenas do ID!",
	reactionroles_logs_embed_title_added: "Logs de Reações de Funções",
	reactionroles_logs_embed_description_added:
		"<@${authorId}> configurou uma reação de função: Mensagem: `${messagei}` | Reação: `${reaction}` | Função: ${role}",
	reactionroles_command_work_added:
		"${reaction} foi adicionada à mensagem ${messagei} para atribuir ${role}",
	reactionroles_missing_remove: "Argumento ausente: Emoji da Reação",
	reactionroles_missing_reaction_remove:
		"Reações de Funções não encontradas na minha base de dados...",
	reactionroles_cant_fetched_reaction_remove:
		"Não consigo buscar a reação alvo nesta mensagem!",
	reactionroles_logs_embed_title_remove: "Logs de Reações de Funções",
	reactionroles_logs_embed_description_remove:
		"<@${authorId}> removeu uma reação de função: Mensagem: `${messagei}` | Reação: `${reaction}`",
	reactionroles_command_work_remove:
		"${reaction} foi removida da mensagem ${messagei}",
	reactionroles_dont_message_found:
		"Não consigo obter a mensagem com o ID da sua mensagem atual, ou o emoji que você selecionou não está em um servidor onde estou!",

	// /buttonreaction
	buttonreaction_logs_embed_title_added: "Registros de ButtonReaction",
	buttonreaction_logs_embed_description_added:
		"<@${authorId}> definiu uma reação com o botão: Mensagem: `${messagei}` | Reação: `${reaction}` | Cargo: ${role}",
	buttonreaction_dont_message_found:
		"Não é possível adicionar este botão, os cargos parecem já estar definidos em um dos botões existentes!",
	buttonreaction_roles_not_found:
		"Argumentos ausentes: Você não especificou os cargos a serem definidos!",
	buttonreaction_message_other_user_error:
		"No Discord, o bot não pode modificar os componentes de uma mensagem de outro usuário. Você precisa escolher uma mensagem enviada por mim. Dica: Use `/utils embed` para criar seu próprio embed bonito!",

	// /roleselect
	roleselect_invalid_message_id:
		"ID de mensagem inválido fornecido. Por favor, forneça um ID de mensagem válido.",
	roleselect_message_not_found:
		"Mensagem não encontrada no canal especificado.",
	roleselect_default_placeholder: "Selecione roles configurados",
	roleselect_menu1_placeholder: "Escolha uma ação",
	roleselect_menu1_add: "Adicionar opção de role",
	roleselect_menu1_remove: "Remover opção de role",
	roleselect_menu1_change_placeholder: "Alterar marcador do menu",
	roleselect_menu1_save: "Salvar e aplicar configuração",
	roleselect_menu1_cancel: "Cancelar",
	roleselect_menu1_embed_title: "Configuração de Seleção de Role",
	roleselect_menu1_embed_description:
		"Quando o usuário seleciona opções no menu, ele receberá o role especificado.",
	roleselect_modal1_title: "Adicionar Opção de Role",
	roleselect_modal1_fields1_label: "Emoji",
	roleselect_modal1_fields1_placeholder:
		"Selecione um emoji para esta opção de role (opcional)",
	roleselect_modal1_fields2_label: "Título da Opção",
	roleselect_modal1_fields2_placeholder: "Título curto para a opção de role",
	roleselect_modal1_fields3_label: "Descrição",
	roleselect_modal1_fields3_placeholder:
		"Descreva a opção de role (opcional)",
	roleselect_awaiting1_msg: "Selecione um role para esta opção",
	roleselect_awaiting1_menu_placeholder: "Escolha um role",
	roleselect_role_already_exist: "O role já existe na configuração.",
	roleselect_no_role_found: "Nenhuma opção de role para remover.",
	roleselect_all_role_removed: "Todas as opções de role foram removidas.",
	roleselect_last_role_removed: "Última opção de role removida com sucesso.",
	roleselect_save_command_ok:
		"Configuração de seleção de role salva com sucesso!",
	roleselect_failed_to_save_config:
		"Falha ao salvar a configuração. Tente novamente.",
	roleselect_canceled_command_ok:
		"Configuração de seleção de role cancelada.",
	roleselect_modal2_title: "Marcador do Menu",
	roleselect_modal2_label: "Marcador",
	roleselect_modal2_placeholder: "Marcador do menu de seleção",

	// Novos comandos de funcionalidades
	// /punishpub, /report, /support

	// /punishpub
	punishpub_not_admin:
		":x: | Você deve ser um administrador deste servidor para solicitar estes comandos!",
	punishpub_too_hight_enable: "A quantidade é muito alta! Não é recomendado!",
	punishpub_negative_number_enable:
		"Você não pode digitar um número negativo!",
	punishpub_zero_number_enable: "O número 0 não é possível!",
	punishpub_confirmation_message_enable:
		"Você habilitou o PunishPub com sucesso com um limite máximo de sinalizações de **${amount}** e um punição de **${punishement}**!",
	punishpub_logs_embed_title: "Logs do PunishPub",
	punishpub_logs_embed_description:
		"<@${authorId}> ativou o PunishPUB com um limite de ${amount} sinalizações máximas com a punição ${punishement}!",
	punishpub_confirmation_disable:
		"Você configurou o PunishPub para desligado com sucesso",
	punishpub_logs_embed_title_disable: "Logs do PunishPub",
	punishpub_logs_embed_description_disable:
		"<@${authorId}> desativou o PunishPUB!",

	// /report
	report_cooldown_command:
		"Desculpe, você deve esperar **${time}** antes de executar este comando novamente!",
	report_owner_need:
		":x: | **Você deve ser o dono do servidor para poder executar este comando!**",
	report_specify: "Por favor, especifique o bug. Faça uma frase clara!",
	report_command_work: "**Obrigado por relatar um bug!**",

	// /support
	support_not_admin:
		":x: | Você deve ser um administrador deste servidor para solicitar estes comandos!",
	support_card_on_title: "Cargo de apoiante ativado",
	support_card_on_desc:
		"Os membros que cumprem a condição recebem ${role} e perdem-no quando deixam de cumprir.",
	support_card_condition: "Condição",
	support_card_keyword: "Procurado no estado",
	support_card_role: "Cargo",
	support_card_cond_bio: "O estado personalizado contém a palavra-chave",
	support_card_cond_tag: "Usam a tag do servidor",
	support_card_cond_both: "A palavra-chave no estado **e** a tag do servidor",
	support_card_cond_either:
		"A palavra-chave no estado **ou** a tag do servidor",
	support_card_no_keyword:
		"Sem palavra-chave nem convite personalizado neste servidor: ninguém pode cumprir a condição do estado. Volta a usar o comando com uma palavra-chave.",
	support_card_footer:
		"Os membros online que já cumprem a condição recebem-no agora; depois segue cada mudança de estado.",
	support_card_footer_tag:
		"Os membros que já usam a tag recebem-no agora, online ou não; depois segue cada vez que alguém põe, tira ou esconde a tag.",
	support_card_footer_mixed:
		"Os membros que já cumprem a condição recebem-no agora; depois segue cada mudança de estado e de tag. Um estado só pode ser lido enquanto o membro está online.",
	support_card_off_title: "Cargo de apoiante desativado",
	support_card_off_desc: "Ninguém vai receber o cargo. Quem o tem mantém-no.",
	support_command_not_role: ":x: | Você não especificou a função!",
	support_command_not_type:
		":x: | Não especificaste o tipo de suporte que queres no perfil do utilizador (bio = biografia, ex.: link do servidor; tag = tag do servidor)!",
	support_command_guild_not_have_tag:
		":x: | O servidor não tem tags de momento.",

	// /setserverlang

	newsletter_dm_title: "iHorizon {version} - Release Notes",
	newsletter_dm_body:
		"Olá {owner},\n\nUma nova versão major do iHorizon foi lançada.\n\n**Versão**: {version}\n**Release**: {releaseUrl}\n\nO changelog completo está em anexo como PDF.\n\nPrecisas de ajuda? Junta-te ao nosso servidor de suporte: https://discord.gg/ihorizon\n-# Usa +updates para gerir a tua subscrição ou o botão abaixo para cancelar.",
	newsletter_btn_unsubscribe: "Unsubscribe from newsletter",
	newsletter_btn_subscribe: "Subscribe to newsletter",
	newsletter_not_owner:
		"Ahah, fico contente por saber que te interesso ao ponto de quereres ver as mudanças do meu código em tempo real :3\n\n**Mas hey, tens de me adicionar a um servidor Discord primeiro:**\n\n<https://discord.com/oauth2/authorize?client_id=${clientId}>\n**Eu mantenho-te a par das novidades assim.**\n\n> Outra alternativa: podes juntar-te ao discord.gg/ihorizon. As minhas fundadoras fazem ping com o changelog a cada update. Tu escolhes :3",
	newsletter_toggle_enabled: "Newsletter notifications enabled.",
	newsletter_toggle_disabled: "Newsletter notifications disabled.",
	setserverlang_not_admin:
		":x: | Você deve ser um administrador deste servidor para solicitar estes comandos!",
	setserverlang_logs_embed_title_on_enable:
		"Logs de Definição de Idioma do Servidor",
	setserverlang_logs_embed_description_on_enable:
		"<@${authorId}> definiu o idioma do iHorizon para **${type}**!",
	setserverlang_already: "Eu já estou neste idioma!",
	setserverlang_command_work_enable: "Meu idioma agora é **${type}**",
	setserverlang_panel_title: "Seleção de idioma",
	setserverlang_panel_description:
		"Seleciona o idioma que queres que o iHorizon use neste servidor.",
	setserverlang_panel_current: "Idioma atual",
	setserverlang_panel_select: "Escolhe um idioma...",
	setserverlang_panel_saved: "O idioma foi alterado com sucesso!",
	setserverlang_command_error_enable: "Erro!",

	// /embed
	embed_placeholder_string_select_menu_builder: "O que você quer fazer?",
	embed_placeholder_option_copy_embed: "Copiar um embed",
	embed_placeholder_option_edit_title: "Editar o título",
	embed_placeholder_option_delete_title: "Excluir o título",
	embed_placeholder_option_edit_description: "Editar a descrição",
	embed_placeholder_option_delete_description: "Excluir a descrição",
	embed_placeholder_option_edit_author: "Editar o autor",
	embed_placeholder_option_delete_author: "Excluir o autor",
	embed_placeholde_option_change_footer_image: "Alterar o ícone do rodapé",
	embed_placeholder_option_edit_footer: "Editar o rodapé",
	embed_placeholder_option_delete_footer: "Excluir o rodapé",
	embed_placeholder_option_edit_thumbnail: "Editar a miniatura",
	embed_placeholder_option_edit_image: "Editar a imagem",
	embed_placeholder_option_edit_titleurl: "Editar a URL do título",
	embed_placeholder_option_edit_color: "Editar a cor",
	embed_placeholder_option_delete_color: "Excluir a cor",
	embed_btn_save: "Salvar Embed",
	embed_btn_send: "Enviar Embed",
	embed_btn_cancel: "Cancelar",
	embed_interaction_not_for_you: "Esta interação não é para você",
	embed_first_message: "O que você quer fazer?",
	embed_save_message:
		"<@${authorId}>, **Você decidiu salvar a configuração do Embed!**```ID do Embed: ${embedId}```",
	embed_cancel_message:
		"<@${authorId}>, **Você decidiu abandonar a configuração do Embed!**",
	embed_send_message:
		"<@${authorId}>, **Em qual canal devo enviar este embed?**",
	embed_timeout_getbtn:
		"<@${authorId}>, **Você demorou muito para responder, estou abortando a operação em andamento!**",
	embed_choose_0:
		"Envia a ligação da mensagem cujo embed queres copiar (clique direito na mensagem, Copiar ligação da mensagem).",
	embed_choose_1: "Qual título você quer incluir no seu Embed?",
	embed_choose_2: "O título do Embed foi excluído com sucesso!",
	embed_choose_3: "Qual descrição você quer incluir no seu Embed?",
	embed_choose_4: "A descrição do Embed foi excluída com sucesso!",
	embed_choose_5: "Qual autor você quer incluir no seu Embed?",
	embed_choose_6: "O autor do Embed foi excluído com sucesso!",
	embed_choose_7: "Qual rodapé você quer incluir no seu Embed?",
	embed_choose_7bis: "Que ícone de rodapé pretende incluir no seu embed?",
	embed_choose_8: "O rodapé do Embed foi excluído com sucesso!",
	embed_choose_9: "Qual imagem de miniatura você quer incluir no seu Embed?",
	embed_choose_10: "Qual imagem você quer incluir no seu Embed?",
	embed_choose_11: "Qual URL do título você quer incluir no seu Embed?",
	embed_choose_12:
		"Qual cor você quer incluir no seu Embed? **www.color-hex.com**",
	embed_choose_12_error:
		"${emoji_No} | Cor inválida! Por favor, verifique **www.color-hex.com**",
	embed_choose_13: "A cor do Embed foi excluída com sucesso!",
	embed_send_embed_work:
		"<@${authorId}>, **Você enviou com sucesso o Embed para o canal <#${messageContent}>!**",
	embed_copy_bad_guild_msg:
		"A guilda onde está a mensagem não é a mesma que ${guildName}",
	embed_copy_bad_channel_msg: "O canal onde está a mensagem é inacessível!",
	embed_copy_bad_message_msg: "A mensagem é inacessível!",
	embed_copy_bad_embed_message_msg: "A mensagem não tem embed!",
	embed_copy_bad_url_msg:
		"URL inválida, por favor tente novamente. O formato correto é: https://discord.com/channels/${messageGuildId}/${channelId}/${id}",
	embed_btn_replace: "Substituir embed",
	embed_replace_question_msg:
		"Qual é o novo URL da mensagem onde o embed precisa ser substituído?",
	embed_replace_message:
		"{user}, o novo embed substituiu o embed de {messageUrl}",

	// /rolesaver
	rolesaver_embed_title: "Módulo RoleSaver",
	rolesaver_embed_desc:
		"Quando os membros do servidor saem, suas funções são salvas no banco de dados. Agora, quando eles voltam, o iHorizon devolve suas funções.",
	rolesaver_embed_fields_1_name: "Habilitar",
	rolesaver_embed_fields_2_name: "Devolver Funções de Administrador",
	rolesaver_embed_fields_3_name: "Tempo Limite",
	rolesaver_on_off_already_set: "O módulo já está desativado!",
	rolesaver_on_off_embed_title: "Módulo RoleSaver",
	rolesaver_on_off_embed_desc:
		"Quando os membros do servidor saem, suas funções não são salvas no banco de dados. Agora, o iHorizon não restaura mais as antigas funções aos membros quando eles retornam ao servidor.",
	rolesaver_on_off_embed_fields_1_name: "Habilitar",

	// /nigthmode
	var_nm_role_app_dont_exist:
		"${emoji_Warning_Icon} O bot não tem um papel de aplicação. Por favor, adicione novamente o bot correctamente.\n",
	var_nm_role_app_not_high:
		"${emoji_Warning_Icon} O bot não é o papel mais alto. Por favor, coloque-o no topo.\n",
	var_nm_role_app_not_admin:
		"${emoji_Warning_Icon} O papel do bot não tem permissões de administrador.\n",
	var_nm_end_main: "O modo nocturno está a terminar.\n\n",
	var_nm_start_main: "O modo nocturno está prestes a começar.\n\n",
	var_nm_edited_roles: "Os seguintes papéis foram modificados:",
	var_nm_running: "inicialização",
	var_nm_stopping: "paragem",
	var_nm_running2: "começa",
	var_nm_stopping2: "termina",
	var_nm_title: "Modo Nocturno",
	var_nm_ping_embed_title: "O modo nocturno ${type}",
	var_nm_ping_embed_fields_0_name: "Intervalo de Tempo",
	var_nm_error_occured:
		"# Ocorreu um problema durante a ${type} do modo nocturno.\n",
	nightmode_embed_desc:
		"# ⭐️ Modo Nocturno\n> *O que é o modo nocturno?* O modo nocturno é uma segurança **[feita pelo iHorizon](https://bot.ihorizon.org)** que permite desactivar todas as permissões de administrador num servidor Discord durante um período determinado.\n> *Por exemplo, estás num servidor Discord com muitos staff, queres remover todas as permissões de admin durante a noite para evitar um raid, um snipe de vanity Discord, etc*\n> *Estás no lugar certo meu caro. **iHorizon será sempre a solução.***\n\n---\n",
	nightmode_embed_fields_0_name: "Activar Módulo",
	nightmode_embed_fields_1_name: "Notificar o dono do servidor",
	nightmode_embed_fields_2_name: "Rebaixar os bots?",
	nightmode_embed_fields_3_name: "Bots em lista branca",
	nightmode_embed_fields_4_name: "Intervalo de Tempo",
	nightmode_select_placeholder: "Configurar o modo nocturno no servidor.",
	nightmode_select_0_label: "Activar modo nocturno",
	nightmode_select_0_desc: "Activar/Desactivar o modo nocturno.",
	nightmode_select_1_label: "Avisar o dono do servidor",
	nightmode_select_1_desc:
		"Notificar o dono do servidor durante a activação/desactivação",
	nightmode_select_2_label:
		"Configurar o intervalo de tempo do modo nocturno",
	nightmode_select_2_desc:
		"Intervalo de tempo onde as permissões de admin são removidas automaticamente.",
	nightmode_select_3_label: "Rebaixar os bots",
	nightmode_select_3_desc: "Os bots devem ser rebaixados durante a noite?",
	nightmode_select_4_label: "Alterar fuso horário (UTC)",
	nightmode_select_4_desc:
		"Se tens um horário específico deves defini-lo (formato número UTC)",
	nightmode_select1_placeholder:
		"Bots autorizados a serem admin durante a noite",
	nightmode_change_timezone_question:
		"Escolhe UTC para o teu servidor Discord",
	nightmode_modal_hours_window_fields0_label:
		"Hora de Início (ex: 21:30 ou 2130)",
	nightmode_modal_hours_window_fields1_label:
		"Hora de Fim (ex: 06:15 ou 0615)",
	nightmode_modal_hours_window_title:
		"Modo Nocturno - Intervalo de Tempo (formato 24h com minutos)",
	nightmode_invalid_hour_morning:
		"${emoji_No} A hora de início não é válida. Use o formato: 21:30 ou 2130",
	nightmode_invalid_hour_night:
		"${emoji_No} A hora de fim não é válida. Use o formato: 06:15 ou 0615",
	nightmode_utc_timezone_on: "fuso horário UTC em",

	// /git lines
	git_lines_avoiding_spam:
		"Desculpe, mas para prevenir spam, limitamos o número de linhas exibidas a 50",
	git_lines_avoiding_limit:
		"Desculpe mas há um limite de 2000 caracteres no Discord, então não conseguimos exibir o trecho desejado",
	git_lines_work: "✅ Git Lines está agora ativado.",
	git_lines_work_disabled: "❌ Git Lines está agora desativado.",
	git_lines_borred_warning:
		"\n-# ${emoji_VC_OpenChat} Estou a incomodar-te? Podes usar `/git lines` para desativar este módulo!",

	// /counter config
	counter_config_command_action_on:
		"${author}, definiste o módulo Contador como `Ligado`.\nSe o canal não existir, configura-o com o comando: **/counter channel**.",
	counter_config_command_action_off:
		"${author}, definiste o módulo Contador como `Desligado`.",

	// /counter channel
	counter_channel_embed_title: "Módulo Contador definido aqui!",
	counter_channel_embed_desc:
		"${author} definiu o módulo Contador aqui!\nOs utilizadores podem agora contar neste canal!",
	counter_channel_command_work:
		"${author}, definiste com sucesso o módulo Contador no canal ${channel}!",
	counter_channel_command_error:
		"${author}, o comando devolveu um erro. Verifica se o canal especificado existe e se o módulo Contador está ativado!",

	counter_actual_number: "✨ **Número atual:** {number}",

	// Comandos de Sugestão
	// /setsuggest, /suggest

	// /suggest accept
	suggest_accept_not_admin: "Você não é administrador!",
	suggest_acceptnot_good_channel:
		"Este comando precisa ser executado no canal do Módulo de Sugestões (<#${channel}>)!\nPor favor, verifique se o Módulo de Sugestões não está desativado!",
	suggest_accept_not_found_db:
		"A sugestão não foi encontrada no meu banco de dados!",
	suggest_accept_already_replied: "Esta sugestão já foi respondida!",
	suggest_accept_embed_fields_to_put:
		"Resposta de ${authorUsername} (Aceitando)",
	suggest_accept_command_work:
		"Você aceitou a sugestão!\nhttps://discord.com/channels/${guildId}/${channelId}/${messageId}",
	suggest_accept_command_error:
		"A sugestão não foi encontrada no canal do Discord!",

	// /suggest deny
	suggest_deny_not_admin: "Você não é administrador!",
	suggest_deny_not_good_channel:
		"Este comando precisa ser executado no canal do Módulo de Sugestões (<#${channel}>)!\nPor favor, verifique se o Módulo de Sugestões não está desativado!",
	suggest_deny_not_found_db:
		"A sugestão não foi encontrada no meu banco de dados!",
	suggest_deny_already_replied: "Esta sugestão já foi respondida!",
	suggest_deny_embed_fields_to_put: "Resposta de ${authorUsername} (Negando)",
	suggest_deny_command_work:
		"Você negou a sugestão!\nhttps://discord.com/channels/${guildId}/${channelId}/${messageId}",
	suggest_deny_command_error:
		"A sugestão não foi encontrada no canal do Discord!",

	// /suggest reply
	suggest_reply_not_admin: "Você não é administrador!",
	suggest_reply_not_good_channel:
		"Este comando precisa ser executado no canal do Módulo de Sugestões (<#${channel}>)!\nPor favor, verifique se o Módulo de Sugestões não está desativado!",
	suggest_replynot_found_db:
		"A sugestão não foi encontrada no meu banco de dados!",
	suggest_reply_already_replied: "Esta sugestão já foi respondida!",
	suggest_reply_embed_fields_to_put: "Resposta de ${authorUsername}",
	suggest_reply_command_work:
		"Você enviou uma resposta para a sugestão!\nhttps://discord.com/channels/${guildId}/${channelId}/${messageId}",
	suggest_reply_command_error:
		"A sugestão não foi encontrada no canal do Discord!",

	// /suggest delete
	suggest_delete_not_delete: "Você não é administrador!",
	suggest_delete_not_good_channel:
		"Este comando precisa ser executado no canal do Módulo de Sugestões (<#${channel}>)!\nPor favor, verifique se o Módulo de Sugestões não está desativado!",
	suggest_delete_not_found_db:
		"A sugestão não foi encontrada no meu banco de dados!",
	suggest_delete_command_work: "Você deletou a sugestão!",
	suggest_delete_command_error:
		"A sugestão não foi encontrada no canal do Discord!",

	// /suggest status
	suggest_not_staff: "Não tens permissão para gerir as sugestões.",
	suggest_status_pending: "Pendente",
	suggest_status_reviewing: "Em análise",
	suggest_status_accepted: "Aceite",
	suggest_status_planned: "Planeada",
	suggest_status_implemented: "Implementada",
	suggest_status_denied: "Recusada",
	suggest_notify_status:
		"<@${authorId}>, a tua sugestão está agora **${status}**.",
	suggest_notify_reply: "<@${authorId}>, o staff respondeu à tua sugestão.",
	suggest_button_reply: "Responder",
	suggest_modal_title: "Responder à sugestão",
	suggest_modal_label: "A tua mensagem",
	suggest_status_command_work:
		"A sugestão está agora **${status}**.\nhttps://discord.com/channels/${guildId}/${channelId}/${messageId}",

	// /suggest list
	suggest_list_title: "Sugestões",
	suggest_list_empty: "Nenhuma sugestão para mostrar.",
	suggest_list_footer: "${shownCount} de ${totalCount}",

	// /setsuggest staff-role
	setsuggest_staff_role_set:
		"${author}, o cargo de staff das sugestões é agora ${role}.",
	setsuggest_staff_role_removed:
		"${author}, o cargo de staff das sugestões foi removido.",

	// /setsuggest disable
	setsuggest_disable_not_admin: "Você não é administrador!",
	setsuggest_disable_pw_on: "${author}, você ativou o Módulo de Sugestões!",
	setsuggest_disable_pw_off:
		"${author}, você desativou o Módulo de Sugestões!",

	// /setsuggest channel
	setsuggest_channel_not_admin: "Você não é administrador!",
	setsuggest_channel_already_set_with_that:
		"${author}, o canal do Módulo de Sugestões já está definido como ${channel}!",
	setsuggest_channel_embed_title: "Módulo de Sugestões definido aqui!",
	setsuggest_channel_embed_desc:
		"Agora, todos os usuários que têm permissão para enviar mensagens aqui, podem sugerir apenas enviando uma mensagem!",
	setsuggest_channel_command_work:
		"${author}, você definiu o canal do Módulo de Sugestões para ${channel}!",

	// Comando de Segurança
	// /security

	// /security disable
	security_disable_not_admin: "Você não é administrador!",
	security_disable_pw_on: "${author}, você ativou o Módulo de Segurança!",
	security_disable_pw_off: "${author}, você desativou o Módulo de Segurança!",

	// /security role-to-give
	security_role_to_give_not_admin: "Você não é administrador!",
	security_role_to_give_command_work:
		"${author}, você definiu a função para ${role} no Módulo de Segurança!",

	// /security channel
	security_channel_not_admin: "Você não é administrador!",
	security_channel_command_work:
		"${author}, você definiu o canal para ${channel} no Módulo de Segurança!",

	// /security captcha-mode
	security_captcha_mode_channel:
		"${author}, os captchas agora são publicados no canal de verificação, visíveis para todos.",
	security_captcha_mode_thread:
		"${author}, cada novo membro recebe agora o seu captcha num tópico privado de ${channel}, apagado quando é resolvido ou falhado.",
	security_captcha_mode_no_channel:
		"Escolha primeiro o canal de verificação com `/security channel`.",
	security_captcha_mode_bot_missing_perms:
		"Não consigo abrir tópicos privados em ${channel}: falta-me ${permissions} lá.",
	security_captcha_mode_members_missing_perms:
		"Os novos membros ainda não vão conseguir responder: falta-lhes ${permissions} em ${channel}.",

	// /security captcha-timeout
	security_captcha_timeout_set:
		"${author}, os novos membros agora têm ${seconds} segundos para resolver o seu captcha.",
	security_captcha_timeout_invalid:
		"Escolhe quantos segundos dura o captcha, entre 30 e 600.",

	// Comando de Agenda
	// /schedule

	// /schedule
	schedule_menu_placeholder: "O que você quer fazer?",
	schedule_menu_choice_0: "Criar Agenda",
	schedule_menu_choice_1: "Deletar Agenda",
	schedule_menu_choice_2: "Deletar Todas as Agendas",
	schedule_menu_choice_3: "Listar Todas as Agendas",
	schedule_modal_title: "Gerenciador de Agenda",
	schedule_modal_fields_1_label: "Qual é o nome da Agenda?",
	schedule_modal_fields_2_label: "Qual é a descrição da Agenda?",
	schedule_modal_fields_3_label: "Daqui a quanto tempo? (6d, 2h, 10m, 10s)",
	schedule_modal_fields_3_placeholder: "2h, 1d, 30m",
	schedule_delete_placeholder: "Escolha o lembrete a apagar",
	schedule_delete_pick: "Escolha no menu abaixo o lembrete que quer apagar.",
	schedule_deleteall_ask:
		"Apagar todos os seus lembretes? Não dá para desfazer.",
	schedule_delete_not_found: "Não há AGENDA (${arg0}) para este membro!",
	schedule_delete_title_embed: "Deletando uma Agenda (${arg0})",
	schedule_delete_confirm: "Agenda deletada!",
	schedule_deleteall_title_embed: "Deletando todas as Agendas",
	schedule_deleteall_desc_embed: "Todas as suas Agendas foram deletadas!",
	schedule_deleteall_confirm: "Todas as suas agendas foram deletadas!",
	schedule_deleteall_cancel: "A ação `DELETE_ALL` foi cancelada!",
	schedule_list_not_schedule: "Não há AGENDA para este membro!",
	schedule_list_title_embed: "Listando todas as Agendas",
	schedule_list_fields_embed:
		"**Terminada em**: ${expiresAt}```${title}``````${description}```\n",
	schedule_list_content_message: "Esta é toda a sua lista de agendas!",
	schedule_create_title_embed: "Criando uma Agenda",
	schedule_create_not_number_time:
		"${author}, sua resposta (o tempo que você quer ser notificado sobre esta agenda) não é um número!",
	schedule_create_limit_reached:
		"${author}, já tens ${max} lembretes. Elimina um antes de criares outro.",
	schedule_create_embed_fields_name_confirm: "Data Notificada",
	schedule_create_embed_title_confirm: "Agenda #${scheduleCode} Criada!",
	schedule_create_confirm_msg:
		"${author}, sua agenda foi criada!\nCódigo: `${scheduleCode}`",

	// Comando PFPS
	// /pfps channel, /pfps config

	// /pfps config
	pfps_config_not_admin:
		":x: Você não tem Permissões de Administrador para executar este comando",
	pfps_config_command_action_on:
		"${author}, você configurou o Módulo PFPS para `Ligado`.\nSe o canal não existir, configure-o com o comando: **/pfps channel**.",
	pfps_config_command_action_off:
		"${author}, você configurou o Módulo PFPS para `Desligado`.",

	// /pfps channel
	pfps_channel_not_admin:
		":x: Você não tem Permissões de Administrador para executar este comando",
	pfps_channel_embed_title: "Módulo PFPS configurado aqui!",
	pfps_channel_embed_desc:
		"${author} configurou o módulo PFPS aqui!\nAgora, a cada 30 segundos, o iHorizon enviará um avatar de um usuário aleatório nesta guilda!\nFarei o meu melhor!",
	pfps_channel_command_work:
		"${author}, você configurou com sucesso o módulo PFPS para o canal ${channel}!",
	pfps_channel_command_error:
		"${author}, o comando retornou um erro. Por favor, verifique se o canal que você especificou existe e verifique se o Módulo PFPP foi habilitado!",

	// Protection Module
	// /protect, /allowlist add, /allowlist remove, /allowlist show

	// /protect panel
	authorization_actions_not_permited:
		"Apenas o dono do servidor pode editar a regra de autorização sobre o módulo de proteção!",
	authorization_actions_everyone: "Todos",
	authorization_actions_allowlist: "Membro(s) da lista de permissões",
	authorization_actions_nobody:
		"Ninguém. (Exceto o proprietário do servidor)",
	protect_panel_title: "Painel de controlo do Protect",
	protect_panel_desc:
		"Configura cada regra de proteção: ativa-a ou desativa-a, escolhe quem pode contorná-la e define a sanção aplicada ao membro responsável.",
	protect_panel_global_label: "Sanção global",
	protect_panel_global_hint: "Aplica-se a cada regra sem sanção própria",
	protect_panel_select_placeholder: "Seleciona uma regra para configurar",
	protect_panel_mode_placeholder: "Seleciona quem pode contornar esta regra",
	protect_panel_sanction_placeholder: "Seleciona a sanção a aplicar",
	protect_panel_bypass_label: "Contorno",
	protect_panel_sanction_label: "Sanção",
	protect_panel_rule_help:
		"Quando esta regra é acionada, a ação é automaticamente anulada e a sanção é aplicada ao membro responsável.",
	protect_panel_enable_button: "Ativar",
	protect_panel_disable_button: "Desativar",
	protect_panel_all_rules: "Todas as regras",
	protect_panel_all_rules_desc: "Alterar todas as regras de uma vez",
	protect_panel_all_status: "${enabledCount}/${ruleCount} regras ativadas",
	protect_panel_all_help:
		"A exceção e a sanção aplicam-se a todas as regras ativas de uma vez.",
	protect_panel_all_mixed: "Misto",
	protect_panel_enable_all_button: "Ativar todas",
	protect_panel_disable_all_button: "Desativar todas",
	protect_panel_all_mode_saved:
		"**${ruleCount}** regras deixam agora passar: **${mode}**.",
	protect_panel_all_sanction_saved:
		"A sanção de **${ruleCount}** regras é agora: **${sanction}**.",
	protect_panel_all_enabled: "**${ruleCount}** regras estão agora ativadas!",
	protect_panel_all_disabled:
		"**${ruleCount}** regras estão agora desativadas!",
	protect_panel_back_button: "Voltar",
	protect_panel_refresh_button: "Atualizar",
	protect_panel_close_button: "Fechar painel",
	protect_panel_rule_enabled: "A regra **${rule}** está agora ativada!",
	protect_panel_rule_disabled: "A regra **${rule}** está agora desativada!",
	protect_panel_mode_saved:
		"A regra **${rule}** é agora contornada por: **${mode}**.",
	protect_panel_sanction_saved:
		"A sanção de **${rule}** é agora: **${sanction}**.",
	protect_panel_global_saved: "A sanção global é agora: **${sanction}**.",
	protect_panel_api_error:
		"Não consegui aplicar esta alteração. Certifica-te de que tenho a permissão `Administrador` e tenta novamente.",
	protect_panel_sanction_global: "Valor global predefinido",
	protect_panel_sanction_cancel: "Só anular as ações",
	protect_panel_sanction_derank: "Anular + Derank",
	protect_panel_sanction_ban: "Anular + Ban",
	protect_panel_sanction_kick: "Anular + Kick",
	protect_panel_sanction_mute: "Anular + Mute (10 min)",
	protect_panel_group_server: "Servidor e webhooks",
	protect_panel_group_channels: "Canais",
	protect_panel_group_roles: "Papéis",
	protect_panel_group_members: "Membros",
	protect_panel_rule_webhook_name: "Webhooks",
	protect_panel_rule_updateguild_name: "Edições do servidor",
	protect_panel_rule_createchannel_name: "Criação de canais",
	protect_panel_rule_updatechannel_name: "Edições de canais",
	protect_panel_rule_deletechannel_name: "Eliminação de canais",
	protect_panel_rule_createrole_name: "Criação de papéis",
	protect_panel_rule_deleterole_name: "Eliminação de papéis",
	protect_panel_rule_updaterole_name: "Edições de papéis",
	protect_panel_rule_updatemember_name: "Edições de papéis de membros",
	protect_panel_rule_banmembers_name: "Banir membros",
	protect_panel_rule_kickmember_name: "Expulsar membros",
	protect_panel_rule_unbanmembers_name: "Desbanir membros",
	protect_panel_rule_add_admin_roles_name: "Concessão de papéis admin",
	// /allowlist show
	allowlist_show_not_permited:
		"Você não tem permissão para usar este comando! Você precisa estar na lista de permissões!",
	allowlist_show_embed_author: "Lista de Permissões",

	// /allowlist add
	allowlist_add_not_permited:
		"Você não está autorizado a usar este comando! Você deve estar na lista de permissões!",
	allowlist_add_not_owner:
		"Apenas o dono do servidor pode adicionar/remover usuários na lista de permissões!",
	allowlist_add_already_in:
		"O membro que você quer adicionar à lista de permissões já está nela!",
	allowlist_add_command_work:
		"${member} foi adicionado à lista de permissões!",

	// /allowlist delete
	allowlist_delete_not_permited:
		"Você não está autorizado a usar este comando! Você deve estar na lista de permissões!",
	allowlist_delete_not_owner:
		"Apenas o dono do servidor pode adicionar/remover usuários na lista de permissões!",
	allowlist_delete_member_unreachable:
		"O membro que você queria remover da lista de permissões está inacessível!",
	allowlist_delete_cant_remove_owner:
		"Não é possível remover o dono do servidor da lista de permissões!",
	allowlist_delete_isnt_in:
		"O membro que você quer remover da lista de permissões não está nela!",
	allowlist_delete_command_work:
		"${member} foi removido da lista de permissões!",

	// Custom Tag Module
	// /tag create, ... delete, ... edit, ... list, ... info

	tag_name: "Tag",
	tag_embed_created_at: "Criado em",
	tag_embed_last_update: "Última atualização",
	tag_embed_last_updated_by: "Última atualização por",

	// /tag create
	tag_create_not_permited:
		"Não tem permissão para criar uma tag.\nPrecisa de permissões de administrador ou estar na lista branca (`tag wlroles-create`).",
	tag_create_not_good_name:
		"O nome da tag não deve incluir espaços nem pontos e não deve exceder 16 caracteres.",
	tag_create_command_work: "A tag `${tag_name}` foi criada.",
	tag_create_already_exist: "A tag já existe.",
	tag_create_embed_doesnt_exist: "O embed não existe.",

	// /tag delete
	tag_no_one_found: "Não existem tags guardadas neste servidor!",
	tag_delete_dnt_exist: "A tag `${tag_name}` não existe.",
	tag_delete_command_ok: "A tag `${tag_name}` foi eliminada.",

	// /tag info
	tag_doesnt_exist: "A tag `${tag_name}` não existe!",

	// /tag wlcreate
	tag_wlcreate_embed_title: "Lista branca criar - Tags",
	tag_wlcreate_embed_desc:
		"Todos os cargos que têm permissão para criar tags.",

	// /tag wluse
	tag_wluse_embed_title: "Lista branca usar - Tags",
	tag_wluse_embed_desc: "Todos os cargos que têm permissão para usar tags.",

	// /tag list
	tag_list_no_anything: "Não existem tags guardadas neste servidor!",

	// /tag use
	tag_use_not_allowed:
		"Não tem permissão para usar a tag `${tag_name}`.\nPrecisa de permissões de administrador ou pode pedir ao proprietário da tag <@${createBy}> para o adicionar à lista branca (`tag wlroles-use`).",
	tag_use_empty: "A tag `${tag_name}` está vazia: não tem texto nem embed.",
	tag_use_command_work: "A tag `${tag_name}` foi enviada.",

	// /tag edit
	tag_edit_error_perm:
		"Para modificar a tag, precisas de permissões de administrador ou de ser o proprietário da tag.",
	tag_edit_command_ok:
		"O nome da tag atual foi modificado de **`${current_tag_name}`** para **`${new_tag_name}`**",

	// Módulo TempVoice
	// /text, /voice, /status, /staff

	// /voice interface set-text-channel
	tempvoice_if_text_not_admin:
		"<@${authorId}>, você não está autorizado a usar este comando!",
	tempvoice_if_text_desc_embed:
		"## Interface TempVoice\nEsta **interface** pode ser usada para gerenciar canais de voz temporários.\n",
	tempvoice_if_text_fields_value_limit: "${emoji_VC_Limit} **Mudar limite**",
	tempvoice_if_text_fields_value_name: "${emoji_VC_Name} **Mudar Nome**",
	tempvoice_if_text_fields_value_region:
		"${emoji_VC_Region} **Mudar Região**",
	tempvoice_if_text_fields_value_trust: "${emoji_VC_Trust} **Confiar**",
	tempvoice_if_text_fields_value_untrust:
		"${emoji_VC_Untrust} **Desconfiar**",
	tempvoice_if_text_fields_value_block: "${emoji_VC_Block} **Bloquear**",
	tempvoice_if_text_fields_value_unblock:
		"${emoji_VC_Unblock} **Desbloquear**",
	tempvoice_if_text_fields_value_claim: "${emoji_VC_Claim} **Reivindicar**",
	tempvoice_if_text_fields_value_privacy:
		"${emoji_VC_Privacy} **Privacidade**",
	tempvoice_if_text_fields_value_transfer:
		"${emoji_VC_Transfer} **Transferir**",
	tempvoice_if_text_fields_value_delete: "${emoji_VC_Delete} **Excluir**",

	// /voice interface set-voice-channel
	tempvoice_vc_not_admin:
		"<@${authorId}>, você não está autorizado a usar este comando!",

	// /voice interface set-staff-role
	tempvoice_staff_not_admin:
		"<@${authorId}>, você não está autorizado a usar este comando!",
	tempvoice_staff_desc_embed:
		"## Função da Equipa TempVoice\nOs cargos aqui agora podem entrar no canal e moderar!\n",

	// Módulo Confession
	// /cooldown, /disable, /channel

	// /confession channel
	confession_channel_command_work:
		"O painel de confissões foi enviado para ${channel}",
	confession_channel_log_embed_title:
		"Configurar Canal do Módulo de Confissão",
	confession_channel_log_embed_desc:
		"${author} configurou o canal para ${channel}",

	// /confession cooldown
	confession_coolodwn_command_work:
		"${author}, o tempo de cooldown da Confissão agora é de **${time}**!",
	confession_cooldown_log_embed_title:
		"Configurar Cooldown do Módulo de Confissão",
	confession_cooldown_log_embed_desc:
		"${author} configurou o tempo de espera para `${time}`",

	// /confession disable
	confession_disable_command_work_on:
		"O módulo de confissão está agora ativado.",
	confession_disable_command_work_off:
		"O módulo de confissão está agora desativado.",
	confession_log_embed_title_on_enable: "Ativar/Desativar Confissão",
	confession_log_embed_desc_on_enable:
		"${author} ativou o Módulo de Confissão!",
	confession_log_embed_desc_on_disabled:
		"${author} desativou o Módulo de Confissão!",

	// /confession delete
	confession_sent_confirmation:
		"${emoji_Confession_Sent} A tua confissão **#${code}** foi publicada.",
	confession_not_found:
		"Nenhuma confissão encontrada com o código **#${code}**.",
	confession_delete_command_work: "A confissão **#${code}** foi eliminada.",
	confession_delete_log_embed_title: "Confissão eliminada",
	confession_delete_log_embed_desc:
		"${author} eliminou a confissão **#${code}**",

	// /confession ban
	confession_ban_command_work:
		"O autor da confissão **#${code}** já não pode confessar neste servidor.",
	confession_ban_already: "O autor da confissão **#${code}** já está banido.",
	confession_ban_author_expired:
		"Esta confissão é demasiado antiga: o autor é esquecido após 90 dias.",
	confession_ban_log_embed_title: "Autor de confissão banido",
	confession_ban_log_embed_desc:
		"${author} baniu o autor da confissão **#${code}**",
	confession_banned_error:
		"Estás banido do módulo de confissões neste servidor.",

	// /confession unban
	confession_unban_command_work:
		"O banimento ligado à confissão **#${code}** foi levantado.",
	confession_unban_not_found:
		"Nenhum banimento está ligado à confissão **#${code}**.",
	confession_unban_log_embed_title: "Autor de confissão desbanido",
	confession_unban_log_embed_desc:
		"${author} levantou o banimento ligado à confissão **#${code}**",

	// /confession thread
	confession_thread_enabled:
		"A partir de agora, quando alguém confessar, crio uma discussão abaixo do embed.",
	confession_thread_disabled: "Não crio uma discussão abaixo do embed.",

	// Módulo AntiSpam
	// /antispam manage

	// /antispam manage
	antispam_manage_embed_title: "Configurações do Módulo AntiSpam",
	antispam_manage_choices_1_label: "Ativar módulo",
	antispam_manage_choices_1_desc: "Ativar ou desativar o módulo antispam",
	antispam_manage_choices_2_label: "Ignorar Bots",
	antispam_manage_choices_2_desc: "Ignorar spam de bots no servidor",
	antispam_manage_choices_3_label: "Tipo de punição",
	antispam_manage_choices_3_desc:
		"Qual tipo de sanção será aplicada ao usuário",
	antispam_manage_choices_4_label: "Tempo de punição",
	antispam_manage_choices_4_desc: "Quanto tempo a sanção dura",
	antispam_manage_choices_5_label: "Multiplicador de tempo de punição",
	antispam_manage_choices_5_desc:
		"Se a duração da sanção é multiplicada para cada punição",
	antispam_manage_choices_6_label: "Remover mensagens",
	antispam_manage_choices_6_desc: "Deletar a mensagem de spam",
	antispam_manage_choices_7_label: "Intervalo máximo de mensagens",
	antispam_manage_choices_7_desc:
		"Intervalo máximo entre mensagens para considerar como spam",
	antispam_manage_choices_8_label: "Máximo de mensagens duplicadas",
	antispam_manage_choices_8_desc:
		"Quantidade máxima de mensagens duplicadas antes da sanção",
	antispam_manage_choices_9_label: "Intervalo máximo de duplicatas",
	antispam_manage_choices_9_desc:
		"O intervalo entre mensagens duplicadas para sinalizar o usuário",
	antispam_manage_choices_10_label: "Máximo de mensagens semelhantes",
	antispam_manage_choices_10_desc:
		"Quantidade máxima de mensagens semelhantes antes da sanção",
	antispam_manage_choices_12_label: "Limite antes da punição",
	antispam_manage_choices_12_desc: "O limite máximo antes da punição",
	antispam_manage_select_menu_punish_mute_label: "Silenciar Membros",
	antispam_manage_modal_title: "Modal AntiSpam",
	antispam_manage_button_label: "Salvar configuração",
	antispam_manage_preset_level1_name: "Modo Relaxado",
	antispam_manage_preset_level2_name: "Modo Guardião",
	antispam_manage_preset_level3_name: "Modo de Proteção Extrema",
	antispam_manage_button_preset_label: "Carregar predefinição",
	antispam_manage_selectstring_preset_label: "Configurações predefinidas",

	// /antispam bypass-roles
	antispan_bypassroles_embed_desc:
		"Todos os papéis abaixo podem ignorar o módulo antispam",

	// /antispam bypass-roles
	antispam_manage_ignored_channels_label: "Canais ignorados",
	antispam_ignorechannels_embed_desc:
		"Todas as mensagens enviadas em um dos canais abaixo podem ignorar o módulo antispam.",

	// Stats Module
	// /stats ustats

	// /stats ustats
	header_h1_value: "Estatísticas de mensagens de {author_username}",
	messages_word: "Mensagens",
	minutes_word: "Minutos",
	voice_activity: "Atividade de voz",
	top_voice: "Principais canais de voz",
	top_message: "Principais canais de mensagens",
	var_members: "membro(s)",

	// Starboard Module
	// lazy

	// /starboard channel
	starboard_channel_command_ok:
		"${emoji_Yes} | **O canal do Starboard foi definido como: ${channel}**. Agora, quando os membros do servidor reagirem com '⭐' e o limite de **`${threshold}`** for ultrapassado, a mensagem será enviada para ${channel}!",

	// /starboard config
	starboard_config_command_ok:
		"${emoji_Yes} | **O módulo Starboard está agora ${action}**",

	// /starboard threshold
	starboard_threshold_command_ok:
		"${emoji_Yes} | Quando os membros do servidor reagirem com '⭐' e o limite de **`${amount}`** for ultrapassado, a mensagem será enviada para o canal especificado!",

	// /starboard create-thread
	starboard_create_thread_command_ok:
		"${emoji_Yes} | Quando os membros do servidor reagirem com '⭐' e o limite de **`${amount}`** for ultrapassado, a mensagem será enviada para o canal especificado **`${action}`**",
	starboard_create_thread_yes: "e será criado um tópico de discussão",
	starboard_create_thread_no: "e não será criado nenhum tópico de discussão",

	// /skullboard channel
	skullboard_channel_command_ok:
		"${emoji_Yes} | **O canal Skullboard agora está definido como: ${channel}**. Agora, quando os membros do servidor reagirem com '💀' às mensagens e o limite de **`${threshold}`** for ultrapassado, a mensagem será enviada para ${channel}!",

	// /skullboard config
	skullboard_config_command_ok:
		"${emoji_Yes} | **O módulo Skullboard agora está ${action}**",

	// /skullboard threshold
	skullboard_threshold_command_ok:
		"${emoji_Yes} | Agora, quando os membros do servidor reagirem com '💀' às mensagens e o limite de **`${amount}`** for ultrapassado, a mensagem será enviada para o canal especificado!",

	// /skullboard create-thread
	skullboard_create_thread_command_ok:
		"${emoji_Yes} | Agora, quando os membros do servidor reagirem com '💀' às mensagens e o limite de **`${amount}`** for ultrapassado, a mensagem será enviada para o canal específico **`${action}`**",

	// Módulo de Notificação
	// autor da notificação, configuração da notificação

	// /notifier author add
	notifier_author_add_author_doesnt_exist:
		"O autor não existe. Por favor, verifique o ID.",

	// /notifier config channel
	notifier_config_channel_logsEmbed_title: "Módulo de Canal de Notificação",
	notifier_config_channel_logsEmbed_desc:
		"<@${authorId}> configurou o módulo de Canal de Notificação para ${channel}",
	notifier_config_message_command_ok:
		"Agora, quando um Streamer/Youtuber/Twitcher publicar um vídeo, enviarei uma mensagem em ${channel}",

	// /notifier config message
	notifier_config_message_helpEmbed_title:
		"Mensagem de Notificação Personalizada",
	notifier_config_message_helpEmbed_desc:
		"{artistAuthor} => O nome de usuário do Streamer/Youtuber\n{artistLink} => O link do canal do Streamer/Youtuber\n{mediaURL} => A URL do vídeo do Streamer/Youtuber",
	notifier_config_message_embed_fields_notifyMessage:
		"Mensagem de Notificação",
	notifier_config_message_awaiting_response:
		"Escreva a mensagem de notificação.",
	notifier_config_message_command_work_on_enable:
		"${emoji_GreenTick} | Mensagem de notificação definida com sucesso.",

	// Módulo de Blogger

	blogger_generateBlogsEmbed_embed_desc:
		"Lista de feeds RSS configurados:\n\n",
	blogger_generateBlogsEmbed_embed_title: "📰 Configuração de Blogs RSS",
	blogger_generateConfigurationEmbed_embed_title:
		"📰 Configuração do Blogger",
	blogger_no_rss: "Nenhum feed RSS configurado.",
	blogger_generateConfigurationEmbed_embed_fields_1_name: "Estado",
	blogger_generateConfigurationEmbed_embed_fields_2_name: "Total de Blogs",
	blogger_unknown_blog: "Blog desconhecido",
	blogger_on_new_article_default_message:
		"📰 Novo artigo publicado!\n**{articleTitle}** por {articleAuthor}\n{articleLink}",
	blogger_config_status_enabled:
		"✅ O módulo Blogger foi **ativado**. Os feeds RSS serão monitorizados.",
	blogger_config_status_disabled:
		"❌ O módulo Blogger foi **desativado**. Os feeds RSS não serão monitorizados.",
	blogger_config_message_helpEmbed_desc:
		"{articleTitle} => O título do artigo\n{articleAuthor} => O autor do artigo\n{articleLink} => O link do artigo\n{blogName} => O nome do blog",
	blogger_read_article: "Ler artigo",
	blogger_blog_add_invalid_channel:
		"Tipo de canal inválido. Por favor, seleciona um canal de texto.",
	blogger_blog_add_success:
		"✅ O feed RSS **${validationName}** foi adicionado! As notificações serão enviadas para ${channel} (ID: `${blogId}`)",
	blogger_blog_add_invalid_rss:
		"❌ O feed RSS fornecido é inválido ou inacessível. Verifica o URL e tenta novamente.",
	blogger_blog_remove_success:
		"✅ O feed RSS com o ID `${blogId}` foi removido.",
	blogger_blog_remove_not_found: "❌ Nenhum feed RSS encontrado com esse ID.",
	lastfm_module_not_configured:
		"${emoji_No} | O módulo Last.fm não está configurado no bot. Define `LASTFM_API_KEY` e `LASTFM_SHARED_SECRET` no `.env` do bot.",
	lastfm_config_login_required:
		"${emoji_No} | Tens de usar `/lastfm login` antes de ativar o módulo.",
	lastfm_config_enabled:
		"${emoji_Yes} | O scrobbling do Last.fm está agora ativado para a tua conta.",
	lastfm_config_disabled:
		"${emoji_Yes} | O scrobbling do Last.fm está agora desativado para a tua conta.",
	lastfm_login_invalid_session:
		"${emoji_No} | O Last.fm não devolveu uma sessão válida.",
	lastfm_login_success:
		"${emoji_Yes} | A tua conta Last.fm `${username}` está agora ligada e o scrobbling foi ativado.",
	lastfm_card_title: "${emoji_LastFM_Logo} Last.fm · ${user}",
	lastfm_status_not_linked:
		"Ainda não há nenhuma conta do Last.fm ligada. Liga a tua com `/lastfm login`: cada música que ouvires com o iHorizon num canal de voz será registada no teu perfil.",
	lastfm_status_now_title: "### ${emoji_Player_Listening} A ouvir",
	lastfm_track_line: "${title} — ${artist}",
	lastfm_status_now_scrobbled: "Registado no teu perfil.",
	lastfm_status_now_short: "Menos de 30 segundos: o Last.fm não o aceita.",
	lastfm_status_now_paused: "Em pausa: o scrobble espera pela música.",
	lastfm_status_now_pending: "Registado ${when}, se continuares a ouvir.",
	lastfm_field_account: "Conta",
	lastfm_field_scrobbling: "Scrobbling",
	lastfm_scrobbling_on: "${emoji_Yes} ativo",
	lastfm_scrobbling_off: "${emoji_No} desativado",
	lastfm_field_scrobbles: "Scrobbles",
	lastfm_field_linked: "Ligada",
	lastfm_status_how:
		"As músicas que ouves com o iHorizon vão para o teu perfil depois de ouvires metade (4 minutos no máximo), a partir de 30 segundos.",
	lastfm_button_profile: "Perfil do Last.fm",
	lastfm_period_7day: "últimos 7 dias",
	lastfm_period_1month: "último mês",
	lastfm_period_3month: "últimos 3 meses",
	lastfm_period_6month: "últimos 6 meses",
	lastfm_period_12month: "último ano",
	lastfm_period_overall: "desde sempre",
	lastfm_overview_title: "${emoji_LastFM_Logo} ${name}",
	lastfm_overview_subtitle: "${user} · ${account}",
	lastfm_overview_country: "${emoji_LastFM_Country} ${country}",
	lastfm_overview_since: "a registar desde ${date}",
	lastfm_field_artists: "Artistas",
	lastfm_field_albums: "Álbuns",
	lastfm_field_tracks: "Músicas",
	lastfm_overview_recent: "### ${emoji_LastFM_Recent} Últimas músicas",
	lastfm_overview_now: "### ${emoji_Player_Listening} A tocar agora",
	lastfm_overview_private: "Oculto no Last.fm.",
	lastfm_overview_empty: "Ainda nada.",
	lastfm_overview_top_artists: "### ${emoji_Micro} Top artistas · ${period}",
	lastfm_overview_top_tracks:
		"### ${emoji_Player_Playlist} Top músicas · ${period}",
	lastfm_overview_top_albums:
		"### ${emoji_LastFM_Album} Top álbuns · ${period}",
	lastfm_overview_plays: "${count} reproduções",
	lastfm_overview_not_linked:
		"${user} ainda não ligou uma conta do Last.fm (`/lastfm login`).",
	lastfm_overview_unavailable:
		"${emoji_No} O Last.fm não respondeu: tenta de novo daqui a pouco.",
	lastfm_api_error_login:
		"${emoji_No} | Não foi possível ligar ao Last.fm: ${error}",
	lastfm_api_error_nowplaying:
		"${emoji_No} | Não foi possível notificar o Now Playing ao Last.fm: ${error}",
	lastfm_api_error_scrobble:
		"${emoji_No} | Não foi possível fazer scrobble desta faixa: ${error}",
	lastfm_api_error_unknown: "erro desconhecido",

	// Módulo AuthRestore
	// função, configurar, excluir, obter, adesão forçada

	rc_key_doesnt_exist:
		"${emoji_No} O módulo AuthRestore com a chave: **${secretCode}** não existe!",
	rc_verify: "Verificar",
	rc_card_title: "AuthRestore",
	rc_card_tab_overview: "Resumo",
	rc_card_tab_members: "Membros",
	rc_card_tab_stats: "Estatísticas",
	rc_card_role: "**Cargo após a verificação**: ${role}",
	rc_card_members:
		"**Membros verificados**: ${memberCount} (${hereCount} no servidor)",
	rc_card_key_uses: "**Utilizações da chave**: ${useCount}",
	rc_card_created: "**Criado** ${date} por ${author}",
	rc_card_last: "**Última verificação**: ${date}",
	rc_card_key_note:
		"Guarda a tua chave em privado: quem a tiver pode ver os teus membros verificados e levá-los para o seu próprio servidor.",
	rc_card_members_empty: "Ainda ninguém se verificou.",
	rc_card_member_verified: "verificado ${date}",
	rc_card_stats_failed:
		"Não foi possível desenhar as estatísticas. Tenta novamente daqui a pouco.",
	rc_stats_last_30_days: "Últimos 30 dias",
	rc_stats_here: "No servidor",
	rc_card_role_title: "Cargo atualizado",
	rc_card_role_changed:
		"Os membros que se verificarem a partir de agora recebem ${role}. Os já verificados mantêm o seu cargo.",
	rc_card_forcejoin_text:
		"Adiciona todos os membros verificados que ainda não estão neste servidor. Depois, a tua chave atual é substituída por uma nova, enviada em privado.",
	rc_card_forcejoin_todo: "**Por adicionar**: ${addCount}",
	rc_card_forcejoin_added: "**Adicionados**: ${addedCount} / ${addCount}",
	rc_card_forcejoin_running: "A adicionar os membros…",
	rc_card_forcejoin_done:
		"Concluído: os membros contados abaixo foram adicionados.",
	rc_card_ready_title: "O AuthRestore está pronto",
	rc_card_ready_text:
		"Os membros que clicarem em **${verify}** em ${msgLink} e iniciarem sessão com o Discord ficam guardados e recebem ${role}. Com a tua chave, `/authrestore force-join` trá-los de volta a um servidor.",
	rc_card_key: "**A tua chave**: ||${secretCode}||",
	rc_img_created: "criado a ${date} por ${author}",
	rc_img_role: "Cargo: ${role}",
	rc_img_trend: "face aos 30 dias anteriores",
	rc_img_summary: "${totalCount} no total · pico de ${peakCount} a ${date}",
	rc_img_empty: "Nenhuma verificação nos últimos 30 dias",
	rc_img_last: "Última ${date}",
	rc_img_others: "Outras",
	rc_img_average: "${average} por dia em média",
	rc_img_since: "desde ${date}",

	// /verify
	verify_panel_title: "Verificação",
	verify_panel_desc:
		"Damos-te as boas-vindas a **${guild}**! Verifica a tua conta para teres acesso: carrega no botão e inicia sessão com o Discord.",
	verify_panel_privacy:
		"O teu endereço IP nunca é guardado: só uma impressão digital segura da tua ligação, ilegível e associada a este servidor, guardada durante ${dayCount} dias para detetar contas alternativas.",
	verify_panel_button: "Verificar",
	verify_panel_sent:
		"${emoji_Yes} A mensagem com o botão Verificar está em ${channel}.",
	verify_panel_missing: "Ainda não publicada",
	verify_error_no_site:
		"${emoji_No} Este bot não tem página de verificação: define `VERIFY_URL` no seu `.env`.",
	verify_error_channel:
		"${emoji_No} Não consigo publicar nesse canal: verifica as minhas permissões lá.",
	verify_error_not_setup:
		"Escolhe primeiro o cargo de verificado e ativa a verificação com `/verify panel`.",
	verify_setup_title: "Verificação contra contas alternativas",
	verify_setup_on:
		"Ativada: os novos membros verificam-se com o botão do painel.",
	verify_setup_off:
		"Desativada: o botão do painel indica-o e ninguém é verificado.",
	verify_setup_role_unmanageable:
		"${emoji_No} Não consigo dar esse cargo: escolhe um cargo abaixo do meu que nenhuma integração gira.",
	verify_field_role: "Cargo de verificado",
	verify_field_remove_role: "Cargo retirado",
	verify_field_log: "Canal de registos",
	verify_field_alt: "Conta alternativa",
	verify_field_evasion: "Evasão de banimento",
	verify_field_retention: "Impressões guardadas",
	verify_field_authrestore: "Guardado para o AuthRestore",
	verify_field_panel: "Mensagem de verificação",
	verify_retention_value: "${dayCount} dias",
	verify_action_allow: "Deixado entrar, com registo",
	verify_action_hold: "Retido para a staff",
	verify_action_kick: "Expulso",
	verify_action_ban: "Banido",
	verify_log_title_verified: "Membro verificado",
	verify_log_title_alt: "Possível conta alternativa",
	verify_log_title_evasion: "Evasão de banimento",
	verify_log_title_approved: "Membro verificado (já aprovado antes)",
	verify_log_member: "${member} (`${username}`, `${memberId}`)",
	verify_log_created: "Conta criada",
	verify_log_outcome: "Resultado",
	verify_log_authrestore: "AuthRestore",
	verify_log_authrestore_saved: "Guardado",
	verify_log_matches: "Mesma ligação que",
	verify_log_banned: "banido",
	verify_log_more: "e mais ${accountCount}",
	verify_log_decided_by: "Decidido por ${author}",
	verify_outcome_verified: "Verificado, cargo atribuído",
	verify_outcome_held: "Retido: à espera da staff",
	verify_outcome_kicked: "Expulso",
	verify_outcome_banned: "Banido",
	verify_outcome_not_member: "Não está no servidor",
	verify_outcome_disabled: "Verificação desativada",
	verify_outcome_bot: "Um bot",
	verify_outcome_approved: "Aprovado pela staff",
	verify_outcome_kicked_by_staff: "Expulso pela staff",
	verify_outcome_banned_by_staff: "Banido pela staff",
	verify_button_approve: "Aprovar",
	verify_button_kick: "Expulsar",
	verify_button_ban: "Banir",
	verify_decide_forbidden:
		"${emoji_No} Não tens permissão para isso, ou este membro está acima de ti.",
	verify_decide_failed:
		"${emoji_No} Não consegui fazê-lo: verifica as minhas permissões e a posição do meu cargo.",
	verify_reason_verified:
		"Verificação contra contas alternativas: verificado",
	verify_reason_approved:
		"Verificação contra contas alternativas: aprovado pela staff",
	verify_reason_alt:
		"Verificação contra contas alternativas: conta alternativa",
	verify_reason_evasion:
		"Verificação contra contas alternativas: evasão de banimento",
	verify_approve_done: "${emoji_Yes} ${member} foi aprovado e verificado.",
	verify_approve_unknown:
		"${emoji_No} Este membro nunca se verificou neste servidor.",
	verify_forget_done:
		"${emoji_Yes} Tudo o que a verificação guardava sobre ${member} foi apagado.",
	verify_forget_none: "Não há nada guardado sobre ${member}.",
	verify_info_title: "Verificação de ${username}",
	verify_info_none:
		"${member} nunca se verificou neste servidor (ou os seus dados foram apagados).",
	verify_info_status: "Estado",
	verify_info_at: "Última verificação",
	verify_info_approved_by: "Aprovado por",
	verify_info_no_match: "Nenhuma outra conta partilha a sua ligação.",
	verify_status_verified: "Verificado",
	verify_status_alt: "Possível conta alternativa",
	verify_status_evasion: "Evasão de banimento",
	verify_status_approved: "Aprovado pela staff",
	verify_log_title_network: "Verificação a partir de uma rede partilhada",
	verify_log_network: "Rede",
	verify_network_tor: "Tor",
	verify_network_vpn: "VPN",
	verify_network_relay: "iCloud Private Relay",
	verify_network_hosting: "Empresa de alojamento (VPN ou proxy)",
	verify_outcome_vpn: "Recusado: VPN ou proxy, pedido para o desligar",
	verify_field_vpn: "VPN, Tor ou proxy",
	verify_action_refuse: "Recusado (pedido para o desligar)",
	verify_dm_approved_title: "Estás verificado",
	verify_dm_approved_desc:
		"A staff de **${guild}** aprovou a tua verificação: já tens acesso ao servidor.",
	verify_dm_refused_title: "Verificação recusada",
	verify_dm_kicked_desc:
		"A staff de **${guild}** recusou a tua verificação e expulsou-te do servidor.",
	verify_dm_banned_desc:
		"A staff de **${guild}** recusou a tua verificação e baniu-te do servidor.",
	verify_dm_open: "Abrir o servidor",
	verify_field_dm: "MP após uma decisão",
	verify_setup_authrestore_missing:
		"O AuthRestore ainda não está configurado neste servidor: cria-o com `/authrestore set`. Até lá, os membros verificados não são guardados nele.",
	verify_authrestore_on: "Sim: cada membro verificado é guardado",
	verify_authrestore_not_setup:
		"Ativado, mas o AuthRestore não está configurado (`/authrestore set`)",
	verify_outcome_no_role: "Verificado, mas não consegui dar o cargo",
	verify_role_missing:
		"O cargo de verificado já não existe: escolhe outro com `/verify panel`.",
	verify_role_permission:
		"Não tenho a permissão **Gerir cargos**: sem ela não posso dar ${role}.",
	verify_role_position:
		"${role} está ao mesmo nível ou acima do meu cargo mais alto: em Definições do servidor › Cargos, põe o meu cargo acima.",
	verify_role_failed:
		"O Discord não me deixou dar ${role}. Tenta de novo daqui a pouco.",
	verify_role_then_approve:
		"Depois de corrigido, carrega em **Aprovar**: o membro recebe o cargo sem se verificar outra vez.",
	verify_setup_same_role:
		"O cargo a dar e o cargo a retirar não podem ser o mesmo.",
	verify_cfg_role_none: "Ainda não escolhido",
	verify_cfg_pick_role: "Escolhe um cargo",
	verify_cfg_pick_channel: "Escolhe um canal",
	verify_cfg_expired: "Painel fechado: usa `/verify panel` outra vez",
	verify_cfg_turn_on: "Ativar",
	verify_cfg_turn_off: "Desativar",
	verify_cfg_repost: "Publicar a mensagem de novo",
	verify_cfg_open_page: "Abrir a página",
	verify_cfg_saved: "Guardado.",
	verify_cfg_need_role: "Escolhe primeiro o cargo de verificado.",
	verify_cfg_log_title: "Definições da verificação",
	verify_cfg_log_desc: "${author} alterou: **${setting}**",
	verify_role_dangerous:
		"${role} tem permissões de moderação: cada membro verificado ficaria com elas. Escolhe outro cargo ou retira-lhe essas permissões.",
	verify_cfg_help_role:
		"Dado aos membros depois de verificados. Tem de estar abaixo do meu cargo e não ter permissões de moderação.",
	verify_cfg_help_remove_role:
		"Retirado aos membros depois de verificados, por exemplo um cargo «Não verificado». Opcional: deixa vazio para nenhum.",
	verify_cfg_help_log:
		"Cada verificação é publicada aqui, com botões para a equipa nos membros retidos. Deixa vazio para nenhum.",
	verify_cfg_help_panel:
		"Canal da mensagem com o botão **Verificar**. Ao escolher um, é publicada lá e a antiga é apagada.",
	verify_cfg_help_alt:
		"O que acontece a um membro que partilha a ligação com outra conta do servidor.",
	verify_cfg_help_evasion:
		"O que acontece a um membro que partilha a ligação com uma conta banida.",
	verify_cfg_help_vpn:
		"O que acontece a um membro que se verifica através de uma VPN, Tor ou um proxy.",
	verify_cfg_help_retention:
		"Durante quanto tempo se guardam as impressões de ligação. Depois apagam-se sozinhas.",
	verify_cfg_help_dm:
		"Se um membro retido recebe uma MD quando a equipa o aprova, expulsa ou bane.",
	verify_cfg_help_authrestore:
		"Cada membro verificado também é guardado para o AuthRestore, para que o servidor o possa trazer de volta. Cria-o primeiro com `/authrestore set`.",
	verify_pending_title: "Membros à espera de uma decisão",
	verify_pending_count:
		"Membros retidos para a staff: ${memberCount}, os mais recentes primeiro.",
	verify_pending_empty: "${emoji_Yes} Ninguém está à espera de uma decisão.",
	verify_pending_since: "retido ${time}",
	verify_pending_matches: "contas na mesma ligação: ${accountCount}",
	verify_pending_left: "saiu do servidor",
	verify_pending_pick: "Escolhe um membro para decidir",
	verify_pending_back: "Voltar à lista",
	verify_pending_expired: "Lista fechada: usa `/verify pending` outra vez",
	verify_hold_alt: "Possível conta alternativa",
	verify_hold_evasion: "Evasão de banimento",
	verify_hold_role: "Não foi possível atribuir o cargo",
	verify_hold_network: "Rede partilhada (VPN, Tor, proxy)",
	verify_hold_action_failed: "A expulsão ou o banimento automático falhou",
	verify_info_held: "À espera de uma decisão",
	verify_info_held_value: "${reason}, desde ${time}",
	verify_decide_role_above:
		"${emoji_No} ${role} está ao nível do teu cargo mais alto ou acima: não o podes atribuir.",
	verify_decide_remove_role_above:
		"${emoji_No} ${role} está ao nível do teu cargo mais alto ou acima: não o podes retirar.",
	verify_decide_left:
		"${emoji_No} Este membro saiu do servidor: já não há nada para decidir.",
	verify_decide_not_held:
		"${emoji_No} Este membro não está à espera de uma decisão.",
	verify_decide_already: "Já foi tomada uma decisão sobre este membro.",
	verify_decide_busy:
		"${emoji_No} Alguém já está a decidir sobre este membro. Tenta outra vez daqui a pouco.",
	verify_decide_log_title: "Decisão de verificação",
	verify_decide_log_desc:
		"${author} decidiu sobre ${member}: **${decision}**",
	verify_reason_network:
		"Verificação contra contas alternativas: rede partilhada (VPN, Tor, proxy)",
	verify_reason_refused:
		"Verificação contra contas alternativas: recusado pela staff",
	verify_setup_no_log:
		"${emoji_Warning_Icon} Nenhum canal de registos: os membros retidos esperam em `/verify pending` e no dashboard, mas ninguém é avisado.",
	verify_setup_log_broken:
		"${emoji_Warning_Icon} Não consigo publicar em ${channel}: foi apagado, ou não o consigo ver, enviar mensagens ou incorporar links lá. Os membros retidos continuam à espera em `/verify pending`.",

	// /authrestore função

	// /authrestore configurar
	rc_command_ok_dm:
		"# Código AuthRestore para ${guildName}\n```${secretCode}```",
	rc_command_dm_failed:
		"Tentei enviar o código por DM, mas seus DMs estão bloqueados :/",
	rc_command_dm_ok:
		"Caso não tenha percebido, enviei o código em uma mensagem privada!",
	rc_command_horizongw_down: "Erro: HorizonGateway pode estar offline",

	// /authrestore excluir
	rc_delete_config_not_found:
		"A configuração do módulo neste servidor não foi encontrada!",
	rc_delete_command_ok:
		'${author}, acabaste de remover o botão "AuthRestore": os membros já não se podem verificar a partir dele. A tua chave e os membros já verificados mantêm-se, por isso ainda os podes trazer de volta com `/authrestore force-join`.',

	// /authrestore obter

	// /authrestore adesão forçada
	rc_forceJoin_embed_title: "AuthRestore - Adesão Forçada",
	rc_forceJoin_ws_end_renew_msg:
		"# LEIA ATENTAMENTE\nESTE É O CÓDIGO PRIVADO QUE NÃO DEVE SER DIVULGADO. ALGUÉM COM ESTE CÓDIGO PODE EXCLUIR OU ADICIONAR MEMBROS AO SERVIDOR... GUARDE-O EM SEGURANÇA. iHorizon NÃO FORNECERÁ ESTE CÓDIGO NOVAMENTE:\n```${value2}```",

	// Categoria Miscelânea
	// manipulação de mídia

	// cooldown de mídia
	media_gen_cooldown:
		"Você precisa esperar `1 minuto e 30 segundos` entre cada geração de mídia!",
	media_gen_error_args: "Por favor, forneça dois URLs de imagens válidos.",

	// pt-PT.yml (Portuguese - Portugal)
	batch_ban_process:
		"🔄 Banindo ${memberUsername} em ${guildCount} servidores...",
	batch_unban_process: "🔄 Desbanindo ${bannedMemberCount} membros...",
	batch_unblacklist_process:
		"🔄 Removendo ${bannedMemberUsername} da lista negra em ${guildObjectCount} servidores...",
	unbanall_undo_command_err:
		"Não há membros para voltar a banir. Use primeiro o comando para desbanir todos.",

	// -----------------------------/ \-----------------------------
	// Eventos do Módulo de Confissões
	confession_module_modal_title: "Enviar uma confissão",
	confession_module_modal_components1_label: "O que você quer confessar?",
	confession_module_modal_components1_placeholder:
		"Escreva sua confissão aqui...",
	confession_module_modal_components2_label: "É privado?",

	// Eventos do Player de Música
	even_mp_playerStart_tip:
		"> ${emoji_LastFM_Logo} Sabia que pode fazer scrobble da sua música com `/lastfm` no iHorizon ? ${emoji_Sunglass}",
	event_mp_audioTrackAdd:
		"${emoji_Player_Queue_Add} - ${trackTitle} foi adicionada à fila!",
	event_mp_playerError:
		"Estou tendo problemas para conectar => ${errorMessage}",
	event_mp_error:
		"Houve um problema com a fila de músicas => ${errorMessage}",
	event_mp_emptyChannel:
		"${emoji_No} | Ninguém está no canal de voz, saindo...",
	event_mp_playerSkip: "${emoji_Music_Icon} - Pulando **${trackTitle}**!",
	event_mp_emptyQueue:
		"${emoji_Warning_Icon} - A música parou pois não há mais músicas na fila!",

	// Eventos de Criação de Canal
	event_channel_create_message_embed_title:
		"Configuração concluída com sucesso!",
	event_channel_create_message_embed_description:
		"O bot foi configurado perfeitamente. Você não precisa fazer mais nada (zen).\n\nTodos os registros de moderação relacionados ao iHorizon serão exibidos aqui",

	// Eventos de Mensagem de Boas-vindas
	event_welcomer_inviter:
		"{memberMention} (conta criada em {accountCreationTimestamp}) entrou no servidor. Eles foram convidados por **{inviterUsername}** (**{invitesCount}** convites), agora somos {memberCount} em {guildName}",
	event_welcomer_default:
		"{memberMention} (conta criada em {accountCreationTimestamp}) entrou no servidor. Agora somos {memberCount} em {guildName}",
	event_welcomer_oauth:
		"{memberMention} (conta criada em {accountCreationTimestamp}) entrou através do **iHorizon** ({inviterUsername}), agora somos {memberCount} em {guildName}",
	welcomer_oauth_dashboard: "o painel",
	welcomer_oauth_authrestore: "AuthRestore",
	welcomer_oauth_verify: "a verificação",

	// Eventos de Mensagem de Despedida
	event_goodbye_inviter:
		"`{memberUsername}` (conta criada em {accountCreationTimestamp}) saiu do servidor. Eles foram convidados por **{inviterUsername}** (**{invitesCount}** convites), agora somos {memberCount} em {guildName}",
	event_goodbye_default:
		"`{memberUsername}` (conta criada em {accountCreationTimestamp}) saiu do servidor. Agora somos {memberCount} em {guildName}",

	// Eventos de Nível XP
	event_xp_level_earn:
		"**GG**, {memberMention} você subiu de nível (+1 XP) (Nível: **{xpLevel}**)!",
	event_xp_level_additional_info:
		"\n-#  ${emoji_VC_OpenChat} Acha esta mensagem irritante? Pode desativar esta mensagem desativando o sistema de níveis com o comando `/ranks config`",

	// Eventos do Módulo de Ticket:
	event_ticket_embed_description:
		"Olá ${userUsername}, bem-vindo ao seu ticket! Por favor, seja paciente, estaremos com você em breve. Se você deseja fechar este ticket, execute `/ticket close`",
	event_ticket_add_member:
		"${author}, você **adicionou** ${addedMembers} ao ticket ${channel}!",
	event_ticket_del_member:
		"${author}, você **removeu** ${removedMembers} do ticket ${channel}!",
	event_ticket_button_name: "Criar Ticket",
	event_ticket_category_awaiting_response:
		"Qual é a categoria [${emoji}] >> ${name}",
	event_ticket_reason_awaiting_response:
		"${author} o usuário precisa informar o motivo antes de criar o ticket?",
	event_ticket_create_reason_modal_title: "Qual o motivo do seu ticket?",
	event_ticket_create_reason_modal_fields_1_label: "Motivo do ticket",
	event_ticket_reason_embed_desc: "# Motivo do Ticket\n```${reason}```",

	// Eventos de criação de interação:
	iC_event_cooldown:
		"Tempo de espera, por favor, aguarde um pouco entre os comandos!",
	iC_event_connection_error: "Erro de conexão!",

	// Tempo de espera
	Msg_cooldown:
		"Pode esperar um segundo antes de executar o comando, por favor?",

	// Módulo de Ticket
	ticket_module_button_delete: "Deletar Ticket",
	ticket_module_button_transcript: "Transcrever Ticket",
	ticket_module_button_addmember: "Adicionar Membro",
	ticket_module_button_removemember: "Remover Membro",
	ticket_module_add_question:
		"Quem você quer adicionar ao seu ticket? (Especifique o ID do usuário)!",
	ticket_module_remove_question:
		"Quem é o usuário que você quer remover do seu ticket? (Especifique o ID do usuário)!",
	ticket_transcript_failed_to_send:
		"Tentei enviar o arquivo em uma mensagem privada, mas você bloqueou seus DMs :/",

	// Logs do Servidor
	event_srvLogs_banAdd_description:
		"<@${executorId}> **baniu** <@${targetId}>",
	event_srvLogs_banAdd_fields_name: "Motivo",
	event_srvLogs_banAdd_fields_value: "```{reason}```",
	event_srvLogs_banRemove_description:
		"<@${executorId}> **revogou o banimento** de ${targetUsername}",
	event_srvLogs_guildMemberRemove_description:
		"<@${executorId}> **expulsou** <@${targetId}>",
	event_srvLogs_guildMemberUpdate_description:
		"📤 <@${executorId}> removeu o papel ${removedRoles} de ${oldMemberUserUsername}",
	event_srvLogs_guildMemberUpdate_2_description:
		"📥 <@${executorId}> adicionou o papel ${addedRoles} para ${oldMemberUserUsername}",
	event_srvLogs_messageDelete_description:
		"**Mensagem deletada em <#${messageChannelId}>**\n${messageContent}",
	event_srvLogs_messageUpdate_description:
		"**Mensagem editada** [em](xxx) **<#${oldMessageChannelId}>**",
	event_srvLogs_messageUpdate_footer_1: "Antes",
	event_srvLogs_messageUpdate_footer_2: "Depois",
	event_srvLogs_voiceStateUpdate_description:
		"📤 <@${targetUserId}> saiu do canal <#${OchannelID}>",
	event_srvLogs_voiceStateUpdate_2_description:
		"📥 <@${targetUserId}> entrou no canal <#${channelID}>",
	event_srvLogs_voiceStateUpdate_3_description:
		"<@${targetUserId}> mutou seu headset no canal <#${channelID}>",
	event_srvLogs_voiceStateUpdate_4_description:
		"<@${targetUserId}> desmutou seu headset no canal <#${channelID}>",
	event_srvLogs_voiceStateUpdate_5_description:
		"<@${targetUserId}> se mutou no canal <#${channelID}>",
	event_srvLogs_voiceStateUpdate_6_description:
		"<@${targetUserId}> se desmutou no canal <#${channelID}>",
	event_srvLogs_channelUpdate_disabled_for:
		"-    ❌ ${perm} desativada para ${target}\n",
	event_srvLogs_channelUpdate_enabled_for:
		"-    ✅ ${perm} ativada para ${target}\n",
	event_srvLogs_channelUpdate_allowed_for:
		"-    ✅ ${perm} permitida para ${target}\n",
	event_srvLogs_channelUpdate_unallowed_for:
		"-    ❌ ${perm} não permitida para ${target}\n",
	event_srvLogs_channelUpdate_field_name: "🎫 Nome: ${newChannelName}\n",
	event_srvLogs_channelUpdate_perm_added:
		"🛡 Permissões adicionadas para ${target}:\n",
	event_srvLogs_channelUpdate_embed_desc: "${newChannel} foi atualizado",

	// Evento de Subida de Cargo
	event_rank_role: "<@${messageAuthorId}>, agora você tem o cargo <@&${id}>",

	// Evento de Sugestão
	event_suggestion_too_short:
		"<@${authorId}>, uma sugestão deve conter pelo menos 5 palavras. A tua mensagem será eliminada em 10 segundos, copia-a se quiseres reescrevê-la.",
	event_suggestion_embed_author: "Nova sugestão de ${messageAuthorUsername}",

	// Evento de Segurança
	event_security_title: "Bem-vindo(a) ao ${guild}!",
	event_security:
		"${member}, por favor introduza o captcha apresentado nesta mensagem.",
	event_security_expiry:
		"{emoji} Expulsão automática ${timestamp} (**${attempts}** tentativa(s) restante(s)).",
	event_security_footer:
		"Isto demora apenas alguns segundos e ajuda a manter a nossa comunidade segura.",
	event_security_kick_reason: "Falha no processo de segurança",

	// Evento de Ticket
	event_ticket_whenCreated_msg:
		"${author}, seu ticket foi criado, visite <#${channelId}>!",
	event_ticket_logsChannel_onCreation_embed_title:
		"TicketLog - Criação do Painel",
	event_ticket_logsChannel_onCreation_embed_desc:
		"Painel de Ticket chamado `${name}` em ${interaction} foi criado!",
	event_ticket_logsChannel_onCreationChannel_embed_title:
		"TicketLog - Criação do Ticket",
	event_ticket_logsChannel_onCreationChannel_embed_desc:
		"Ticket criado: ${author} (<#${channelId}>)!",
	event_ticket_logsChannel_onClose_embed_title:
		"TicketLog - Fechamento do Ticket",
	event_ticket_logsChannel_onClose_embed_desc:
		"Ticket fechado por ${author} (<#${channelId}>)!",
	event_ticket_logsChannel_onRemoveMember_embed_title:
		"TicketLog - Remoção de Membro em um Ticket",
	event_ticket_logsChannel_onRemoveMember_embed_desc:
		"${member} foi removido do ticket por ${author} (<#${channelId}>)!",
	event_ticket_logsChannel_onAddMember_embed_title:
		"TicketLog - Adição de Membro em um Ticket",
	event_ticket_logsChannel_onAddMember_embed_desc:
		"${member} foi adicionado ao ticket por ${author} (<#${channelId}>)!",
	event_ticket_logsChannel_onReopen_embed_title:
		"TicketLog - Reabertura de Ticket",
	event_ticket_logsChannel_onReopen_embed_desc:
		"${author} reabriu um ticket (<#${channelId}>)!",
	event_ticket_logsChannel_onDelete_embed_title:
		"TicketLog - Deleção de Ticket",
	event_ticket_logsChannel_onDelete_embed_desc:
		"${author} deletou um ticket (#${channelName})!",
	event_ticket_logsChannel_onLeave_embed_desc:
		"${author} saiu do servidor: o ticket (#${channelName}) foi fechado e eliminado, a transcrição está em anexo.",
	event_ticket_logsChannel_onAddMember2_embed_title:
		"TicketLog - Adição/Remoção de Membros de um Ticket",
	event_ticket_logsChannel_onAddMember2_embed_desc:
		"${author}\nRemovidos: ${removedMembers}.\nAdicionados: ${addedMembers}.\n no ticket (${channel})!",
	event_ticket_already_opened:
		"Ops, você já tem um ticket aberto (<#${channelId}>)! Por favor, feche-o antes de abrir um novo.",

	// Evento de Sorteio
	event_gw_reroll_win_msg: "Parabéns ${winners}! Você ganhou o **${prize}**!",
	event_gw_reroll_cannot_win_msg:
		"Nenhum participante válido, então um vencedor não pôde ser determinado!",
	event_gw_finnish_msg: "Parabéns ${winners}! Você ganhou o **${prize}**!",
	event_gw_finnish_cannot_msg:
		"Nenhum participante válido, então um vencedor não pôde ser determinado!",
	event_gw_finnish_button_title: "Sorteio Finalizado",
	event_gw_entries_button_title: "Lista de participantes",
	event_gw_removeentries_msg: "${author}, você saiu deste sorteio!",
	event_gw_leave_button_placeholder: "Sair do Sorteio",
	event_gw_confirm_leave_msg:
		"${author}, tem certeza de que deseja sair deste sorteio?",
	event_gw_embed_desc:
		"Termina: ${end_string} (${end_string2})\nOrganizado por: <@${hostedBy}>\nEntradas: **${entries}**\nVencedores: **${winners_amount}**",
	event_gw_ended_embed_desc:
		"Encerrado: ${time1} (${time2})\nOrganizado por: <@${hostedBy}>\nEntradas **${entrieCount}**\nVencedores: ${winners}",
	event_gw_entries_words: "Entradas",
	event_gw_ended_word:
		"Terminado: ${ended} (${time2})\nOrganizado por: <@${hostedBy}>\nEntradas **${entries}**\nVencedores: ${winners}",
	event_gw_break_req:
		"${emoji_No} Você não cumpre as condições necessárias para participar deste sorteio.\nTipo: `${requirementType}`\nValor: `${requirementValue}`",

	// Evento de Logs de Boost
	event_boostlog_add:
		"<@${newMemberUserId}> **acabou de dar boost** no servidor! (**${boostCount}** boosts no total)",
	event_boostlog_sub:
		"<@${newMemberUserId}> **acabou de remover seu boost** do servidor! (**${boostCount}** boosts no total)",

	// Módulo de Economia
	economy_disable_msg:
		"<@${authorId}>, o `Módulo de Economia` neste servidor está **desativado**. Você não pode mais usar o módulo de economia!",

	// Permission Event
	event_permission_wrong:
		"${author}, você não tem permissão para usar este comando! Permissão necessária: ${neededPerm}",

	// Módulo TempVoice
	// Todos os componentes, globalVar...

	// GlobalVariable

	temporary_voice_title_embec:
		"## Modificações sobre seu canal de voz temporário",
	temporary_voice_unblocked_member: "Membros desbloqueados",
	temporary_voice_blocked_mmeber: "Membros bloqueados",
	temporary_voice_no_one: "Ninguém",
	temporary_voice_new_member: "Novo dono",
	temporary_voice_old_member: "Antigo dono",
	temporary_voice_modal_title: "Painel de Voz do iHorizon",
	temporary_voice_new_userlimit: "Novo Limite de Usuários",
	temporary_voice_new_name: "Novo nome",
	temporary_voice_new_region: "Nova região",
	temporary_voice_untrusted_member: "Membros não confiáveis",
	temporary_voice_trusted_member: "Membros confiáveis",

	// Botões
	temporary_voice_block_button_menu_placeholder:
		"Usuários selecionados não serão confiáveis para entrar",

	temporary_voice_delete_button_desc_embed:
		"## Exclusão do Canal\nO canal foi excluído com sucesso!",

	temporary_voice_limit_button_menu_label:
		"Qual é o limite de usuários do canal?",
	temporary_voice_limit_button_not_integer:
		"${emoji_No} | A entrada não é um número",

	temporary_voice_name_button_menu_label: "Qual é o nome do canal?",

	temporary_voice_privacy_menu_placeholder:
		"Selecione uma Opção de Privacidade",
	temporary_voice_privacy_menu_lock_label: "Trancar canal",
	temporary_voice_privacy_menu_lock_desc:
		"Apenas usuários confiáveis poderão entrar no seu canal de voz",
	temporary_voice_privacy_menu_unlock_label: "Destrancar canal",
	temporary_voice_privacy_menu_unlock_desc:
		"Todos poderão entrar no seu canal de voz",
	temporary_voice_privacy_menu_invisible_label: "Invisível",
	temporary_voice_privacy_menu_invisible_desc:
		"Apenas usuários confiáveis poderão ver seu canal de voz",
	temporary_voice_privacy_menu_visible_label: "Visível",
	temporary_voice_privacy_menu_visible_desc:
		"Todos poderão ver seu canal de voz",
	temporary_voice_privacy_menu_closechat_label: "Fechar chat",
	temporary_voice_privacy_menu_closechat_desc:
		"Apenas usuários confiáveis poderão enviar mensagens no seu chat",
	temporary_voice_privacy_menu_openchat_label: "Abrir chat",
	temporary_voice_privacy_menu_openchat_desc:
		"Todos poderão enviar mensagens no seu chat",

	temporary_voice_region_menu_placeholder: "Selecione uma Região",

	temporary_voice_transfer_menu_placeholder:
		"Selecione o usuário para transferir o canal de voz",

	temporary_voice_transfer_trust_placeholder:
		"Usuários selecionados serão confiáveis para entrar",

	temporary_voice_transfer_unblocked_placeholder:
		"Usuários selecionados serão desbloqueados para entrar",

	temporary_voice_transfer_untrust_placeholder:
		"Usuários selecionados não serão confiáveis para entrar",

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
	tempvoice_cfg_remove_hub: "Remover o canal de criação",
	tempvoice_cfg_saved: "TempVoice settings saved!",
	tempvoice_cfg_expired: "Configuration panel expired. Run /tempvoice again.",
	tempvoice_cfg_modal_title: "Set the channel name",
	tempvoice_cfg_modal_label: "Name | Variable: {Username}",
	// Módulo de Proteção
	// Mensagem de evento

	protection_avoid_channel_delete:
		"**MODO PROTEÇÃO ATIVADO**\n<@${channelGuildOwnerId}>, o canal foi recriado, <@${executorId}> tentou deletar o canal!",
	protection_blockbot_embed_title: "⚠️ Perigo em ${memberGuildName} ⚠️",
	protection_blockbot_embed_desc:
		"# Aviso de Adição de Bot\nAlguém tentou adicionar um bot do Discord.",
	var_target_bot: "Bot alvo",
	var_not_detected: "Não detectado",

	// Módulo AntiSpam
	// Mensagem de evento

	// Mensagem de aviso base
	antispam_base_warn_message:
		"Aviso ${mentionedMembers}, você está spamando e pode ser punido.",

	// Mensagens de aviso adicionais baseadas no tipo de punição
	antispam_more_ban_msg: " Se você continuar, será banido do servidor.",
	antispam_more_mute_msg: " Se você continuar, será silenciado.",
	antispam_more_kick_msg: " Se você continuar, será expulso do servidor.",

	// Logs do Embed do AntiSpam
	antispam_log_embed_title: "[AntiSpam] Novo ${actionType}",
	antispam_log_embed_desc: "${bot} **${actionType}** ${user}",

	// Comandos Híbridos
	// Mensagem de Evento

	hybridcommands_global_prefix_mention: "`@Ping-Me`",
	hybridcommands_global_prefix_cleaned_mention: "@Ping-Me ",
	hybridcommands_args_error_embed_desc:
		'```ts\nNome do comando: ${currentCommandName}\n```\n```cs\n${botPrefix}${fullNameCommand} ${argsString}\n${errorPosition}\nErro ao enviar o argumento "${wrongArgumentName}".\n```',
	hybridcommands_embed_help_title: "Incorporar Ajuda de ${commandName}",
	hybridcommands_embed_help_fields_value:
		"**Apelidos:** ${aliases}\n**Uso:** ${use}",
	hybridcommands_embed_footer_text:
		"As opções dentro de [...] são obrigatórias, enquanto aquelas dentro de <...> são opcionais.\nUse o comando: ${botPrefix}help [command] para mais informações.",

	ping_bot_show_info_msg:
		"Olá ${messageAuthor}, estou 100% em `Slash Command` (${emoji_Slash_Bot_Badge}) e utilizável em mais de 85% em comando de prefixo. Meu prefixo neste **servidor** é `${prefix}` !",
	ping_bot_show_info_msg_about_change_prefix:
		"\n-# ${emoji_VC_OpenChat} Não gostas do meu prefixo? Usa **`/guildconfig bot prefix`** para o alterar!",

	// Mention assistant ("@iHorizon <question>", src/core/modules/mentionAssistant.ts)
	ai_intro_title: "Perguntem-me tudo sobre o iHorizon",
	ai_intro_text:
		"Respondo com base na documentação do iHorizon: os seus comandos, os seus módulos e o dashboard. Mencionem-me no início de uma mensagem e respondo aqui mesmo, em inglês ou em francês.",
	ai_intro_examples:
		"**Por exemplo:**\n> ${botMention} como crio um painel de tickets?\n> ${botMention} como protejo o meu servidor de raids?",
	ai_intro_footer:
		"As respostas são escritas por uma IA e podem conter erros: a documentação tem a última palavra. As perguntas são guardadas durante 90 dias para melhorar o assistente ([privacidade](https://bot.ihorizon.org/policy#assistant)).",
	ai_mention_disclaimer:
		"Resposta escrita pelo assistente de IA do iHorizon: pode conter erros. As perguntas são guardadas durante 90 dias para o melhorar ([privacidade](https://bot.ihorizon.org/policy#assistant)).",
	ai_mention_sources: "Fontes: ${sources}",
	ai_mention_too_long:
		"A tua pergunta é demasiado longa para o assistente: no máximo ${maxCount} caracteres.",
	ai_mention_invalid:
		"O assistente não conseguiu ler esta pergunta. Reformula-a numa ou duas frases.",
	ai_mention_daily_limit:
		"Já fizeste todas as tuas perguntas ao assistente por hoje. Podes voltar a perguntar ${resetTime}.",
	ai_mention_slow_down:
		"Mais devagar: o assistente aceita no máximo ${questionCount} perguntas a cada ${minuteCount} minutos. Podes voltar a perguntar ${resetTime}.",
	ai_mention_one_at_a_time:
		"Ainda estou a responder à tua pergunta anterior: espera pela minha resposta antes de fazeres outra.",
	ai_mention_busy:
		"O assistente tem demasiadas perguntas neste momento. Tenta novamente daqui a um minuto.",
	ai_mention_unavailable:
		"O assistente não está disponível neste momento. Tenta mais tarde.",

	// Módulo de Notificação
	notifier_on_new_media_default_message:
		"@everyone **[{artistAuthor}](<{artistLink}>)** publicou um novo vídeo [Clique aqui]({mediaURL})",
	notifier_on_new_media_default_button_label: "Confira!",
	notifier_generateAuthorsEmbed_embed_desc:
		"Esta é a lista de todos os Streamers/YouTubers:\n",
	notifier_generateAuthorsEmbed_embed_title:
		"Todos os Streamers/YouTubers no servidor",
	notifier_generateConfigurationEmbed_embed_title:
		"Configuração do Módulo de Notificação",
	notifier_generateConfigurationEmbed_embed_fields_1_name:
		"Canal de Notificação",
	notifier_generateConfigurationEmbed_embed_fields_2_name:
		"Mensagem de Notificação",

	// ButtonReaction
	buttonreaction_role_doesnt_exit:
		"O papel na minha base de dados não existe mais no servidor!",
	buttonreaction_role_too_high:
		"O papel é muito alto, não posso dar/remover o papel. Preciso mudar minhas permissões!",
	buttonreaction_role_add: "Agora você tem o papel ${role} :tada:",
	buttonreaction_role_remove: "Você não tem mais o papel ${role} ✅",
	rolepanel_setup_embed_title: "Configuração do painel de cargos",
	rolepanel_setup_embed_desc:
		"Selecione os cargos para adicionar ou remover de ${member}. Se ${member} já tiver um cargo selecionado, ele será removido. Cargos não autorizados serão ignorados.",
	rolepanel_setup_embed_roles_field: "Cargos permitidos",
	rolepanel_setup_embed_refused_field: "Cargos recusados",
	rolepanel_setup_select_placeholder: "Selecione os cargos a oferecer",
	rolepanel_setup_apply_button: "Criar painel",
	rolepanel_setup_no_roles: "Nenhum cargo válido foi selecionado.",
	rolepanel_setup_saved: "O painel de cargos foi enviado.",
	rolepanel_panel_embed_title: "Painel de cargos",
	rolepanel_panel_embed_desc:
		"Escolha os cargos para adicionar ou remover do seu perfil.",
	rolepanel_panel_select_placeholder: "Escolha os seus cargos",
	rolepanel_role_managed_or_everyone: "Cargo do sistema ou @everyone",
	rolepanel_role_too_high_bot: "Cargo mais alto que o bot",
	rolepanel_role_too_high_user: "Cargo mais alto que você",
	rolepanel_role_missing_permissions: "Permissões em falta: ${permissions}",
	rolepanel_logs_embed_title_create: "Registos do painel de cargos",
	rolepanel_logs_embed_desc_create:
		"<@${authorId}> criou um painel de cargos (${messageId}) com: ${roles}",
	rolepanel_logs_embed_title_apply:
		"Registos de utilização do painel de cargos",
	rolepanel_logs_embed_desc_apply:
		"<@${authorId}> alterou os cargos de <@${memberId}> através de um painel. Adicionados: ${addedRoles} | Removidos: ${removedRoles}",

	// AuthRestore HTML
	rc_total_membres: "Membros verificados",
	rc_total_key_used_count: "Utilizações da chave",
	rc_recent_locales_distribution: "Idiomas",
	rc_recent_verifications: "Últimas verificações",
	rc_registration_over_time: "Verificações em 30 dias",

	// Módulo ApenasImagens
	piconly_module_punish_msg:
		"${messageAuthor}, você foi silenciado por 10 minutos por enviar muitas mensagens sem imagens num canal exclusivo para imagens.",
	piconly_module_warn_msg:
		"${messageAuthor}, este canal aceita apenas mensagens contendo imagens (formatos aceites: JPG, PNG, GIF, WEBP, BMP, TIFF). Aviso ${userWarningCount}/${threshold}",
	piconly_module_timeout_reason:
		"Spam de mensagens sem imagens num canal exclusivo para imagens",

	// Nick Kicker Event
	event_nick_kicker_kick_reason:
		"Palavra proibida no nome de utilizador - Expulsor de Apelidos",
	event_nick_kicker_kick_msg:
		"No servidor `${memberGuildName}`, o seu nome de utilizador contém uma palavra proibida. Foi expulso do servidor.",

	// Módulo de avatares
	pfps_embed_user_title: "Avatar de **utilizador** de ${username}",
	pfps_embed_guild_title: "Avatar do **servidor** de ${username}",
	pfps_download_user_button: "Descarregar avatar de utilizador",
	pfps_download_guild_button: "Descarregar avatar do servidor",
	// -----------------------------\ /-----------------------------

	// AddRoleReact Command
	addrolereact_role_not_found: "Cargo não encontrado.",
	addrolereact_cannot_check_permissions:
		"Não é possível verificar suas permissões.",
	addrolereact_role_too_high:
		"Não é possível adicionar um cargo superior ou igual ao seu cargo mais alto.",
	addrolereact_must_be_text_channel:
		"Este comando deve ser executado num canal de texto.",
	addrolereact_message_not_found: "Mensagem não encontrada.",
	addrolereact_no_reactions: "Esta mensagem não tem reações.",
	addrolereact_adding_role: "Adicionando o cargo {role}...",
	addrolereact_adding_role_progress:
		"Adicionando o cargo {role} para {count} utilizadores...",
	addrolereact_role_added:
		"Cargo {role} adicionado. {count} utilizadores receberam o cargo.",
	addrolereact_error: "Erro ao executar o comando.",

	// Comandos de ocultar/mostrar canais
	channel_hide_in_progress: "A ocultar o canal atual...",
	channel_hide_success: "O canal foi ocultado para @everyone",
	channel_hide_already_hidden: "Este canal já está oculto para @everyone",
	channel_unhide_in_progress: "A mostrar o canal atual...",
	channel_unhide_success: "O canal agora está visível para @everyone",
	channel_unhide_already_visible: "Este canal já está visível para @everyone",
	channel_hideall_in_progress: "A ocultar todos os canais...",
	channel_hideall_success:
		"**Ocultação concluída!**\n**Estatísticas:**\n• **{hiddenCount}** canais ocultados\n• **{errorCount}** erros encontrados",
	channel_hideall_error: "Ocorreu um erro ao ocultar os canais.",
	channel_unhideall_in_progress: "A mostrar todos os canais...",
	channel_unhideall_success:
		"**Visualização concluída!**\n**Estatísticas:**\n• **{unhiddenCount}** canais mostrados\n• **{errorCount}** erros encontrados",
	channel_unhideall_error: "Ocorreu um erro ao mostrar os canais.",

	// pt-PT.yml (Portuguese - Portugal)
	new_guild_embed_title: [
		"Bem-vindos ao vosso servidor! 🎉",
		"Saudações, queridos amigos do Discord! 👋",
		"iHorizon juntou-se ao chat! 💬",
		"É um pássaro, é um avião, não, é o iHorizon! 🦸‍♂",
		"Vamos dar as boas-vindas ao iHorizon! 🔥",
		"Uma nova aventura começa! 🚀",
		"Um membro fantástico chegou! ✨"
	],
	guild_create_btn_website: "Site iHorizon",
	guild_create_btn_repos: "Repositórios iHorizon",
	guild_create_btn_support: "Servidor de Suporte",
	guild_create_btn_docs: "Documentação iHorizon",
	welcome_server_intro:
		"Obrigado por me receberem! Sou o **iHorizon**: moderação, tickets, música, proteção, registos e muito mais, num só bot **gratuito** e **open source**.",
	welcome_lang_title: "Idioma",
	welcome_lang_text:
		"Aqui falo {language}, escolhido pela região do teu servidor.\nPara o mudar, um administrador pode usar {command}: um painel permite escolher entre {count} idiomas.",
	welcome_start_title: "Primeiros passos",
	welcome_start_help: "{command} mostra todos os comandos, por categoria",
	welcome_start_dashboard:
		"O [painel]({url}) configura tudo a partir do teu navegador",
	welcome_start_support:
		"Uma dúvida ou um erro? O nosso [servidor de suporte]({url}) está aqui para ajudar",
	welcome_footer: "Gratuito e open source desde 2020 · bot.ihorizon.org",
	welcome_dm_title: "Obrigado por adicionares o iHorizon!",
	welcome_dm_intro:
		"O iHorizon acabou de entrar em {guild}. Aqui está tudo o que precisas para começar.",
	welcome_dm_outro:
		"> *Um bot gratuito pode fazer melhor do que bots pagos.*\nIsso é o iHorizon: uma comunidade e um projeto mantidos por apaixonados desde 2020. Bem-vindo a bordo!",
	welcome_btn_dashboard: "Painel",
	bot_server_bio:
		"{wink_emoji} **iHorizon Discord Bot** **`+{count} comandos`**\n> *« Feito por pessoas desde 2022, para a sua comunidade. »*\n**https://bot.ihorizon.org**",
	guild_leave_data_clear_notice_title: "iHorizon saiu de ${guildName}",
	guild_leave_data_clear_notice_description:
		"Buaaa, isto é triste. Expulsaste o bot de `${guildName}`. Os dados do servidor serão apagados ${deleteAt} se o iHorizon não voltar antes.",
	guild_leave_data_clear_notice_message:
		"Buaaa, isto é triste. Expulsaste o iHorizon de `${guildName}`. Os dados serão apagados ${deleteAt}.",
	guild_leave_data_clear_cancelled_title: "iHorizon voltou a ${guildName}",
	guild_leave_data_clear_cancelled_description:
		"Ebaaa, obrigado por adicionares o iHorizon novamente a `${guildName}`. A eliminação programada dos dados foi cancelada.",
	guild_leave_data_clear_cancelled_message:
		"Ebaaa, obrigado por adicionares o iHorizon novamente a `${guildName}`. Os dados do teu servidor estão seguros.",

	// Confession Event
	confession_embed_logs_title: "Nova confissão",
	confession_channel_button_name: "Responder anonimamente",
	confession_1_embed_log_title: "Nova resposta à confissão",

	// Context Menu Interaction
	global_unknown_message: "Mensagem não encontrada.",
	global_error: "❌ Erro",
	global_not_atc: "A mensagem selecionada não contém um anexo.",
	global_not_valid_atc:
		"O anexo selecionado não é um ficheiro de áudio válido.",
	global_too_heavy_file:
		"O ficheiro MP4 gerado é demasiado grande (${fileSize} MB). O limite do Discord é 25 MB.",
	global_convert_ok: "✅ Conversão bem-sucedida",
	global_convert_ok_desc:
		"O seu ficheiro de áudio foi convertido para MP4 (${fileSize} MB).",

	// Economy logs titles
	economy_logs_add_money_title: "Registos de Economia - Adição de dinheiro",
	economy_logs_remove_money_title:
		"Registos de Economia - Remoção de dinheiro",
	economy_logs_boost_role_title: "Registos de Economia - Boost de cargo",
	economy_logs_config_title: "Registos de Economia - Configuração do módulo",
	economy_logs_role_add_title:
		"Registos de Economia - Cargo adicionado à loja",
	economy_logs_role_remove_title:
		"Registos de Economia - Cargo removido da loja",
	economy_logs_pay_title: "Registos de Economia - Pagamento",
	economy_logs_rob_title: "Registos de Economia - Roubo",
	economy_logs_set_cooldown_title: "Registos de Economia - Definir cooldown",
	economy_logs_set_money_title: "Registos de Economia - Definir dinheiro",
	economy_logs_withdraw_title: "Registos de Economia - Levantamento",
	economy_logs_deposit_title: "Registos de Economia - Depósito",

	// Economy logs descriptions
	economy_logs_add_money_desc:
		"{author} adicionou a {target} `{amount}$` {coin}",
	economy_logs_remove_money_desc:
		"{author} removeu de {target} `{amount}$` {coin}",
	economy_logs_boost_role_desc:
		"{author} definiu o boost para o cargo {role}. O boost agora é: `x{amount}`",
	economy_logs_config_desc: "{author} {state} o módulo de economia",
	economy_logs_role_add_desc:
		"{author} adicionou o cargo {role} à loja. Preço: `{amount}$`",
	economy_logs_role_remove_desc: "{author} removeu o cargo {role} da loja.",
	economy_logs_pay_desc: "{author} enviou `{amount}$` para {target}",
	economy_logs_rob_desc: "{author} roubou `{amount}$` a {target}",
	economy_logs_set_cooldown_desc:
		"{author} definiu o cooldown de `{type}` para **{time}**",
	economy_logs_set_money_desc:
		"{author} definiu o dinheiro de `{type}` para **{money}**",
	economy_logs_withdraw_desc: "{author} levantou **${money}** do banco",
	economy_logs_deposit_desc: "{author} depositou **${money}** no banco",

	// Generic vars
	var_on: "ativado",
	var_off: "desativado",
	global_command_cooldown_msg:
		"${emoji} Tens de esperar **${time}** entre cada utilização de **`${ctxCommandPath}`**",

	counter_error_too_much_u:
		"<@${messageAuthorId}> ERROU NO **${number}**!! O próximo número é **1**. **Não podes contar duas vezes seguidas.**",
	counter_error_syntaxic:
		"<@${messageAuthorId}> COMETEU UM ERRO!! O próximo número é **1**.",

	global_blacklist_msg_to_send:
		"Foste automaticamente banido deste servidor porque a tua conta está na Global Blacklist do iHorizon.\n\nMotivo: `${reason}`\n\nDe acordo com a secção 3 dos nossos Termos de Serviço, os servidores que utilizam o iHorizon concordam que o bot pode aplicar automaticamente as sanções relacionadas com esta blacklist global.\n\nSe achas que isto é um erro ou desejas recorrer desta decisão, podes fazê-lo aqui:\nAppeal: <https://bot.ihorizon.org/appeal>\n\nTermos de Serviço: <https://bot.ihorizon.org/tos>",
	global_blacklist_reason:
		"Punição do projeto iHorizon - Blacklist | Motivo: ${reason}",
	server_blacklist_msg_to_send:
		"Foste banido porque estás na blacklist deste servidor.\nMotivo: `${data2Reason}`",
	server_blacklist_reason: "Blacklist | Motivo: ${data2Reason}",
	help_sticky_fields: "Sticky",
	help_sticky_dsc:
		"> *Mantém uma mensagem importante sempre visível nos teus canais com republicação automática.*",
	sticky_channel_command_error:
		"${emoji_No} | ${author}, não consegui encontrar um canal de texto válido.",
	sticky_text_command_missing_message:
		"${emoji_No} | ${author}, tens de fornecer uma mensagem sticky.",
	sticky_text_command_work:
		"${emoji_Yes} | ${author}, a mensagem sticky de texto está agora ativa em ${channel}.",
	sticky_embed_command_embed_not_found:
		"${emoji_No} | ${author}, não consegui encontrar o embed `${embed_id}`.",
	sticky_embed_command_work:
		"${emoji_Yes} | ${author}, o embed sticky `${embed_id}` está agora ativo em ${channel}.",
	sticky_disable_command_not_found:
		"${emoji_No} | ${author}, não existe nenhuma mensagem sticky configurada em ${channel}.",
	sticky_disable_command_work:
		"${emoji_Yes} | ${author}, a mensagem sticky foi desativada em ${channel}.",
	sticky_refresh_command_not_found:
		"${emoji_No} | ${author}, não existe nenhuma mensagem sticky configurada em ${channel}.",
	sticky_refresh_command_missing_embed:
		"${emoji_No} | ${author}, a mensagem sticky em ${channel} faz referência a um embed que já não existe.",
	sticky_refresh_command_missing_permissions:
		"${emoji_No} | ${author}, não consigo republicar a mensagem sticky em ${channel}. Verifica as minhas permissões.",
	sticky_refresh_command_work:
		"${emoji_Yes} | ${author}, a mensagem sticky foi republicada em ${channel}.",
	sticky_show_command_not_found:
		"${emoji_No} | ${author}, não existe nenhuma mensagem sticky configurada em ${channel}.",
	sticky_show_embed_title: "Configuração da mensagem sticky",
	sticky_show_embed_fields_channel: "Canal",
	sticky_show_embed_fields_type: "Tipo",
	sticky_show_embed_fields_status: "Estado",
	sticky_show_embed_fields_message: "Mensagem",
	sticky_show_embed_fields_embed: "ID do embed",
	sticky_show_embed_fields_last_message: "ID da última mensagem sticky",
	sticky_list_embed_title: "Canais sticky",
	sticky_list_embed_desc_empty:
		"Não existe nenhum canal sticky configurado neste servidor.",
	sticky_list_embed_desc_line_text: "${channel} - Sticky de texto",
	sticky_list_embed_desc_line_embed:
		"${channel} - Sticky com embed (`${embed_id}`)",
	sticky_list_embed_desc_line_text_embed:
		"${channel} - Sticky de texto + embed (`${embed_id}`)",
	sticky_var_text: "Texto",
	sticky_var_embed: "Embed",
	sticky_var_text_embed: "Texto + embed",
	sticky_var_enabled: "Ativado",
	sticky_var_disabled: "Desativado",
	sticky_var_none: "Nenhum",

	// /honeypot config
	honeypot_config_not_allowed:
		"Você precisa ser administrador ou estar na allowlist para configurar o Honeypot.",
	honeypot_config_embed_title: "Configuração do Honeypot",
	honeypot_config_embed_desc:
		"Configure o canal armadilha, o canal de logs e a ação automática usada quando alguém começa a enviar mensagens no canal *Honeypot*.",
	honeypot_config_embed_field_status: "Estado",
	honeypot_config_embed_field_trap_channel: "Canal armadilha",
	honeypot_config_embed_field_logs_channel: "Canal de logs",
	honeypot_config_embed_field_action: "Ação",
	honeypot_config_embed_field_message: "Mensagem enviada",
	honeypot_config_embed_field_notes: "Notas",
	honeypot_config_embed_field_credit: "Créditos",
	honeypot_config_notes_value:
		"- **Coloque o cargo do iHorizon acima de todos os cargos dos membros.**\n- **Os canais Honeypot criados automaticamente são movidos para o topo do servidor.**\n- **Você pode renomear o canal Honeypot sem quebrar o sistema.**",
	honeypot_config_credit_value: "*Inspirado no Honeypot por RiskyMH*\n${url}",
	honeypot_config_select_trap_placeholder: "Selecionar o canal armadilha",
	honeypot_config_select_logs_placeholder: "Selecionar o canal de logs",
	honeypot_config_select_action_placeholder: "Selecionar a ação a aplicar",
	honeypot_config_button_send: "Enviar embed",
	honeypot_config_button_preview: "Pré-visualizar",
	honeypot_config_button_enable: "Ativar Honeypot",
	honeypot_config_button_disable: "Desativar Honeypot",
	honeypot_config_send_success:
		"O embed do Honeypot foi enviado em ${channel}.",
	honeypot_config_enable_success:
		"O Honeypot está agora ativado em ${channel}.",
	honeypot_config_disable_success: "O Honeypot está agora desativado.",
	honeypot_config_missing_logs_channel:
		"Você precisa configurar um canal de logs antes de ativar o Honeypot.",
	honeypot_config_generic_error: "Ocorreu um erro ao atualizar o Honeypot.",
	honeypot_config_select_action_kick: "Expulsar usuários",
	honeypot_config_select_action_ban: "Banir usuários",
	honeypot_config_select_action_none: "Apenas excluir mensagens",
	honeypot_config_select_action_del_messages: "Excluir mensagens",
	honeypot_default_channel_name: "🍯・chat-geral",
	honeypot_action_none: "Apenas apagar mensagens",
	honeypot_action_failed: "Ação falhou",
	honeypot_dm_action_kicked: "você foi expulso!",
	honeypot_dm_action_banned: "você foi banido!",
	honeypot_dm_action_none: "suas mensagens foram deletadas",
	honeypot_trap_embed_title: "NÃO ENVIE MENSAGENS NESTE CANAL",
	honeypot_trap_embed_desc:
		"*Este canal é usado para capturar bots de spam.*\n*Qualquer mensagem enviada aqui **ATIVARÁ** a proteção automática do servidor.*",
	honeypot_trap_embed_footer:
		"Inspirado pelo Honeypot de RiskyMH, confira!\n${url}",
	honeypot_trap_count_none: "Ninguém sancionado ainda",
	honeypot_trap_count_one: "1 pessoa sancionada",
	honeypot_trap_count_other: "${caughtCount} pessoas sancionadas",
	honeypot_trap_count_never: "nunca",
	honeypot_trap_count_reply:
		"🍯 Sanções desta armadilha: **${caughtCount}**\nÚltima sanção: ${last}",
	honeypot_dm_title: "Honeypot acionado!",
	honeypot_dm_desc:
		"Uma mensagem que você enviou no canal *Honeypot* no seguinte servidor: **`${guild}`** **acionou** a proteção configurada.\n\n__Ação tomada contra você:__ **`${action}`**\n\n*As mensagens que você enviou nas últimas 2 horas estão sendo removidas do servidor. Se você acredita que foi hackeado, mude sua senha e ative a 2FA na sua conta do Discord. Se foi um engano da sua parte, entre em contato com a equipe do servidor para resolver o problema.*",
	honeypot_log_title: "Acionamento do Honeypot - ${action}",
	honeypot_log_field_author: "Autor",
	honeypot_log_field_channel: "Canal",
	honeypot_log_field_message: "Mensagem apagada",
	honeypot_log_field_attachments: "Anexos",
	honeypot_log_field_stickers: "Stickers",
	honeypot_log_field_embeds: "Embeds",
	honeypot_log_field_deleted_messages: "Mensagens apagadas",
	honeypot_log_field_triggered_messages: "Mensagens acionadoras",
	honeypot_log_field_dm_status: "Estado da DM",
	honeypot_log_field_result: "Resultado",
	honeypot_log_dm_open: "Entregue",
	honeypot_log_dm_closed: "Fechada ou inacessível",
	honeypot_log_no_content: "Sem conteúdo de texto",
	honeypot_log_action_ban: "Usuário banido",
	honeypot_log_action_kick: "Usuário expulso",
	honeypot_log_action_none: "Nenhuma ação tomada",

	// Modulo TTS
	// /tts join, /tts leave, /tts info, /tts lang

	help_tts_fields: "TTS",
	help_tts_dsc:
		"> *Transforma texto em fala nos canais de voz com o iHorizon!*",

	// /tts join
	tts_join_not_in_voice:
		"${emoji_No} Voce deve estar conectado a um canal de voz para usar este comando!",
	tts_join_already_enabled:
		"${emoji_No} O modulo TTS ja esta ativado neste servidor!",
	tts_join_music_playing:
		"${emoji_No} Musica esta a tocar neste servidor. Por favor, pare a musica antes de ativar o TTS.",
	tts_join_enabled: "${emoji_Yes} O modo TTS foi ativado em ${voiceChannel}!",
	tts_join_error: "${emoji_No} Ocorreu um erro ao ativar o modo TTS.",
	tts_join_lang_fallback: "pt-PT",

	// /tts leave
	tts_leave_not_active:
		"${emoji_No} O modulo TTS nao esta atualmente ativo neste servidor!",
	tts_leave_not_in_voice:
		"${emoji_No} Voce deve estar no canal de voz TTS para desativa-lo!",
	tts_leave_disabled:
		"${emoji_Yes} O modo TTS foi desativado neste servidor!",

	// /tts info
	tts_info_embed_title: "Informacao do Modulo TTS",
	tts_info_embed_description:
		"O modulo TTS (Text-to-Speech) permite que o iHorizon leia mensagens em voz alta num canal de voz. Quando ativado, cada mensagem enviada no canal de texto configurado por membros que estao no canal de voz sera falada pelo iHorizon.",
	tts_info_field_status: "Estado",
	tts_info_field_lang: "Idioma TTS",
	tts_info_field_howto: "Como usar",
	tts_info_howto_value:
		"Use `/tts join` para iniciar o TTS no seu canal de voz.\nUse `/tts leave` para parar o TTS.\nUse `/tts lang` para alterar o idioma da voz.",

	// /tts lang
	tts_lang_not_active:
		"${emoji_No} O modulo TTS nao esta atualmente ativo neste servidor!",
	tts_lang_set: "${emoji_Yes} O idioma TTS foi definido para `${language}`.",

	// TTS Embed
	tts_embed_title: "Modo TTS Ativado",
	tts_embed_description:
		"O modulo TTS esta agora ativo em ${voiceChannel}.\nTodas as mensagens enviadas aqui por membros no canal de voz serao lidas em voz alta.\n\n**Membros em voz:** ${members}",
	tts_embed_footer: "Use /tts leave para parar o TTS",
	tts_join_not_text_based:
		"${emoji_No} Este canal de voz nao suporta mensagens de texto. Por favor, ative texto-no-voz ou use outro canal de voz.",
	tts_music_blocked:
		"${emoji_No} O modulo TTS esta atualmente ativo. Por favor, desative o TTS antes de tocar musica.",
	tts_voice_status: "Modo TTS - Síntese de Voz",

	// H24/7 module
	// /h247 join, /h247 leave

	help_h247_fields: "H24/7",
	help_h247_dsc: "> *Mantém o iHorizon conectado 24/7 num canal de voz!*",

	// /h247 join
	h247_join_invalid_channel:
		"${emoji_No} Por favor, indica um canal de voz válido!",
	h247_join_already_active:
		"${emoji_No} O módulo H24/7 já está ativo em ${voiceChannel}!",
	h247_join_music_playing:
		"${emoji_No} Está a ser reproduzida música neste servidor. Desliga a música antes de ativar o módulo H24/7.",
	h247_join_tts_active:
		"${emoji_No} O módulo TTS está atualmente ativo noutro canal de voz. Desativa o TTS antes de ativar o módulo H24/7.",
	h247_joined:
		"${emoji_Yes} O iHorizon ficará conectado 24/7 em ${voiceChannel}!",
	h247_join_error: "${emoji_No} Ocorreu um erro ao ativar o módulo H24/7.",

	// /h247 leave
	h247_leave_not_active:
		"${emoji_No} O módulo H24/7 não está atualmente ativo neste servidor!",
	h247_left: "${emoji_Yes} O módulo H24/7 foi desativado neste servidor!",
	h247_leave_error:
		"${emoji_No} Ocorreu um erro ao desativar o módulo H24/7.",

	// /h247 info
	h247_info_embed_title: "Informação do módulo H24/7",
	h247_info_embed_description:
		"O módulo H24/7 mantém o iHorizon conectado a um canal de voz 24 horas por dia, mesmo sem nada a reproduzir. É útil para manter a sequência de atividade de voz do servidor.\nEnquanto este módulo estiver ativo, a música e o TTS só funcionam no canal de voz H24/7.\nA ligação recupera automaticamente após reinícios ou paragens do player.",
	h247_info_field_status: "Estado",
	h247_info_field_howto: "Como utilizar",
	h247_info_howto_value:
		"Usa `/h247 join` para estacionar o iHorizon num canal de voz.\nUsa `/h247 leave` para desativar o módulo.\nUsa `/h247 info` para mostrar este painel.",

	// /music play
	h247_play_refused:
		"${emoji_No} O módulo H24/7 está ativo neste servidor. Entra no canal de voz H24/7 para tocar música!",

	// /tts join
	h247_tts_refused:
		"${emoji_No} O módulo H24/7 está ativo neste servidor. Entra no canal de voz H24/7 para ativar o TTS!",
	gw_go_duration_too_low: "${emoji_No} | A duração mínima é de 3 minutos!",

	// Components V2 cards: /avatar, /serverinfo, /allbots
	avatar_card_title: "Avatar de ${user}",
	card_download: "Transferir",
	serverinfo_label_owner: "Dono",
	serverinfo_label_members: "Membros",
	serverinfo_label_created: "Criado",
	serverinfo_label_joined: "Entraste",
	serverinfo_label_roles: "Cargos",
	serverinfo_label_channels: "Canais",
	serverinfo_label_boosts: "Impulsos",
	serverinfo_boost_value: "${count} (nível ${tier})",
	serverinfo_label_verification: "Verificação",
	serverinfo_label_language: "Idioma",
	serverinfo_label_id: "ID",
	serverinfo_verif_none: "Nenhuma",
	serverinfo_verif_low: "Baixa",
	serverinfo_verif_medium: "Média",
	serverinfo_verif_high: "Alta",
	serverinfo_verif_highest: "Máxima",
	all_bots_card_title: "Bots em ${guild}",
	all_bots_card_count: "${count} bots",
	all_bots_none: "Não há nenhum bot neste servidor.",

	// Components V2 cards: /unbanall, /media-only, /nick-kicker, /sync, /wlroles
	unbanall_card_progress: "A remover o banimento de `${count}` membros…",
	unbanall_card_undo_progress: "A banir novamente `${count}` membros…",
	unbanall_card_title: "Remover todos os banimentos",
	unbanall_card_undo_title: "Remoção de banimentos anulada",
	unbanall_label_unbanned: "Desbanidos",
	unbanall_label_banned: "Banidos novamente",
	unbanall_label_failed: "Falhados",
	sync_card_title: "Permissões sincronizadas",
	sync_card_desc: "Estes canais seguem agora as permissões de ${category}:",
	media_only_card_title: "Canais só de multimédia",
	// /utils autopublish
	autopublish_card_title: "Publicação automática",
	autopublish_card_desc:
		"As novas mensagens enviadas nos canais de anúncios selecionados são publicadas automaticamente para os servidores que as seguem.",
	autopublish_field_status: "Estado",
	autopublish_field_channels: "Canais de anúncios",
	autopublish_toggle_enable: "Ativar",
	autopublish_toggle_disable: "Desativar",
	autopublish_var_perm_issue: "Não tenho permissão para gerir as mensagens.",
	utils_label_save: "Guardar",
	nick_kicker_card_title: "Expulsão por alcunha",
	nick_kicker_label_status: "Estado",
	nick_kicker_label_words: "Palavras",
	wlroles_card_title: "Cargos permitidos",
	wlroles_card_warn_title: "Permissões perigosas",
	wlroles_card_high_title: "Cargos acima do meu",

	// Components V2 cards: /userinfo, /banner, /inviteinfo, /serverpic, /where, /vc, /snipe
	userinfo_label_badges: "Insígnias",
	userinfo_label_username: "Nome de utilizador",
	userinfo_label_created: "Conta criada",
	userinfo_label_joined: "Entrou no servidor",
	userinfo_label_nitro: "Nitro",
	userinfo_label_roles: "Cargos",
	userinfo_label_id: "ID",
	userinfo_card_loading: "A carregar o perfil…",
	banner_card_guild_title: "Banner de ${guild}",
	banner_card_user_title: "Banner de ${user}",
	inviteinfo_label_channel: "Canal",
	inviteinfo_label_inviter: "Convidado por",
	inviteinfo_label_created: "Servidor criado",
	inviteinfo_label_expires: "Expira",
	inviteinfo_label_members: "Membros",
	inviteinfo_label_online: "Online",
	inviteinfo_label_boosts: "Impulsos",
	inviteinfo_label_features: "Funcionalidades",
	serverpic_card_title: "Ícone de ${guild}",
	serverpic_card_no_icon: "Este servidor não tem ícone.",
	where_card_title: "Onde está ${member}",
	where_label_member: "Membro",
	where_label_channel: "Canal de voz",
	where_label_stream: "A transmitir",
	where_label_video: "Câmara",
	where_label_mute: "Microfone desligado",
	where_label_deaf: "Som desligado",
	vc_card_title: "Atividade de voz",
	vc_label_members: "Membros",
	vc_label_online: "Online",
	vc_label_in_voice: "Em voz",
	vc_label_streaming: "A transmitir",
	vc_label_boosts: "Impulsos",
	vc_label_camera: "Câmara ligada",
	vc_label_muted: "Silenciados",
	snipe_card_title: "Última mensagem eliminada",
	snipe_label_author: "Autor",
	snipe_label_sent: "Enviada",

	// Components V2 cards: /delrole, /derank, /massiverole, /massmove, /nickrole, /setmentionrole, /util bringall, /util move
	utils_label_member: "Membro",
	utils_label_role: "Cargo",
	utils_label_by: "Por",
	utils_label_failed: "Falhados",
	utils_label_from: "De",
	utils_label_to: "Para",
	utils_label_moved: "Movidos",
	utils_label_name_filter: "O nome contém",
	derank_card_progress: "A remover ${count} cargos de ${member}…",
	derank_card_title: "Membro despromovido",
	derank_label_removed: "Cargos removidos",
	massiverole_card_progress_add: "A adicionar o cargo a ${count} membros…",
	massiverole_card_progress_sub: "A remover o cargo de ${count} membros…",
	massiverole_card_title_add: "Cargo atribuído aos membros",
	massiverole_card_title_sub: "Cargo removido dos membros",
	massiverole_label_added: "Receberam",
	massiverole_label_already: "Já tinham",
	massiverole_label_removed: "Perderam",
	massiverole_label_without: "Não tinham",
	nickrole_label_skipped: "Ignorados",
	massmove_card_title: "Membros movidos",
	bringall_card_title: "Membros distribuídos",
	bringall_label_category: "Categoria",
	bringall_label_channels: "Canais de voz",
	setmentionrole_card_title: "Cargo de menção ativado",
	setmentionrole_card_desc:
		"Quando um membro me menciona, dou-lhe este cargo.",
	setmentionrole_card_note:
		"Só os membros cujo nome de utilizador ou nome visível contém este texto recebem o cargo. Se o retirarem, o cargo é removido, e devolvido quando o voltarem a pôr.",

	// Components V2 cards: /admin-users, /admin-roles, /allwebhooks, /role-members, /prevnames, /emojis, /leashlist, /locknamelist
	card_bot: "Bot",
	card_working: "Em curso…",
	card_label_requested_by: "Pedido por",
	card_label_failed: "Falhados",
	admin_users_card_title: "Administradores",
	admin_users_card_count: "${count} membros com a permissão de Administrador",
	admin_users_card_only_bots: "Só bots têm esta permissão.",
	admin_users_button_hide_bots: "Ocultar bots",
	admin_users_button_show_bots: "Mostrar bots",
	admin_users_card_done_title: "Administradores despromovidos",
	admin_users_label_unranked: "Membros despromovidos",
	admin_roles_card_title: "Cargos de administrador",
	admin_roles_card_count: "${count} cargos com a permissão de Administrador",
	admin_roles_card_managed: "Gerido por uma integração",
	admin_roles_card_done_title: "Permissão de administrador removida",
	admin_roles_label_modified: "Cargos modificados",
	allwebhooks_card_count: "${count} webhooks",
	allwebhooks_button_delete: "Eliminar tudo",
	role_members_card_title: "Membros de ${role}",
	role_members_card_count: "${count} membros",
	prevnames_card_title: "Nomes anteriores de ${user}",
	prevnames_card_count: "${count} nomes registados",
	prevnames_button_erase: "Apagar o meu histórico",
	prevnames_label_username: "Nome de utilizador",
	prevnames_label_display_name: "Nome de exibição",
	prevnames_label_nickname: "Alcunha em ${guild}",
	emoji_card_title: "Emojis adicionados",
	emoji_card_count: "${count} emojis criados em ${guild}",
	util_leashlist_card_count: "${count} trelas ativas",
	util_leashlist_card_expires: "Expira",
	util_locknamelist_card_count: "${count} alcunhas bloqueadas",
	util_locknamelist_card_by: "Bloqueado por ${user}",

	// Components V2 cards: /invites, /leaderboard, /addinvites, /removeinvites
	invites_card_title: "Estatísticas de convites",
	invites_label_total: "Total",
	invites_label_regular: "Normais",
	invites_label_left: "Saíram",
	invites_label_bonus: "Bónus",
	invites_label_invited_by: "Convidado por",
	leaderboard_card_title: "Classificação de convites",
	leaderboard_card_count: "${count} membros classificados em ${guild}",
	leaderboard_card_your_rank:
		"A tua posição: ${rank}/${count} com ${invites} convites",
	leaderboard_card_not_ranked: "Ainda não estás classificado.",
	leaderboard_card_empty: "Ninguém tem convites neste servidor ainda.",
	leaderboard_card_generated: "Gerado em ${elapsed} ms",

	// /invites inviter
	invites_inviter_card_title: "Ligações de convite",
	invites_inviter_invited_by_unknown:
		"Desconhecido — entrou antes do registo ou através do link personalizado.",
	invites_inviter_invited_title: "Convidados (${count})",
	invites_inviter_none: "${target} ainda não convidou ninguém.",
	invites_inviter_more: "e mais ${count}",

	// Components V2 cards: /fun caracteres, catsay, hack, hug, kiss, slap, love, poll, question, tweet, youtube
	caracteres_card_title: "Escolhe um estilo de texto",
	caracteres_card_result_title: "O teu texto em ${style}",
	caracteres_label_original: "Original",
	caracteres_label_converted: "Transformado",
	catsay_card_title: "O gato falou",
	hack_card_title: "Hack concluído",
	hack_label_ip: "Endereço IP",
	hack_label_email: "Email",
	hack_label_password: "Senha",
	hug_card_title: "Hora do abraço",
	hug_card_desc: "${author} dá um grande abraço a ${target}.",
	kiss_card_title: "Um beijinho",
	kiss_card_desc: "${author} dá um beijo a ${target}.",
	slap_card_title: "Uma chapada",
	slap_card_desc: "${author} dá uma chapada a ${target}.",
	love_card_title: "Calculadora do amor",
	love_card_desc: "**${user1}** + **${user2}** = `${percent}%` de amor",
	poll_card_title: "Sondagem de ${author}",
	poll_card_vote: "Reage com ${yes} para sim ou ${no} para não.",
	question_card_title: "${author} pergunta",
	question_label_question: "Pergunta",
	question_label_answer: "Resposta",
	tweet_card_title: "Nova publicação de ${user}",
	youtube_card_title: "Novo comentário de ${user}",

	// Components V2 cards: fun animal pictures (/cat /dog /dolphin /duck /fox /frog /panda /squirrel) and random results (/dice /heads-tails /number /rate /gay /trans /stench /transgender)
	fun_card_cat_title: "Miau",
	fun_card_dog_title: "Ão ão",
	fun_card_dolphin_title: "Iii-iii, clique clique",
	fun_card_duck_title: "Quá quá",
	fun_card_fox_title: "Wa-pa-pa-pa-pa",
	fun_card_frog_title: "Croac croac",
	fun_card_panda_title: "Mwaa",
	fun_card_squirrel_title: "Chic-chic",
	fun_card_animal_hint: "Uma imagem aleatória, só para ti.",
	fun_card_dice_title: "Lançamento de dados",
	fun_card_coinflip_title: "Cara ou coroa",
	fun_card_number_title: "Número aleatório",
	fun_card_gay_title: "Gay-ómetro",
	fun_card_trans_title: "Trans-ómetro",
	fun_card_stench_title: "Fedor-ómetro",
	fun_card_rate_title: "A minha nota",
	fun_card_transgender_title: "Avatar do orgulho trans",
	fun_label_dice: "Dados",
	fun_label_rolls: "Lançamentos",
	fun_label_total: "Total",
	fun_label_result: "Resultado",
	fun_label_range: "Intervalo",
	fun_label_score: "Pontuação",
	fun_label_rated: "Avaliado",

	// Components V2 cards: /ban, /kick, /baninfo, /banlist, /mutelist, /warnlist, /unwarn, /rolepanel
	mod_label_moderator: "Moderador",
	mod_label_warn_id: "ID do aviso",
	ban_card_title: "Membro banido",
	kick_card_title: "Membro expulso",
	baninfo_card_title: "Banimento de ${user}",
	banlist_card_title: "Membros banidos",
	banlist_card_count: "${count} membros banidos",
	mutelist_card_title: "Membros em castigo",
	mutelist_card_count: "${count} membros em castigo",
	mutelist_card_ends: "Termina ${time}",
	mutelist_button_unmute_all: "Remover todos os castigos",
	mutelist_card_cleared_title: "Castigos removidos",
	mutelist_card_cleared_desc: "${count} membros podem voltar a falar.",
	warnlist_card_title: "Avisos de ${user}",
	unwarn_card_title: "Aviso removido",
	warn_card_title: "Membro avisado",
	warn_err_self: "${emoji_No} Não te podes avisar a ti mesmo.",
	warn_err_bot: "${emoji_No} Os bots não podem ser avisados.",
	warn_err_above:
		"${emoji_No} Não podes avisar um membro cujo cargo mais alto é igual ou superior ao teu.",
	warn_dm_title: "Recebeste um aviso",
	warn_label_date: "Data",
	warn_label_active: "Avisos ativos",
	warn_label_note: "Nota da staff",
	warn_label_sanction: "Sanção automática",
	warn_auto_reason: "Sanção automática: ${count} avisos",
	warn_sanction_timeout: "Castigo temporário (${duration})",
	warn_sanction_kick: "Expulsão",
	warn_sanction_ban: "Banimento",
	warn_sanction_failed:
		"${sanction}, não aplicada: o iHorizon não pode sancionar este membro",
	warn_expire_note: "os avisos expiram após ${days} dias",
	warnlist_expired: "expirado",
	warnlist_card_active: "${active} ativos · ${count} no total",
	warnconfig_title: "Definições dos avisos",
	warnconfig_label_expiry: "Expiração",
	warnconfig_expiry_never: "Nunca: os avisos contam para sempre",
	warnconfig_expiry_days: "Após ${days} dias",
	warnconfig_label_rules: "Sanções automáticas",
	warnconfig_no_rules:
		"Nenhuma: os avisos nunca desencadeiam uma sanção sozinhos",
	warnconfig_rule_line: "**${count}** avisos → ${sanction}",
	warnconfig_saved: "Definições guardadas.",
	warnconfig_err_duration:
		"${emoji_No} Um castigo precisa de uma duração de 1 minuto a 28 dias (ex. `1h`, `2d`).",
	warnconfig_err_count: "${emoji_No} O limite deve ir de 1 a 100 avisos.",
	warnconfig_err_rules:
		"${emoji_No} 10 sanções automáticas no máximo: remove uma primeiro.",
	warnconfig_err_expiry:
		"${emoji_No} A expiração deve ir de 0 (nunca) a 365 dias.",
	warnconfig_err_sanction:
		"${emoji_No} Escolhe uma sanção para este limite (ou `none` para o remover).",
	warnconfig_hint:
		"Adicionar uma sanção: `/mod warnconfig threshold:3 sanction:timeout duration:1h` · removê-la: `sanction:none` · expiração: `expire-days:30` (0 = nunca)",
	clearwarn_card_title: "Avisos apagados",
	clearwarn_card_desc: "Os ${count} avisos de ${member} foram removidos.",
	clear_allwarns_card_title: "Todos os avisos eliminados",
	mod_label_duration: "Duração",
	mod_label_ends: "Termina",
	mod_label_channel: "Canal",
	mod_label_messages: "Mensagens apagadas",
	mod_label_target: "Aplica-se a",
	tempmute_card_title: "Membro de castigo",
	unmute_card_title: "Castigo retirado",
	unban_card_title: "Membro desbanido",
	tempban_card_title: "Membro banido temporariamente",
	temprole_card_title: "Cargo temporário atribuído",
	clear_card_title: "Mensagens apagadas",
	lock_card_title: "Canal bloqueado",
	unlock_card_title: "Canal desbloqueado",
	lockall_card_title: "Servidor bloqueado",
	unlockall_card_title: "Servidor desbloqueado",
	lockall_failed_label: "Não alterados",
	rolepanel_card_done_title: "Cargos atualizados",
	rolepanel_label_added: "Adicionados",
	rolepanel_label_removed: "Removidos",
	rolepanel_label_refused: "Recusados",

	// /stats rebuilt: Components V2 card and resvg pages
	stats_locale: "pt-PT",
	stats_view_overview: "Visão geral",
	stats_view_overview_desc: "Totais, tendência e canais favoritos",
	stats_view_rhythm: "Ritmo",
	stats_view_rhythm_desc: "Quando acontece, hora a hora",
	stats_view_members: "Membros",
	stats_view_members_desc: "Quem escreve e quem fica na voz",
	stats_view_channels: "Canais",
	stats_view_channels_desc: "Os canais de texto e voz mais ativos",
	stats_select_placeholder: "Escolhe uma vista",
	stats_label_messages: "Mensagens",
	stats_label_voice: "Tempo em voz",
	stats_label_active_days: "Dias ativos",
	stats_label_rank: "Posição",
	stats_label_active_members: "Membros ativos",
	stats_label_members: "Membros",
	stats_label_peak: "Pico",
	stats_label_avg_length: "Comprimento médio",
	stats_label_sessions: "Sessões de voz",
	stats_label_longest_session: "Sessão mais longa",
	stats_label_best_streak: "Melhor sequência",
	stats_note_change_up: "+${change} % vs semana passada",
	stats_note_change_down: "-${change} % vs semana passada",
	stats_note_new: "Novo esta semana",
	stats_note_steady: "Igual à semana passada",
	stats_note_streak: "Sequência de ${days} dias",
	stats_note_rank_of: "de ${count} membros",
	stats_note_unranked: "Ainda sem posição",
	stats_note_chars: "caracteres por mensagem",
	stats_note_avg_session: "${duration} em média",
	stats_note_days_in_row: "dias seguidos",
	stats_chart_daily: "Atividade diária",
	stats_chart_voice_minutes: "Voz (min)",
	stats_chart_messages_per_day: "Mensagens por dia",
	stats_text_channels: "Canais de texto",
	stats_voice_channels: "Canais de voz",
	stats_top_messages: "Mais mensagens",
	stats_top_voice: "Mais tempo em voz",
	stats_heat_messages: "Mensagens",
	stats_heat_voice: "Voz",
	stats_peak_note: "Pico: ${day} ${hour}",
	stats_empty: "Nada ainda",
	stats_footer_zone: "Horas em ${zone} · últimos 30 dias",
	stats_title_user: "Atividade de ${user}",
	stats_title_guild: "Atividade em ${guild}",
	stats_title_channel: "Atividade em ${channel}",
	stats_title_compare: "${a} e ${b}",
	stats_title_top_messages: "Top mensagens",
	stats_title_top_voice: "Top voz",
	stats_period_1d: "Últimas 24 horas",
	stats_period_7d: "Últimos 7 dias",
	stats_period_30d: "Últimos 30 dias",
	stats_insight_peak: "Mais ativo à ${day} por volta das ${hour}.",
	stats_insight_up: "${change} % mais mensagens do que na semana passada.",
	stats_insight_down: "${change} % menos mensagens do que na semana passada.",
	stats_insight_channel: "Canal favorito: ${channel}.",
	stats_insight_streak: "Ativo ${days} dias seguidos.",
	stats_insight_leader: "${user} lidera com ${value}.",
	stats_insight_compare:
		"${user} está à frente em ${count} de ${total} medidas.",
	stats_insight_tie: "Lado a lado.",
	stats_compare_same: "Escolhe dois membros diferentes.",
	stats_wrong_channel: "Escolhe um canal de texto ou de voz.",

	// /stats rebuilt: Components V2 card and resvg pages
	stats_card_no_data: "Nenhuma atividade registada nos últimos 30 dias.",

	// /music apo panel
	music_apo_panel_title: "Equalizer APO",
	music_apo_panel_on: "Módulo ativado",
	music_apo_panel_off: "Módulo desativado",
	music_apo_panel_applied: "Aplicada por padrão: **${name}**",
	music_apo_panel_nothing_applied: "Nenhuma configuração aplicada por padrão",
	music_apo_panel_count:
		"${count}/${max} configurações · a aplicada molda tudo o que o servidor toca",
	music_apo_panel_empty:
		"Ainda não há configurações. Adiciona um ficheiro .txt do Equalizer APO com o botão abaixo.",
	music_apo_badge_applied: "Aplicada",
	music_apo_badge_frozen: "Congelada",
	music_apo_config_meta:
		"por ${user} · alterada ${time} · ${lines} linhas · ${size}",
	music_apo_button_manage: "Gerir",
	music_apo_button_add: "Adicionar configuração",
	music_apo_button_enable: "Ativar",
	music_apo_button_disable: "Desativar",
	music_apo_button_apply: "Aplicar por padrão",
	music_apo_button_unapply: "Deixar de aplicar",
	music_apo_button_rename: "Mudar o nome",
	music_apo_button_replace: "Substituir ficheiro",
	music_apo_button_freeze: "Congelar",
	music_apo_button_unfreeze: "Descongelar",
	music_apo_button_delete: "Eliminar",
	music_apo_button_confirm_delete: "Eliminar definitivamente",
	music_apo_button_cancel: "Cancelar",
	music_apo_frozen_note:
		"Congelada por ${user}: pode ser aplicada, mas não renomeada, substituída nem eliminada.",
	music_apo_confirm_delete: "Eliminar **${name}**? Não pode ser desfeito.",
	music_apo_modal_add_title: "Adicionar configuração APO",
	music_apo_modal_replace_title: "Substituir o ficheiro",
	music_apo_modal_rename_title: "Mudar o nome da configuração",
	music_apo_field_name: "Nome",
	music_apo_field_name_desc:
		"Mostrado no painel, no máximo ${max} caracteres",
	music_apo_field_file: "Ficheiro do Equalizer APO",
	music_apo_field_file_desc:
		"Um ficheiro .txt, no máximo ${kb} KiB e ${lines} linhas de comandos",
	music_apo_no_permission:
		"${emoji} Só os administradores e donos do servidor podem gerir as suas configurações APO.",
	music_apo_full:
		"${emoji} Este servidor já tem ${max} configurações. Elimina uma primeiro.",
	music_apo_name_taken:
		"${emoji} Já existe uma configuração chamada **${name}**.",
	music_apo_name_empty: "${emoji} Dá um nome à configuração.",
	music_apo_not_txt: "${emoji} Envia um ficheiro .txt.",
	music_apo_too_big: "${emoji} O ficheiro ultrapassa ${kb} KiB.",
	music_apo_too_many_lines:
		"${emoji} O ficheiro tem mais de ${lines} linhas de comandos.",
	music_apo_empty_file: "${emoji} O ficheiro está vazio.",
	music_apo_frozen:
		"${emoji} **${name}** está congelada: descongela-a primeiro.",
	music_apo_cannot_unfreeze:
		"${emoji} Só ${user}, os donos do servidor ou do bot podem descongelá-la.",
	music_apo_saved: "${emoji} **${name}** guardada (${stages} etapas).",
	// /shards
	shards_title: "Shards",
	shards_description:
		"O ${botName} roda em ${shardCount} shards: cada um é um processo que cuida de uma parte dos servidores.",
	shards_state: "Estado",
	shards_here: "Este servidor está no shard **${shardId}**.",
	shards_browse: "Passe as páginas para ver cada shard.",
	shards_this_server: "Shard deste servidor",
	shards_share: "${percent}% dos servidores",
	shards_offline: "Este shard não responde: está reiniciando ou travado.",
	// /shards (bot owners) and the shard card
	shardinfo_title: "Informações dos shards",
	shardinfo_location:
		"Este servidor está no shard **${shardId}**. Comando tratado pelo shard **${handlerShardId}**, processo `${pid}`.",
	shardinfo_member_data:
		"Número de membros: **${exactCount}** exatos, **${approximateCount}** aproximados, **${missingCount}** em falta",
	shardinfo_offline_shards: "Shards sem resposta: ${shards}",
	shardinfo_section_unavailable: "Servidores indisponíveis",
	shardinfo_section_approximate: "Servidores com número aproximado",
	shardinfo_section_missing: "Servidores sem dados de membros",
	shardinfo_card_title: "Shards do iHorizon",
	shardinfo_card_summary: "Gerado pelo shard ${shardId} · processo ${pid}",
	shardinfo_card_pill: "${onlineCount}/${shardCount} online",
	shardinfo_card_shard: "Shard ${shardId}",
	shardinfo_card_state_online: "Online",
	shardinfo_card_state_starting: "A ligar",
	shardinfo_card_state_offline: "Offline",
	shardinfo_card_no_response: "Sem resposta",
	shardinfo_card_servers: "Servidores",
	shardinfo_card_servers_unit: "servidores",
	shardinfo_card_servers_detail: "${unavailableCount} indisponíveis",
	shardinfo_card_members: "Membros",
	shardinfo_card_members_detail: "${averageCount} por servidor",
	shardinfo_card_ping: "Ping médio",
	shardinfo_card_ping_detail: "Máximo: ${ping}",
	shardinfo_card_shard_ping: "Ping",
	shardinfo_card_memory: "Memória",
	shardinfo_card_memory_detail: "${size} por shard",
	shardinfo_card_voice: "Voz",
	shardinfo_card_voice_detail: "${channelCount} canais",
	shardinfo_card_channels: "Canais",
	shardinfo_card_uptime: "Atividade",
	shardinfo_card_chart_servers: "Servidores por shard",
	shardinfo_card_chart_members: "Membros por shard",
	shardinfo_card_chart_average: "Média: ${value}",
	shardinfo_card_unit_day: "d",
	shardinfo_card_unit_hour: "h",
	shardinfo_card_unit_minute: "min",
	// ?status-embed
	status_panel_title: "# ${emoji_Logo} Estado do iHorizon",
	status_panel_headline:
		"${state} **${label}** · ${upCount}/${totalCount} serviços online",
	status_panel_label_operational: "Todos os sistemas operacionais",
	status_panel_label_maintenance: "Manutenção em curso",
	status_panel_label_degraded: "Falha parcial",
	status_panel_label_major: "Falha grave",
	status_panel_button: "Página de estado",
	status_panel_group: "### ${emoji_Server_Stats} ${name}",
	status_panel_group_core: "Serviços principais",
	status_panel_service_gateway: "HorizonGateway (API)",
	status_panel_service_wavyzon: "Wavyzon (música)",
	status_panel_service_website: "Site do iHorizon",
	status_panel_row: "${status} **${name}** · ${detail}",
	status_panel_row_detail: "`${ping} ms` · `${uptime}`",
	status_panel_row_offline: "Offline",
	status_panel_row_maintenance: "Em manutenção",
	status_panel_row_pending: "A verificar",
	status_panel_incident: "### ${emoji_Warning_Icon} ${title}\n${content}",
	status_panel_footer:
		"-# ${emoji_Timer} Atualizado ${time} · renovado a cada minuto",
	status_panel_kuma_unavailable:
		"-# ${emoji_Warn} O Uptime Kuma está inacessível, a mostrar as verificações do bot.",
	status_panel_loading:
		"${emoji_Discord_Loading} A carregar o painel de estado...",
	status_panel_card_title: "Estado da infraestrutura",
	status_panel_card_summary: "${upCount}/${totalCount} serviços online",
	status_panel_card_uptime_24h: "Disponibilidade 24h",
	status_panel_card_uptime_30d: "Disponibilidade 30d",
	status_panel_card_response: "Resposta média",
	status_panel_card_ws: "Ping do Discord",
	status_panel_card_col_history: "Últimas 60 verificações",
	status_panel_card_col_ping: "Ping",
	status_panel_card_col_uptime: "30d",
	status_panel_card_chart: "Tempo de resposta médio",

	// i18n sweep 2026-11: buttons, embeds and selects that were hard-coded
	button_invite_ihorizon: "Convidar o iHorizon",
	dm_only_server_desc:
		"# Ups!\n\nEstás a usar o iHorizon numa conversa privada, mas este comando só funciona num servidor Discord.\n\nAdiciona-me a um servidor para o usar!",
	topgg_vote_button: "Votar no iHorizon",
	dm_message_from: "Mensagem de ${guild}",
	dm_message_by: "Mensagem de ${user}",
	ticket_panel_button_saved: "Guardado",
	economy_balance_wallet_title: "Carteira de ${user}",
	reactionroles_help_embed_title: "Ajuda de /reactionroles",
	command_error_title: "**O comando encontrou um problema.**",
	command_error_report: "**Por favor, reporta este problema com `/report`.**",
	command_cannot_answer_dm:
		"${emoji_No} Não consegui responder ao teu comando em ${channel} em **${guildName}**: falta-me ${permissions} nesse canal. Pede a um administrador do servidor para mos dar, ou usa o comando noutro canal.",
	guild_blacklisted_leave_desc:
		"Olá <@${ownerId}>, lamento, mas estás na lista negra do iHorizon.\nPor isso, vou sair do teu servidor. Se tiveres dúvidas, contacta os meus programadores.\n\nObrigado pela compreensão.",
	owner_guild_title: "Donos do servidor",
	var_discord_permission: "Permissão do Discord",
	rate_nothing: "nada",
	embed_default_footer: "Rodapé",
	music_history_file_title:
		"Histórico musical de ${guild} (últimos 30 dias, do mais recente)",
	music_history_requested_by: "pedido por ${user}",
	music_history_live: "em direto",
	tempvoice_region_singapore: "Singapura",
	tempvoice_region_sydney: "Austrália (Sydney)",
	tempvoice_region_russia: "Rússia",
	tempvoice_region_india: "Índia",
	tempvoice_region_hongkong: "Hong Kong",
	tempvoice_region_southafrica: "África do Sul",
	tempvoice_region_rotterdam: "Países Baixos (Roterdão)",
	tempvoice_region_japan: "Japão (Tóquio)",
	tempvoice_region_southkorea: "Coreia do Sul",
	tempvoice_region_useast: "EUA Este",
	tempvoice_region_ussouth: "EUA Sul",
	tempvoice_region_uswest: "EUA Oeste",
	tempvoice_region_uscentral: "EUA Centro",
	tempvoice_region_brazil: "Brasil",

	// logs V2 cards
	logs_ban_add_title: "Membro banido",
	logs_ban_remove_title: "Membro desbanido",
	logs_kick_title: "Membro expulso",
	logs_boost_add_title: "Novo boost",
	logs_boost_remove_title: "Boost removido",
	logs_channel_update_title: "Canal atualizado",
	logs_message_delete_title: "Mensagem eliminada",
	logs_message_update_title: "Mensagem editada",
	logs_roles_update_title: "Cargos atualizados",
	logs_voice_title: "Atividade de voz",
	logs_channel_label: "Canal",
	logs_jump_to_message: "Ir para a mensagem",
	logs_message_delete_embeds:
		"Os embeds da mensagem (${count}) aparecem logo abaixo.",

	// schedule V2 cards
	schedule_reminder_title:
		"O lembrete #${scheduleCode} chegou ao fim do prazo!",

	// invites V2 cards
	invites_reset_title: "Repor o gestor de convites",

	// economy V2 cards
	economy_leaderboard_your_rank:
		"A tua posição: **#${rank}** de ${count} · ${wealth}",
	economy_leaderboard_not_ranked: "Ainda não estás na classificação.",
	economy_leaderboard_count: "${count} membro(s) na classificação",

	// guildconfig V2 cards
	guildconfig_perm_level: "Nível ${level}",
	guildconfig_antiexe_enabled:
		"🔐 **Anti-Bin** ativado: os ficheiros executáveis serão removidos.",
	guildconfig_antiexe_disabled:
		"🔓 **Anti-Bin** desativado: os ficheiros executáveis voltam a ser permitidos.",
	guildconfig_list_react_title: "Reações automáticas",

	// hard-coded strings
	warn_reason_piconly: "Sanção automática: canal só de imagens",
	warn_reason_antiexe: "Anti-Exe: enviou um ficheiro executável",
	warn_reason_punishpub: "Sanção automática: publicidade",
	warn_reason_antispam: "Sanção automática: spam",
	automod_block_custom_message: "Esta mensagem foi bloqueada pelo iHorizon",
	derogation_role_name: "gerido pelo iHorizon",
	ticket_transcript_footer: "Mensagens exportadas: {count}",
	music_playlist_fallback_name: "Playlist do ${platform}",
	music_apo_node_unreachable:
		"não é possível contactar o servidor de áudio (${message})",

	// owner list refusal
	owner_list_not_allowed:
		"Só o dono do servidor e os membros da lista de donos do servidor podem usar este comando.",

	// owner list & permission rules fix
	owner_list_only_discord_owner:
		"Só o dono do servidor (o dono no Discord) pode retirar alguém da lista de donos ou pôr na lista negra um membro dessa lista.",

	// warnings fix
	warn_err_owner:
		"${emoji_No} Não podes advertir o proprietário do servidor.",
	warn_sanction_kept:
		"${sanction} não aplicado: o castigo atual do membro dura mais e é mantido (termina ${until})",
	clear_allwarns_log_desc:
		"Foram removidas ${count} advertências de ${members} membros.",

	// embeds fix
	embed_replace_not_bot_message:
		"Só consigo substituir o embed de uma mensagem que eu próprio enviei!",
	embed_save_uploads_dropped:
		"-# As imagens carregadas como ficheiro não ficam guardadas num embed guardado: só existem nesta mensagem. Usa uma ligação de imagem para que apareça em todo o lado onde este ID for usado.",

	// authrestore fix
	rc_forcejoin_nobody:
		"Todos os membros verificados já estão neste servidor: não há ninguém para adicionar. A tua chave não mudou.",
	rc_forcejoin_failed:
		"A entrada forçada não conseguiu começar: o HorizonGateway recusou-a ou não está acessível. Ninguém foi adicionado e a tua chave não mudou.",
	rc_forcejoin_stopped:
		"A entrada forçada parou antes do fim. Os membros contados acima foram adicionados e a tua chave já foi substituída: segue a nova.",

	// logs fix
	logs_antispam_title_mute: "[AntiSpam] Novo silenciamento",
	logs_antispam_title_kick: "[AntiSpam] Nova expulsão",
	logs_antispam_title_ban: "[AntiSpam] Novo banimento",
	logs_antispam_desc_mute: "${bot} **silenciou** ${user}",
	logs_antispam_desc_kick: "${bot} **expulsou** ${user}",
	logs_antispam_desc_ban: "${bot} **baniu** ${user}",

	// backup refusal
	backup_use_not_allowed:
		"Só o dono do servidor pode usar as cópias de segurança aqui. Pode abri-las a todos os administradores com `/backup manage`.",

	// authrestore fix
	rc_set_key_already_set:
		"Este servidor já tem uma chave AuthRestore, por isso não criei outra: voltar a executar `/authrestore set` substituí-la-ia e a chave atual deixaria de funcionar.\nPara recomeçar com uma nova chave, executa primeiro `/authrestore delete` (remove o botão de verificação; os membros já verificados são mantidos) e depois volta a executar `/authrestore set`.",

	// google forms
	gforms_new_response: "Nova resposta a **${form}**",
	gforms_test_mark: "Resposta de teste: não é contabilizada nas estatísticas",
	gforms_label_member: "Membro",
	gforms_member_not_found: "${query} (não encontrado no servidor)",
	gforms_label_submitted: "Enviada",
	gforms_no_answer: "Sem resposta",
	gforms_more_answers: "+${count} respostas adicionais",
	gforms_role_reason: "Resposta do Google Forms (${name})",
	gforms_review_accept: "Aceitar",
	gforms_review_refuse: "Recusar",
	gforms_review_pending: "À espera de uma decisão",
	gforms_review_accepted: "✅ Aceite por ${user} ${time}",
	gforms_review_refused: "❌ Recusada por ${user} ${time}",
	gforms_review_reason: "Motivo: ${reason}",
	gforms_review_not_reviewer:
		"Só os revisores deste formulário podem decidir.",
	gforms_review_already: "Esta candidatura já foi decidida.",
	gforms_review_not_found: "Esta candidatura já não existe.",
	gforms_review_modal_title: "Recusar a candidatura",
	gforms_review_modal_reason: "Motivo (opcional, enviado ao candidato)",
	gforms_review_dm_title: "A tua candidatura",
	gforms_review_dm_accepted:
		"A tua candidatura **${name}** em **${guild}** foi aceite.",
	gforms_review_dm_refused:
		"A tua candidatura **${name}** em **${guild}** foi recusada.",
	gforms_blacklist_refused:
		"❌ Recusada automaticamente: lista negra (${list})",
	gforms_blacklist_no_roles: "Cargos não atribuídos: lista negra (${list})",
	gforms_blacklist_form: "este formulário",
	gforms_blacklist_server: "servidor",
	gforms_blacklist_bot: "global do iHorizon",
	gforms_blacklist_by: "Automático (lista negra)",
	gforms_blacklist_reason: "Candidato numa lista negra (${list})",

	// /confession panel
	confession_panel_button_default_label: "Confessar",
	confession_card_title: "Confissões anónimas",
	confession_card_text:
		"Tens algo para desabafar? Escreve aqui, ninguém precisa de saber que foste tu.",
	confession_card_anonymous:
		"**Anónima por predefinição**: o teu nome só aparece se escolheres mostrá-lo no formulário.",
	confession_card_logs:
		"**Moderada**: se os registos de confissões estiverem ativos, a equipa do servidor pode ver quem escreveu uma confissão.",
	confession_card_thread:
		"**Respostas**: cada confissão abre um tópico, e o seu botão permite a todos responder anonimamente.",
	confession_card_cooldown: "**Tempo entre duas confissões**: ${time}",
	confession_card_paused: "As confissões estão desativadas por agora.",
	confession_card_signed: "Assinada por ${author}",
	confession_card_unsigned: "Anónima",
	confession_reply_card: "Resposta anónima",
	confession_panel_title: "Painel de confissões",
	confession_panel_state_on: "As confissões estão ativadas",
	confession_panel_state_off: "As confissões estão desativadas",
	confession_panel_field_channel: "Canal do painel",
	confession_panel_no_channel: "ainda não publicado",
	confession_panel_field_threads: "Tópicos de discussão",
	confession_panel_value_on: "ativados",
	confession_panel_value_off: "desativados",
	confession_panel_field_cooldown: "Intervalo",
	confession_panel_field_embed: "Embed",
	confession_panel_embed_default: "o cartão do iHorizon",
	confession_panel_embed_missing:
		"`${code}` não encontrado, o embed padrão é mostrado",
	confession_panel_field_button: "Botão",
	confession_panel_channel_placeholder: "Publicar o painel em…",
	confession_panel_action_enable: "Ativar",
	confession_panel_action_disable: "Desativar",
	confession_panel_action_threads_on: "Ativar tópicos",
	confession_panel_action_threads_off: "Desativar tópicos",
	confession_panel_action_cooldown: "Intervalo",
	confession_panel_action_edit_button: "Texto e emoji",
	confession_panel_action_reset_button: "Repor botão",
	confession_panel_action_embed: "Código de embed",
	confession_panel_style_placeholder: "Cor do botão",
	confession_panel_style_primary: "Azul",
	confession_panel_style_secondary: "Cinzento",
	confession_panel_style_success: "Verde",
	confession_panel_style_danger: "Vermelho",
	confession_panel_modal_cooldown_title: "Intervalo entre confissões",
	confession_panel_modal_cooldown_label: "Tempo entre duas confissões",
	confession_panel_modal_cooldown_desc: "Por exemplo 30s, 10m ou 3h.",
	confession_panel_modal_button_title: "Botão do painel",
	confession_panel_modal_label_label: "Texto",
	confession_panel_modal_label_desc:
		"De 1 a 80 caracteres. Vazio: «${default}».",
	confession_panel_modal_emoji_label: "Emoji",
	confession_panel_modal_emoji_desc:
		"Um emoji unicode ou do servidor (<:nome:id>). Vazio: nenhum.",
	confession_panel_modal_embed_title: "Embed do painel",
	confession_panel_modal_embed_label: "Código de embed",
	confession_panel_modal_embed_desc:
		"Um código guardado com /embed. Vazio: o embed padrão.",
	confession_panel_emoji_invalid:
		"Isto não é um emoji que possa ir num botão.",
	confession_panel_emoji_unusable:
		"Não posso usar este emoji: tem de ser deste servidor.",
	confession_panel_embed_not_found:
		"Nenhum embed encontrado com o código `${code}`.",
	confession_panel_cooldown_invalid:
		"Este tempo não é válido. Use por exemplo 30s, 10m ou 3h.",
	confession_panel_channel_no_access:
		"Tem de poder ver ${channel} e enviar mensagens lá.",
	confession_panel_send_failed:
		"Não consegui publicar o painel em ${channel}: verifique as minhas permissões lá.",
	confession_panel_posted: "Painel publicado em ${channel}.",
	confession_panel_saved: "Guardado.",
	confession_panel_saved_refreshed:
		"Guardado, o painel publicado foi atualizado.",
	confession_panel_saved_not_refreshed:
		"Guardado. Não foi possível atualizar o painel publicado: escolha de novo o seu canal para o publicar outra vez.",
	confession_panel_expired: "Este painel expirou, execute o comando de novo.",

	// Music library on Discord: Love button, /music playlist
	music_love_button: "Gosto",
	music_love_added:
		"${emoji_Player_Love} **${track}** está agora nas tuas ${playlist}.",
	music_love_already: "**${track}** já está nas tuas ${playlist}.",
	music_love_remove_button: "Remover de ${playlist}",
	music_love_removed: "**${track}** foi removida das tuas ${playlist}.",
	music_love_limit:
		"As tuas ${playlist} estão cheias (${max} no máximo): remove algumas primeiro no leitor do painel.",
	music_love_unavailable:
		"**${track}** não pode ser adicionada às tuas ${playlist}.",
	music_playlist_title: "A tua biblioteca de música",
	music_playlist_stats: "Playlists: ${playlists}/${max}",
	music_playlist_tracks: "Músicas: ${count}",
	music_playlist_no_playlists:
		"Ainda sem playlists: cria-as no leitor do painel.",
	music_playlist_empty:
		"A tua biblioteca está vazia por agora. Carrega em **${button}** no leitor para guardar a música atual nas tuas ${playlist}, ou cria playlists no painel: ${url}",
	music_playlist_select: "Abrir uma playlist",
	music_playlist_play: "Reproduzir",
	music_playlist_back: "Voltar",
	music_playlist_no_tracks: "Esta lista está vazia.",
	music_playlist_queued:
		"**${name}** foi adicionada à fila (músicas: ${count}).",
	music_playlist_not_found:
		"Nenhuma playlist encontrada com esse nome: eis a tua biblioteca.",
	music_playlist_gone: "Esta playlist já não existe.",

	// Boost message (/guildconfig set boost-message)
	boostmsg_panel_title: "Mensagem de impulso",
	boostmsg_panel_desc:
		"Agradeça aos membros que impulsionam o servidor e despeça-se quando o impulso terminar.",
	boostmsg_side_boost: "Impulso",
	boostmsg_side_unboost: "Fim do impulso",
	boostmsg_field_status: "Estado:",
	boostmsg_field_channel: "Canal:",
	boostmsg_field_dm: "Mensagem direta:",
	boostmsg_field_text: "Texto:",
	boostmsg_field_embed: "Embed:",
	boostmsg_field_message: "Mensagem",
	boostmsg_field_variables: "Variáveis",
	boostmsg_on: "Ativado",
	boostmsg_off: "Desativado",
	boostmsg_none: "Nenhum",
	boostmsg_default_label: "texto predefinido",
	boostmsg_text_needed_hint: "Sem embed, o texto é enviado mesmo assim.",
	boostmsg_no_target_hint:
		"Ativado, mas nada será enviado: escolha um canal ou ative a mensagem direta.",
	boostmsg_variables_help:
		"{boostCount}: número de impulsos do servidor · {boostTier}: nível de impulso (0 a 3)",
	boostmsg_button_enable: "Ativar",
	boostmsg_button_disable: "Desativar",
	boostmsg_button_dm_enable: "Ativar DM",
	boostmsg_button_dm_disable: "Desativar DM",
	boostmsg_button_text_enable: "Ativar texto",
	boostmsg_button_text_disable: "Desativar texto",
	boostmsg_button_message: "Editar mensagem",
	boostmsg_button_embed: "Código do embed",
	boostmsg_button_test: "Enviar um teste",
	boostmsg_channel_placeholder:
		"Canal onde a mensagem é publicada (vazio = nenhum)",
	boostmsg_channel_invalid:
		"Este canal não pode ser usado: escolha um canal de texto ou de anúncios.",
	boostmsg_channel_no_access:
		"Você precisa ver ${channel} e enviar mensagens nele para escolhê-lo.",
	boostmsg_channel_bot_no_access:
		"Não consigo ver ${channel} ou enviar mensagens nele: dê-me acesso primeiro.",
	boostmsg_modal_message_title: "Mensagem de impulso",
	boostmsg_modal_message_label: "Mensagem (vazio = texto predefinido)",
	boostmsg_modal_embed_title: "Código do embed",
	boostmsg_modal_embed_label: "Código do embed (vazio = nenhum)",
	boostmsg_embed_not_found:
		"Nenhum embed está salvo com o código `${embed_id}`: nada foi alterado.",
	boostmsg_test_tag: "Teste da mensagem de impulso (${side})",
	boostmsg_test_nothing:
		"Nada para enviar: escolha um canal ou ative a mensagem direta.",
	boostmsg_test_channel_ok: "Teste publicado em ${channel}.",
	boostmsg_test_channel_fail:
		"Não foi possível publicar o teste em ${channel} (faltam permissões?).",
	boostmsg_test_dm_ok: "Teste enviado por mensagem direta.",
	boostmsg_test_dm_fail:
		"Não foi possível entregar a DM (mensagens diretas fechadas?).",
	boostmsg_default_boost:
		"💎 Muito obrigado, {memberMention}, por impulsionar **{guildName}**! Graças a ti, o servidor tem agora {boostCount} impulsos (nível {boostTier}).",
	boostmsg_default_unboost:
		"{memberMention} já não impulsiona **{guildName}**. Obrigado pelo teu apoio durante todo este tempo! 💜",

	// Bot banner (help, temporary voice panels): https://bot.ihorizon.org/assets/img/banner/ihrz_{lang}.png, rendered by the ihorizon-videos project
	banner_tagline: "Um só bot. Tudo."
} satisfies LanguageData;
