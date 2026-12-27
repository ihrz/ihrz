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
	name: "two-sides",
	aliases: ["meme2"],
	description: "i have two sides meme generator",
	description_localizations: {
		fr: "i have two sides meme generator",
		ja: "i have two sides ミームジェネレーター",
		ru: "генератор мема i have two sides",
		"es-ES": "generador de meme i have two sides",
		ko: "나에겐 두 얼굴이 있다 밈 생성기",
		uk: "генератор мемів i have two sides",
		de: "Meme-Generator „Ich habe zwei Seiten“",
		it: "Generatore di meme «ho due lati»",
		"pt-BR": "Gerador de meme «tenho dois lados»",
		pl: "Generator memów „mam dwie strony”"
	},
	options: [
		{
			name: "image1",
			description: "the before sucks",
			description_localizations: {
				fr: "le screen avant qu'il ce fasse défon",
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
		},
		{
			name: "image2",
			description: "the after sucks",
			description_localizations: {
				fr: "le screen après qu'il ce soit défoncé",
				ja: "after 側が最低",
				ru: "after отстой",
				"es-ES": "el after apesta",
				ko: "이후가 별로야",
				uk: "after відстій",
				de: "Das Nachher ist schlecht",
				it: "Il dopo fa schifo",
				"pt-BR": "O depois é ruim",
				pl: "Po jest do bani"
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
		const bigSucksUrl =
			client.func.method.string(options!, 1) ||
			interaction.attachments.last()?.url;

		if (!beforeSucksUrl || !bigSucksUrl) {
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
			const bigSucksImage =
				await client.func.svgKit.fetchImage(bigSucksUrl);

			if (!beforeSucksImage) {
				return interaction.reply({
					content: lang.media_gen_error_args
				});
			}

			if (!bigSucksImage) {
				return interaction.reply({
					content: lang.media_gen_error_args
				});
			}

			const beforeSucksResizedPath = path.join(
				client.func.mediaManipulation.tempDir,
				`beforeSucksResized-${interaction.id}.png`
			);
			const bigSucksResizedPath = path.join(
				client.func.mediaManipulation.tempDir,
				`bigSucksResized-${interaction.id}.png`
			);

			const mt1 = await client.func.mediaManipulation.resizeImage(
				await client.func.mediaManipulation.convertToPng(
					beforeSucksImage
				),
				beforeSucksResizedPath
			);
			const mt2 = await client.func.mediaManipulation.resizeImage(
				await client.func.mediaManipulation.convertToPng(bigSucksImage),
				bigSucksResizedPath
			);

			const twoSidesPath = client.modules.resources.resourcePath(
				"assets",
				"two-sides"
			);

			let data = await client.kdenlive.open(
				path.join(twoSidesPath, "meme2.kdenlive")
			);

			data = data
				.replace(
					"{two-sides_var}",
					client.func.mediaManipulation.tempDir
				)
				.replaceAll("part1.mp4", path.join(twoSidesPath, "part1.mp4"))
				.replaceAll("part2.mp4", path.join(twoSidesPath, "part2.mp4"))
				.replaceAll("part3.mp4", path.join(twoSidesPath, "part3.mp4"))

				.replaceAll("screen1.png", beforeSucksResizedPath)
				.replaceAll("screen1.width", String(mt1.width!.toString()))
				.replaceAll("screen1.height", String(mt1.height!.toString()))

				.replaceAll("screen2.png", bigSucksResizedPath)
				.replaceAll("screen2.width", String(mt2.width!.toString()))
				.replaceAll("screen2.height", String(mt2.height!.toString()));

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
			await unlink(bigSucksResizedPath);
		} catch (error) {
			logger.err(`media generation failed: ${error?.message}`);
			interaction.reply({ content: lang.media_gen_error_args });
		}
	}
};
