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
 * Where backups live: the documents in the `backups` table (key = backup
 * id), and each user's index in `metas` under `BACKUPS.{userId}.{backupId}`
 * (the keys of a user's object ARE the backups they own). HorizonGateway
 * counts those keys for the public profile card.
 *
 * Keys with a dot are paths into the stored JSON: an id that is not a plain
 * decimal number is never used as a key.
 */

import { backupsTable, metasTable } from "../../../Events/client/ready.js";
import type { DatabaseStructure } from "../../../../types/database_structure.js";
import { BackupNotFoundError } from "./errors.js";
import {
	backupStats,
	normalizeDocument,
	type BackupDocument,
	type FetchedBackup
} from "./format.js";

export { backupStats };

/** A user's backups: backup id to its summary. */
export type BackupIndex = DatabaseStructure.DbBackupsUserObject;
export type BackupIndexRecord = BackupIndex[string];

const DECIMAL_ID = /^\d{1,32}$/;

export const isBackupId = (id: unknown): id is string =>
	typeof id === "string" && DECIMAL_ID.test(id);

/** The stored document, normalised, with its size. Rejects BackupNotFoundError. */
export async function fetchBackup(backupId: string): Promise<FetchedBackup> {
	if (!isBackupId(backupId)) throw new BackupNotFoundError();
	const stored: unknown = await backupsTable.get(backupId);
	if (!stored || typeof stored !== "object") throw new BackupNotFoundError();
	const bytes = Buffer.byteLength(JSON.stringify(stored), "utf8");
	return {
		id: backupId,
		size: Math.round((bytes / 1024) * 100) / 100,
		data: normalizeDocument(stored)
	};
}

export async function saveDocument(document: BackupDocument): Promise<void> {
	if (!isBackupId(document.id)) {
		throw new TypeError(`Invalid backup id: ${document.id}`);
	}
	await backupsTable.set(document.id, document);
}

/** Deletes the document only; no index is touched. */
export async function remove(backupId: string): Promise<void> {
	if (!isBackupId(backupId)) return;
	await backupsTable.delete(backupId);
}

/** Every stored backup id. */
export async function list(): Promise<string[]> {
	const rows = await backupsTable.all();
	return rows.map((row: { id: string }) => row.id);
}

/** The user's index, `{}` when they have none. */
export async function getUserBackups(userId: string): Promise<BackupIndex> {
	if (!isBackupId(userId)) return {};
	const index: unknown = await metasTable.get(`BACKUPS.${userId}`);
	return index && typeof index === "object" ? (index as BackupIndex) : {};
}

/** Writes the user's index entry of a document just saved. */
export async function addToIndex(
	userId: string,
	document: BackupDocument,
	auto: boolean
): Promise<void> {
	if (!isBackupId(userId) || !isBackupId(document.id)) {
		throw new TypeError("Invalid user or backup id");
	}
	const entry: BackupIndexRecord = {
		guildName: document.name,
		guildId: document.guildID,
		createdTimestamp: document.createdTimestamp,
		components: [...(document.components ?? [])],
		auto,
		...backupStats(document)
	};
	await metasTable.set(`BACKUPS.${userId}.${document.id}`, entry);
}

/** Deletes the document and the user's index entry (callers check ownership first). */
export async function removeForUser(
	userId: string,
	backupId: string
): Promise<void> {
	if (!isBackupId(backupId)) return;
	await remove(backupId);
	if (isBackupId(userId)) {
		await metasTable.delete(`BACKUPS.${userId}.${backupId}`);
	}
}
