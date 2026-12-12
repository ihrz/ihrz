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
import {
	botSignature,
	cardPayload,
	notice,
	sendCard
} from "../../../core/modules/uiCard.js";
import {
	getVerifyConfig,
	listHolds,
	readHold
} from "../../../core/modules/verification.js";
import {
	cachedName,
	PENDING_ID,
	PENDING_PAGE,
	pendingDecisionCard,
	pendingListCard,
	presentMembers
} from "../../../core/modules/verificationDecisions.js";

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
		const signature = await botSignature(client, guild.id);
		let holds = await listHolds(guild.id);
		if (!holds.length)
			return sendCard(
				client,
				interaction,
				notice("success", lang.verify_pending_empty)
			);

		let page = 0;
		let view: "list" | "decision" = "list";
		const list = async (ended = false) => {
			const pages = Math.max(1, Math.ceil(holds.length / PENDING_PAGE));
			page = Math.min(page, pages - 1);
			const shown = holds
				.slice(page * PENDING_PAGE, (page + 1) * PENDING_PAGE)
				.map(([id]) => id);
			return pendingListCard(
				guild,
				lang,
				holds,
				page,
				signature,
				await presentMembers(guild, shown),
				ended
			);
		};

		const message = await sendCard(client, interaction, await list());
		const collector = message.createMessageComponentCollector({
			time: COLLECTOR_MS,
			// The decision buttons are handled by `verify-decide`.
			filter: (i) => i.customId.startsWith("verify-pending-")
		});

		const showList = async (i: MessageComponentInteraction) => {
			holds = await listHolds(guild.id);
			view = "list";
			await i.update(
				cardPayload(
					holds.length
						? await list()
						: notice("success", lang.verify_pending_empty)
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
				if (i.customId === PENDING_ID.pick && i.isStringSelectMenu()) {
					const userId = i.values[0];
					const hold = await readHold(guild.id, userId);
					if (!hold) {
						await showList(i);
						await i.followUp({
							content: lang.verify_decide_already,
							flags: [MessageFlags.Ephemeral]
						});
						return;
					}
					const config = await getVerifyConfig(client, guild.id);
					const user =
						guild.members.cache.get(userId)?.user ??
						(await client.users.fetch(userId).catch(() => null));
					view = "decision";
					await i.update(
						cardPayload(
							pendingDecisionCard(
								lang,
								userId,
								user?.username ?? cachedName(guild, userId),
								hold,
								config?.roleId,
								signature
							)
						) as never
					);
					return;
				}
				if (i.customId === PENDING_ID.previous)
					page = Math.max(0, page - 1);
				else if (i.customId === PENDING_ID.next) page++;
				else if (i.customId !== PENDING_ID.back) return;
				await showList(i);
			} catch (err) {
				logger.err(`[verify pending] guild ${guild.id}:`, err);
			}
		});

		collector.on("end", async () => {
			// A decision card keeps its buttons: they work without this collector.
			if (view !== "list" || !holds.length) return;
			await interaction
				.editReply(cardPayload(await list(true)) as never)
				.catch((err) =>
					logger.warn(
						`[verify pending] list on ${guild.id} not closed: ${String(err)}`
					)
				);
		});
	}
};
