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

import { PermissionsBitField } from "discord.js";

/** Permissions a role given automatically must not carry. */
export const DANGEROUS_PERMISSIONS = [
	{
		flag: PermissionsBitField.Flags.Administrator,
		key: "setjoinroles_var_perm_admin"
	},
	{
		flag: PermissionsBitField.Flags.ManageGuild,
		key: "setjoinroles_var_perm_manage_guild"
	},
	{
		flag: PermissionsBitField.Flags.ManageRoles,
		key: "setjoinroles_var_perm_manage_role"
	},
	{
		flag: PermissionsBitField.Flags.MentionEveryone,
		key: "setjoinroles_var_perm_use_mention"
	},
	{
		flag: PermissionsBitField.Flags.BanMembers,
		key: "setjoinroles_var_perm_ban_members"
	},
	{
		flag: PermissionsBitField.Flags.KickMembers,
		key: "setjoinroles_var_perm_kick_members"
	},
	{
		flag: PermissionsBitField.Flags.ManageWebhooks,
		key: "setjoinroles_var_perm_manage_webhooks"
	},
	{
		flag: PermissionsBitField.Flags.ManageChannels,
		key: "setjoinroles_var_perm_manage_channels"
	},
	{
		flag: PermissionsBitField.Flags.ManageGuildExpressions,
		key: "setjoinroles_var_perm_manage_expression"
	},
	{
		flag: PermissionsBitField.Flags.ViewCreatorMonetizationAnalytics,
		key: "setjoinroles_var_perm_view_monetization_analytics"
	}
] as const;

export const DANGEROUS_FLAGS = DANGEROUS_PERMISSIONS.map((p) => p.flag);
