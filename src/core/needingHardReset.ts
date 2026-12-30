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

// The `needingHardReset` classifier (hot-reload Tier 1 / Tier 2 prep, see
// guide/HOT_RELOAD_ROLLING_DEPLOY.md §7). Given the files a deploy changes
// (`git diff --name-only <deployed>..<target>`, repo-relative posix paths), it
// decides whether the deploy needs a HARD reset (respawn the shards) or could,
// once Tier 2 lands, be a SOFT reload (re-import the changed leaf modules).
//
// ADVISORY ONLY today: the deploy watcher always hard-restarts (deployWatcher.ts).
// Nothing consumes this yet, so a misclassification cannot break a running bot;
// it exists so Tier 2 can later gate soft-reload on it.
//
// A path maps to its export category with the SAME rules the loaders use
// (`EXPORT_SPECS`), so this stays in sync with what is actually hot-loadable.
//
// FAIL-SAFE on core/modules: the design doc §7 sketches a stateful *denylist*
// with everything else defaulting to soft. But ~1/3 of core/modules hold
// module-scope state (a cache Map, a timer, a socket, a queue, a voice/audio
// session), and the doc's named list is incomplete and partly mis-spelled. So
// here a core/modules file is HARD unless it is on `SWAP_SAFE_MODULES` — an
// allowlist reviewed one file at a time. Empty until that review pass: so every
// module change is hard for now (safe), and a module becomes soft only once a
// human has confirmed it is stateless. A newly added module is hard by default,
// never silently hot-swapped.

import { EXPORT_SPECS } from "./modules/exportsManifest.js";

// Export categories whose files are leaf, stateless handler code: a change to
// one of them can (with Tier 2) be hot-swapped without a restart. `modules` is
// deliberately NOT here — see the fail-safe note above.
const HOT_CATEGORIES: ReadonlySet<string> = new Set([
	"hybridCommands",
	"slashCommands",
	"messageCommands",
	"messageApplicationCommands",
	"userApplicationCommands",
	"events",
	"buttons",
	"selectMenus",
	"functions",
	"lang",
	"svg"
]);

// Command categories: a change here may alter a command's Discord-facing shape
// (name/options/description), so the caller should diff the generated
// `commands.json` before/after and re-run the Discord command sync if it moved.
const COMMAND_CATEGORIES: ReadonlySet<string> = new Set([
	"hybridCommands",
	"slashCommands",
	"messageApplicationCommands",
	"userApplicationCommands"
]);

// core/modules files REVIEWED as stateless (no socket, timer, queue, cache or
// voice/audio session) and therefore safe to hot-swap. Base name, no `.ts`.
// Fail-safe: a module NOT listed here is treated as stateful (hard). Grow this
// one file at a time, each with a human confirming it holds no runtime state.
export const SWAP_SAFE_MODULES: ReadonlySet<string> = new Set<string>([]);

export interface PathClass {
	/** The input path, repo-relative, posix. */
	path: string;
	/** True = this file alone forces a hard reset (respawn). */
	hard: boolean;
	/** The export category it maps to, or null for core/infra/build files. */
	category: string | null;
	/** Short human reason, for the deploy status log. */
	reason: string;
}

const norm = (p: string) => p.replace(/\\/g, "/").replace(/^\.\//, "");

/** Classify one changed path. */
export function classifyPath(rawPath: string): PathClass {
	const path = norm(rawPath);

	// A TypeScript declaration file (.d.ts) is types-only: erased at compile
	// time, no emitted JS and no runtime module. Changing one can never affect
	// the running bot, so it never needs a reload — treat it as a swap-safe
	// no-op (soft), even under types/ which is otherwise outside src/. softReload
	// finds no category for it (locate → null) and simply skips it.
	if (path.endsWith(".d.ts")) {
		return {
			path,
			hard: false,
			category: null,
			reason: ".d.ts (types-only, no runtime effect)"
		};
	}

	// Anything outside src/ is build/config/root (package.json, bun.lockb,
	// tsconfig, .env, scripts, docs…): a hard reset, to be safe.
	if (!path.startsWith("src/")) {
		return {
			path,
			hard: true,
			category: null,
			reason: "non-src (build/config/root) file"
		};
	}
	const rel = path.slice("src/".length);

	// The generated export manifests (src/exports/*) only list static imports of
	// the leaf files, which are classified on their own. Adding/removing/editing
	// a command regenerates one, but softReload regenerates it (dev) or the git
	// reset already made it current (prod) and skips it (no category) — the leaf
	// command file in the same diff is what drives rebuildCommands. So a manifest
	// change must NOT force a hard deploy; otherwise every command add/remove
	// would restart. Treat it as a swap-safe no-op (soft).
	if (rel === "exports" || rel.startsWith("exports/")) {
		return {
			path,
			hard: false,
			category: null,
			reason: "exports/ (generated manifest, soft no-op)"
		};
	}

	for (const spec of EXPORT_SPECS) {
		const underRoot = rel === spec.root || rel.startsWith(`${spec.root}/`);
		if (!underRoot) continue;
		const relToRoot =
			rel === spec.root ? "" : rel.slice(spec.root.length + 1);
		// A file under the root that the loader does NOT pick up (a `!`-template,
		// a nested non-command file, a README): not this category — keep looking,
		// then fall through to core/infra.
		if (!spec.include(relToRoot)) continue;

		if (spec.name === "modules") {
			const base = relToRoot.replace(/\.ts$/, "");
			const soft = SWAP_SAFE_MODULES.has(base);
			return {
				path,
				hard: !soft,
				category: "modules",
				reason: soft
					? `core/modules/${base} (reviewed stateless)`
					: `core/modules/${base} (stateful until reviewed)`
			};
		}
		if (HOT_CATEGORIES.has(spec.name)) {
			return {
				path,
				hard: false,
				category: spec.name,
				reason: `${spec.name} (hot-swappable leaf)`
			};
		}
		return {
			path,
			hard: true,
			category: spec.name,
			reason: `${spec.name} (not hot-swappable)`
		};
	}

	// Under src/ but not a loaded leaf: index.ts, standalone.ts, core/bot.ts,
	// core/core.ts, core/handlers/*, core/database/*, the Client construction,
	// this file, types… — all hard.
	return {
		path,
		hard: true,
		category: null,
		reason: "core/infra (not a loaded leaf)"
	};
}

export interface DeployClass {
	/** True if ANY changed path needs a hard reset. */
	hard: boolean;
	items: PathClass[];
	hardPaths: string[];
	swapPaths: string[];
	/** A command category changed: diff commands.json to decide a Discord sync. */
	touchesCommands: boolean;
}

/** Classify the whole changed-file set of a deploy. */
export function needingHardReset(changedPaths: readonly string[]): DeployClass {
	const items = changedPaths.map(classifyPath);
	const hardPaths = items.filter((i) => i.hard).map((i) => i.path);
	const swapPaths = items.filter((i) => !i.hard).map((i) => i.path);
	const touchesCommands = items.some(
		(i) => i.category !== null && COMMAND_CATEGORIES.has(i.category)
	);
	return {
		hard: hardPaths.length > 0,
		items,
		hardPaths,
		swapPaths,
		touchesCommands
	};
}
