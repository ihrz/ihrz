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

// Tier 2 in-process hot-swap (see guide/HOT_RELOAD_ROLLING_DEPLOY.md). Given
// the leaf files a deploy changed, re-import them into the LIVE process and
// rebind them on the client, with no shard restart. Only runs from source
// (not the bundle), and only for leaf, stateless code the `needingHardReset`
// classifier marks swap-safe; anything else needs a rolling restart (Tier 1).
//
// Import mechanism (Bun-specific): Bun caches modules by resolved path and
// IGNORES query strings, so `import(url + "?v=hash")` does NOT give a fresh
// module. The only way to re-read a changed file is under a NEW path. We copy
// the file to a uniquely named sibling in the SAME directory, so its relative
// imports still resolve to the already-cached real modules (same discord.js,
// same globals, same stateful singletons), import that, then delete it. Only
// the one leaf file is fresh; nothing is re-executed or duplicated. The leaf
// files import no shared value code (the Part 1 DI rule, check:client-imports),
// so they read everything else off the client at call time.

import type { Client } from "discord.js";
import { watch as fsWatch } from "node:fs";
import { rm } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

import logger from "./logger.js";
import { synchronizeCommands } from "./commandsSync.js";
import {
	EXPORT_SPECS,
	writeExports,
	type ExportedFiles
} from "./modules/exportsManifest.js";
import { classifyPath, needingHardReset } from "./needingHardReset.js";
import { reloadEvent } from "./handlers/loadEvent.js";
import {
	registerButton,
	registerFunction,
	registerModule,
	registerSelectMenu
} from "./handlers/loadAnotherStuff.js";
import { registerSvg } from "./handlers/loadSvgFile.js";
import { cacheLanguageData } from "./functions/getLanguageDataByCode.js";
import loadMessageCommands from "./handlers/loadMessageCommands.js";
import loadHybridCommands from "./handlers/loadHybridCommands.js";
import loadSlashCommands from "./handlers/loadSlashCommands.js";
import loadApplicationsCommands from "./handlers/loadApplicationsCommands.js";

const SRC_DIR = path.join(process.cwd(), "src");
const SPEC_BY_NAME = new Map(EXPORT_SPECS.map((spec) => [spec.name, spec]));

// Command categories rebuilt as one unit (their collections are rebound
// together). A change to any of them triggers a full command rebuild.
const COMMAND_CATEGORIES: ReadonlySet<string> = new Set([
	"hybridCommands",
	"slashCommands",
	"messageCommands",
	"messageApplicationCommands",
	"userApplicationCommands"
]);

// Our transient sibling copies, e.g. ban.__hot-ltx3-7__.ts. Matched to skip
// them in the watcher and to sweep leftovers from a crashed reload.
const HOT_SUFFIX_RE = /\.__hot-[^.]+__\.(?:ts|json|svg)$/;

let hotCounter = 0;

// True when the process runs from the source tree (dev `bun run dev`, or a
// shard started with IHORIZON_NO_BUNDLE=1): only then can a file be re-read.
// A bundled shard serves dist/shard/bot.js and must take a rolling restart.
export function isSourceMode(): boolean {
	return (
		process.env.IHORIZON_NO_BUNDLE === "1" || !process.env.SHARDING_MANAGER
	);
}

// Re-import one source file fresh (see the header note on why a sibling copy).
// JSON holds no imports: it is read directly, wrapped like the manifest's
// `import * as … with { type: "json" }` shape (value under `.default`).
async function importFresh(absPath: string): Promise<ExportedFiles[string]> {
	if (absPath.endsWith(".json")) {
		return { default: await Bun.file(absPath).json() };
	}

	const dir = path.dirname(absPath);
	const base = path.basename(absPath);
	const ext = path.extname(base);
	const stem = base.slice(0, base.length - ext.length);
	const tmp = path.join(
		dir,
		`${stem}.__hot-${Date.now().toString(36)}-${hotCounter++}__${ext}`
	);

	await Bun.write(tmp, await Bun.file(absPath).text());
	try {
		return await import(pathToFileURL(tmp).href);
	} finally {
		await rm(tmp, { force: true }).catch(() => undefined);
	}
}

interface Located {
	category: string;
	// Path relative to the category root, i.e. the generated-manifest key.
	key: string;
	abs: string;
}

// Map a changed repo path to its export category, manifest key and absolute
// path, or null when it is not a swap-safe leaf (core/infra, build files…).
function locate(changedPath: string): Located | null {
	const info = classifyPath(changedPath);
	if (info.hard || !info.category) return null;

	const spec = SPEC_BY_NAME.get(info.category);
	if (!spec) return null;

	const rel = info.path.slice("src/".length);
	const key = rel.slice(spec.root.length + 1);
	return {
		category: info.category,
		key,
		abs: path.join(SRC_DIR, spec.root, key)
	};
}

// Rebind one non-command leaf file from its freshly imported module.
async function applyLeaf(client: Client, loc: Located): Promise<void> {
	if (loc.category === "svg") {
		registerSvg(client, loc.key, await Bun.file(loc.abs).text());
		return;
	}

	const mod = await importFresh(loc.abs);

	switch (loc.category) {
		case "events":
			reloadEvent(client, loc.key, mod);
			break;
		case "functions":
			registerFunction(client, loc.key, mod);
			break;
		case "modules":
			registerModule(client, loc.key, mod);
			break;
		case "buttons":
			registerButton(client, loc.key, mod);
			break;
		case "selectMenus":
			registerSelectMenu(client, loc.key, mod);
			break;
		case "lang":
			cacheLanguageData(loc.key.slice(0, -".ts".length), mod.default);
			break;
		default:
			logger.warn(`[HotReload] no leaf handler for ${loc.category}`);
	}
}

// Build the fresh module map of one command category: the key list from the
// (on-disk) generated manifest, then every listed file re-imported fresh.
async function buildFreshManifest(category: string): Promise<ExportedFiles> {
	const spec = SPEC_BY_NAME.get(category);
	if (!spec) return {};

	const manifestAbs = path.join(SRC_DIR, "exports", `${category}.ts`);
	const keys = Object.keys((await importFresh(manifestAbs)).default ?? {});

	const files: ExportedFiles = {};
	for (const key of keys) {
		files[key] = await importFresh(path.join(SRC_DIR, spec.root, key));
	}
	return files;
}

// Rebuild every command collection from fresh modules. Clearing first gives a
// clean slate (no duplicate-name exit, no doubled client.content entries), and
// dispatch re-looks-up each collection per interaction, so the swap is picked
// up on the next call. Fresh modules are built BEFORE clearing, so the empty
// window is only the (synchronous) re-register, not the file I/O.
async function rebuildCommands(client: Client): Promise<void> {
	const [hybrid, slash, message, messageApp, userApp] = await Promise.all([
		buildFreshManifest("hybridCommands"),
		buildFreshManifest("slashCommands"),
		buildFreshManifest("messageCommands"),
		buildFreshManifest("messageApplicationCommands"),
		buildFreshManifest("userApplicationCommands")
	]);

	client.commands.clear();
	client.subCommands.clear();
	client.message_commands.clear();
	client.applicationsCommands.clear();
	client.content.length = 0;
	client.category.length = 0;

	// Boot order: message commands register before the hybrid ones.
	await loadMessageCommands(client, message);
	await loadHybridCommands(client, hybrid);
	await loadSlashCommands(client, slash);
	await loadApplicationsCommands(client, { messageApp, userApp });
}

export interface SoftReloadResult {
	ok: boolean;
	// Why a soft reload was refused (then the caller must rolling-restart).
	reason?: string;
	hardPaths?: string[];
	swapped?: string[];
	// A command's Discord-facing shape may have changed: re-sync is advised.
	touchesCommands?: boolean;
}

// Hot-swap the changed files in place. Refuses (ok:false) when not running
// from source, or when any change needs a hard reset; the caller then does a
// rolling restart (Tier 1). `regenerateExports` rewrites the generated
// manifests from the tree first (dev, where files may have been added/removed
// since boot); in prod the committed manifests are already current after the
// git reset, so it is left off.
export async function softReload(
	client: Client,
	changedPaths: readonly string[],
	opts: { regenerateExports?: boolean } = {}
): Promise<SoftReloadResult> {
	if (!isSourceMode()) {
		return {
			ok: false,
			reason: "running from the bundle, not source; a rolling restart is required"
		};
	}

	const deploy = needingHardReset(changedPaths);
	if (deploy.hard) {
		return {
			ok: false,
			reason: "hard changes present",
			hardPaths: deploy.hardPaths
		};
	}

	await sweepHotTemps();

	if (opts.regenerateExports) {
		try {
			await writeExports();
		} catch (error) {
			logger.warn(
				`[HotReload] could not regenerate exports: ${(error as Error).message}`
			);
		}
	}

	const swapped: string[] = [];
	let rebuildTheCommands = false;

	for (const changedPath of deploy.swapPaths) {
		const loc = locate(changedPath);
		if (!loc) continue;

		if (COMMAND_CATEGORIES.has(loc.category)) {
			rebuildTheCommands = true;
			swapped.push(changedPath);
			continue;
		}

		try {
			await applyLeaf(client, loc);
			swapped.push(changedPath);
		} catch (error) {
			logger.err(
				`[HotReload] failed to swap ${changedPath}: ${(error as Error).message}`
			);
		}
	}

	if (rebuildTheCommands) {
		await rebuildCommands(client);
	}

	return { ok: true, swapped, touchesCommands: deploy.touchesCommands };
}

// Remove any leftover sibling temp file (from a reload that crashed before its
// own cleanup ran). Safe to call anytime; it only ever deletes our own pattern.
export async function sweepHotTemps(): Promise<void> {
	try {
		const glob = new Bun.Glob("**/*.__hot-*__.{ts,json,svg}");
		for await (const file of glob.scan({ cwd: SRC_DIR, onlyFiles: true })) {
			await rm(path.join(SRC_DIR, file), { force: true }).catch(
				() => undefined
			);
		}
	} catch {
		// best-effort cleanup
	}
}

// Dev-only file watcher (IHORIZON_HOT=1, source mode): on a change under src/,
// debounce and soft-reload the touched files. This is the dev trigger; prod
// is driven by the deploy watcher over the manager IPC channel.
export function startHotReloadWatcher(client: Client): void {
	if (process.env.IHORIZON_HOT !== "1" || !isSourceMode()) return;

	void sweepHotTemps();
	logger.log("[HotReload] dev watcher ON (IHORIZON_HOT=1) — watching src/");

	const pending = new Set<string>();
	let timer: ReturnType<typeof setTimeout> | null = null;

	const flush = (): void => {
		timer = null;
		const paths = [...pending];
		pending.clear();
		void runReload(client, paths, { regenerateExports: true });
	};

	const watcher = fsWatch(
		SRC_DIR,
		{ recursive: true },
		(_event, filename) => {
			if (!filename) return;
			const posix = filename.toString().split(path.sep).join("/");
			if (HOT_SUFFIX_RE.test(posix)) return;
			// Generated manifests (softReload rewrites them → a feedback loop)
			// and runtime data under src/files (emojis.json, v.txt, logs…) are
			// not source: ignore them so they never trigger a spurious reload.
			if (posix.startsWith("exports/") || posix.startsWith("files/")) {
				return;
			}
			if (
				!posix.endsWith(".ts") &&
				!posix.endsWith(".svg") &&
				!posix.endsWith(".json")
			) {
				return;
			}
			pending.add(`src/${posix}`);
			if (timer) clearTimeout(timer);
			timer = setTimeout(flush, 300);
		}
	);
	void watcher;
}

// Run one reload and report it; re-sync Discord commands when a command's
// shape may have changed (main shard only, same as boot).
export async function runReload(
	client: Client,
	changedPaths: readonly string[],
	opts: { regenerateExports?: boolean } = {}
): Promise<SoftReloadResult> {
	const result = await softReload(client, changedPaths, opts);

	if (!result.ok) {
		logger.warn(
			`[HotReload] ${changedPaths.length} change(s) need a restart: ${result.reason}`
		);
		return result;
	}

	logger.log(`[HotReload] swapped ${result.swapped?.length ?? 0} file(s)`);

	if (result.touchesCommands && client.isMainShard?.()) {
		try {
			await synchronizeCommands(client);
			logger.log(
				"[HotReload] command definitions re-synced with Discord"
			);
		} catch (error) {
			logger.warn(
				`[HotReload] command re-sync failed: ${(error as Error).message}`
			);
		}
	}

	return result;
}
