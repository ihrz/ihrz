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

// Throwaway owner command to PROVE the Phase 2 hot-plug end to end: it is a
// brand-new leaf-only file, so deploying it (nothing hard in the diff) should
// soft-swap in place — no shard restart, music keeps playing. Run it after the
// deploy: if it answers without an uptime reset, the hot-swap worked. Edit the
// hard-coded "build #" line, redeploy, and watch the reply change live. Safe to
// delete once hot-plug is confirmed.
export const command: Command = {
	name: "kisakayv2",

	aliases: ["kisav2"],

	description:
		"Owner: throwaway command to prove the Phase 2 hot-plug (edit the build line, redeploy, watch it swap)",
	description_localizations: {
		fr: "Owner : commande jetable pour prouver le hot-plug Phase 2 (changez la ligne build, redéployez, voyez le swap)",
		ja: "オーナー専用：Phase 2 ホットプラグ検証用の使い捨てコマンド（build 行を変えて再デプロイし差し替えを確認）",
		ru: "Только владелец: одноразовая команда для проверки горячей замены Phase 2 (измените строку build, передеплойте, смотрите подмену)",
		"es-ES":
			"Propietario: comando desechable para probar el hot-plug de Phase 2 (edita la línea build, redespliega y observa el swap)",
		ko: "소유자 전용: Phase 2 핫플러그 검증용 임시 명령어(build 줄을 수정해 재배포하고 교체를 확인)",
		uk: "Лише власник: одноразова команда для перевірки гарячої заміни Phase 2 (змініть рядок build, передеплойте, дивіться підміну)",
		de: "Owner: Wegwerf-Befehl zum Testen des Phase-2-Hot-Plug (Build-Zeile ändern, neu deployen, Austausch beobachten)",
		it: "Proprietario: comando usa e getta per provare l'hot-plug di Phase 2 (modifica la riga build, ridistribuisci, osserva lo swap)",
		"pt-BR":
			"Dono: comando descartável para provar o hot-plug da Phase 2 (edite a linha build, reimplante e veja a troca)",
		pl: "Tylko właściciel: jednorazowa komenda do testu hot-plug Phase 2 (zmień linię build, wdróż ponownie, obserwuj podmianę)"
	},

	thinking: false,
	category: "owner",
	type: "PREFIX_IHORIZON_COMMAND",

	permission: null,

	run: async (client: Client, message: Message, _lang: LanguageData) => {
		if (!(await client.func.ownerHelper.isBotOwner(message.author.id)))
			return;

		await message.reply(
			"🧪 **kisakay v2 — hot-plug test, build #3.**\n" +
				"If you can read this after a deploy with NO restart (music still playing), the Phase 2 soft reload worked. ✨\n" +
				"Edit this line to `build #4`, redeploy, and run it again to watch it swap live."
		);
	}
};
