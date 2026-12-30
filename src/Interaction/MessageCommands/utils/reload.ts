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

import { Client, Message } from "discord.js";

import { LanguageData } from "../../../../types/languageData.js";
import { Command } from "../../../../types/command.js";

// Owner-only test command for the Phase 2 soft reload (hot-plug): give it the
// source file(s) you just edited and it swaps them in place via the engine
// (client.hotReloadSoft → core/hotReload.ts), then reports what happened. Only
// works when the bot runs from source (bun run dev); core/module changes still
// need a rolling restart, and it says so.
export const command: Command = {
	name: "reload",

	aliases: ["hotreload", "hotswap"],

	description:
		"Owner: hot-swap edited source files in place (Phase 2 soft reload) and report it",
	description_localizations: {
		fr: "Owner : recharge à chaud les fichiers source modifiés (soft reload Phase 2) et rapporte le résultat",
		ja: "オーナー専用：編集したソースファイルをその場でホットスワップ（Phase 2 ソフトリロード）して結果を報告",
		ru: "Только владелец: горячая замена изменённых исходных файлов (мягкая перезагрузка Phase 2) с отчётом",
		"es-ES":
			"Propietario: recarga en caliente los archivos fuente editados (soft reload Phase 2) e informa del resultado",
		ko: "소유자 전용: 수정한 소스 파일을 즉시 핫스왑(Phase 2 소프트 리로드)하고 결과를 보고해요",
		uk: "Лише власник: гаряча заміна змінених вихідних файлів (м'яке перезавантаження Phase 2) зі звітом",
		de: "Owner: geänderte Quelldateien im laufenden Betrieb tauschen (Phase-2-Soft-Reload) und berichten",
		it: "Proprietario: ricarica a caldo i file sorgente modificati (soft reload Phase 2) e riporta l'esito",
		"pt-BR":
			"Dono: recarrega a quente os arquivos-fonte editados (soft reload Phase 2) e informa o resultado",
		pl: "Tylko właściciel: podmiana zmienionych plików źródłowych na gorąco (miękki reload Phase 2) i raport"
	},

	thinking: false,
	category: "owner",
	type: "PREFIX_IHORIZON_COMMAND",

	permission: null,

	run: async (
		client: Client,
		message: Message,
		_lang: LanguageData,
		args?: string[]
	) => {
		if (!(await client.func.ownerHelper.isBotOwner(message.author.id)))
			return;

		// Normalise each path to the `src/…` form the engine classifies by
		// (accepts an absolute path, a repo-relative one, or a bare `src/`-less one).
		const paths = (args ?? [])
			.map((raw) => {
				let s = raw.trim().replace(/\\/g, "/").replace(/^\.\//, "");
				const i = s.indexOf("src/");
				if (i >= 0) s = s.slice(i);
				else if (s && !s.startsWith("src/")) s = `src/${s}`;
				return s;
			})
			.filter(Boolean);

		if (paths.length === 0) {
			await message.reply(
				"🔁 **Hot reload (Phase 2)** — pass the source file(s) to swap in place.\n" +
					"Example: `reload src/Interaction/MessageCommands/utils/reload.ts`\n" +
					"Only works from source (`bun run dev`). Leaf files — commands, events, functions, buttons, menus, `src/lang/*`, SVG — hot-swap; core and `src/core/modules/*` changes still need a rolling restart."
			);
			return;
		}

		if (!client.hotReloadSoft) {
			await message.reply(
				"⚠️ Hot reload is not available on this instance."
			);
			return;
		}

		const started = Date.now();
		const result = await client.hotReloadSoft(paths);
		const ms = Date.now() - started;

		if (result.ok) {
			const swapped = result.swapped ?? [];
			const head = `✅ **Hot-swapped ${swapped.length} file(s)** in ${ms} ms${result.touchesCommands ? " · slash commands re-synced" : ""}`;
			const body = swapped.length
				? `\n${swapped.map((p) => `• \`${p}\``).join("\n")}`
				: "";
			await message.reply(`${head}${body}`.slice(0, 1900));
		} else {
			const hard = result.hardPaths?.length
				? `\nHard changes: ${result.hardPaths.map((p) => `\`${p}\``).join(", ")}`
				: "";
			await message.reply(
				`⛔ **Soft reload refused** — a rolling restart is needed.\nReason: ${result.reason ?? "unknown"}${hard}`.slice(
					0,
					1900
				)
			);
		}
	}
};
