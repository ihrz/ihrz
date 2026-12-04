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

import {
	ApplicationCommandType,
	AttachmentBuilder,
	ChatInputCommandInteraction,
	Client,
	ContainerBuilder,
	Message,
	MessageFlags
} from "discord.js";

import { Command } from "../../../../types/command.js";
import { LanguageData } from "../../../../types/languageData.js";
import { metasTable } from "../../../Events/client/ready.js";
import { authorOf } from "../../../core/functions/method/source.js";
import { getShardStats } from "../../../core/functions/shard_helper.js";
import {
	ABOUT_ALIASES,
	ABOUT_ID,
	ABOUT_TABS,
	AboutContext,
	AboutTab,
	aboutCard,
	changelogPdf,
	disableButtons,
	measureLatency
} from "../../../core/modules/aboutCards.js";
import {
	botSignature,
	cardPayload,
	sendCardWithFiles
} from "../../../core/modules/uiCard.js";

const TIMEOUT_MS = 5 * 60_000;

/** The tab a prefix name opens (`+speed`: latency), the overview otherwise. */
async function typedTab(client: Client, message: Message): Promise<AboutTab> {
	const prefix = await client.func.prefix.guildPrefix(
		client,
		message.guildId!
	);
	const name = message.content
		.slice(prefix.string.length)
		.trim()
		.split(/ +/)[0]
		?.toLowerCase();
	return (name && ABOUT_ALIASES[name]) || "overview";
}

export const command: Command = {
	name: "about",

	description:
		"Everything about the bot: servers, system, latency, updates and invite link!",
	description_localizations: {
		fr: "Tout sur le bot : serveurs, système, latence, mises à jour et lien d'invitation !",
		ja: "ボットのすべて：サーバー、システム、レイテンシ、アップデート、招待リンク！",
		ru: "Всё о боте: серверы, система, задержка, обновления и ссылка-приглашение!",
		"es-ES":
			"Todo sobre el bot: servidores, sistema, latencia, novedades y enlace de invitación.",
		ko: "봇의 모든 것: 서버, 시스템, 지연 시간, 업데이트, 초대 링크!",
		uk: "Усе про бота: сервери, система, затримка, оновлення та посилання-запрошення!",
		de: "Alles über den Bot: Server, System, Latenz, Updates und Einladungslink!",
		it: "Tutto sul bot: server, sistema, latenza, aggiornamenti e link d'invito!",
		"pt-BR":
			"Tudo sobre o bot: servidores, sistema, latência, novidades e link de convite!",
		pl: "Wszystko o bocie: serwery, system, opóźnienie, aktualizacje i link zaproszenia!"
	},

	aliases: Object.keys(ABOUT_ALIASES),

	category: "bot",
	thinking: true,
	type: ApplicationCommandType.ChatInput,
	permission: null,
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData
	) => {
		// Guard's Typing
		if (
			!client.user ||
			!interaction.member ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const guildId = interaction.guild.id;
		const authorId = authorOf(interaction).id;
		let tab: AboutTab =
			interaction instanceof Message
				? await typedTab(client, interaction)
				: "overview";

		const [stats, signature, avatar, pdf, blacklist] = await Promise.all([
			getShardStats(client),
			botSignature(client, guildId),
			client.func.displayBotName.footerAttachmentBuilder(interaction),
			changelogPdf(client, guildId),
			metasTable.get("newsletter_bl") as Promise<Record<
				string,
				boolean
			> | null>
		]);

		const ctx: AboutContext = {
			client,
			lang,
			guildId,
			shardId: interaction.guild.shardId,
			shardCount: client.shard?.count ?? 1,
			botName: client.user.username,
			signature,
			avatar: `attachment://${avatar.name}`,
			stats,
			latency: null,
			hasChangelog: pdf !== null,
			newsletterOn: blacklist?.[authorId] !== true
		};

		let ended = false;
		let measuring = false;
		// Measured once, the first time the latency tab opens, then kept for
		// every later visit; only "Measure again" measures anew. A measure
		// keeps running when another tab is opened and shows on the way back.
		const measure = async (
			show: (card: ContainerBuilder) => Promise<unknown>
		) => {
			if (measuring) return;
			measuring = true;
			ctx.latency = null;
			const latency = await measureLatency(client).finally(() => {
				measuring = false;
			});
			ctx.latency = latency;
			if (ended || tab !== "latency") return;
			await show(await aboutCard(ctx, "latency")).catch(() => undefined);
		};

		const message = await sendCardWithFiles(
			client,
			interaction,
			[avatar],
			await aboutCard(ctx, tab)
		);
		// A slash reply is edited through the interaction: the bot may not see
		// the channel it was used in.
		const editCard = (card: ContainerBuilder) =>
			interaction instanceof Message
				? message.edit({ ...cardPayload(card) } as never)
				: interaction.editReply({ components: [card] });
		if (tab === "latency") void measure(editCard);

		const collector = message.createMessageComponentCollector({
			time: TIMEOUT_MS
		});
		collector.on("collect", async (i) => {
			// The newsletter button has its own handler (newsletter-toggle).
			if (!i.isButton() || !i.customId.startsWith("about-")) return;

			// The changelog is public: anyone may download it.
			if (i.customId === ABOUT_ID.changelog) {
				const file = await changelogPdf(client, guildId);
				await i.reply(
					file
						? {
								files: [
									new AttachmentBuilder(
										Buffer.from(
											await Bun.file(file).arrayBuffer()
										),
										{
											name: `CHANGELOG_${client.version.version}.pdf`
										}
									)
								],
								flags: [MessageFlags.Ephemeral]
							}
						: {
								content: lang.about_changelog_missing,
								flags: [MessageFlags.Ephemeral]
							}
				);
				return;
			}

			if (i.user.id !== authorId) {
				await i.reply({
					content: lang.help_not_for_you,
					flags: [MessageFlags.Ephemeral]
				});
				return;
			}

			let again = false;
			if (i.customId.startsWith(ABOUT_ID.tab)) {
				const next = i.customId.slice(ABOUT_ID.tab.length);
				if (!ABOUT_TABS.includes(next as AboutTab)) return;
				tab = next as AboutTab;
			} else if (i.customId === ABOUT_ID.measure) {
				again = !measuring;
			} else {
				return;
			}

			// First visit (nothing measured yet) or "Measure again".
			const start =
				tab === "latency" && (again || (!ctx.latency && !measuring));
			if (start) ctx.latency = null;
			await i.update({ components: [await aboutCard(ctx, tab)] });
			if (start) void measure(editCard);
		});
		collector.on("end", async () => {
			ended = true;
			await editCard(disableButtons(await aboutCard(ctx, tab))).catch(
				() => undefined
			);
		});
	}
};
