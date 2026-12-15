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

/*
 * A restore: pick the parts, clear what they replace, then run the stages
 * in this order. The order matters: roles before channels (overwrites name
 * roles), channels before the settings that point at channels, channels
 * and roles before AutoMod and members.
 */

import type { Guild, MessageMentionOptions } from "discord.js";

import {
	type BackupComponent,
	componentsOf,
	MAX_MESSAGES_PER_CHANNEL,
	normalizeComponents
} from "../components.js";
import type { BackupDocument } from "../format.js";
import { download, type Download } from "../media.js";
import { restoreEmojis, restoreStickers } from "./assets.js";
import { restoreChannels, restorePermissionsOnly } from "./channels.js";
import { clearBeforeRestore } from "./clear.js";
import { Tally, type RestoreContext, type RestoreReport } from "./context.js";
import { restoreEvents } from "./events.js";
import { restoreMembers } from "./members.js";
import { restoreAutoMod, restoreBans } from "./moderation.js";
import { restoreRoles } from "./roles.js";
import { restoreChannelSettings, restoreGuildSettings } from "./settings.js";

export interface RestoreOptions {
	/** Parts to restore, among those the backup holds. Default: all of them. */
	components?: readonly string[];
	/** false skips the clear phase. */
	clearGuildBeforeRestore?: boolean;
	/** Unset or -1: every stored message; 0: none; N: the newest N per channel and thread. */
	maxMessagesPerChannel?: number;
	/** Mentions of replayed messages (default: nobody is pinged). */
	allowedMentions?: MessageMentionOptions;
}

export interface RestoreDeps {
	download: Download;
	now: () => number;
}

const DEFAULT_DEPS: RestoreDeps = { download, now: () => Date.now() };

export interface RestoreStage {
	/** The report entry the stage counts into. */
	part: BackupComponent;
	/** Whether the stage runs for these parts. */
	runs: (parts: ReadonlySet<BackupComponent>) => boolean;
	run: (ctx: RestoreContext) => Promise<void>;
}

const when = (part: BackupComponent) => (parts: ReadonlySet<BackupComponent>) =>
	parts.has(part);

/** Every stage, in the order they run. */
export const RESTORE_STAGES: readonly RestoreStage[] = [
	{ part: "settings", runs: when("settings"), run: restoreGuildSettings },
	{ part: "roles", runs: when("roles"), run: restoreRoles },
	{ part: "channels", runs: when("channels"), run: restoreChannels },
	{
		part: "permissions",
		runs: (parts) => !parts.has("channels") && parts.has("permissions"),
		run: restorePermissionsOnly
	},
	{ part: "settings", runs: when("settings"), run: restoreChannelSettings },
	{ part: "emojis", runs: when("emojis"), run: restoreEmojis },
	{ part: "stickers", runs: when("stickers"), run: restoreStickers },
	{ part: "bans", runs: when("bans"), run: restoreBans },
	{ part: "automod", runs: when("automod"), run: restoreAutoMod },
	{ part: "events", runs: when("events"), run: restoreEvents },
	{ part: "members", runs: when("members"), run: restoreMembers }
];

/** The parts a load restores: the stored ones, narrowed to `requested` when given. */
export function partsToRestore(
	document: BackupDocument,
	requested?: readonly string[]
): BackupComponent[] {
	const stored = componentsOf(document);
	if (!requested) return stored;
	const asked = new Set(normalizeComponents(requested));
	return stored.filter((part) => asked.has(part));
}

function messageLimit(
	parts: ReadonlySet<BackupComponent>,
	requested: number | undefined
): number {
	if (!parts.has("messages")) return 0;
	if (requested === undefined) return MAX_MESSAGES_PER_CHANNEL;
	if (requested < 0) return Infinity;
	return Math.floor(requested);
}

/** Restores a normalised document on `guild` (no lock: see `load`). */
export async function restoreDocument(
	guild: Guild,
	document: BackupDocument,
	options: RestoreOptions = {},
	deps: RestoreDeps = DEFAULT_DEPS
): Promise<RestoreReport> {
	const parts = new Set(partsToRestore(document, options.components));
	if (options.clearGuildBeforeRestore !== false) {
		await clearBeforeRestore(guild, parts, document);
	}
	const ctx: RestoreContext = {
		guild,
		document,
		parts,
		tally: new Tally(),
		download: deps.download,
		now: deps.now,
		messageLimit: messageLimit(parts, options.maxMessagesPerChannel),
		allowedMentions: options.allowedMentions ?? { parse: [] },
		memberPresence: new Map(),
		replays: []
	};
	for (const stage of RESTORE_STAGES) {
		if (!stage.runs(parts)) continue;
		ctx.tally.open(stage.part);
		await stage.run(ctx);
	}
	for (const replay of ctx.replays) {
		await replay();
	}
	return ctx.tally.report;
}
