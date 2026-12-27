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

import { DatabaseStructure } from "../../../../types/database_structure.js";
import { ButtonInteraction, PermissionFlagsBits } from "discord.js";
import { LanguageData } from "../../../../types/languageData.js";

export default async function (
	interaction: ButtonInteraction<"cached">,
	lang: LanguageData
) {
	const res = (await interaction.client.db.get(
		`${interaction.guildId}.GUILD.REACTION_ROLES.${interaction.message.id}`
	)) as DatabaseStructure.ReactionRolesData[""];
	if (!res) return;

	const filtered_res = res[interaction.customId];

	// Removed or switched off from the dashboard, on a message still showing it.
	if (!filtered_res || filtered_res.enable === false) {
		await interaction.reply({
			content: lang.buttonreaction_role_doesnt_exit,
			flags: [1 << 6]
		});
		return;
	}

	const fetched_role =
		interaction.guild.roles.cache.get(filtered_res.rolesID) ||
		(await interaction.guild.roles
			.fetch(filtered_res.rolesID)
			.catch(() => null));

	if (!fetched_role) {
		await interaction.reply({
			content: lang.buttonreaction_role_doesnt_exit,
			flags: [1 << 6]
		});
	} else if (
		// Discord decides who can manage a role by the computed hierarchy
		// (higher position wins, ties broken by id) — use comparePositionTo, not
		// rawPosition, which can tie between roles and does not always reflect the
		// real order. The old rawPosition >= check made the bot wrongly refuse a
		// role it actually sits above. Bot can give the role only if its highest
		// role is strictly above it (> 0); undefined `me` (?? 0) refuses safely.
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
				"[ButtonReaction] Module"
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
				"[ButtonReaction] Module"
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
}
