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
 * Every download of the engine: server images, role icons, emojis and
 * stickers at capture; images, emojis and message attachments at restore.
 * Bounded in time and size, public addresses only (a document is data: a
 * URL in it must never reach the bot's own network), and a non-2xx answer
 * is a failure. A hung download used to hang the capture or the restore and
 * keep the server locked.
 */

import {
	fetchPublic,
	readCapped,
	sniffImageType
} from "../../svg/remoteImage.js";

/** Longest a single download may take, body included. */
export const DOWNLOAD_TIMEOUT_MS = 30_000;
/** Server images, role icons, emojis, stickers. */
export const IMAGE_MAX_BYTES = 16 * 1024 * 1024;
/** A message attachment (the largest upload Discord accepts from a bot without boosts is far below). */
export const FILE_MAX_BYTES = 25 * 1024 * 1024;

/** The bytes at `url`, or null (unreachable, private address, non-2xx, too big, too slow). */
export type Download = (
	url: string,
	maxBytes?: number
) => Promise<Buffer | null>;

/** How a download gets its response (public addresses only, see `fetchPublic`). */
export type Fetcher = (
	url: string,
	timeoutMs: number
) => Promise<Response | null>;

const publicFetcher: Fetcher = (url, timeoutMs) =>
	fetchPublic(url, { timeoutMs });

function expiry(ms: number): Promise<null> {
	return new Promise((resolve) => {
		const timer = setTimeout(() => resolve(null), ms);
		timer.unref?.();
	});
}

/** A downloader whose whole run (address checks, answer, body) ends within `timeoutMs`. */
export function makeDownload(
	fetcher: Fetcher = publicFetcher,
	timeoutMs: number = DOWNLOAD_TIMEOUT_MS
): Download {
	return async (url, maxBytes = IMAGE_MAX_BYTES) => {
		if (!/^https?:\/\//i.test(url)) return null;
		let response: Response | null = null;
		const attempt = (async () => {
			response = await fetcher(url, timeoutMs).catch(() => null);
			if (!response) return null;
			if (!response.ok) {
				await response.body?.cancel().catch(() => undefined);
				return null;
			}
			return readCapped(response, maxBytes).catch(() => null);
		})();
		const bytes = await Promise.race([attempt, expiry(timeoutMs)]);
		if (!bytes) {
			// A body still streaming after the deadline is dropped.
			const late = response as Response | null;
			late?.body?.cancel().catch(() => undefined);
		}
		return bytes;
	};
}

export const download: Download = makeDownload();

/** A `data:` URI for discord.js, typed from the bytes (it would label anything image/jpg). */
export function imageDataUri(bytes: Buffer): string {
	const type = sniffImageType(bytes) ?? "image/png";
	return `data:${type};base64,${bytes.toString("base64")}`;
}

/** Base64 of the bytes at `url`, or undefined when they could not be read. */
export async function downloadBase64(
	fetchBytes: Download,
	url: string
): Promise<string | undefined> {
	const bytes = await fetchBytes(url).catch(() => null);
	return bytes?.length ? bytes.toString("base64") : undefined;
}
