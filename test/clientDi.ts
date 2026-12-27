/*
・ iHorizon Discord Bot (https://gitlab.com/ihrz/ihrz)

・ Licensed under the Attribution-NonCommercial-ShareAlike 4.0 International (CC-BY-NC-SA-4.0)

・ Mainly developed by Kisakay (https://gitlab.com/Kisakay)

・ Copyright © 2020-2026 iHorizon
*/

// Test fixture for the client-DI surface (hot-reload Part 1). Code migrated to
// client.modules.* needs a fake client that carries those modules; add
// `modules: clientModules()` to the fake client a migrated handler/function
// touches, the same way loadAnotherStuff populates client.modules at boot.
import modulesExport from "../src/exports/modules.ts";
import functionsExport from "../src/exports/functions.ts";

export function clientModules(): Record<string, unknown> {
	const out: Record<string, unknown> = {};
	for (const [file, mod] of Object.entries(
		modulesExport as Record<string, unknown>
	)) {
		out[file.replace(/\.ts$/, "")] = mod;
	}
	return out;
}

// Mirrors loadAnotherStuff's client.func loop: a file with a default export is
// exposed AS that default (callable) with its named exports merged on, else the
// whole namespace. Spread into a fake client's `func` so migrated code that
// reaches client.func.<file>.<export> runs under test.
export function clientFunc(): Record<string, unknown> {
	const out: Record<string, unknown> = {};
	for (const [file, mod] of Object.entries(
		functionsExport as Record<string, { default?: unknown }>
	)) {
		const name = file.replace(/\.ts$/, "");
		out[name] =
			mod && mod.default != null
				? Object.assign(mod.default as object, mod)
				: mod;
	}
	return out;
}
