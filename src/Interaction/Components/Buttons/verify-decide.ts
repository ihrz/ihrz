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
	ButtonInteraction,
	MessageFlags,
	PermissionFlagsBits,
	SnowflakeUtil
} from "discord.js";
import { logCardPayload } from "../../../core/modules/logCard.js";
import {
	approveMember,
	getVerifyConfig,
	giveVerifiedRole,
	notifyDecision,
	readMember,
	roleProblemText,
	verifyLogOptions
} from "../../../core/modules/verification.js";

// The staff's buttons on a held member's verification log card:
// `verify-decide%{approve|kick|ban}%{userId}`. Each needs the permission of its
// command (Manage Roles, Kick Members, Ban Members), and the card is drawn
// again without its buttons once decided.
const NEED = {
	approve: PermissionFlagsBits.ManageRoles,
	kick: PermissionFlagsBits.KickMembers,
	ban: PermissionFlagsBits.BanMembers
} as const;

export default async function (interaction: ButtonInteraction<"cached">) {
	const [, decision, userId] = interaction.customId.split("%");
	const lang = await interaction.client.func.getLanguageData(
		interaction.guildId
	);
	const reply = (content: string) =>
		interaction.reply({ content, flags: MessageFlags.Ephemeral });
	if (!(decision in NEED) || !/^\d{17,20}$/.test(userId ?? "")) return;
	const need = NEED[decision as keyof typeof NEED];
	if (!interaction.memberPermissions.has(need))
		return reply(lang.verify_decide_forbidden);

	const guild = interaction.guild;
	const member = await guild.members.fetch(userId).catch(() => null);
	const actor = interaction.member;
	// Like the commands: never on someone at or above your own highest role.
	if (
		member &&
		guild.ownerId !== actor.id &&
		member.roles.highest.position >= actor.roles.highest.position
	)
		return reply(lang.verify_decide_forbidden);

	const config = await getVerifyConfig(interaction.client, guild.id);
	const tell = (d: "approved" | "kicked" | "banned") =>
		notifyDecision(interaction.client, guild, config, lang, userId, d);
	const before = await readMember(guild.id, userId);
	let outcome: "approved" | "kicked_by_staff" | "banned_by_staff";
	if (decision === "approve") {
		if (member && config) {
			const problem = await giveVerifiedRole(
				member,
				config,
				lang.verify_reason_approved
			);
			// Nothing is decided without the role: the buttons stay.
			if (problem)
				return reply(roleProblemText(lang, problem, config.roleId));
		}
		// Nothing was held against a "verified" member: only the role was missing.
		if (before?.status !== "verified")
			await approveMember(guild.id, userId, actor.id);
		await tell("approved");
		outcome = "approved";
	} else if (decision === "kick") {
		if (!member?.kickable) return reply(lang.verify_decide_failed);
		// Before the kick: afterwards the bot can no longer DM them.
		await tell("kicked");
		const ok = await member
			.kick(lang.verify_reason_alt)
			.then(() => true)
			.catch(() => false);
		if (!ok) return reply(lang.verify_decide_failed);
		outcome = "kicked_by_staff";
	} else {
		await tell("banned");
		const ok = await guild.members
			.ban(userId, { reason: lang.verify_reason_alt })
			.then(() => true)
			.catch(() => false);
		if (!ok) return reply(lang.verify_decide_failed);
		outcome = "banned_by_staff";
	}

	const user =
		member?.user ??
		(await interaction.client.users.fetch(userId).catch(() => null));
	const footer = await interaction.client.func.displayBotName
		.footerBuilder(guild.id)
		.catch(() => null);
	await interaction.update(
		logCardPayload(
			verifyLogOptions(lang, {
				userId,
				username: user?.username ?? userId,
				createdAt: SnowflakeUtil.timestampFrom(userId),
				// Nothing is stored for a shared network (VPN, Tor…).
				status: !before
					? "network"
					: before.status === "approved"
						? "alt"
						: before.status,
				outcome,
				matches: before?.matches ?? [],
				banned: [],
				authRestore: false,
				decidedBy: actor.id
			}),
			footer?.text ?? null
		) as never
	);
}
