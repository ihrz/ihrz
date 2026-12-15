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
 * The operations the bot runs: a capture saved under its id, a user's
 * backup (lock, limit, index entry) and a load (lock). Commands, panels,
 * dashboard actions and schedules all go through these.
 */

import type { Guild } from "discord.js";

import { MAX_BACKUPS_PER_USER, normalizeComponents } from "./components.js";
import { captureGuild, type CaptureOptions } from "./capture/guild.js";
import { BackupEmptyError, BackupLimitError } from "./errors.js";
import { normalizeDocument, type BackupDocument } from "./format.js";
import { claimCapture, claimRestore } from "./locks.js";
import { restoreDocument, type RestoreOptions } from "./restore/run.js";
import type { RestoreReport } from "./restore/context.js";
import {
	addToIndex,
	fetchBackup,
	getUserBackups,
	remove,
	saveDocument
} from "./store.js";

/** Captures the server and saves the document (no lock, no limit, no index). */
export async function create(
	guild: Guild,
	options: CaptureOptions = {}
): Promise<BackupDocument> {
	const document = await captureGuild(guild, options);
	await saveDocument(document);
	return document;
}

export interface CreateForUserOptions {
	/** Marks the backup as automatic (schedules). */
	auto?: boolean;
	/** Skips the per-user limit (schedules rotate instead). */
	bypassLimit?: boolean;
}

/**
 * A backup owned by `userId`. Rejects BackupBusyError (this user or this
 * server already busy), BackupLimitError, or BackupEmptyError when no part
 * could be read (nothing is kept then).
 */
export async function createForUser(
	guild: Guild,
	userId: string,
	components: readonly string[],
	options: CreateForUserOptions = {}
): Promise<{ data: BackupDocument; count: number }> {
	const release = claimCapture(userId, guild.id);
	try {
		const count = Object.keys(await getUserBackups(userId)).length;
		if (!options.bypassLimit && count >= MAX_BACKUPS_PER_USER) {
			throw new BackupLimitError();
		}
		const data = await create(guild, {
			components: normalizeComponents(components)
		});
		if (!data.components?.length) {
			await remove(data.id);
			throw new BackupEmptyError();
		}
		await addToIndex(userId, data, options.auto === true);
		return { data, count: count + 1 };
	} finally {
		release();
	}
}

/**
 * Restores a backup (a document, or the id of a stored one) on `guild`.
 * Rejects BackupBusyError, or BackupNotFoundError for an unknown id; a
 * failure inside the restore is counted in the report, never thrown.
 */
export async function load(
	backup: BackupDocument | string,
	guild: Guild,
	options: RestoreOptions = {}
): Promise<RestoreReport> {
	const release = claimRestore(guild.id);
	try {
		const document =
			typeof backup === "string"
				? (await fetchBackup(backup)).data
				: normalizeDocument(backup);
		return await restoreDocument(guild, document, options);
	} finally {
		release();
	}
}
