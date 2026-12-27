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
	ChatInputCommandInteraction,
	Client,
	MessageFlags,
	type MessageComponentInteraction
} from "discord.js";
import { LanguageData } from "../../../../types/languageData.js";
import { SubCommand } from "../../../../types/command.js";
import logger from "../../../core/logger.js";

const COLLECTOR_MS = 10 * 60 * 1000;

// /verify pending: the members held for the staff (alts, ban evasion, shared
// networks, a role that could not be given), newest first. The menu opens one
// of them: its log card with the same Approve / Kick / Ban buttons
// (`verify-decide`, handled like the log channel's).
export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached">,
		lang: LanguageData
	) => {
		const guild = interaction.guild;
		const signature = await client.modules.uiCard.botSignature(
			client,
			guild.id
		);
		let holds = await client.modules.verification.listHolds(guild.id);
		if (!holds.length)
			return client.modules.uiCard.sendCard(
				client,
				interaction,
				client.modules.uiCard.notice(
					"success",
					lang.verify_pending_empty
				)
			);

		let page = 0;
		let view: "list" | "decision" = "list";
		const list = async (ended = false) => {
			const pages = Math.max(
				1,
				Math.ceil(
					holds.length /
						client.modules.verificationDecisions.PENDING_PAGE
				)
			);
			page = Math.min(page, pages - 1);
			const shown = holds
				.slice(
					page * client.modules.verificationDecisions.PENDING_PAGE,
					(page + 1) *
						client.modules.verificationDecisions.PENDING_PAGE
				)
				.map(([id]) => id);
			return client.modules.verificationDecisions.pendingListCard(
				guild,
				lang,
				holds,
				page,
				signature,
				await client.modules.verificationDecisions.presentMembers(
					guild,
					shown
				),
				ended
			);
		};

		const message = await client.modules.uiCard.sendCard(
			client,
			interaction,
			await list()
		);
		const collector = message.createMessageComponentCollector({
			time: COLLECTOR_MS,
			// The decision buttons are handled by `verify-decide`.
			filter: (i) => i.customId.startsWith("verify-pending-")
		});

		const showList = async (i: MessageComponentInteraction) => {
			holds = await client.modules.verification.listHolds(guild.id);
			view = "list";
			await i.update(
				client.modules.uiCard.cardPayload(
					holds.length
						? await list()
						: client.modules.uiCard.notice(
								"success",
								lang.verify_pending_empty
							)
				) as never
			);
		};

		collector.on("collect", async (i) => {
			if (i.user.id !== interaction.user.id) {
				await i.reply({
					content: lang.help_not_for_you,
					flags: [MessageFlags.Ephemeral]
				});
				return;
			}
			collector.resetTimer();
			try {
				if (
					i.customId ===
						client.modules.verificationDecisions.PENDING_ID.pick &&
					i.isStringSelectMenu()
				) {
					const userId = i.values[0];
					const hold = await client.modules.verification.readHold(
						guild.id,
						userId
					);
					if (!hold) {
						await showList(i);
						await i.followUp({
							content: lang.verify_decide_already,
							flags: [MessageFlags.Ephemeral]
						});
						return;
					}
					const config =
						await client.modules.verification.getVerifyConfig(
							client,
							guild.id
						);
					const user =
						guild.members.cache.get(userId)?.user ??
						(await client.users.fetch(userId).catch(() => null));
					view = "decision";
					await i.update(
						client.modules.uiCard.cardPayload(
							client.modules.verificationDecisions.pendingDecisionCard(
								lang,
								userId,
								user?.username ??
									client.modules.verificationDecisions.cachedName(
										guild,
										userId
									),
								hold,
								config?.roleId,
								signature
							)
						) as never
					);
					return;
				}
				if (
					i.customId ===
					client.modules.verificationDecisions.PENDING_ID.previous
				)
					page = Math.max(0, page - 1);
				else if (
					i.customId ===
					client.modules.verificationDecisions.PENDING_ID.next
				)
					page++;
				else if (
					i.customId !==
					client.modules.verificationDecisions.PENDING_ID.back
				)
					return;
				await showList(i);
			} catch (err) {
				logger.err(`[verify pending] guild ${guild.id}:`, err);
			}
		});

		collector.on("end", async () => {
			// A decision card keeps its buttons: they work without this collector.
			if (view !== "list" || !holds.length) return;
			await interaction
				.editReply(
					client.modules.uiCard.cardPayload(await list(true)) as never
				)
				.catch((err) =>
					logger.warn(
						`[verify pending] list on ${guild.id} not closed: ${String(err)}`
					)
				);
		});
	}
};
