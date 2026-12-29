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
	ButtonStyle,
	ChatInputCommandInteraction,
	Client,
	ComponentType,
	ContainerBuilder,
	MessageFlags,
	SeparatorBuilder,
	SeparatorSpacingSize,
	TextDisplayBuilder
} from "discord.js";
import WebSocket from "ws";

const text = (content: string) => new TextDisplayBuilder().setContent(content);

import { LanguageData } from "../../../../types/languageData.js";

import { SubCommand } from "../../../../types/command.js";

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached">,
		lang: LanguageData
	) => {
		if (
			!interaction.member ||
			!client.user ||
			!interaction.user ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const secretCode = interaction.options.getString("key")!;
		const Data =
			await client.func.authRestoreHelper.getGuildDataPerSecretCode(
				secretCode
			);

		if (!Data)
			return client.func.method.interactionSend(interaction, {
				content: lang.rc_key_doesnt_exist
					.replace(
						"${emoji_No}",
						client.iHorizon_Emojis.AntiSpam_Cross
					)
					.replace("${secretCode}", secretCode),
				flags: [1 << 6]
			});

		const emojis = client.iHorizon_Emojis;
		const members = Data.data.members || [];
		const hereCount = members.filter((userId) =>
			interaction.guild.members.cache.has(userId)
		).length;
		const signature = await client.modules.uiCard.botSignature(
			client,
			interaction.guildId
		);

		type Phase =
			| { kind: "confirm" }
			| {
					kind: "running" | "done";
					added: number;
					total: number;
					status: string;
					ok: boolean;
			  };
		let phase: Phase = { kind: "confirm" };

		// The whole card is drawn again at each step: a Components V2 message
		// edited with `components: []` would lose its content too.
		const card = (buttons: boolean): ContainerBuilder => {
			const failed = phase.kind === "done" && !phase.ok;
			const container = new ContainerBuilder()
				.setAccentColor(
					failed
						? client.modules.uiCard.ACCENT.danger
						: client.func.authRestoreHelper.AUTHRESTORE_ACCENT
				)
				.addTextDisplayComponents(
					text(
						phase.kind === "confirm"
							? `## ${emojis.AuthRestore_Warning} ${lang.rc_forceJoin_embed_title}\n${lang.rc_card_forcejoin_text}`
							: `## ${emojis.AuthRestore_Shield} ${lang.rc_forceJoin_embed_title}\n${phase.kind === "done" ? (phase.ok ? emojis.AuthRestore_Verified : emojis.AuthRestore_Cross) : emojis.AuthRestore_Sparkles} ${phase.status}`
					)
				)
				.addSeparatorComponents(
					new SeparatorBuilder().setSpacing(
						SeparatorSpacingSize.Large
					)
				);
			const lines =
				phase.kind === "confirm"
					? [
							`${emojis.AuthRestore_Members} ${lang.rc_card_members.replace("${memberCount}", String(members.length)).replace("${hereCount}", String(hereCount))}`,
							`${emojis.AuthRestore_Sparkles} ${lang.rc_card_forcejoin_todo.replace("${addCount}", String(members.length - hereCount))}`
						]
					: [
							`${emojis.AuthRestore_Members} ${lang.rc_card_forcejoin_added.replace("${addedCount}", String(phase.added)).replace("${addCount}", String(phase.total))}`
						];
			container.addTextDisplayComponents(text(lines.join("\n")));
			if (buttons && phase.kind === "confirm") {
				container.addActionRowComponents(
					new ActionRowBuilder<ButtonBuilder>().addComponents(
						new ButtonBuilder()
							.setCustomId("yes")
							.setStyle(ButtonStyle.Danger)
							.setLabel(lang.var_confirm),
						new ButtonBuilder()
							.setCustomId("no")
							.setStyle(ButtonStyle.Secondary)
							.setLabel(lang.embed_btn_cancel)
					)
				);
			}
			return container.addTextDisplayComponents(text(`-# ${signature}`));
		};
		const show = (buttons = false) =>
			interaction
				.editReply({
					components: [card(buttons)],
					flags: [MessageFlags.IsComponentsV2]
				})
				.catch(() => undefined);

		const response = await client.func.method.interactionSend(interaction, {
			...client.modules.uiCard.cardPayload(card(true)),
			withResponse: true
		} as never);

		const collector = response.createMessageComponentCollector({
			componentType: ComponentType.Button,
			time: 2_240_00
		});

		collector.on("collect", async (i) => {
			if (i.user.id !== interaction.member?.user.id) {
				await i.reply({
					content: lang.help_not_for_you,
					flags: [1 << 6]
				});
				return;
			}

			await i.deferUpdate();

			if (i.customId === "yes") {
				collector.stop();

				const forceJoinMembers = members.filter(
					(userId) => !interaction.guild.members.cache.has(userId)
				);
				// The gateway refuses an empty list: nothing would ever happen.
				if (!forceJoinMembers.length) {
					phase = {
						kind: "done",
						added: 0,
						total: 0,
						status: lang.rc_forcejoin_nobody,
						ok: true
					};
					await show();
					return;
				}

				let added = 0;
				let lastUpdateTime = 0;
				const progress = (status: string, force = false) => {
					phase = {
						kind: "running",
						added,
						total: forceJoinMembers.length,
						status,
						ok: true
					};
					if (!force && Date.now() - lastUpdateTime < 2_000) return;
					lastUpdateTime = Date.now();
					void show();
				};
				progress(lang.rc_card_forcejoin_running, true);

				const result =
					await client.func.authRestoreHelper.forceJoinInBatches({
						members: forceJoinMembers,
						apiToken: client.config.api.apiToken,
						targetGuildId: interaction.guildId,
						guildId: Data.id,
						secretCode,
						openSocket: (url) => {
							const ws = new WebSocket(url);
							ws.on("error", (err) => logger.err(err));
							return ws;
						},
						onSize: () =>
							progress(lang.rc_card_forcejoin_running, true),
						onStart: () =>
							progress(lang.rc_card_forcejoin_running, true),
						onAdd: () => {
							added++;
							progress(lang.rc_card_forcejoin_running);
						}
					});

				if (result.error) {
					logger.err(`AuthRestore force-join: ${result.error}`);
				}
				phase = {
					kind: "done",
					added,
					total: forceJoinMembers.length,
					status: result.error
						? result.renewed
							? lang.rc_forcejoin_stopped
							: lang.rc_forcejoin_failed
						: lang.rc_card_forcejoin_done,
					ok: !result.error
				};
				await show();

				// The old key no longer works: hand over the new one.
				if (!result.renewed) return;
				await interaction.followUp({
					content: lang.rc_forceJoin_ws_end_renew_msg.replace(
						"${value2}",
						result.secretCode
					),
					flags: [1 << 6]
				});
				const keyGuildName =
					client.guilds.cache.get(Data.id)?.name ?? Data.id;
				await client.func.authRestoreHelper.sendKeyByDm(
					() =>
						interaction.user.send(
							lang.rc_command_ok_dm
								.replace("${guildName}", keyGuildName)
								.replace("${secretCode}", result.secretCode)
						),
					(delivered) =>
						interaction.followUp({
							content: delivered
								? lang.rc_command_dm_ok
								: lang.rc_command_dm_failed,
							flags: [1 << 6]
						})
				);
			} else {
				collector.stop("cancelled");
				await response.delete().catch(() => undefined);
			}
		});

		collector.on("end", async (_, reason) => {
			// Timed out while asking: the card stays, without its buttons.
			if (reason === "time" && phase.kind === "confirm") await show();
		});
	}
};
