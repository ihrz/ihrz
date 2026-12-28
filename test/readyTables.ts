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

// `mock.module` is global to a bun process: every test file that fakes
// `Events/client/ready.js` must export the same names, or a module imported
// by another file finds an export missing. This is the list of ready.ts,
// except `giveawaysTable`: bun patches an already loaded module in place,
// and a fake here replaced the real lazy table that test/database checks.
// A self-contained in-memory table with HorizonDB's dotted-key semantics
// (`set("a", {b: 1})` then `get("a.b")` → 1). It must be functional, not a
// no-op: `mock.module("ready.js", readyTables())` is process-global, and once
// the clientDi barrel loads a `ready.js`-importing module under that mock, bun
// replaces `tables.js`'s re-exported table bindings (e.g. blacklistTable) with
// these fakes suite-wide. A no-op `set` then silently dropped writes in later
// real-table tests (googleForms, musicLove) whose own `set`/`get` landed on the
// same replaced export. A real store keeps set/get consistent instead.
// Every fake table's backing store, so a global `beforeEach` (test/preload.ts)
// can empty them before each test. Needed because a fake can be aliased onto
// `tables.js`'s export suite-wide (see note above): without a per-test reset
// its data would leak across files (e.g. a blacklist write seen by a later
// handleFormSubmitted test). Keeps set/get consistent within a test, empty
// between tests — same guarantee as the victims' own resetTables()+initTables().
const STORES: Record<string, unknown>[] = [];

export function resetReadyTables(): void {
	for (const store of STORES) {
		for (const key of Object.keys(store)) delete store[key];
	}
}

const table = () => {
	const data: Record<string, unknown> = {};
	STORES.push(data);
	const parts = (k: unknown) => String(k).split(".");
	const at = (path: string[]): unknown => {
		let cur: unknown = data;
		for (const p of path) {
			if (cur == null || typeof cur !== "object") return undefined;
			cur = (cur as Record<string, unknown>)[p];
		}
		return cur;
	};
	const put = (path: string[], value: unknown) => {
		let cur = data as Record<string, unknown>;
		for (let i = 0; i < path.length - 1; i++) {
			const k = path[i];
			if (cur[k] == null || typeof cur[k] !== "object") cur[k] = {};
			cur = cur[k] as Record<string, unknown>;
		}
		cur[path[path.length - 1]] = value;
	};
	return {
		get: async (k: unknown) => at(parts(k)) ?? null,
		set: async (k: unknown, v: unknown) => {
			put(parts(k), v);
			return v;
		},
		delete: async (k: unknown) => {
			const path = parts(k);
			const parent = at(path.slice(0, -1));
			if (parent && typeof parent === "object") {
				delete (parent as Record<string, unknown>)[
					path[path.length - 1]
				];
			}
			return 1;
		},
		has: async (k: unknown) => (at(parts(k)) ?? null) != null,
		all: async () =>
			Object.entries(data).map(([id, value]) => ({ id, value })),
		push: async (k: unknown, ...values: unknown[]) => {
			const cur = at(parts(k));
			const arr = Array.isArray(cur) ? cur : [];
			arr.push(...values);
			put(parts(k), arr);
			return arr;
		},
		pull: async (k: unknown, value: unknown) => {
			const cur = at(parts(k));
			const arr = Array.isArray(cur)
				? cur.filter((x) => x !== value)
				: [];
			put(parts(k), arr);
			return arr;
		}
	};
};

export function readyTables(overrides: Record<string, unknown> = {}) {
	return {
		tempTable: table(),
		blacklistTable: table(),
		ownerTable: table(),
		profilTable: table(),
		authRestoreTable: table(),
		prevnamesTable: table(),
		apiTable: table(),
		scheduleTable: table(),
		metasTable: table(),
		backupsTable: table(),
		backupSchedulesTable: table(),
		event: {},
		...overrides
	};
}
