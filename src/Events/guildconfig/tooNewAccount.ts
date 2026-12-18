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

import { Client, GuildMember } from "discord.js";

import { BotEvent } from "../../../types/event.js";
import { DatabaseStructure } from "../../../types/database_structure.js";
import { holdArrival, markRejected } from "../../core/modules/memberArrival.js";
import { notifyAppeal } from "../../core/modules/appealServer.js";

export const event: BotEvent = {
	name: "guildMemberAdd",
	run: async (client: Client, member: GuildMember) => {
		// The welcome side waits for this check (`memberArrival`).
		const release = holdArrival(member);
		try {
			if (!member.guild || member.user.bot) return;

			const baseData = (await client.db.get(
				`${member.guild.id}.GUILD.BLOCK_NEW_ACCOUNT`
			)) as DatabaseStructure.BlockNewAccountSchema;

			// No age set (a dashboard save can enable it alone): `accountAge >=
			// undefined` is false, and every new member would be kicked.
			if (!baseData?.state || !baseData.req) return;

			const accountCreationDate = member.user.createdAt;
			const currentTime = Date.now();
			const accountAge = currentTime - accountCreationDate.getTime();

			if (accountAge >= baseData.req) return;

			let joinCount =
				(await client.db.get(
					`${member.guild.id}.USER.${member.id}.BLOCK_NEW_ACCOUNT`
				)) || 0;

			joinCount++;

			await client.db.set(
				`${member.guild.id}.USER.${member.id}.BLOCK_NEW_ACCOUNT`,
				joinCount
			);

			const ban = !!baseData.maxJoin && joinCount >= baseData.maxJoin;
			// Not welcomed, unless iHorizon can't remove them (then they stay).
			if (ban ? member.bannable : member.kickable) markRejected(member);
			if (ban) {
				const lang = await client.func.getLanguageData(member.guild.id);
				await notifyAppeal(member.guild, member.id, lang).catch(() => {});
				member
					.ban({ reason: "[TooNewAccount] User join too much." })
					.catch(() => {})
					.then(() => {});
			} else {
				member
					.kick("[TooNewAccount] Account is too new")
					.catch(() => {})
					.then(() => {});
			}
		} finally {
			release();
		}
	}
};
