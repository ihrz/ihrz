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
	ChatInputCommandInteraction,
	Client,
	Message,
	PermissionFlagsBits
} from "discord.js";

import { Command } from "../../../../types/command.js";
import { Option } from "../../../../types/option.js";
import { LanguageData } from "../../../../types/languageData.js";
import { DatabaseStructure } from "../../../../types/database_structure.js";

function getCommandChoices(client: Client): string[] {
	const choices: string[] = [];

	const getCommandChoices = (command: Command | Option, parentName = "") => {
		const commandName = parentName
			? `${parentName} ${command.name}`
			: command.name;
		choices.push(commandName);

		if (command.options) {
			command.options.forEach((option) => {
				if (
					option.type ===
						ApplicationCommandOptionType.SubcommandGroup ||
					option.type === ApplicationCommandOptionType.Subcommand
				) {
					getCommandChoices(option, commandName);
				}
			});
		}
	};

	client.commands.forEach((command: Command) => {
		getCommandChoices(command);
	});

	return choices;
}

function parseWindowTime(client: Client, value: string | null): number | null {
	if (!value) return null;

	const parsed = client.timeCalculator.to_ms(value);
	if (!parsed || parsed <= 0) return null;

	return parsed;
}

function formatRateLimit(
	limit: DatabaseStructure.CommandRateLimit,
	lang: LanguageData,
	client: Client
): string {
	return lang.commandlimit_current_value
		.replace("${count}", limit.count.toString())
		.replace(
			"${time}",
			client.timeCalculator.to_beautiful_string(limit.windowMs, lang)
		);
}

function resolveCommand(
	client: Client,
	requestedCommand: string
): Command | Option | undefined {
	const commandParts = requestedCommand.split(" ");

	if (commandParts.length === 1) {
		return client.commands.get(requestedCommand);
	}

	return client.subCommands.get(requestedCommand);
}

function buildListEmbed(
	client: Client,
	lang: LanguageData,
	entries: [string, DatabaseStructure.CommandRateLimit][]
) {
	return client.modules.uiCard.buildCard({
		accent: client.modules.uiCard.ACCENT.info,
		emoji: client.iHorizon_Emojis.AntiSpam_Timer,
		title: lang.commandlimit_list_title,
		description: entries
			.map(([commandPath, limit]) =>
				lang.commandlimit_list_item
					.replace("${command}", commandPath)
					.replace("${limit}", formatRateLimit(limit, lang, client))
			)
			.join("\n")
	});
}

export const command: Command = {
	name: "commandlimit",

	description: "Manage command rate limits",
	description_localizations: {
		fr: "Gérer les limites de commandes",
		ja: "コマンドのレート制限を管理",
		ru: "Управление лимитами команд",
		"es-ES": "Gestionar límites de velocidad de comandos",
		ko: "명령어 사용 제한 관리",
		uk: "Керувати лімітами використання команд",
		de: "Befehls-Ratenlimits verwalten",
		it: "Gestisci i limiti di frequenza dei comandi",
		"pt-BR": "Gerencie os limites de uso dos comandos",
		pl: "Zarządzaj limitami użycia komend"
	},

	options: [
		{
			name: "action",
			description: "Action to apply on command limits",
			description_localizations: {
				fr: "Action à appliquer sur les limites de commandes",
				ja: "コマンド制限に適用するアクション",
				ru: "Действие для применения к лимитам команд",
				"es-ES": "Acción a aplicar en los límites de comandos",
				ko: "명령어 사용 제한에 적용할 작업",
				uk: "Дія над лімітами команд",
				de: "Auf Befehlslimits anzuwendende Aktion",
				it: "Azione da applicare ai limiti dei comandi",
				"pt-BR": "Ação a aplicar nos limites de comandos",
				pl: "Akcja do zastosowania dla limitów komend"
			},
			type: ApplicationCommandOptionType.String,
			required: true,
			choices: [
				{
					name: "Set",
					name_localizations: {
						fr: "Définir",
						ja: "set",
						ru: "set",
						"es-ES": "set",
						ko: "설정",
						uk: "Встановити",
						de: "Festlegen",
						it: "Imposta",
						"pt-BR": "Definir",
						pl: "Ustaw"
					},
					value: "set"
				},
				{
					name: "Reset",
					name_localizations: {
						fr: "Réinitialiser",
						ja: "reset",
						ru: "reset",
						"es-ES": "reset",
						ko: "초기화",
						uk: "Скинути",
						de: "Zurücksetzen",
						it: "Reimposta",
						"pt-BR": "Redefinir",
						pl: "Zresetuj"
					},
					value: "reset"
				},
				{
					name: "List",
					name_localizations: {
						fr: "Lister",
						ja: "list",
						ru: "list",
						"es-ES": "list",
						ko: "목록",
						uk: "Список",
						de: "Liste",
						it: "Elenco",
						"pt-BR": "Lista",
						pl: "Lista"
					},
					value: "list"
				}
			],
			permission: null
		},
		{
			name: "command",
			description: "Search the command or subcommand",
			description_localizations: {
				fr: "Rechercher la commande ou la sous-commande",
				ja: "コマンドまたはサブコマンドを検索",
				ru: "Искать команду или подкоманду",
				"es-ES": "Buscar el comando o subcomando",
				ko: "명령어 또는 하위 명령어 검색",
				uk: "Пошук команди або підкоманди",
				de: "Befehl oder Unterbefehl suchen",
				it: "Cerca il comando o sottocomando",
				"pt-BR": "Busca o comando ou subcomando",
				pl: "Wyszukaj komendę lub podkomendę"
			},
			autocomplete: true,
			type: ApplicationCommandOptionType.String,
			required: false,
			permission: null
		},
		{
			name: "count",
			description: "Maximum number of uses in the window",
			description_localizations: {
				fr: "Nombre maximum d'utilisations dans la fenêtre",
				ja: "ウィンドウ内の最大使用回数",
				ru: "Максимальное количество использований в окне",
				"es-ES": "Número máximo de usos en la ventana",
				ko: "기간 내 최대 사용 횟수",
				uk: "Максимальна кількість використань за проміжок",
				de: "Maximale Nutzungen im Zeitfenster",
				it: "Numero massimo di utilizzi nella finestra",
				"pt-BR": "Número máximo de usos na janela",
				pl: "Maks. liczba użyć w oknie czasowym"
			},
			type: ApplicationCommandOptionType.Integer,
			required: false,
			permission: null
		},
		{
			name: "window-time",
			description: "Time window like 10s, 1m, 5m, 1h",
			description_localizations: {
				fr: "Fenêtre de temps comme 10s, 1m, 5m, 1h",
				ja: "時間枠（例: 10s, 1m, 5m, 1h）",
				ru: "Временное окно, например 10с, 1м, 5м, 1ч",
				"es-ES": "Ventana de tiempo como 10s, 1m, 5m, 1h",
				ko: "시간 범위 (예: 10s, 1m, 5m, 1h)",
				uk: "Проміжок часу, наприклад 10s, 1m, 5m, 1h",
				de: "Zeitfenster wie 10s, 1m, 5m, 1h",
				it: "Finestra di tempo come 10s, 1m, 5m, 1h",
				"pt-BR": "Janela de tempo como 10s, 1m, 5m, 1h",
				pl: "Okno czasowe, np. 10s, 1m, 5m, 1h"
			},
			type: ApplicationCommandOptionType.String,
			required: false,
			permission: null
		}
	],

	thinking: true,
	category: "guildconfig",
	type: ApplicationCommandType.ChatInput,
	permission: PermissionFlagsBits.Administrator,
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData,
		args
	) => {
		const opts = client.func.method.options(interaction, args);
		const action = opts.string("action", 0, true);

		const requestedCommand = opts.string("command", 1);

		if (action === "list") {
			const limits = (await client.db.get(
				`${interaction.guildId}.UTILS.COMMAND_LIMITS`
			)) as DatabaseStructure.UtilsCommandLimitsData | undefined;

			if (!limits || Object.keys(limits).length === 0) {
				await client.func.method.interactionSend(interaction, {
					content: lang.commandlimit_list_empty
				});
				return;
			}

			const entries = Object.entries(limits).sort((a, b) =>
				a[0].localeCompare(b[0])
			);
			await client.modules.uiCard.sendCard(
				client,
				interaction,
				buildListEmbed(client, lang, entries)
			);
			return;
		}

		if (!requestedCommand) {
			await client.func.method.interactionSend(interaction, {
				content: lang.commandlimit_missing_command
			});
			return;
		}

		const fetchedCommand = resolveCommand(client, requestedCommand);
		if (!fetchedCommand) {
			await client.func.method.interactionSend(interaction, {
				content: lang.var_unreachable_command
			});
			return;
		}

		if (action === "reset") {
			const existingLimit = (await client.db.get(
				`${interaction.guildId}.UTILS.COMMAND_LIMITS.${requestedCommand}`
			)) as DatabaseStructure.CommandRateLimit | undefined;
			if (!existingLimit) {
				await client.func.method.interactionSend(interaction, {
					content: lang.commandlimit_reset_missing.replace(
						"${command}",
						requestedCommand
					)
				});
				return;
			}

			await client.db.delete(
				`${interaction.guildId}.UTILS.COMMAND_LIMITS.${requestedCommand}`
			);
			await client.modules.uiCard.sendCard(
				client,
				interaction,
				client.modules.uiCard.notice(
					"success",
					lang.commandlimit_reset_success.replace(
						"${command}",
						requestedCommand
					)
				)
			);
			return;
		}

		const count = opts.integer("count", 2);

		const windowTimeInput = opts.string("window-time", 3);

		const windowMs = parseWindowTime(client, windowTimeInput);

		if (!count || count <= 0 || !windowMs) {
			await client.func.method.interactionSend(interaction, {
				content: lang.commandlimit_invalid_value
			});
			return;
		}

		const payload: DatabaseStructure.CommandRateLimit = {
			count,
			windowMs
		};

		await client.db.set(
			`${interaction.guildId}.UTILS.COMMAND_LIMITS.${requestedCommand}`,
			payload
		);

		await client.modules.uiCard.sendCard(
			client,
			interaction,
			client.modules.uiCard.notice(
				"success",
				lang.commandlimit_set_success
					.replace("${command}", requestedCommand)
					.replace("${limit}", formatRateLimit(payload, lang, client))
			)
		);
	},
	async autocomplete(client, interaction) {
		const focusedOption = interaction.options.getFocused(true);
		const choices: string[] = [];

		if (focusedOption.name === "command") {
			choices.push(...getCommandChoices(client));
		}

		const filtered = choices
			.filter(
				(choice) =>
					choice.includes(focusedOption.value) ||
					choice.startsWith(focusedOption.value)
			)
			.slice(0, 25);

		await interaction.respond(
			filtered.map((choice) => ({
				name: choice,
				value: choice
			}))
		);
	}
};
