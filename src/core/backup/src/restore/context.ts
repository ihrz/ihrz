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
 * What every restore stage shares: the document, the parts being restored,
 * and the report. Each Discord call of a stage is one counted step: it ends
 * as `ok` or `failed`, is logged when it fails, and never stops the restore.
 */

import type { Guild, MessageMentionOptions } from "discord.js";

import type { BackupComponent } from "../components.js";
import type { BackupDocument } from "../format.js";
import type { Download } from "../media.js";

/** Audit-log reason of every change a restore makes. */
export const REASON = "[Backup System]";

export interface PartReport {
	ok: number;
	failed: number;
}

/** Part name to its counts, for each stage that ran. Messages are never counted. */
export type RestoreReport = Partial<Record<BackupComponent, PartReport>>;

/** Returned by a step that turned out to have nothing to do: counted neither way. */
export const SKIPPED = Symbol("skipped");

export class Tally {
	readonly report: RestoreReport = {};

	/** Makes the part appear in the report, even if nothing gets counted. */
	open(part: BackupComponent): PartReport {
		return (this.report[part] ??= { ok: 0, failed: 0 });
	}

	/** Runs one counted step; true when it succeeded. */
	async step(
		part: BackupComponent,
		label: string,
		action: () => Promise<unknown>
	): Promise<boolean> {
		const entry = this.open(part);
		try {
			if ((await action()) === SKIPPED) return false;
			entry.ok++;
			return true;
		} catch (error) {
			entry.failed++;
			logger.warn(`Backup restore: ${label}: ${error}`);
			return false;
		}
	}

	/** Like `step`, for an action whose result is needed: undefined when it failed. */
	async produce<T>(
		part: BackupComponent,
		label: string,
		action: () => Promise<T>
	): Promise<T | undefined> {
		const result: { value?: T } = {};
		const done = await this.step(part, label, async () => {
			result.value = await action();
		});
		return done ? result.value : undefined;
	}
}

export interface RestoreContext {
	guild: Guild;
	document: BackupDocument;
	parts: ReadonlySet<BackupComponent>;
	tally: Tally;
	download: Download;
	now: () => number;
	/** Messages replayed per channel and thread: 0 none, Infinity all, N the newest N. */
	messageLimit: number;
	allowedMentions: MessageMentionOptions;
	/** Member overwrites: whether each user is on the server (asked once per restore). */
	memberPresence: Map<string, boolean>;
	/**
	 * Message replays queued by the channels stage, run once every stage is
	 * done: the server is rebuilt first, the slow webhook replay comes last.
	 */
	replays: Array<() => Promise<void>>;
}
