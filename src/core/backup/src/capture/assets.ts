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
 * Emojis and stickers. An emoji whose image cannot be read keeps its URL;
 * a sticker whose file cannot be read fails the whole part: a restore of the
 * part deletes every sticker first, so one left out would never come back.
 */

import { StickerFormatType, type Guild, type GuildEmoji } from "discord.js";

import type { StoredEmoji, StoredSticker } from "../format.js";
import { downloadBase64, type Download } from "../media.js";

/**
 * Animated emojis are read as their original GIF (the size Discord accepted
 * when it was uploaded, so it fits the upload limit again); static ones as
 * WebP at 4096 px. A WebP URL without `animated=true` is only the first
 * frame of an animated emoji.
 */
export function emojiImageURL(emoji: GuildEmoji): string {
	return emoji.animated
		? emoji.imageURL({ extension: "gif" })
		: emoji.imageURL({ extension: "webp", size: 4096 });
}

export async function captureEmojis(
	guild: Guild,
	options: { saveImages: boolean; download: Download }
): Promise<StoredEmoji[]> {
	return Promise.all(
		[...guild.emojis.cache.values()].map(async (emoji) => {
			const name = emoji.name ?? "emoji";
			const url = emojiImageURL(emoji);
			const base64 = options.saveImages
				? await downloadBase64(options.download, url)
				: undefined;
			return base64 ? { name, base64 } : { name, url };
		})
	);
}

export async function captureStickers(
	guild: Guild,
	options: { download: Download }
): Promise<StoredSticker[]> {
	const stickers = await guild.stickers.fetch();
	const stored: StoredSticker[] = [];
	for (const sticker of stickers.values()) {
		// Only Discord partners may upload Lottie stickers: no restore could put one back.
		if (sticker.format === StickerFormatType.Lottie) continue;
		const base64 = await downloadBase64(options.download, sticker.url);
		if (!base64) {
			throw new Error(
				`the file of sticker ${sticker.id} could not be read`
			);
		}
		stored.push({
			name: sticker.name,
			description: sticker.description ?? null,
			tags: sticker.tags ?? "",
			format: sticker.format,
			base64
		});
	}
	return stored;
}
