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
 * Errors of the backup engine. Callers recognise them by `name`
 * (`hasErrorName`), never by class or message: keep each name as it is.
 */

/** The user already holds MAX_BACKUPS_PER_USER backups. */
export class BackupLimitError extends Error {
	constructor() {
		super("Backup limit reached");
		this.name = "BackupLimitError";
	}
}

/** A capture or a load already runs for this user or this server. */
export class BackupBusyError extends Error {
	constructor() {
		super("A backup operation is already running");
		this.name = "BackupBusyError";
	}
}

/** No document under that id (never stored, deleted, or lost with an older storage). */
export class BackupNotFoundError extends Error {
	constructor() {
		super("No backup found");
		this.name = "BackupNotFoundError";
	}
}

/** Every selected part failed: nothing is kept. */
export class BackupEmptyError extends Error {
	constructor() {
		super("Nothing could be read");
		this.name = "BackupEmptyError";
	}
}
