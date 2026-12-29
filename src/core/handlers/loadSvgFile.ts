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

import { Client } from "discord.js";

// SVG templates rendered by `client.func.svg2png` (see svgKit.fill).

// Register one SVG template. Exported so the soft-reload path
// (src/core/hotReload.ts) can rebind a single freshly re-read file.
export function registerSvg(
	client: Client,
	file: string,
	content: string
): void {
	client.svgfiles[file.slice(0, -".svg".length)] = content;
}

export default async (client: Client) => {
	const { default: files } = await import("../../exports/svg.ts");

	for (const [file, content] of Object.entries(files)) {
		registerSvg(client, file, content);
	}
};
