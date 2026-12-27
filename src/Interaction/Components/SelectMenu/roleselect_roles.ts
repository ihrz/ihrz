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

import { PermissionFlagsBits, StringSelectMenuInteraction } from "discord.js";

import { DatabaseStructure } from "../../../../types/database_structure.js";

export default async function (
	interaction: StringSelectMenuInteraction<"cached">
) {
	const baseData = await interaction.client.db.get(
		`${interaction.guildId}.GUILD.ROLE_SELECT.${interaction.message.id}`
	);
	if (!Array.isArray(baseData)) return;

	const role = interaction.values[0]?.split("_")[1];

	// Only a role configured on this menu can be picked.
	if (
		!role ||
		!(baseData as DatabaseStructure.RoleReactData).some(
			(entry) => entry.roleId === role
		)
	) {
		await interaction.deferUpdate().catch(() => {});
		return;
	}

	const lang = await interaction.client.func.getLanguageData(
		interaction.guildId
	);

	const fetched_role =
		interaction.guild.roles.cache.get(role) ||
		(await interaction.guild.roles.fetch(role).catch(() => null));

	if (!fetched_role) {
		await interaction.reply({
			content: lang.buttonreaction_role_doesnt_exit,
			flags: [1 << 6]
		});
	} else if (
		// Hierarchy by Discord's computed order (comparePositionTo), not
		// rawPosition, which can tie and mis-order — the old check wrongly
		// refused roles the bot actually sits above. Give only if the bot's
		// highest role is strictly above (> 0); undefined `me` refuses safely.
		(interaction.guild.members.me?.roles.highest.comparePositionTo(
			fetched_role
		) ?? 0) <= 0
	) {
		await interaction.reply({
			content: lang.buttonreaction_role_too_high,
			flags: [1 << 6]
		});
	} else {
		if (interaction.member.roles.cache.has(fetched_role.id)) {
			await interaction.member.roles.remove(
				fetched_role.id,
				"[RoleSelect] Module"
			);
			await interaction.reply({
				content: lang.buttonreaction_role_remove.replace(
					"${role}",
					fetched_role.toString()
				),
				flags: [1 << 6]
			});
		} else if (
			// A self-assign panel never hands out Administrator, even when
			// the role gained it after the panel was configured.
			fetched_role.permissions.has(PermissionFlagsBits.Administrator)
		) {
			await interaction.reply({
				content: lang.buttonreaction_role_too_high,
				flags: [1 << 6]
			});
		} else {
			await interaction.member.roles.add(
				fetched_role.id,
				"[RoleSelect] Module"
			);
			await interaction.reply({
				content: lang.buttonreaction_role_add.replace(
					"${role}",
					fetched_role.toString()
				),
				flags: [1 << 6]
			});
		}
	}
	return;
}
