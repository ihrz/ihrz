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
	Client,
	EmbedBuilder,
	GuildMember,
	PermissionsBitField
} from "discord.js";
import { BotEvent } from "../../../types/event.js";
import { whoAddedBot } from "../../core/modules/botAdditions.js";
import { holdArrival, markRejected } from "../../core/modules/memberArrival.js";

export const event: BotEvent = {
	name: "guildMemberAdd",
	run: async (client: Client, member: GuildMember) => {
		// The welcome side waits for this check (`memberArrival`).
		const release = holdArrival(member);
		try {
			// Avoid all upside down if user is not bot
			if (!member.user.bot) return;

			const data =
				(await client.db.get(`${member.guild.id}.GUILD.BLOCK_BOT`)) ||
				false;
			if (data !== true) return;

			if (
				!member.guild.members.me?.permissions.has([
					PermissionsBitField.Flags.Administrator
				])
			)
				return;

			// Who added it comes with the BotAdd audit log entry Discord pushes
			// (`botAdditions`), before or after this member add: no REST fetch.
			const executorId = await whoAddedBot(member.guild.id, member.id);
			if (!executorId) {
				logger.warn(
					`[BlockBot] No audit log entry for bot ${member.id} in ${member.guild.id}, not banned`
				);
				return;
			}

			// Trusted: the Discord owner and the server owner list (`/owner`),
			// like Protection. Anyone else adding a bot is deranked.
			const trusted =
				executorId === member.guild.ownerId ||
				(await client.func.ownerHelper.isGuildOwner(
					executorId,
					member.guild
				));

			if (!trusted) {
				if (member.bannable) markRejected(member);
				await member
					.ban({ reason: "The BlockBot function is enabled!" })
					.catch((error: unknown) => {
						logger.warn(
							`[BlockBot] Ban failed in ${member.guild.id}: ${String(error)}`
						);
					});
				const executor = member.guild.members.cache.get(executorId);

				if (executor) {
					await client.func.method.punish(
						{ SANCTION: "simply+derank" },
						executor,
						"Attempt to add a Discord bot into this guild! -> Derank"
					);
				}

				const owner = member.guild.members.cache.get(
					member.guild.ownerId
				);
				const lang = await client.func.getLanguageData(member.guild.id);

				const embed = new EmbedBuilder()
					.setColor(2829617)
					.setTitle(
						lang.protection_blockbot_embed_title.replace(
							"${memberGuildName}",
							member.guild.name
						)
					)
					.setDescription(lang.protection_blockbot_embed_desc)
					.setFields(
						{
							name: lang.var_user,
							value: `<@${executorId}>`,
							inline: true
						},
						{
							name: lang.var_target_bot,
							value: member.toString(),
							inline: true
						}
					)
					.setTimestamp()
					.setFooter(
						await client.func.displayBotName.footerBuilder(
							member.guild.id
						)
					);

				owner
					?.send({
						embeds: [embed],
						files: [
							await client.func.displayBotName.footerAttachmentBuilder(
								member.guild
							)
						]
					})
					.catch(() => {})
					.then(() => {});
			}
		} finally {
			release();
		}
	}
};
