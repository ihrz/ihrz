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

// One-time maintenance: delete the application emojis named `iHorizon_AntiSpam_*`
// so the bot's emojisManager recreates them from the current PNGs on the next
// boot (Discord emoji images are immutable and the manager skips names that
// already exist, so changing an icon's look requires delete + recreate).
//
// Safe by default: DRY RUN unless you pass `--confirm`. Run from the ihrz root
// (bun loads `.env`, so BOT_TOKEN is picked up):
//   bun run tools/icons/replace-emojis.ts            # lists what would be deleted
//   bun run tools/icons/replace-emojis.ts --confirm  # actually deletes them
// Pick a pack with --prefix (default the AntiSpam pack):
//   bun run tools/icons/replace-emojis.ts --prefix=iHorizon_Backup_ --confirm
// Then restart the bot (or let the deploy watcher respawn the shards) — the
// manager recreates the icons with the new images. The crash-proof emoji
// accessor shows a placeholder and self-heals during the brief recreate window,
// so commands never crash meanwhile.

import { REST, Routes } from "discord.js";

const prefixArg = process.argv.find((a) => a.startsWith("--prefix="));
const PREFIX = prefixArg
	? prefixArg.slice("--prefix=".length)
	: "iHorizon_AntiSpam_";
if (!PREFIX) {
	console.error("--prefix cannot be empty (it would match every emoji).");
	process.exit(1);
}

const token = process.env.BOT_TOKEN?.trim();
if (!token) {
	console.error(
		"BOT_TOKEN is not set (put it in the bot's .env and run from the ihrz root)."
	);
	process.exit(1);
}

const confirm = process.argv.includes("--confirm");
const rest = new REST({ version: "10" }).setToken(token);

const app = (await rest.get(Routes.currentApplication())) as {
	id: string;
	name: string;
};
const list = (await rest.get(Routes.applicationEmojis(app.id))) as {
	items: { id: string; name: string }[];
};
const targets = list.items.filter((e) => e.name.startsWith(PREFIX));

console.log(
	`App: ${app.name} (${app.id}) — ${list.items.length} application emojis, ${targets.length} named ${PREFIX}*`
);

if (targets.length === 0) {
	console.log("Nothing to delete.");
	process.exit(0);
}

if (!confirm) {
	console.log("\nDRY RUN — nothing deleted. Would delete:");
	for (const e of targets) console.log(`  ${e.name}`);
	console.log(
		"\nRe-run with --confirm to delete, then restart the bot to recreate them."
	);
	process.exit(0);
}

let deleted = 0;
for (const e of targets) {
	try {
		await rest.delete(Routes.applicationEmoji(app.id, e.id));
		deleted++;
		console.log(`deleted ${e.name}`);
	} catch (err) {
		console.error(`FAILED ${e.name}: ${String(err)}`);
	}
	await new Promise((r) => setTimeout(r, 400)); // gentle on the rate limit
}
console.log(
	`\nDone — deleted ${deleted}/${targets.length}. Restart the bot (or let the deploy watcher respawn): emojisManager recreates them from the current PNGs.`
);
