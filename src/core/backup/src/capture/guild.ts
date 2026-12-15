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
 * Reading a server into a backup document. Each part runs on its own: one
 * that throws is logged, keeps its empty value and is listed in
 * `incomplete` instead of `components`, so a load never offers it (restoring
 * it would wipe the live data and put nothing back).
 */

import { SnowflakeUtil, type Guild } from "discord.js";

import {
	DEFAULT_BACKUP_COMPONENTS,
	MAX_MESSAGES_PER_CHANNEL,
	normalizeComponents,
	type BackupComponent
} from "../components.js";
import {
	CURRENT_FORMAT,
	UNKNOWN_SERVER_NAME,
	type BackupDocument
} from "../format.js";
import { download, type Download } from "../media.js";
import { captureEmojis, captureStickers } from "./assets.js";
import { captureChannelTree } from "./channels.js";
import { captureAutoMod, captureBans } from "./moderation.js";
import { captureEvents, captureMembers } from "./people.js";
import { captureRoles } from "./roles.js";
import { captureSettings } from "./settings.js";

export interface CaptureOptions {
	/** Parts to read; normalised. Default: DEFAULT_BACKUP_COMPONENTS. */
	components?: readonly string[];
	/** Download server images, role icons and emojis (default true). */
	saveImages?: boolean;
	/** Messages per channel and per thread when `messages` is read (default 100). */
	maxMessagesPerChannel?: number;
	/** Id to save under (default: a new snowflake). Decimal digits only. */
	backupID?: string;
}

/** What the capture reaches outside discord.js (replaced in tests). */
export interface CaptureDeps {
	download: Download;
	now: () => number;
}

const DEFAULT_DEPS: CaptureDeps = { download, now: () => Date.now() };

/** The document of a server where nothing was read yet: the three levels are always kept. */
function emptyDocument(
	guild: Guild,
	selected: BackupComponent[],
	id: string,
	now: number
): BackupDocument {
	return {
		version: CURRENT_FORMAT,
		components: selected,
		incomplete: [],
		name: guild.name || UNKNOWN_SERVER_NAME,
		verificationLevel: guild.verificationLevel,
		explicitContentFilter: guild.explicitContentFilter,
		defaultMessageNotifications: guild.defaultMessageNotifications,
		afk: null,
		widget: { enabled: false, channel: null },
		channels: { categories: [], others: [] },
		roles: [],
		bans: [],
		emojis: [],
		stickers: [],
		automod: [],
		events: [],
		members: [],
		createdTimestamp: now,
		guildID: guild.id,
		id
	};
}

export async function captureGuild(
	guild: Guild,
	options: CaptureOptions = {},
	deps: CaptureDeps = DEFAULT_DEPS
): Promise<BackupDocument> {
	const selected = normalizeComponents(
		options.components ?? DEFAULT_BACKUP_COMPONENTS
	);
	const wanted = new Set<BackupComponent>(selected);
	const saveImages = options.saveImages ?? true;
	const messageLimit = wanted.has("messages")
		? Math.max(0, options.maxMessagesPerChannel ?? MAX_MESSAGES_PER_CHANNEL)
		: 0;
	const document = emptyDocument(
		guild,
		selected,
		options.backupID ?? SnowflakeUtil.generate().toString(),
		deps.now()
	);
	const failed = new Set<BackupComponent>();
	const media = { saveImages, download: deps.download };

	/** Runs `read` when one of `parts` is selected; a throw fails those parts. */
	const part = async (
		parts: readonly BackupComponent[],
		read: () => Promise<void>
	) => {
		const active = parts.filter((p) => wanted.has(p));
		if (!active.length) return;
		try {
			await read();
		} catch (error) {
			logger.err(`Backup: ${active.join(", ")} failed: ${error}`);
			for (const p of active) failed.add(p);
		}
	};

	await part(["settings"], async () => {
		Object.assign(document, await captureSettings(guild, media));
	});
	await part(["members"], async () => {
		document.members = await captureMembers(guild);
	});
	await part(["bans"], async () => {
		document.bans = await captureBans(guild);
	});
	await part(["roles"], async () => {
		document.roles = await captureRoles(guild, media);
	});
	await part(["emojis"], async () => {
		document.emojis = await captureEmojis(guild, media);
	});
	await part(["stickers"], async () => {
		document.stickers = await captureStickers(guild, media);
	});
	await part(["automod"], async () => {
		document.automod = await captureAutoMod(guild);
	});
	await part(["events"], async () => {
		document.events = await captureEvents(guild);
	});
	await part(["channels", "permissions", "messages"], async () => {
		const { tree, messagesFailed } = await captureChannelTree(guild, {
			overwrites: wanted.has("permissions"),
			messageLimit
		});
		document.channels = tree;
		if (messagesFailed && wanted.has("messages")) failed.add("messages");
	});

	document.components = selected.filter((p) => !failed.has(p));
	document.incomplete = selected.filter((p) => failed.has(p));
	return document;
}
