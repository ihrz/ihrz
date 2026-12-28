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

// Deploy flag (hot-reload Tier 1, see guide/HOT_RELOAD_ROLLING_DEPLOY.md).
//
// The ShardingManager raises this file flag around a rolling deploy
// (git fetch/reset on `production` + respawnAll) and clears it afterwards.
// A shard being respawned for a deploy reads it on SIGTERM and KEEPS its
// Lavalink session resuming (RESUME_SECONDS) so the fresh shard restores the
// players — instead of dropping them as it would on a real shutdown.
//
// File-based on purpose: it has to cross the manager↔shard process boundary
// (same as the H24/7 hints), and env vars are fixed at spawn so they can't
// signal an already-running shard that is being killed.
import { existsSync, writeFileSync, rmSync } from "node:fs";
import path from "node:path";

export const DEPLOY_FLAG_PATH = path.join(process.cwd(), ".ihorizon-deploy");

/** True while a rolling deploy is in progress (manager raised the flag). */
export function isDeployRestart(): boolean {
	return existsSync(DEPLOY_FLAG_PATH);
}

/** Raise (true) or clear (false) the deploy flag. Best effort. */
export function setDeployRestart(on: boolean): void {
	try {
		if (on) writeFileSync(DEPLOY_FLAG_PATH, `${Date.now()}\n`);
		else rmSync(DEPLOY_FLAG_PATH, { force: true });
	} catch {
		// A stale flag only keeps resume armed a little longer (RESUME_SECONDS
		// bounds it), so a filesystem hiccup here is not worth crashing over.
	}
}
