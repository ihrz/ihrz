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
 * One backup operation at a time per server and per user, in this process.
 * A server lives on one shard, so its lock holds everywhere; a user's lock
 * holds on this shard only.
 */

import { BackupBusyError } from "./errors.js";

const restoring = new Set<string>();
const capturing = new Set<string>();
const creating = new Set<string>();

/** True while a load or a capture runs on that server. */
export function isGuildBusy(guildId: string): boolean {
	return restoring.has(guildId) || capturing.has(guildId);
}

/** True while that user's backup is being created. */
export function isUserCreating(userId: string): boolean {
	return creating.has(userId);
}

/**
 * Claims the user and the server for a capture, or throws BackupBusyError.
 * Synchronous: two calls in a row can never both succeed. Returns the
 * release, to call once (in a `finally`).
 */
export function claimCapture(userId: string, guildId: string): () => void {
	if (creating.has(userId) || isGuildBusy(guildId)) {
		throw new BackupBusyError();
	}
	creating.add(userId);
	capturing.add(guildId);
	return () => {
		creating.delete(userId);
		capturing.delete(guildId);
	};
}

/** Claims the server for a load, or throws BackupBusyError. */
export function claimRestore(guildId: string): () => void {
	if (isGuildBusy(guildId)) throw new BackupBusyError();
	restoring.add(guildId);
	return () => {
		restoring.delete(guildId);
	};
}
