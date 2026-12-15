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
 * iHorizon's backup engine: what `client.backup` is (core.ts assigns this
 * module's namespace). An original implementation, written from the
 * behaviour and the stored format only.
 *
 *   format.ts      the stored document and the reading of older shapes
 *   capture/       reading a server, part by part
 *   restore/       the clear phase and the ordered restore stages
 *   store.ts       the `backups` table and each user's index in `metas`
 *   jobs.ts        create / createForUser / load (locks, limits)
 *   components.ts  part names, limits, schedules and rotation (pure)
 *   schedule.ts    automatic backups
 */

export {
	BackupBusyError,
	BackupEmptyError,
	BackupLimitError,
	BackupNotFoundError
} from "./errors.js";
export { isGuildBusy, isUserCreating } from "./locks.js";
export {
	backupStats,
	fetchBackup,
	getUserBackups,
	list,
	remove,
	removeForUser,
	type BackupIndex
} from "./store.js";
export { create, createForUser, load } from "./jobs.js";
export * from "./components.js";
export {
	getSchedule,
	removeSchedule,
	runDueBackupSchedules,
	saveSchedule
} from "./schedule.js";
export type { BackupDocument, FetchedBackup } from "./format.js";
export type { RestoreReport } from "./restore/context.js";
export type { CaptureOptions } from "./capture/guild.js";
export type { RestoreOptions } from "./restore/run.js";
