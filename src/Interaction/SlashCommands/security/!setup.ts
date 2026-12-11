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

import { ChatInputCommandInteraction, Client } from "discord.js";
import { LanguageData } from "../../../../types/languageData.js";
import { SubCommand } from "../../../../types/command.js";
import { DatabaseStructure } from "../../../../types/database_structure.js";
import {
	authRestoreReady,
	getVerifyConfig,
	RETENTION_MAX,
	RETENTION_MIN,
	verifyConfigCard
} from "../../../core/modules/verification.js";
import { notice, sendCard } from "../../../core/modules/uiCard.js";

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached">,
		lang: LanguageData
	) => {
		const guild = interaction.guild;
		const role = interaction.options.getRole("role", true);
		const me = guild.members.me;
		// The bot gives this role: it must be below its own and not managed by an integration.
		if (
			role.managed ||
			role.id === guild.id ||
			!me ||
			role.position >= me.roles.highest.position
		)
			return sendCard(
				client,
				interaction,
				notice("danger", lang.verify_setup_role_unmanageable)
			);
		const retention = interaction.options.getInteger("retention");
		if (
			retention !== null &&
			(retention < RETENTION_MIN || retention > RETENTION_MAX)
		)
			return sendCard(
				client,
				interaction,
				notice("danger", lang.verify_setup_retention_range)
			);

		const next: DatabaseStructure.VerifyConfig = {
			...((await getVerifyConfig(client, guild.id)) ?? {}),
			enabled: interaction.options.getBoolean("enabled") ?? true,
			roleId: role.id
		};
		const removeRole = interaction.options.getRole("remove-role");
		if (removeRole) next.removeRoleId = removeRole.id;
		const log = interaction.options.getChannel("log-channel");
		if (log) next.logChannelId = log.id;
		const alt = interaction.options.getString("alt-action");
		if (alt) next.altAction = alt as DatabaseStructure.VerifyAction;
		const evasion = interaction.options.getString("evasion-action");
		if (evasion)
			next.evasionAction =
				evasion as DatabaseStructure.VerifyConfig["evasionAction"];
		const vpn = interaction.options.getString("vpn-action");
		if (vpn)
			next.vpnAction = vpn as DatabaseStructure.VerifyConfig["vpnAction"];
		if (retention !== null) next.retentionDays = retention;
		const dm = interaction.options.getBoolean("dm");
		if (dm !== null) next.notifyMember = dm;
		const authRestore = interaction.options.getBoolean("authrestore");
		if (authRestore !== null) next.authRestore = authRestore;

		await client.db.set(`${guild.id}.GUILD.VERIFY`, next);
		const ready = await authRestoreReady(guild.id);
		const cards = [verifyConfigCard(client, lang, next, ready)];
		// Linked, but there is no AuthRestore to save members in yet.
		if (next.authRestore && !ready)
			cards.push(
				notice("warning", lang.verify_setup_authrestore_missing)
			);
		return sendCard(client, interaction, ...cards);
	}
};
