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

import { Client } from "discord.js";

import { ExportedFiles } from "../modules/exportsManifest.js";

// Export keys are file names: "name.ts" registers as "name".
const baseName = (file: string) => file.slice(0, -".ts".length);

export default async (client: Client) => {
	const { default: buttons } = await import("../../exports/buttons.ts");

	for (const [file, module] of Object.entries(buttons as ExportedFiles)) {
		client.buttons.set(baseName(file), module.default || module);
	}

	const { default: functions } = await import("../../exports/functions.ts");

	for (const [file, module] of Object.entries(functions as ExportedFiles)) {
		// A file with a default export is exposed AS that default (so it stays
		// callable: client.func.<file>(...)), with its NAMED exports merged onto
		// it too, so client.func.<file>.<name> also works. Files without a default
		// expose the whole namespace. Mirrors the DiDefault<> type in the typator.
		const value =
			module.default != null
				? Object.assign(module.default as object, module)
				: module;
		(client.func as unknown as Record<string, unknown>)[baseName(file)] =
			value;
	}

	const { default: modules } = await import("../../exports/modules.ts");

	// Read-only DI surface: every top-level core/modules file is reachable at
	// client.modules.<file>.<export>. Commands/events use this instead of
	// importing functions from files (see guide/HOT_RELOAD_ROLLING_DEPLOY.md).
	for (const [file, module] of Object.entries(modules as ExportedFiles)) {
		(client.modules as unknown as Record<string, unknown>)[baseName(file)] =
			module;
	}

	const { default: selectMenus } =
		await import("../../exports/selectMenus.ts");

	for (const [file, module] of Object.entries(selectMenus as ExportedFiles)) {
		client.selectmenu.set(baseName(file), module.default || module);
	}
};
