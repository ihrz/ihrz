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

export default async (
	client: Client,
	manifests?: { messageApp: ExportedFiles; userApp: ExportedFiles }
) => {
	const register = (files: ExportedFiles) => {
		for (const { command } of Object.values(files)) {
			client.applicationsCommands.set(command.name, {
				type: command.type,
				run: command.run,
				name: command.name,
				thinking: command.thinking,
				permission: command.permission,
				integration_types: command.integration_types || [0],
				contexts: command.contexts
			});
		}
	};

	// `manifests` lets the soft-reload path feed freshly cache-busted modules;
	// at boot it is undefined and the committed manifests are imported as before.
	/**  Load MessageApplicationCommands */
	register(
		manifests?.messageApp ??
			(await import("../../exports/messageApplicationCommands.ts"))
				.default
	);

	/**  Load UserApplicationCommands */
	register(
		manifests?.userApp ??
			(await import("../../exports/userApplicationCommands.ts")).default
	);
};
