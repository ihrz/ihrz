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
	ApplicationCommandType,
	ChatInputCommandInteraction,
	Client,
	Message,
	PermissionFlagsBits
} from "discord.js";

import { LanguageData } from "../../../../types/languageData.js";
import { Command } from "../../../../types/command.js";
import { openAntispamPanel } from "./antispamPanel.js";

export const command: Command = {
	name: "antispam",
	aliases: ["antimng"],

	description: "Manage the antispam module",
	description_localizations: {
		fr: "Gérer le module antispam",
		ja: "アンチスパムモジュールを管理",
		ru: "Управление модулем антиспама",
		"es-ES": "Gestionar el módulo antispam",
		ko: "스팸 방지 모듈 관리",
		uk: "Керування модулем антиспаму",
		de: "AntiSpam-Modul verwalten",
		it: "Gestisci il modulo antispam",
		"pt-BR": "Gerencie o módulo antispam",
		pl: "Zarządzaj modułem antyspamowym"
	},

	thinking: true,
	category: "antispam",
	type: ApplicationCommandType.ChatInput,

	permission: PermissionFlagsBits.Administrator,

	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData
	) => {
		// Guard's Typing
		if (
			!client.user ||
			!interaction.member ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		await openAntispamPanel(client, interaction, lang);
	}
};
