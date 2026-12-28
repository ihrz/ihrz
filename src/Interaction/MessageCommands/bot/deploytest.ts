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
import { Command } from "../../../../types/command.js";

// Hidden self-test for the rolling-deploy watcher (deployWatcher.ts). Pushing
// this command to origin/production makes the running bot answer `!deploytest`
// once the watcher rolling-deploys it; reverting the commit makes it stop
// answering. Throwaway — remove once the deploy path is confirmed.
export const command: Command = {
	name: "deploytest",
	description: "Rolling-deploy hot-reload self-test (hidden).",
	description_localizations: {
		fr: "Auto-test du déploiement à chaud (caché).",
		ja: "ローリングデプロイの自己テスト（非表示）。",
		ru: "Самопроверка горячего развёртывания (скрыто).",
		"es-ES": "Autoprueba del despliegue en caliente (oculto).",
		ko: "롤링 배포 자가 테스트(숨김).",
		uk: "Самоперевірка гарячого розгортання (приховано).",
		de: "Selbsttest des rollierenden Deployments (versteckt).",
		it: "Autotest del deploy a caldo (nascosto).",
		"pt-BR": "Autoteste do deploy contínuo (oculto).",
		pl: "Autotest wdrożenia na gorąco (ukryte)."
	},
	thinking: false,
	category: "404",
	type: "PREFIX_IHORIZON_COMMAND",
	permission: null,
	run: async (client: Client, interaction: Message) => {
		await interaction.reply({
			content: "✅ `deploytest` v1 chargé — le rolling-deploy fonctionne."
		});
	}
};
