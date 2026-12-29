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
	ActionRowBuilder,
	ButtonBuilder,
	ButtonInteraction,
	ButtonStyle,
	ChatInputCommandInteraction,
	Client,
	ContainerBuilder,
	Interaction,
	Message,
	MessageFlags,
	SeparatorBuilder,
	SeparatorSpacingSize,
	StringSelectMenuBuilder,
	StringSelectMenuOptionBuilder,
	TextDisplayBuilder,
	TextInputStyle
} from "discord.js";

import { metasTable } from "../../../core/database/tables.js";
import {
	GiveawayPhase,
	GiveawayStyle
} from "../../../core/modules/giveawayLook.js";
import { LanguageData } from "../../../../types/languageData.js";
import { SubCommand } from "../../../../types/command.js";

const PANEL_ACCENT = 0x9a5af2;
const PANEL_TIME = 600_000;

const STYLE_EMOJI = {
	embed: "Paper",
	custom: "Ticket_Paint",
	card: "Sparkles"
} as const satisfies Record<GiveawayStyle, string>;

export function styleLabel(lang: LanguageData, style: GiveawayStyle): string {
	return {
		embed: lang.gw_config_style_embed,
		custom: lang.gw_config_style_custom,
		card: lang.gw_config_style_card
	}[style];
}

function styleDescription(lang: LanguageData, style: GiveawayStyle): string {
	return {
		embed: lang.gw_config_style_embed_dsc,
		custom: lang.gw_config_style_custom_dsc,
		card: lang.gw_config_style_card_dsc
	}[style];
}

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData
	) => {
		// Guard's Typing
		if (
			!interaction.member ||
			!client.user ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const guild = interaction.guild;
		const authorId = interaction.member.user.id;
		const draft = await client.modules.giveawayLook.readGiveawayLook(
			client,
			guild.id
		);

		const save = () =>
			client.db.set(`${guild.id}.GUILD.GIVEAWAY_CONFIG`, draft);

		function build(disabled: boolean): ContainerBuilder {
			const emojis = client.iHorizon_Emojis;
			const container = new ContainerBuilder()
				.setAccentColor(PANEL_ACCENT)
				.addTextDisplayComponents(
					new TextDisplayBuilder().setContent(
						`## ${emojis.AntiSpam_Party} ${lang.gw_config_title}\n${lang.gw_config_desc}`
					)
				)
				.addSeparatorComponents(new SeparatorBuilder());

			container.addActionRowComponents(
				new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(
					new StringSelectMenuBuilder()
						.setCustomId("gw_config_style")
						.setDisabled(disabled)
						.addOptions(
							client.modules.giveawayLook.GIVEAWAY_STYLES.map(
								(style) =>
									new StringSelectMenuOptionBuilder()
										.setLabel(styleLabel(lang, style))
										.setDescription(
											styleDescription(lang, style)
										)
										.setValue(style)
										.setEmoji(emojis[STYLE_EMOJI[style]])
										.setDefault(style === draft.style)
							)
						)
				)
			);

			if (draft.style === "custom") {
				const code = (id: string | null | undefined) =>
					id ? `\`${id}\`` : lang.gw_config_style_embed;
				container
					.addTextDisplayComponents(
						new TextDisplayBuilder().setContent(
							[
								`${emojis.AntiSpam_Timer} **${lang.gw_config_running}** : ${code(draft.runningEmbedId)}`,
								`${emojis.AntiSpam_Crown} **${lang.gw_config_ended}** : ${code(draft.endedEmbedId)}`,
								...(draft.runningEmbedId || draft.endedEmbedId
									? []
									: [`-# ${lang.gw_config_no_embed_hint}`])
							].join("\n")
						)
					)
					.addSeparatorComponents(
						new SeparatorBuilder().setSpacing(
							SeparatorSpacingSize.Small
						)
					)
					.addTextDisplayComponents(
						new TextDisplayBuilder().setContent(
							`### ${lang.gw_config_variables}\n${client.modules.giveawayLook.GIVEAWAY_VARS.map((v) => `\`${v}\``).join(" · ")}\n-# ${lang.gw_config_variables_help}`
						)
					);
			}

			container.addActionRowComponents(
				new ActionRowBuilder<ButtonBuilder>().addComponents(
					...(draft.style === "custom"
						? [
								new ButtonBuilder()
									.setCustomId("gw_config_embeds")
									.setLabel(lang.gw_config_button_embeds)
									.setStyle(ButtonStyle.Primary)
									.setDisabled(disabled)
							]
						: []),
					new ButtonBuilder()
						.setCustomId("gw_config_preview_running")
						.setLabel(lang.gw_config_button_preview_running)
						.setStyle(ButtonStyle.Secondary)
						.setDisabled(disabled),
					new ButtonBuilder()
						.setCustomId("gw_config_preview_ended")
						.setLabel(lang.gw_config_button_preview_ended)
						.setStyle(ButtonStyle.Secondary)
						.setDisabled(disabled)
				)
			);
			return container;
		}

		async function chooseEmbeds(
			source: ButtonInteraction<"cached">
		): Promise<boolean> {
			const field = (
				customId: string,
				label: string,
				value: unknown
			) => ({
				customId,
				label,
				description: lang.gw_config_modal_desc,
				style: TextInputStyle.Short,
				required: false,
				maxLength: 64,
				value: typeof value === "string" ? value : undefined
			});
			const modal = await client.func.modalHelper.iHorizonModalResolve(
				{
					customId: "gw_config_embeds_modal",
					title: lang.gw_config_modal_title,
					deferUpdate: false,
					fields: [
						field(
							"running",
							lang.gw_config_modal_running_label,
							draft.runningEmbedId
						),
						field(
							"ended",
							lang.gw_config_modal_ended_label,
							draft.endedEmbedId
						)
					]
				},
				source as Interaction
			);
			if (!modal) return false;

			const running = modal.fields.getTextInputValue("running").trim();
			const ended = modal.fields.getTextInputValue("ended").trim();

			// An unknown code is refused: saved, it would never show.
			for (const code of [running, ended]) {
				if (
					!code ||
					(await client.func.embedHelper.readSavedEmbed(code, (key) =>
						metasTable.get(key)
					))
				)
					continue;
				await modal.reply({
					content: lang.gw_config_embed_not_found.replace(
						"${embed_id}",
						code
					),
					flags: [MessageFlags.Ephemeral],
					allowedMentions: { parse: [] }
				});
				return false;
			}

			draft.runningEmbedId = running || null;
			draft.endedEmbedId = ended || null;
			await save();
			await modal.deferUpdate().catch(() => null);
			return true;
		}

		/** The real message, with an example giveaway, for the author only. */
		async function preview(
			source: ButtonInteraction<"cached">,
			phase: GiveawayPhase
		): Promise<void> {
			await source.deferReply({ flags: [MessageFlags.Ephemeral] });
			const { payload, footerIcon } =
				await client.modules.giveawayLook.renderGiveaway(
					client,
					guild,
					lang,
					{
						giveaway: {
							prize: lang.gw_config_sample_prize,
							hostedBy: authorId,
							winnerCount: 1,
							expireIn: new Date(
								Date.now() +
									(phase === "running" ? 86_400_000 : -60_000)
							),
							embedImageURL: null,
							requirement: { type: "none", value: null },
							look: draft
						},
						phase,
						entryCount: 42,
						winners: phase === "running" ? [] : [authorId]
					},
					client.giveawaysManager.options.config
				);
			await source.editReply({
				...payload,
				files: footerIcon
					? [
							await client.func.displayBotName.footerAttachmentBuilder(
								guild
							)
						]
					: []
			} as never);
		}

		const panel = (await client.func.method.interactionSend(
			interaction,
			client.modules.uiCard.cardPayload(build(false)) as never
		)) as Message;

		const collector = panel.createMessageComponentCollector({
			time: PANEL_TIME
		});

		collector.on("collect", async (collected) => {
			if (collected.user.id !== authorId) {
				await collected
					.reply({
						content: lang.help_not_for_you,
						flags: [MessageFlags.Ephemeral]
					})
					.catch(() => null);
				return;
			}

			try {
				let changed = false;
				if (collected.isStringSelectMenu()) {
					await collected.deferUpdate();
					draft.style = client.modules.giveawayLook.normalizeLook({
						style: collected.values[0] as GiveawayStyle
					}).style;
					await save();
					changed = true;
				} else if (collected.isButton()) {
					const source = collected as ButtonInteraction<"cached">;
					if (source.customId === "gw_config_embeds")
						changed = await chooseEmbeds(source);
					else if (source.customId === "gw_config_preview_running")
						await preview(source, "running");
					else if (source.customId === "gw_config_preview_ended")
						await preview(source, "ended");
				}
				if (changed)
					await panel.edit(
						client.modules.uiCard.cardPayload(build(false)) as never
					);
			} catch (error) {
				logger.err(error);
			}
		});

		collector.on("end", async () => {
			await panel
				.edit(client.modules.uiCard.cardPayload(build(true)) as never)
				.catch(() => null);
		});
	}
};
