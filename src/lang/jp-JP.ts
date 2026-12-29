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
	guildconfig_ai_assistant_enabled: "iHorizon の AI アシスタントがこのサーバーで有効になりました。",
	guildconfig_ai_assistant_disabled: "iHorizon の AI アシスタントがこのサーバーで無効になりました。メンションに応答しなくなります。",
	// Basic language file for iHorizon Discord Bot
	// jp-JP: Japanesse

	// Variable
	var_member: "メンバー",
	var_user: "ユーザー",
	var_author: "著者",
	var_reason: "理由",
	var_guild: "ギルド",
	var_sanction: "制裁",
	var_time: "時間",
	var_message: "メッセージ",
	var_no_set: "設定されていない",
	var_none: "なし",
	var_roles: "役割",
	var_names: "名前",
	var_text_channel: "テキストチャンネル",
	var_voice_channel: "ボイスチャンネル",
	var_creator: "作成者",
	var_doesnt_have_permissions:
		"この操作を行う権限がありません。{permission} 権限が必要です。",
	var_ihorizon: "iHorizon",
	var_developer: "開発者",
	var_chance: "チャンス",
	var_other: "その他",
	var_unknown: "不明",
	var_secure: "安全",
	var_unsecure: "安全でない",
	var_prefix: "プレフィックス",
	var_slash: "スラッシュ",
	var_discord: "ディスコード",
	var_network: "ネットワーク",
	var_latency: "レイテンシ",
	var_bot: "ボット",
	var_true: "真",
	var_false: "偽",
	var_enabled: "有効",
	var_disabled: "無効",
	var_yes: "はい",
	var_no: "いいえ",
	var_colour: "色",
	var_length: "長さ",
	var_good: "良い",
	var_size: "サイズ",
	var_level: "レベル",
	var_add: "追加",
	var_remove: "削除",
	var_edit: "編集",
	var_confirm: "確認",
	var_succes: "成功",
	var_page: "ページ",
	var_previous: "前へ",
	var_next: "次へ",
	var_permission: "権限",
	var_usage: "使用法",
	var_aliases: "エイリアス",
	var_dont_have_perm: "必要な権限がありません。({perm}権限が必要です)",
	var_bot_missing_perm:
		"ここではこの操作を実行できません。{perm}権限がありません。私のロールに付与してから、もう一度お試しください。",
	var_price: "価格",
	var_boost: "ブースト",
	var_uses: "使用回数",
	var_vc_stats: "音声統計",
	var_1d: "1日",
	var_7d: "7日",
	var_14d: "14日",
	var_year: "年",
	var_mo: "月",
	var_w: "週",
	var_d: "日",
	var_h: "時間",
	var_m: "分",
	var_s: "秒",
	var_ms: "ミリ秒",
	var_banned_user: "BANされたユーザー",
	var_no_one_banned: "このサーバーでBANされているユーザーはいません。",
	var_category: "カテゴリー",
	var_total: "合計",
	var_online_members: "オンラインメンバー",
	var_boost_level: "ブーストレベル",
	var_features: "機能",
	var_guild_icon: "サーバーアイコン",
	var_guild_banner: "サーバーバナー",
	var_guild_splash: "サーバースプラッシュ",
	var_unknown_guild_name: "不明なサーバー名",
	var_preview: "プレビュー",
	var_form: "フォーム",
	var_original_message: "元のメッセージ",
	var_click_here: "ここをクリック",
	var_s_message: "{nickname}のメッセージ",
	var_source: "音楽提供: ",
	var_online_call: "ボイスチャンネルに参加中",
	var_online: "オンライン",
	var_stream: "配信中",
	var_boosts: "ブースト",
	var_muted: "ミュート中",
	var_camera: "カメラオン",

	// Discord Permission Name
	perm_createinstantinvite_name: "インスタント招待を作成",
	perm_kickmembers_name: "メンバーをキック",
	perm_banmembers_name: "メンバーを禁止",
	perm_administrator_name: "管理者",
	perm_managechannels_name: "チャンネルを管理",
	perm_manageguild_name: "サーバーを管理",
	perm_addreactions_name: "リアクションを追加",
	perm_viewauditlog_name: "監査ログを表示",
	perm_priorityspeaker_name: "優先スピーカー",
	perm_stream_name: "配信",
	perm_viewchannel_name: "チャンネルを見る",
	perm_sendmessages_name: "メッセージを送信",
	perm_sendttsmessages_name: "TTSメッセージを送信",
	perm_managemessages_name: "メッセージを管理",
	perm_embedlinks_name: "リンクを埋め込み",
	perm_attachfiles_name: "ファイルを添付",
	perm_readmessagehistory_name: "メッセージ履歴を読む",
	perm_mentioneveryone_name: "全員をメンション",
	perm_useexternalemojis_name: "外部絵文字を使用",
	perm_viewguildinsights_name: "サーバーのインサイトを表示",
	perm_connect_name: "接続",
	perm_speak_name: "発言",
	perm_mutemembers_name: "メンバーをミュート",
	perm_deafenmembers_name: "メンバーをデフン",
	perm_movemembers_name: "メンバーを移動",
	perm_usevad_name: "音声アクティビティを使用",
	perm_changenickname_name: "ニックネームを変更",
	perm_managenicknames_name: "ニックネームを管理",
	perm_manageroles_name: "ロールを管理",
	perm_managewebhooks_name: "Webhookを管理",
	perm_manageemojisandstickers_name: "絵文字とステッカーを管理",
	perm_manageguildexpressions_name: "サーバー表現を管理",
	perm_useapplicationcommands_name: "アプリコマンドを使用",
	perm_requesttospeak_name: "発言をリクエスト",
	perm_manageevents_name: "イベントを管理",
	perm_managethreads_name: "スレッドを管理",
	perm_createpublicthreads_name: "公開スレッドを作成",
	perm_createprivatethreads_name: "非公開スレッドを作成",
	perm_useexternalstickers_name: "外部ステッカーを使用",
	perm_sendmessagesinthreads_name: "スレッドでメッセージを送信",
	perm_useembeddedactivities_name: "埋め込みアクティビティを使用",
	perm_moderatemembers_name: "メンバーをモデレート",
	perm_viewcreatormonetizationanalytics_name: "収益化分析を表示",
	perm_usesoundboard_name: "サウンドボードを使用",
	perm_createguildexpressions_name: "サーバー表現を作成",
	perm_createevents_name: "イベントを作成",
	perm_useexternalsounds_name: "外部サウンドを使用",
	perm_sendvoicemessages_name: "音声メッセージを送信",
	perm_sendpolls_name: "投票を送信",
	perm_useexternalapps_name: "外部アプリを使用",

	// Ticket commands
	// /add, /close, /delete, /sethereticket, /open, /remove, /transript, /disableticket
	ticket_disabled_command: "このコマンドは管理者によって無効化されています！",

	// /add
	add_disabled_command: "このコマンドは管理者によって無効化されています！",
	add_command_work: "${memberTag} をチケットに追加しました！",
	add_command_error: "エラーが発生しました。もう一度お試しください。",

	// /close
	close_disabled_command: "このコマンドは管理者によって無効化されています！",
	close_title_sourcebin: "iHorizon によるチケットのトランスクリプト",
	close_description_sourcebin: " ",
	close_error_command: "エラーが発生しました。もう一度お試しください。",
	close_command_work_channel:
		"チケットを終了しました。iHorizon からトランスクリプトが送信されました。",
	close_command_work_notify_channel: "チケットは正常に終了しました！",
	close_command_error: "エラーが発生しました。もう一度お試しください。",
	close_not_in_ticket:
		"チケットチャンネルの外でこのコマンドを使用することはできません！",

	// /delete
	delete_disabled_command: "このコマンドは管理者によって無効化されています！",
	delete_not_in_ticket:
		"チケットチャンネルの外でこのコマンドを使用することはできません！",
	ticket_deleted:
		"チケット ${ticketOwnerMention} は <@${deletedByUserId}> によって削除されました。トランスクリプトはこちらです：",

	// /sethereticket
	sethereticket_panel_select_embed_desc:
		"# パネル名\n```${panelName}```\n{msg}\n\n## カテゴリー\n```{category}```\n",

	// /open
	open_disabled_command:
		"管理者がチケットコマンドを無効にしたため、このコマンドを使用することはできません！",
	open_command_work: "${channel} を再度開きました。",
	open_command_error: "エラーが発生しました。もう一度お試しください。",
	open_not_in_ticket:
		"このコマンドはチケットチャンネル以外では使用できません！",

	// /remove
	remove_disabled_command:
		"管理者がチケットコマンドを無効にしたため、このコマンドを使用することはできません！",
	remove_not_in_ticket:
		"このコマンドはチケットチャンネル以外では使用できません！",
	remove_command_error: "エラーが発生しました。もう一度お試しください。",
	remove_command_work: "${memberTag} をチケットから削除しました！",

	// /transript
	transript_disabled_command:
		"管理者がチケットコマンドを無効にしたため、このコマンドを使用することはできません！",
	transript_name_sourcebin: " ",
	transript_title_sourcebin: "${channelName} のチケットチャットの転記",
	transript_command_error: "エラーが発生しました。もう一度お試しください。",
	transript_command_work:
		"チケットの転記です。iHorizonがその内容のコピーを送信しました。",
	transript_not_in_ticket:
		"このコマンドはチケットチャンネル以外では使用できません！",

	// /disableticket
	disableticket_not_admin:
		":x: | このコマンドを実行するには、このサーバーの管理者である必要があります！",
	disableticket_logs_embed_title_disable: "DisableTicket ログ",
	disableticket_logs_embed_description_disable:
		"<@${authorId}> がチケットコマンドを無効にしました！",
	disableticket_command_work_disable: "チケットコマンドを無効にしました！",
	disableticket_logs_embed_title_enable: "EnableTicket ログ",
	disableticket_logs_embed_description_enable:
		"<@${authorId}> がチケットコマンドを有効にしました！",
	disableticket_command_work_enable: "チケットコマンドを有効にしました！",

	// /setticketcategory
	setticketcategory_not_admin:
		":x: | このコマンドをリクエストするには、サーバーの管理者である必要があります！",
	setticketcategory_disabled_command:
		"このコマンドは管理者によって無効化されているため、使用できません！",
	setticketcategory_not_a_category:
		"指定されたチャンネルはカテゴリーではありません。もう一度試してください。",
	setticketcategory_command_work:
		"<@${authorId}>さん、チケットチャンネルのカテゴリーを `${categoryName}` に設定しました！",

	// /ticket log-channel
	ticket_logchannel_embed_title: "チケットログチャンネル",
	ticket_logchannel_embed_desc:
		"${author}、チケットモジュールのログチャンネルを${channel}に設定しました！",

	// /ticket panel
	ticket_panel_default_placeholder:
		"チケットを作成するカテゴリーを選択してください",
	ticket_panel_embed_title: "チケットパネル #",
	ticket_panel_embed_desc: "特定のオプションでチケット埋め込みをカスタマイズ",
	ticket_panel_saved_conf: "💾 保存された設定",
	ticket_panel_related_embed: "🕸️ 関連埋め込み",
	ticket_panel_role_to_ping: "📌 メンション対象のロール",
	ticket_panel_ping_user: "📎 ユーザーをメンション",
	ticket_panel_placeholder: "🏷️ プレースホルダー",
	ticket_panel_category: "📤 カテゴリー",
	ticket_panel_option_fields: "📔 オプションフィールド",
	ticket_panel_form: "📝 フォーム",
	ticket_panel_panel_placeholder: "オプションを選択",
	ticket_panel_panel_1_label: "現在の設定を保存",
	ticket_panel_panel_2_label: "プレビューを表示",
	ticket_panel_panel_3_label: "現在の関連埋め込みを変更",
	ticket_panel_panel_4_label: "メンション対象のロールを追加/削除",
	ticket_panel_panel_5_label: "プレースホルダーを変更",
	ticket_panel_panel_6_label: "カテゴリーを変更",
	ticket_panel_panel_7_label: "ユーザーメンションを変更",
	ticket_panel_panel_8_label: "オプションフィールドを追加/削除",
	ticket_panel_panel_9_label: "フォームを変更",
	ticket_panel_button_send: "埋め込みを送信",
	ticket_panel_change_category_channelSelect_placeholder: "カテゴリーを選択",
	ticket_panel_select_channel_to_send: "埋め込みを送信するチャンネルを選択",
	ticket_panel_change_placeholder_modal_title: "プレースホルダーを変更",
	ticket_panel_change_placeholder_modal_placeholder: "新しいプレースホルダー",
	ticket_panel_need_save_config:
		"埋め込みを送信する前に現在の設定を保存する必要があります",
	ticket_panel_need_1_option:
		"埋め込みを送信するには少なくとも1つのオプションが必要です",
	ticket_panel_related_embed_dont_exist: "関連する埋め込みが存在しません",
	ticket_panel_channel_error:
		"チャンネルが存在しないか、メッセージを送信する権限がありません",
	ticket_panel_embed_been_send: "埋め込みがチャンネルに送信されました",
	ticket_panel_successfully_saved: "設定が正常に保存されました",
	ticket_panel_change_role_roleSelect_placeholder: "ロールを選択",
	ticket_panel_change_role_interaction_content:
		"チケットが開かれた時にメンションされるロールを選択してください",
	ticket_panel_change_embed_modal_title: "関連埋め込みを変更",
	ticket_panel_change_embed_modal_placeholder: "埋め込みID",
	ticket_panel_change_embed_dont_exist: "埋め込みが存在しません",
	ticket_panel_change_option_select_placeholder: "オプションを選択",
	ticket_panel_change_option_select_1_label:
		"新しいオプションフィールドを追加",
	ticket_panel_change_option_select_2_label: "オプションフィールドを削除",
	ticket_panel_change_option_interaction_content:
		"オプションフィールドを追加または削除するオプションを選択",
	ticket_panel_add_option_max_10:
		"オプションフィールドは10個以上追加できません",
	ticket_panel_add_option_modal_title: "オプションフィールドを追加",
	ticket_panel_add_option_modal_field1_label: "名前",
	ticket_panel_add_option_modal_field2_label: "説明",
	ticket_panel_add_option_modal_field3_label: "絵文字",
	ticket_panel_remove_option_empty:
		"削除するオプションフィールドがありません",
	ticket_panel_remove_option_select_placeholder: "削除するオプションを選択",
	ticket_panel_rempve_option_interaction_content:
		"削除するオプションを選択してください",
	ticket_panel_change_form_select_placeholder_1: "フォームフィールドを追加",
	ticket_panel_change_form_select_placeholder_2: "フォームフィールドを削除",
	ticket_panel_change_form_interaction_content:
		"フォームフィールドを追加または削除するオプションを選択",
	ticket_panel_add_form_max_3: "フォームフィールドは3つ以上追加できません",
	ticket_panel_add_form_modal_title: "フォームフィールドを追加",
	ticket_panel_add_form_modal_field1_label: "質問タイトル",
	ticket_panel_add_form_modal_field2_label: "質問プレースホルダー",
	ticket_panel_preview_message: "チケットパネルのプレビュー",
	ticket_panel_option_change_category:
		"カテゴリを変更するオプションを選択してください",
	ticket_panel_panel_10_label: "特定のオプションのカテゴリを変更する",
	ticket_panel_channel_panel_embed_id: "チケットチャンネル埋め込みID",
	ticket_panel_panel_11_label: "チケットチャンネル埋め込みパネルを変更",
	ticket_panel_select_user: "チケットにメンバーを追加するメニュー",
	ticket_panel_button_delete: "チケットを削除するボタン",
	ticket_panel_button_transcript: "トランスクリプトを作成するボタン",
	ticket_panel_panel_12_label:
		"チケット内でメンバーを追加/削除するメニューを表示",
	ticket_panel_panel_13_label: "チケットを削除するボタンを表示",
	ticket_panel_panel_14_label: "記録ボタンを表示",
	ticket_panel_tip_about_variable1:
		"${emoji_VC_OpenChat} **ご存知でしたか？** `/utils embed` を使用してembedを生成する際、**`{category}`** 変数を導入することができ、これはユーザーが選択したカテゴリに置き換えられます。",
	ticket_panel_no_question_to_delete: "削除する質問はありません。",
	ticket_panel_chose_a_question: "質問を選択",
	ticket_panel_select_question_to_delete: "削除する質問を選択してください。",
	ticket_panel_panel_15_label: "オプションごとに埋め込みを設定",
	ticket_panel_panel_16_label: "オプションごとにフォームを設定",
	ticket_panel_panel_17_label:
		"オプションごとにメンションするロールを設定します",
	ticket_panel_mode: "⚙️ モード",
	ticket_panel_mode_simple: "シンプル",
	ticket_panel_mode_advanced: "アドバンス",
	ticket_panel_mode_simple_desc:
		"ボタン1つでチケットを作成、選択や質問はありません。",
	ticket_panel_mode_advanced_desc:
		"オプション、オプションごとの設定、フォームを含むメニュー。",
	ticket_panel_panel_18_label: "モードを切り替え（シンプル / アドバンス）",
	ticket_panel_panel_19_label: "チケットの種類（チャンネル／スレッド）",
	ticket_panel_panel_20_label: "スレッドのチャンネル",
	ticket_panel_panel_21_label: "オプションのスレッドのチャンネル",
	ticket_panel_ticket_type: "🧵 チケットの種類：",
	ticket_panel_ticket_type_channel: "チケットごとにチャンネル",
	ticket_panel_ticket_type_thread: "チケットごとにプライベートスレッド",
	ticket_panel_thread_channel: "🧵 スレッドのチャンネル",
	ticket_panel_thread_channel_default: "パネルのチャンネル",
	ticket_panel_thread_channel_placeholder:
		"チケットのスレッドを開くチャンネルを選んでください",
	ticket_panel_section_where: "📍 チケットを開く場所",
	ticket_panel_section_who: "👥 各チケットを見られる人",
	ticket_panel_section_notify: "🔔 チケットを開いたとき",
	ticket_panel_section_inside: "🧩 チケット内",
	ticket_panel_who_author: "チケットを開いたメンバー",
	ticket_panel_who_channel_category:
		"カテゴリー ${category} を見られる人：チケットはその権限をコピーします",
	ticket_panel_who_channel_nocategory:
		"管理者のみ：カテゴリーがないと、チケットはメンバー本人にしか開かれません",
	ticket_panel_who_thread_added:
		"**スレッドに追加（スタッフ）：** ${roles} · ${count} 人",
	ticket_panel_who_thread_added_later:
		"**スレッドに追加（スタッフ）：** ${roles} と、パネルのチャンネルでスレッドを管理できるロール（送信時に確認）",
	ticket_panel_who_thread_managers:
		"**開くこともできる人：** ${channel} で「スレッドの管理」を持つ人（管理者を含む）",
	ticket_panel_ping_note_thread:
		"開いたときにメンションされ、スレッドに追加されます。",
	ticket_panel_ping_note_channel:
		"メンションのみ：カテゴリーを見られればチケットも見られます。",
	ticket_thread_hub_title: "🎫 チケット",
	ticket_thread_hub_desc:
		"このチャンネルのチケットはプライベートスレッドです。見られるのはメンバーとスタッフだけです。クリックして自分のチケットを確認できます。",
	ticket_thread_hub_button: "チケットを見る",
	ticket_thread_summary_title: "${channel} のチケット · ${count}",
	ticket_thread_summary_empty: "ここで見られるチケットはありません。",
	ticket_thread_summary_open: "🟢 オープン",
	ticket_thread_summary_closed: "🔒 クローズ",
	ticket_thread_summary_line:
		"-# ${author} · 💬 ${messages} 件のメッセージ · 最後のメッセージ ${last}",
	ticket_thread_summary_more: "ほか ${count} 件…",
	ticket_thread_summary_members: "👥 ${members}",
	ticket_panel_thread_no_staff:
		"⚠️ スタッフは誰もスレッドに追加されません。${channel} で「スレッドの管理」をスタッフのロールに与えるか、メンションするロールにメンバーを入れてください。",
	ticket_panel_thread_no_managers:
		"⚠️ ${channel} でスレッドを管理できる人がいません（「スレッドの管理」を持つロールも管理者もいません）。すべてのチケットスレッドを見られるのはサーバーオーナーだけです。",
	ticket_panel_option_change_thread_channel:
		"スレッドのチャンネルを変更するオプションを選んでください",
	ticket_thread_parent_missing:
		"このパネルのチケットスレッド用チャンネルが存在しないか、テキストチャンネルではありません。管理者に `/ticket panel` で変更してもらってください。",
	ticket_thread_bot_missing_perms:
		"${channel} でチケットのスレッドを開けません：${permissions} が足りません。",
	ticket_open_failed:
		"チケットを開けませんでした。少し待ってからもう一度試すか、スタッフに知らせてください。",
	ticket_panel_simple_default_title: "サポート",
	ticket_panel_simple_default_desc:
		"お困りですか？下のボタンをクリックしてチケットを作成してください。",
	ticket_panel_manage_form_title:
		"オプションのフォームを管理: **${optionName}**",
	ticket_panel_change_embed_options:
		"チャンネルパネルの埋め込みIDを編集するオプションを選択してください。",
	ticket_panel_change_embed_options_null:
		"チャンネルパネルの埋め込みIDを編集するオプションがありません。",
	ticket_panel_change_embed_options_chose:
		"チャンネルパネルIDを編集するカテゴリを選択してください。",
	ticket_panel_add_a_question: "質問を追加",
	ticket_panel_remove_a_question: "質問を削除",
	ticket_panel_option_invalid: "❌ 無効なオプション。",
	ticket_panel_chose_option_to_form:
		"フォームを設定するオプションを選択してください。",
	var_chose_option: "オプションを選択",
	ticket_panel_saved_and_sended_panel:
		"チケットパネル #${panelCode} は ${channel} に正常に送信されました。パネルを変更する必要がある場合に備えて、コードをどこかに保存してください。",
	var_title: "タイトル",
	var_action: "アクション",

	// /ticket rename
	ticket_rename_ok: "チケットチャンネルの名前が変更されました！",
	ticket_rename_error:
		"テキストチャンネルの名前を変更中にエラーが発生しました。",

	// /ticket unlink
	ticket_unlink_command_ok:
		"${emoji_Yes} | **このチャンネルはチケットモジュールからリンク解除されました。**",
	ticket_unlink_panel_edited_content:
		"このチャンネルは以前のチケットでした。ユーザー {user} がこのチャンネルのリンクを解除しました。",

	// /ticket remind
	ticket_remind_embed_title: "おっと！チケットのリマインダー",
	ticket_remind_embed_desc:
		"最近あまりアクティブではありませんが、問題ありません。チケットはまだ処理中です！ぜひ返信してください！",
	ticket_remind_embed_fields_1_name: "最後の返信",
	ticket_remind_command_ok:
		"ユーザーにリマインダーメッセージを送信しました。",
	var_never: "なし",
	// /ticket remind, the member menu, panels
	ticket_remind_no_reply_yet: "まだ返信はありません",
	ticket_select_user_not_author:
		"このメニューでメンバーを選べるのはチケットの作成者だけです。スタッフは `/ticket add-member` と `/ticket remove-member` を使えます。",
	ticket_panel_no_longer_exists:
		"このチケットパネルはもう存在しません。サーバーのスタッフに新しいパネルの投稿を依頼してください。",
	ticket_panel_limit_reached:
		"このサーバーにはすでに ${panelCount} 個のチケットパネルがあり、これが上限です。新しく作成する前に1つ削除してください。",

	// Ranks commands
	// /xp, /setxpchannels, /disablexp

	// /disablexp
	disablexp_not_admin: ":x: | 管理者である必要があります！",
	disablexp_logs_embed_title_disable: "XP無効化ログ",
	disablexp_logs_embed_description_disable:
		"<@${authorId}> がXPを無効化しました！",
	disablexp_command_work_disable:
		"レベリングメッセージ（XP）の送信を無効にしました！",
	disablexp_logs_embed_title_enable: "XP有効化ログ",
	disablexp_logs_embed_description_enable:
		"<@${authorId}> がXPを有効化しました！",
	disablexp_command_work_enable:
		"レベリングメッセージ（XP）の送信を有効にしました！",
	disablexp_command_work_disable_entierly:
		"ランクモジュールが正常に無効化されました！（メッセージなし、ユーザーはレベルを獲得しません）",

	// /setxpchannels
	setxpchannels_not_admin:
		":x: | このコマンドを実行するには、サーバーの管理者である必要があります！",
	setxpchannels_logs_embed_title_disable: "XPチャンネル設定ログ",
	setxpchannels_logs_embed_description_disable:
		"<@${authorId}> がカスタムXPチャンネルを無効化しました。デフォルト設定に戻します...",
	setxpchannels_already_disabled_disable:
		"カスタムXPチャンネルは既に無効化されています！",
	setxpchannels_command_work_disable:
		"カスタムXPチャンネルを無効にしました！",
	setxpchannels_command_error_disable:
		"エラー：権限が不足しているか、チャンネルが存在しません",
	setxpchannels_logs_embed_title_enable: "XPチャンネル設定ログ",
	setxpchannels_logs_embed_description_enable:
		"<@${authorId}> がカスタムXPチャンネルを <#${argsid}> に設定しました。",
	setxpchannels_valid_channel_message:
		"有効なチャンネルを指定する必要があります。",
	setxpchannels_already_with_this_config:
		"カスタムXPチャンネルはすでにこのチャンネルIDで構成されています！",
	setxpchannels_confirmation_message:
		"**ここにカスタムXPチャンネルが設定されました！**",
	setxpchannels_command_work_enable:
		"カスタムXPチャンネルを <#${argsid}> に設定しました！",
	setxpchannels_command_error_enable:
		"エラー：権限が不足しているか、チャンネルが存在しません。",

	// /level
	level_embed_title: "__**XP レベル**__: `${userUsername}`",
	level_embed_fields1_name: ":arrow_up:・__レベル:__",
	level_embed_fields1_value: "`${currentxp}/${xpNeeded}`",
	level_embed_fields2_name: ":money_with_wings:・__経験値:__",
	level_embed_fields2_value: "`${level}`",
	level_embed_description:
		"`${expNeededForLevelUp}` **次のレベルに必要な経験値ポイント！**",
	level_xp_needed_for_new_level: "次のレベルまでのXP：",
	level_xp_total: "合計XP：",

	// /ranks leaderboard
	ranks_leaderboard_top_txt: "トップ#${i}",
	ranks_leaderboard_top_txt_raw: "トップ#${i} ${rawText}\n",
	ranks_leaderboard_txt_text:
		"👤 ${user} `(${userGlobalName})`\n⭐ ➥ **レベル**: `${level}`\n🔱 ➥ **総XP**: `${xpTotal}`",
	ranks_leaderboard_embed_title: "🏆 サーバーレジェンドリーダーボード",
	ranks_leaderboard_embed_footer:
		"ページ ${cPage} / ${totalPages} • 総XPでランク付け",

	// /ranks ignore-channels
	ranks_ignorechannels_embed_title: "ランクモジュールの設定",
	ranks_ignorechannels_embed_desc:
		"これらのチャネルのいずれかに新しいメッセージが送信されると、ランクモジュールはそれを無視します。",

	// /ranks set-message
	ranksSetMessage_not_admin:
		":x: | このコマンドを要求するには、このサーバーの管理者である必要があります！",
	ranksSetMessage_help_embed_title: "/ranks set-message ヘルプ!",
	ranksSetMessage_help_embed_description: "/ranks set-message",
	ranksSetMessage_help_embed_fields_name: "使い方?",
	ranksSetMessage_logs_embed_title_on_enable: "RanksSetMessage ログ",
	ranksSetMessage_logs_embed_description_on_enable:
		"<@${authorId}> がランクメッセージを設定しました！",
	ranksSetMessage_command_work_on_enable:
		"${emoji_GreenTick} | ランクメッセージが正常に設定されました。",
	ranksSetMessage_logs_embed_title_on_disable: "RanksSetMessage ログ",
	ranksSetMessage_logs_embed_description_on_disable:
		"<@${authorId}> がランクメッセージを削除しました！",
	ranksSetMessage_command_work_on_disable:
		"${emoji_Yes} | カスタムランクメッセージが正常に削除されました。",
	ranksSetMessage_command_work_ls: "ランクメッセージは:",
	ranksSetMessage_help_embed_fields_custom_name: "カスタムメッセージ",
	ranksSetMessage_help_embed_fields_custom_name_empy: "未設定！",
	ranksSetMessage_help_embed_fields_default_name_empy: "デフォルトメッセージ",
	ranksSetMessage_help_embed_desc:
		"{memberUsername} => メンバーのユーザー名\n{memberMention} => メンバーをメンションする\n{memberCount} => ギルドのメンバー数\n{guildName} => ギルドの名前\n{createdAt} => アカウント作成日 (dd/mm/yyyy)\n{xpLevel} => ユーザーのXPレベル\n{accountCreationTimestamp} => アカウント作成のタイムスタンプ",
	ranksSetMessage_button_set_name: "メッセージを設定",
	ranksSetMessage_buttom_del_name: "デフォルトメッセージ",
	ranksSetMessage_awaiting_response:
		"新しいカスタムランクメッセージを書いてください。",
	ranksSetMessage_embed_fields_xpmessage: "ランクメッセージ",

	// /ranks ranks-ureset
	reset_uranks_are_you_sure:
		"**すべてのランクデータを削除しても本当に良いですか？\nこの操作は永久的で、元に戻せません。**\n**この操作は破壊的です!!**",
	reset_uranks_logs_embed_title: "ランクモジュールのログ (危険な操作)",
	reset_uranks_logs_embed_desc:
		"${author} が ${user} のランクモジュールデータをすべて削除しました！",

	// /ranks config
	ranks_config_embed_title: "🏆 ランクロール設定",
	ranks_config_embed_desc:
		"サーバーのXPに基づいたロール報酬をカスタマイズしましょう！",
	ranks_config_autofields_name: "🌟 レベル ${level}",
	ranks_config_autofields_value:
		"ロール: <@&${roleId}>\n🔓 レベル ${level} でアンロック",
	ranks_config_nofields_name: "🚫 設定されたロールがありません",
	ranks_config_nofields_value:
		"アクティブなメンバーに報酬を与えるためのランクロールを設定しましょう！",
	ranks_config_help_footer:
		"ページ ${currentPage} / ${totalPage} • 総ランク数: ${totalRanks}",
	ranks_config_btn_add_name: "ロールを追加",
	ranks_config_btn_remove_name: "ロールを削除",
	ranks_config_add_max_roles: "ランクロールの最大数 (25) に達しました。",
	ranks_config_add_role_menu_placeholder: "ロールを選択",
	ranks_config_awaiting1_response:
		"特定のレベルに割り当てたいロールを選択してください。",
	ranks_config_add_modal_title: "ロールのレベルを設定",
	ranks_config_add_modal_fields1_placeholder: "レベル要件",
	ranks_config_add_invalid_level:
		"無効なレベルです！正の数字を入力してください。",
	ranks_config_add_invalid_role:
		"ロール {role} は既に存在します。ロールは1つのレベルにのみ割り当てることができます。",
	ranks_config_add_command_work:
		"ロール ${selectedRole} がレベル ${level} に追加されました！",
	ranks_config_add_command_warn:
		"# 警告 ⚠️ ロール ${selectedRole} には以下の機密権限があります:\n\n${_}",
	ranks_config_remove_no_rank: "削除できるランクロールが設定されていません。",
	ranks_config_var_level: "レベル {level}",
	ranks_config_remove_string_menu_desc: "レベル ${level} のロールを削除",
	ranks_config_remove_string_menu1_placeholder: "削除するロールを選択",
	ranks_config_remove_awaiting_response:
		"削除したいロールを選択してください。",
	ranks_config_remove_command_work:
		"レベル ${levelToRemove} のロールが削除されました！",

	// Owner commands
	// /owner, /unowner, /blacklist, /unblacklist

	// /owner
	owner_not_owner:
		"あなたはiHorizonプロジェクトの所有者ではありません。このコマンドを使用することはできません。",
	owner_already_owner: "このユーザーはすでに所有者です！",
	owner_is_now_owner:
		"${memberUsername}はiHorizonプロジェクトの所有者になりました。",

	// /unowner
	unowner_not_owner:
		"あなたはiHorizonプロジェクトの所有者ではありません。このコマンドを使用することはできません。",
	unowner_cant_unowner_creator:
		"彼を削除することはできません。iHorizonプロジェクトの作成者です。",
	unowner_command_work: "${memberUsername}はもう所有者ではありません。",

	// /blacklist
	blacklist_not_owner:
		"あなたはiHorizonプロジェクトの所有者ではありません。このコマンドを使用することはできません。",
	blacklist_bot_lol: "自分自身をブラックリストにすることはできません x)",
	blacklist_cant_blacklist_owner:
		"ボットのオーナーをブラックリストに追加できるのは iHorizon の開発者だけです。",
	blacklist_command_work:
		"${memberUsername}は今、ブラックリストに登録されています。",
	blacklist_blacklisted_but_can_ban_him:
		"${emoji_No} 現在ブラックリストに登録されています。このメンバーをここでBanすることはできません。パーミッションが足りませんか？",
	blacklist_already_blacklisted:
		"${memberUsername}はすでにブラックリストに登録されています！",
	blacklist_no_one_blacklist:
		"${emoji_No} ブラックリストに誰も見つかりませんでした！",
	blacklist_var_no_reason: "理由が見つかりません",
	blacklist_embed_title: "ブラックリスト - ページ ${page}",
	blacklist_command_work_shard:
		"✅ ${username} は全シャードで **${totalSuccess}** サーバーからBANされました (`{score}`)",

	// /unblacklist
	unblacklist_not_owner:
		"あなたはiHorizonプロジェクトの所有者ではありません。このコマンドを使用することはできません。",
	unblacklist_command_work:
		"<@${memberId}>はもうブラックリストに登録されていません。",
	unblacklist_not_blacklisted:
		"<@${memberId}>はブラックリストに登録されていませんでした。",
	unblacklist_unblacklisted_but_can_unban_him:
		"${emoji_No} 現在ブラックリストから削除されています。このメンバーをここでアンバンすることはできません。パーミッションが足りませんか？またはすでにアンバンされていますか？",
	unblacklist_user_is_not_exist: "ユーザーを見つけることができませんでした。",
	unblacklist_command_work_across_all_shard:
		"✅ ${bannedMemberUsername} は全シャードで **${totalSuccess}** サーバーからBAN解除されました (`${score}`)",

	// Invite Managerコマンド
	// /addinvites、/invites、/leaderboard、/removeinvites

	// /addinvites
	addinvites_confirmation_embed_description:
		"${user}に${amount}の招待状が追加されました",
	addinvites_logs_embed_title: "招待状マネージャーログ",
	addinvites_logs_embed_description:
		"<@${authorId}>さんが<@${userId}>さんに${amount}の招待状を追加しました！",

	// /invites

	// /leaderboard

	// /removeinvites
	removeinvites_not_admin_embed_description: "管理者である必要があります！",
	removeinvites_confirmation_embed_description:
		"${user}から${amount}の招待状を削除しました",
	removeinvites_logs_embed_title: "招待状マネージャーログ",
	removeinvites_logs_embed_description:
		"<@${authorId}>さんが<@${userId}>さんから${amount}の招待状を削除しました！",

	// /invites reset-all
	resetallinvites_warning_msg:
		"**InviteManagerのすべてのデータを削除してもよろしいですか？\nこの操作は永久的であり、元に戻すことはできません。**\n**この操作は破壊的です!!**",
	resetallinvites_yes_button: "すべて削除",
	resetallinvites_no_button: "アクションを元に戻す",
	resetallinvites_succes_on_delete: "正常に削除されました!",
	resetallinvites_logs_embed_title: "Invite Manager ログ (危険な操作)",
	resetallinvites_logs_embed_desc:
		"${author} がInvite Managerのすべてのデータを削除しました！",

	// Bot commands
	// /about, /help, /kisakay, /links, /say, /shards

	// /links
	links_message: "私に関する下記のリンクをクリックしてください！",
	links_website: "私のウェブサイト",
	links_gitlab: "私のGitLab",

	// /about
	about_tagline:
		"モデレーション、保護、音楽、チケットなど：${botName}は2020年からDiscordサーバーを見守っています。",
	about_tab_overview: "概要",
	about_tab_system: "システム",
	about_tab_latency: "レイテンシ",
	about_tab_updates: "アップデート",
	about_servers: "サーバー",
	about_members: "メンバー",
	about_channels: "チャンネル",
	about_shards: "シャード",
	about_shards_value: "${shardCount}（このサーバーはシャード${shardId}）",
	about_created: "作成日",
	about_creator: "作成者",
	about_library: "使用技術",
	about_invite_text:
		"${botName}を気に入りましたか？無料でサーバーに追加できます。",
	about_btn_invite: "サーバーに追加",
	about_hoster: "ホスト",
	about_cpu: "CPU",
	about_memory: "メモリ",
	about_os: "OS",
	about_machine_started: "マシン起動",
	about_bot_started: "ボット起動",
	about_version: "ボットのバージョン",
	about_bun: "Bun のバージョン",
	about_latency_text: "${botName}がDiscordとWebに届く速さ（たった今測定）。",
	about_latency_measuring: "測定中…",
	about_latency_gateway: "Discordゲートウェイ",
	about_latency_website: "iHorizonのサイト",
	about_latency_average: "平均",
	about_latency_down: "到達不可",
	about_latency_again: "再測定",
	about_updates_text: "iHorizonの最新の変更とアップデートです。",
	about_release: "バージョン",
	about_commit: "最新コミット",
	about_branch: "ブランチ",
	about_btn_releases: "リリース",
	about_btn_commit: "コミット",
	about_btn_changelog: "変更履歴（PDF）",
	about_changelog_missing:
		"このバージョンの変更履歴ファイルはまだありません。",

	// /kisakay
	kisakay_message:
		"${emoji_Sparkles} Kisakayは私の創造者であり開発者です。彼女と彼女のキーボードのおかげで生まれました。彼女には深く感謝しています！✨ ❤️❤️",

	// /andru
	andru_message:
		'Andruはコラボレーターであり開発者です。"何でも屋"として、マーケティング、コミュニティを管理しています...',

	// /Irisweb
	irisweb_message:
		"😼ナヤウェブは私の2番目の開発者/貢献者 , ナヤウェブ x キサケイ ❤️",

	// /help
	help_mod_fields: "モデレーション",
	help_ranks_fields: "ランク",
	help_fun_fields: "楽しい",
	help_utils_fields: "ユーティリティ",
	help_giveaway_fields: "ギブアウェイ",
	help_bot_fields: "ボット",
	help_music_fields: "音楽",
	help_backup_fields: "バックアップ",
	help_guildconf_fields: "ギルド設定",
	help_prof_fields: "プロフィールのカスタマイズ",
	help_economy_fields: "経済",
	help_owner_fields: "オーナー",
	help_roler_fields: "役割反応",
	help_invitem_fields: "招待管理",
	help_ticket_fields: "チケット",
	help_memberc_fields: "メンバーカウント",
	help_newftrs_fields: "新機能",
	help_mod_dsc:
		"> *iHorizonのコマンドでストレスなくDiscordサーバーをモデレートしましょう。*",
	help_ranks_dsc:
		"> *サーバーで誰が一番アクティブかを確認するために、自分の経験レベルを観察して楽しんでください！*",
	help_fun_dsc:
		"> *Discordが退屈だと感じている？大丈夫です、このカテゴリーはあなたのためにあります！iHorizonがあなたの笑顔を取り戻します！*",
	help_utils_dsc:
		"> *特定の場合に役立つ特定のコマンドが必要ですか？大丈夫です、ここにあります！*",
	help_giveaway_dsc:
		"> *寛大な気持ちになりたいですか？コミュニティに何かを提供したいですか？これらはあなたを助けるための私のコマンドです！*",
	help_bot_dsc:
		"> *私についてもっと知りたいと思っている好奇心旺盛な方？これらのコマンドがそのためにあります！*",
	help_music_dsc: "> *音楽がお好きですか？どうぞ、プレゼントです！*",
	help_backup_dsc:
		"> *サーバーの迅速なバックアップが必要ですか？ここにいます！*",
	help_guildconf_dsc:
		"> *高度で簡単に設定できる設定をお求めですか？こちらです！*",
	help_prof_dsc:
		"> *自分の外見に気を使うタイプですか？ユーザーに素晴らしいプロフィールを提供するためのコマンドをご用意しました！*",
	help_economy_dsc:
		"> *財布に気を使っていますか？それとも単にお買い物をしたいですか？私がお手伝いします！*",
	help_owner_dsc:
		"> *このカテゴリーはiHorizonプロジェクトのオーナーや管理者のために予約されています！*",
	help_roler_dsc:
		"> *サーバーにリアクションの役割を設定したいですか？私がお手伝いします！！*",
	help_invitem_dsc: "> *メンバーの招待を確認したいですか？こちらです！*",
	help_ticket_dsc:
		"> *チケットを作成したり、その中の機能を使用したりしたいですか？もちろんです！*",
	help_memberc_dsc:
		"> *メンバーのカウントのためにボイスチャンネルを設定したいですか？もちろんです :smile:*",
	help_newftrs_dsc: "> *ここには非常に興味深い新機能があります！*",
	help_not_for_you: "このインタラクションはあなたのためではありません",
	help_root_tip: "サブコマンドの詳細（使い方、使える人）：${command}",
	help_home_title: "${botName} · ヘルプ",
	help_home_intro:
		"すべてのコマンドをカテゴリ別に表示します。下のメニューからカテゴリを選んでください。",
	help_home_stats:
		"${emoji_Pin} ・ **${categoryCount}** 利用可能なコマンドカテゴリ\n${emoji_Slash_Bot_Badge} ・ **${commandCount}** 利用可能なスラッシュコマンド",
	help_home_creators: "${emoji_Crown} ・ **作成者** ${owners}",
	help_home_tip:
		"${emoji_VC_Region} ・ ${botName} は**100％マルチ言語**です ・ ${command}",
	help_search_button: "コマンドを検索",
	help_details_button: "詳細",
	help_usage_legend:
		"[...]内のオプションは必須で、<...>内のオプションは任意です。",
	help_protection_fields: "保護",
	help_protection_dsc:
		"> *サーバーを保護するために、ホワイトリストに登録されていないユーザーが特定の操作を行わないようにします。*",
	help_suggestion_fields: "提案",
	help_suggestion_dsc:
		"> *ユーザーに自己表現の機会を与え、専用のチャンネルで提案を送信する力を与えましょう！*",
	help_security_fields: "セキュリティ",
	help_security_dsc:
		"> *新メンバーにキャプチャテストを実施して、サーバーへのアクセスを保護します。*",
	help_schedule_fields: "スケジュール",
	help_schedule_dsc:
		"> *プリプログラムされたメッセージを使用してリマインダーを作成し、ボットがプライベートメッセージで送信する*",
	help_pfps_fields: "PFPS",
	help_pfps_dsc: "> *チャンネルにランダムなユーザーアバターを送信します！*",
	help_voicedashboard_fields: "音声ダッシュボード",
	help_voicedashboard_dsc:
		"> *インターフェイスでカスタム一時ボイスチャンネルを作成します！*",
	help_select_menu: "選択してください！",
	help_select_menu_fields_desc: "${commandCount} コマンド",
	help_back_to_menu: "メインメニュー",
	help_back_to_menu_desc: "初期メニューに戻る",
	help_confession_dsc:
		"> *メンバーが匿名で告白を共有できます。モデレーションツールで、敬意ある場を保てます。*",
	help_confession_fields: "告白",
	help_antispam_dsc:
		"> *スパムにうんざり？大丈夫！iHorizonがスパムをモデレートします！*",
	help_antispam_fields: "AntiSpam",
	help_stats_fields: "ユーザースタッツ",
	help_stats_dsc:
		"> *サーバー内のユーザーのメッセージ数と音声アクティビティを確認する*",
	help_notifier_dsc:
		"> *YouTuberやストリーマーが動画を公開したら通知を受け取ろう！*",
	help_notifier_fields: "通知機能",
	help_authrestore_fields: "AuthRestore",
	help_authrestore_dsc:
		"> *oAuth2を使用したサーバー検証。サーバーが攻撃されたり削除された場合でも、oAuth2を使用して古いメンバーを復元できます！*",
	help_tags_fields: "カスタムタグ",
	help_tags_dsc:
		"> *サーバー用のタグメッセージを作成し、それをサーバー内で使用しましょう！*",
	help_starboard_dsc:
		"> *Discordサーバーで最もスターを獲得したメッセージを表示します。*",
	help_starboard_fields: "スター掲示板",
	help_blogger_dsc:
		"お気に入りのRSSフィードをフォローし、iHorizonを通じて新しい記事が公開されたときに通知を受け取ります",
	help_blogger_fields: "ブロガー",
	help_lastfm_dsc:
		"> *Last.fm アカウントを接続し、ボイスチャンネルにいる間 iHorizon が再生する曲を自動で scrobble します。*",
	help_lastfm_fields: "LastFM Scrobbler",
	help_honeypot_fields: "Honeypot",
	help_honeypot_dsc:
		"> *トラップチャンネルを設定して乗っ取られたアカウントを検出し、サーバー内の最近のスパムを自動で削除します。*",

	// /h
	h_suite: "(続き)",
	h_suite_desc: "*カテゴリのコマンドの続き*",
	helpall_no_perms_defined:
		"このサーバーにはカスタム権限が設定されていないため、`helpall`は無意味です — 代わりに`${botPrefix}h`を使ってください。",
	helpall_no_access:
		"このサーバーでは権限が必要なコマンドにアクセスできません。",

	// /say
	say_footer_msg: "\n\n`${author}` から `/say` から送信",

	// /custom
	custom_avatar_reset:
		"サーバー上のボットのプロフィール画像をリセットすることにしました。埋め込みのフッターはデフォルト状態に戻り、サーバー上のボットのプロフィール画像も同様です。",
	custom_avatar_set:
		"${emoji_Yes} **サーバー上のボットのプロフィール画像を変更することにしました。埋め込みのフッターが変更され、サーバー上のボットのプロフィール画像も同様です。**\n${emoji_Crown} 新しい値: `${x}`",
	custom_name_reset:
		"サーバー上のボットの名前をリセットすることにしました。埋め込みのフッターはデフォルト状態に戻り、サーバー上のボットの名前も同様です。",
	custom_name_set:
		"${emoji_Yes} **サーバー上のボットの名前を変更することにしました。埋め込みのフッターが変更され、サーバー上のボットの名前も同様です。**\n${emoji_Crown} 新しい値: `${name}`",
	custom_desc_reset:
		"サーバー上のボットの説明をリセットすることにしました。埋め込みのフッターはデフォルト状態に戻り、サーバー上のボットの説明も同様です。",
	custom_desc_set:
		"${emoji_Yes} **サーバー上のボットの説明を変更することにしました。埋め込みのフッターが変更され、サーバー上のボットの説明も同様です。**\n${emoji_Crown} 新しい値: `${desc}`",
	custom_banner_reset:
		"サーバー上のボットのバナーをリセットすることにしました。",
	custom_banner_set:
		"${emoji_Yes} **サーバー上のボットのバナーを変更することにしました。**\n${emoji_Crown} 新しい値: `${x}`",
	custom_sdk_only:
		"このコマンドは、本番環境では `Custom iHorizon Profile` サブスクリプションを持つサーバーでのみ利用できます。",
	custom_sdk_only_title: "Custom iHorizon Profile で iHorizon を支援",
	custom_sdk_only_description:
		"私たちのボットは 2022 年から無料かつオープンソースです。ボットの運用、開発、ホスティングを続けるために収益が必要です。運用コストはサーバー、boosts、ドメイン、ライセンスを含めて年間およそ 500 EUR です。\n\n`/custom` コマンドを使うと、アバター、名前、バナー、自己紹介を変更して、あなたのサーバー上で iHorizon のアイデンティティを変えることができます。これを使うと、iHorizon の視覚的なアイデンティティはあなたのサーバーから消えます。\n\nそのため、月額 2.99 USD の Discord 内サブスクリプションを用意しました。\n\nこのサブスクリプションを購入すると、このコマンドを使えるようになります。OWN-IHRZ のようなカスタム bot だと思ってください。ただし、安定していて、クリーンで、しっかり動作します。",

	// Fun commands
	// /caracteres, /cats, /hack, /hug, /kiss, /morse, /poll, /question, /slap

	// Fun Var
	fun_var_down_api: "エラー: APIがダウンしています！",
	fun_var_good_sentence: "良い文章を送ってください！",

	// /cats

	// /duck

	// /panda

	// /fox

	// /dolphin

	// /frog

	// /squirrel

	// /hack
	hack_embed_description:
		"<@${victimId}> が <@${authorId}> にハックされました！",

	// /hug

	// /kiss

	// /poll
	poll_not_admin: "権限がありません！",

	// /question
	question_not_full: "3つ以上の単語で質問を入力してください！",
	question_s: [
		"はい。",
		"いいえ。",
		"わかりません。",
		"自信がありません。",
		"バカじゃない？",
		"いいえ、結構です。",
		"いいえ。",
		"はい。"
	],
	question_fields_input_embed: ":question:質問",
	question_fields_output_embed: ":grey_exclamation:**回答**:",
	question_embed_title: "**質問**: `${authorUsername}`",

	// /slap

	// /dogs
	dogs_embed_command_error: "犬の画像の取得中にエラーが発生しました。",

	// /love
	love_embed_description:
		"**${user1Username}** + **${user2Username}** = __${randomNumber}%__ の愛 💗",
	love_command_error: "画像を作成しようとしてエラーが発生しました",

	// /fun disable
	fun_disable_command_msg:
		"${author}さん、${action_type}でファンカテゴリーを操作しました！",
	fun_category_disable:
		"このコマンドを使用できません。ファンコマンドカテゴリーは無効です。",

	// /fun gay

	// /fun stench

	// /fun rate

	// /fun caracteres
	fun_caracteres_command_ok: "変換するテキストを入力してください！",
	fun_caracteres_embed_desc:
		"元のテキスト: **${inputText}**\n\n下のドロップダウンメニューからスタイルを選んでテキストを変換してください。",
	fun_caracteres_select_menu_placeholder: "フォントスタイルを選択...",

	// /fun random dice

	// /fun random heads-tails
	fun_coinflip_result_heads: "表",
	fun_coinflip_result_tails: "裏",

	// /fun random number

	// +transgender

	// Economy commands
	// /addmoney, /balance, /daily, /monthly, /pay, /removemoney, /rob, /weekly, /work

	economy_cooldown_error:
		"このコマンドを再度実行するには **${time}** 待つ必要があります！",

	// /addmoney
	addmoney_not_admin:
		"`ADMINISTRATOR` 権限がないため、このコマンドを実行できません。",
	addmoney_logs_embed_title: "Economy Logs",
	addmoney_logs_embed_description:
		"<@${authorId}> Added ${amountValue} coin to <@${userId}> !",
	addmoney_command_work:
		"<@${userId}> に `${amountValue}`$ 追加に成功しました",

	// /balance
	balance_dont_have_wallet: "👛 財布がありません... !",
	balance_he_dont_have_wallet:
		"${emoji_Wallet} ${user} は財布を持っていません... !",
	balance_have_wallet: "👛 ${bal} コインを持っています！",
	balance_he_have_wallet:
		"${emoji_Wallet} ${user} は ${bal} コインを持っています！",
	balance_embed_fields1_name: "銀行",
	balance_embed_fields2_name: "バランス中",

	// /daily
	daily_cooldown_error:
		"申し訳ありませんが、このコマンドを実行する前に**${time}**待つ必要があります！",
	daily_embed_title: "Daily",
	daily_embed_description: "**Daily Reward**",
	daily_embed_fields: "Collected",

	// /monthly
	monthly_cooldown_error:
		"申し訳ありませんが、このコマンドを実行する前に**${time}**待つ必要があります！",
	monthly_embed_title: "Monthly",
	monthly_embed_description: "**Monthly Reward**",
	monthly_embed_fields: "Collected",

	// /pay
	pay_negative_number_error: "負の金額は支払えません。",
	pay_dont_have_enought_to_give:
		"残高より多い金額は支払えません。もう一度お試しください。",
	pay_command_work:
		"${authorUsername}さんが${userUsername}さんに${amount}$を支払いました。",

	// /removemoney
	removemoney_not_admin:
		"必要な権限 `ADMINISTRATOR` を持っていないため、このコマンドを実行できません。",
	removemoney_embed_title: "お金を取り除きました！",
	removemoney_embed_fields: "金額",
	removemoney_embed_second_fields: "残高が更新されました",
	removemoney_logs_embed_description:
		"<@${authorId}>さんが<@${userId}>さんから${amount}コインを取り除きました！",
	removemoney_logs_embed_title: "経済ログ",

	// /rob
	rob_cooldown_error:
		"**50分間待ってから、再びユーザーを強盗することができます！**",
	rob_dont_enought_error: ":x: 誰かを強盗するには、少なくとも250$必要です。",
	rob_him_dont_enought_error:
		":x: ${userUsername}さんには強盗できるだけのお金がありません。",
	rob_embed_description:
		"<@${authorId}>さんが<@${userId}>さんを強盗して、${random}を手に入れました！",

	// /weekly
	weekly_cooldown_error:
		"このコマンドを実行する前に、**${time}**待たなければなりません！",
	weekly_embed_title: "デイリー",
	weekly_embed_description: "**週の報酬**",
	weekly_embed_fields: "収集された",

	// /work
	work_cooldown_error:
		"<@${authorId}>、**${time} 分後に別のユーザーを再び襲う前に待ってください！**",
	work_embed_author: "${authorUsername}、報酬がもらえました！",
	work_embed_description:
		"${authorUsername}、あなたは働いて${amount}$を稼ぎました！",

	// /withdraw
	withdraw_cannot_abuse:
		"${emoji_No} | あなたの銀行にある金額よりも多くのコインを引き出すことはできません！",
	withdraw_embed_title: "あなたの銀行から引き出す",
	withdraw_embed_desc:
		"${author}、あなたは`銀行`から${toWithdraw}${emoji_Coin}を引き出しました",
	withdraw_embed_fields1_name: "銀行",

	// /deposit
	deposit_cannot_abuse:
		"${emoji_No} | あなたのウォレットにある金額よりも多くのコインを預けることはできません！",
	deposit_embed_title: "あなたの銀行に預ける",
	deposit_embed_desc:
		"${author}、あなたは`銀行`に${toDeposit}${emoji_Coin}を預けました",
	deposit_embed_fields1_name: "銀行",

	// /leaderboard
	economy_leaderboard_embed_title: "`${guildName}`の経済リーダーボード",
	economy_leaderboard_embed_fields_value:
		"<@${userId}> - 銀行: `${bank}`${emoji_Coin} | バランス: `${money}`${emoji_Coin}",

	// /economy (money and cooldown commands)
	economy_action_in_progress:
		"${emoji_No} | 前のエコノミーコマンドがまだ実行中です。少し待ってからもう一度お試しください。",

	// /economy disable
	economy_disable_not_admin:
		":x: | このコマンドを実行するには、このサーバーの管理者である必要があります！",
	economy_disable_already_disable:
		"<@${authorId}>、経済モジュールは既に **無効** になっています！",
	economy_disable_already_enable:
		"<@${authorId}>、経済モジュールは既に **有効** になっています！",
	economy_disable_set_enable:
		"<@${authorId}>、経済モジュールを正常に **有効化** しました！",
	economy_disable_set_disable:
		"<@${authorId}>、経済モジュールを正常に **無効化** しました！",
	economy_disable_logs_embed_desc:
		"<@${authorId}> が経済モジュールの状態を `${state}` に変更しました！",
	economy_disable_logs_embed_title: "経済ログ",

	// /economy boost-set
	economy_boost_role_not_found:
		"ロールが見つかりません。ロールの価格を設定する必要があります。",
	economy_boost_embed_title: "経済システム - 購入可能なロール",
	economy_boost_embed_desc:
		"購入可能なすべてのロールが以下に一覧表示されています。",

	// /economy role add
	economy_role_add_no_role: "削除する購入可能なロールがありません。",
	economy_role_add_max_20_roles:
		"購入可能なロールは最大20個までに制限されています。",
	economy_role_add_canceled:
		"ロールは購入可能なロールに追加されませんでした。",
	economy_role_add_prompt_dangerous:
		"このロールを購入可能なロールに追加してもよろしいですか？\n**警告:** このロールには危険な権限があります。\n権限: ${stringDangerousPermissions}",

	// /economy shop
	economy_shop_embed_title: "🛍️ `${guildName}`のショップ",
	economy_shop_embed_desc:
		"ショップでは、お金を使用してアイテムやロールを購入できます。以下に購入可能なロールが表示されています。",
	economy_shop_not_available: "選択したロールは購入できません。",
	economy_shop_already_own_role: "このロールはすでに所有しています。",
	economy_shop_not_enough_money:
		"このロールを購入するのに十分なお金がありません。",
	economy_shop_role_add_failed:
		"このロールを付与できなかったため、料金は請求されていません。ロールが存在し、私の最上位ロールより下にあるか管理者に確認してください。",
	economy_shop_role_purchased:
		"ロール **{roleName}** を **${rolePrice}** 💰で購入しました。",
	economy_shop_unknown_role: "不明なロール",
	economy_shop_not_set:
		"このサーバーでは購入可能なロールがありません。詳細についてはサーバー管理者にお問い合わせください。",
	economy_shop_already_owned: "すでに所有しています",
	economy_shop_menu_placeholder: "購入するロールを選択してください",

	// /economy manage-rewards set-cooldown
	economy_manage_rewards_cooldown_invalid_time:
		"無効な時間形式です。正しい時間形式を使用してください.",
	economy_manage_rewards_cooldown_command_ok:
		"${type} のクールダウンが ${stime} に正常に設定されました。",

	// /economy mange-rewards set-money
	economy_manage_rewards_set_money:
		"${type} のお金が ${money} に正常に設定されました。",

	// /economy role list
	economy_role_list_no_buyable_roles:
		"表示できる購入可能なロールはありません。",
	economy_role_list_embed_title: "エコノミーシステム - 購入可能ロール",
	economy_role_list_embed_desc:
		"購入可能なロールは以下に一覧表示されています。",

	// /economy economy-ureset
	reset_ueconomy_are_you_sure:
		"**本当にすべての経済データを削除してもよろしいですか？\nこの操作は元に戻せません。**\n**この操作は非常に危険です！！**",
	reset_ueconomy_logs_embed_title: "経済モジュールログ（危険な操作）",
	reset_ueconomy_logs_embed_desc:
		"${author} が ${user} のすべての経済モジュールデータを削除しました！",

	// /economy economy-greset
	reset_geconomy_are_you_sure:
		"**本当にすべてのサーバーメンバーの経済データを削除してもよろしいですか？\nこの操作は元に戻せません。**\n**この操作は非常に危険です！！**",
	reset_geconomy_logs_embed_title: "経済モジュールログ（非常に危険な操作）",
	reset_geconomy_logs_embed_desc:
		"${author} が **全員** の経済モジュールデータを削除しました！",

	// Profil Customisation commands
	// /setprofilage, /setprofildescriptions, /profil

	// /setprofilage
	setprofilage_command_work: "**プロフィールの年齢が正常に更新されました。**",

	// /setprofildescriptions
	setprofildescriptions_command_work: "**説明が正常に更新されました。**",

	// /profil
	profil_not_description_set: "説明が設定されていません！",
	profil_unknown: "不明",
	profil_embed_title: "${emoji_Pin} __${memberTag}のプロフィール__",
	profil_embed_fields_nickname: "📝 ・ __ニックネーム__",
	profil_embed_fields_money: "🪙 ・ __所持金__",
	profil_embed_fields_money_value: " コイン",
	profil_embed_fields_xplevels: "💳 ・ __XPレベル__",
	profil_embed_fields_xplevels_value: " XPレベル",
	profil_embed_fields_age: "🎂 ・ __年齢__",
	profil_embed_fields_age_value: " 歳",
	profil_embed_fields_gender: "👤 ・ __性別__",
	profil_embed_fields_pronouns: "📌 ・ __代名詞__",
	profil_embed_fields_birthdate: "🎂 ・ __誕生日の日付__",
	profil_public_card_title:
		"${emoji_Sparkles} あなたの公開プロフィールカード",
	profil_public_card_description:
		"あなたのプロフィールを **discord.wf/@${username}** で共有できるカードに — 自己紹介、リンク、iHorizon の統計をすべて1ページにまとめます。\n\n**[ダッシュボードで作成する →](https://dash.ihorizon.org/settings/profile)**",

	// /プロフィール 誕生日設定
	profil_birthday_month_button_label: "月を設定",
	profil_birthday_day_button_label: "日を設定",
	profil_birthday_year_button_label: "年を設定",
	profil_birthday_embed_title: "🎂 ・ 誕生日を設定しましょう！",
	profil_birthday_embed_introduction:
		"${emoji_Sparkles} **人間なら誰でも誕生日がありますよね！**${emoji_Sparkles}\n\n${emoji_Crown} ・ こんにちは、${author}\n:tada: ・ お祝いするために、設定しましょう！\n",
	profil_birthday_embed_current_birthday:
		"${emoji_Pin} ・ **現在の誕生日**: `${birthdayMonth}/${birthdayDay}/${birthdayYear}` (MM/DD/YYYY形式)",
	profil_birthday_modal1_title: "生年を入力してください",
	profil_birthday_modal1_fields1_label: "年",
	profil_birthday_invalid_year: "無効な年です！有効な年を入力してください。",
	profil_birthday_year_already_set: "年は既に設定されています。",
	profil_birthday_year_set: "年が設定されました！",
	profil_birthday_modal2_title: "誕生月を入力してください",
	profil_birthday_modal2_fields1_label: "月",
	profil_birthday_invalid_month: "無効な月です！有効な月を入力してください。",
	profil_birthday_month_already_set: "月は既に設定されています。",
	profil_birthday_month_set: "月が設定されました！",
	profil_birthday_modal3_title: "誕生日を入力してください",
	profil_birthday_modal3_fields1_label: "日",
	profil_birthday_invalid_day: "無効な日です！有効な日を入力してください。",
	profil_birthday_day_already_set: "日は既に設定されています。",
	profil_birthday_day_set: "日が設定されました！",

	// Utils commands
	// /serverinfo, /snipe, /userinfo, /renew

	// /serverinfo

	// /setrankroles
	setrankroles_not_admin:
		"${emoji_No} このサーバーの管理者ではありません。このコマンドを実行することはできません！",
	setrankroles_already_this_in_db:
		"${emoji_No} ランクロールは既にこのサーバーのデータベースに存在します。",
	setrankroles_not_roles_typed:
		"${emoji_No} コマンドには役職が指定されていません！",
	setrankroles_logs_embed_description_enable:
		"<@${authorId}> がランクロールを <@&${argsid}> に設定しました",
	setrankroles_logs_embed_title_enable: "ランクロールの設定",
	setrankroles_logs_embed_description_disable:
		"<@${authorId}> がランクロールを削除しました！",
	setrankroles_logs_embed_title_disable: "ランクロールの設定",
	setrankroles_command_work_disable:
		"<@${authorId}> さん、ランクロールを削除しました！",
	setrankroles_command_error:
		"${emoji_No} コマンドの実行中にエラーが発生しました！後でもう一度お試しください。",

	// /snipe
	snipe_no_previous_message_deleted:
		"このチャンネルで削除されたメッセージはありません！",

	// /userinfo
	userinfo_wait_please: "${emoji_Timer} 少々お待ちください...",
	userinfo_var_notfound: "`見つかりません`",
	userinfo_button_label: "ユーザープロフィール",

	// /renew
	renew_channel_send_success: "${author} チャンネルが再作成されました！",
	renew_dont_have_permission: ":x: **権限がありません！**",
	renew_not_administrator:
		":x: **このコマンドを使用するための管理者ではありません！**",

	// /renewvc
	renewvc_not_in_voice:
		"${emoji_No} このコマンドを使用するにはボイスチャンネルに接続している必要があります！",
	renewvc_region_success:
		"${emoji_Yes} ${targetVc} のボイスリージョンが自動に設定されました！",
	renewvc_dont_have_permission: ":x: **権限がありません！**",

	// /prevnames
	prevnames_undetected: "データが見つかりませんでした！",
	prevnames_not_admin:
		"このコマンドを実行するための `ADMINISTRATOR` 権限がありません！",
	prevnames_data_erased:
		"以前のユーザー名は、あなたの要望に基づいて完全に削除されました！",
	prevnames_embed_footer_text: "iHorizon | ページ ${page}/${pageCount}",

	// /blockbot
	blockbot_not_owner: ":x: **サーバーのオーナーではありません！**",
	blockbot_logs_enable_title: "BlockBot ログ",
	blockbot_logs_enable_description:
		"${author}（サーバーのオーナー）が `BlockBot` を __有効化__ しました。これにより、ボットはこのサーバーには **追加できなくなります**！",
	blockbot_command_work_on_enable:
		"**`BlockBot` を有効にしました**\nボットはこのサーバーには **追加できなくなります**！",
	blockbot_command_work_on_disable:
		"**`BlockBot` を無効にしました**\nボットはこのサーバーに追加できるようになります！",
	blockbot_logs_disable_commmand_work: "BlockBot ログ",
	blockbot_logs_disable_description:
		"${author}（サーバーのオーナー）が `BlockBot` を __無効化__ しました。ボットはこのサーバーに追加できるようになります！",

	// /banner
	banner_guild_no_banner: "サーバーにはバナーがありません。",
	banner_user_no_banner: "このユーザーにはバナーがありません。",

	// /massiverole
	massiverole_too_much_member:
		"メンバーが多すぎて、実行できません。レート制限の可能性があります！",

	// /nickrole
	nickrole_too_much_member:
		"メンバーが多すぎるため、実行できません。レート制限の可能性があります！",

	// /emoji
	emoji_send_new_emoji:
		"__新しい絵文字が作成されました__ 名前：**${emojiName}** ! (${emoji})",
	emoji_send_err_emoji:
		"__新しい絵文字の作成時エラー__ 名前：**${emojiName}** !",

	// /derank
	derank_msg_failed: "役職の削除中にエラーが発生しました。",
	derank_no_role: "このメンバーには削除するロールがありません。",

	// /アクション全員の禁止解除
	action_unban_all_no_banned_members: "禁止されているメンバーはいません。",
	action_mass_job_running:
		"このサーバーでは同じ種類の一括操作が実行中です。終わるまでお待ちください。",
	util_talk_already_active:
		"トークモードはすでに ${voiceChannel} で有効です。先にそちらで解除してください。",

	// /アクションの禁止解除を元に戻す

	// /vc
	vc_embed_desc:
		"## ボイスステータス\n`${voiceCount}` 人がボイスチャンネルにいます：\n${emoji_iHorizon_Streaming} **=>** ${streaming}\n${emoji_iHorizon_Deaf} **=>** ${deafened}\n${emoji_iHorizon_Mute} **=>** ${muted}\n${emoji_iHorizon_Camera} **=>** ${video}\n## メンバーステータス\n`${memberCount}` 人がギルドにいます：\n${emoji_DND} **=>** ${dnd}\n${emoji_Online} **=>** ${online}\n${emoji_Idle} **=>** ${idle}\n${emoji_Invisible} **=>** ${offline}\n## ブーストステータス\n`${boostCount}` ブーストがギルドにあります、\n${members}",
	vc_embed_fields_1_name: "・メンバー数",
	vc_embed_fields_1_value: "```py\n${memberCount} 人のメンバー```",
	vc_embed_fields_2_name: "・チャンネル数",
	vc_embed_fields_2_value:
		"```py\n${textChannelSize} テキストチャンネル\n${voiceChannelSize} ボイスチャンネル```",
	vc_embed_short_desc:
		"## ボイスステータス\n`${voiceCount}` 人がボイスチャンネルにいます:\n${emoji_iHorizon_Streaming} **=>** ${total_members_vc_streaming}\n${emoji_iHorizon_Deaf} **=>** ${total_members_vc_deaf}\n${emoji_iHorizon_Mute} **=>** ${total_members_vc_mute}\n${emoji_iHorizon_Camera} **=>** ${total_members_vc_video}\n## メンバーステータス\n`${total_members_size}` 人がギルドにいます:\n${emoji_DND} **=>** ${total_members_states_dnd}\n${emoji_Online} **=>** ${total_members_states_online}\n${emoji_Idle} **=>** ${total_members_states_idle}",

	// /massmove
	massmove_too_much_member:
		"メンバーが多すぎます。レート制限の可能性があるため、実行できません。",

	// /all-admins
	all_admins_nobody_admins: "このサーバーに管理者はいません！",
	all_admins_unrank_button_label: "全員のランクを下げる",
	all_admins_unrank_not_owner:
		"サーバーの所有者のみがサーバーのすべての管理者のランクを下げることができます",

	// /allbots

	// /addrole
	utils_addrole_highter_or_egal_roles_msg:
		"${emoji_Stop} あなたより上位の役職を持つユーザーに役職を追加することはできません...",
	utils_addrole_command_ok:
		"${author} は正常に ${role} の役職を ${user} に追加しました",
	utils_addrole_not_wl:
		"${emoji_No} | あなたがユーザーに追加しようとしている役職はホワイトリストにありません。管理者が最初に追加する必要があります！（ `/utils wlroles` を使用）",
	utils_addrole_cant_level:
		"そのユーザーは管理者じゃないのに、管理者ロールを付けたいの？冗談でしょ？サーバー壊したいのか？",
	utils_addrole_try2brain:
		"ボットのロールが下すぎて、その変なロールは付けられないよ。",

	// /delrole
	utils_delrole_highter_or_egal_roles_msg:
		"${emoji_Stop} あなたより上位の役職を持つユーザーから役職を削除することはできません...",
	utils_delrole_command_ok:
		"${author} は正常に ${user} から ${role} の役職を削除しました",
	utils_delrole_not_wl:
		"${emoji_No} | あなたがユーザーから削除しようとしている役職はホワイトリストにありません。管理者が最初に追加する必要があります！（ `/utils wlroles` を使用）",
	utils_delrole_try2brain:
		"ボットのロールが下すぎて、その変なロールは外せないよ。",

	// /utils wlroles
	utils_wlroles_embed_title: "ホワイトリストの役職",
	utils_wlroles_embed_desc:
		"`addrole`、`delrole` コマンドで割り当て可能な許可された役職は次の通りです！",
	utils_wlRoles_logsEmbed_title: "ホワイトリスト役職モジュール",
	utils_wlRoles_logsEmbed_desc:
		"${author} はホワイトリスト役職を編集しました（ `addrole`、`delrole` コマンド用）",
	utils_derogation_already_exists:
		"${emoji_No} 例外ロール ${role} はすでに正しく設定されています",
	utils_derogation_created:
		"${emoji_Yes} 例外ロール ${role} を作成しました。同期済みチャンネル数: `${updatedChannels}`。失敗: `${failedChannels}`",
	utils_derogation_resynced:
		"${emoji_Yes} 例外ロール ${role} はすでに存在していたため、`${updatedChannels}` 個のチャンネルを再同期しました。失敗: `${failedChannels}`",

	// /utils dm
	utils_dm:
		"${emoji_Yes} メッセージは ${targetMember} に正常に送信されました。",
	utils_dm_cant:
		"${emoji_No} ${targetMember} にメッセージを送信できませんでした。プライベートメッセージをブロックしているか、私をブロックしている可能性があります。",

	// /utils pic-only
	utils_pic_only_embed_title: "メディア専用チャンネル",
	utils_pic_only_emnbed_desc:
		"画像や動画のみ許可されるチャンネルです。その他のコンテンツ（テキストメッセージなど）はボットによってブロックされます",
	utils_piconly_embed_fields_3_name: "タイムアウト時間",
	utils_piconly_select1_option1_label: "タイムアウト時間を変更",
	utils_piconly_select1_option2_label: "しきい値を変更",
	utils_piconly_modal1_title: "MediaOnly - 時間設定",
	utils_piconly_modal1_fields1_placeholder: "ミュート時間",
	utils_piconly_modal1_fields1_label: "ミュート時間",
	utils_piconly_modal2_title: "MediaOnly - しきい値設定",
	utils_piconly_modal2_fields1_placeholder: "ミュート前のしきい値",
	utils_piconly_modal2_fields1_label: "しきい値",
	utils_piconly_embed_fields2_placeholder: "画像/動画の下にスレッドを作成",
	utils_piconly_var_thread_name: "{name} によるスレッド",

	// /zip-emojis
	zip_emojis_doesnt_have_perm: "絵文字を管理する権限がありません。",
	zip_emojis_command_work:
		"🎉 **${calcTime}**ミリ秒で書き出し完了！${emojiCount}個の絵文字を含むアーカイブはこちらです。",
	zip_emojis_command_error: "絵文字の書き出し中にエラーが発生しました。",

	// /zip-stickers
	zip_stickers_doesnt_have_perm: "ステッカーを管理する権限がありません。",
	zip_stickers_command_work:
		"🎉 **${calcTime}**ミリ秒でエクスポートが完了しました！ ${stickerCount}枚のステッカーが含まれるアーカイブです。",
	zip_stickers_command_error:
		"ステッカーをエクスポート中にエラーが発生しました。",

	// +sticker
	sticket_no_sticker:
		"返信されたメッセージにスタンプが見つかりませんでした。",
	sticket_command_work: "スタンプ `${name}` が正常に作成されました。",
	sticker_command_error:
		"スタンプを作成できませんでした。エラーが発生しました: `${errMessage}`。",
	sticket_command_error2: "スタンプを含むメッセージに返信してください。",

	// /util nick-kicker
	util_nick_kicker_embed_desc:
		"メンバーが参加したとき、そのニックネームが特定の単語を含んでいる場合、キックされます",
	util_nick_kicker_words: "単語",
	util_nick_kicker_select_to_remove: "削除する単語を選択",
	util_nick_kicker_remove_word: "この単語を削除",
	util_nick_kicker_no_word_to_remove: "削除する単語がありません",
	util_nick_kicker_add_word: "単語を追加",
	util_nick_kicker_words_max_15: "15個以上の単語は追加できません",
	util_nick_kicker_disable: "無効化",
	util_nick_kicker_remove_word2: "単語を削除",
	util_nick_kicker_remove_desc: "ニックネームキッカーから単語を削除",
	util_nick_kicker_add_desc: "ニックネームキッカーに単語を追加",
	util_nick_kicker_disable_desc: "ニックネームキッカーを無効化",
	util_nick_kicker_enable_desc: "ニックネームキッカーを有効化",

	// /util wakeup
	util_wakeup_yourself:
		"おい、お前バカか？このコマンドを打ちながら寝てるって言わないよな？笑",
	util_wakeup_not_in_vc:
		"おいおい、ボットが同じアイコンとバナーで ${userDisplayName} を複製して、起きたと思わせるわけじゃないんだぞ…その人はVCにすらいないよ笑",
	util_wakeup_command_work: "${user}を起こしに行くぞ！",

	// /util talk
	util_talk_not_in_vc:
		"このコマンドを使用するにはボイスチャンネルに参加している必要があります。",
	util_talk_audit_reason: "ボイストークモードが有効化されました",
	util_talk_logs_title: "ボイストーク",
	util_talk_logs_description:
		"${author} が ${voiceChannel} でトークモードを有効化し、${mutedCount} 人のメンバーをミュートしました。${skippedCount} 人のメンバーはスキップされました。",
	util_talk_command_work:
		"${voiceChannel} でトークモードが有効になりました。${mutedCount} 人のメンバーがミュートされ、${skippedCount} 人のメンバーがスキップされました。",

	// /util untalk
	util_untalk_nothing_active:
		"このサーバーには有効なトークモードがありません。",
	util_untalk_audit_reason: "ボイストークモードが無効化されました",
	util_untalk_logs_title: "ボイスアントーク",
	util_untalk_logs_description:
		"${author} が ${voiceChannel} のトークモードを無効化し、${unmutedCount} 人のメンバーのミュートを解除しました。",
	util_untalk_command_work:
		"${voiceChannel} のトークモードが無効化されました。${unmutedCount} 人のメンバーのミュートが解除されました。",

	// /util freeze
	util_freeze_logs_title: "ボイスフリーズ",
	util_freeze_logs_description:
		"${author} が ${voiceChannel} へのアクセスを凍結しました。",
	util_freeze_command_work:
		"ボイスチャンネル ${voiceChannel} は現在凍結されています。",

	// /util wlvc
	util_wlvc_no_member:
		"凍結されたボイスチャンネルに許可するメンバーを指定する必要があります。",
	util_wlvc_no_freeze:
		"このサーバーには有効な凍結ボイスチャンネルがありません。",
	util_wlvc_logs_title: "ボイスフリーズ許可",
	util_wlvc_logs_description:
		"${author} が ${member} に凍結されたボイスチャンネルへの参加を許可しました。",
	util_wlvc_command_work:
		"${member} は凍結されたボイスチャンネルに参加できるようになりました。",
	util_wlvc_list_title: "ボイスフリーズの許可リスト",
	util_wlvc_list_desc: "フリーズ中でも ${channel} で話せるメンバーです。",
	util_wlvc_list_by: "フリーズした人",
	util_wlvc_list_count: "許可済み",
	util_wlvc_list_empty:
		"まだいません。`wlvc @メンバー` で追加、`unwlvc @メンバー` で削除できます。",

	// /util unwlvc
	util_unwlvc_no_member:
		"凍結されたボイスチャンネルのホワイトリストから削除するメンバーを指定する必要があります。",
	util_unwlvc_no_freeze:
		"このサーバーには有効な凍結ボイスチャンネルがありません。",
	util_unwlvc_not_whitelisted:
		"${member} は凍結されたボイスチャンネルで許可されていません。",
	util_unwlvc_logs_title: "ボイスフリーズ許可削除",
	util_unwlvc_logs_description:
		"${author} が ${member} を凍結されたボイスチャンネルのホワイトリストから削除しました。",
	util_unwlvc_command_work:
		"${member} は凍結されたボイスチャンネルに参加できなくなりました。",

	// /util unfreeze
	util_unfreeze_no_freeze:
		"このサーバーには有効な凍結ボイスチャンネルがありません。",
	util_unfreeze_logs_title: "ボイスフリーズ解除",
	util_unfreeze_logs_description:
		"${author} が有効なボイスフリーズを解除しました。",
	util_unfreeze_command_work: "ボイスチャンネルはもう凍結されていません。",

	// /util leash
	util_leash_too_naugthy: "やんちゃ坊主、${max}人以上はリードに繋げないよ :D",
	util_leah_already_owned:
		"やんちゃ坊主、もうその小さな宝物を持ってるじゃないか :smirk:",
	util_leash_confirm_message:
		"${emoji_No} | リードに繋げたいメンバーはボイスチャンネルにいません！\n${emoji_Warning_Icon} | この操作を実行してもよろしいですか？",
	util_leash_canceled_leash:
		"${emoji_Yes} | リーシュの設定がキャンセルされました",
	util_leash_confirmed_leash:
		"${emoji_Yes} | このサーバーでユーザーのリーシュに成功しました :smirk:",

	// /util unleash
	util_unleash_not_in_leash:
		"${emoji_No} | このユーザーはあなたの制御下にありません！",
	util_unleash_command_ok:
		"${emoji_Yes} | このサーバーでユーザーを無事に解放しました :)",

	// /utilss leashlist
	util_leashlist_no_data:
		"${emoji_No} | このサーバーには有効なリードがありません。",
	util_leashlist_embed_title: "有効なリード",

	// /util lockname, /util unlockname
	util_lockname_not_in_guild:
		"${emoji_No} | このメンバーはサーバーにいません！",
	util_lockname_not_manageable:
		"${emoji_No} | このメンバーのニックネームを管理する権限がありません！",
	util_lockname_already_locked:
		"${emoji_No} | このメンバーのニックネームはすでにロックされています！",
	util_lockname_success:
		"${emoji_Yes} | ${member} のニックネームは **${nick}** にロックされました！",
	util_lockname_success_reset:
		"${emoji_Yes} | ${member} のニックネームはロックされました！",
	util_unlockname_not_locked:
		"${emoji_No} | このメンバーのニックネームはロックされていません！",
	util_unlockname_success:
		"${emoji_Yes} | ${member} のニックネームのロックが解除されました！",
	util_lockname_logs_embed_title: "ニックネームロックのログ",
	util_lockname_logs_embed_description:
		"<@${authorId}> が <@${memberId}> のニックネームをロックしました",
	util_unlockname_logs_embed_description:
		"<@${authorId}> が <@${memberId}> のニックネームのロックを解除しました",

	util_locknamelist_empty:
		"${emoji_No} | このサーバーにはロックされたニックネームがありません！ `/utilss lockname` で作成できます。",
	util_locknamelist_embed_title: "ロックされたニックネーム",

	// /util autorenew
	util_autorenew_time_too_short:
		"チャンネルの更新間隔は1分以上である必要があります",
	util_autorenew_time_too_long:
		"サロンの更新間隔は30日以内でなければならない",
	util_autorenew_command_ok:
		"${emoji_Yes} これで、${channel} チャンネルは${time}ごとに自動的に削除-作成（更新）されます！\nチャンネルの更新を停止するには、自分で削除してください。",
	event_autorenew_channel_renewed: "AutoRenewがチャンネルを更新しました！",
	event_autorenew_channel_warning:
		"AutoRenewモジュールはこのチャンネルを更新するように設定されています。次回の更新は${time}です。",

	// /util where
	var_video: "ビデオ",
	var_whereis: "どこに",
	util_not_in_vc: "メンバーはボイスチャンネルにいません",

	// /util allwebhooks
	util_no_webhooks: "このサーバーにはwebhookはありません。",
	util_allwebhooks_embed_title: "すべてのWebhook",
	util_allwebhooks_deleting: "すべてのWebhookを削除しています...",
	util_allwebhooks_deleted: "**`${u}`** webhookが削除されました！",

	// /util unzip-emojis
	util_unzip_emojis_command_work:
		"🎉 ${calcTime}ミリ秒で解凍が完了しました！サーバーで${emojiCount}個の絵文字を作成しました。",
	util_unzip_emojis_command_error: "絵文字の解凍中にエラーが発生しました。",
	util_unzip_emojis_command_no_file:
		"絵文字を含むZIPファイルを添付してください。",

	// /util vkick
	vkick_member_not_in_guild: "メンバーはギルドにいません。",
	vkick_not_in_vc: "メンバーはボイスチャンネルにいません。",
	vkick_not_admin_kick:
		"管理者をボイスチャンネルから切断することはできません。",
	vkick_logEmbed_title: "ボイスキック",
	vkick_logEmbed_desc:
		"${author} は ${member} をボイスチャンネル ${voiceChannel} から切断しました。",
	vkick_command_work:
		"${author}、${member} を ${voiceChannel} から正常に切断しました。",

	// /util sync
	util_sync_embed_description_0:
		"カテゴリー内のすべてのチャンネルは既に権限が同期されています。",

	// /util securewebhook
	util_securewebhook_action_create: "無効なDiscord WebhookのURL",
	util_securewebhook_action_create_error:
		"Webhookの作成中にエラーが発生しました：`${status}`",
	util_securewebhook_action_create_ok:
		"Webhookが正常に作成されました\n> URL：${url}\n> 使用法：${use}",
	util_securewebhook_action_delete_any: "Webhookがありません",
	util_securewebhook_action_delete_not_owner:
		"あなたはこのWebhookの所有者ではありません",
	util_securewebhook_action_delete_error:
		"Webhookの削除中にエラーが発生しました",
	util_securewebhook_actiom_list_ok: ":star: __**あなたのWebhook**__：\n",

	// /util admin-roles
	admin_roles_nobody_roles: "このサーバーには管理者ロールがありません！",
	admin_roles_remove_button_label: "全てから管理者を削除",
	admin_roles_remove_not_owner: "あなたはサーバーオーナーではありません！",

	// /util rolelimit
	util_rolelimit_bad_opt:
		"${emoji_No} | 指定されたオプションが無効です。入力内容をご確認ください。",
	util_rolelimit_good:
		"${emoji_Crown} | ロール: ${role} | 最大メンバー数: ${limit_count}\n- すでに${limit_count}人がこのロールを持っている場合、新しいユーザーには付与できません。",

	// /util inviteinfo
	util_inviteinfo_not_valid_invite: "この `discord_invite` は無効です！",

	// /util cooldown
	util_cooldown_command_ok:
		"チャンネルのスローモードが ${duration_in_string} に設定されました。",

	// /util role-members
	util_role_members_no_one: "サーバーにそのロールを持つ人はいません",

	// /util vanity-generator
	util_vanity_generator_invalid_code:
		"URL Vanityコード `${VanityCode}` は無効です。文字列は英数字で、単語間にハイフンを含めることができます。最大長は32文字です。ハイフンは文字列の先頭または末尾に置けません。",
	util_vanity_generator_already_claimed:
		"このURL Vanityコードはすでに使用されています！別のコードを選んでください。",
	util_vanity_generator_command_err:
		"Vanityコードの作成中にエラーが発生しました。後でもう一度試してください。",

	// +top
	utils_top_no_message: "このチャンネルにメッセージが見つかりません",
	utils_top_command_ok: "このチャンネルの最初のメッセージは[こちら](${link})",

	// +bringall
	bringall_no_from_channel: "元のボイスチャンネルを指定してください。",
	bringall_invalid_category: "有効なカテゴリを指定してください。",
	bringall_no_voice_channels:
		"指定されたカテゴリにはボイスチャンネルがありません。",
	bringall_no_members: "元のボイスチャンネルにメンバーがいません。",

	// /util move
	util_move_not_in_vc:
		"移動しようとしているメンバーはボイスチャンネルに接続されていません",
	util_move_impossible_to_move_admin:
		"移動しようとしているメンバーは管理者です。あなたも管理者ではありません。",
	util_move_command_ok: "${member} は ${channel} に移動しました",

	// Guild Config commands
	// /blockpub, /guildprofil, /setchannels, /setjoindm, /setjoinmessage, /setjoinroles, /setleavemessage, /setup

	// /blockpub
	blockpub_not_admin: ":x: | このサーバーの管理者である必要があります！",
	blockpub_now_enable:
		"📌 | アンチ広告機能が有効になりました（管理者以外のユーザーには機能します）",
	blockpub_now_disable: "📌 | アンチ広告機能が無効になりました！",

	// /guildprofil
	guildprofil_not_admin: ":x: | このサーバーの管理者である必要があります！",
	guildprofil_not_set_reactionrole: "設定なし！",
	guildprofil_set_reactionrole:
		"**MessageID**: `${i}` -> ${emoji}で<@&${rolesID}>の役割を与えます\n",
	guildprofil_not_set_ticketFetched: "設定なし！",
	guildprofil_set_ticketFetched: "",
	guildprofil_not_set_punishPub: "設定なし！",
	guildprofil_set_punishPub:
		"`${punishementType}`：max：`${amountMax}`フラグ。",
	guildprofil_not_set_supportConfig: "設定なし！",
	guildprofil_set_supportConfig:
		"bio内の`${input}`で<@&${rolesId}>の役割を与えます。",
	guildprofil_not_set_setchannelsjoin: "設定なし！",
	guildprofil_set_setchannelsjoin: "",
	guildprofil_not_set_setchannelsleave: "設定なし！",
	guildprofil_set_setchannelsleave: "",
	guildprofil_not_set_joinmessage: "設定なし！",
	guildprofil_set_joinmessage: "",
	guildprofil_not_set_leavemessage: "設定なし！",
	guildprofil_set_leavemessage: "",
	guildprofil_not_set_joinroles: "設定なし！",
	guildprofil_set_joinroles: "",
	guildprofil_not_set_joinDmMessage: "設定なし！",
	guildprofil_set_joinDmMessage: "",
	guildprofil_not_set_blockpub: "オフ",
	guildprofil_set_blockpub: "オン",
	guildprofil_embed_description: "`ギルドの設定：` ${guildName} !",
	guildprofil_embed_fields_joinmessage: "参加メッセージ",
	guildprofil_embed_fields_leavemessage: "退出メッセージ",
	guildprofil_embed_fields_setchannelsjoin: "参加チャンネル",
	guildprofil_embed_fields_setchannelsleave: "退出チャンネル",
	guildprofil_embed_fields_joinroles: "参加ロール",
	guildprofil_embed_fields_joinDmMessage: "参加時DM",
	guildprofil_embed_fields_blockpub: "宣伝ブロック",
	guildprofil_embed_fields_punishPub: "宣伝罰則",
	guildprofil_embed_fields_supportConfig: "サポート",
	guildprofil_embed_fields_ticketFetched: "チケット",
	guildprofil_embed_fields_reactionrole: "リアクション役割",
	guildprofil_not_logs_set: "チャネルログが設定されていません",
	guildprofil_blockbot_on: "ボットブロックが有効になっています",
	guildprofil_blockbot_off: "ボットブロックが無効になっています",
	guildprofil_disable_xp: "メッセージが無効になっています",
	guildprofil_enable_xp: "メッセージが有効になっています",
	guildprofil_another_enable_xp:
		"<#${xpChannels}> への送信が有効になっているメッセージ",
	guildprofil_embed_fields_blockbot: "ボットブロック",
	guildprofil_embed_fields_logs: "ログ",
	guildprofil_embed_fields_ranks: "ランク",

	// /setchannels
	setchannels_not_admin:
		":x: | このコマンドを実行するには、このサーバーの管理者である必要があります！",
	setchannels_not_specified_args:
		"モジュールに有効なチャンネルを指定する必要があります。",
	setchannels_already_this_channel_on_join:
		"このチャンネルはすでに参加時のモジュールとして構成されています！",
	setchannels_confirmation_message_on_join:
		"**参加チャンネルがここに設定されました！** :tada:",
	setchannels_command_error_on_join:
		"エラー：権限が不足しているか、チャンネルが存在しません",
	setchannels_command_work_on_join:
		"参加時のチャンネルモジュールを <#${argsidId}> に正常に設定しました",
	setchannels_logs_embed_title_on_join: "チャンネル設定ログ",
	setchannels_logs_embed_description_on_join:
		"<@${authorId}> が参加時のチャンネルモジュールを以下のチャンネルに設定しました：<#${argsidId}>",
	setchannels_already_this_channel_on_leave:
		"このチャンネルはすでに退出時のモジュールとして構成されています！",
	setchannels_confirmation_message_on_leave:
		"**退出チャンネルがここに設定されました！** :tada:",
	setchannels_command_error_on_leave:
		"エラー：権限が不足しているか、チャンネルが存在しません",
	setchannels_command_work_on_leave:
		"退出時のチャンネルモジュールを <#${argsidId}> に正常に設定しました",
	setchannels_logs_embed_title_on_leave: "チャンネル設定ログ",
	setchannels_logs_embed_description_on_leave:
		"<@${authorId}> が退出時のチャンネルを以下のチャンネルに設定しました：<#${argsidId}>",
	setchannels_already_on_off:
		"参加と退出のチャンネルはすでに無効になっています",
	setchannels_command_work_on_off:
		"参加と退出のチャンネルを正常に無効にしました！",
	setchannels_logs_embed_title_on_off: "チャンネル設定ログ",
	setchannels_logs_embed_description_on_off:
		"<@${authorId}> がすべての参加/退出チャンネルの設定を削除しました！",
	setchannels_button_join: "参加チャンネルを変更",
	setchannels_button_leave: "退出チャンネルを変更",
	setchannels_button_delete: "設定を削除",
	setchannels_embed_fields_value_join: "参加チャンネル",
	setchannels_embed_fields_value_leave: "退出チャンネル",
	setchannels_not_a_text_channel:
		"${emoji_Warning_Icon} 指定されたチャンネルはテキストチャンネルではありません！",
	setchannels_which_channel: "<@${authorId}>, どのチャンネルに設定しますか？",
	setchannels_title_embed_panel: "ギルド構成のチャンネルの設定パネル",

	// /setjoindm
	setjoindm_not_admin: ":x: | 管理者である必要があります！",
	setjoindm_logs_embed_title_on_enable: "JoinDmの設定",
	setjoindm_logs_embed_description_on_enable:
		"<@${authorId}> がJoinDmメッセージを設定しました！",
	setjoindm_not_specified_args_on_enable:
		"有効なJoinDmメッセージを指定する必要があります。",
	setjoindm_confirmation_message_on_enable:
		"JoinDmを ```${dm_msg}``` に設定し、有効にしました！",
	setjoindm_command_error_on_enable:
		"エラー：パーミッションが足りないか、チャンネルが存在しません。",
	setjoindm_logs_embed_title_on_disable: "JoinDmの設定",
	setjoindm_logs_embed_description_on_disable:
		"<@${authorId}> がJoinDmメッセージを無効にしました！",
	setjoindm_confirmation_message_on_disable: "JoinDmを無効にしました！",
	setjoindm_command_error_on_disable:
		"エラー：パーミッションが足りないか、チャンネルが存在しません。",
	setjoindm_already_disable: "JoinDmは既に無効です！",
	setjoindm_not_setup_ls: "JoinDmは設定されていません！",
	setjoindm_command_work_ls: "JoinDmメッセージは：\n```${already_off}```",
	setjoindm_help_embed_title: "JoinDMメッセージの設定ヘルプ！",
	setjoindm_help_embed_desc:
		"{memberUsername} => メンバーのユーザー名\n{memberMention} => メンバーをメンション\n{memberCount} => サーバーのメンバー数\n{guildName} => サーバー名\n{createdAt} => アカウント作成日（dd/mm/yyyy）\n{accountCreationTimestamp} => アカウント作成日のタイムスタンプ",
	setjoindm_buttom_set_name: "メッセージを設定",
	setjoindm_buttom_delete_name: "DMメッセージを削除",
	setjoindm_awaiting_response:
		"チャンネルに新しいカスタムJoinDMメッセージを入力してください。",

	// /setjoinmessage
	setjoinmessage_not_admin:
		":x: | このコマンドを実行するには、このサーバーの管理者である必要があります！",
	setjoinmessage_help_embed_title: "setjoinmessageのヘルプ！",
	setjoinmessage_help_embed_description:
		"/setjoinmessage <Power on / Power off / Show the message set> <join message>",
	setjoinmessage_help_embed_fields_name: "使い方",
	setjoinmessage_help_embed_fields_value:
		"```/setjoinmessage <Power on / Power off / Show the message set> <message>```\n{user} = メンバーのユーザー名\n{membercount} = ギルドのメンバー数\n{createdat} = メンバーアカウントの作成日\n{guild} = ギルドの名前\n{inviter} = 招待者のユーザー名＆識別子\n{invites} = 招待数",
	setjoinmessage_logs_embed_title_on_enable: "SetJoinMessage Logs",
	setjoinmessage_logs_embed_description_on_enable:
		"<@${authorId}> が参加メッセージを設定しました！",
	setjoinmessage_command_work_on_enable:
		"${emoji_GreenTick}  | カスタム参加メッセージの設定に成功しました。",
	setjoinmessage_logs_embed_title_on_disable: "SetJoinMessage Logs",
	setjoinmessage_logs_embed_description_on_disable:
		"<@${authorId}> が参加メッセージを削除しました！",
	setjoinmessage_command_work_on_disable:
		"${emoji_Yes} | カスタム参加メッセージの削除に成功しました。",
	setjoinmessage_command_work_ls: "参加メッセージは以下の通りです：",
	setjoinmessage_help_embed_fields_custom_name: "カスタムメッセージ",
	setjoinmessage_help_embed_fields_custom_name_empy: "未設定！",
	setjoinmessage_help_embed_fields_default_name_empy: "デフォルトメッセージ",
	setjoinmessage_help_embed_desc:
		"{memberUsername} => メンバーのユーザー名\n{memberMention} => メンバーをメンションする\n{inviterUsername} => 招待者のユーザー名\n{inviterMention} => 招待者をメンションする\n{memberCount} => ギルドのメンバー数\n{invitesCount} => 招待者の招待数\n{guildName} => ギルドの名前\n{createdAt} => アカウント作成日 (dd/mm/yyyy)\n{accountCreationTimestamp} => アカウント作成のタイムスタンプ",
	setjoinmessage_button_set_name: "メッセージを設定",
	setjoinmessage_buttom_del_name: "デフォルトメッセージ",
	setjoinmessage_awaiting_response:
		"新しいカスタム参加メッセージを作成しました",
	setjoinmessage_image_default_text:
		"ようこそ {memberUsername} さん {guildName} へ<br>現在のメンバー数は {memberCount} 人です",
	setjoinmessage_change_image_button_title: "画像を変更",
	setjoinmessage_default_image_button_title: "デフォルト画像",
	setjoinmessage_var_enable_image: "画像を有効にする",
	setjoinmessage_var_disable_image: "画像を削除する",
	setjoinmessage_var_image_card: "参加メッセージカード",
	setjoinmessage_change_image_propreties_background: "背景を変更",
	setjoinmessage_change_image_propreties_frame_color:
		"円形フレームの色を変更",
	setjoinmessage_change_image_propreties_text_colour: "テキストの色を変更",
	setjoinmessage_change_image_propreties_text_message:
		"テキストメッセージを変更",
	setjoinmessage_change_image_propreties_text_size: "テキストのサイズを変更",
	setjoinmessage_change_image_propreties_avatar_size: "アバターサイズを変更",
	setjoinmessage_modal_fields_background_url: "背景画像のURL",
	setjoinmessage_change_image_menu_frame_color_profil:
		"ユーザープロフィールカラーに基づく",
	setjoinmessage_change_image_menu_frame_status_profil:
		"ユーザーステータスに基づく",
	setjoinmessage_modal_fields_hex_color: "色 www.color-hex.com",
	setjoinmessage_modal_fields_message: "希望するメッセージ",
	setjoinmessage_var_text_size: "テキストサイズ: ",
	setjoinmessage_var_avatar_size: "アバターサイズ: ",
	setjoinmessage_change_image_invalid_url:
		"無効な画像URLです。別の画像プロバイダーで試してください。",

	// /setjoinroles
	setjoinroles_var_none: "なし",
	setjoinroles_var_perm_admin: "管理者",
	setjoinroles_var_perm_manage_guild: "サーバーを管理する**",
	setjoinroles_var_perm_manage_role: "ロールを管理する",
	setjoinroles_var_perm_use_mention:
		"@everyone @here を使用し、ロールをピン留めする",
	setjoinroles_var_perm_ban_members: "メンバーをBANする",
	setjoinroles_var_perm_kick_members: "メンバーをキックする",
	setjoinroles_var_perm_manage_webhooks: "Webhookを管理する",
	setjoinroles_var_perm_manage_channels: "チャンネルを管理する",
	setjoinroles_var_perm_manage_expression:
		"絵文字、ステッカー、サウンドボードを管理する",
	setjoinroles_var_perm_view_monetization_analytics:
		"クリエーターの収益化と分析を表示する",
	setjoinroles_var_perm_issue: "ロールを管理する権限がありません。",
	setjoinroles_var_timesup: "ロールの選択の時間が切れました。",
	setjoinroles_warn_dangerous_perm:
		"次のロールは危険な権限を持っています。本当にそれらを割り当てますか？",
	setjoinroles_warn_title: "警告！",
	setjoinroles_timesup_button: "時間切れ！",
	setjoinroles_action_canceled: "アクションがキャンセルされました",
	setjoinroles_too_highter_roles:
		"次のロールは私の役職よりも高い位置にあります。",
	setjoinroles_not_admin:
		":x: | このコマンドを実行するには、このサーバーの管理者である必要があります！",
	setjoinroles_help_embed_title: "参加ロールモジュール",
	setjoinroles_help_embed_description:
		"新しいメンバーに与えるすべてのロールです。",
	setjoinroles_help_embed_fields_1_name: "すべての登録済みロール",
	setjoinroles_logs_embed_title_on_enable: "JoinRolesログ",
	setjoinroles_logs_embed_description_on_enable:
		"<@${authorId}>が参加ロールを設定しました！",
	setjoinroles_already_on_enable:
		"参加ロールはすでにこのロールで構成されています！",

	// /welcomer
	welcomer_panel_title: "ウェルカム",
	welcomer_section_placeholder: "設定する項目を選択",
	welcomer_section_channels: "チャンネル",
	welcomer_embed_label: "カスタム埋め込み",
	welcomer_text_label: "テキスト",
	welcomer_embed_set_button: "埋め込みを設定",
	welcomer_embed_remove_button: "埋め込みを削除",
	welcomer_embed_modal_title: "カスタム埋め込みを設定",
	welcomer_embed_modal_label: "埋め込みID（埋め込みビルダーから）",
	welcomer_embed_not_found:
		"ID `${embed_id}` の保存済み埋め込みが見つかりません。先に埋め込みビルダーで作成してください。",
	welcomer_embed_set_ok:
		"カスタム埋め込み `${embed_id}` がこのイベントで送信されるようになります。{memberMention} などの変数は自動的に置換されます。",
	welcomer_embed_removed_ok:
		"カスタム埋め込みを削除しました。デフォルトカードに戻ります。",
	welcomer_text_enable_button: "テキストを有効化",
	welcomer_text_disable_button: "テキストを無効化",
	welcomer_components_enable_button: "Componentsを有効化",
	welcomer_components_disable_button: "Componentsを無効化",
	welcomer_render_mode_label: "表示モード",
	welcomer_render_mode_components: "Components（カード）",
	welcomer_render_mode_simple: "シンプルメッセージ",

	// /setleavemessage
	setleavemessage_not_admin:
		":x: | このコマンドを要求するには、このサーバーの管理者である必要があります！",
	setleavemessage_help_embed_title: "/setleavemessage ヘルプ！",
	setleavemessage_help_embed_description:
		"/setleavemessage <オン/オフ/設定されたメッセージを表示する> <退出メッセージ>",
	setleavemessage_help_embed_fields_name: "使い方？",
	setleavemessage_help_embed_fields_value:
		"`/setleavemessage <オン/オフ/設定されたメッセージを表示する> <メッセージ>を使用してください。`\n{user} = メンバーのユーザー名\n{membercount} = ギルドのメンバー数\n{guild} = ギルドの名前",
	setleavemessage_logs_embed_title_on_enable: "SetLeaveMessage ログ",
	setleavemessage_logs_embed_description_on_enable:
		"<@${authorId}>が退出メッセージを設定しました！",
	setleavemessage_command_work_on_enable:
		"${emoji_Yes} | カスタム退出メッセージを正常に設定しました。",
	setleavemessage_logs_embed_title_on_disable: "SetLeaveMessage ログ",
	setleavemessage_logs_embed_description_on_disable:
		"<@${authorId}>が退出メッセージを削除しました！",
	setleavemessage_command_work_on_disable:
		"${emoji_Yes} | カスタム退出メッセージを正常に削除しました。",
	setleavemessage_command_work_ls: "退出メッセージは次のとおりです。",
	setleavemessage_awaiting_response: "休暇メッセージを書きます。",

	// /setup
	setup_not_admin: ":x: | このサーバーの管理者である必要があります！",
	setup_command_work: "${emoji_Yes} | チャンネルセットアップ完了",
	setup_command_error:
		"ボットは既にログチャンネルを設定しています！またはボットに権限がありません...",

	// /setlogschannel
	setlogschannel_not_admin:
		":x: | このコマンドを実行するには、サーバーの管理者である必要があります！",
	setlogschannel_not_specified_args:
		"モジュールに有効なチャンネルを指定する必要があります。",
	setlogschannel_confirmation_message:
		"${emoji_Yes} | `${typeOfLogs}` は <@${authorId}> によって設定されました！",
	setlogschannel_already_this_channel:
		"このサーバーは既にログのためのこのチャンネルを持っています！",
	setlogschannel_already_deleted:
		"このサーバーは既に `SERVER_LOGS` を持っていません！",
	setlogschannel_command_error: "コマンドの実行中にエラーが発生しましたか？",
	setlogschannel_command_work:
		"<#${argsidId}> に `${typeOfLogs}` を正常に設定しました！",
	setlogschannel_utils_command_work:
		"${argsidId} に `${typeOfLogs}` を正常に設定しました！",
	setlogschannel_command_work_on_delete:
		"**${guildName}** からすべての `SERVER_LOGS` を正常に削除しました！",
	setlogschannel_logs_embed_title: "サーバーログの設定",
	setlogschannel_logs_embed_description_on_enable:
		"<@${authorId}> が `${typeOfLogs}` を <#${argsidId}> に設定しました",
	setlogschannel_logs_embed_title_on_off: "サーバーログの設定",
	setlogschannel_logs_embed_description_on_off:
		"<@${authorId}> がギルド内のすべての `SERVER_LOGS` を削除しました！",
	setlogschannel_var_roles: "役職のログ",
	setlogschannel_var_mods: "モデレーションログ",
	setlogschannel_var_voice: "音声ログ",
	setlogschannel_var_msg: "メッセージログ",
	setlogschannel_var_boost: "ブーストログ",
	setlogschannel_var_tickets: "チケットログ",
	setlogschannel_var_antispam: "AntiSpam ログ",
	setlogschannel_var_channel: "チャンネルログ",
	setlogschannel_var_confession: "告白ログ",
	setlogschannel_all_already_exist:
		"すべてのログチャンネルは既に設定されています！",
	setlogschannel_bot_missing_channel_permissions:
		"${emoji_No} | ${channel} にログを送信できません。このチャンネルで次の権限が不足しています: ${permissions}",
	setlogschannel_bot_missing_permissions:
		"${emoji_No} | ログチャンネルを作成できません。次の権限が不足しています: ${permissions}",
	setlogschannel_var_economy: "経済ログ",
	logs_forum_post_intro:
		"この投稿にはサーバーの**${logType}**が届きます。iHorizon が新しいログをここに書き込みます。",

	// /join-ghostping add
	joinghostping_add_already_set:
		"チャンネル ${channel} はすでに設定されています！",
	joinghostping_add_sent_to_channel:
		"これから、メンバーがギルドに参加すると、ここに幽霊メッセージを送信します。",
	joinghostping_add_ok_embed_title: "Join GhostPing モジュール",
	joinghostping_add_ok_embed_desc:
		"今後、メンバーがギルドに参加するたびに、このチャンネルに幽霊メッセージを送信します！",
	joinghostping_add_ok_embed_fields_name: "すべての登録済みチャンネル",
	joinghostping_add_logs_embed_title: "Join GhostPing ログ",
	joinghostping_add_logs_embed_desc:
		"${author} が ${channel} を Join GhostPing モジュールに追加しました！",

	// /join-ghostping remove
	joinghostping_remove_isnt_set:
		"チャンネル ${channel} は設定されていません！",
	joinghostping_remove_ok_embed_desc:
		"チャンネルは Join GhostPing モジュールから削除されました！",
	joinghostping_remove_logs_embed_desc:
		"${author} が Join GhostPing モジュールから ${channel} を削除しました！",

	// /automod
	automod_panel_title: "AutoMod コントロールパネル",
	automod_panel_desc:
		"iHorizon の AutoMod ルールをすべて設定できます。ルールの有効化・無効化、ログチャンネルの設定、バイパス可能なロールの選択が可能です。",
	automod_panel_overview_title: "保護中のルール",
	automod_panel_select_placeholder: "設定するルールを選択",
	automod_panel_label_logs: "ログチャンネル",
	automod_panel_label_bypass: "バイパスロール",
	automod_panel_label_mention_limit: "メンション上限",
	automod_panel_rule_spam_name: "メッセージスパム",
	automod_panel_rule_spam_desc:
		"サーバー内のフラッドや繰り返しメッセージをブロックします。",
	automod_panel_rule_mass_mention_name: "大量メンション",
	automod_panel_rule_mass_mention_desc:
		"過剰な数のメンションを含むメッセージをブロックします。",
	automod_panel_rule_antipub_name: "リンクと宣伝",
	automod_panel_rule_antipub_desc:
		"宣伝リンクをブロックします（GitHub、Tenor、YouTube などの安全な許可リスト付き）。",
	automod_panel_rule_media_name: "Discord 招待",
	automod_panel_rule_media_desc:
		"メッセージで送信される Discord サーバー招待リンクをブロックします。",
	automod_panel_rule_telegram_name: "Telegram リンク",
	automod_panel_rule_telegram_desc:
		"Telegram リンク（t.me、telegram.me、tg:// など）をブロックします。",
	automod_panel_logs_placeholder:
		"このルールのログを送信するチャンネルを選択",
	automod_panel_bypass_placeholder: "このルールをバイパスするロールを選択",
	automod_panel_enable_button: "有効化",
	automod_panel_disable_button: "無効化",
	automod_panel_back_button: "戻る",
	automod_panel_refresh_button: "更新",
	automod_panel_close_button: "パネルを閉じる",
	automod_panel_rule_enabled: "**${rule}** ルールが有効になりました！",
	automod_panel_rule_disabled: "**${rule}** ルールが無効になりました！",
	automod_panel_bypass_saved:
		"**${rule}** のバイパスロールが更新されました！",
	automod_panel_logs_saved:
		"**${rule}** のログが ${channel} に送信されます。",
	automod_panel_logs_reset: "**${rule}** のログチャンネルが削除されました！",
	automod_panel_api_error:
		"変更を適用できませんでした。`サーバーを管理` 権限があることと、Discord のデフォルト AutoMod ルールが無効になっていることを確認して、もう一度お試しください。",

	// /guildconfig block too-new-account
	too_new_account_dont_specified_time_on_enable:
		"時間が指定されていません。このモジュールを有効にするには、アカウントの最低年齢が必要です！",
	too_new_account_invalid_time_on_enable:
		"入力した時間が無効です！ **有効な時間の例**: `3h; 30m; 4w; 4y` -> 3時間; 30分; 4週間; 4年",
	too_new_account_logEmbed_title: "TooNewAccount モジュール",
	too_new_account_logEmbed_desc_on_enable:
		"${author} が TooNewAccount モジュールを有効にしました。アカウントは最低でも ${beautifulTime} 経過している必要があり、ユーザーが `${maxJoin}` 回目に参加した時点でBANされます。",
	too_new_account_command_work_on_enable:
		"${author}、**${guildName}** に参加する新しいメンバーは、アカウントが `${beautifulTime}` より若い場合、強制退出させられます。",
	too_new_account_command_work_on_enable2:
		"\n-#  ${emoji_Sparkles} アカウントがサーバーに**`${maxJoin}`**回参加すると、BANされます。",
	too_new_account_logEmbed_desc_on_disable:
		"${author} がモジュールを無効にしました！",
	too_new_account_command_work_on_disable:
		"${author}、モジュールは正常に無効化されました。新しいメンバーのアカウント作成日はチェックされなくなります。",

	// /guildconfig set-bot footer-name
	guildconfig_setbot_footername_footer_too_long_msg:
		"ボットのフッターが長すぎます。表示するには醜すぎます。",
	guildconfig_setbot_footername_is_good:
		"正常に変更されました。すべてのiHorizon埋め込みは`${footerName}`をフッターとして使用します！",
	guildconfig_setbot_footername_is_reset:
		"フッター名が削除されました。これで、すべてのiHorizon埋め込みは`ボットの名前`を使用します。",
	guildconfig_setbot_footername_not_found:
		"フッター名が見つかりません。もう一度お試しください！",

	// /guildconfig set-bot footer-pfp
	guildconfig_setbot_footeravatar_is_good:
		"正常に変更されました。iHorizonのすべての埋め込みはフッターとして`image`を使用します！",
	guildconfig_setbot_footeravatar_incorect:
		"ファイルが画像ではありません。画像を使ってもう一度お試しください。",
	guildconfig_setbot_footeravatar_is_reset:
		"フッターアバターが削除されました。これで、すべてのiHorizon埋め込みは`ボットのアバター`を使用します。",

	// /guildconfig set-bot prefix
	guildconfig_setbot_prefix_prefix_now_mention:
		"コマンドのボットプレフィックスは今メンションです！ `@Ping-Me`",
	guildconfig_setbot_prefix_prefix_specify_prefix:
		"ボットプレフィックスを指定する必要があります。",
	guildconfig_setbot_prefix_prefix_too_long:
		"ボットプレフィックスが長すぎます。使用するには難しすぎます。",
	guildconfig_setbot_prefix_prefix_is_good:
		"ボットプレフィックスが正常に変更されました。今すぐコマンドは`${formatedPrefix}`で使用可能です。",

	// /guildconfig config save
	guildconfig_config_save_check_dm:
		"DMを確認してください。メッセージが届いていない場合は、DMを受け入れる設定になっているか確認してください。",
	guildconfig_config_save_user_msg:
		"`${guildName}` の設定のバックアップです！",
	guildconfig_config_save_user_msg_2:
		"サーバーのバックアップをダウンロードするリンクはこちらです！\n",

	// /guildconfig config restore
	guildconfig_config_restore_err_msg:
		"ファイルのダウンロード中にエラーが発生しました。",
	guildconfig_config_restore_msg: "データがデータベースに保存されました。",
	guildconfig_config_restore_wrong_guild:
		"このバックアップはこのサーバーのものではないか無効なため、復元されませんでした。",

	// /perm add
	perm_add_args_error: "変更するコマンドや設定する権限を指定していません。",

	// /perm list
	perm_list_embed_title: "すべてのユーザーの権限：",
	perm_list_unknown_user: "不明なユーザー (ID: ${userId})",
	perm_list_no_user: "ユーザーが見つかりません",
	var_command: "コマンド",
	var_subcommand: "サブコマンド",
	var_subcommand_group: "サブコマンドグループ",
	var_unreachable_command: "コマンドが見つかりません",
	perm_list_no_command_set:
		"このサーバーには特定の権限が設定されたコマンドがありません！",

	// /perm set
	perm_set_deleted: "${user} の権限は **削除** されました！",
	perm_set_ok: "${user} の権限は **`${perm}`** に変更されました",
	perm_set_warn_message:
		"${author}、あなたの権限以上または同等の権限を与えることはできません！",
	perm_set_chng_perm_lvl: "権限レベルが変更されました",
	perm_set_add_role: "ロールを追加しました",
	perm_set_add_usr: "ユーザーを追加しました",
	perm_rmv_role: "ロールを削除しました",
	perm_rmv_usr: "ユーザーを削除しました",
	perm_set_command_reset: "このコマンドはリセットされました",
	perm_set_no_modified: "権限が変更されませんでした",
	perm_command_delete_dont_exist:
		"指定されたコマンドには権限が設定されていません。",
	perm_command_delete_command_deleted:
		"コマンドの権限を削除しました：`${commands}`",
	perm_command_delete_specify_command:
		"権限を削除するコマンドを指定する必要があります。",
	perm_command_delete_all_one:
		"権限を削除するには1つのオプションを指定する必要があります。",
	perm_command_delete_all_one_option:
		"権限を削除するには1つのオプションのみ指定できます。",
	perm_command_delete_all_zero_change:
		"指定した権限タイプはどのコマンドでも使用されていませんでした。",
	perm_command_delete_all_command_ok:
		"\nデータベースから**${changeCount}**個のネストされた`${type}`タイプ（${value}）の権限を正常に削除しました。",
	commandlimit_current_value: "${count} use(s) per ${time}",
	commandlimit_invalid_value:
		"コマンドのレート制限に指定された値が無効です。",
	commandlimit_missing_command: "コマンドを指定してください。",
	commandlimit_set_success:
		"`${command}` のレート制限を `${limit}` に設定しました。",
	commandlimit_reset_success: "`${command}` のレート制限をリセットしました。",
	commandlimit_reset_missing:
		"`${command}` にレート制限は設定されていません。",
	commandlimit_list_title: "設定済みのコマンドレート制限",
	commandlimit_list_item: "- `${command}`: ${limit}",
	commandlimit_list_empty:
		"このサーバーにはコマンドのレート制限が設定されていません。",
	commandlimit_rate_limited:
		"このコマンドの制限に達しました。${time} 後に再試行してください。",

	// /perm roles
	perm_roles_created_role: "以下の役割が作成されました：${roles}",
	perm_roles_already_upate: "すべての役割が既に存在し、最新の状態です。",
	perm_roles_error: "役割の作成または更新中にエラーが発生しました。",
	perm_roles_not_owner:
		"サーバーの所有者のみが権限レベルのロールを追加できます。",

	// /perm edit-roles
	perm_edit_roles_command_ok:
		"権限 ${permName} のロールが ${strRole} に変更されました",

	// /toggle-react
	toggle_react_command_work:
		"<@${authorId}>, メンバーが歓迎メッセージを送信すると、ボットは **{activeMsg}**",
	toggle_react_doesnt_react: "もう反応しません",
	toggle_react_react: "反応します",

	// /remove-react
	remove_react_command_work:
		"<@${authorId}>, メンバーが `${message}` を送信すると、ボットは **もう反応しません**.",

	// /add-react
	add_react_command_err_emojis:
		"リアクションの絵文字 `{emoji}` は有効な絵文字ではありません！",
	add_react_command_err_message:
		"リアクションを発動させるメッセージを指定してください！",
	add_react_command_bad_word:
		"この単語は自動リアクションに使用できません。ピリオドを含めることはできません。",
	add_react_command_work:
		"<@${authorId}>, メンバーが `${message}` を送信すると、ボットは **{emoji} で反応します**.",

	// /list-react
	list_react_nothing_found:
		"データが見つかりませんでした。まずいくつか追加してください。",
	list_react_embed_msg:
		"誰かが **`${key}`** を送信すると、私は **${value} で反応します**\n",

	// /autoreact
	autoreact_embed_title: "オートリアクト設定",
	autoreact_embed_desc:
		"指定したチャンネルに新しいメッセージが送信されると、ボットは指定された絵文字でリアクションします。",
	autoreact_embed_autofields_value: "リアクション: ${reaction}",
	autoreact_embed_autofields_none_value: "オートリアクト設定はありません。",
	autoreact_embed_footer:
		"ページ ${currentPage} / ${totalPage} • 合計リアクション: ${totalReact}",
	autoreact_btn_add_name: "チャンネルを追加",
	autoreact_btn_remove_name: "チャンネルを削除",
	autoreact_max_25: "オートリアクト設定は最大25個までです。",
	autoreact_menu_add_place: "追加するチャンネルを選択",
	autoreact_awaiting1_msg:
		"オートリアクトモジュールに追加するチャンネルを選択してください。",
	autoreact_modal_title: "オートリアクト設定",
	autoreact_modal_fields1_label: "リアクション (絵文字)",
	autoreact_invalid_emoji:
		"無効な絵文字です。有効な絵文字を入力してください。",
	autoreact_add_command_ok: "オートリアクト設定が完了しました。",
	autoreact_remove_not_found: "オートリアクト設定はありません。",
	autoreact_menu_remove_place: "削除するチャンネルを選択",
	autoreact_awaiting_remove_msg:
		"オートリアクトモジュールから削除するチャンネルを選択してください。",
	autoreact_remove_command_ok:
		"このチャンネルのオートリアクト設定が削除されました。",

	// Member Count commands
	// /membercount

	// /membercount
	membercount_title: "メンバーカウンター",
	membercount_state_on:
		"${emoji_Yes} 有効なカウンター：${counterCount}。iHorizon が 5 分ごとに更新します。",
	membercount_state_off:
		"${emoji_No} カウンターはまだありません。下で 1 つ選んでボイスチャンネルを指定するか、iHorizon に作成させてください。",
	membercount_counter_member: "メンバー",
	membercount_counter_online: "オンラインのメンバー",
	membercount_counter_bot: "ボット",
	membercount_counter_voice: "ボイス中のメンバー",
	membercount_counter_boost: "ブースト",
	membercount_counter_roles: "ロール",
	membercount_counter_channel: "チャンネル",
	membercount_help_member: "サーバーの全メンバー（ボットを含む）。",
	membercount_help_online: "オンライン・退席中・取り込み中のメンバー。",
	membercount_help_bot: "サーバーのボット。",
	membercount_help_voice: "いまボイスチャンネルにいるメンバー。",
	membercount_help_boost: "サーバーブースト。",
	membercount_help_roles: "サーバーのロール（@everyone を含む）。",
	membercount_help_channel: "サーバーのチャンネル（カテゴリーを含む）。",
	membercount_default_member: "メンバー：{MemberCount}",
	membercount_default_online: "オンライン：{OnlineCount}",
	membercount_default_bot: "ボット：{BotCount}",
	membercount_default_voice: "ボイス中：{VoiceCount}",
	membercount_default_boost: "ブースト：{BoostCount}",
	membercount_default_roles: "ロール：{RolesCount}",
	membercount_default_channel: "チャンネル：{ChannelCount}",
	membercount_name_hint:
		"チャンネル名の ${placeholder} が数字に置き換わります。",
	membercount_value_off: "オフ",
	membercount_value_gone: "チャンネル削除済み",
	membercount_value_paused: "一時停止中",
	membercount_pick_channel: "このカウンターを表示するボイスチャンネル",
	membercount_create: "チャンネルを作成",
	membercount_rename: "名前を変更",
	membercount_turn_off: "オフにする",
	membercount_turn_on: "オンにする",
	membercount_remove: "削除",
	membercount_modal_title: "カウンターのチャンネル名",
	membercount_name_missing:
		"${emoji_No} 名前に ${placeholder} が必要です。これが数字になります。",
	membercount_channel_used:
		"${emoji_No} ${channel} はすでにカウンター **${counter}** を表示しています。",
	membercount_channel_cant:
		"${emoji_No} iHorizon は ${channel} の名前を変更できません。そのチャンネルで次の権限を付与してください：${permissions}。",
	membercount_created:
		"${emoji_Yes} サーバーの一番上に ${channel} を作成しました。誰も参加できず、数字を表示するだけです。",
	membercount_create_failed:
		"${emoji_No} iHorizon はチャンネルを作成できませんでした。「チャンネルの管理」権限が必要です。",
	membercount_saved: "保存しました。",
	membercount_removed:
		"カウンターを削除しました。チャンネルは残ります。不要なら Discord で削除してください。",
	membercount_rename_limit:
		"Discord ではチャンネル名の変更は 10 分間に 2 回までです。反映まで数分かかることがあります。",
	membercount_expired:
		"パネルを閉じました。もう一度 `/membercount` を使ってください",
	membercount_log_title: "メンバーカウンター",
	membercount_log_desc:
		"<@${authorId}> が `/membercount` でカウンター **${counter}** を変更しました。",

	// Music commands
	// /p, /loop, /nowplaying, /pause, /resume, /skip, /stop, /queue, /shuffle

	music_library_liked_name: "お気に入りの曲",
	music_audio_unavailable:
		"🔄 音楽サーバーを再起動しています。数秒で自動的に続きから再生されます。少し待ってからもう一度お試しください。",
	music_requester_only:
		"${emoji_No} この曲をリクエストした人か、サーバーの管理者だけが操作できます。",
	music_manager_only: "${emoji_No} サーバーの管理者だけが操作できます。",
	clear_queue_command_own:
		"${emoji_Security} あなたの曲をキューから削除しました（${removed}）。他の人の曲はそのままです。",
	music_cannot:
		"${emoji_No} このコマンドを使用するには、私と同じボイスチャンネルにいる必要があります！",

	// /p
	p_not_in_voice_channel:
		"このコマンドを使用するには、ボイスチャンネルに接続する必要があります！",
	p_embed_title: "検索結果がありません",
	p_not_allowed:
		"このボットではサポートされていないリンクを送信しようとしました。Deezer、Spotify、Soundcloudなど、許可された音楽ストリーミングサービスを使用してください。",
	p_attachment_too_large:
		"${emoji_No} 添付ファイルが10MBの上限を超えているため、読み込めません。",

	// /loop
	loop_no_queue: "キューがありません！",
	loop_command_work: "{mode} | ループモードが更新されました",

	// /nowplaying
	nowplaying_no_queue: "再生中の曲はありません",
	nowplaying_message_embed_title: "再生中の曲",
	nowplaying_resume_button: "${author}が**音楽を再開**しました！",
	nowplaying_pause_button: "${author}が**音楽を一時停止**しました！",
	nowplaying_lyrics_button: "この曲の歌詞は見つかりませんでした",
	nowplaying_stop_buttom: "${author}が**音楽を停止**しました！",
	nowplaying_header: "${channel} で再生中",
	nowplaying_requested_by: "リクエスト: ${user}",
	nowplaying_paused: "一時停止中",
	nowplaying_live: "ライブ配信",
	nowplaying_volume: "音量 ${volume}%",
	nowplaying_loop_off: "ループなし",
	nowplaying_loop_track: "曲をループ",
	nowplaying_loop_queue: "キューをループ",
	nowplaying_queue_count: "キュー: ${count}曲",
	nowplaying_up_next: "次の曲: ${track}",
	nowplaying_queue_end: "キューの最後の曲です",
	nowplaying_ended: "この曲の再生は終了しました。",
	nowplaying_button_pause: "一時停止",
	nowplaying_button_resume: "再開",
	nowplaying_button_skip: "スキップ",
	nowplaying_button_stop: "停止",
	nowplaying_button_lyrics: "歌詞",
	nowplaying_button_open: "開く",
	nowplaying_skip_button: "${author}が曲を**スキップ**しました！",
	nowplaying_loop_button:
		"${author}がループモードを変更しました: **${mode}**",

	// /pause
	pause_no_queue:
		"${emoji_Warning_Icon} - ボイスチャンネルに接続していません！",
	pause_nothing_playing: "再生中の曲はありません",
	pause_var_paused: "一時停止",
	pause_var_err: "何かがうまくいかなかった",

	// /resume
	resume_nothing_playing: "再生中の曲はありません",
	resume_command_work: "再生が再開されました",

	// /skip
	skip_not_in_voice_channel:
		"${emoji_Warning_Icon} - ボイスチャンネルに接続していません！",
	skip_nothing_playing: "再生中の曲はありません",
	skip_command_work: "{queue} をスキップしました",

	// /stop
	stop_nothing_playing: "再生中の曲はありません",
	stop_command_work: "キューが停止されました",

	// /queue
	queue_iam_not_voicec: "私はボイスチャンネルにいません",
	queue_no_queue: "キューがありません",
	queue_title: "キュー",
	queue_time_left: "残り ${duration}",
	queue_now_playing: "再生中",
	queue_up_next: "次に再生",
	queue_page: "ページ ${page}/${pages}",
	queue_button_shuffle: "シャッフル",
	queue_button_refresh: "更新",
	queue_jump_placeholder: "曲にスキップ…",
	queue_shuffled: "${author} がキューを**シャッフル**しました！",
	queue_jumped: "${author} が ${track} にスキップしました！",

	// /shuffle
	shuffle_no_queue: "私はボイスチャンネルにいません",
	shuffle_no_enought: "キューには **十分なトラックがありません**",
	shuffle_command_work: "キューを**シャッフル**しました",

	// /music history
	history_no_entries: "このコンペティションにはエントリーがありません。",
	history_title: "${guild} で最近再生された曲",
	history_summary: "過去30日間で ${count} 曲、合計 ${duration}",
	history_top_artist:
		"よく再生されたアーティスト: **${artist}**（${count} 回）",
	history_top_listener: "リクエスト数トップ: ${user}（${count}）",
	history_legacy_note: "曲の詳細を保存する前に記録された履歴:",
	history_page: "${page} / ${pages} ページ",
	history_kept: "30日間保存されます",
	history_button_previous: "前へ",
	history_button_next: "次へ",
	history_button_export: "エクスポート",
	history_button_clear: "削除",
	history_clear_confirm:
		"${emoji} このサーバーの音楽履歴をすべて削除しますか？元に戻せません。",
	history_button_confirm_clear: "履歴を削除",
	history_button_cancel: "キャンセル",
	history_cleared: "${emoji} このサーバーの音楽履歴を削除しました。",
	history_clear_forbidden:
		"${emoji} 履歴を削除するには「サーバー管理」権限が必要です。",
	history_not_yours:
		"${emoji} このボタンは履歴を開いた人だけが使えます。自分用には /music history を使ってください。",
	history_export_ready: "${emoji} すべての履歴（新しい順）:",

	// /music lyrics
	lyrics_embed_title_unknown: "不明なタイトル",
	lyrics_embed_author_name_unknown: "不明な著者",
	lyrics_not_found: "歌詞が見つかりません",

	// /music clear-queue
	clear_queue_command_ok:
		"${emoji_Security} | このDiscordサーバーの音楽キューはクリアされました。",

	// /music trackinfo
	music_lyrics: "歌詞",

	music_volume_command_ok:
		"${emoji_Yes} **音量を** `${query}`% **に設定しました**",
	music_volume_default_saved:
		"${emoji_Yes} **デフォルト音量を** `${query}`% **に設定しました** — 次の曲から適用されます。",

	// /music dj
	music_dj_panel_title: "DJロール",
	music_dj_panel_desc:
		"DJロールを選び、そのメンバーが操作できる音楽アクションを選択してください — 自分でキューに追加していない曲でも操作できます。サーバー管理者は常にすべての操作権限を保持します。",
	music_dj_select_role: "DJロールを選ぶ",
	music_dj_field_role: "DJロール",
	music_dj_no_role: "なし — 下から選んでください",
	music_dj_field_allowed: "許可されたアクション",
	music_dj_none: "まだありません",
	music_dj_action_skip: "スキップ",
	music_dj_action_previous: "前の曲",
	music_dj_action_pause: "一時停止 / 再開",
	music_dj_action_stop: "停止",
	music_dj_action_shuffle: "シャッフル",
	music_dj_action_loop: "ループ",
	music_dj_action_volume: "音量",
	music_dj_action_skipTo: "曲へ移動",
	music_dj_action_clear: "キューを空にする",
	music_dj_action_removeOthers: "他の人の曲を削除",

	// /music apo
	music_apo_download_failed:
		"${emoji_No} | ファイルをダウンロードできませんでした。もう一度お試しください。",
	music_apo_no_node:
		"${emoji_No} | 現在接続されているオーディオノードがありません。",
	music_apo_unsupported:
		"${emoji_No} | このオーディオノードはAPOフィルターに対応していません（`apo`プラグイン付きのWavyzonが必要です）。",
	music_apo_invalid:
		"${emoji_No} | オーディオノードがこの設定を拒否しました: `${error}`",
	music_apo_warnings: "スキップされた行（${count}）:",

	// Giveaway commands
	// /end, /start, /reroll

	// /end
	end_not_admin: "このギブアウェイを終了するための権限が必要です。",
	end_not_find_giveaway: "`${gw}`のギブアウェイが見つかりませんでした。",
	end_confirmation_message:
		"ギブアウェイはあと${timeEstimate}秒で終了します...",
	end_logs_embed_title: "ギブアウェイのログ",
	end_logs_embed_description:
		"<@${authorId}>がこのIDでギブアウェイを終了しました: ${messageId}",
	end_command_error: "このギブアウェイはすでに終了しています！",

	// /start
	start_not_perm:
		"ギブアウェイを開始するには、メッセージを管理する権限が必要です。",
	start_is_not_valid: "有効な受賞者の数を指定する必要があります！",
	start_confirmation_command:
		"${giveawayChannel}でギブアウェイが開始されました！",
	start_logs_embed_title: "ギブアウェイのログ",
	start_logs_embed_description:
		"<@${authorId}>が${giveawayChannel}でギブアウェイを開始しました。",
	start_time_not_valid:
		"${author}、指定したギブアウェイの期間が無効です。もう一度試してみてください！",
	start_invalid_invites_req_value:
		"${emoji_No} | 「招待」の値が無効です！ギブアウェイに参加するために招待数を指定する必要があります！",
	start_invalid_messages_req_value:
		"${emoji_No} | 「メッセージ」の値が無効です！ギブアウェイに参加するためにメッセージ数を指定する必要があります！",
	start_invalid_roles_req_value:
		"${emoji_No} | 「役割」の値のロールが見つかりません！ギブアウェイに参加するためにロールIDを指定する必要があります！",

	// /reroll
	reroll_not_perm:
		"このギブアウェイを終了するためには、メッセージを管理する権限が必要です。",
	reroll_dont_find_giveaway:
		"`{args}` に対応するギブアウェイが見つかりませんでした。",
	reroll_command_work: "ギブアウェイが再開されました！",
	reroll_logs_embed_title: "ギブアウェイログ",
	reroll_logs_embed_description:
		"<@${authorId}> がこのIDのギブアウェイを再開しました：${messageId}",
	reroll_command_error: "エラー！",
	reroll_message_unreadable:
		"このギブアウェイのメッセージを読み取れません。そのチャンネルで私に${permission}権限を付与してから、もう一度お試しください。ギブアウェイは保持されています。",
	reroll_giveaway_not_over: "このプレゼントは終了していません！",

	// /get-all
	gw_getall_embed_title: "${guildName}のギブアウェイリスト",
	gw_getall_embed_fields:
		"${Channel} [こちらをご覧ください](${MessageURL}) \n**有効期限** ${ExpireIn}",

	// /get-data
	gw_getdata_embed_title: "ギブアウェイ情報！",
	gw_getdata_embed_fields_channel: "チャンネル",
	gw_getdata_embed_fields_amountWinner: "当選者数",
	gw_getdata_embed_fields_value_amountWinner: "`${winnerCount}`人の当選者",
	gw_getdata_embed_fields_prize: "賞品",
	gw_getdata_embed_fields_value_prize: "`${prize}`",
	gw_getdata_embed_fields_hostedBy: "主催者",
	gw_getdata_embed_fields_isEnded: "終了済み？",
	gw_getdata_embed_fields_isValid: "有効？",
	gw_getdata_embed_fields_time: "終了日時",
	gw_getdata_embed_fields_entriesAmount: "応募数",
	gw_getdata_embed_fields_winners: "優勝者",
	gw_getdata_embed_fields_value_entriesAmount:
		"**${entries}** (詳細は `/gw list-entries giveaway-id:${giveawayId}` をご利用ください)",
	gw_getdata_yes: "`はい`",
	gw_getdata_no: "`いいえ`",
	gw_doesnt_exit: "景品は到達できないか、存在しません。",

	// /go
	gw_go_panel_title: "ギブアウェイパネル",
	gw_go_panel_desc:
		"下のメニューで設定を編集して、ギブアウェイを開始してください。",
	gw_go_select_placeholder: "設定を編集する",
	gw_go_opt_prize: "賞品",
	gw_go_opt_duration: "期間",
	gw_go_opt_winners: "当選者数",
	gw_go_opt_requirement: "参加条件",
	gw_go_opt_image: "プレビュー画像",
	gw_go_channel_placeholder: "ギブアウェイのチャンネル",
	gw_go_launch_buttontitle: "開始",
	gw_go_cancel_buttontitle: "キャンセル",
	gw_go_req_none: "なし",
	gw_go_req_invites: "招待数",
	gw_go_req_messages: "メッセージ数",
	gw_go_req_roles: "ロール",
	gw_go_req_value_dsc: "必要な値：**${value}**",
	gw_go_started: "${channel} でギブアウェイが開始されました！",
	gw_go_cancelled: "パネルを閉じました。ギブアウェイは開始されていません。",
	gw_go_expired: "ギブアウェイが開始される前に、パネルが失効しました。",
	gw_go_need_prize:
		"${emoji_No} | ギブアウェイを開始する前に賞品を設定してください！",
	gw_go_need_duration:
		"${emoji_No} | ギブアウェイを開始する前に有効な期間を設定してください！",
	gw_go_need_winners:
		"${emoji_No} | ギブアウェイを開始する前に有効な当選者数を設定してください！",
	gw_go_channel_error:
		"${emoji_No} | 選択されたチャンネルはメッセージを送信できません！",
	gw_go_invalid_image: "${emoji_No} | この画像のURLは無効です！",
	gw_go_modal_prize: "賞品を設定",
	gw_go_modal_prize_label: "賞品",
	gw_go_modal_duration: "期間を設定",
	gw_go_modal_duration_label: "期間（例：2d または 12h30）",
	gw_go_modal_winners: "当選者数を設定",
	gw_go_modal_winners_label: "当選者数",
	gw_go_modal_req_title: "参加条件",
	gw_go_modal_req_type_label: "条件の種類",
	gw_go_modal_req_value_label: "条件の値（ロールIDまたは数値）",
	gw_go_modal_image: "プレビュー画像を設定",
	gw_go_modal_image_label: "画像のURL",
	gw_go_modal_image_help:
		"画像のリンクを入力するか、ファイルを送信してください。両方ある場合はリンクが使われます。",
	gw_go_modal_image_file_label: "または画像を送信",
	gw_go_modal_image_file_desc: "PNG、JPEG、GIF、WebP（最大8 MB）",
	gw_go_image_needed:
		"${emoji_No} | 画像のリンクを入力するか、ファイルを送信してください！",
	gw_go_invalid_file:
		"${emoji_No} | このファイルは使えません。8 MB以下のPNG、JPEG、GIF、WebP画像を送信してください！",
	gw_go_image_file: "画像を送信済み",
	gw_go_opt_remove_image: "画像を削除",
	gw_go_back_button: "編集に戻る",
	gw_go_back_expires: "このボタンの有効期限：${time}",

	gw_card_running: "${host} さんのギブアウェイ",
	gw_card_over: "ギブアウェイ終了（主催：${host}）",
	gw_card_ends: "終了予定",
	gw_card_ended: "終了",
	gw_card_hint: "ボタンを押すと参加、もう一度押すと退出します",

	// /gw config
	gw_config_title: "ギブアウェイの見た目",
	gw_config_desc:
		"このサーバーのギブアウェイの見た目を選びます。変更は、その後に開始したギブアウェイに適用されます。",
	gw_config_style: "見た目",
	gw_config_style_embed: "iHorizonの埋め込み",
	gw_config_style_embed_dsc: "従来の見た目",
	gw_config_style_custom: "あなたの埋め込み",
	gw_config_style_custom_dsc:
		"/utils embed またはダッシュボードで作成した埋め込み",
	gw_config_style_card: "iHorizonのカード",
	gw_config_style_card_dsc:
		"大きな画像、見やすい情報、ボタン入りのモダンなカード",
	gw_config_running: "開催中",
	gw_config_ended: "終了後",
	gw_config_no_embed_hint:
		"埋め込みがまだ選ばれていないため、iHorizonの埋め込みが使われます。",
	gw_config_variables: "変数",
	gw_config_variables_help:
		"メンションと日付は、埋め込みの説明とフィールドでのみ表示されます。",
	gw_config_button_embeds: "埋め込みを選ぶ",
	gw_config_button_preview_running: "プレビュー：開催中",
	gw_config_button_preview_ended: "プレビュー：終了",
	gw_config_modal_title: "ギブアウェイの埋め込み",
	gw_config_modal_running_label: "開催中の埋め込みコード",
	gw_config_modal_ended_label: "終了後の埋め込みコード",
	gw_config_modal_desc: "空欄：iHorizonの埋め込みを使用",
	gw_config_embed_not_found:
		"${emoji_No} | コード `${embed_id}` で保存された埋め込みはありません！",
	gw_config_sample_prize: "Discord Nitro（1か月）",

	// Moderation commands
	// /ban, /kick, /clear, /lock, /unlock, /avatar, /lockall,
	// /unban, /tempmute, /unmute

	// /avatar

	// /ban
	ban_not_permission: "${emoji_No} | メンバーをBANする権限がありません。",
	ban_dont_found_member: "🔍 | そのメンバーが見つかりません",
	ban_dont_have_perm_myself:
		"${emoji_No} | 私にはメンバーをBANする権限がありません！",
	ban_try_to_ban_yourself:
		"${emoji_No} | 自分自身をBANすることはできません！",
	ban_attempt_ban_higter_member:
		"${emoji_Stop} あなたよりも高い役職のユーザーをBANすることはできません...",
	ban_cant_ban_member: "${emoji_No} | そのメンバーをBANすることができません",
	ban_message_to_the_banned_member:
		"あなたはこのサーバー `${guildName}` からBANされました。理由: **`${reason}`**",
	ban_command_work:
		"<@${memberId}> が <@${authorId}> によってBANされました。",
	ban_logs_embed_title: "BANログ",
	ban_logs_embed_description:
		"<@${authorId}> によって <@${memberId}> がBANされました。",

	// 異議申し立てサーバー (GUILD.APPEAL)：BANのDMに追加、またはサイレントBAN時に送信
	appeal_server_ban_dm:
		"このBANは、このサーバーの異議申し立てサーバーで申し立てできます：${invite}",
	appeal_server_ban_dm_standalone:
		"**${guildName}** からBANされました。こちらでこのBANに異議を申し立てできます：${invite}",
	appeal_server_set:
		"${emoji_Yes} | 異議申し立てサーバーを **${guildName}** に設定しました。BANされたメンバーは、BANの前にその招待を受け取ります。",
	appeal_server_disabled:
		"${emoji_Yes} | 異議申し立てサーバーを無効にしました。BANされたメンバーに異議申し立ての招待は送られなくなります。",
	appeal_server_invalid:
		"${emoji_No} | iHorizonはそのサーバーにいないか、そこで招待を作成できません。iHorizonがいるサーバーを選んでください。",
	appeal_server_missing_arg:
		"${emoji_No} | 異議申し立てサーバーのIDを指定するか、無効にするには `off` を指定してください。",

	// /kick
	kick_not_permission: "${emoji_No} | メンバーをキックする権限がありません。",
	kick_dont_have_permission:
		"${emoji_No} | メンバーをキックする権限がありません！",
	kick_attempt_kick_your_self:
		"${emoji_No} | 自分自身をキックすることはできません！",
	kick_attempt_kick_higter_member:
		"${emoji_Stop} 自分よりも権限が高いユーザーをキックすることはできません...",
	kick_message_to_the_banned_member:
		"あなたは `${authorUsername}` によって、このサーバー：**${guildName}** からキックされました。",
	kick_command_work: "${author} によって ${member} がキックされました。",
	kick_logs_embed_title: "キックログ",
	kick_logs_embed_description:
		"<@${authorId}> によって ${member} がキックされました。",

	// /clear
	clear_dont_have_permission:
		"${emoji_No} | `MANAGE_MESSAGES` の権限がありません。",
	clear_max_message_limit:
		"${emoji_No} | 一度に99以上のメッセージを削除することはできません！",
	clear_channel_message_deleted:
		"${messageCount} 個のメッセージが削除されました！",
	clear_logs_embed_title: "メッセージクリアログ",
	clear_logs_button_transcript: "トランスクリプト",
	clear_logs_embed_description:
		"<@${authorId}> が <#${channelId}> で ${messageCount} 個のメッセージをクリアしました。",
	clear_command_no_message:
		"このチャンネルには削除できるメッセージがありません",

	// /lock
	lock_dont_have_permission:
		"${emoji_No} | チャンネルをロックする権限がありません。",
	lock_logs_embed_title: "ロックログ",
	lock_logs_embed_description:
		"<@${authorId}> によって <#${channelId}> がロックされました。",

	// /unlock
	unlock_dont_have_permission:
		"${emoji_No} | チャンネルをアンロックする権限がありません。",
	unlock_logs_embed_title: "アンロックログ",
	unlock_logs_embed_description:
		"<@${authorId}> が <#${channelId}> をアンロックしました。",

	// /lockall
	lockall_dont_have_permission:
		"${emoji_No} | 全てのチャンネルをロックする権限がありません。",
	lockall_logs_embed_title: "ロックオールログ",
	lockall_logs_embed_description:
		"<@${authorId}> が全てのチャンネルをロックしました！",

	// /unlockall
	unlockall_logs_embed_title: "アンロックオールログ",
	unlockall_logs_embed_description:
		"<@${authorId}> が全てのチャンネルをアンロックしました！",

	// /unban
	unban_dont_have_permission:
		"${emoji_No} | メンバーをアンバンする権限がありません。",
	unban_bot_dont_have_permission: "${emoji_No} | 私には権限がありません。",
	unban_there_is_nobody_banned:
		"${emoji_No} | **このサーバーから誰もBANされていません！**",
	unban_the_member_is_not_banned:
		"${emoji_No} | **指定されたIDは、このサーバーからBANされていません！**",
	unban_logs_embed_title: "アンバンログ",
	unban_logs_embed_description:
		"<@${authorId}>によって<@${userID}>がサーバーからアンバンされました！",
	unban_reason: "理由が提供されませんでした。",

	// /tempmute
	tempmute_dont_have_permission:
		"${emoji_No} | メンバーを一時的にミュートする権限がありません。",
	tempmute_i_dont_have_permission: "${emoji_No} | 私には権限がありません。",
	tempmute_cannot_mute_yourself:
		"${emoji_No} | 自分自身をミュートすることはできません！",
	tempmute_already_muted: "このユーザーはすでにミュートされています！",
	tempmute_unmuted_by_time: "<@${tomuteId}>さんがミュート解除されました！",
	tempmute_logs_embed_title: "Tempmute Logs",
	tempmute_logs_embed_description:
		"<@${authorId}> が <@${tomuteId}> を ${duration} の間ミュートしました\n**理由**: `${reason}`",
	tempmute_reason_create_roles:
		"一時ミュートのミュート役職を作成してください！",
	tempmute_tomute_is_admin:
		"${emoji_No} | ユーザーは管理者権限を持っているため、ミュートできません。",
	tempmute_tomute_highest_role_or_same:
		"${emoji_No} | **このサーバーでの私の役職は ${tomute} と同じかそれ以下です。このメンバーをモデレートできません。**",
	tempmute_cannot_mute_higher_role:
		"${emoji_No} | **${tomute}'s role is higher than or equal to yours. You cannot timeout this member.**",
	moderation_target_higher_role:
		"${emoji_No} | **${member} のロールはあなたと同じかそれ以上です。このメンバーにはこの操作を行えません。**",
	tempmute_tomute_max_time_passed:
		"\n-# ${emoji_VC_OpenChat} Discordではミュートの制限は28日です。28日を適用しました。",

	// /temprole
	temprole_dont_have_permission:
		"${emoji_No} | メンバーに一時ロールを追加する権限がありません。",
	temprole_i_dont_have_permission: "${emoji_No} | 私には権限がありません。",
	temprole_cannot_add_yourself:
		"${emoji_No} | 自分に一時ロールを追加することはできません！",
	temprole_already_has_role:
		"このユーザーはすでにこの一時ロールを持っています！",
	temprole_removed_by_time: "<@${tomuteId}> の一時ロールが削除されました！",
	temprole_logs_embed_title: "一時ロールログ",
	temprole_logs_embed_description:
		"<@${authorId}> が <@${tomuteId}> に ${duration} の一時ロールを追加しました\n**理由**: `${reason}`",
	temprole_tomute_is_admin:
		"${emoji_No} | このユーザーは管理者権限を持っているため、一時ロールを付与できません。",
	temprole_tomute_highest_role_or_same:
		"${emoji_No} | **私の役職はこのサーバーで ${tomute} と同じか下のため、このメンバーを管理できません。**",
	temprole_tomute_max_time_passed:
		"\n-# ${emoji_VC_OpenChat} 一時ロールの最大期間は1年です。1年を適用しました。",

	// /unmute
	unmute_dont_have_permission:
		"${emoji_No} | メンバーをミュート解除する権限がありません。",
	unmute_attempt_mute_your_self:
		"${emoji_No} | 自分自身をミュートすることはできません！",
	unmute_i_dont_have_permission: "${emoji_No} | 私には権限がありません。",
	unmute_not_muted: "このユーザーはミュートされていません！",
	unmute_muted_role_doesnt_exist:
		"`muted` 役職が存在しません。ミュート役職を作成してから、ユーザーをミュートしてください...",
	unmute_logs_embed_title: "Unmute Logs",
	unmute_logs_embed_description:
		"<@${authorId}>さんが<@${tomuteId}>さんのミュートを解除しました。",
	unmuteall_no_muted_members:
		"ミュートされているメンバーは見つかりませんでした。",
	unmuteall_audit_reason: "全員のミュート解除",
	unmuteall_logs_embed_title: "全員ミュート解除ログ",
	unmuteall_logs_embed_description:
		"<@${authorId}>さんが ${unmuted}/${total} 人のメンバーのミュートを解除しました。",

	// /warn
	warn_dont_have_permission:
		"${emoji_No} | このDiscordサーバーでメンバーに警告を与える権限がありません。",

	// /unwarn
	unwarn_cannot_found:
		"${emoji_No} ${member} はデータベースに警告が見つかりません！",
	unwarn_cannot_found_id:
		"${emoji_No} ${member} 提供された警告IDはデータベースにありません",
	unwarn_logEmbed_title: "警告解除ログ",
	unwarn_logEmbed_desc: "${author} が ${member} の警告を解除しました",
	unwarn_dont_have_permission:
		"${emoji_No} | このDiscordサーバーでメンバーの警告を削除する権限がありません。",

	// /clear-allwarns
	clear_allwarns_confirmation_message:
		"**本当にすべての警告データを削除してもよろしいですか？ このアクションは永続的であり、元に戻すことはできません。** **このアクションは破壊的です!!**",
	clear_allwarns_command_ok:
		"このDiscordサーバーのすべての警告が削除されました。",

	// /warnlist
	warnlist_no_data:
		"${emoji_No} ${member} はデータベースに警告が見つかりません！",
	warnlist_dont_have_permission:
		"${emoji_No} | このDiscordサーバーでメンバーの警告を管理する権限がありません。",

	// /baninfo
	baninfo_not_banned: "ユーザーはBANされていません",
	baninfo_user_not_found: "ユーザーが見つかりません",
	var_banned_by: "BAN実行者",
	var_ban_date: "BAN日時",

	// /警告クリア

	// /tempban
	tempban_dont_have_permission: "メンバーを一時的にBANする権限がありません。",
	tempban_i_dont_have_permission: "メンバーをBANする権限がありません。",
	tempban_cannot_ban_yourself: "自分自身をBANすることはできません！",
	tempban_already_banned: "このユーザーはすでに一時的にBANされています！",
	tempban_unbanned_by_time: "**<@${userId}>** のBANが解除されました！",
	tempban_logs_embed_title: "一時BANログ",
	tempban_logs_embed_description:
		"**<@${executorId}>** が **<@${userId}>** を **${duration}** 一時的にBANしました\n**理由**: `${reason}`",
	tempban_user_is_admin:
		"ユーザーは管理者権限を持っているため、BANできません。",
	tempban_user_highest_role_or_same:
		"私のサーバーでのロールが **${user}** と同じか低いため、このメンバーをモデレートできません。",
	tempban_max_time_passed:
		"\n*一時BANの最長期間は1年です。1年を適用しました。*",
	tempban_user_not_in_guild:
		"このユーザーはサーバーにいませんが、BANは可能です。",

	// Backup commands
	// /backup

	// /backup
	backup_wait_please: "⏲ お待ちください...",
	backup_not_admin:
		":x: | サーバーの管理者でなければ、バックアップの作成を要求できません！",
	backup_i_dont_have_permission: "私には `ADMINISTRATOR` 権限がありません。",
	backup_command_work_on_creation:
		":white_check_mark: バックアップが正常に作成されました。",
	backup_command_work_info_on_creation:
		"バックアップが作成されました！ID: `${id}`!",
	backup_logs_embed_title_on_creation: "Backup Logs",
	backup_logs_embed_description_on_creation:
		"<@${authorId}>さんがバックアップを作成しました！",
	backup_dont_have_perm_on_load:
		":x: | バックアップを読み込むためには、サーバーの管理者である必要があります！",
	backup_i_dont_have_perm_on_load: "管理者権限が必要です。",
	backup_unvalid_id_on_load:
		":x: | 有効なバックアップIDを指定する必要があります！",
	backup_waiting_on_load: "${emoji_Yes} - 読み込み中...",
	backup_error_on_load:
		":x: | 申し訳ありませんが、エラーが発生しました... 管理者権限を持っているか確認してください！",
	backup_error_when_fetch_backup_on_load:
		":x: | ${backupID} のバックアップは見つかりませんでした！",
	backup_this_is_not_your_backup:
		"${emoji_No} | これはあなたのバックアップではありません！",
	backup_backup_doesnt_exist: "ERROR? バックアップが存在しません。",
	backup_string_see_v:
		":placard:・カテゴリ数: `${categoryCount}`\n:hash:・チャンネル数: `${channelCount}`",
	backup_all_of_your_backup: "**すべてのバックアップ:**",
	backup_string_see_another_v:
		":placard:・カテゴリ数: `${categoryCount}`\n:hash:・チャンネル数: `${channelCount}`",
	backup_load_confirm:
		"${author},\n# 非常に危険な操作\n# このバックアップをロードしてもよろしいですか？\n現在のサーバーのすべてのチャンネル、役職、絵文字、禁止、設定...が置き換えられます。\nこの操作は元に戻せません！",
	backup_not_load:
		"バックアップはロードされませんでした。リクエストにより操作がキャンセルされました。",

	// /backup delete
	backup_really_want:
		"${emoji_Warning_Icon} 本当にこのバックアップを削除しますか？",
	backup_confirm_button: "はい、このバックアップを削除します",
	backup_cancel_button: "アクションをキャンセル",
	backup_embed_title_succefully_deleted:
		"${emoji_Yes} バックアップは正常に削除されました！",
	backup_embed_title_cancel_deletion:
		"${emoji_Yes} バックアップは保持されました！",
	backup_embed_title_timesup_deletion:
		"${emoji_No} 時間切れです。バックアップは保持されました！",

	// /backup manage
	backup_manage_nique_tes_mort:
		"アクセスが拒否されました。このコマンドはサーバー所有者専用です。\n# サーバーのセキュリティを損なうためにバックアップ保護を無効にすることはできません。\n# すべての悪用試行は報告され、ブロックされます。",
	backup_manage_admin: "すべての管理者",
	backup_manage_owner: "サーバー所有者",
	backup_manage_command_ok:
		"バックアップモジュールが更新されました。これからは、${allowed_user_string} がこのサーバーでバックアップの作成・読み込みを実行できます。",
	// /backup panels
	backup_component_settings: "サーバー設定",
	backup_component_settings_desc:
		"名前、画像、レベル、システムチャンネル、ウェルカム画面",
	backup_component_roles: "ロール",
	backup_component_roles_desc: "順序、色、アイコン、権限",
	backup_component_channels: "チャンネル",
	backup_component_channels_desc:
		"カテゴリー、テキスト、ボイス、フォーラム、スレッド",
	backup_component_permissions: "チャンネル権限",
	backup_component_permissions_desc:
		"各チャンネルのロールとメンバーの権限設定",
	backup_component_emojis: "絵文字",
	backup_component_emojis_desc: "サーバーのすべてのカスタム絵文字",
	backup_component_stickers: "スタンプ",
	backup_component_stickers_desc:
		"サーバーの静止スタンプとアニメーションスタンプ",
	backup_component_bans: "BAN",
	backup_component_bans_desc: "BANされたユーザーとその理由",
	backup_component_automod: "AutoMod ルール",
	backup_component_automod_desc: "Discord 標準のモデレーションルール",
	backup_component_events: "イベント",
	backup_component_events_desc: "サーバーの予定されたイベント",
	backup_component_messages: "メッセージ",
	backup_component_messages_desc: "各チャンネルの直近20件のメッセージ",
	backup_component_members: "メンバー",
	backup_component_members_desc: "現在のメンバーのニックネームとロール",
	backup_select_placeholder: "含める項目を選択してください",
	backup_usage: "バックアップ使用数: ${count}/${max}",
	backup_limit_reached:
		"**${max} 件のバックアップ**の上限に達しました。先に `/backup delete` で1件削除してください。",
	backup_busy:
		"すでにバックアップ処理が実行中です。少し待ってからもう一度お試しください。",
	backup_panel_expired:
		"このパネルは期限切れです。コマンドをもう一度実行してください。",
	backup_btn_create: "バックアップを作成",
	backup_btn_all: "すべて選択",
	backup_btn_load: "消去して復元",
	backup_btn_schedule_save: "スケジュールを保存",
	backup_btn_schedule_disable: "オフにする",
	backup_create_title: "新しいバックアップ",
	backup_create_desc: "**${guildName}** から保存する項目を選択してください。",
	backup_create_progress:
		"${emoji} バックアップを作成しています。しばらく時間がかかる場合があります...",
	backup_create_cancelled: "バックアップをキャンセルしました。",
	backup_create_failed:
		"バックアップを保存できませんでした。リストには何も追加されていません。",
	backup_created_title: "バックアップを作成しました",
	backup_created_desc:
		"バックアップIDは `${id}` です。`/backup load` で使用してください。",
	backup_created_partial:
		"**保存できなかったため、復元されません:** ${parts}",
	backup_load_title: "バックアップを復元",
	backup_load_desc: "**${guildName}** のバックアップ(作成日: ${date})。",
	backup_load_warning:
		"**この操作は元に戻せません。** 選択した項目はこのサーバーから削除され、その後復元されます。ロールは名前で照合して更新されるため、メンバーのロールは保持されます。バックアップにないロールは、チャンネルも復元する場合にのみ削除されます。",
	backup_load_progress:
		"${emoji} 復元しています。数分かかる場合があります...",
	backup_load_done_title: "バックアップを復元しました",
	backup_load_done_desc: "**${guildName}** を復元しました。",
	backup_load_report_line: "${emoji} **${label}**: ${okCount} 件復元",
	backup_load_report_failed: "(${failedCount} 件失敗)",
	backup_list_title: "あなたのバックアップ",
	backup_list_empty:
		"バックアップはまだありません。`/backup create` で作成してください。",
	backup_list_entry:
		"**${guildName}** · ${mode} · ${date}\n`${id}`\nカテゴリー ${categoryCount} 件、チャンネル ${channelCount} 件",
	backup_list_manual: "手動",
	backup_list_auto: "自動",
	backup_delete_title: "このバックアップを削除しますか?",
	backup_delete_desc:
		"**${guildName}** `${id}`\nカテゴリー ${categoryCount} 件、チャンネル ${channelCount} 件",
	backup_delete_done: "バックアップを削除しました。",
	backup_delete_cancelled: "バックアップは保持されました。",
	backup_schedule_title: "自動バックアップ",
	backup_schedule_desc:
		"自動バックアップはあなたのアカウントに保存され、上限にカウントされます。このサーバーの自動バックアップは最新の ${maxAuto} 件のみ保持されます。",
	backup_schedule_owner_only:
		"自動バックアップをスケジュールできるのはサーバーオーナーのみです。",
	backup_schedule_status_on:
		"有効: **${frequency}**、次回のバックアップ ${next}",
	backup_schedule_status_off:
		"自動バックアップはスケジュールされていません。",
	backup_schedule_frequency_placeholder: "頻度を選択してください",
	backup_frequency_1d: "毎日",
	backup_frequency_3d: "3日ごと",
	backup_frequency_1w: "毎週",
	backup_frequency_2w: "2週間ごと",
	backup_frequency_1m: "毎月",
	backup_frequency_3m: "3か月ごと",
	backup_frequency_6m: "6か月ごと",
	backup_frequency_12m: "毎年",
	backup_schedule_dm_limit:
		"**${guildName}** の自動バックアップをスキップしました: ${max} 件のバックアップの上限に達しています。`/backup delete` で1件削除してください。",
	backup_schedule_dm_failed:
		"**${guildName}** の自動バックアップに失敗しました。次回のスケジュール時刻に再試行されます。",

	// Role Reactions
	// /reactionroles

	// /reactionroles
	reactionroles_dont_admin_added:
		":x: | このコマンドを使用するには、サーバーの管理者である必要があります！",
	reactionroles_embed_message_description_added:
		"__使い方__\n/rolesreaction add `<message id>` `<reaction>` `<rolesid>`\n/rolesreaction remove `<message id>` `<reaction>`\n/rolesreaction list `<message id>`",
	reactionroles_missing_reaction_added:
		"引数が足りません：リアクションの絵文字",
	reactionroles_invalid_emote_format_added:
		"${emoji_No} | `<::xxx>` 形式の `CUSTOM_EMOJI` を送信することはできません！ID のみ必要です！",
	reactionroles_logs_embed_title_added: "ReactionRoles ログ",
	reactionroles_logs_embed_description_added:
		"<@${authorId}> がリアクションロールを設定しました：メッセージ： `${messagei}` | リアクション： `${reaction}` | 役割： ${role}",
	reactionroles_command_work_added:
		"${reaction} が ${role} を与えるために ${messagei} のメッセージに追加されました",
	reactionroles_missing_remove: "引数が足りません：リアクションの絵文字",
	reactionroles_missing_reaction_remove:
		"データベース上でリアクションロールが見つかりません...",
	reactionroles_cant_fetched_reaction_remove:
		"このメッセージから対象のリアクションを取得できません！",
	reactionroles_logs_embed_title_remove: "ReactionRoles ログ",
	reactionroles_logs_embed_description_remove:
		"<@${authorId}> がリアクションロールを削除しました：メッセージ： `${messagei}` | リアクション： `${reaction}`",
	reactionroles_command_work_remove:
		"${reaction} が ${messagei} のメッセージから削除されました",
	reactionroles_dont_message_found:
		"現在のメッセージIDでメッセージを取得できません。または、選択した絵文字が私がいるサーバーにありません!",

	// /buttonreaction
	buttonreaction_logs_embed_title_added: "ButtonReactionログ",
	buttonreaction_logs_embed_description_added:
		"<@${authorId}> がボタンでリアクションを設定しました: メッセージ: `${messagei}` | リアクション: `${reaction}` | ロール: ${role}",
	buttonreaction_dont_message_found:
		"このボタンを追加できません。役割は既存のボタンに設定されているようです！",
	buttonreaction_roles_not_found:
		"引数が不足しています: 設定する役割を指定していません！",
	buttonreaction_message_other_user_error:
		"Discordでは、ボットが他のユーザーのメッセージのコンポーネントを変更することはできません。私が送信したメッセージを選択する必要があります。ヒント: `/utils embed` を使って、自分の美しい埋め込みを作成してください！",

	// /roleselect
	roleselect_invalid_message_id:
		"無効なメッセージIDが提供されました。有効なメッセージIDを入力してください。",
	roleselect_message_not_found:
		"指定されたチャンネルにメッセージが見つかりませんでした。",
	roleselect_default_placeholder: "設定されたロールを選択",
	roleselect_menu1_placeholder: "アクションを選択",
	roleselect_menu1_add: "ロールオプションを追加",
	roleselect_menu1_remove: "ロールオプションを削除",
	roleselect_menu1_change_placeholder: "メニューのプレースホルダーを変更",
	roleselect_menu1_save: "設定を保存して適用",
	roleselect_menu1_cancel: "キャンセル",
	roleselect_menu1_embed_title: "ロール選択の設定",
	roleselect_menu1_embed_description:
		"ユーザーがメニューからオプションを選択すると、指定されたロールが付与されます。",
	roleselect_modal1_title: "ロールオプションを追加",
	roleselect_modal1_fields1_label: "絵文字",
	roleselect_modal1_fields1_placeholder:
		"このロールオプションの絵文字を選択（任意）",
	roleselect_modal1_fields2_label: "オプションタイトル",
	roleselect_modal1_fields2_placeholder: "ロールオプションの短いタイトル",
	roleselect_modal1_fields3_label: "説明",
	roleselect_modal1_fields3_placeholder: "ロールオプションを説明する（任意）",
	roleselect_awaiting1_msg:
		"このオプションに対するロールを選択してください。",
	roleselect_awaiting1_menu_placeholder: "ロールを選択",
	roleselect_role_already_exist: "そのロールは既に設定されています。",
	roleselect_no_role_found: "削除するロールオプションが見つかりません。",
	roleselect_all_role_removed: "すべてのロールオプションが削除されました。",
	roleselect_last_role_removed:
		"最後のロールオプションが正常に削除されました。",
	roleselect_save_command_ok: "ロール選択の設定が正常に保存されました！",
	roleselect_failed_to_save_config:
		"設定の保存に失敗しました。もう一度お試しください。",
	roleselect_canceled_command_ok: "ロール選択の設定がキャンセルされました。",
	roleselect_modal2_title: "メニュープレースホルダー",
	roleselect_modal2_label: "プレースホルダー",
	roleselect_modal2_placeholder: "選択メニューのプレースホルダー",

	// New feature commands
	// /punishpub, /report, /support

	// /punishpub
	punishpub_not_admin:
		":x: | このコマンドを使用するには、サーバーの管理者である必要があります！",
	punishpub_too_hight_enable: "許容範囲を超えています！お勧めできません！",
	punishpub_negative_number_enable: "負の数を入力することはできません！",
	punishpub_zero_number_enable: "0は不可能です！",
	punishpub_confirmation_message_enable:
		"PunishPubを最大フラグ数**${amount}**と罰則**${punishement}**で**有効化**しました！",
	punishpub_logs_embed_title: "PunishPubログ",
	punishpub_logs_embed_description:
		"<@${authorId}> は最大フラグ数${amount}で${punishement}罰則のPunishPUBをオンに設定しました！",
	punishpub_confirmation_disable: "PunishPubをオフに設定しました",
	punishpub_logs_embed_title_disable: "PunishPubログ",
	punishpub_logs_embed_description_disable:
		"<@${authorId}> はPunishPUBをオフに設定しました！",

	// /report
	report_cooldown_command:
		"**${time}**待ってからこのコマンドを実行してください！",
	report_owner_need:
		":x: | **このコマンドを実行するには、サーバーのオーナーである必要があります！**",
	report_specify: "バグを指定してください。良い文章を作成してください！",
	report_command_work: "**バグを報告してくれてありがとう！**",

	// /support
	support_not_admin:
		":x: | このコマンドを使用するには、サーバーの管理者である必要があります！",
	support_card_on_title: "サポーターロールを有効化しました",
	support_card_on_desc:
		"条件を満たすメンバーに ${role} を付与し、満たさなくなると外します。",
	support_card_condition: "条件",
	support_card_keyword: "ステータスで探す語",
	support_card_role: "ロール",
	support_card_cond_bio: "カスタムステータスにキーワードが含まれる",
	support_card_cond_tag: "サーバータグを付けている",
	support_card_cond_both: "ステータスのキーワード **かつ** サーバータグ",
	support_card_cond_either: "ステータスのキーワード **または** サーバータグ",
	support_card_no_keyword:
		"キーワードもカスタム招待もありません：ステータスの条件を満たせる人はいません。キーワード付きでコマンドを実行し直してください。",
	support_card_footer:
		"すでに条件を満たすオンラインのメンバーには今付与され、その後はステータスが変わるたびに反映されます。",
	support_card_footer_tag:
		"すでにタグを付けているメンバーには、オンラインかどうかに関係なく今付与され、その後は誰かがタグを付けたり、外したり、非表示にしたりするたびに反映されます。",
	support_card_footer_mixed:
		"すでに条件を満たすメンバーには今付与され、その後はステータスやタグが変わるたびに反映されます。ステータスはメンバーがオンラインのときしか読み取れません。",
	support_card_off_title: "サポーターロールを無効化しました",
	support_card_off_desc:
		"今後ロールは付与されません。持っている人はそのままです。",
	support_command_not_role: ":x: | 役割を指定していません！",
	support_command_not_type:
		":x: | ユーザープロフィールで希望するサポートタイプが指定されていません（bio = 自己紹介。例: サーバーリンク、tag = サーバーのDiscordタグ）!",
	support_command_guild_not_have_tag:
		":x: | このサーバーには現在タグがありません。",

	// /setserverlang

	newsletter_dm_title: "iHorizon {version} - Release Notes",
	newsletter_dm_body:
		"{owner}さん、こんにちは。\n\niHorizonの新しいメジャーバージョンがデプロイされました。\n\n**バージョン**: {version}\n**リリース**: {releaseUrl}\n\n完全なチェンジログはPDFで添付されています。\n\nヘルプが必要ですか？サポートサーバーに参加してください: https://discord.gg/ihorizon\n-# +updates を使用するか、下のボタンで購読を管理してください。",
	newsletter_btn_unsubscribe: "Unsubscribe from newsletter",
	newsletter_btn_subscribe: "Subscribe to newsletter",
	newsletter_not_owner:
		"あはは、私のコードの変更をリアルタイムで見たいと思ってくれるなんて嬉しいよ :3\n\n**でもね、まずは私をDiscordサーバーに追加してね：**\n\n<https://discord.com/oauth2/authorize?client_id=${clientId}>\n**そうすれば最新情報をお届けするよ。**\n\n> 別の方法：discord.gg/ihorizon に参加することもできるよ。創設者たちがアップデートのたびにチェンジログをピンしてくれるんだ。お好きな方を選んでね :3",
	newsletter_toggle_enabled: "Newsletter notifications enabled.",
	newsletter_toggle_disabled: "Newsletter notifications disabled.",
	setserverlang_not_admin:
		":x: | このコマンドを使用するには、サーバーの管理者である必要があります！",
	setserverlang_logs_embed_title_on_enable: "SetServerLangログ",
	setserverlang_logs_embed_description_on_enable:
		"<@${authorId}>はiHorizonの言語を**${type}**に設定しました！",
	setserverlang_already: "既にこの言語で動作しています！",
	setserverlang_command_work_enable: "私の言語は今**${type}**になりました",
	setserverlang_panel_title: "言語選択",
	setserverlang_panel_description:
		"このサーバーでiHorizonが使用する言語を選択してください。",
	setserverlang_panel_current: "現在の言語",
	setserverlang_panel_select: "言語を選択...",
	setserverlang_panel_saved: "言語が正常に変更されました！",
	setserverlang_command_error_enable: "エラー！",

	// /embed
	embed_placeholder_string_select_menu_builder: "何をしたいですか？",
	embed_placeholder_option_copy_embed: "埋め込みをコピー",
	embed_placeholder_option_edit_title: "タイトルを編集",
	embed_placeholder_option_delete_title: "タイトルを削除",
	embed_placeholder_option_edit_description: "説明を編集",
	embed_placeholder_option_delete_description: "説明を削除",
	embed_placeholder_option_edit_author: "著者を編集",
	embed_placeholder_option_delete_author: "著者を削除",
	embed_placeholde_option_change_footer_image: "フッターアイコンを変更",
	embed_placeholder_option_edit_footer: "フッターを編集",
	embed_placeholder_option_delete_footer: "フッターを削除",
	embed_placeholder_option_edit_thumbnail: "サムネイルを編集",
	embed_placeholder_option_edit_image: "画像を編集",
	embed_placeholder_option_edit_titleurl: "タイトルのURLを編集",
	embed_placeholder_option_edit_color: "色を編集",
	embed_placeholder_option_delete_color: "色を削除",
	embed_btn_save: "埋め込みを保存",
	embed_btn_send: "埋め込みを送信",
	embed_btn_cancel: "キャンセル",
	embed_interaction_not_for_you:
		"このインタラクションはあなた向けではありません",
	embed_first_message: "何を行いたいですか？",
	embed_save_message:
		"<@${authorId}>さん、**埋め込みの設定を保存しました！**```埋め込みのID：${embedId}```",
	embed_cancel_message:
		"<@${authorId}>さん、**埋め込みの設定を中止しました！**",
	embed_send_message:
		"<@${authorId}>さん、**この埋め込みをどのチャンネルに送信しますか？**",
	embed_timeout_getbtn:
		"<@${authorId}>さん、**回答に時間がかかりすぎました。操作を中止します！**",
	embed_choose_0:
		"埋め込みをコピーしたいメッセージのリンクを送信してください（メッセージを右クリック →「メッセージリンクをコピー」）。",
	embed_choose_1: "埋め込みに含めるタイトルは何ですか？",
	embed_choose_2: "埋め込みのタイトルが正常に削除されました！",
	embed_choose_3: "埋め込みに含める説明は何ですか？",
	embed_choose_4: "埋め込みの説明が正常に削除されました！",
	embed_choose_5: "埋め込みに含める著者は誰ですか？",
	embed_choose_6: "埋め込みの著者が正常に削除されました！",
	embed_choose_7: "埋め込みに含めるフッターは何ですか？",
	embed_choose_7bis: "埋め込みメッセージのフッターアイコンを何にしますか？",
	embed_choose_8: "埋め込みのフッターが正常に削除されました！",
	embed_choose_9: "埋め込みに含めるサムネイルの画像は何ですか？",
	embed_choose_10: "埋め込みに含める画像は何ですか？",
	embed_choose_11: "埋め込みに含めるタイトルのURLは何ですか？",
	embed_choose_12: "埋め込みに含める色は何ですか？ **www.color-hex.com**",
	embed_choose_12_error:
		"${emoji_No} | 無効な色です！ www.color-hex.comで調べてください。",
	embed_choose_13: "埋め込みの色が正常に削除されました！",
	embed_send_embed_work:
		"<@${authorId}>さん、**埋め込みを正常に<#${messageContent}>チャンネルに送信しました！**",
	embed_copy_bad_guild_msg:
		"メッセージがあるギルドは ${guildName} と同じではありません",
	embed_copy_bad_channel_msg:
		"メッセージがあるチャンネルにアクセスできません！",
	embed_copy_bad_message_msg: "メッセージにアクセスできません！",
	embed_copy_bad_embed_message_msg: "メッセージに埋め込みがありません！",
	embed_copy_bad_url_msg:
		"無効なURLです。再試行してください。正しい形式は次のとおりです: https://discord.com/channels/${messageGuildId}/${channelId}/${id}",
	embed_btn_replace: "埋め込みを置き換える",
	embed_replace_question_msg:
		"埋め込みを置き換える必要があるメッセージの新しいURLは何ですか？",
	embed_replace_message:
		"{user}、新しい埋め込みが {messageUrl} の埋め込みに置き換えられました。",

	// /rolesaver
	rolesaver_embed_title: "RoleSaverモジュール",
	rolesaver_embed_desc:
		"ギルドメンバーがサーバーを離れると、その役割はデータベースに保存されます。今、彼らが再参加すると、iHorizonは彼らの役割を戻します。",
	rolesaver_embed_fields_1_name: "有効にする",
	rolesaver_embed_fields_2_name: "管理者ロールの再付与",
	rolesaver_embed_fields_3_name: "タイムアウト",
	rolesaver_on_off_already_set: "モジュールはすでに無効です！",
	rolesaver_on_off_embed_title: "RoleSaverモジュール",
	rolesaver_on_off_embed_desc:
		"ギルドメンバーがサーバーを離れると、その役割はデータベースに保存されません。iHorizonは、メンバーがサーバーに戻ってきたときに古い役割を復元しなくなります。",
	rolesaver_on_off_embed_fields_1_name: "有効にする",

	// /nigthmode
	var_nm_role_app_dont_exist:
		"${emoji_Warning_Icon} ボットにアプリケーションロールがありません。ボットを正しく再追加してください。\n",
	var_nm_role_app_not_high:
		"${emoji_Warning_Icon} ボットが最高位のロールではありません。上位に設定してください。\n",
	var_nm_role_app_not_admin:
		"${emoji_Warning_Icon} ボットのロールに管理者権限がありません。\n",
	var_nm_end_main: "ナイトモードが終了します。\n\n",
	var_nm_start_main: "ナイトモードが開始されます。\n\n",
	var_nm_edited_roles: "以下のロールが変更されました：",
	var_nm_running: "開始の",
	var_nm_stopping: "停止の",
	var_nm_running2: "開始します",
	var_nm_stopping2: "終了します",
	var_nm_title: "ナイトモード",
	var_nm_ping_embed_title: "ナイトモード ${type}",
	var_nm_ping_embed_fields_0_name: "時間帯",
	var_nm_error_occured: "# ナイトモードの${type}中に問題が発生しました。\n",
	nightmode_embed_desc:
		"# ⭐️ ナイトモード\n> *ナイトモードとは？* ナイトモードは **[made by iHorizon](https://bot.ihorizon.org)** によるセキュリティ機能で、指定された期間中にDiscordサーバーのすべての管理者権限を無効化できます。\n> *例：多くのスタッフがいるDiscordサーバーで、レイドやDiscord vanityスナイプなどを避けるために夜間にすべての管理者権限を削除したい場合*\n> *あなたは正しい場所にいます。**iHorizonは常に解決策です。***\n\n---\n",
	nightmode_embed_fields_0_name: "モジュールを有効化",
	nightmode_embed_fields_1_name: "サーバーオーナーに通知",
	nightmode_embed_fields_2_name: "ボットを降格？",
	nightmode_embed_fields_3_name: "ホワイトリストのボット",
	nightmode_embed_fields_4_name: "時間帯",
	nightmode_select_placeholder: "サーバーでナイトモードを設定してください。",
	nightmode_select_0_label: "ナイトモードを有効化",
	nightmode_select_0_desc: "ナイトモードを有効化/無効化します。",
	nightmode_select_1_label: "サーバーオーナーに警告",
	nightmode_select_1_desc: "有効化/無効化時にサーバーオーナーに通知",
	nightmode_select_2_label: "ナイトモードの時間帯を設定",
	nightmode_select_2_desc: "管理者権限が自動的に削除される時間帯。",
	nightmode_select_3_label: "ボットを降格",
	nightmode_select_3_desc: "夜間にボットを降格する必要がありますか？",
	nightmode_select_4_label: "タイムゾーンを変更 (UTC)",
	nightmode_select_4_desc:
		"特定の時間がある場合は設定してください（UTC数値形式）",
	nightmode_select1_placeholder:
		"夜間に管理者権限を持つことを許可されたボット",
	nightmode_change_timezone_question:
		"DiscordサーバーのUTCを選択してください",
	nightmode_modal_hours_window_fields0_label:
		"開始時刻 (例: 21:30 または 2130)",
	nightmode_modal_hours_window_fields1_label:
		"終了時刻 (例: 06:15 または 0615)",
	nightmode_modal_hours_window_title:
		"ナイトモード - 時間帯 (24時間形式、分付き)",
	nightmode_invalid_hour_morning:
		"${emoji_No} 開始時刻が無効です。形式を使用してください: 21:30 または 2130",
	nightmode_invalid_hour_night:
		"${emoji_No} 終了時刻が無効です。形式を使用してください: 06:15 または 0615",
	nightmode_utc_timezone_on: "UTCタイムゾーンを",

	// /git lines
	git_lines_avoiding_spam:
		"申し訳ありませんが、スパムを防ぐため、表示される行数を50に制限しています",
	git_lines_avoiding_limit:
		"申し訳ありませんが、Discordには2000文字の制限があるため、目的のスニペットを表示できませんでした",
	git_lines_work: "✅ Git Linesが有効になりました。",
	git_lines_work_disabled: "❌ Git Linesが無効になりました。",
	git_lines_borred_warning:
		"\n-# ${emoji_VC_OpenChat} 邪魔してる？`/git lines`でこのモジュールを無効にできるよ！",

	// /counter config
	counter_config_command_action_on:
		"${author}、カウンターモジュールを `オン` に設定しました。\nチャンネルが存在しない場合は、**/counter channel** コマンドで設定してください。",
	counter_config_command_action_off:
		"${author}、カウンターモジュールを `オフ` に設定しました。",

	// /counter channel
	counter_channel_embed_title: "カウンターモジュールがここに設定されました！",
	counter_channel_embed_desc:
		"${author} がカウンターモジュールをここに設定しました！\nユーザーはこのチャンネルでカウントできます！",
	counter_channel_command_work:
		"${author}、カウンターモジュールをチャンネル ${channel} に正常に設定しました！",
	counter_channel_command_error:
		"${author}、コマンドの実行中にエラーが発生しました。指定したチャンネルが存在し、カウンターモジュールが有効になっているか確認してください！",

	counter_actual_number: "✨ **現在の数字:** {number}",

	// 提案コマンド
	// /setsuggest, /suggest

	// /suggest accept
	suggest_accept_not_admin: "あなたは管理者ではありません！",
	suggest_acceptnot_good_channel:
		"このコマンドは提案モジュールのチャンネルで実行する必要があります (<#${channel}>)！\n提案モジュールが無効になっていないか確認してください！",
	suggest_accept_not_found_db: "提案はデータベースで見つかりませんでした！",
	suggest_accept_already_replied: "この提案はすでに回答されています！",
	suggest_accept_embed_fields_to_put: "${authorUsername} の応答（承諾）",
	suggest_accept_command_work:
		"提案を受け入れました！\nhttps://discord.com/channels/${guildId}/${channelId}/${messageId}",
	suggest_accept_command_error:
		"提案はDiscordのチャンネルで見つかりませんでした！",

	// /suggest deny
	suggest_deny_not_admin: "あなたは管理者ではありません！",
	suggest_deny_not_good_channel:
		"このコマンドは提案モジュールのチャンネルで実行する必要があります (<#${channel}>)！\n提案モジュールが無効になっていないか確認してください！",
	suggest_deny_not_found_db: "提案はデータベースで見つかりませんでした！",
	suggest_deny_already_replied: "この提案はすでに回答されています！",
	suggest_deny_embed_fields_to_put: "${authorUsername} の応答（拒否）",
	suggest_deny_command_work:
		"提案を拒否しました！\nhttps://discord.com/channels/${guildId}/${channelId}/${messageId}",
	suggest_deny_command_error:
		"提案はDiscordのチャンネルで見つかりませんでした！",

	// /suggest reply
	suggest_reply_not_admin: "あなたは管理者ではありません！",
	suggest_reply_not_good_channel:
		"このコマンドは提案モジュールのチャンネルで実行する必要があります (<#${channel}>)！\n提案モジュールが無効になっていないか確認してください！",
	suggest_replynot_found_db: "提案はデータベースで見つかりませんでした！",
	suggest_reply_already_replied: "この提案はすでに回答されています！",
	suggest_reply_embed_fields_to_put: "${authorUsername} の応答",
	suggest_reply_command_work:
		"提案に対する応答を送信しました！\nhttps://discord.com/channels/${guildId}/${channelId}/${messageId}",
	suggest_reply_command_error:
		"提案はDiscordのチャンネルで見つかりませんでした！",

	// /suggest delete
	suggest_delete_not_delete: "あなたは管理者ではありません！",
	suggest_delete_not_good_channel:
		"このコマンドは提案モジュールのチャンネルで実行する必要があります (<#${channel}>)！\n提案モジュールが無効になっていないか確認してください！",
	suggest_delete_not_found_db: "提案はデータベースで見つかりませんでした！",
	suggest_delete_command_work: "提案を削除しました！",
	suggest_delete_command_error:
		"提案はDiscordのチャンネルで見つかりませんでした！",

	// /suggest status
	suggest_not_staff: "提案を管理する権限がありません。",
	suggest_status_pending: "保留中",
	suggest_status_reviewing: "検討中",
	suggest_status_accepted: "承認済み",
	suggest_status_planned: "計画済み",
	suggest_status_implemented: "実装済み",
	suggest_status_denied: "却下",
	suggest_notify_status:
		"<@${authorId}>、あなたの提案のステータス: **${status}**",
	suggest_notify_reply:
		"<@${authorId}>、スタッフがあなたの提案に返信しました。",
	suggest_button_reply: "返信",
	suggest_modal_title: "提案に返信",
	suggest_modal_label: "メッセージ",
	suggest_status_command_work:
		"提案のステータス: **${status}**\nhttps://discord.com/channels/${guildId}/${channelId}/${messageId}",

	// /suggest list
	suggest_list_title: "提案",
	suggest_list_empty: "表示する提案はありません。",
	suggest_list_footer: "${totalCount} 件中 ${shownCount} 件",

	// /setsuggest staff-role
	setsuggest_staff_role_set:
		"${author}、提案のスタッフロールを ${role} に設定しました。",
	setsuggest_staff_role_removed:
		"${author}、提案のスタッフロールを解除しました。",

	// /setsuggest disable
	setsuggest_disable_not_admin: "あなたは管理者ではありません！",
	setsuggest_disable_pw_on: "${author}、提案モジュールを有効にしました！",
	setsuggest_disable_pw_off: "${author}、提案モジュールを無効にしました！",

	// /setsuggest channel
	setsuggest_channel_not_admin: "あなたは管理者ではありません！",
	setsuggest_channel_already_set_with_that:
		"${author}、提案モジュールのチャンネルは既に ${channel} に設定されています！",
	setsuggest_channel_embed_title: "提案モジュールがここに設定されました！",
	setsuggest_channel_embed_desc:
		"これで、ここにメッセージを送信する許可があるすべてのユーザーは、メッセージを送信するだけで提案できます！",
	setsuggest_channel_command_work:
		"${author}、提案モジュールのチャンネルを ${channel} に設定しました！",

	// セキュリティコマンド
	// /セキュリティ

	// /セキュリティ 無効化
	security_disable_not_admin: "管理者ではありません！",
	security_disable_pw_on:
		"${author} さん、セキュリティモジュールをオンにしました！",
	security_disable_pw_off:
		"${author} さん、セキュリティモジュールをオフにしました。",

	// /セキュリティ ロール割り当て
	security_role_to_give_not_admin: "管理者ではありません！",
	security_role_to_give_command_work:
		"${author} さん、セキュリティモジュールのロールを ${role} に設定しました！",

	// /セキュリティ チャンネル
	security_channel_not_admin: "管理者ではありません！",
	security_channel_command_work:
		"${author} さん、セキュリティモジュールのチャンネルを ${channel} に設定しました！",

	// /security captcha-mode
	security_captcha_mode_channel:
		"${author} さん、CAPTCHAは認証チャンネルに投稿され、全員に表示されるようになりました。",
	security_captcha_mode_thread:
		"${author} さん、新規メンバーごとに ${channel} のプライベートスレッドでCAPTCHAが表示され、成功または失敗すると削除されるようになりました。",
	security_captcha_mode_no_channel:
		"先に `/security channel` で認証チャンネルを選んでください。",
	security_captcha_mode_bot_missing_perms:
		"${channel} でプライベートスレッドを開けません。権限 ${permissions} が不足しています。",
	security_captcha_mode_members_missing_perms:
		"新規メンバーはまだ回答できません。${channel} で権限 ${permissions} が不足しています。",

	// /security captcha-timeout
	security_captcha_timeout_set:
		"${author}、新規メンバーはキャプチャを解くのに ${seconds} 秒使えるようになりました。",
	security_captcha_timeout_invalid:
		"キャプチャの秒数を 30〜600 の範囲で選んでください。",

	// スケジュールコマンド
	// /schedule

	// /schedule
	schedule_menu_placeholder: "何を行いたいですか？",
	schedule_menu_choice_0: "スケジュールを作成",
	schedule_menu_choice_1: "スケジュールを削除",
	schedule_menu_choice_2: "すべてのスケジュールを削除",
	schedule_menu_choice_3: "すべてのスケジュールをリスト",
	schedule_modal_title: "スケジュールマネージャー",
	schedule_modal_fields_1_label: "スケジュールの名前？",
	schedule_modal_fields_2_label: "スケジュールの説明？",
	schedule_modal_fields_3_label: "いつ通知する？（6d, 2h, 10m, 10s）",
	schedule_modal_fields_3_placeholder: "2h, 1d, 30m",
	schedule_delete_placeholder: "削除するリマインダーを選択",
	schedule_delete_pick:
		"下のメニューから削除するリマインダーを選んでください。",
	schedule_deleteall_ask:
		"すべてのリマインダーを削除しますか？元に戻せません。",
	schedule_delete_not_found:
		"このメンバーのSCHEDULE (${arg0}) は存在しません！",
	schedule_delete_title_embed: "スケジュールの削除 (${arg0})",
	schedule_delete_confirm: "スケジュールが削除されました！",
	schedule_deleteall_title_embed: "すべてのスケジュールの削除",
	schedule_deleteall_desc_embed: "すべてのスケジュールが削除されました！",
	schedule_deleteall_confirm: "すべてのスケジュールが削除されました！",
	schedule_deleteall_cancel:
		"`DELETE_ALL` アクションはキャンセルされました！",
	schedule_list_not_schedule: "このメンバーのスケジュールはありません！",
	schedule_list_title_embed: "すべてのスケジュールのリスト",
	schedule_list_fields_embed:
		"**終了時刻**: ${expiresAt}```${title}``````${description}```\n",
	schedule_list_content_message: "これがすべてのスケジュールのリストです！",
	schedule_create_title_embed: "スケジュールの作成",
	schedule_create_not_number_time:
		"${author}、あなたの回答（このスケジュールの通知タイミング）は数値ではありません！",
	schedule_create_limit_reached:
		"${author}、リマインダーはすでに ${max} 件あります。新しく作成する前に1つ削除してください。",
	schedule_create_embed_fields_name_confirm: "通知日時",
	schedule_create_embed_title_confirm:
		"#${scheduleCode} スケジュールが作成されました！",
	schedule_create_confirm_msg:
		"${author}、スケジュールが作成されました！\nコード: `${scheduleCode}`",

	// PFPSコマンド
	// /pfps channel, /pfps config

	// /pfps config
	pfps_config_not_admin:
		":x: このコマンドを実行するための管理者権限がありません",
	pfps_config_command_action_on:
		"${author}、あなたはPFPSモジュールを「オン」に設定しました。\nチャンネルが存在しない場合は、次のコマンドで設定してください：**/pfps channel**。",
	pfps_config_command_action_off:
		"${author}、あなたはPFPSモジュールを「オフ」に設定しました。",

	// /pfps channel
	pfps_channel_not_admin:
		":x: このコマンドを実行するための管理者権限がありません",
	pfps_channel_embed_title: "ここにPFPSモジュールが設定されています！",
	pfps_channel_embed_desc:
		"${author} がPFPSモジュールをここに設定しました！\nこれから30秒ごとに、iHorizonがこのギルドのランダムなユーザーのアバターを送信します！\n最善を尽くします！",
	pfps_channel_command_work:
		"${author}、チャンネル${channel} にPFPSモジュールを正常に設定しました！",
	pfps_channel_command_error:
		"${author}、コマンドがエラーを返しました。指定したチャンネルが存在し、PFPPモジュールが有効であることを確認してください！",

	// Protection Module
	// /protect, /allowlist add, /allowlist remove, /allowlist show

	// /protect panel
	authorization_actions_not_permited:
		"この保護モジュールの認証ルールを編集できるのはサーバーのオーナーだけです！",
	authorization_actions_everyone: "誰でも",
	authorization_actions_allowlist: "許可リストのメンバー",
	authorization_actions_nobody: "誰も。(サーバーオーナーを除く)",
	protect_panel_title: "Protect コントロールパネル",
	protect_panel_desc:
		"すべての保護ルールを設定できます。ルールの有効化・無効化、バイパスできるロールの選択、責任者に適用する制裁の設定が可能です。",
	protect_panel_global_label: "全体制裁",
	protect_panel_global_hint:
		"独自の制裁を持たないすべてのルールに適用されます",
	protect_panel_select_placeholder: "設定するルールを選択",
	protect_panel_mode_placeholder: "このルールをバイパスできるロールを選択",
	protect_panel_sanction_placeholder: "適用する制裁を選択",
	protect_panel_bypass_label: "バイパス",
	protect_panel_sanction_label: "制裁",
	protect_panel_rule_help:
		"このルールが発動すると、操作は自動的に元に戻され、責任者に制裁が適用されます。",
	protect_panel_enable_button: "有効化",
	protect_panel_disable_button: "無効化",
	protect_panel_all_rules: "すべてのルール",
	protect_panel_all_rules_desc: "すべてのルールを一度に変更",
	protect_panel_all_status: "${enabledCount}/${ruleCount} 件のルールが有効",
	protect_panel_all_help:
		"バイパスと制裁は有効なすべてのルールに一度に適用されます。",
	protect_panel_all_mixed: "混在",
	protect_panel_enable_all_button: "すべて有効化",
	protect_panel_disable_all_button: "すべて無効化",
	protect_panel_all_mode_saved:
		"**${ruleCount}** 件のルールのバイパス対象: **${mode}**。",
	protect_panel_all_sanction_saved:
		"**${ruleCount}** 件のルールの制裁: **${sanction}**。",
	protect_panel_all_enabled: "**${ruleCount}** 件のルールを有効化しました！",
	protect_panel_all_disabled: "**${ruleCount}** 件のルールを無効化しました！",
	protect_panel_back_button: "戻る",
	protect_panel_refresh_button: "更新",
	protect_panel_close_button: "パネルを閉じる",
	protect_panel_rule_enabled: "**${rule}** ルールが有効になりました！",
	protect_panel_rule_disabled: "**${rule}** ルールが無効になりました！",
	protect_panel_mode_saved: "**${rule}** ルールのバイパス: **${mode}**",
	protect_panel_sanction_saved: "**${rule}** の制裁: **${sanction}**",
	protect_panel_global_saved: "全体制裁: **${sanction}**",
	protect_panel_api_error:
		"変更を適用できませんでした。`管理者` 権限があることを確認してもう一度お試しください。",
	protect_panel_sanction_global: "全体のデフォルト",
	protect_panel_sanction_cancel: "操作の取り消しだけ",
	protect_panel_sanction_derank: "取り消し + 役職剥奪",
	protect_panel_sanction_ban: "取り消し + BAN",
	protect_panel_sanction_kick: "取り消し + キック",
	protect_panel_sanction_mute: "取り消し + ミュート（10分）",
	protect_panel_group_server: "サーバーとWebhook",
	protect_panel_group_channels: "チャンネル",
	protect_panel_group_roles: "ロール",
	protect_panel_group_members: "メンバー",
	protect_panel_rule_webhook_name: "Webhook",
	protect_panel_rule_updateguild_name: "サーバーの編集",
	protect_panel_rule_createchannel_name: "チャンネル作成",
	protect_panel_rule_updatechannel_name: "チャンネルの編集",
	protect_panel_rule_deletechannel_name: "チャンネル削除",
	protect_panel_rule_createrole_name: "ロール作成",
	protect_panel_rule_deleterole_name: "ロール削除",
	protect_panel_rule_updaterole_name: "ロールの編集",
	protect_panel_rule_updatemember_name: "メンバーのロール編集",
	protect_panel_rule_banmembers_name: "メンバーBAN",
	protect_panel_rule_kickmember_name: "メンバーkick",
	protect_panel_rule_unbanmembers_name: "BAN解除",
	protect_panel_rule_add_admin_roles_name: "管理者ロール付与",
	// /許可リスト表示
	allowlist_show_not_permited:
		"このコマンドを使用する権限がありません！許可リストに含まれている必要があります！",
	allowlist_show_embed_author: "許可リスト",

	// /許可リスト追加
	allowlist_add_not_permited:
		"このコマンドを使用する権限がありません！許可リストに含まれている必要があります！",
	allowlist_add_not_owner:
		"サーバーのオーナーだけが許可リストにユーザーを追加/削除できます！",
	allowlist_add_already_in:
		"許可リストから削除しようとするメンバーは既に含まれています！",
	allowlist_add_command_work: "${member} が許可リストに追加されました！",

	// /許可リスト削除
	allowlist_delete_not_permited:
		"このコマンドを使用する権限がありません！許可リストに含まれている必要があります！",
	allowlist_delete_not_owner:
		"サーバーのオーナーだけが許可リストにユーザーを追加/削除できます！",
	allowlist_delete_member_unreachable:
		"許可リストから削除しようとしたメンバーは連絡が取れません！",
	allowlist_delete_cant_remove_owner:
		"サーバーのオーナーを許可リストから削除することはできません！",
	allowlist_delete_isnt_in:
		"許可リストから削除しようとするメンバーは含まれていません！",
	allowlist_delete_command_work: "${member} が許可リストから削除されました！",

	// Custom Tag Module
	// /tag create, ... delete, ... edit, ... list, ... info

	tag_name: "タグ",
	tag_embed_created_at: "作成日",
	tag_embed_last_update: "最終更新",
	tag_embed_last_updated_by: "最終更新者",

	// /tag create
	tag_create_not_permited:
		"タグを作成する権限がありません。\n管理者権限またはホワイトリストに登録される必要があります（`tag wlroles-create`）。",
	tag_create_not_good_name:
		"タグ名にスペースやピリオドを含めることはできず、16文字を超えることはできません。",
	tag_create_command_work: "タグ `${tag_name}` が作成されました。",
	tag_create_already_exist: "タグは既に存在します。",
	tag_create_embed_doesnt_exist: "埋め込みが存在しません。",

	// /tag delete
	tag_no_one_found: "このサーバーには保存されているタグがありません！",
	tag_delete_dnt_exist: "タグ `${tag_name}` は存在しません。",
	tag_delete_command_ok: "タグ `${tag_name}` が削除されました。",

	// /tag info
	tag_doesnt_exist: "タグ `${tag_name}` は存在しません！",

	// /tag wlcreate
	tag_wlcreate_embed_title: "ホワイトリスト作成 - タグ",
	tag_wlcreate_embed_desc: "タグを作成できるすべての役割。",

	// /tag wluse
	tag_wluse_embed_title: "ホワイトリスト使用 - タグ",
	tag_wluse_embed_desc: "タグを使用できるすべての役割。",

	// /tag list
	tag_list_no_anything: "このサーバーには保存されているタグがありません！",

	// /tag use
	tag_use_not_allowed:
		"タグ `${tag_name}` を使用する権限がありません。\n管理者権限が必要か、タグの所有者 <@${createBy}> にホワイトリストへの追加を依頼してください（`tag wlroles-use`）。",
	tag_use_empty:
		"タグ `${tag_name}` は空です。テキストも埋め込みもありません。",
	tag_use_command_work: "タグ `${tag_name}` が送信されました。",

	// /tag edit
	tag_edit_error_perm:
		"タグを編集するには、管理者権限を持っているか、タグの所有者である必要があります。",
	tag_edit_command_ok:
		"現在のタグ名が **`${current_tag_name}`** から **`${new_tag_name}`** に変更されました。",

	// TempVoiceモジュール
	// /text, /voice, /status, /staff

	// /voice インターフェースを設定する
	tempvoice_if_text_not_admin:
		"<@${authorId}>, このコマンドを使用する権限がありません！",
	tempvoice_if_text_desc_embed:
		"## TempVoice インターフェース\nこの**インターフェース**は一時的な音声チャンネルを管理するために使用できます。\n",
	tempvoice_if_text_fields_value_limit:
		"${emoji_VC_Limit} **制限を変更する**",
	tempvoice_if_text_fields_value_name: "${emoji_VC_Name} **名前を変更する**",
	tempvoice_if_text_fields_value_region:
		"${emoji_VC_Region} **地域を変更する**",
	tempvoice_if_text_fields_value_trust: "${emoji_VC_Trust} **信頼する**",
	tempvoice_if_text_fields_value_untrust:
		"${emoji_VC_Untrust} **信頼しない**",
	tempvoice_if_text_fields_value_block: "${emoji_VC_Block} **ブロックする**",
	tempvoice_if_text_fields_value_unblock:
		"${emoji_VC_Unblock} **ブロック解除する**",
	tempvoice_if_text_fields_value_claim: "${emoji_VC_Claim} **クレームする**",
	tempvoice_if_text_fields_value_privacy:
		"${emoji_VC_Privacy} **プライバシー**",
	tempvoice_if_text_fields_value_transfer:
		"${emoji_VC_Transfer} **転送する**",
	tempvoice_if_text_fields_value_delete: "${emoji_VC_Delete} **削除する**",

	// /voice インターフェースを設定する
	tempvoice_vc_not_admin:
		"<@${authorId}>, このコマンドを使用する権限がありません！",

	// /voice インターフェースを設定する
	tempvoice_staff_not_admin:
		"<@${authorId}>, このコマンドを使用する権限がありません！",
	tempvoice_staff_desc_embed:
		"## TempVoiceスタッフロール\nここにあるロールはチャンネルに入り、モデレートできるようになりました！\n",

	// 告白モジュール
	// /cooldown, /disable, /channel

	// /confession channel
	confession_channel_command_work: "告白パネルが${channel}に送信されました",
	confession_channel_log_embed_title: "SetChannel 告白モジュール",
	confession_channel_log_embed_desc:
		"${author}がチャンネルを${channel}に設定しました",

	// /confession cooldown
	confession_coolodwn_command_work:
		"${author}、告白のクールダウン時間は現在**${time}**です！",
	confession_cooldown_log_embed_title: "SetCooldown 告白モジュール",
	confession_cooldown_log_embed_desc:
		"${author}がタイムアウトを`${time}`に設定しました",

	// /confession disable
	confession_disable_command_work_on: "告白モジュールが有効になりました。",
	confession_disable_command_work_off: "告白モジュールが無効になりました。",
	confession_log_embed_title_on_enable: "告白の有効化/無効化",
	confession_log_embed_desc_on_enable:
		"${author}が告白モジュールを有効にしました！",
	confession_log_embed_desc_on_disabled:
		"${author}が告白モジュールを無効にしました！",

	// /confession delete
	confession_sent_confirmation:
		"${emoji_Confession_Sent} 告白 **#${code}** を投稿しました。",
	confession_not_found: "コード **#${code}** の告白は見つかりません。",
	confession_delete_command_work: "告白 **#${code}** を削除しました。",
	confession_delete_log_embed_title: "告白の削除",
	confession_delete_log_embed_desc:
		"${author} が告白 **#${code}** を削除しました",

	// /confession ban
	confession_ban_command_work:
		"告白 **#${code}** の投稿者は、このサーバーで告白できなくなりました。",
	confession_ban_already:
		"告白 **#${code}** の投稿者はすでに追放されています。",
	confession_ban_author_expired:
		"この告白は古すぎます。投稿者の情報は90日後に消去されます。",
	confession_ban_log_embed_title: "告白投稿者の追放",
	confession_ban_log_embed_desc:
		"${author} が告白 **#${code}** の投稿者を追放しました",
	confession_banned_error:
		"あなたはこのサーバーの告白モジュールから追放されています。",

	// /confession unban
	confession_unban_command_work:
		"告白 **#${code}** に関連する追放を解除しました。",
	confession_unban_not_found:
		"告白 **#${code}** に関連する追放はありません。",
	confession_unban_log_embed_title: "告白投稿者の追放解除",
	confession_unban_log_embed_desc:
		"${author} が告白 **#${code}** に関連する追放を解除しました",

	// /confession thread
	confession_thread_enabled:
		"今後、誰かが告白したとき、埋め込みの下にディスカッションスレッドを作成します。",
	confession_thread_disabled:
		"埋め込みの下にディスカッションスレッドを作成しません。",

	// アンチスパムモジュール
	// /antispam manage

	// /antispam manage
	antispam_manage_embed_title: "アンチスパムモジュール設定",
	antispam_manage_choices_1_label: "モジュールを有効にする",
	antispam_manage_choices_1_desc:
		"アンチスパムモジュールを有効または無効にする",
	antispam_manage_choices_2_label: "ボットを無視する",
	antispam_manage_choices_2_desc: "サーバー内のボットのスパムを無視する",
	antispam_manage_choices_3_label: "処罰の種類",
	antispam_manage_choices_3_desc: "ユーザーにどのような種類の制裁を与えるか",
	antispam_manage_choices_4_label: "処罰時間",
	antispam_manage_choices_4_desc: "制裁がどれくらい続くか",
	antispam_manage_choices_5_label: "処罰時間倍率",
	antispam_manage_choices_5_desc:
		"制裁の期間がそれぞれの処罰に対して乗算されるかどうか",
	antispam_manage_choices_6_label: "メッセージを削除する",
	antispam_manage_choices_6_desc: "スパムメッセージを削除する",
	antispam_manage_choices_7_label: "最大メッセージ間隔",
	antispam_manage_choices_7_desc:
		"スパムと見なすためのメッセージ間の最大間隔",
	antispam_manage_choices_8_label: "最大重複メッセージ数",
	antispam_manage_choices_8_desc: "制裁前の最大重複メッセージ数",
	antispam_manage_choices_9_label: "最大重複間隔",
	antispam_manage_choices_9_desc:
		"ユーザーをフラグするための重複メッセージ間の間隔",
	antispam_manage_choices_10_label: "最大類似メッセージ数",
	antispam_manage_choices_10_desc: "制裁前の最大類似メッセージ数",
	antispam_manage_choices_12_label: "罰則前の閾値",
	antispam_manage_choices_12_desc: "罰則前の最大閾値",
	antispam_manage_select_menu_punish_mute_label: "メンバーをミュートする",
	antispam_manage_modal_title: "アンチスパムモーダル",
	antispam_manage_button_label: "設定を保存",
	antispam_manage_preset_level1_name: "チルモード",
	antispam_manage_preset_level2_name: "ガードモード",
	antispam_manage_preset_level3_name: "エクストリーム保護モード",
	antispam_manage_button_preset_label: "プリセットを読み込む",
	antispam_manage_selectstring_preset_label: "プリセット構成",

	// /antispam bypass-roles
	antispan_bypassroles_embed_desc:
		"以下のすべてのロールはアンチスパムモジュールをバイパスできます",

	// /antispam bypass-roles
	antispam_manage_ignored_channels_label: "無視するチャンネル",
	antispam_ignorechannels_embed_desc:
		"以下のチャネルのいずれかに送信されたすべてのメッセージは、アンチスパムモジュールをバイパスできます。",

	// Stats Module
	// /stats ustats

	// /stats ustats
	header_h1_value: "{author_username}のメッセージ統計",
	messages_word: "メッセージ",
	voice_activity: "音声活動",
	minutes_word: "分",
	top_voice: "トップ音声チャンネル",
	top_message: "トップメッセージチャンネル",
	var_members: "メンバー",

	// Starboard Module
	// lazy

	// /starboard channel
	starboard_channel_command_ok:
		"${emoji_Yes} | **Starboardチャンネルが${channel}に設定されました。** サーバーメンバーがメッセージに'⭐'でリアクションし、しきい値 **`${threshold}`** を超えると、そのメッセージは${channel}に送信されます！",

	// /starboard config
	starboard_config_command_ok:
		"${emoji_Yes} | **Starboardモジュールは現在${action}されています**",

	// /starboard threshold
	starboard_threshold_command_ok:
		"${emoji_Yes} | サーバーメンバーが'⭐'でリアクションし、しきい値 **`${amount}`** を超えると、メッセージは指定されたチャンネルに送信されます！",

	// /starboard create-thread
	starboard_create_thread_command_ok:
		"${emoji_Yes} | サーバーメンバーが'⭐'でリアクションし、しきい値 **`${amount}`** を超えると、メッセージは指定されたチャンネルに送信されます **`${action}`**",
	starboard_create_thread_yes: "ディスカッションスレッドが作成されます",
	starboard_create_thread_no: "ディスカッションスレッドは作成されません",

	// /skullboard channel
	skullboard_channel_command_ok:
		"${emoji_Yes} | **Skullboard チャンネルは ${channel} に設定されました**。サーバーメンバーがメッセージに '💀' リアクションをし、**`${threshold}`** の閾値を超えた場合、そのメッセージは ${channel} に送信されます！",

	// /skullboard config
	skullboard_config_command_ok:
		"${emoji_Yes} | **Skullboard モジュールは ${action} になりました**",

	// /skullboard threshold
	skullboard_threshold_command_ok:
		"${emoji_Yes} | サーバーメンバーがメッセージに '💀' リアクションをし、**`${amount}`** の閾値を超えた場合、そのメッセージは指定されたチャンネルに送信されます！",

	// /skullboard create-thread
	skullboard_create_thread_command_ok:
		"${emoji_Yes} | サーバーメンバーがメッセージに '💀' リアクションをし、**`${amount}`** の閾値を超えた場合、そのメッセージは指定されたチャンネル **`${action}`** に送信されます",

	// 通知モジュール
	// 通知の作成者, 通知の設定

	// /notifier author add
	notifier_author_add_author_doesnt_exist:
		"作成者が存在しません。IDを確認してください。",

	// /notifier config channel
	notifier_config_channel_logsEmbed_title: "通知チャンネルモジュール",
	notifier_config_channel_logsEmbed_desc:
		"<@${authorId}> が通知チャンネルモジュールを ${channel} に設定しました",
	notifier_config_message_command_ok:
		"これで、ストリーマー/ユーチューバー/ツイッチャーが動画を公開すると、${channel} にメッセージを送信します",

	// /notifier config message
	notifier_config_message_helpEmbed_title: "カスタム通知メッセージ",
	notifier_config_message_helpEmbed_desc:
		"{artistAuthor} => ストリーマー/ユーチューバーのユーザー名\n{artistLink} => ストリーマー/ユーチューバーのチャンネルリンク\n{mediaURL} => ストリーマー/ユーチューバーの動画URL",
	notifier_config_message_embed_fields_notifyMessage: "通知メッセージ",
	notifier_config_message_awaiting_response:
		"通知メッセージを書いてください。",
	notifier_config_message_command_work_on_enable:
		"${emoji_GreenTick} | 通知メッセージを設定しました。",

	// ブロガーモジュール

	blogger_generateBlogsEmbed_embed_desc: "設定されたRSSフィード一覧:\n\n",
	blogger_generateBlogsEmbed_embed_title: "📰 RSSブログ設定",
	blogger_generateConfigurationEmbed_embed_title: "📰 ブロガー設定",
	blogger_no_rss: "設定されたRSSフィードがありません。",
	blogger_generateConfigurationEmbed_embed_fields_1_name: "ステータス",
	blogger_generateConfigurationEmbed_embed_fields_2_name: "合計ブログ数",
	blogger_unknown_blog: "不明なブログ",
	blogger_on_new_article_default_message:
		"📰 新しい記事が公開されました！\n**{articleTitle}**（{articleAuthor} 著）\n{articleLink}",
	blogger_config_status_enabled:
		"✅ ブロガーモジュールが**有効化**されました。RSSフィードが監視されます。",
	blogger_config_status_disabled:
		"❌ ブロガーモジュールが**無効化**されました。RSSフィードは監視されません。",
	blogger_config_message_helpEmbed_desc:
		"{articleTitle} => 記事のタイトル\n{articleAuthor} => 記事の著者\n{articleLink} => 記事のリンク\n{blogName} => ブログの名前",
	blogger_read_article: "記事を読む",
	blogger_blog_add_invalid_channel:
		"無効なチャンネルタイプです。テキストチャンネルを選択してください。",
	blogger_blog_add_success:
		"✅ RSSフィード **${validationName}** が追加されました！通知は ${channel} に送信されます（ID: `${blogId}`）",
	blogger_blog_add_invalid_rss:
		"❌ 指定されたRSSフィードは無効またはアクセスできません。URLを確認して再試行してください。",
	blogger_blog_remove_success:
		"✅ ID `${blogId}` のRSSフィードを削除しました。",
	blogger_blog_remove_not_found: "❌ このIDのRSSフィードが見つかりません。",
	lastfm_module_not_configured:
		"${emoji_No} | Bot 側で Last.fm モジュールが設定されていません。Bot の `.env` に `LASTFM_API_KEY` と `LASTFM_SHARED_SECRET` を設定してください。",
	lastfm_config_login_required:
		"${emoji_No} | モジュールを有効にする前に `/lastfm login` を使用する必要があります。",
	lastfm_config_enabled:
		"${emoji_Yes} | あなたのアカウントで Last.fm の scrobbling が有効になりました。",
	lastfm_config_disabled:
		"${emoji_Yes} | あなたのアカウントで Last.fm の scrobbling が無効になりました。",
	lastfm_login_invalid_session:
		"${emoji_No} | Last.fm から有効なセッションが返されませんでした。",
	lastfm_login_success:
		"${emoji_Yes} | Last.fm アカウント `${username}` が接続され、scrobbling が有効になりました。",
	lastfm_card_title: "${emoji_LastFM_Logo} Last.fm · ${user}",
	lastfm_status_not_linked:
		"Last.fmアカウントはまだ連携されていません。`/lastfm login` で連携すると、ボイスチャンネルでiHorizonと聴いた曲がプロフィールにスクロブルされます。",
	lastfm_status_now_title: "### ${emoji_Player_Listening} 再生中",
	lastfm_track_line: "${title} — ${artist}",
	lastfm_status_now_scrobbled: "プロフィールにスクロブルしました。",
	lastfm_status_now_short: "30秒未満：Last.fmに記録されません。",
	lastfm_status_now_paused: "一時停止中：スクロブルは再生を待っています。",
	lastfm_status_now_pending: "聴き続ければ${when}にスクロブルされます。",
	lastfm_field_account: "アカウント",
	lastfm_field_scrobbling: "スクロブル",
	lastfm_scrobbling_on: "${emoji_Yes} オン",
	lastfm_scrobbling_off: "${emoji_No} オフ",
	lastfm_field_scrobbles: "スクロブル数",
	lastfm_field_linked: "連携日",
	lastfm_status_how:
		"iHorizonで聴いた30秒以上の曲は、半分（最大4分）聴くとプロフィールに記録されます。",
	lastfm_button_profile: "Last.fmプロフィール",
	lastfm_period_7day: "過去7日間",
	lastfm_period_1month: "過去1か月",
	lastfm_period_3month: "過去3か月",
	lastfm_period_6month: "過去6か月",
	lastfm_period_12month: "過去1年",
	lastfm_period_overall: "全期間",
	lastfm_overview_title: "${emoji_LastFM_Logo} ${name}",
	lastfm_overview_subtitle: "${user} · ${account}",
	lastfm_overview_country: "${emoji_LastFM_Country} ${country}",
	lastfm_overview_since: "${date}からスクロブル",
	lastfm_field_artists: "アーティスト",
	lastfm_field_albums: "アルバム",
	lastfm_field_tracks: "曲",
	lastfm_overview_recent: "### ${emoji_LastFM_Recent} 最近の曲",
	lastfm_overview_now: "### ${emoji_Player_Listening} 再生中",
	lastfm_overview_private: "Last.fmで非公開です。",
	lastfm_overview_empty: "まだありません。",
	lastfm_overview_top_artists:
		"### ${emoji_Micro} トップアーティスト · ${period}",
	lastfm_overview_top_tracks:
		"### ${emoji_Player_Playlist} トップ曲 · ${period}",
	lastfm_overview_top_albums:
		"### ${emoji_LastFM_Album} トップアルバム · ${period}",
	lastfm_overview_plays: "${count}回再生",
	lastfm_overview_not_linked:
		"${user}はまだLast.fmアカウントを連携していません（`/lastfm login`）。",
	lastfm_overview_unavailable:
		"${emoji_No} Last.fmから応答がありません。少ししてからもう一度お試しください。",
	lastfm_api_error_login:
		"${emoji_No} | Last.fm への接続に失敗しました: ${error}",
	lastfm_api_error_nowplaying:
		"${emoji_No} | Last.fm に Now Playing を通知できませんでした: ${error}",
	lastfm_api_error_scrobble:
		"${emoji_No} | この曲を scrobble できませんでした: ${error}",
	lastfm_api_error_unknown: "不明なエラー",

	// AuthRestore モジュール
	// ロール、設定、削除、取得、強制参加

	rc_key_doesnt_exist:
		"${emoji_No} キー：**${secretCode}** による AuthRestore モジュールは存在しません！",
	rc_verify: "確認する",
	rc_card_title: "AuthRestore",
	rc_card_tab_overview: "概要",
	rc_card_tab_members: "メンバー",
	rc_card_tab_stats: "統計",
	rc_card_role: "**認証後のロール**：${role}",
	rc_card_members:
		"**認証済みメンバー**：${memberCount}（サーバー内 ${hereCount}）",
	rc_card_key_uses: "**キーの使用回数**：${useCount}",
	rc_card_created: "**作成** ${date}（${author}）",
	rc_card_last: "**最後の認証**：${date}",
	rc_card_key_note:
		"キーは秘密にしてください。キーを持つ人は認証済みメンバーを見て、自分のサーバーに連れて行けます。",
	rc_card_members_empty: "まだ誰も認証していません。",
	rc_card_member_verified: "${date} に認証",
	rc_card_stats_failed:
		"統計を描画できませんでした。少し待ってからもう一度お試しください。",
	rc_stats_last_30_days: "過去30日",
	rc_stats_here: "サーバー内",
	rc_card_role_title: "ロールを変更しました",
	rc_card_role_changed:
		"これから認証するメンバーには ${role} が付与されます。認証済みのメンバーは今のロールのままです。",
	rc_card_forcejoin_text:
		"このサーバーにまだいない認証済みメンバー全員を追加します。その後、現在のキーは新しいキーに置き換えられ、DM で届きます。",
	rc_card_forcejoin_todo: "**追加予定**：${addCount}",
	rc_card_forcejoin_added: "**追加済み**：${addedCount} / ${addCount}",
	rc_card_forcejoin_running: "メンバーを追加しています…",
	rc_card_forcejoin_done: "完了：下に数えたメンバーを追加しました。",
	rc_card_ready_title: "AuthRestore の準備ができました",
	rc_card_ready_text:
		"${msgLink} の **${verify}** を押して Discord でログインしたメンバーは保存され、${role} が付与されます。キーがあれば、`/authrestore force-join` でサーバーに呼び戻せます。",
	rc_card_key: "**あなたのキー**：||${secretCode}||",
	rc_img_created: "${date} に ${author} が作成",
	rc_img_role: "ロール：${role}",
	rc_img_trend: "前の30日と比較",
	rc_img_summary: "合計 ${totalCount} · ピーク ${peakCount}（${date}）",
	rc_img_empty: "過去30日間に認証はありません",
	rc_img_last: "最新：${date}",
	rc_img_others: "その他",
	rc_img_average: "1日平均 ${average}",
	rc_img_since: "${date} から",

	// /verify
	verify_panel_title: "認証",
	verify_panel_desc:
		"**${guild}** へようこそ！アカウントを認証すると参加できます。ボタンを押して Discord でログインしてください。",
	verify_panel_privacy:
		"IP アドレスは一切保存されません。保存されるのは、このサーバーに紐づいた読み取り不能な安全な接続のフィンガープリントだけで、サブアカウントを見つけるために ${dayCount} 日間保管されます。",
	verify_panel_button: "認証する",
	verify_panel_sent:
		"${emoji_Yes} 認証ボタン付きメッセージは ${channel} にあります。",
	verify_panel_missing: "未投稿",
	verify_error_no_site:
		"${emoji_No} このボットには認証ページがありません。`.env` に `VERIFY_URL` を設定してください。",
	verify_error_channel:
		"${emoji_No} そのチャンネルに投稿できません。そこでの私の権限を確認してください。",
	verify_error_not_setup:
		"先に `/verify panel` で認証済みロールを選び、認証をオンにしてください。",
	verify_setup_title: "サブアカウント対策認証",
	verify_setup_on: "オン：新しいメンバーはパネルのボタンで認証します。",
	verify_setup_off:
		"オフ：パネルのボタンにその旨が表示され、誰も認証されません。",
	verify_setup_role_unmanageable:
		"${emoji_No} そのロールは付与できません。私のロールより下にあり、どの連携にも管理されていないロールを選んでください。",
	verify_field_role: "認証済みロール",
	verify_field_remove_role: "外すロール",
	verify_field_log: "ログチャンネル",
	verify_field_alt: "サブアカウント",
	verify_field_evasion: "BAN 回避",
	verify_field_retention: "フィンガープリントの保管期間",
	verify_field_authrestore: "AuthRestore に保存",
	verify_field_panel: "認証メッセージ",
	verify_retention_value: "${dayCount} 日",
	verify_action_allow: "通過させてログに記録",
	verify_action_hold: "スタッフの判断まで保留",
	verify_action_kick: "キック",
	verify_action_ban: "BAN",
	verify_log_title_verified: "メンバーを認証しました",
	verify_log_title_alt: "サブアカウントの可能性",
	verify_log_title_evasion: "BAN 回避",
	verify_log_title_approved: "メンバーを認証しました（承認済み）",
	verify_log_member: "${member} (`${username}`, `${memberId}`)",
	verify_log_created: "アカウント作成",
	verify_log_outcome: "結果",
	verify_log_authrestore: "AuthRestore",
	verify_log_authrestore_saved: "保存済み",
	verify_log_matches: "同じ接続のアカウント",
	verify_log_banned: "BAN 済み",
	verify_log_more: "ほか ${accountCount} 件",
	verify_log_decided_by: "判断：${author}",
	verify_outcome_verified: "認証済み、ロール付与",
	verify_outcome_held: "保留中：スタッフの判断待ち",
	verify_outcome_kicked: "キック済み",
	verify_outcome_banned: "BAN 済み",
	verify_outcome_not_member: "サーバーにいません",
	verify_outcome_disabled: "認証はオフ",
	verify_outcome_bot: "ボット",
	verify_outcome_approved: "スタッフが承認",
	verify_outcome_kicked_by_staff: "スタッフがキック",
	verify_outcome_banned_by_staff: "スタッフが BAN",
	verify_button_approve: "承認",
	verify_button_kick: "キック",
	verify_button_ban: "BAN",
	verify_decide_forbidden:
		"${emoji_No} その権限がないか、このメンバーがあなたより上です。",
	verify_decide_failed:
		"${emoji_No} 実行できませんでした。私の権限とロールの位置を確認してください。",
	verify_reason_verified: "サブアカウント対策認証：認証済み",
	verify_reason_approved: "サブアカウント対策認証：スタッフが承認",
	verify_reason_alt: "サブアカウント対策認証：サブアカウント",
	verify_reason_evasion: "サブアカウント対策認証：BAN 回避",
	verify_approve_done: "${emoji_Yes} ${member} を承認し、認証しました。",
	verify_approve_unknown:
		"${emoji_No} このメンバーはこのサーバーで一度も認証していません。",
	verify_forget_done:
		"${emoji_Yes} 認証機能が保管していた ${member} のデータをすべて削除しました。",
	verify_forget_none: "${member} について保管しているデータはありません。",
	verify_info_title: "${username} の認証",
	verify_info_none:
		"${member} はこのサーバーで一度も認証していません（またはデータが削除されました）。",
	verify_info_status: "状態",
	verify_info_at: "最後の認証",
	verify_info_approved_by: "承認者",
	verify_info_no_match: "この接続を共有している他のアカウントはありません。",
	verify_status_verified: "認証済み",
	verify_status_alt: "サブアカウントの可能性",
	verify_status_evasion: "BAN 回避",
	verify_status_approved: "スタッフが承認",
	verify_log_title_network: "共有ネットワークからの認証",
	verify_log_network: "ネットワーク",
	verify_network_tor: "Tor",
	verify_network_vpn: "VPN",
	verify_network_relay: "iCloud Private Relay",
	verify_network_hosting: "ホスティング事業者（VPN またはプロキシ）",
	verify_outcome_vpn: "拒否：VPN またはプロキシ、オフにするよう依頼",
	verify_field_vpn: "VPN、Tor またはプロキシ",
	verify_action_refuse: "拒否（オフにするよう依頼）",
	verify_dm_approved_title: "認証されました",
	verify_dm_approved_desc:
		"**${guild}** のスタッフがあなたの認証を承認しました。サーバーにアクセスできるようになりました。",
	verify_dm_refused_title: "認証が拒否されました",
	verify_dm_kicked_desc:
		"**${guild}** のスタッフがあなたの認証を拒否し、サーバーからキックしました。",
	verify_dm_banned_desc:
		"**${guild}** のスタッフがあなたの認証を拒否し、サーバーからBANしました。",
	verify_dm_open: "サーバーを開く",
	verify_field_dm: "判断後にDM",
	verify_setup_authrestore_missing:
		"このサーバーではまだAuthRestoreが設定されていません。`/authrestore set` で作成してください。それまでは認証したメンバーは登録されません。",
	verify_authrestore_on: "はい：認証したメンバー全員が登録されます",
	verify_authrestore_not_setup:
		"オンですが、AuthRestoreが未設定です（`/authrestore set`）",
	verify_outcome_no_role: "認証済みですが、ロールを付与できませんでした",
	verify_role_missing:
		"認証済みロールが存在しません。`/verify panel` で別のロールを選んでください。",
	verify_role_permission:
		"**ロールの管理** 権限がないため、${role} を付与できません。",
	verify_role_position:
		"${role} が私の最上位ロールと同じか、それより上にあります。サーバー設定 › ロール で私のロールを上に移動してください。",
	verify_role_failed:
		"Discord が ${role} の付与を拒否しました。少し待ってからもう一度お試しください。",
	verify_role_then_approve:
		"修正後に **承認** を押すと、メンバーは再認証なしでロールを受け取れます。",
	verify_setup_same_role:
		"付与するロールと外すロールを同じにすることはできません。",
	verify_cfg_role_none: "未選択",
	verify_cfg_pick_role: "ロールを選択",
	verify_cfg_pick_channel: "チャンネルを選択",
	verify_cfg_expired:
		"パネルは終了しました。`/verify panel` をもう一度実行してください",
	verify_cfg_turn_on: "オンにする",
	verify_cfg_turn_off: "オフにする",
	verify_cfg_repost: "メッセージを再投稿",
	verify_cfg_open_page: "ページを開く",
	verify_cfg_saved: "保存しました。",
	verify_cfg_need_role: "先に認証済みロールを選んでください。",
	verify_cfg_log_title: "認証の設定",
	verify_cfg_log_desc: "${author} が変更：**${setting}**",
	verify_role_dangerous:
		"${role} にはモデレーター権限があります。認証したメンバー全員に付与されてしまいます。別のロールを選ぶか、その権限を外してください。",
	verify_cfg_help_role:
		"認証後にメンバーへ付与されます。私のロールより下にあり、モデレーター権限を持たない必要があります。",
	verify_cfg_help_remove_role:
		"認証後にメンバーから外されます（例：「未認証」ロール）。任意：不要なら空のままにしてください。",
	verify_cfg_help_log:
		"認証のたびにここへ投稿され、保留中のメンバーにはスタッフ用のボタンが付きます。不要なら空のままにしてください。",
	verify_cfg_help_panel:
		"**認証** ボタン付きメッセージのチャンネルです。選ぶとそこに投稿され、古いものは削除されます。",
	verify_cfg_help_alt:
		"サーバーの別アカウントと同じ接続を使うメンバーへの対応です。",
	verify_cfg_help_evasion:
		"BANされたアカウントと同じ接続を使うメンバーへの対応です。",
	verify_cfg_help_vpn:
		"VPN、Tor、プロキシ経由で認証するメンバーへの対応です。",
	verify_cfg_help_retention:
		"接続フィンガープリントの保管期間です。期間が過ぎると自動で削除されます。",
	verify_cfg_help_dm:
		"スタッフが承認・キック・BANしたとき、保留中のメンバーにDMを送るかどうかです。",
	verify_cfg_help_authrestore:
		"認証したメンバーはAuthRestoreにも登録され、サーバーが復帰させられます。先に `/authrestore set` で作成してください。",
	verify_pending_title: "判断待ちのメンバー",
	verify_pending_count:
		"スタッフ待ちで保留中のメンバー：${memberCount}人（新しい順）",
	verify_pending_empty: "${emoji_Yes} 判断待ちのメンバーはいません。",
	verify_pending_since: "${time}に保留",
	verify_pending_matches: "同じ接続のアカウント：${accountCount}",
	verify_pending_left: "サーバーを退出済み",
	verify_pending_pick: "判断するメンバーを選んでください",
	verify_pending_back: "一覧に戻る",
	verify_pending_expired:
		"一覧を閉じました：もう一度 `/verify pending` を実行してください",
	verify_hold_alt: "サブアカウントの可能性",
	verify_hold_evasion: "BAN 回避",
	verify_hold_role: "ロールを付与できませんでした",
	verify_hold_network: "共有ネットワーク（VPN、Tor、プロキシ）",
	verify_hold_action_failed: "自動キックまたは BAN に失敗しました",
	verify_info_held: "判断待ち",
	verify_info_held_value: "${reason}（${time}から）",
	verify_decide_role_above:
		"${emoji_No} ${role} があなたの最上位ロールと同じか、それより上にあるため、付与できません。",
	verify_decide_remove_role_above:
		"${emoji_No} ${role} があなたの最上位ロールと同じか、それより上にあるため、外せません。",
	verify_decide_left:
		"${emoji_No} このメンバーはサーバーを退出しました。判断することはもうありません。",
	verify_decide_not_held:
		"${emoji_No} このメンバーは判断待ちではありません。",
	verify_decide_already: "このメンバーはすでに判断済みです。",
	verify_decide_busy:
		"${emoji_No} 他の人がこのメンバーについて判断中です。少し待ってからもう一度お試しください。",
	verify_decide_log_title: "認証の判断",
	verify_decide_log_desc:
		"${author} が ${member} について判断しました：**${decision}**",
	verify_reason_network:
		"サブアカウント対策認証：共有ネットワーク（VPN、Tor、プロキシ）",
	verify_reason_refused: "サブアカウント対策認証：スタッフが拒否",
	verify_setup_no_log:
		"${emoji_Warning_Icon} ログチャンネルがありません。保留中のメンバーは `/verify pending` とダッシュボードで待っていますが、誰にも通知されません。",
	verify_setup_log_broken:
		"${emoji_Warning_Icon} ${channel} に投稿できません。チャンネルが削除されたか、閲覧・メッセージ送信・埋め込みリンクの権限がありません。保留中のメンバーは引き続き `/verify pending` で待っています。",

	// /authrestore ロール

	// /authrestore 設定
	rc_command_ok_dm:
		"# ${guildName} 用の AuthRestore コード\n```${secretCode}```",
	rc_command_dm_failed: "DMを送信しようとしましたが、ブロックされています :/",
	rc_command_dm_ok: "念のため、DMでもコードを送信しました！",
	rc_command_horizongw_down:
		"エラー: HorizonGatewayがダウンしている可能性があります",

	// /authrestore 削除
	rc_delete_config_not_found:
		"このサーバーでのモジュール設定が見つかりません！",
	rc_delete_command_ok:
		'${author}、"AuthRestore" ボタンを削除しました。メンバーはこのボタンから認証できなくなります。キーと認証済みのメンバーは残るので、`/authrestore force-join` で呼び戻すことはできます。',

	// /authrestore 取得

	// /authrestore 強制参加
	rc_forceJoin_embed_title: "AuthRestore - 強制参加",
	rc_forceJoin_ws_end_renew_msg:
		"# 注意\nこのコードは非常に重要です。他の誰にも公開しないでください。このコードを持っている人は、削除やメンバー追加ができてしまいます。安全な場所に保管してください。iHorizonは再発行しません:\n```${value2}```",

	// ミスカテゴリ
	// メディア操作

	// メディアクールダウン
	media_gen_cooldown: "メディア生成は`1分間 30秒`間をあける必要があります！",
	media_gen_error_args: "2つの有効な画像URLを提供してください。",

	// jp-JP.yml (Japanese - Japan)
	batch_ban_process:
		"🔄 ${guildCount}個のサーバーで${memberUsername}をBAN中...",
	batch_unban_process: "🔄 ${bannedMemberCount}人のメンバーのBAN解除中...",
	batch_unblacklist_process:
		"🔄 ${guildObjectCount}個のサーバーで${bannedMemberUsername}をブラックリストから削除中...",
	unbanall_undo_command_err:
		"再度BANするメンバーがいません。まずは全員のBAN解除コマンドを使用してください。",

	// -----------------------------/ \-----------------------------
	// 告白モジュールイベント
	confession_module_modal_title: "告白を送る",
	confession_module_modal_components1_label: "何を告白しますか？",
	confession_module_modal_components1_placeholder:
		"ここに告白を書いてください...",
	confession_module_modal_components2_label: "これはプライベートですか？",

	// Music Player Events
	even_mp_playerStart_tip:
		"> ${emoji_LastFM_Logo} iHorizon で `/lastfm` を使って音楽をスクロブルできること、知っていましたか？ ${emoji_Sunglass}",
	event_mp_audioTrackAdd:
		"${emoji_Player_Queue_Add} - ${trackTitle} をキューに追加しました！",
	event_mp_playerError: "接続に問題があります => ${errorMessage}",
	event_mp_error: "曲のキューに問題があります => ${errorMessage}",
	event_mp_emptyChannel:
		"${emoji_No} | 誰もボイスチャンネルにいないため、退出します...",
	event_mp_playerSkip:
		"${emoji_Music_Icon} - **${trackTitle}** をスキップしました！",
	event_mp_emptyQueue:
		"${emoji_Warning_Icon} - キューにはもう曲がありません！音楽を停止しました。",

	// Channel Create Events
	event_channel_create_message_embed_title: "正常にセットアップされました！",
	event_channel_create_message_embed_description:
		"ボットは完璧にセットアップされました。もう何もする必要はありません。\n\niHorizonに関連するすべてのモデレーションログがここに表示されます。",

	// Welcome Message Events
	event_welcomer_inviter:
		"{memberMention}（アカウント作成日：{accountCreationTimestamp}）がサーバーに参加しました。**{inviterUsername}** によって招待されました（**{invitesCount}**回の招待）。現在、{guildName} には{memberCount}人います",
	event_welcomer_default:
		"{memberMention}（アカウント作成日：{accountCreationTimestamp}）がサーバーに参加しました。現在、{guildName} には{memberCount}人います",
	event_welcomer_oauth:
		"{memberMention}（アカウント作成日：{accountCreationTimestamp}）が **iHorizon**（{inviterUsername}）経由で参加しました。現在、{guildName} には{memberCount}人います",
	welcomer_oauth_dashboard: "ダッシュボード",
	welcomer_oauth_authrestore: "AuthRestore",
	welcomer_oauth_verify: "認証",

	// Goodbye Message Events
	event_goodbye_inviter:
		"`{memberUsername}`（アカウント作成日：{accountCreationTimestamp}）がサーバーを退会しました。**{inviterUsername}** によって招待されました（**{invitesCount}**回の招待）。現在、{guildName} には{memberCount}人います",
	event_goodbye_default:
		"`{memberUsername}`（アカウント作成日：{accountCreationTimestamp}）がサーバーを退会しました。現在、{guildName} には{memberCount}人います",

	// XP Level Events
	event_xp_level_earn:
		"{memberMention} さん、レベルアップ (+1) おめでとうございます (現在のレベル: **{xpLevel}**)。",
	event_xp_level_additional_info:
		"\n-#  ${emoji_VC_OpenChat} このメッセージは煩わしいですか？`/ranks config`コマンドでレベリングシステムを無効にすることで、このメッセージを無効にできます",

	// Ticket Module Events:
	event_ticket_embed_description:
		"${userUsername}さん、チケットへようこそ！しばらくお待ちください。チケットを閉じる場合は、`/ticket close` を実行してください。",
	event_ticket_add_member:
		"${author}, あなたはチケット ${channel} に**追加**しました：${addedMembers}！",
	event_ticket_del_member:
		"${author}, あなたはチケット ${channel} から**削除**しました：${removedMembers}！",
	event_ticket_button_name: "チケットを作成する",
	event_ticket_category_awaiting_response:
		"カテゴリは何ですか [${emoji}] >> ${name}",
	event_ticket_reason_awaiting_response:
		"${author} ユーザーはチケットを作成する前に理由を入力する必要がありますか？",
	event_ticket_create_reason_modal_title: "チケットの理由は何ですか？",
	event_ticket_create_reason_modal_fields_1_label: "チケットの理由",
	event_ticket_reason_embed_desc: "# チケットの理由\n`${reason}`",

	// interactionCreateイベント：
	iC_event_cooldown: "クールダウン、コマンド間に少し待ってください！",
	iC_event_connection_error: "接続エラー！",

	// Cooldown
	Msg_cooldown:
		"「コマンドを実行する前に、一秒待っていただけますか？お願いします。」",

	// チケットモジュール
	ticket_module_button_delete: "チケットを削除",
	ticket_module_button_transcript: "チケットの記録",
	ticket_module_button_addmember: "メンバーを追加",
	ticket_module_button_removemember: "メンバーを削除",
	ticket_module_add_question:
		"チケットに追加したいユーザーは誰ですか？（ユーザーIDを指定してください）！",
	ticket_module_remove_question:
		"チケットから削除したいユーザーは誰ですか？（ユーザーIDを指定してください）！",
	ticket_transcript_failed_to_send:
		"ファイルをプライベートメッセージで送信しようとしましたが、あなたはDMをブロックしています :/",

	// サーバーログ
	event_srvLogs_banAdd_description:
		"<@${executorId}> **が<@${targetId}>をBANしました**",
	event_srvLogs_banAdd_fields_name: "理由",
	event_srvLogs_banAdd_fields_value: "`{reason}`",
	event_srvLogs_banRemove_description:
		"<@${executorId}> **が${targetUsername}のBANを解除しました**",
	event_srvLogs_guildMemberRemove_description:
		"<@${executorId}> **が<@${targetId}>をキックしました**",
	event_srvLogs_guildMemberUpdate_description:
		"📤 <@${executorId}> **が${oldMemberUserUsername}から${removedRoles}役職を削除しました**",
	event_srvLogs_guildMemberUpdate_2_description:
		"📥 <@${executorId}> **が${oldMemberUserUsername}に${addedRoles}役職を追加しました**",
	event_srvLogs_messageDelete_description:
		"**<#${messageChannelId}>でメッセージが削除されました**\n${messageContent}",
	event_srvLogs_messageUpdate_description:
		"**<#${oldMessageChannelId}>**[でメッセ](xxx)**ージが編集されました**",
	event_srvLogs_messageUpdate_footer_1: "編集前",
	event_srvLogs_messageUpdate_footer_2: "編集後",
	event_srvLogs_voiceStateUpdate_description:
		"📤 <@${targetUserId}> **が<#${OchannelID}>チャンネルから退出しました**",
	event_srvLogs_voiceStateUpdate_2_description:
		"📥 <@${targetUserId}> **が<#${channelID}>チャンネルに参加しました**",
	event_srvLogs_voiceStateUpdate_3_description:
		"<@${targetUserId}> **が<#${channelID}>チャンネルでヘッドセットをミュートしました**",
	event_srvLogs_voiceStateUpdate_4_description:
		"<@${targetUserId}> **が<#${channelID}>チャンネルでヘッドセットのミュートを解除しました**",
	event_srvLogs_voiceStateUpdate_5_description:
		"<@${targetUserId}> **が<#${channelID}>チャンネルで自身をミュートしました**",
	event_srvLogs_voiceStateUpdate_6_description:
		"<@${targetUserId}> **が<#${channelID}>チャンネルで自身のミュートを解除しました**",
	event_srvLogs_channelUpdate_disabled_for:
		"-    ❌ ${perm} は ${target} で無効化されました\n",
	event_srvLogs_channelUpdate_enabled_for:
		"-    ✅ ${perm} は ${target} で有効化されました\n",
	event_srvLogs_channelUpdate_allowed_for:
		"-    ✅ ${perm} は ${target} に許可されました\n",
	event_srvLogs_channelUpdate_unallowed_for:
		"-    ❌ ${perm} は ${target} に拒否されました\n",
	event_srvLogs_channelUpdate_field_name: "🎫 名前: ${newChannelName}\n",
	event_srvLogs_channelUpdate_perm_added: "🛡 ${target} に追加された権限:\n",
	event_srvLogs_channelUpdate_embed_desc: "${newChannel} が更新されました",

	// ランクアップイベント
	event_rank_role:
		"<@${messageAuthorId}>さん、あなたは今、役職 <@&${id}> を持っています",

	// 提案イベント
	event_suggestion_too_short:
		"<@${authorId}>、提案は5語以上で入力してください。メッセージは10秒後に削除されます。書き直す場合はコピーしてください。",
	event_suggestion_embed_author: "${messageAuthorUsername} からの新しい提案",

	// セキュリティイベント
	event_security_title: "${guild}へようこそ！",
	event_security:
		"${member}さん、このメッセージに表示されているCAPTCHAを入力してください。",
	event_security_expiry:
		"{emoji} 自動キック ${timestamp}（残り **${attempts}** 回の試行）。",
	event_security_footer:
		"数秒しかかからず、コミュニティの安全維持に役立ちます。",
	event_security_kick_reason: "セキュリティ認証に失敗しました",

	// チケットイベント
	event_ticket_whenCreated_msg:
		"${author}さん、チケットが作成されました。 <#${channelId}> をご覧ください！",
	event_ticket_logsChannel_onCreation_embed_title:
		"チケットログ - パネルの作成",
	event_ticket_logsChannel_onCreation_embed_desc:
		"チケットパネル`${name}`が${interaction}に作成されました！",
	event_ticket_logsChannel_onCreationChannel_embed_title:
		"チケットログ - チケットの作成",
	event_ticket_logsChannel_onCreationChannel_embed_desc:
		"チケットが作成されました：${author} (<#${channelId}>)！",
	event_ticket_logsChannel_onClose_embed_title:
		"チケットログ - チケットのクローズ",
	event_ticket_logsChannel_onClose_embed_desc:
		"チケットは${author}によって閉じられました（<#${channelId}>）！",
	event_ticket_logsChannel_onRemoveMember_embed_title:
		"チケットログ - チケットからメンバーを削除",
	event_ticket_logsChannel_onRemoveMember_embed_desc:
		"${author}によってチケットから${member}が削除されました（<#${channelId}>）！",
	event_ticket_logsChannel_onAddMember_embed_title:
		"チケットログ - チケットにメンバーを追加",
	event_ticket_logsChannel_onAddMember_embed_desc:
		"${author}によってチケットに${member}が追加されました（<#${channelId}>）！",
	event_ticket_logsChannel_onReopen_embed_title:
		"チケットログ - チケットの再オープン",
	event_ticket_logsChannel_onReopen_embed_desc:
		"${author}さんがチケットを再オープンしました（<#${channelId}>）！",
	event_ticket_logsChannel_onDelete_embed_title:
		"チケットログ - チケットの削除",
	event_ticket_logsChannel_onDelete_embed_desc:
		"${author}さんがチケットを削除しました（#${channelName}）！",
	event_ticket_logsChannel_onLeave_embed_desc:
		"${author} がサーバーを退出したため、チケット (#${channelName}) を閉じて削除しました。トランスクリプトを添付しています。",
	event_ticket_logsChannel_onAddMember2_embed_title:
		"チケットログ - チケットのメンバーの追加/削除",
	event_ticket_logsChannel_onAddMember2_embed_desc:
		"${author}さん\n削除されたメンバー：${removedMembers}。\n追加されたメンバー：${addedMembers}。\nチケット（${channel}）にいます！",
	event_ticket_already_opened:
		"あらら、既にチケットが開いています (<#${channelId}>)！新しいチケットを作成する前に閉じてください。",

	// ギブアウェイイベント
	event_gw_reroll_win_msg:
		"おめでとうございます、${winners}さん！ **${prize}** を獲得しました！",
	event_gw_reroll_cannot_win_msg:
		"有効な応募者がいないため、受賞者を決定できませんでした！",
	event_gw_finnish_msg:
		"おめでとうございます、${winners}さん！ **${prize}** を獲得しました！",
	event_gw_finnish_cannot_msg:
		"有効な応募者がいないため、受賞者を決定できませんでした！",
	event_gw_finnish_button_title: "ギブアウェイ終了",
	event_gw_entries_button_title: "参加者一覧",
	event_gw_removeentries_msg:
		"${author}さん、このギブアウェイから退出しました！",
	event_gw_leave_button_placeholder: "ギブアウェイを退出",
	event_gw_confirm_leave_msg:
		"${author}、このギブアウェイを退出してもよろしいですか？",
	event_gw_embed_desc:
		"終了: ${end_string} (${end_string2})\n主催者: <@${hostedBy}>\n参加数: **${entries}**\n当選者: **${winners_amount}**",
	event_gw_ended_embed_desc:
		"終了: ${time1} (${time2})\n主催者: <@${hostedBy}>\nエントリー **${entrieCount}**\n勝者: ${winners}",
	event_gw_entries_words: "参加数",
	event_gw_ended_word:
		"終了: ${ended} (${time2})\n主催者: <@${hostedBy}>\n参加数 **${entries}**\n当選者: ${winners}",
	event_gw_break_req:
		"${emoji_No} このプレゼントに参加するための必要条件を満たしていません。\nタイプ: `${requirementType}`\n値: `${requirementValue}`",

	// ブーストログイベント
	event_boostlog_add:
		"<@${newMemberUserId}> **がサーバーをブーストしました**！（合計**${boostCount}**ブースト）",
	event_boostlog_sub:
		"<@${newMemberUserId}> **がサーバーからブーストを解除しました**！（合計**${boostCount}**ブースト）",

	// 経済モジュール
	economy_disable_msg:
		"<@${authorId}>、このギルドの `経済モジュール` は**無効**になっています。もう経済モジュールは使えません！",

	// Permission Event
	event_permission_wrong:
		"${author}、このコマンドを使用する権限がありません！必要な権限：${neededPerm}",

	// TempVoiceモジュール
	// すべてのコンポーネント、グローバル変数...

	// グローバル変数

	temporary_voice_title_embec: "## 一時ボイスチャンネルの変更点",
	temporary_voice_unblocked_member: "ブロック解除されたメンバー",
	temporary_voice_blocked_mmeber: "ブロックされたメンバー",
	temporary_voice_no_one: "誰もいない",
	temporary_voice_new_member: "新しい所有者",
	temporary_voice_old_member: "古い所有者",
	temporary_voice_modal_title: "iHorizonのボイスダッシュボード",
	temporary_voice_new_userlimit: "新しいユーザー制限",
	temporary_voice_new_name: "新しい名前",
	temporary_voice_new_region: "新しい地域",
	temporary_voice_untrusted_member: "信頼されていないメンバー",
	temporary_voice_trusted_member: "信頼されたメンバー",

	// ボタン
	temporary_voice_block_button_menu_placeholder:
		"選択したユーザーは参加できません",

	temporary_voice_delete_button_desc_embed:
		"## チャンネル削除\nチャンネルが正常に削除されました！",

	temporary_voice_limit_button_menu_label:
		"チャンネルのユーザー制限は何ですか？",
	temporary_voice_limit_button_not_integer:
		"${emoji_No} | 入力が数字ではありません",

	temporary_voice_name_button_menu_label: "チャンネルの名前は何ですか？",

	temporary_voice_privacy_menu_placeholder:
		"プライバシーオプションを選択してください",
	temporary_voice_privacy_menu_lock_label: "チャンネルをロックする",
	temporary_voice_privacy_menu_lock_desc:
		"信頼されたユーザーのみがボイスチャンネルに参加できます",
	temporary_voice_privacy_menu_unlock_label: "チャンネルのロック解除",
	temporary_voice_privacy_menu_unlock_desc:
		"誰もがボイスチャンネルに参加できます",
	temporary_voice_privacy_menu_invisible_label: "不可視",
	temporary_voice_privacy_menu_invisible_desc:
		"信頼されたユーザーのみがボイスチャンネルを表示できます",
	temporary_voice_privacy_menu_visible_label: "可視",
	temporary_voice_privacy_menu_visible_desc:
		"誰もがボイスチャンネルを表示できます",
	temporary_voice_privacy_menu_closechat_label: "チャットを閉じる",
	temporary_voice_privacy_menu_closechat_desc:
		"信頼されたユーザーのみがチャットでテキストを送信できます",
	temporary_voice_privacy_menu_openchat_label: "チャットを開く",
	temporary_voice_privacy_menu_openchat_desc:
		"誰もがチャットでテキストを送信できます",

	temporary_voice_region_menu_placeholder: "地域を選択してください",

	temporary_voice_transfer_menu_placeholder:
		"ボイスチャンネルの移動先を選択したユーザー",

	temporary_voice_transfer_trust_placeholder:
		"選択したユーザーは参加するために信頼されます",

	temporary_voice_transfer_unblocked_placeholder:
		"選択したユーザーは参加できるようになります",

	temporary_voice_transfer_untrust_placeholder:
		"選択したユーザーは参加するために信頼されません",

	temporary_voice_channel_name: "{nickname}のチャンネル",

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
	tempvoice_cfg_remove_hub: "作成チャンネルを解除",
	tempvoice_cfg_saved: "TempVoice settings saved!",
	tempvoice_cfg_expired: "Configuration panel expired. Run /tempvoice again.",
	tempvoice_cfg_modal_title: "Set the channel name",
	tempvoice_cfg_modal_label: "Name | Variable: {Username}",
	// 保護モジュール
	// イベントメッセージ

	protection_avoid_channel_delete:
		"**保護モードオン**\n<@${channelGuildOwnerId}>, チャンネルが再作成されました, <@${executorId}> がチャンネルを削除しようとしました!",
	protection_blockbot_embed_title: "⚠️ ${memberGuildName}で危険 ⚠️",
	protection_blockbot_embed_desc:
		"# ボット追加警告\n誰かがDiscordボットを追加しようとしました。",
	var_target_bot: "対象ボット",
	var_not_detected: "検出されませんでした",

	// アンチスパムモジュール
	// イベントメッセージ

	// 基本的な警告メッセージ
	antispam_base_warn_message:
		"警告 ${mentionedMembers}、あなたはスパム行為をしており、罰せられる可能性があります。",

	// 処罰の種類に基づいた追加の警告メッセージ
	antispam_more_ban_msg: " 続行すると、サーバーから追放されます。",
	antispam_more_mute_msg: " 続行すると、ミュートされます。",
	antispam_more_kick_msg: " 続行すると、サーバーからキックされます。",

	// AntiSpamのログを埋め込む
	antispam_log_embed_title: "[AntiSpam] 新しい ${actionType}",
	antispam_log_embed_desc: "${bot} が **${actionType}** ${user} を行いました",

	// ハイブリッドコマンド
	// イベントメッセージ

	hybridcommands_global_prefix_mention: "`@Ping-Me`",
	hybridcommands_global_prefix_cleaned_mention: "@Ping-Me ",
	hybridcommands_args_error_embed_desc:
		'```ts\nコマンド名: ${currentCommandName}\n```\n```cs\n${botPrefix}${fullNameCommand} ${argsString}\n${errorPosition}\n引数 "${wrongArgumentName}" の送信中にエラーが発生しました。\n```',
	hybridcommands_embed_help_title: "${commandName} ヘルプ埋め込み",
	hybridcommands_embed_help_fields_value:
		"**エイリアス:** ${aliases}\n**使用法:** ${use}",
	hybridcommands_embed_footer_text:
		"［...］内のオプションは必須で、<...>内のオプションは任意です。\n詳しくは、コマンド: ${botPrefix}help [command] を使用してください。",

	ping_bot_show_info_msg:
		"こんにちは ${messageAuthor}、私は `Slash Command` (${emoji_Slash_Bot_Badge}) で100%使用可能で、プレフィックスコマンドで85%以上使用可能です。このサーバーのプレフィックスは `${prefix}` です！",
	ping_bot_show_info_msg_about_change_prefix:
		"\n-# ${emoji_VC_OpenChat} プレフィックスが気に入らない？ **`/guildconfig bot prefix`** を使って変更してね！",

	// Mention assistant ("@iHorizon <question>", src/core/modules/mentionAssistant.ts)
	ai_intro_title: "iHorizon について何でも聞いてください",
	ai_intro_text:
		"iHorizon のドキュメント（コマンド、モジュール、ダッシュボード）をもとに答えます。メッセージの最初で私をメンションすると、ここで英語かフランス語で返信します。",
	ai_intro_examples:
		"**例：**\n> ${botMention} チケットパネルはどうやって作りますか？\n> ${botMention} サーバーをレイドから守るには？",
	ai_intro_footer:
		"回答は AI が作成しており、誤りを含む場合があります。最終的にはドキュメントが正しい情報です。質問はアシスタント改善のため 90 日間保存されます（[プライバシー](https://bot.ihorizon.org/policy#assistant)）。",
	ai_mention_disclaimer:
		"iHorizon の AI アシスタントによる回答です。間違っている可能性があります。質問は改善のため 90 日間保存されます（[プライバシー](https://bot.ihorizon.org/policy#assistant)）。",
	ai_mention_sources: "出典: ${sources}",
	ai_mention_too_long:
		"質問が長すぎます。アシスタントへの質問は ${maxCount} 文字までです。",
	ai_mention_invalid:
		"アシスタントがこの質問を読み取れませんでした。1〜2文で言い換えてみてね。",
	ai_mention_daily_limit:
		"今日アシスタントに質問できる回数を使い切りました。${resetTime}にまた質問できます。",
	ai_mention_slow_down:
		"ちょっと待ってね。アシスタントへの質問は ${minuteCount} 分ごとに ${questionCount} 件までです。${resetTime}にまた質問できます。",
	ai_mention_one_at_a_time:
		"まだ前の質問に回答中です。回答を待ってから次の質問をしてね。",
	ai_mention_busy:
		"アシスタントは今、質問が多すぎて対応できません。1分後にもう一度試してね。",
	ai_mention_unavailable:
		"アシスタントは現在利用できません。しばらくしてからもう一度試してね。",

	// 通知モジュール
	notifier_on_new_media_default_message:
		"@everyone **[{artistAuthor}](<{artistLink}>)** が新しい動画を公開しました [ここをクリック]({mediaURL})",
	notifier_on_new_media_default_button_label: "チェックする！",
	notifier_generateAuthorsEmbed_embed_desc:
		"これはすべてのストリーマー/ユーチューバーのリストです:\n",
	notifier_generateAuthorsEmbed_embed_title:
		"サーバー内のすべてのストリーマー/ユーチューバー",
	notifier_generateConfigurationEmbed_embed_title: "通知モジュールの設定",
	notifier_generateConfigurationEmbed_embed_fields_1_name: "通知チャンネル",
	notifier_generateConfigurationEmbed_embed_fields_2_name: "通知メッセージ",

	// ButtonReaction
	buttonreaction_role_doesnt_exit:
		"私のデータベースにある役割は、サーバーにはもう存在しません！",
	buttonreaction_role_too_high:
		"役割が高すぎるため、役割を与えたり削除したりできません。権限を変更する必要があります！",
	buttonreaction_role_add: "あなたは今、${role} の役割を持っています :tada:",
	buttonreaction_role_remove: "${role} の役割はもうありません ✅",
	rolepanel_setup_embed_title: "ロールパネル設定",
	rolepanel_setup_embed_desc:
		"${member} に追加または削除するロールを選択してください。${member} が選択したロールを既に持っている場合、そのロールは削除されます。許可されていないロールは無視されます。",
	rolepanel_setup_embed_roles_field: "許可されたロール",
	rolepanel_setup_embed_refused_field: "拒否されたロール",
	rolepanel_setup_select_placeholder: "提供するロールを選択",
	rolepanel_setup_apply_button: "パネルを作成",
	rolepanel_setup_no_roles: "有効なロールが選択されていません。",
	rolepanel_setup_saved: "ロールパネルを送信しました。",
	rolepanel_panel_embed_title: "ロールパネル",
	rolepanel_panel_embed_desc:
		"プロフィールに追加または削除するロールを選択してください。",
	rolepanel_panel_select_placeholder: "ロールを選択",
	rolepanel_role_managed_or_everyone: "システムロールまたは @everyone",
	rolepanel_role_too_high_bot: "ボットより高いロール",
	rolepanel_role_too_high_user: "あなたより高いロール",
	rolepanel_role_missing_permissions: "不足している権限: ${permissions}",
	rolepanel_logs_embed_title_create: "ロールパネルログ",
	rolepanel_logs_embed_desc_create:
		"<@${authorId}> がロールパネル (${messageId}) を作成しました: ${roles}",
	rolepanel_logs_embed_title_apply: "ロールパネル使用ログ",
	rolepanel_logs_embed_desc_apply:
		"<@${authorId}> がパネルで <@${memberId}> のロールを変更しました。追加: ${addedRoles} | 削除: ${removedRoles}",

	// AuthRestore HTML
	rc_total_membres: "認証済みメンバー",
	rc_total_key_used_count: "キーの使用回数",
	rc_recent_locales_distribution: "言語",
	rc_recent_verifications: "最近の認証",
	rc_registration_over_time: "30日間の認証",

	// 画像専用モジュール
	piconly_module_punish_msg:
		"${messageAuthor}、画像専用チャンネルで画像なしのメッセージを多く送信したため、10分間タイムアウトされました。",
	piconly_module_warn_msg:
		"${messageAuthor}、このチャンネルは画像を含むメッセージのみを受け付けます（対応フォーマット：JPG、PNG、GIF、WEBP、BMP、TIFF）。警告 ${userWarningCount}/${threshold}",
	piconly_module_timeout_reason:
		"画像専用チャンネルでの画像なしメッセージのスパム",

	// Nick Kicker Event
	event_nick_kicker_kick_reason:
		"ユーザー名に禁止された単語があります - ニックネームキッカー",
	event_nick_kicker_kick_msg:
		"サーバー `${memberGuildName}` において、あなたのユーザー名に禁止された単語が含まれています。サーバーからキックされました。",

	// プロフィール画像モジュール
	pfps_embed_user_title: "${username}の**ユーザー**アバター",
	pfps_embed_guild_title: "${username}の**サーバー**アバター",
	pfps_download_user_button: "ユーザーアバターをダウンロード",
	pfps_download_guild_button: "サーバーアバターをダウンロード",
	// -----------------------------\ /-----------------------------

	// AddRoleReact Command
	addrolereact_role_not_found: "役割が見つかりません。",
	addrolereact_cannot_check_permissions:
		"役割をチェックする権限がありません。",
	addrolereact_role_too_high: "役割を追加する権限がありません。",
	addrolereact_must_be_text_channel:
		"このコマンドはテキストチャンネルで実行する必要があります。",
	addrolereact_message_not_found: "メッセージが見つかりません。",
	addrolereact_no_reactions: "このメッセージにはリアクションがありません。",
	addrolereact_adding_role: "役割 {role} を追加中...",
	addrolereact_adding_role_progress:
		"役割 {role} を {count} 人のユーザーに追加中...",
	addrolereact_role_added:
		"役割 {role} を追加しました。{count} 人のユーザーが役割を受け取りました。",
	addrolereact_error: "コマンドの実行中にエラーが発生しました。",

	// チャンネル非表示/表示コマンド
	channel_hide_in_progress: "現在のチャンネルを非表示にしています...",
	channel_hide_success: "チャンネルが@everyoneから非表示になりました",
	channel_hide_already_hidden:
		"このチャンネルは既に@everyoneから非表示になっています",
	channel_unhide_in_progress: "現在のチャンネルを表示しています...",
	channel_unhide_success: "チャンネルが@everyoneに表示されるようになりました",
	channel_unhide_already_visible:
		"このチャンネルは既に@everyoneに表示されています",
	channel_hideall_in_progress: "すべてのチャンネルを非表示にしています...",
	channel_hideall_success:
		"**非表示完了！**\n**統計:**\n• **{hiddenCount}** チャンネルが非表示になりました\n• **{errorCount}** エラーが発生しました",
	channel_hideall_error: "チャンネルの非表示中にエラーが発生しました。",
	channel_unhideall_in_progress: "すべてのチャンネルを表示しています...",
	channel_unhideall_success:
		"**表示完了！**\n**統計:**\n• **{unhiddenCount}** チャンネルが表示されました\n• **{errorCount}** エラーが発生しました",
	channel_unhideall_error: "チャンネルの表示中にエラーが発生しました。",

	// jp-JP.yml (Japanese - Japan)
	new_guild_embed_title: [
		"あなたのサーバーへようこそ！🎉",
		"こんにちは、Discord仲間たち！👋",
		"iHorizonがチャットに参加しました！💬",
		"鳥だ、飛行機だ、いや、iHorizonだ！🦸‍♂",
		"iHorizonを温かく迎えましょう！🔥",
		"新しい冒険が始まります！🚀",
		"素晴らしいメンバーが到着しました！✨"
	],
	guild_create_btn_website: "iHorizonウェブサイト",
	guild_create_btn_repos: "iHorizonリポジトリ",
	guild_create_btn_support: "サポートサーバー",
	guild_create_btn_docs: "iHorizonドキュメント",
	welcome_server_intro:
		"招待ありがとうございます！**iHorizon** です。モデレーション、チケット、音楽、保護、ログなどを、**無料**で**オープンソース**のひとつのボットで。",
	welcome_lang_title: "言語",
	welcome_lang_text:
		"このサーバーでは {language} で話します（サーバーの地域から選択）。\n変更するには、管理者が {command} を使ってください。パネルから {count} の言語を選べます。",
	welcome_start_title: "はじめに",
	welcome_start_help: "{command} ですべてのコマンドをカテゴリ別に表示",
	welcome_start_dashboard:
		"[ダッシュボード]({url}) でブラウザからすべて設定できます",
	welcome_start_support: "質問や不具合は [サポートサーバー]({url}) へどうぞ",
	welcome_footer: "2020 年から無料・オープンソース · bot.ihorizon.org",
	welcome_dm_title: "iHorizon を追加していただきありがとうございます！",
	welcome_dm_intro:
		"iHorizon が {guild} に参加しました。はじめるために必要なことをまとめました。",
	welcome_dm_outro:
		"> *無料のボットでも、有料のボット以上のことができる。*\nそれが iHorizon。2020 年から情熱ある人たちが支えるコミュニティとプロジェクトです。ようこそ！",
	welcome_btn_dashboard: "ダッシュボード",
	bot_server_bio:
		"{wink_emoji} **iHorizon Discord Bot** **`+{count} コマンド`**\n> *« 2022年から人々によって作られ、あなたのコミュニティのために。 »*\n**https://bot.ihorizon.org**",
	guild_leave_data_clear_notice_title: "iHorizonが${guildName}を退出しました",
	guild_leave_data_clear_notice_description:
		"えーん、悲しいです。`${guildName}`からボットをキックしました。iHorizonがそれまでに戻らない場合、サーバーデータは${deleteAt}に削除されます。",
	guild_leave_data_clear_notice_message:
		"えーん、悲しいです。`${guildName}`からiHorizonをキックしました。データは${deleteAt}に削除されます。",
	guild_leave_data_clear_cancelled_title:
		"iHorizonが${guildName}に戻りました",
	guild_leave_data_clear_cancelled_description:
		"やったー、`${guildName}`にiHorizonを戻してくれてありがとうございます。予定されていたデータ削除はキャンセルされました。",
	guild_leave_data_clear_cancelled_message:
		"やったー、`${guildName}`にiHorizonを戻してくれてありがとうございます。サーバーデータは安全です。",

	// Confession Event
	confession_embed_logs_title: "新しい告白",
	confession_channel_button_name: "匿名で返信",
	confession_1_embed_log_title: "告白への新しい返信",

	// Context Menu Interaction
	global_unknown_message: "メッセージが見つかりません。",
	global_error: "❌ エラー",
	global_not_atc: "選択したメッセージには添付ファイルがありません。",
	global_not_valid_atc:
		"選択した添付ファイルは有効な音声ファイルではありません。",
	global_too_heavy_file:
		"生成された MP4 ファイルが大きすぎます (${fileSize} MB)。Discord の上限は 25 MB です。",
	global_convert_ok: "✅ 変換成功",
	global_convert_ok_desc:
		"音声ファイルが MP4 に変換されました (${fileSize} MB)。",

	// Economy logs titles
	economy_logs_add_money_title: "経済ログ - お金の追加",
	economy_logs_remove_money_title: "経済ログ - お金の削除",
	economy_logs_boost_role_title: "経済ログ - ロールブースト",
	economy_logs_config_title: "経済ログ - モジュール設定",
	economy_logs_role_add_title: "経済ログ - ショップにロールを追加",
	economy_logs_role_remove_title: "経済ログ - ショップからロールを削除",
	economy_logs_pay_title: "経済ログ - 支払い",
	economy_logs_rob_title: "経済ログ - 強奪",
	economy_logs_set_cooldown_title: "経済ログ - クールダウン設定",
	economy_logs_set_money_title: "経済ログ - 金額設定",
	economy_logs_withdraw_title: "経済ログ - 引き出し",
	economy_logs_deposit_title: "経済ログ - 預け入れ",

	// Economy logs descriptions
	economy_logs_add_money_desc:
		"{author} が {target} に `{amount}$` {coin} を追加しました",
	economy_logs_remove_money_desc:
		"{author} が {target} から `{amount}$` {coin} を削除しました",
	economy_logs_boost_role_desc:
		"{author} がロール {role} のブーストを設定しました。現在のブースト: `x{amount}`",
	economy_logs_config_desc: "{author} が経済モジュールを{state}しました",
	economy_logs_role_add_desc:
		"{author} がロール {role} をショップに追加しました。価格: `{amount}$`",
	economy_logs_role_remove_desc:
		"{author} がロール {role} をショップから削除しました。",
	economy_logs_pay_desc: "{author} が {target} に `{amount}$` を送信しました",
	economy_logs_rob_desc: "{author} が {target} から `{amount}$` を奪いました",
	economy_logs_set_cooldown_desc:
		"{author} が `{type}` のクールダウンを **{time}** に設定しました",
	economy_logs_set_money_desc:
		"{author} が `{type}` の金額を **{money}** に設定しました",
	economy_logs_withdraw_desc:
		"{author} が銀行から **${money}** を引き出しました",
	economy_logs_deposit_desc: "{author} が銀行に **${money}** を預けました",

	// Generic vars
	var_on: "有効",
	var_off: "無効",
	global_command_cooldown_msg:
		"${emoji} **`${ctxCommandPath}`** の使用間隔を **${time}** 待つ必要があります",

	counter_error_too_much_u:
		"<@${messageAuthorId}> は **${number}** で間違えました！！ 次の数字は **1** です。**連続して数えることはできません。**",
	counter_error_syntaxic:
		"<@${messageAuthorId}> が間違えました！！ 次の数字は **1** です。",

	global_blacklist_msg_to_send:
		"あなたのアカウントが iHorizon のグローバルブラックリストに登録されているため、このサーバーから自動的にBANされました。\n\n理由: `${reason}`\n\n利用規約の第3条に基づき、iHorizon を使用しているサーバーは、このグローバルブラックリストに関連する制裁をボットが自動的に適用することに同意しています。\n\nもしこれが誤りだと思われる場合、またはこの決定に異議を申し立てたい場合は、こちらからアピールできます:\nAppeal: <https://bot.ihorizon.org/appeal>\n\n利用規約: <https://bot.ihorizon.org/tos>",
	global_blacklist_reason:
		"iHorizon プロジェクト処分 - ブラックリスト | 理由: ${reason}",
	server_blacklist_msg_to_send:
		"このサーバーのブラックリストに登録されているため、あなたはBANされました。\n理由: `${data2Reason}`",
	server_blacklist_reason: "ブラックリスト | 理由: ${data2Reason}",
	help_sticky_fields: "Sticky",
	help_sticky_dsc:
		"> *自動再投稿で重要なメッセージをチャンネル内で常に見える状態に保ちます。*",
	sticky_channel_command_error:
		"${emoji_No} | ${author}、有効なテキストチャンネルが見つかりませんでした。",
	sticky_text_command_missing_message:
		"${emoji_No} | ${author}、sticky メッセージを指定する必要があります。",
	sticky_text_command_work:
		"${emoji_Yes} | ${author}、テキストの sticky メッセージが ${channel} で有効になりました。",
	sticky_embed_command_embed_not_found:
		"${emoji_No} | ${author}、embed `${embed_id}` が見つかりませんでした。",
	sticky_embed_command_work:
		"${emoji_Yes} | ${author}、sticky embed `${embed_id}` が ${channel} で有効になりました。",
	sticky_disable_command_not_found:
		"${emoji_No} | ${author}、${channel} には sticky メッセージが設定されていません。",
	sticky_disable_command_work:
		"${emoji_Yes} | ${author}、${channel} の sticky メッセージを無効にしました。",
	sticky_refresh_command_not_found:
		"${emoji_No} | ${author}、${channel} には sticky メッセージが設定されていません。",
	sticky_refresh_command_missing_embed:
		"${emoji_No} | ${author}、${channel} の sticky メッセージは、もう存在しない embed を参照しています。",
	sticky_refresh_command_missing_permissions:
		"${emoji_No} | ${author}、${channel} に sticky メッセージを再投稿できません。権限を確認してください。",
	sticky_refresh_command_work:
		"${emoji_Yes} | ${author}、sticky メッセージを ${channel} に再投稿しました。",
	sticky_show_command_not_found:
		"${emoji_No} | ${author}、${channel} には sticky メッセージが設定されていません。",
	sticky_show_embed_title: "Sticky メッセージ設定",
	sticky_show_embed_fields_channel: "チャンネル",
	sticky_show_embed_fields_type: "種類",
	sticky_show_embed_fields_status: "状態",
	sticky_show_embed_fields_message: "メッセージ",
	sticky_show_embed_fields_embed: "Embed ID",
	sticky_show_embed_fields_last_message: "最後の sticky メッセージ ID",
	sticky_list_embed_title: "Sticky チャンネル",
	sticky_list_embed_desc_empty:
		"このサーバーには sticky チャンネルが設定されていません。",
	sticky_list_embed_desc_line_text: "${channel} - テキスト sticky",
	sticky_list_embed_desc_line_embed:
		"${channel} - Embed sticky (`${embed_id}`)",
	sticky_list_embed_desc_line_text_embed:
		"${channel} - テキスト + embed sticky (`${embed_id}`)",
	sticky_var_text: "テキスト",
	sticky_var_embed: "Embed",
	sticky_var_text_embed: "テキスト + embed",
	sticky_var_enabled: "有効",
	sticky_var_disabled: "無効",
	sticky_var_none: "なし",

	// /honeypot config
	honeypot_config_not_allowed:
		"Honeypot を設定するには、管理者であるか allowlist に入っている必要があります。",
	honeypot_config_embed_title: "Honeypot 設定",
	honeypot_config_embed_desc:
		"トラップチャンネル、ログチャンネル、そして *Honeypot* チャンネルで誰かがメッセージの送信を開始したときに使う自動アクションを設定します。",
	honeypot_config_embed_field_status: "状態",
	honeypot_config_embed_field_trap_channel: "トラップチャンネル",
	honeypot_config_embed_field_logs_channel: "ログチャンネル",
	honeypot_config_embed_field_action: "アクション",
	honeypot_config_embed_field_message: "送信済みメッセージ",
	honeypot_config_embed_field_notes: "注意",
	honeypot_config_embed_field_credit: "クレジット",
	honeypot_config_notes_value:
		"- **iHorizon ロールをすべてのメンバーロールより上に配置してください。**\n- **自動作成された Honeypot チャンネルはサーバーの一番上へ移動されます。**\n- **Honeypot チャンネルは名前を変更してもシステムは壊れません。**",
	honeypot_config_credit_value:
		"*RiskyMH による Honeypot に着想を得ています*\n${url}",
	honeypot_config_select_trap_placeholder: "トラップチャンネルを選択",
	honeypot_config_select_logs_placeholder: "ログチャンネルを選択",
	honeypot_config_select_action_placeholder: "適用するアクションを選択",
	honeypot_config_button_send: "Embed を送信",
	honeypot_config_button_preview: "プレビュー",
	honeypot_config_button_enable: "Honeypot を有効化",
	honeypot_config_button_disable: "Honeypot を無効化",
	honeypot_config_send_success:
		"Honeypot の embed を ${channel} に送信しました。",
	honeypot_config_enable_success:
		"Honeypot は ${channel} で有効になりました。",
	honeypot_config_disable_success: "Honeypot は無効になりました。",
	honeypot_config_missing_logs_channel:
		"Honeypot を有効化する前にログチャンネルを設定する必要があります。",
	honeypot_config_generic_error: "Honeypot の更新中にエラーが発生しました。",
	honeypot_config_select_action_kick: "ユーザーをキックする",
	honeypot_config_select_action_ban: "ユーザーをバンする",
	honeypot_config_select_action_none: "メッセージのみを削除",
	honeypot_config_select_action_del_messages: "メッセージを削除",
	honeypot_default_channel_name: "🍯・general-chat",
	honeypot_action_none: "メッセージのみ削除",
	honeypot_action_failed: "アクション失敗",
	honeypot_dm_action_kicked: "あなたはキックされました！",
	honeypot_dm_action_banned: "あなたはバンされました！",
	honeypot_dm_action_none: "あなたのメッセージは削除されました",
	honeypot_trap_embed_title:
		"このチャンネルにメッセージを送信しないでください",
	honeypot_trap_embed_desc:
		"*このチャンネルはスパムボットを捕まえるために使用されます。*\n*ここに送信されたメッセージはサーバーの自動保護を**トリガー**します。*",
	honeypot_trap_embed_footer:
		"RiskyMH の Honeypot に着想を得ています、チェックしてみてください！\n${url}",
	honeypot_trap_count_none: "まだ誰も処罰されていません",
	honeypot_trap_count_one: "1人を処罰",
	honeypot_trap_count_other: "${caughtCount}人を処罰",
	honeypot_trap_count_never: "なし",
	honeypot_trap_count_reply:
		"🍯 このトラップによる処罰: **${caughtCount}**\n最後の処罰: ${last}",
	honeypot_dm_title: "Honeypot 発動!",
	honeypot_dm_desc:
		"以下のサーバーの *Honeypot* チャンネルであなたが送信したメッセージ: **`${guild}`** **トリガー** しました。\n\n__あなたに対して実行されたアクション:__ **`${action}`**\n\n*過去 2 時間にあなたが送信したメッセージがサーバーから削除されています。ハッキングされたと思われる場合は、パスワードを変更し、Discord アカウントで 2FA を有効にしてください。あなた側の間違いだった場合は、サーバーのスタッフに連絡して問題を解決してください。*",
	honeypot_log_title: "Honeypot 発動 - ${action}",
	honeypot_log_field_author: "送信者",
	honeypot_log_field_channel: "チャンネル",
	honeypot_log_field_message: "削除されたメッセージ",
	honeypot_log_field_attachments: "添付ファイル",
	honeypot_log_field_stickers: "ステッカー",
	honeypot_log_field_embeds: "Embeds",
	honeypot_log_field_deleted_messages: "削除されたメッセージ数",
	honeypot_log_field_triggered_messages: "トリガーされたメッセージ数",
	honeypot_log_field_dm_status: "DM 状態",
	honeypot_log_field_result: "結果",
	honeypot_log_dm_open: "配信済み",
	honeypot_log_dm_closed: "閉じているか到達不可",
	honeypot_log_no_content: "テキスト内容なし",
	honeypot_log_action_ban: "ユーザーをバン",
	honeypot_log_action_kick: "ユーザーをキック",
	honeypot_log_action_none: "アクションなし",

	// TTSモジュール
	// /tts join, /tts leave, /tts info, /tts lang

	help_tts_fields: "TTS",
	help_tts_dsc: "> *iHorizonでボイスチャンネルのテキストを音声に変換！*",

	// /tts join
	tts_join_not_in_voice:
		"${emoji_No} このコマンドを使用するにはボイスチャンネルに接続する必要があります！",
	tts_join_already_enabled:
		"${emoji_No} TTSモジュールはこのサーバーで既に有効です！",
	tts_join_music_playing:
		"${emoji_No} このサーバーでは現在音楽が再生中です。TTSを有効にする前に音楽を停止してください。",
	tts_join_enabled:
		"${emoji_Yes} TTSモードが${voiceChannel}で有効になりました！",
	tts_join_error: "${emoji_No} TTSモードの有効化中にエラーが発生しました。",
	tts_join_lang_fallback: "jp-JP",

	// /tts leave
	tts_leave_not_active:
		"${emoji_No} TTSモジュールは現在このサーバーで有効ではありません！",
	tts_leave_not_in_voice:
		"${emoji_No} TTSを無効にするにはTTSボイスチャンネルにいる必要があります！",
	tts_leave_disabled:
		"${emoji_Yes} TTSモードがこのサーバーで無効になりました！",

	// /tts info
	tts_info_embed_title: "TTSモジュール情報",
	tts_info_embed_description:
		"TTS（Text-to-Speech）モジュールは、iHorizonがボイスチャンネルでメッセージを読み上げることを可能にします。有効にすると、ボイスチャンネルにいるメンバーが設定されたテキストチャンネルに送信した各メッセージがiHorizonによって読み上げられます。",
	tts_info_field_status: "ステータス",
	tts_info_field_lang: "TTS言語",
	tts_info_field_howto: "使い方",
	tts_info_howto_value:
		"`/tts join` でボイスチャンネルでTTSを開始します。\n`/tts leave` でTTSを停止します。\n`/tts lang` で音声言語を変更します。",

	// /tts lang
	tts_lang_not_active:
		"${emoji_No} TTSモジュールは現在このサーバーで有効ではありません！",
	tts_lang_set: "${emoji_Yes} TTS言語が `${language}` に設定されました。",

	// TTS Embed
	tts_embed_title: "TTSモード有効",
	tts_embed_description:
		"TTSモジュールが${voiceChannel}で有効になりました。\nボイスチャンネルにいるメンバーがここに送信したすべてのメッセージが読み上げられます。\n\n**ボイスチャンネルのメンバー:** ${members}",
	tts_embed_footer: "/tts leave でTTSを停止",
	tts_join_not_text_based:
		"${emoji_No} このボイスチャンネルはテキストメッセージをサポートしていません。テキストインボイスを有効にするか、別のボイスチャンネルを使用してください。",
	tts_music_blocked:
		"${emoji_No} TTSモジュールが現在有効です。音楽を再生する前にTTSを無効にしてください。",
	tts_voice_status: "TTSモード - 音声合成",

	// H24/7 module
	// /h247 join, /h247 leave

	help_h247_fields: "H24/7",
	help_h247_dsc:
		"> *iHorizonをボイスチャンネルに24時間365日接続し続けます！*",

	// /h247 join
	h247_join_invalid_channel:
		"${emoji_No} 有効なボイスチャンネルを指定してください！",
	h247_join_already_active:
		"${emoji_No} H24/7モジュールはすでに${voiceChannel}で有効です！",
	h247_join_music_playing:
		"${emoji_No} このサーバーでは現在音楽が再生されています。H24/7モジュールを有効にする前に音楽を停止してください。",
	h247_join_tts_active:
		"${emoji_No} TTSモジュールが現在別のボイスチャンネルで有効です。H24/7モジュールを有効にする前にTTSを無効にしてください。",
	h247_joined:
		"${emoji_Yes} iHorizonは${voiceChannel}に24時間365日接続し続けます！",
	h247_join_error:
		"${emoji_No} H24/7モジュールの有効化中にエラーが発生しました。",

	// /h247 leave
	h247_leave_not_active:
		"${emoji_No} H24/7モジュールはこのサーバーでは現在有効ではありません！",
	h247_left: "${emoji_Yes} このサーバーのH24/7モジュールは無効になりました！",
	h247_leave_error:
		"${emoji_No} H24/7モジュールの無効化中にエラーが発生しました。",

	// /h247 info
	h247_info_embed_title: "H24/7モジュール情報",
	h247_info_embed_description:
		"H24/7モジュールは、何も再生していなくてもiHorizonを24時間365日ボイスチャンネルに接続し続けます。サーバーのボイスアクティビティ streak を維持するのに役立ちます。\nこのモジュールが有効な間、音楽とTTSはH24/7のボイスチャンネル内でのみ動作します。\n接続は再起動やプレイヤー停止後も自動的に復旧します。",
	h247_info_field_status: "ステータス",
	h247_info_field_howto: "使い方",
	h247_info_howto_value:
		"`/h247 join` でiHorizonをボイスチャンネルに常駐させます。\n`/h247 leave` でモジュールを無効化します。\n`/h247 info` でこのパネルを表示します。",

	// /music play
	h247_play_refused:
		"${emoji_No} このサーバーではH24/7モジュールが有効です。音楽を再生するにはH24/7のボイスチャンネルに参加してください！",

	// /tts join
	h247_tts_refused:
		"${emoji_No} このサーバーではH24/7モジュールが有効です。TTSを有効にするにはH24/7のボイスチャンネルに参加してください！",
	gw_go_duration_too_low: "${emoji_No} | 最短の期間は3分です！",

	// Components V2 cards: /avatar, /serverinfo, /allbots
	avatar_card_title: "${user} のアバター",
	card_download: "ダウンロード",
	serverinfo_label_owner: "オーナー",
	serverinfo_label_members: "メンバー",
	serverinfo_label_created: "作成日",
	serverinfo_label_joined: "参加日",
	serverinfo_label_roles: "ロール",
	serverinfo_label_channels: "チャンネル",
	serverinfo_label_boosts: "ブースト",
	serverinfo_boost_value: "${count}（レベル ${tier}）",
	serverinfo_label_verification: "認証レベル",
	serverinfo_label_language: "言語",
	serverinfo_label_id: "ID",
	serverinfo_verif_none: "なし",
	serverinfo_verif_low: "低",
	serverinfo_verif_medium: "中",
	serverinfo_verif_high: "高",
	serverinfo_verif_highest: "最高",
	all_bots_card_title: "${guild} のボット",
	all_bots_card_count: "${count} 個のボット",
	all_bots_none: "このサーバーにはボットがいません。",

	// Components V2 cards: /unbanall, /media-only, /nick-kicker, /sync, /wlroles
	unbanall_card_progress: "`${count}` 人のBANを解除しています…",
	unbanall_card_undo_progress: "`${count}` 人を再度BANしています…",
	unbanall_card_title: "全員のBAN解除",
	unbanall_card_undo_title: "BAN解除を取り消しました",
	unbanall_label_unbanned: "BAN解除",
	unbanall_label_banned: "再BAN",
	unbanall_label_failed: "失敗",
	sync_card_title: "権限を同期しました",
	sync_card_desc: "これらのチャンネルは ${category} の権限に従います:",
	media_only_card_title: "メディア専用チャンネル",
	// /utils autopublish
	autopublish_card_title: "自動公開",
	autopublish_card_desc:
		"選択したアナウンスチャンネルに投稿された新しいメッセージは、フォローしているサーバーに自動的に公開されます。",
	autopublish_field_status: "ステータス",
	autopublish_field_channels: "アナウンスチャンネル",
	autopublish_toggle_enable: "有効化",
	autopublish_toggle_disable: "無効化",
	autopublish_var_perm_issue: "メッセージを管理する権限がありません。",
	utils_label_save: "保存",
	nick_kicker_card_title: "ニックネームキック",
	nick_kicker_label_status: "状態",
	nick_kicker_label_words: "単語",
	wlroles_card_title: "許可されたロール",
	wlroles_card_warn_title: "危険な権限",
	wlroles_card_high_title: "私より上のロール",

	// Components V2 cards: /userinfo, /banner, /inviteinfo, /serverpic, /where, /vc, /snipe
	userinfo_label_badges: "バッジ",
	userinfo_label_username: "ユーザー名",
	userinfo_label_created: "アカウント作成日",
	userinfo_label_joined: "サーバー参加日",
	userinfo_label_nitro: "Nitro",
	userinfo_label_roles: "ロール",
	userinfo_label_id: "ID",
	userinfo_card_loading: "プロフィールを読み込み中…",
	banner_card_guild_title: "${guild} のバナー",
	banner_card_user_title: "${user} のバナー",
	inviteinfo_label_channel: "チャンネル",
	inviteinfo_label_inviter: "招待者",
	inviteinfo_label_created: "サーバー作成日",
	inviteinfo_label_expires: "有効期限",
	inviteinfo_label_members: "メンバー",
	inviteinfo_label_online: "オンライン",
	inviteinfo_label_boosts: "ブースト",
	inviteinfo_label_features: "機能",
	serverpic_card_title: "${guild} のアイコン",
	serverpic_card_no_icon: "このサーバーにはアイコンがありません。",
	where_card_title: "${member} の居場所",
	where_label_member: "メンバー",
	where_label_channel: "ボイスチャンネル",
	where_label_stream: "配信中",
	where_label_video: "カメラ",
	where_label_mute: "自分でミュート",
	where_label_deaf: "自分でスピーカーミュート",
	vc_card_title: "ボイスアクティビティ",
	vc_label_members: "メンバー",
	vc_label_online: "オンライン",
	vc_label_in_voice: "ボイス参加中",
	vc_label_streaming: "配信中",
	vc_label_boosts: "ブースト",
	vc_label_camera: "カメラオン",
	vc_label_muted: "ミュート中",
	snipe_card_title: "最後に削除されたメッセージ",
	snipe_label_author: "投稿者",
	snipe_label_sent: "送信日時",

	// Components V2 cards: /delrole, /derank, /massiverole, /massmove, /nickrole, /setmentionrole, /util bringall, /util move
	utils_label_member: "メンバー",
	utils_label_role: "ロール",
	utils_label_by: "実行者",
	utils_label_failed: "失敗",
	utils_label_from: "移動元",
	utils_label_to: "移動先",
	utils_label_moved: "移動済み",
	utils_label_name_filter: "名前に含む",
	derank_card_progress: "${member} から ${count} 個のロールを外しています…",
	derank_card_title: "メンバーのロールを解除しました",
	derank_label_removed: "外したロール",
	massiverole_card_progress_add:
		"${count} 人のメンバーにロールを付与しています…",
	massiverole_card_progress_sub:
		"${count} 人のメンバーからロールを外しています…",
	massiverole_card_title_add: "メンバーにロールを付与しました",
	massiverole_card_title_sub: "メンバーからロールを外しました",
	massiverole_label_added: "付与",
	massiverole_label_already: "付与済み",
	massiverole_label_removed: "解除",
	massiverole_label_without: "未所持",
	nickrole_label_skipped: "スキップ",
	massmove_card_title: "メンバーを移動しました",
	bringall_card_title: "メンバーを振り分けました",
	bringall_label_category: "カテゴリー",
	bringall_label_channels: "ボイスチャンネル",
	setmentionrole_card_title: "メンションロールを有効にしました",
	setmentionrole_card_desc:
		"メンバーが私をメンションすると、このロールを付与します。",
	setmentionrole_card_note:
		"ユーザー名または表示名にこの文字列を含むメンバーだけがロールを受け取ります。文字列を外すとロールも外れ、戻すと再び付与されます。",

	// Components V2 cards: /admin-users, /admin-roles, /allwebhooks, /role-members, /prevnames, /emojis, /leashlist, /locknamelist
	card_bot: "ボット",
	card_working: "処理中…",
	card_label_requested_by: "リクエスト者",
	card_label_failed: "失敗",
	admin_users_card_title: "管理者",
	admin_users_card_count: "管理者権限を持つメンバー: ${count}",
	admin_users_card_only_bots: "この権限を持つのはボットだけです。",
	admin_users_button_hide_bots: "ボットを隠す",
	admin_users_button_show_bots: "ボットを表示",
	admin_users_card_done_title: "管理者を降格しました",
	admin_users_label_unranked: "降格したメンバー",
	admin_roles_card_title: "管理者ロール",
	admin_roles_card_count: "管理者権限を持つロール: ${count}",
	admin_roles_card_managed: "連携で管理",
	admin_roles_card_done_title: "管理者権限を削除しました",
	admin_roles_label_modified: "変更したロール",
	allwebhooks_card_count: "Webhook: ${count}",
	allwebhooks_button_delete: "すべて削除",
	role_members_card_title: "${role} のメンバー",
	role_members_card_count: "メンバー: ${count}",
	prevnames_card_title: "${user} の過去の名前",
	prevnames_card_count: "記録された名前: ${count}",
	prevnames_button_erase: "履歴を消去",
	prevnames_label_username: "ユーザー名",
	prevnames_label_display_name: "表示名",
	prevnames_label_nickname: "${guild} でのニックネーム",
	emoji_card_title: "絵文字を追加しました",
	emoji_card_count: "${guild} に作成した絵文字: ${count}",
	util_leashlist_card_count: "有効なリード: ${count}",
	util_leashlist_card_expires: "期限",
	util_locknamelist_card_count: "ロック中のニックネーム: ${count}",
	util_locknamelist_card_by: "ロック: ${user}",

	// Components V2 cards: /invites, /leaderboard, /addinvites, /removeinvites
	invites_card_title: "招待の統計",
	invites_label_total: "合計",
	invites_label_regular: "通常",
	invites_label_left: "退出",
	invites_label_bonus: "ボーナス",
	invites_label_invited_by: "招待者",
	leaderboard_card_title: "招待ランキング",
	leaderboard_card_count: "${guild} のランキング参加者: ${count}",
	leaderboard_card_your_rank:
		"あなたの順位: ${rank}/${count}(招待 ${invites})",
	leaderboard_card_not_ranked: "まだランキングに入っていません。",
	leaderboard_card_empty: "このサーバーではまだ誰も招待していません。",
	leaderboard_card_generated: "${elapsed} ms で生成",

	// /invites inviter
	invites_inviter_card_title: "招待のつながり",
	invites_inviter_invited_by_unknown:
		"不明 — 記録開始前、またはバニティリンク経由で参加しました。",
	invites_inviter_invited_title: "招待した人 (${count})",
	invites_inviter_none: "${target} はまだ誰も招待していません。",
	invites_inviter_more: "他 ${count} 人",

	// Components V2 cards: /fun caracteres, catsay, hack, hug, kiss, slap, love, poll, question, tweet, youtube
	caracteres_card_title: "テキストスタイルを選んでね",
	caracteres_card_result_title: "${style} に変換したテキスト",
	caracteres_label_original: "元のテキスト",
	caracteres_label_converted: "変換後",
	catsay_card_title: "ねこが話しました",
	hack_card_title: "ハック完了",
	hack_label_ip: "IPアドレス",
	hack_label_email: "メールアドレス",
	hack_label_password: "パスワード",
	hug_card_title: "ハグの時間",
	hug_card_desc: "${author} が ${target} をぎゅっとハグしました。",
	kiss_card_title: "チュッ",
	kiss_card_desc: "${author} が ${target} にキスしました。",
	slap_card_title: "ビンタ",
	slap_card_desc: "${author} が ${target} をビンタしました。",
	love_card_title: "ラブ診断",
	love_card_desc: "**${user1}** + **${user2}** = 愛情度 `${percent}%`",
	poll_card_title: "${author} のアンケート",
	poll_card_vote: "賛成は ${yes}、反対は ${no} でリアクションしてね。",
	question_card_title: "${author} の質問",
	question_label_question: "質問",
	question_label_answer: "回答",
	tweet_card_title: "${user} の新しいポスト",
	youtube_card_title: "${user} の新しいコメント",

	// Components V2 cards: fun animal pictures (/cat /dog /dolphin /duck /fox /frog /panda /squirrel) and random results (/dice /heads-tails /number /rate /gay /trans /stench /transgender)
	fun_card_cat_title: "ニャー",
	fun_card_dog_title: "ワンワン",
	fun_card_dolphin_title: "キュイキュイ",
	fun_card_duck_title: "ガーガー",
	fun_card_fox_title: "ワパパパパ",
	fun_card_frog_title: "ケロケロ",
	fun_card_panda_title: "ムワァ",
	fun_card_squirrel_title: "チッチッ",
	fun_card_animal_hint: "あなたのためのランダムな画像です。",
	fun_card_dice_title: "サイコロ",
	fun_card_coinflip_title: "コイントス",
	fun_card_number_title: "ランダムな数字",
	fun_card_gay_title: "ゲイメーター",
	fun_card_trans_title: "トランスメーター",
	fun_card_stench_title: "におい度メーター",
	fun_card_rate_title: "私の評価",
	fun_card_transgender_title: "トランスプライドのアバター",
	fun_label_dice: "サイコロ",
	fun_label_rolls: "出目",
	fun_label_total: "合計",
	fun_label_result: "結果",
	fun_label_range: "範囲",
	fun_label_score: "スコア",
	fun_label_rated: "評価対象",

	// Components V2 cards: /ban, /kick, /baninfo, /banlist, /mutelist, /warnlist, /unwarn, /rolepanel
	mod_label_moderator: "モデレーター",
	mod_label_warn_id: "警告ID",
	ban_card_title: "メンバーをBANしました",
	kick_card_title: "メンバーをキックしました",
	baninfo_card_title: "${user} のBAN",
	banlist_card_title: "BANされたメンバー",
	banlist_card_count: "BAN数: ${count}",
	mutelist_card_title: "タイムアウト中のメンバー",
	mutelist_card_count: "タイムアウト中: ${count}",
	mutelist_card_ends: "終了 ${time}",
	mutelist_button_unmute_all: "すべてのタイムアウトを解除",
	mutelist_card_cleared_title: "タイムアウトを解除しました",
	mutelist_card_cleared_desc: "${count} 人のメンバーが再び発言できます。",
	warnlist_card_title: "${user} の警告",
	unwarn_card_title: "警告を削除しました",
	warn_card_title: "メンバーに警告しました",
	warn_err_self: "${emoji_No} 自分自身に警告することはできません。",
	warn_err_bot: "${emoji_No} ボットには警告できません。",
	warn_err_above:
		"${emoji_No} 自分と同じかそれより上のロールを持つメンバーには警告できません。",
	warn_dm_title: "警告を受けました",
	warn_label_date: "日時",
	warn_label_active: "有効な警告",
	warn_label_note: "スタッフ用メモ",
	warn_label_sanction: "自動処罰",
	warn_auto_reason: "自動処罰：警告 ${count} 回",
	warn_sanction_timeout: "タイムアウト（${duration}）",
	warn_sanction_kick: "キック",
	warn_sanction_ban: "BAN",
	warn_sanction_failed:
		"${sanction}、未適用：iHorizon はこのメンバーを処罰できません",
	warn_expire_note: "警告は ${days} 日後に失効します",
	warnlist_expired: "失効",
	warnlist_card_active: "有効 ${active} 件 · 合計 ${count} 件",
	warnconfig_title: "警告の設定",
	warnconfig_label_expiry: "有効期限",
	warnconfig_expiry_never: "なし：警告はずっと有効です",
	warnconfig_expiry_days: "${days} 日後",
	warnconfig_label_rules: "自動処罰",
	warnconfig_no_rules: "なし：警告だけで処罰されることはありません",
	warnconfig_rule_line: "警告 **${count}** 回 → ${sanction}",
	warnconfig_saved: "設定を保存しました。",
	warnconfig_err_duration:
		"${emoji_No} タイムアウトには 1 分から 28 日の期間が必要です（例：`1h`、`2d`）。",
	warnconfig_err_count:
		"${emoji_No} しきい値は 1 から 100 回の間で指定してください。",
	warnconfig_err_rules:
		"${emoji_No} 自動処罰は最大 10 件です。先にひとつ削除してください。",
	warnconfig_err_expiry:
		"${emoji_No} 有効期限は 0（なし）から 365 日の間で指定してください。",
	warnconfig_err_sanction:
		"${emoji_No} このしきい値の処罰を選んでください（削除する場合は `none`）。",
	warnconfig_hint:
		"処罰を追加：`/mod warnconfig threshold:3 sanction:timeout duration:1h` · 削除：`sanction:none` · 有効期限：`expire-days:30`（0 = なし）",
	clearwarn_card_title: "警告を削除しました",
	clearwarn_card_desc: "${member} の警告 ${count} 件を削除しました。",
	clear_allwarns_card_title: "すべての警告を削除しました",
	mod_label_duration: "期間",
	mod_label_ends: "終了",
	mod_label_channel: "チャンネル",
	mod_label_messages: "削除したメッセージ",
	mod_label_target: "対象",
	tempmute_card_title: "メンバーをタイムアウトしました",
	unmute_card_title: "タイムアウトを解除しました",
	unban_card_title: "BAN を解除しました",
	tempban_card_title: "メンバーを一時 BAN しました",
	temprole_card_title: "一時ロールを付与しました",
	clear_card_title: "メッセージを削除しました",
	lock_card_title: "チャンネルをロックしました",
	unlock_card_title: "チャンネルのロックを解除しました",
	lockall_card_title: "サーバーをロックしました",
	unlockall_card_title: "サーバーのロックを解除しました",
	lockall_failed_label: "変更できなかったチャンネル",
	rolepanel_card_done_title: "ロールを更新しました",
	rolepanel_label_added: "追加",
	rolepanel_label_removed: "削除",
	rolepanel_label_refused: "拒否",

	// /stats rebuilt: Components V2 card and resvg pages
	stats_locale: "ja-JP",
	stats_view_overview: "概要",
	stats_view_overview_desc: "合計、推移、よく使うチャンネル",
	stats_view_rhythm: "リズム",
	stats_view_rhythm_desc: "いつ活動しているか（時間別）",
	stats_view_members: "メンバー",
	stats_view_members_desc: "よく書く人、よくボイスにいる人",
	stats_view_channels: "チャンネル",
	stats_view_channels_desc: "最も活発なテキスト／ボイスチャンネル",
	stats_select_placeholder: "表示を選択",
	stats_label_messages: "メッセージ",
	stats_label_voice: "ボイス時間",
	stats_label_active_days: "活動日数",
	stats_label_rank: "サーバー順位",
	stats_label_active_members: "アクティブメンバー",
	stats_label_members: "メンバー",
	stats_label_peak: "ピーク",
	stats_label_avg_length: "平均の長さ",
	stats_label_sessions: "ボイスセッション",
	stats_label_longest_session: "最長セッション",
	stats_label_best_streak: "最長連続",
	stats_note_change_up: "先週比 +${change} %",
	stats_note_change_down: "先週比 -${change} %",
	stats_note_new: "今週から",
	stats_note_steady: "先週と同じ",
	stats_note_streak: "${days} 日連続",
	stats_note_rank_of: "${count} 人中",
	stats_note_unranked: "まだ順位なし",
	stats_note_chars: "1メッセージあたりの文字数",
	stats_note_avg_session: "平均 ${duration}",
	stats_note_days_in_row: "日連続",
	stats_chart_daily: "日別アクティビティ",
	stats_chart_voice_minutes: "ボイス（分）",
	stats_chart_messages_per_day: "1日のメッセージ数",
	stats_text_channels: "テキストチャンネル",
	stats_voice_channels: "ボイスチャンネル",
	stats_top_messages: "メッセージ数トップ",
	stats_top_voice: "ボイス時間トップ",
	stats_heat_messages: "メッセージ",
	stats_heat_voice: "ボイス",
	stats_peak_note: "ピーク：${day} ${hour}",
	stats_empty: "まだありません",
	stats_footer_zone: "時刻：${zone}・過去30日",
	stats_title_user: "${user} のアクティビティ",
	stats_title_guild: "${guild} のアクティビティ",
	stats_title_channel: "${channel} のアクティビティ",
	stats_title_compare: "${a} と ${b}",
	stats_title_top_messages: "メッセージランキング",
	stats_title_top_voice: "ボイスランキング",
	stats_period_1d: "過去24時間",
	stats_period_7d: "過去7日",
	stats_period_30d: "過去30日",
	stats_insight_peak: "最も活発なのは ${day} の ${hour} ごろ。",
	stats_insight_up: "先週よりメッセージが ${change} % 増加。",
	stats_insight_down: "先週よりメッセージが ${change} % 減少。",
	stats_insight_channel: "よく使うチャンネル：${channel}。",
	stats_insight_streak: "${days} 日連続で活動中。",
	stats_insight_leader: "${user} が ${value} でトップ。",
	stats_insight_compare: "${user} が ${total} 項目中 ${count} 項目でリード。",
	stats_insight_tie: "互角です。",
	stats_compare_same: "別々のメンバーを2人選んでください。",
	stats_wrong_channel: "テキストかボイスのチャンネルを選んでください。",

	// /stats rebuilt: Components V2 card and resvg pages
	stats_card_no_data: "過去30日間のアクティビティはありません。",

	// /music apo panel
	music_apo_panel_title: "Equalizer APO",
	music_apo_panel_on: "モジュール：オン",
	music_apo_panel_off: "モジュール：オフ",
	music_apo_panel_applied: "デフォルトで適用：**${name}**",
	music_apo_panel_nothing_applied: "デフォルトで適用中の設定はありません",
	music_apo_panel_count:
		"${count}/${max} 件の設定・適用中の設定がサーバーの再生音すべてに反映されます",
	music_apo_panel_empty:
		"まだ設定がありません。下のボタンから Equalizer APO の .txt ファイルを追加してください。",
	music_apo_badge_applied: "適用中",
	music_apo_badge_frozen: "凍結中",
	music_apo_config_meta: "${user}・更新 ${time}・${lines} 行・${size}",
	music_apo_button_manage: "管理",
	music_apo_button_add: "設定を追加",
	music_apo_button_enable: "オンにする",
	music_apo_button_disable: "オフにする",
	music_apo_button_apply: "デフォルトで適用",
	music_apo_button_unapply: "適用をやめる",
	music_apo_button_rename: "名前を変更",
	music_apo_button_replace: "ファイルを差し替え",
	music_apo_button_freeze: "凍結",
	music_apo_button_unfreeze: "凍結解除",
	music_apo_button_delete: "削除",
	music_apo_button_confirm_delete: "完全に削除",
	music_apo_button_cancel: "キャンセル",
	music_apo_frozen_note:
		"${user} が凍結：適用はできますが、名前の変更・差し替え・削除はできません。",
	music_apo_confirm_delete: "**${name}** を削除しますか？元に戻せません。",
	music_apo_modal_add_title: "APO 設定を追加",
	music_apo_modal_replace_title: "ファイルを差し替え",
	music_apo_modal_rename_title: "設定の名前を変更",
	music_apo_field_name: "名前",
	music_apo_field_name_desc: "パネルに表示されます（最大 ${max} 文字）",
	music_apo_field_file: "Equalizer APO ファイル",
	music_apo_field_file_desc:
		".txt ファイル（最大 ${kb} KiB・コマンド ${lines} 行）",
	music_apo_no_permission:
		"${emoji} APO 設定を管理できるのはサーバーの管理者とオーナーだけです。",
	music_apo_full:
		"${emoji} このサーバーにはすでに ${max} 件の設定があります。先にどれかを削除してください。",
	music_apo_name_taken:
		"${emoji} **${name}** という名前の設定がすでにあります。",
	music_apo_name_empty: "${emoji} 設定に名前を付けてください。",
	music_apo_not_txt: "${emoji} .txt ファイルを送ってください。",
	music_apo_too_big: "${emoji} ファイルが ${kb} KiB を超えています。",
	music_apo_too_many_lines:
		"${emoji} ファイルのコマンド行が ${lines} 行を超えています。",
	music_apo_empty_file: "${emoji} ファイルが空です。",
	music_apo_frozen:
		"${emoji} **${name}** は凍結中です。先に凍結を解除してください。",
	music_apo_cannot_unfreeze:
		"${emoji} 凍結を解除できるのは ${user}、サーバーのオーナー、ボットのオーナーだけです。",
	music_apo_saved:
		"${emoji} **${name}** を保存しました（${stages} ステージ）。",
	// /shards
	shards_title: "シャード",
	shards_description:
		"${botName}は${shardCount}個のシャードで動いています：それぞれがサーバーの一部を担当するプロセスです。",
	shards_state: "状態",
	shards_here: "このサーバーはシャード **${shardId}** にあります。",
	shards_browse: "ページをめくって各シャードを確認できます。",
	shards_this_server: "このサーバーのシャード",
	shards_share: "サーバーの${percent}%",
	shards_offline:
		"このシャードは応答していません：再起動中か停止しています。",
	// /shards (bot owners) and the shard card
	shardinfo_title: "シャード情報",
	shardinfo_location:
		"このサーバーはシャード **${shardId}** にあります。コマンドの処理：シャード **${handlerShardId}**、プロセス `${pid}`。",
	shardinfo_member_data:
		"メンバー数：正確 **${exactCount}**、概算 **${approximateCount}**、不明 **${missingCount}**",
	shardinfo_offline_shards: "応答のないシャード：${shards}",
	shardinfo_section_unavailable: "利用できないサーバー",
	shardinfo_section_approximate: "概算人数のサーバー",
	shardinfo_section_missing: "メンバー情報のないサーバー",
	shardinfo_card_title: "iHorizon シャード",
	shardinfo_card_summary: "シャード ${shardId} で生成 · プロセス ${pid}",
	shardinfo_card_pill: "${onlineCount}/${shardCount} オンライン",
	shardinfo_card_shard: "シャード ${shardId}",
	shardinfo_card_state_online: "オンライン",
	shardinfo_card_state_starting: "接続中",
	shardinfo_card_state_offline: "オフライン",
	shardinfo_card_no_response: "応答なし",
	shardinfo_card_servers: "サーバー",
	shardinfo_card_servers_unit: "サーバー",
	shardinfo_card_servers_detail: "利用不可 ${unavailableCount}",
	shardinfo_card_members: "メンバー",
	shardinfo_card_members_detail: "サーバー平均 ${averageCount}",
	shardinfo_card_ping: "平均 Ping",
	shardinfo_card_ping_detail: "最大：${ping}",
	shardinfo_card_shard_ping: "Ping",
	shardinfo_card_memory: "メモリ",
	shardinfo_card_memory_detail: "シャード平均 ${size}",
	shardinfo_card_voice: "ボイス",
	shardinfo_card_voice_detail: "チャンネル ${channelCount}",
	shardinfo_card_channels: "チャンネル",
	shardinfo_card_uptime: "稼働時間",
	shardinfo_card_chart_servers: "シャード別サーバー数",
	shardinfo_card_chart_members: "シャード別メンバー数",
	shardinfo_card_chart_average: "平均：${value}",
	shardinfo_card_unit_day: "日",
	shardinfo_card_unit_hour: "時",
	shardinfo_card_unit_minute: "分",
	// ?status-embed
	status_panel_title: "# ${emoji_Logo} iHorizon ステータス",
	status_panel_headline:
		"${state} **${label}** · オンラインのサービス: ${upCount}/${totalCount}",
	status_panel_label_operational: "すべてのシステムは正常です",
	status_panel_label_maintenance: "メンテナンス中",
	status_panel_label_degraded: "一部障害",
	status_panel_label_major: "重大な障害",
	status_panel_button: "ステータスページ",
	status_panel_group: "### ${emoji_Server_Stats} ${name}",
	status_panel_group_core: "主要サービス",
	status_panel_service_gateway: "HorizonGateway (API)",
	status_panel_service_wavyzon: "Wavyzon (音楽)",
	status_panel_service_website: "iHorizon ウェブサイト",
	status_panel_row: "${status} **${name}** · ${detail}",
	status_panel_row_detail: "`${ping} ms` · `${uptime}`",
	status_panel_row_offline: "オフライン",
	status_panel_row_maintenance: "メンテナンス中",
	status_panel_row_pending: "確認中",
	status_panel_incident: "### ${emoji_Warning_Icon} ${title}\n${content}",
	status_panel_footer: "-# ${emoji_Timer} ${time} に更新 · 毎分更新",
	status_panel_kuma_unavailable:
		"-# ${emoji_Warn} Uptime Kuma に接続できないため、ボット自身のチェック結果を表示しています。",
	status_panel_loading:
		"${emoji_Discord_Loading} ステータスパネルを読み込み中...",
	status_panel_card_title: "インフラの状態",
	status_panel_card_summary: "オンラインのサービス: ${upCount}/${totalCount}",
	status_panel_card_uptime_24h: "稼働率 24時間",
	status_panel_card_uptime_30d: "稼働率 30日",
	status_panel_card_response: "平均応答",
	status_panel_card_ws: "Discord Ping",
	status_panel_card_col_history: "直近60回のチェック",
	status_panel_card_col_ping: "Ping",
	status_panel_card_col_uptime: "30日",
	status_panel_card_chart: "平均応答時間",

	// i18n sweep 2026-11: buttons, embeds and selects that were hard-coded
	button_invite_ihorizon: "iHorizon を招待",
	dm_only_server_desc:
		"# おっと!\n\niHorizon を DM で使っていますが、このコマンドは Discord サーバーでのみ動作します。\n\nサーバーに追加して使ってください!",
	topgg_vote_button: "iHorizon に投票",
	dm_message_from: "${guild} からのメッセージ",
	dm_message_by: "${user} からのメッセージ",
	ticket_panel_button_saved: "保存しました",
	economy_balance_wallet_title: "${user} の財布",
	reactionroles_help_embed_title: "/reactionroles のヘルプ",
	command_error_title: "**コマンドの実行中に問題が発生しました。**",
	command_error_report: "**`/report` でこの問題を報告してください。**",
	command_cannot_answer_dm:
		"${emoji_No} **${guildName}** の ${channel} でコマンドに返信できませんでした。そのチャンネルで次の権限がありません：${permissions}。サーバーの管理者に権限を付与してもらうか、別のチャンネルでコマンドを使ってください。",
	guild_blacklisted_leave_desc:
		"<@${ownerId}> さん、申し訳ありませんが、あなたは iHorizon のブラックリストに登録されています。\nそのため、サーバーから退出します。ご質問があれば開発者までご連絡ください。\n\nご理解ありがとうございます。",
	owner_guild_title: "サーバーのオーナー",
	var_discord_permission: "Discord の権限",
	rate_nothing: "なし",
	embed_default_footer: "フッター",
	music_history_file_title: "${guild} の音楽履歴（直近 30 日、新しい順）",
	music_history_requested_by: "リクエスト: ${user}",
	music_history_live: "ライブ",
	tempvoice_region_singapore: "シンガポール",
	tempvoice_region_sydney: "オーストラリア（シドニー）",
	tempvoice_region_russia: "ロシア",
	tempvoice_region_india: "インド",
	tempvoice_region_hongkong: "香港",
	tempvoice_region_southafrica: "南アフリカ",
	tempvoice_region_rotterdam: "オランダ（ロッテルダム）",
	tempvoice_region_japan: "日本（東京）",
	tempvoice_region_southkorea: "韓国",
	tempvoice_region_useast: "米国東部",
	tempvoice_region_ussouth: "米国南部",
	tempvoice_region_uswest: "米国西部",
	tempvoice_region_uscentral: "米国中部",
	tempvoice_region_brazil: "ブラジル",

	// logs V2 cards
	logs_ban_add_title: "メンバーがBANされました",
	logs_ban_remove_title: "メンバーのBANが解除されました",
	logs_kick_title: "メンバーがキックされました",
	logs_boost_add_title: "新しいブースト",
	logs_boost_remove_title: "ブーストが解除されました",
	logs_channel_update_title: "チャンネルが更新されました",
	logs_message_delete_title: "メッセージが削除されました",
	logs_message_update_title: "メッセージが編集されました",
	logs_roles_update_title: "ロールが更新されました",
	logs_voice_title: "ボイスアクティビティ",
	logs_channel_label: "チャンネル",
	logs_jump_to_message: "メッセージへ移動",
	logs_message_delete_embeds:
		"メッセージの埋め込み（${count}件）はすぐ下に表示されます。",

	// schedule V2 cards
	schedule_reminder_title: "リマインダー #${scheduleCode} の時間です！",

	// invites V2 cards
	invites_reset_title: "招待マネージャーをリセット",

	// economy V2 cards
	economy_leaderboard_your_rank:
		"あなたの順位: ${count} 人中 **#${rank}** · ${wealth}",
	economy_leaderboard_not_ranked: "まだランキングに入っていません。",
	economy_leaderboard_count: "ランキング参加者: ${count} 人",

	// guildconfig V2 cards
	guildconfig_perm_level: "レベル ${level}",
	guildconfig_antiexe_enabled:
		"🔐 **Anti-Bin** を有効にしました：実行ファイルは削除されます。",
	guildconfig_antiexe_disabled:
		"🔓 **Anti-Bin** を無効にしました：実行ファイルが再び許可されます。",
	guildconfig_list_react_title: "自動リアクション",

	// hard-coded strings
	warn_reason_piconly: "自動処罰: 画像専用チャンネル",
	warn_reason_antiexe: "Anti-Exe: 実行ファイルを送信しました",
	warn_reason_punishpub: "自動処罰: 宣伝行為",
	warn_reason_antispam: "自動処罰: スパム",
	automod_block_custom_message:
		"このメッセージは iHorizon によってブロックされました",
	derogation_role_name: "iHorizon が管理",
	ticket_transcript_footer: "エクスポートしたメッセージ: {count}",
	music_playlist_fallback_name: "${platform} のプレイリスト",
	music_apo_node_unreachable: "音声サーバーに接続できません (${message})",

	// owner list refusal
	owner_list_not_allowed:
		"このコマンドはサーバーのオーナーと、サーバーのオーナーリストのメンバーだけが使えます。",

	// owner list & permission rules fix
	owner_list_only_discord_owner:
		"オーナーリストから誰かを削除したり、オーナーリストのメンバーをブラックリストに追加したりできるのは、サーバーの所有者（Discord上の所有者）だけです。",

	// warnings fix
	warn_err_owner:
		"${emoji_No} サーバーのオーナーに警告することはできません。",
	warn_sanction_kept:
		"${sanction} は適用されませんでした：現在のタイムアウトの方が長いため維持されます（終了 ${until}）",
	clear_allwarns_log_desc:
		"${members} 人のメンバーの警告 ${count} 件を削除しました。",

	// embeds fix
	embed_replace_not_bot_message:
		"埋め込みを置き換えられるのは、私自身が送信したメッセージだけです！",
	embed_save_uploads_dropped:
		"-# ファイルとしてアップロードした画像は保存された埋め込みには残りません（このメッセージにのみ存在します）。このIDを使うすべての場所で表示するには、画像のリンクを使ってください。",

	// authrestore fix
	rc_forcejoin_nobody:
		"認証済みのメンバーは全員すでにこのサーバーにいます。追加する人はいません。キーは変更されていません。",
	rc_forcejoin_failed:
		"強制参加を開始できませんでした。HorizonGateway が拒否したか、接続できません。誰も追加されず、キーも変更されていません。",
	rc_forcejoin_stopped:
		"強制参加は途中で止まりました。上に数えられたメンバーは追加済みで、キーはすでに置き換えられています。新しいキーを続けて送ります。",

	// logs fix
	logs_antispam_title_mute: "[アンチスパム] 新しいミュート",
	logs_antispam_title_kick: "[アンチスパム] 新しいキック",
	logs_antispam_title_ban: "[アンチスパム] 新しいBAN",
	logs_antispam_desc_mute: "${bot} が ${user} を**ミュート**しました",
	logs_antispam_desc_kick: "${bot} が ${user} を**キック**しました",
	logs_antispam_desc_ban: "${bot} が ${user} を**BAN**しました",

	// backup refusal
	backup_use_not_allowed:
		"ここでバックアップを使えるのはサーバーのオーナーだけです。オーナーは `/backup manage` で全管理者に開放できます。",

	// authrestore fix
	rc_set_key_already_set:
		"このサーバーにはすでにAuthRestoreキーがあるため、新しいキーは作成しませんでした。`/authrestore set` をもう一度実行するとキーが置き換えられ、現在のキーは使えなくなります。\n新しいキーでやり直すには、まず `/authrestore delete` を実行し（認証ボタンが削除されます。認証済みのメンバーは残ります）、その後もう一度 `/authrestore set` を実行してください。",

	// google forms
	gforms_new_response: "**${form}** に新しい回答",
	gforms_test_mark: "テスト回答：統計には含まれません",
	gforms_label_member: "メンバー",
	gforms_member_not_found: "${query}（サーバーに見つかりません）",
	gforms_label_submitted: "送信日時",
	gforms_no_answer: "回答なし",
	gforms_more_answers: "ほか ${count} 件の回答",
	gforms_role_reason: "Google フォームの回答（${name}）",
	gforms_review_accept: "承認",
	gforms_review_refuse: "却下",
	gforms_review_pending: "判断待ち",
	gforms_review_accepted: "✅ ${user} が承認 ${time}",
	gforms_review_refused: "❌ ${user} が却下 ${time}",
	gforms_review_reason: "理由：${reason}",
	gforms_review_not_reviewer: "このフォームの審査担当者だけが判断できます。",
	gforms_review_already: "この応募はすでに判断済みです。",
	gforms_review_not_found: "この応募はもう存在しません。",
	gforms_review_modal_title: "応募を却下",
	gforms_review_modal_reason: "理由（任意、応募者に送信されます）",
	gforms_review_dm_title: "応募結果",
	gforms_review_dm_accepted:
		"**${guild}** の **${name}** への応募が承認されました。",
	gforms_review_dm_refused:
		"**${guild}** の **${name}** への応募が却下されました。",
	gforms_blacklist_refused: "❌ 自動で却下：ブラックリスト（${list}）",
	gforms_blacklist_no_roles:
		"ロールは付与されませんでした：ブラックリスト（${list}）",
	gforms_blacklist_form: "このフォーム",
	gforms_blacklist_server: "サーバー",
	gforms_blacklist_bot: "iHorizon グローバル",
	gforms_blacklist_by: "自動（ブラックリスト）",
	gforms_blacklist_reason:
		"応募者がブラックリストに登録されています（${list}）",

	// /confession panel
	confession_panel_button_default_label: "告白する",
	confession_card_title: "匿名の告白",
	confession_card_text:
		"胸の内にあることはありますか？ここに書いてください。誰が書いたかは誰にも分かりません。",
	confession_card_anonymous:
		"**デフォルトで匿名**：フォームで表示を選んだ場合のみ、あなたの名前が表示されます。",
	confession_card_logs:
		"**モデレーションあり**：告白のログが有効な場合、サーバーのスタッフは誰が書いたかを確認できます。",
	confession_card_thread:
		"**返信**：告白ごとにスレッドが作られ、そのボタンから誰でも匿名で返信できます。",
	confession_card_cooldown: "**告白の間隔**：${time}",
	confession_card_paused: "現在、告白はオフになっています。",
	confession_card_signed: "${author} の署名",
	confession_card_unsigned: "匿名",
	confession_reply_card: "匿名の返信",
	confession_panel_title: "告白パネル",
	confession_panel_state_on: "告白は有効です",
	confession_panel_state_off: "告白は無効です",
	confession_panel_field_channel: "パネルのチャンネル",
	confession_panel_no_channel: "まだ投稿されていません",
	confession_panel_field_threads: "ディスカッションスレッド",
	confession_panel_value_on: "オン",
	confession_panel_value_off: "オフ",
	confession_panel_field_cooldown: "クールダウン",
	confession_panel_field_embed: "埋め込み",
	confession_panel_embed_default: "iHorizon のカード",
	confession_panel_embed_missing:
		"`${code}` が見つかりません。デフォルトの埋め込みを表示しています",
	confession_panel_field_button: "ボタン",
	confession_panel_channel_placeholder: "パネルを投稿するチャンネル…",
	confession_panel_action_enable: "有効にする",
	confession_panel_action_disable: "無効にする",
	confession_panel_action_threads_on: "スレッドをオン",
	confession_panel_action_threads_off: "スレッドをオフ",
	confession_panel_action_cooldown: "クールダウン",
	confession_panel_action_edit_button: "テキストと絵文字",
	confession_panel_action_reset_button: "ボタンをリセット",
	confession_panel_action_embed: "埋め込みコード",
	confession_panel_style_placeholder: "ボタンの色",
	confession_panel_style_primary: "青",
	confession_panel_style_secondary: "グレー",
	confession_panel_style_success: "緑",
	confession_panel_style_danger: "赤",
	confession_panel_modal_cooldown_title: "告白のクールダウン",
	confession_panel_modal_cooldown_label: "2回の告白の間隔",
	confession_panel_modal_cooldown_desc: "例：30s、10m、3h",
	confession_panel_modal_button_title: "パネルのボタン",
	confession_panel_modal_label_label: "テキスト",
	confession_panel_modal_label_desc: "1〜80文字。空欄：「${default}」",
	confession_panel_modal_emoji_label: "絵文字",
	confession_panel_modal_emoji_desc:
		"Unicode絵文字またはサーバー絵文字（<:name:id>）。空欄：なし",
	confession_panel_modal_embed_title: "パネルの埋め込み",
	confession_panel_modal_embed_label: "埋め込みコード",
	confession_panel_modal_embed_desc:
		"/embed で保存したコード。空欄：デフォルトの埋め込み",
	confession_panel_emoji_invalid: "ボタンに使える絵文字ではありません。",
	confession_panel_emoji_unusable:
		"この絵文字は使えません。このサーバーの絵文字を使ってください。",
	confession_panel_embed_not_found:
		"コード `${code}` の埋め込みが見つかりません。",
	confession_panel_cooldown_invalid: "無効な時間です。例：30s、10m、3h",
	confession_panel_channel_no_access:
		"${channel} を閲覧してメッセージを送信できる必要があります。",
	confession_panel_send_failed:
		"${channel} にパネルを投稿できませんでした。そこでの権限を確認してください。",
	confession_panel_posted: "${channel} にパネルを投稿しました。",
	confession_panel_saved: "保存しました。",
	confession_panel_saved_refreshed:
		"保存しました。投稿済みのパネルも更新されました。",
	confession_panel_saved_not_refreshed:
		"保存しました。投稿済みのパネルを更新できませんでした。チャンネルを選び直して再投稿してください。",
	confession_panel_expired:
		"このパネルの有効期限が切れました。もう一度コマンドを実行してください。",

	// Music library on Discord: Love button, /music playlist
	music_love_button: "いいね",
	music_love_added:
		"${emoji_Player_Love} **${track}** を「${playlist}」に追加しました。",
	music_love_already: "**${track}** はすでに「${playlist}」にあります。",
	music_love_remove_button: "「${playlist}」から削除",
	music_love_removed: "**${track}** を「${playlist}」から削除しました。",
	music_love_limit:
		"「${playlist}」がいっぱいです（最大 ${max} 曲）。先にダッシュボードのプレーヤーから削除してください。",
	music_love_unavailable: "**${track}** は「${playlist}」に追加できません。",
	music_playlist_title: "あなたの音楽ライブラリ",
	music_playlist_stats: "プレイリスト: ${playlists}/${max}",
	music_playlist_tracks: "曲数: ${count}",
	music_playlist_no_playlists:
		"プレイリストはまだありません。ダッシュボードのプレーヤーで作成できます。",
	music_playlist_empty:
		"ライブラリはまだ空です。プレーヤーの **${button}** を押すと再生中の曲を「${playlist}」に保存できます。ダッシュボードでプレイリストも作れます: ${url}",
	music_playlist_select: "プレイリストを開く",
	music_playlist_play: "再生",
	music_playlist_back: "戻る",
	music_playlist_no_tracks: "このリストは空です。",
	music_playlist_queued:
		"**${name}** をキューに追加しました（${count} 曲）。",
	music_playlist_not_found:
		"その名前のプレイリストは見つかりませんでした。ライブラリを表示します。",
	music_playlist_gone: "このプレイリストはもう存在しません。",

	// Boost message (/guildconfig set boost-message)
	boostmsg_panel_title: "ブーストメッセージ",
	boostmsg_panel_desc:
		"サーバーをブーストしたメンバーにお礼を伝え、ブーストが終わった時にはお別れを伝えましょう。",
	boostmsg_side_boost: "ブースト",
	boostmsg_side_unboost: "ブースト解除",
	boostmsg_field_status: "状態：",
	boostmsg_field_channel: "チャンネル：",
	boostmsg_field_dm: "DM：",
	boostmsg_field_text: "テキスト：",
	boostmsg_field_embed: "埋め込み：",
	boostmsg_field_message: "メッセージ",
	boostmsg_field_variables: "変数",
	boostmsg_on: "有効",
	boostmsg_off: "無効",
	boostmsg_none: "なし",
	boostmsg_default_label: "デフォルトのテキスト",
	boostmsg_text_needed_hint:
		"埋め込みがない場合、テキストはそのまま送信されます。",
	boostmsg_no_target_hint:
		"有効ですが何も送信されません：チャンネルを選ぶか DM を有効にしてください。",
	boostmsg_variables_help:
		"{boostCount}：サーバーのブースト数 · {boostTier}：ブーストレベル（0〜3）",
	boostmsg_button_enable: "有効にする",
	boostmsg_button_disable: "無効にする",
	boostmsg_button_dm_enable: "DMを有効化",
	boostmsg_button_dm_disable: "DMを無効化",
	boostmsg_button_text_enable: "テキストを有効化",
	boostmsg_button_text_disable: "テキストを無効化",
	boostmsg_button_message: "メッセージを編集",
	boostmsg_button_embed: "埋め込みコード",
	boostmsg_button_test: "テスト送信",
	boostmsg_channel_placeholder: "メッセージを投稿するチャンネル（空 = なし）",
	boostmsg_channel_invalid:
		"このチャンネルは使えません：テキストチャンネルかアナウンスチャンネルを選んでください。",
	boostmsg_channel_no_access:
		"${channel} を選ぶには、そのチャンネルを閲覧してメッセージを送れる必要があります。",
	boostmsg_channel_bot_no_access:
		"${channel} を閲覧できないか、メッセージを送れません：先にアクセス権を付与してください。",
	boostmsg_modal_message_title: "ブーストメッセージ",
	boostmsg_modal_message_label: "メッセージ（空 = デフォルト）",
	boostmsg_modal_embed_title: "埋め込みコード",
	boostmsg_modal_embed_label: "埋め込みコード（空 = なし）",
	boostmsg_embed_not_found:
		"コード `${embed_id}` で保存された埋め込みはありません：何も変更されていません。",
	boostmsg_test_tag: "ブーストメッセージのテスト（${side}）",
	boostmsg_test_nothing:
		"送信するものがありません：チャンネルを選ぶか DM を有効にしてください。",
	boostmsg_test_channel_ok: "${channel} にテストを投稿しました。",
	boostmsg_test_channel_fail:
		"${channel} にテストを投稿できませんでした（権限不足？）。",
	boostmsg_test_dm_ok: "DMでテストを送信しました。",
	boostmsg_test_dm_fail: "DMを届けられませんでした（DMが閉じられている？）。",
	boostmsg_default_boost:
		"💎 {memberMention} さん、**{guildName}** をブーストしてくれて本当にありがとう！おかげでサーバーのブーストは {boostCount} 回（レベル {boostTier}）になりました。",
	boostmsg_default_unboost:
		"{memberMention} さんは **{guildName}** のブーストを終了しました。これまでの応援、本当にありがとう！💜",

	// Bot banner (help, temporary voice panels): https://bot.ihorizon.org/assets/img/banner/ihrz_{lang}.png, rendered by the ihorizon-videos project
	banner_tagline: "ひとつのボットで、すべてを。"
} satisfies LanguageData;
