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
	Message
} from "discord.js";

import { LanguageData } from "../../../../types/languageData.js";
import { SubCommand } from "../../../../types/command.js";
import {
	BACKUP_COMPONENTS,
	DEFAULT_BACKUP_COMPONENTS,
	MAX_BACKUPS_PER_USER,
	normalizeComponents,
	type BackupComponent
} from "../../../core/backup/src/components.js";

const SELECT = "backup-create-select";
const ALL = "backup-create-all";
const CONFIRM = "backup-create-confirm";
const CANCEL = "backup-create-cancel";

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
		const max = String(MAX_BACKUPS_PER_USER);
		const emojis = client.iHorizon_Emojis;

		if (
			!(await client.modules.backupPanels.canUseBackups(
				client,
				guild,
				authorId
			))
		) {
			await client.modules.uiCard.sendCard(
				client,
				interaction,
				client.modules.uiCard.notice(
					"danger",
					lang.backup_use_not_allowed
				)
			);
			return;
		}

		const used = Object.keys(
			await client.backup.getUserBackups(authorId)
		).length;
		if (used >= MAX_BACKUPS_PER_USER) {
			await client.modules.uiCard.sendCard(
				client,
				interaction,
				client.modules.uiCard.notice(
					"warning",
					lang.backup_limit_reached.replace("${max}", max)
				)
			);
			return;
		}

		const signature = await client.modules.uiCard.botSignature(
			client,
			guild.id
		);
		let selected: BackupComponent[] = [...DEFAULT_BACKUP_COMPONENTS];

		const render = () =>
			client.modules.uiCard
				.buildCard({
					accent: client.modules.uiCard.ACCENT.neutral,
					emoji: emojis.Backup_Main,
					title: lang.backup_create_title,
					description: lang.backup_create_desc.replace(
						"${guildName}",
						guild.name
					),
					blocks: [
						client.modules.backupPanels.componentsLine(
							client,
							lang,
							selected
						)
					],
					footer: lang.backup_usage
						.replace("${count}", String(used))
						.replace("${max}", max),
					signature
				})
				.addActionRowComponents(
					client.modules.backupPanels.componentsSelect(
						client,
						lang,
						SELECT,
						selected
					)
				)
				.addActionRowComponents(
					new ActionRowBuilder<ButtonBuilder>().addComponents(
						new ButtonBuilder()
							.setCustomId(CONFIRM)
							.setLabel(lang.backup_btn_create)
							.setEmoji(emojis.Backup_Main)
							.setStyle(ButtonStyle.Success),
						new ButtonBuilder()
							.setCustomId(ALL)
							.setLabel(lang.backup_btn_all)
							.setStyle(ButtonStyle.Secondary),
						new ButtonBuilder()
							.setCustomId(CANCEL)
							.setLabel(lang.embed_btn_cancel)
							.setStyle(ButtonStyle.Danger)
					)
				);

		const message = await client.modules.uiCard.sendCard(
			client,
			interaction,
			render()
		);
		const collector = message.createMessageComponentCollector({
			time: client.modules.backupPanels.BACKUP_PANEL_TIMEOUT
		});
		let settled = false;

		collector.on("collect", async (i) => {
			if (
				!(await client.modules.backupPanels.isAuthor(i, authorId, lang))
			)
				return;

			if (i.isStringSelectMenu() && i.customId === SELECT) {
				selected = normalizeComponents(i.values);
				await i.update({ components: [render()] });
				return;
			}
			if (i.customId === ALL) {
				selected = [...BACKUP_COMPONENTS];
				await i.update({ components: [render()] });
				return;
			}

			settled = true;
			collector.stop();

			if (i.customId === CANCEL) {
				await i.update({
					components: [
						client.modules.uiCard.notice(
							"info",
							lang.backup_create_cancelled
						)
					]
				});
				return;
			}

			await i.update({
				components: [
					client.modules.uiCard.notice(
						"info",
						lang.backup_create_progress.replace(
							"${emoji}",
							emojis.Backup_Main
						)
					)
				]
			});

			try {
				const { data, count } =
					await client.modules.backupPanels.createBackupLogged(
						client,
						guild,
						authorId,
						selected,
						lang
					);
				await client.modules.backupPanels.showCard(
					message,
					client.modules.uiCard.buildCard({
						accent: data.incomplete?.length
							? client.modules.uiCard.ACCENT.warning
							: client.modules.uiCard.ACCENT.success,
						emoji: emojis.Backup_Done,
						title: lang.backup_created_title,
						description: lang.backup_created_desc.replace(
							"${id}",
							data.id
						),
						blocks: [
							client.modules.backupPanels.componentsLine(
								client,
								lang,
								data.components ?? []
							),
							!!data.incomplete?.length &&
								lang.backup_created_partial.replace(
									"${parts}",
									client.modules.backupPanels.componentsLine(
										client,
										lang,
										data.incomplete
									)
								)
						],
						footer: lang.backup_usage
							.replace("${count}", String(count))
							.replace("${max}", max),
						signature
					})
				);
			} catch (error) {
				const text = client.func.typeGuards.hasErrorName(
					error,
					"BackupLimitError"
				)
					? lang.backup_limit_reached.replace("${max}", max)
					: client.func.typeGuards.hasErrorName(
								error,
								"BackupBusyError"
						  )
						? lang.backup_busy
						: lang.backup_create_failed;
				if (
					!client.func.typeGuards.hasErrorName(
						error,
						"BackupLimitError"
					) &&
					!client.func.typeGuards.hasErrorName(
						error,
						"BackupBusyError"
					)
				) {
					logger.err(`Backup creation failed: ${error}`);
				}
				await client.modules.backupPanels.showCard(
					message,
					client.modules.uiCard.notice("danger", text)
				);
			}
		});

		collector.on("end", async () => {
			if (settled) return;
			await client.modules.backupPanels.showCard(
				message,
				client.modules.uiCard.notice(
					"warning",
					lang.backup_panel_expired
				)
			);
		});
	}
};
