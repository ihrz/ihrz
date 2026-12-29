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
	BaseGuildTextChannel,
	ButtonBuilder,
	ButtonInteraction,
	ButtonStyle,
	CacheType,
	ChannelSelectMenuBuilder,
	ChannelType,
	ChatInputCommandInteraction,
	Client,
	ComponentType,
	ContainerBuilder,
	MediaGalleryBuilder,
	MediaGalleryItemBuilder,
	Message,
	MessageFlags,
	SeparatorBuilder,
	StringSelectMenuBuilder,
	StringSelectMenuInteraction,
	StringSelectMenuOptionBuilder,
	TextDisplayBuilder,
	TextInputStyle,
	time
} from "discord.js";

import { GiveawayImageFile } from "../../../../types/giveaways.js";
import { LanguageData } from "../../../../types/languageData.js";
import { SubCommand } from "../../../../types/command.js";
import { styleLabel } from "./!config.js";

interface GiveawayPanelState {
	prize: string | null;
	durationMs: number | null;
	winners: number | null;
	requirement: {
		type: "none" | "invites" | "messages" | "roles";
		value: string | null;
	};
	channelId: string;
	/** One or the other: the link of an image, or an image sent in the modal. */
	imageUrl: string | null;
	imageFile: GiveawayImageFile | null;
}

const PANEL_ACCENT = 0x9a5af2;
const COLLECTOR_TIME = 1_250_000 * 2;
/** After a refused launch: how long the button back to the panel works. */
const BACK_TIME = 10 * 60_000;

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData,
		args?: string[]
	) => {
		// Guard's Typing
		if (
			!interaction.member ||
			!client.user ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const state: GiveawayPanelState = {
			prize: null,
			durationMs: null,
			winners: null,
			requirement: { type: "none", value: null },
			channelId: interaction.channel.id,
			imageUrl: null,
			imageFile: null
		};
		const look = await client.modules.giveawayLook.readGiveawayLook(
			client,
			interaction.guild.id
		);
		// The file the panel's message holds now: sent again only when it changes.
		let shownFile: GiveawayImageFile | null = null;

		if (client.func.method.isMessage(interaction)) {
			const winnersArg = client.func.method.number(args!, 0);
			const durationArg = client.func.method.string(args!, 1);
			const requirementArg = client.func.method.string(args!, 2) as
				"none" | "invites" | "messages" | "roles" | null;
			const prizeArg = client.func.method.string(args!, 3);
			const requirementValueArg = client.func.method.string(args!, 4);

			if (winnersArg > 0) state.winners = winnersArg;
			if (durationArg)
				state.durationMs = client.timeCalculator.to_ms(durationArg);
			if (
				["none", "invites", "messages", "roles"].includes(
					requirementArg || ""
				)
			) {
				state.requirement.type = requirementArg!;
				state.requirement.value = requirementValueArg;
			}
			if (prizeArg) state.prize = prizeArg;
		}

		function requirementToString(): string {
			if (state.requirement.type === "none") return lang.gw_go_req_none;

			const typeLabel =
				state.requirement.type === "invites"
					? lang.gw_go_req_invites
					: state.requirement.type === "messages"
						? lang.gw_go_req_messages
						: lang.gw_go_req_roles;

			return `${typeLabel} - ${lang.gw_go_req_value_dsc.replace(
				"${value}",
				String(state.requirement.value || lang.var_no_set)
			)}`;
		}

		function buildContainer(): ContainerBuilder {
			const container = new ContainerBuilder().setAccentColor(
				PANEL_ACCENT
			);

			container.addTextDisplayComponents(
				new TextDisplayBuilder().setContent(
					`## ${client.iHorizon_Emojis.AntiSpam_Party} ${lang.gw_go_panel_title}\n${lang.gw_go_panel_desc}`
				)
			);

			container.addSeparatorComponents(new SeparatorBuilder());

			container.addTextDisplayComponents(
				new TextDisplayBuilder().setContent(
					[
						`**${client.iHorizon_Emojis.AntiSpam_Coin} ${lang.gw_go_opt_prize} :** ${state.prize || lang.var_no_set}`,
						`**${client.iHorizon_Emojis.AntiSpam_Timer} ${lang.gw_go_opt_duration} :** ${state.durationMs ? client.timeCalculator.to_beautiful_string(state.durationMs, lang) : lang.var_no_set}`,
						`**${client.iHorizon_Emojis.Sunglass} ${lang.gw_go_opt_winners} :** ${state.winners || lang.var_no_set}`,
						`**${client.iHorizon_Emojis.AntiSpam_Shield} ${lang.gw_go_opt_requirement} :** ${requirementToString()}`,
						`**${client.iHorizon_Emojis.AntiSpam_Pointer} ${lang.gw_go_channel_placeholder} :** <#${state.channelId}>`,
						`**${client.iHorizon_Emojis.AntiSpam_Camera} ${lang.gw_go_opt_image} :** ${state.imageFile ? lang.gw_go_image_file : state.imageUrl || lang.var_no_set}`,
						`**${client.iHorizon_Emojis.AntiSpam_Edit} ${lang.gw_config_style} :** ${styleLabel(lang, look.style)} (\`/gw config\`)`
					].join("\n")
				)
			);

			const image = state.imageFile
				? `attachment://${state.imageFile.name}`
				: state.imageUrl;
			if (image) {
				container.addMediaGalleryComponents(
					new MediaGalleryBuilder().addItems(
						new MediaGalleryItemBuilder().setURL(image)
					)
				);
			}

			container.addSeparatorComponents(new SeparatorBuilder());

			container.addActionRowComponents(
				new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(
					buildEditSelect()
				)
			);
			container.addActionRowComponents(
				new ActionRowBuilder<ChannelSelectMenuBuilder>().addComponents(
					buildChannelSelect()
				)
			);
			container.addActionRowComponents(
				new ActionRowBuilder<ButtonBuilder>().addComponents(
					buildButtons()
				)
			);

			return container;
		}

		function buildEditSelect() {
			return new StringSelectMenuBuilder()
				.setCustomId("gw_go_edit_select")
				.setPlaceholder(lang.gw_go_select_placeholder)
				.addOptions([
					new StringSelectMenuOptionBuilder()
						.setLabel(lang.gw_go_opt_prize)
						.setValue("prize")
						.setEmoji(client.iHorizon_Emojis.AntiSpam_Coin),
					new StringSelectMenuOptionBuilder()
						.setLabel(lang.gw_go_opt_duration)
						.setValue("duration")
						.setEmoji(client.iHorizon_Emojis.AntiSpam_Timer),
					new StringSelectMenuOptionBuilder()
						.setLabel(lang.gw_go_opt_winners)
						.setValue("winners")
						.setEmoji(client.iHorizon_Emojis.Sunglass),
					new StringSelectMenuOptionBuilder()
						.setLabel(lang.gw_go_opt_requirement)
						.setValue("requirement")
						.setEmoji(client.iHorizon_Emojis.AntiSpam_Shield),
					new StringSelectMenuOptionBuilder()
						.setLabel(lang.gw_go_opt_image)
						.setValue("image")
						.setEmoji(client.iHorizon_Emojis.AntiSpam_Camera),
					...(state.imageUrl || state.imageFile
						? [
								new StringSelectMenuOptionBuilder()
									.setLabel(lang.gw_go_opt_remove_image)
									.setValue("remove_image")
									.setEmoji(
										client.iHorizon_Emojis.AntiSpam_Trash
									)
							]
						: [])
				]);
		}

		function buildChannelSelect() {
			return new ChannelSelectMenuBuilder()
				.setCustomId("gw_go_channel_select")
				.setChannelTypes(ChannelType.GuildText)
				.setDefaultChannels([state.channelId])
				.setPlaceholder(lang.gw_go_channel_placeholder);
		}

		function buildButtons() {
			return [
				new ButtonBuilder()
					.setCustomId("gw_go_launch")
					.setLabel(lang.gw_go_launch_buttontitle)
					.setStyle(ButtonStyle.Primary)
					.setEmoji(client.iHorizon_Emojis.AntiSpam_Check),
				new ButtonBuilder()
					.setCustomId("gw_go_cancel")
					.setLabel(lang.gw_go_cancel_buttontitle)
					.setStyle(ButtonStyle.Danger)
					.setEmoji(client.iHorizon_Emojis.AntiSpam_Cross)
			];
		}

		function buildPromptContainer(text: string): ContainerBuilder {
			return new ContainerBuilder()
				.setAccentColor(PANEL_ACCENT)
				.addTextDisplayComponents(
					new TextDisplayBuilder().setContent(text)
				);
		}

		async function refreshPanelMessage(panelMessage: Message) {
			const files =
				state.imageFile === shownFile
					? {}
					: {
							files: state.imageFile ? [state.imageFile] : [],
							attachments: []
						};
			shownFile = state.imageFile;
			await panelMessage.edit({
				components: [buildContainer()],
				...files,
				flags: [MessageFlags.IsComponentsV2]
			});
		}

		async function prompt(
			panelMessage: Message,
			text: string,
			back = false
		) {
			const container = buildPromptContainer(text);
			if (back) {
				const expiresAt = new Date(Date.now() + BACK_TIME);
				container
					.addTextDisplayComponents(
						new TextDisplayBuilder().setContent(
							`-# ${lang.gw_go_back_expires.replace("${time}", time(expiresAt, "R"))}`
						)
					)
					.addActionRowComponents(
						new ActionRowBuilder<ButtonBuilder>().addComponents(
							new ButtonBuilder()
								.setCustomId("gw_go_back")
								.setLabel(lang.gw_go_back_button)
								.setStyle(ButtonStyle.Primary)
								.setEmoji(
									client.iHorizon_Emojis.AntiSpam_Settings
								)
						)
					);
			}
			// The sent image leaves the message: the panel posts it again if it comes back.
			shownFile = null;
			await panelMessage.edit({
				components: [container],
				files: [],
				flags: [MessageFlags.IsComponentsV2]
			});
		}

		async function askPrize(
			panelMessage: Message,
			selectInteraction: StringSelectMenuInteraction<CacheType>
		) {
			const modal = await client.func.modalHelper.iHorizonModalResolve(
				{
					customId: "gw_go_modal_prize",
					title: lang.gw_go_modal_prize,
					deferUpdate: false,
					fields: [
						{
							customId: "prize",
							label: lang.gw_go_modal_prize_label,
							style: TextInputStyle.Paragraph,
							required: true,
							maxLength: 256
						}
					]
				},
				selectInteraction
			);

			if (!modal) return;

			state.prize = modal.fields.getTextInputValue("prize");

			await modal.deferUpdate();
			await refreshPanelMessage(panelMessage);
		}

		async function askDuration(
			panelMessage: Message,
			selectInteraction: StringSelectMenuInteraction<CacheType>
		) {
			const modal = await client.func.modalHelper.iHorizonModalResolve(
				{
					customId: "gw_go_modal_duration",
					title: lang.gw_go_modal_duration,
					deferUpdate: false,
					fields: [
						{
							customId: "duration",
							label: lang.gw_go_modal_duration_label,
							style: TextInputStyle.Short,
							required: true,
							// "1h", "5m": the helper's default minimum (5) refused short durations.
							minLength: 2,
							maxLength: 32
						}
					]
				},
				selectInteraction
			);

			if (!modal) return;

			const durationMs = client.timeCalculator.to_ms(
				modal.fields.getTextInputValue("duration")
			);

			await modal.deferUpdate();

			if (!durationMs) {
				return await modal.followUp({
					content: lang.start_time_not_valid.replace(
						"${author}",
						selectInteraction.user.toString()
					),
					flags: [1 << 6]
				});
			}

			if (durationMs < 3 * 60_000) {
				return await modal.followUp({
					content: lang.gw_go_duration_too_low.replace(
						"${emoji_No}",
						client.iHorizon_Emojis.AntiSpam_Cross
					),
					flags: [1 << 6]
				});
			}

			state.durationMs = durationMs;
			await refreshPanelMessage(panelMessage);
		}

		async function askWinners(
			panelMessage: Message,
			selectInteraction: StringSelectMenuInteraction<CacheType>
		) {
			const modal = await client.func.modalHelper.iHorizonModalResolve(
				{
					customId: "gw_go_modal_winners",
					title: lang.gw_go_modal_winners,
					deferUpdate: false,
					fields: [
						{
							customId: "winners",
							label: lang.gw_go_modal_winners_label,
							style: TextInputStyle.Short,
							required: true,
							minLength: 1,
							maxLength: 8
						}
					]
				},
				selectInteraction
			);

			if (!modal) return;

			const winnersInput = modal.fields.getTextInputValue("winners");

			await modal.deferUpdate();

			if (
				!client.func.method.isNumber(winnersInput) ||
				parseInt(winnersInput) <= 0
			) {
				return await modal.followUp({
					content: lang.start_is_not_valid,
					flags: [1 << 6]
				});
			}

			state.winners = parseInt(winnersInput);
			await refreshPanelMessage(panelMessage);
		}

		async function askRequirement(
			panelMessage: Message,
			selectInteraction: StringSelectMenuInteraction<CacheType>
		) {
			const modal = await client.func.modalHelper.iHorizonModalResolve(
				{
					customId: "gw_go_modal_requirement",
					title: lang.gw_go_modal_req_title,
					deferUpdate: false,
					fields: [
						{
							type: "radio_group",
							customId: "req_type",
							label: lang.gw_go_modal_req_type_label,
							options: [
								{
									label: lang.gw_go_req_none,
									value: "none",
									default: state.requirement.type === "none"
								},
								{
									label: lang.gw_go_req_invites,
									value: "invites",
									default:
										state.requirement.type === "invites"
								},
								{
									label: lang.gw_go_req_messages,
									value: "messages",
									default:
										state.requirement.type === "messages"
								},
								{
									label: lang.gw_go_req_roles,
									value: "roles",
									default: state.requirement.type === "roles"
								}
							]
						},
						{
							customId: "req_value",
							label: lang.gw_go_modal_req_value_label,
							style: TextInputStyle.Short,
							required: false,
							minLength: 1,
							maxLength: 64
						}
					]
				},
				selectInteraction
			);

			if (!modal) return;

			const requirementType = modal.fields.getRadioGroup("req_type") as
				"none" | "invites" | "messages" | "roles";
			const requirementValue =
				modal.fields.getTextInputValue("req_value");

			await modal.deferUpdate();

			state.requirement = {
				type: requirementType,
				value:
					requirementType === "none" ? null : requirementValue || null
			};

			await refreshPanelMessage(panelMessage);
		}

		async function askImage(
			panelMessage: Message,
			selectInteraction: StringSelectMenuInteraction<CacheType>
		) {
			const modal = await client.func.modalHelper.iHorizonModalResolve(
				{
					customId: "gw_go_modal_image",
					title: lang.gw_go_modal_image,
					deferUpdate: false,
					fields: [
						{
							type: "text_display",
							content: lang.gw_go_modal_image_help
						},
						{
							customId: "image",
							label: lang.gw_go_modal_image_label,
							placeHolder: "https://",
							style: TextInputStyle.Short,
							required: false,
							maxLength: 1000
						},
						{
							type: "file_upload",
							customId: "image_file",
							label: lang.gw_go_modal_image_file_label,
							description: lang.gw_go_modal_image_file_desc,
							fileTypes: ["image"]
						}
					]
				},
				selectInteraction
			);

			if (!modal) return;

			const imageUrl = modal.fields.getTextInputValue("image").trim();
			const upload = modal.fields.getUploadedFiles("image_file")?.first();

			await modal.deferUpdate();

			let refusal: string | null = null;
			if (
				imageUrl &&
				(await client.func.mediaManipulation.isImageUrl(imageUrl))
			) {
				state.imageUrl = imageUrl;
				state.imageFile = null;
			} else if (upload) {
				const imageFile =
					await client.modules.giveawayLook.readUploadedImage(upload);
				if (imageFile) {
					state.imageUrl = null;
					state.imageFile = imageFile;
				} else refusal = lang.gw_go_invalid_file;
			} else {
				refusal = imageUrl
					? lang.gw_go_invalid_image
					: lang.gw_go_image_needed;
			}

			// Refused too: the menu is redrawn, so the same setting can be picked again.
			await refreshPanelMessage(panelMessage);
			if (refusal)
				await modal.followUp({ content: refusal, flags: [1 << 6] });
		}

		async function removeImage(
			panelMessage: Message,
			selectInteraction: StringSelectMenuInteraction<CacheType>
		) {
			await selectInteraction.deferUpdate();
			state.imageUrl = null;
			state.imageFile = null;
			await refreshPanelMessage(panelMessage);
		}

		function validateState(): string | null {
			if (!state.prize) {
				return lang.gw_go_need_prize.replace(
					"${emoji_No}",
					client.iHorizon_Emojis.AntiSpam_Cross
				);
			}

			if (!state.durationMs) {
				return lang.gw_go_need_duration.replace(
					"${emoji_No}",
					client.iHorizon_Emojis.AntiSpam_Cross
				);
			}

			if (state.durationMs < 3 * 60_000) {
				return lang.gw_go_duration_too_low.replace(
					"${emoji_No}",
					client.iHorizon_Emojis.AntiSpam_Cross
				);
			}

			if (!state.winners || state.winners <= 0) {
				return lang.gw_go_need_winners.replace(
					"${emoji_No}",
					client.iHorizon_Emojis.AntiSpam_Cross
				);
			}

			if (state.requirement.type !== "none") {
				const value = state.requirement.value || "";

				if (
					["invites", "messages"].includes(state.requirement.type) &&
					!client.func.method.isNumber(value)
				) {
					const errorKey =
						state.requirement.type === "invites"
							? lang.start_invalid_invites_req_value
							: lang.start_invalid_messages_req_value;

					return errorKey.replace(
						"${emoji_No}",
						client.iHorizon_Emojis.AntiSpam_Cross
					);
				}

				if (
					state.requirement.type === "roles" &&
					!interaction.guild!.roles.cache.has(value)
				) {
					return lang.start_invalid_roles_req_value.replace(
						"${emoji_No}",
						client.iHorizon_Emojis.AntiSpam_Cross
					);
				}
			}

			return null;
		}

		/** Posts the giveaway; the reason when it can't, the panel can then be corrected. */
		async function launch(panelMessage: Message): Promise<string | null> {
			const error = validateState();
			if (error) return error;

			const targetChannel = interaction.guild!.channels.cache.get(
				state.channelId
			) as BaseGuildTextChannel | undefined;

			const channelError = lang.gw_go_channel_error.replace(
				"${emoji_No}",
				client.iHorizon_Emojis.AntiSpam_Cross
			);

			if (!targetChannel?.isSendable()) return channelError;

			try {
				await client.giveawaysManager.create(targetChannel, {
					duration: state.durationMs!,
					prize: (state.prize || "")?.substring(0, 256),
					winnerCount: state.winners!,
					hostedBy: interaction.member!.user.id,
					embedImageURL: state.imageUrl,
					imageFile: state.imageFile,
					requirement: {
						type: state.requirement.type,
						value: state.requirement.value
					}
				});
			} catch {
				return channelError;
			}

			await client.func.ihorizon_logs(interaction, {
				title: lang.start_logs_embed_title,
				description: lang.start_logs_embed_description
					.replace("${authorId}", interaction.member!.user.id)
					.replaceAll("${giveawayChannel}", targetChannel.toString()!)
			});

			await prompt(
				panelMessage,
				`### ${client.iHorizon_Emojis.AntiSpam_Party} ${lang.gw_go_started.replace(
					"${channel}",
					targetChannel.toString()!
				)}`
			);
			return null;
		}

		const panelMessage = await client.func.method.interactionSend(
			interaction,
			{
				components: [buildContainer()],
				flags: [MessageFlags.IsComponentsV2]
			}
		);

		const selectCollector = panelMessage.createMessageComponentCollector({
			componentType: ComponentType.StringSelect,
			time: COLLECTOR_TIME
		});

		const channelCollector = panelMessage.createMessageComponentCollector({
			componentType: ComponentType.ChannelSelect,
			time: COLLECTOR_TIME
		});

		const buttonCollector = panelMessage.createMessageComponentCollector({
			componentType: ComponentType.Button,
			time: COLLECTOR_TIME
		});

		selectCollector.on(
			"collect",
			async (i: StringSelectMenuInteraction) => {
				if (i.user.id !== (interaction.member!.user.id as string)) {
					return i.reply({
						flags: [1 << 6],
						content: lang.help_not_for_you
					});
				}

				switch (i.values[0]) {
					case "prize":
						await askPrize(panelMessage, i);
						break;
					case "duration":
						await askDuration(panelMessage, i);
						break;
					case "winners":
						await askWinners(panelMessage, i);
						break;
					case "requirement":
						await askRequirement(panelMessage, i);
						break;
					case "image":
						await askImage(panelMessage, i);
						break;
					case "remove_image":
						await removeImage(panelMessage, i);
						break;
				}
			}
		);

		channelCollector.on("collect", async (i) => {
			if (i.user.id !== interaction.member!.user.id) {
				return i.reply({
					flags: [1 << 6],
					content: lang.help_not_for_you
				});
			}

			await i.deferUpdate();

			state.channelId = i.values[0];

			await refreshPanelMessage(panelMessage);
		});

		const collectors = [selectCollector, channelCollector, buttonCollector];
		// One launch at a time: a double click would start two giveaways.
		let launching = false;

		buttonCollector.on("collect", async (i: ButtonInteraction) => {
			if (i.user.id !== interaction.member!.user.id) {
				return i.reply({
					flags: [1 << 6],
					content: lang.help_not_for_you
				});
			}

			await i.deferUpdate();
			if (launching) return;

			if (i.customId === "gw_go_back") {
				for (const collector of collectors) collector.resetTimer();
				await refreshPanelMessage(panelMessage);
				return;
			}

			if (i.customId === "gw_go_launch") {
				launching = true;
				const refusal = await launch(panelMessage).finally(() => {
					launching = false;
				});
				if (refusal) {
					// Everything set is kept: the button brings the panel back.
					for (const collector of collectors)
						collector.resetTimer({ time: BACK_TIME });
					await prompt(panelMessage, refusal, true);
					return;
				}
			} else {
				await prompt(
					panelMessage,
					`### ${client.iHorizon_Emojis.AntiSpam_Pause} ${lang.gw_go_cancelled}`
				);
			}

			for (const collector of collectors) collector.stop("legitEnd");
		});

		selectCollector.on("end", async (_, reason) => {
			if (reason !== "legitEnd") {
				await prompt(
					panelMessage,
					`### ${client.iHorizon_Emojis.AntiSpam_Pause} ${lang.gw_go_expired}`
				);
			}
		});
	}
};
