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

// Production-branch deploy watcher (hot-reload Tier 1, see
// guide/HOT_RELOAD_ROLLING_DEPLOY.md). Runs ONLY in the ShardingManager (only
// the manager can respawn shards) and ONLY when IHORIZON_DEPLOY_WATCH=1 — it is
// OFF by default. The `dev → production` merge is the deploy signal: on a new
// commit on origin/<branch> it does a rolling deploy — git reset --hard, rebuild
// the shard bundle, then respawnAll one shard at a time (the deploy flag keeps
// Lavalink resuming so music survives, see deployFlag.ts), and records a status
// log in metas/deploy_status for the dashboard.
//
// NOT runtime-tested without the full local stack; enable it only after a real
// local deploy (manager + shards + Lavalink) confirms it. A change to the
// MANAGER's own code (index.ts, this file) still needs a manual manager
// restart — the watcher only refreshes the shards.
import type { ShardingManager } from "discord.js";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import logger from "./logger.js";
import { buildShardBundle } from "./modules/shardBundle.js";
import { setDeployRestart } from "./deployFlag.js";
import { initializeDatabase } from "./database/index.js";
import type { DatabaseStructure } from "../../types/database_structure.js";
import type { ConfigData } from "../../types/configDatad.js";
import { needingHardReset, type DeployClass } from "./needingHardReset.js";

const run = promisify(execFile);

const POLL_MS = 30_000;
// Between shard respawns: must exceed a shard's reconnect + clientReady so only
// one shard is down at a time (the bot as a whole stays up).
const SHARD_DELAY_MS = 8_000;
const HISTORY_MAX = 10;

async function git(args: string[]): Promise<string> {
	const { stdout } = await run("git", args, { cwd: process.cwd() });
	return stdout.trim();
}

// Decide how a deploy applies. A soft in-process hot-swap is possible only
// when EVERY changed file is a swap-safe leaf (the needingHardReset classifier)
// AND the shards run from source (IHORIZON_NO_BUNDLE=1) — cache-busting a
// bundled shard is impossible. Anything else, or an empty/unknown diff, is a
// hard rolling restart (the safe default). Pure, so it is unit-testable.
export function planDeploy(
	changedFiles: readonly string[],
	sourceMode: boolean
): { mode: "soft" | "hard"; cls: DeployClass } {
	const cls = needingHardReset(changedFiles);
	const mode: "soft" | "hard" =
		!cls.hard && sourceMode && changedFiles.length > 0 ? "soft" : "hard";
	return { mode, cls };
}

// Ask every shard to hot-swap the changed files in place (client.hotReloadSoft,
// run through broadcastEval). Returns true only if all shards applied it; a
// single failure makes the caller fall back to a rolling restart.
async function softDeploy(
	manager: ShardingManager,
	changedFiles: readonly string[]
): Promise<boolean> {
	try {
		const results = await manager.broadcastEval(
			async (c, { changed }) => {
				const fn = (
					c as unknown as {
						hotReloadSoft?: (
							ch: string[]
						) => Promise<{ ok: boolean; reason?: string }>;
					}
				).hotReloadSoft;
				if (!fn)
					return { ok: false, reason: "shard has no hotReloadSoft" };
				try {
					return await fn(changed);
				} catch (error) {
					return { ok: false, reason: (error as Error).message };
				}
			},
			{ context: { changed: [...changedFiles] } }
		);

		const applied = results.length > 0 && results.every((r) => r && r.ok);
		if (!applied) {
			for (const r of results) {
				if (r && !r.ok) {
					logger.warn(
						`[Deploy] shard soft reload refused: ${r.reason ?? "unknown"}`
					);
				}
			}
		}
		return applied;
	} catch (error) {
		logger.warn(
			`[Deploy] soft reload broadcast failed: ${(error as Error).message}`
		);
		return false;
	}
}

export function startDeployWatcher(
	manager: ShardingManager,
	database: ConfigData["database"]
): void {
	if (process.env.IHORIZON_DEPLOY_WATCH !== "1") return;
	const branch = process.env.IHORIZON_DEPLOY_BRANCH || "production";
	logger.log(
		`[Deploy] watcher ON — origin/${branch}, every ${POLL_MS / 1000}s`.cyan
	);

	let deploying = false;
	const history: DatabaseStructure.DeployRun[] = [];

	const writeStatus = async (
		patch: Partial<DatabaseStructure.DeployStatus>
	): Promise<void> => {
		try {
			const db = await initializeDatabase(database);
			const metas = await db.table("metas");
			const prev = ((await metas.get("deploy_status")) ??
				{}) as Partial<DatabaseStructure.DeployStatus>;
			await metas.set("deploy_status", { ...prev, ...patch, history });
		} catch (error) {
			logger.warn(
				`[Deploy] status write failed: ${(error as Error).message}`
			);
		}
	};

	const tick = async (): Promise<void> => {
		if (deploying) return;

		let local: string;
		let remote: string;
		try {
			await git(["fetch", "origin", branch, "--quiet"]);
			local = await git(["rev-parse", "HEAD"]);
			remote = await git(["rev-parse", `origin/${branch}`]);
		} catch (error) {
			logger.warn(`[Deploy] fetch failed: ${(error as Error).message}`);
			return;
		}
		if (local === remote) return;

		deploying = true;
		const from = local.slice(0, 9);
		const startedAt = Date.now();

		// What changed between the deployed and the target revision, and can it
		// be applied in place (leaf-only AND the shards run from source)?
		let changedFiles: string[] = [];
		try {
			changedFiles = (
				await git(["diff", "--name-only", `${local}..${remote}`])
			)
				.split("\n")
				.map((line) => line.trim())
				.filter(Boolean);
		} catch (error) {
			logger.warn(`[Deploy] diff failed: ${(error as Error).message}`);
		}
		let mode = planDeploy(
			changedFiles,
			process.env.IHORIZON_NO_BUNDLE === "1"
		).mode;

		logger.log(
			`[Deploy] ${branch} advanced ${from} → ${remote.slice(0, 9)} — ${mode} reload (${changedFiles.length} file(s))`
				.green
		);
		await writeStatus({
			state: "deploying",
			mode,
			from,
			to: null,
			startedAt,
			finishedAt: null,
			durationMs: null,
			error: null
		});

		try {
			await git(["reset", "--hard", `origin/${branch}`]);

			// Soft: hot-swap in place, shards keep running. A shard that can't
			// apply it drops us to a rolling restart.
			if (mode === "soft") {
				const applied = await softDeploy(manager, changedFiles);
				if (!applied) {
					logger.warn(
						"[Deploy] soft reload did not fully apply — falling back to a rolling restart"
							.yellow
					);
					mode = "hard";
				}
			}

			// Hard: rebuild the shard bundle and rolling-respawn (Tier 1).
			if (mode === "hard") {
				await buildShardBundle();
				setDeployRestart(true);
				try {
					await manager.respawnAll({
						shardDelay: SHARD_DELAY_MS,
						respawnDelay: 2_000,
						timeout: -1
					});
				} finally {
					setDeployRestart(false);
				}
			}

			const to = (await git(["rev-parse", "HEAD"])).slice(0, 9);
			const durationMs = Date.now() - startedAt;
			history.unshift({
				at: startedAt,
				from,
				to,
				ok: true,
				durationMs,
				mode
			});
			history.splice(HISTORY_MAX);
			await writeStatus({
				state: "ok",
				mode,
				from,
				to,
				finishedAt: Date.now(),
				durationMs,
				shards: {
					respawned: mode === "hard" ? manager.shards.size : 0,
					total: manager.shards.size
				},
				error: null
			});
			logger.log(
				`[Deploy] ✅ ${from} → ${to} (${mode}) in ${durationMs}ms`.green
			);
		} catch (error) {
			setDeployRestart(false);
			const durationMs = Date.now() - startedAt;
			const message = (error as Error).message;
			history.unshift({
				at: startedAt,
				from,
				to: from,
				ok: false,
				durationMs,
				mode,
				error: message
			});
			history.splice(HISTORY_MAX);
			await writeStatus({
				state: "failed",
				mode,
				finishedAt: Date.now(),
				durationMs,
				error: message
			});
			logger.err(`[Deploy] ❌ failed: ${message}`.red);
		} finally {
			deploying = false;
		}
	};

	setInterval(() => {
		void tick().catch((error) =>
			logger.err(`[Deploy] tick error: ${(error as Error).message}`)
		);
	}, POLL_MS);
}
