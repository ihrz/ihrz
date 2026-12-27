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

import { ApplicationCommandOptionType, Message, Client } from "discord.js";

import path from "path";

import { LanguageData } from "../../../../types/languageData.js";
import { Command } from "../../../../types/command.js";

import { unlink } from "fs/promises";

export const command: Command = {
	name: "kawaeine",
	aliases: ["meme3"],
	description: "kawaeine meme generator",
	description_localizations: {
		fr: "kawaeine meme generator",
		ja: "kawaeine ミームジェネレーター",
		ru: "генератор мема kawaeine",
		"es-ES": "generador de meme kawaeine",
		ko: "kawaeine 밈 생성기",
		uk: "генератор мемів kawaeine",
		de: "Kawaeine-Meme-Generator",
		it: "Generatore di meme kawaeine",
		"pt-BR": "Gerador de meme kawaeine",
		pl: "Generator memów kawaeine"
	},
	options: [
		{
			name: "image1",
			description: "the before sucks",
			description_localizations: {
				fr: "le screen qui te fait dire que ça va mal",
				ja: "before 側が最低",
				ru: "before отстой",
				"es-ES": "el before apesta",
				ko: "이전이 별로야",
				uk: "before відстій",
				de: "Das Vorher ist schlecht",
				it: "Il prima fa schifo",
				"pt-BR": "O antes é ruim",
				pl: "Przed jest do bani"
			},
			type: ApplicationCommandOptionType.String,
			required: false,

			permission: null
		}
	],
	thinking: false,
	category: "misc",
	type: "PREFIX_IHORIZON_COMMAND",
	permission: null,
	run: async (
		client: Client,
		interaction: Message<true>,
		lang: LanguageData,
		options?: string[]
	) => {
		if (interaction.guild.preferredLocale !== "fr") return;

		const beforeSucksUrl =
			client.func.method.string(options!, 0) ||
			interaction.attachments.first()?.url;

		if (!beforeSucksUrl) {
			return interaction.reply({ content: lang.media_gen_error_args });
		}

		if (
			await client.func.helper.cooldown(
				interaction.author.id,
				"media_manipulation",
				client.timeCalculator.to_ms("1m30s")!
			)
		) {
			return interaction.reply({ content: lang.media_gen_cooldown });
		}

		try {
			const beforeSucksImage =
				await client.func.svgKit.fetchImage(beforeSucksUrl);

			if (!beforeSucksImage) {
				return interaction.reply({
					content: lang.media_gen_error_args
				});
			}

			const beforeSucksResizedPath = path.join(
				client.func.mediaManipulation.tempDir,
				`beforeSucksResized-${interaction.id}.png`
			);

			await client.func.mediaManipulation.resizeImage(
				await client.func.mediaManipulation.convertToPng(
					beforeSucksImage
				),
				beforeSucksResizedPath,
				1920,
				1080
			);

			const rapRealityPath = client.modules.resources.resourcePath(
				"assets",
				"kawaeine"
			);

			let data = await client.kdenlive.open(
				path.join(rapRealityPath, "meme3.kdenlive")
			);

			data = data
				.replace(
					"{kawaeine_var}",
					client.func.mediaManipulation.tempDir
				)
				.replaceAll(
					"before.mp4",
					path.join(rapRealityPath, "before.mp4")
				)
				.replaceAll("after.mp4", path.join(rapRealityPath, "after.mp4"))
				.replaceAll("oof.mp3", path.join(rapRealityPath, "oof.mp3"))
				.replaceAll("placeholder.png", beforeSucksResizedPath);

			const outPath = await client.kdenlive.tempSave(data);
			const exported = await client.kdenlive.export(outPath);

			await interaction.reply({
				files: [
					{
						attachment: exported,
						name: "merged_video.mp4"
					}
				]
			});

			await unlink(exported);
			await unlink(beforeSucksResizedPath);
		} catch (error) {
			logger.err(`media generation failed: ${error?.message}`);
			interaction.reply({ content: lang.media_gen_error_args });
		}
	}
};
