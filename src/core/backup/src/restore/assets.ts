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
 * Emojis and stickers, one counted step each. Discord refuses past the
 * server's slots: those count as failed.
 */

import { StickerFormatType } from "discord.js";

import { imageDataUri } from "../media.js";
import { REASON, type RestoreContext } from "./context.js";

export async function restoreEmojis(ctx: RestoreContext): Promise<void> {
	const { guild, document: doc, tally } = ctx;
	for (const emoji of doc.emojis) {
		const url =
			emoji.url && /^https?:\/\//i.test(emoji.url) ? emoji.url : null;
		// Neither bytes nor a usable URL: nothing to create.
		if (!emoji.base64 && !url) continue;
		await tally.step("emojis", `emoji ${emoji.name}`, async () => {
			const bytes = emoji.base64
				? Buffer.from(emoji.base64, "base64")
				: await ctx.download(url as string);
			if (!bytes?.length)
				throw new Error("the image could not be downloaded");
			return guild.emojis.create({
				attachment: imageDataUri(bytes),
				name: emoji.name,
				reason: REASON
			});
		});
	}
}

export async function restoreStickers(ctx: RestoreContext): Promise<void> {
	const { guild, document: doc, tally } = ctx;
	for (const sticker of doc.stickers) {
		await tally.step("stickers", `sticker ${sticker.name}`, async () => {
			if (!sticker.base64) throw new Error("the sticker has no file");
			return guild.stickers.create({
				file: {
					attachment: Buffer.from(sticker.base64, "base64"),
					name:
						sticker.format === StickerFormatType.GIF
							? "sticker.gif"
							: "sticker.png"
				},
				name: sticker.name,
				tags: sticker.tags || sticker.name,
				...(sticker.description
					? { description: sticker.description }
					: {}),
				reason: REASON
			});
		});
	}
}
