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

import { LangsData } from "../functions/getLanguageData.js";
import { REST, Routes } from "discord.js";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import logger from "../logger.ts";
import { resourcePath } from "./resources.js";

type LocalEmoji = {
	Name: string;
	Extension: "png" | "gif";
};

type ApplicationEmojiData = {
	Name: string | null;
	Extension: "png" | "gif";
	Id: string;
	FormatedName: string;
};

/** The emoji mapping kept between starts (git-ignored), read by every shard at boot. */
export const EMOJIS_JSON = path.join(
	process.cwd(),
	"src",
	"files",
	"emojis.json"
);

type EmojisManagerOptions = {
	rest?: REST;
	applicationId?: string;
	/** Where the mapping is written (EMOJIS_JSON by default). */
	jsonPath?: string;
};

class EmojisManager {
	private emojisPath = resourcePath("assets", "emojis");
	private final_appEmojis: Record<string, string> = {};
	private rest?: REST;
	private applicationId?: string;
	private jsonPath: string;

	public constructor(options: EmojisManagerOptions = {}) {
		this.rest = options.rest;
		this.applicationId = options.applicationId;
		this.jsonPath = options.jsonPath ?? EMOJIS_JSON;
	}

	/**
	 * `create: true` (main shard only): creates the missing application
	 * emojis and writes src/files/emojis.json. The other shards only read
	 * the application emojis to build their mapping: several shards creating
	 * the same emojis at once gave duplicates and errors on a first install.
	 * An emoji not created yet (the main shard is still at it) is looked for
	 * again in the background, without delaying the shard's start.
	 */
	public async startSync(options: { create?: boolean } = { create: true }) {
		const create = options.create !== false;
		const appEmojis = await this.fetchCurrentApplicationEmojis();
		const local_emojis = this.loadLocalEmojis();

		const result = {
			skiped: 0,
			writed: 0,
			cant: 0
		};
		const missing: LocalEmoji[] = [];

		for (const local_emoji of local_emojis) {
			// Check if the local emoji exist on the Application Emoji
			const appEmoji = appEmojis.find((x) => x.Name === local_emoji.Name);
			if (appEmoji) {
				this.final_appEmojis[
					local_emoji.Name.replace("iHorizon_", "")
				] = appEmoji.FormatedName;
				result.skiped++;
			} else if (!create) {
				missing.push(local_emoji);
			} else {
				try {
					const res = await this.createApplicationEmoji(local_emoji);

					this.final_appEmojis[
						local_emoji.Name.replace("iHorizon_", "")
					] = res;

					result.writed++;
				} catch (error) {
					logger.err(`Failed to create emoji ${local_emoji.Name}`);
					logger.err(error);
					result.cant++;
				}
			}
		}

		this.writeInClient();
		if (!create) {
			if (missing.length) void this.waitForMissing(missing);
			return;
		}

		logger.log(
			`${this.getLogEmoji("OK")} >> ${result.skiped} emojis skiped, ${result.writed} emojis created.`
		);
		if (result.cant >= 1)
			logger.warn(`I got issue with ${result.cant} emoji(s)!`);
		this.writeFinalJSON();
	}

	// Secondary shards: the main shard creates these, look for them again.
	private async waitForMissing(
		missing: LocalEmoji[],
		attempts = 6,
		delayMs = 10_000
	): Promise<void> {
		let left = missing;
		for (let attempt = 0; attempt < attempts && left.length; attempt++) {
			await new Promise((resolve) => setTimeout(resolve, delayMs));
			const appEmojis = await this.fetchCurrentApplicationEmojis().catch(
				() => null
			);
			if (!appEmojis) continue;

			left = left.filter((local_emoji) => {
				const appEmoji = appEmojis.find(
					(x) => x.Name === local_emoji.Name
				);
				if (!appEmoji) return true;
				this.final_appEmojis[
					local_emoji.Name.replace("iHorizon_", "")
				] = appEmoji.FormatedName;
				return false;
			});
			this.writeInClient();
		}

		if (left.length) {
			logger.warn(
				`${left.length} application emoji(s) still missing (created by the main shard): ${left.map((x) => x.Name).join(", ")}`
			);
		}
	}

	private loadLocalEmojis(): LocalEmoji[] {
		const local_emojis = readdirSync(this.emojisPath);
		const emojis: LocalEmoji[] = [];

		for (const emoji of local_emojis) {
			emojis.push({
				Name: `${emoji.split(".")[0]}`,
				Extension: emoji.endsWith("png") ? "png" : "gif"
			});
		}

		return emojis;
	}

	private async fetchCurrentApplicationEmojis(): Promise<
		ApplicationEmojiData[]
	> {
		if (this.rest && this.applicationId) {
			const fetched_emojis_data = (await this.rest.get(
				Routes.applicationEmojis(this.applicationId)
			)) as {
				items: {
					id: string;
					name: string | null;
					animated?: boolean;
				}[];
			};

			return (
				fetched_emojis_data.items
					.map((x) => {
						const extension: ApplicationEmojiData["Extension"] =
							x.animated ? "gif" : "png";

						return {
							Name: x.name,
							Extension: extension,
							Id: x.id,
							FormatedName: `<${x.animated ? "a" : ""}:${x.name}:${x.id}>`
						};
					})
					// Every named emoji: matched by exact name with the local files
					// (ih1..ih4 don't start with "iHorizon": filtered out, they were
					// seen as missing and their creation refused as "already taken").
					.filter((x) => !!x.Name)
			);
		}

		const fetched_emojis_data = await client.application?.emojis.fetch();
		return fetched_emojis_data
			? Array.from(fetched_emojis_data.values())
					.map((x) => {
						const extension: ApplicationEmojiData["Extension"] =
							x.animated ? "gif" : "png";

						return {
							Name: x.name,
							Extension: extension,
							Id: x.id,
							FormatedName: x.toString()
						};
					})
					// Every named emoji: matched by exact name with the local files
					// (ih1..ih4 don't start with "iHorizon": filtered out, they were
					// seen as missing and their creation refused as "already taken").
					.filter((x) => !!x.Name)
			: [];
	}

	private async createApplicationEmoji(
		local_emoji: LocalEmoji
	): Promise<string> {
		if (this.rest && this.applicationId) {
			const image = this.resolveEmojiImage(local_emoji);
			const created_emoji = (await this.rest.post(
				Routes.applicationEmojis(this.applicationId),
				{
					body: {
						name: local_emoji.Name,
						image
					}
				}
			)) as { id: string; name: string | null; animated?: boolean };

			return `<${created_emoji.animated ? "a" : ""}:${created_emoji.name}:${created_emoji.id}>`;
		}

		const res = await client.application?.emojis.create({
			name: local_emoji.Name,
			attachment: readFileSync(
				path.join(
					this.emojisPath,
					`${local_emoji.Name}.${local_emoji.Extension}`
				)
			)
		});

		return res!.toString();
	}

	private resolveEmojiImage(local_emoji: LocalEmoji): string {
		const fileBuffer = readFileSync(
			path.join(
				this.emojisPath,
				`${local_emoji.Name}.${local_emoji.Extension}`
			)
		);
		const mimeType =
			local_emoji.Extension === "gif" ? "image/gif" : "image/png";

		return `data:${mimeType};base64,${fileBuffer.toString("base64")}`;
	}

	private getLogEmoji(
		key: keyof typeof client.config.console.emojis
	): string {
		return global.client?.config?.console?.emojis?.[key] ?? key;
	}

	private writeFinalJSON() {
		writeFileSync(
			this.jsonPath,
			JSON.stringify(this.final_appEmojis, null, 4)
		);
	}

	private writeInClient() {
		if (!global.client) return;
		client.iHorizon_Emojis = this
			.final_appEmojis as typeof client.iHorizon_Emojis;
		// Languages are cached with their emojis resolved: drop them so the
		// next load uses the synced emoji ids.
		for (const code of Object.keys(LangsData)) delete LangsData[code];
	}
}

/**
 * Unicode fallback returned when an emoji-name key is missing from the
 * mapping. It MUST be a real unicode emoji: the discord.js builders throw on
 * `.setEmoji(undefined)` ("Expected the value to be an object, but received
 * undefined instead") and on `.setEmoji("")` ("Expected the value to not be
 * null"), and a lone space is accepted by the builder but rejected by Discord
 * at send time. A white small square (U+25AB followed by the emoji variation
 * selector U+FE0F) is accepted by the builders and valid to send, so a missing
 * emoji degrades to a harmless placeholder instead of taking the command down.
 */
export const EMOJI_FALLBACK = "\u25AB\uFE0F";

/**
 * A missing key may mean a sibling shard just created the emoji and rewrote
 * the shared JSON file: the accessor re-reads it from disk at most this often
 * to self-heal (every shard shares the same disk).
 */
export const EMOJI_RELOAD_THROTTLE_MS = 2_000;

/**
 * The mapping saved by the last sync, {} when there is none (first start)
 * or it cannot be read. Loaded by every shard before it connects
 * (core.ts): events arrive before the ready handler's sync ends.
 *
 * Returns a Proxy over the parsed map so that reading a missing emoji key
 * never yields `undefined`/`""` (either one crashes the discord.js builders).
 * A missing emoji-name key triggers a throttled re-read of the file from disk
 * (a sibling shard may have just created it); if still absent, it falls back
 * to a real unicode emoji so the command keeps working. This is the
 * post-incident defence: a shard that booted before the main shard finished
 * creating new application emojis used to throw "Expected the value to be an
 * object, but received undefined instead" from every command that referenced
 * one, which took the bot down.
 */
export function savedEmojis(file = EMOJIS_JSON): Record<string, string> {
	const parse = (): Record<string, string> => {
		try {
			const data: unknown = JSON.parse(readFileSync(file, "utf8"));
			return data && typeof data === "object" && !Array.isArray(data)
				? (data as Record<string, string>)
				: {};
		} catch {
			return {};
		}
	};

	const store = parse();
	// Epoch so the first access to a missing key heals right away; set to the
	// access time afterwards to throttle the disk re-reads.
	let lastReload = 0;

	return new Proxy(store, {
		get(target, prop) {
			// Symbols (Symbol.toPrimitive, inspection, etc.): never interfere.
			if (typeof prop !== "string") return Reflect.get(target, prop);
			// Present: the normal case, return the real formatted emoji.
			if (prop in target) return target[prop];
			// Not an emoji-name access (no emoji key has other characters):
			// behave like a plain object, don't mask real property logic.
			if (!/^[A-Za-z0-9_]+$/.test(prop)) return undefined;

			// A missing emoji-name key: a sibling shard may have just created
			// it and rewritten the shared file. Re-read from disk, throttled,
			// and heal the in-memory map.
			const now = Date.now();
			if (now - lastReload > EMOJI_RELOAD_THROTTLE_MS) {
				lastReload = now;
				Object.assign(target, parse());
				if (prop in target) return target[prop];
			}

			// Still missing: a real unicode emoji, never undefined or "".
			return EMOJI_FALLBACK;
		}
	});
}

/**
 * Creates the missing application emojis and writes the mapping, without a
 * client (only the bot's REST).
 */
export async function syncApplicationEmojis(
	rest: REST,
	jsonPath = EMOJIS_JSON
): Promise<void> {
	const application = (await rest.get(Routes.oauth2CurrentApplication())) as {
		id: string;
	};
	await new EmojisManager({
		rest,
		applicationId: application.id,
		jsonPath
	}).startSync();
}

/**
 * Run before any shard connects (by the ShardingManager, or by a bot started
 * alone): the shards then load every emoji at boot, those added with this
 * version included. Before, the main shard created them in its ready
 * handler, and events arriving meanwhile found the emojis missing
 * (`emojis.Paper` in the edit log, 2026-12-04). Never throws and never
 * waits more than `timeoutMs` (H24/7 sessions are taken over only if the
 * shards start soon): the ready handler's sync is then the fallback.
 */
export async function syncEmojisBeforeStart(
	token: string,
	timeoutMs = 10_000
): Promise<void> {
	let timer: ReturnType<typeof setTimeout> | undefined;
	try {
		await Promise.race([
			syncApplicationEmojis(new REST({ version: "10" }).setToken(token)),
			new Promise((_, reject) => {
				timer = setTimeout(
					() =>
						reject(new Error(`no answer in ${timeoutMs / 1000} s`)),
					timeoutMs
				);
			})
		]);
	} catch (error) {
		logger.warn(
			`Application emojis not synced before the start (${String(error)}): the shards sync them once ready.`
		);
	} finally {
		clearTimeout(timer);
	}
}

export { EmojisManager };
