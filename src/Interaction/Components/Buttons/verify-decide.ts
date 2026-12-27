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

import { ButtonInteraction, MessageFlags } from "discord.js";
import { LanguageData } from "../../../../types/languageData.js";
import logger from "../../../core/logger.js";
import {
	type DecideAction,
	type DecideResult
} from "../../../core/modules/verificationDecisions.js";

// The staff's buttons on a held member's card (the log card, or the one
// `/verify pending` opens): `verify-decide%{approve|kick|ban}%{userId}`.
// Everything is checked by `decideHeld` (verificationDecisions.ts); once
// decided, this card and every other card of the hold are drawn again
// without their buttons.
const DECISIONS: DecideAction[] = ["approve", "kick", "ban"];

export default async function (
	interaction: ButtonInteraction<"cached">,
	lang: LanguageData
) {
	const [, decision, userId] = interaction.customId.split("%");
	if (
		!DECISIONS.includes(decision as DecideAction) ||
		!/^\d{17,20}$/.test(userId ?? "")
	)
		return;
	// A decision may take a few seconds (DM, kick, other cards).
	await interaction.deferUpdate();
	const guild = interaction.guild;
	const failed = (what: string) => (err: unknown) =>
		logger.warn(
			`[Verify] ${decision} button on ${guild.id} (${userId}): ${what}: ${String(err)}`
		);
	let result: DecideResult;
	try {
		result =
			await interaction.client.modules.verificationDecisions.decideHeld(
				guild,
				interaction.member,
				userId,
				decision as DecideAction,
				"button",
				{ skipMessageId: interaction.message.id }
			);
	} catch (err) {
		// Before anything was done (reading the hold, the record, the config).
		logger.err(`[Verify] decision on ${userId} (${guild.id}) failed:`, err);
		result = { ok: false, code: "failed" };
	}
	if (result.ok) {
		const footer = await interaction.client.func.displayBotName
			.footerBuilder(guild.id)
			.catch(() => null);
		// logCardPayload carries the Components V2 flag.
		await interaction
			.editReply(
				interaction.client.modules.logCard.logCardPayload(
					{
						...result.card,
						timestamp: interaction.message.createdTimestamp
					},
					footer?.text ?? null
				) as never
			)
			.catch(failed("card not drawn again"));
		return;
	}
	// Decided elsewhere (another card, the dashboard), or the member left:
	// nothing is left to decide, this card loses its buttons too.
	if (result.code === "already_decided" || result.code === "left")
		await interaction
			.editReply(
				interaction.client.modules.verificationDecisions.cardWithoutDecisionButtons(
					interaction.message
				) as never
			)
			.catch(failed("buttons not taken off"));
	const config = await interaction.client.modules.verification
		.getVerifyConfig(interaction.client, guild.id)
		.catch(() => null);
	await interaction
		.followUp({
			content:
				interaction.client.modules.verificationDecisions.decideRefusalText(
					lang,
					result,
					config?.roleId
				),
			flags: MessageFlags.Ephemeral
		})
		.catch(failed("refusal not told"));
}
