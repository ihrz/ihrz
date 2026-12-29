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

import { Client, ClientEvents, RestEvents } from "discord.js";

import logger from "../logger.js";

import { BotEvent } from "../../../types/event.js";
import { ExportedFiles } from "../modules/exportsManifest.js";

// Bind one event file's handler and remember the EXACT bound listener on
// `client.eventRegistry`, keyed by its manifest path (one listener per file).
// discord.js's own `.bind(null, client)` returns a new function each call, so
// without storing it a reload could not `client.off` the previous version and
// would double-fire the event (hot-reload Tier 2, see
// guide/HOT_RELOAD_ROLLING_DEPLOY.md).
function bindEvent(
	client: Client,
	imported: ExportedFiles[string],
	filePath: string
): void {
	const source = (imported.event ?? imported.restEvent) as
		| BotEvent
		| undefined;

	if (!source) return;

	const rest = !imported.event;
	const listener = source.run.bind(null, client) as (
		...args: unknown[]
	) => Promise<unknown>;

	if (rest) {
		client.rest.on(source.name as keyof RestEvents, listener);
	} else {
		client.on(source.name as keyof ClientEvents, listener);
	}

	client.eventRegistry.set(filePath, { name: source.name, rest, listener });
}

async function loadEvents(client: Client): Promise<void> {
	const { default: files } = await import("../../exports/events.ts");
	const entries = Object.entries(files as ExportedFiles);

	for (const [filePath, imported] of entries) {
		if (client.eventRegistry.has(filePath)) {
			logger.warn(`Event ${filePath} already loaded. Skipping.`);
			continue;
		}
		bindEvent(client, imported, filePath);
	}

	logger.log(
		`${client.config.console.emojis.OK} >> Loaded ${entries.length} events.`
	);
}

// Hot-reload one event file: detach the listener bound from its previous
// version (if any) before binding the fresh module in its place. Safe to call
// for a brand-new file (nothing to detach). Used by the soft-reload path
// (src/core/hotReload.ts); a plain re-run of the loader would double-fire.
export function reloadEvent(
	client: Client,
	filePath: string,
	imported: ExportedFiles[string]
): void {
	const previous = client.eventRegistry.get(filePath);

	if (previous) {
		if (previous.rest) {
			client.rest.off(
				previous.name as keyof RestEvents,
				previous.listener
			);
		} else {
			client.off(previous.name as keyof ClientEvents, previous.listener);
		}
		client.eventRegistry.delete(filePath);
	}

	bindEvent(client, imported, filePath);
}

export default loadEvents;
