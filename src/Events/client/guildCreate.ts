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

import { guildJoinedMail } from "../../core/modules/mailTemplates.js";
import {
	Collection,
	EmbedBuilder,
	PermissionsBitField,
	Guild,
	GuildTextBasedChannel,
	Client,
	BaseGuildTextChannel,
	TextChannel,
	ChannelType,
	AuditLogEvent,
	User
} from "discord.js";

import logger from "../../core/logger.js";

import { BotEvent } from "../../../types/event.js";
import { getShardStats } from "../../core/functions/shard_helper.js";
import { blacklistTable } from "./ready.js";
import { Expressions } from "../../core/functions/randomExpression.js";
import { cancelPendingGuildDataDeletion } from "./deleteDatabaseDataOnGuildLeave.js";
import {
	ownerWelcomePayload,
	serverWelcomePayload
} from "../../core/modules/guildWelcome.js";
import { sendAssistantIntro } from "../../core/modules/mentionAssistant.js";

export const event: BotEvent = {
	name: "guildCreate",
	run: async (client: Client, guild: Guild) => {
		if (!guild) return;
		await cancelPendingGuildDataDeletion(client, guild);
		await setLangByRegion();

		let highestPositionChannel: TextChannel | null = null;

		guild.channels.cache.forEach((channel) => {
			if (channel.type === ChannelType.GuildText) {
				if (
					!highestPositionChannel ||
					channel.position < highestPositionChannel.position
				) {
					highestPositionChannel = channel;
				}
			}
		});

		const channel = guild.systemChannelId
			? guild.channels.cache.get(guild?.systemChannelId)
			: highestPositionChannel;

		// async function antiPoubelle() {
		//   let embed = new EmbedBuilder()
		//     .setColor("#f44336")
		//     .setTimestamp()
		//     .setThumbnail(`https://cdn.discordapp.com/icons/${guild.id}/${guild.icon}.png`)
		//     .setFooter({ text: 'iHorizon', iconURL: client.user.displayAvatarURL({ format: 'png', dynamic: true, size: 4096 }) })
		//     .setDescription(`Dear members of this server,
		// We regret to inform you that our bot will be leaving this server. We noticed that this server has less than 10 members, which may suggest that it is not an active and healthy community for our bot to be a part of.
		// We value the safety and satisfaction of our users, and we believe that being part of active and thriving communities is essential to achieving this goal. We apologize for any inconvenience this may cause and we hope to have the opportunity to serve you in a more suitable environment in the future.

		// Thank you for your understanding and have a great day.
		// Best regards,
		// iHorizon Project`);

		//   if (!guild.memberCount) {
		//     if (channel) { channel.send({ embeds: [embed] }).catch(err => { }); };
		//     await guild.leave();
		//     return false;
		//   };
		//   return true;
		// };

		async function blacklistLeave() {
			const channelHr =
				guild.channels.cache.get(guild.systemChannelId as string) ||
				guild.channels.cache.random();

			const tqtmonreuf = new EmbedBuilder()
				.setColor("#FF0000")
				.setDescription(
					(
						await client.func.getLanguageData(guild.id)
					).guild_blacklisted_leave_desc.replace(
						"${ownerId}",
						guild.ownerId
					)
				)
				.setTimestamp()
				.setFooter(
					await guild.client.func.displayBotName.footerBuilder(
						guild.id
					)
				)
				.setThumbnail(Expressions.Sob);

			const isBL =
				(await blacklistTable.get(`${guild.ownerId}.blacklisted`)) ||
				false;

			if (isBL) {
				await (channelHr as GuildTextBasedChannel)
					.send({
						embeds: [tqtmonreuf],
						files: [
							await client.func.displayBotName.footerAttachmentBuilder(
								guild
							)
						]
					})
					.catch(() => {});
				await guild.leave();
				return false;
			} else {
				return true;
			}
		}

		// Components V2 card: what iHorizon is, the language it speaks here
		// and how to change it (/setlang), where to start (guildWelcome.ts).
		async function messageToServer() {
			if (!channel?.isSendable()) return;
			const lang = await client.func.getLanguageData(guild.id);
			await channel
				.send(await serverWelcomePayload(client, guild, lang))
				.catch(() => {});
			// How to ask the AI assistant a question (servers in English or French).
			await sendAssistantIntro(client, guild, channel, lang);
		}

		async function getInvites() {
			if (
				!guild.members.me?.permissions.has(
					PermissionsBitField.Flags.ViewAuditLog
				)
			)
				return;
			try {
				guild.invites.fetch().then((guildInvites) => {
					client.invites.set(
						guild.id,
						new Collection(
							guildInvites.map((invite) => [
								invite.code,
								{
									uses: invite.uses,
									inviterId: invite.inviterId,
									inviterUsername:
										invite.inviter?.username || null
								}
							])
						)
					);
				});
			} catch (error) {
				logger.err(error);
			}
		}

		async function ownerWelcomeDM() {
			const lang = await client.func.getLanguageData(guild.id);

			try {
				const owner = await guild.fetchOwner().catch(() => null);
				if (!owner) return;

				// Fetch the inviter from audit logs
				let inviterUser: User | null = null;
				try {
					const auditLogs = await guild.fetchAuditLogs({
						type: AuditLogEvent.BotAdd,
						limit: 1
					});
					const botAddEntry = auditLogs.entries.first();
					if (botAddEntry) {
						const target = botAddEntry.target;
						if (
							target &&
							"id" in target &&
							target.id === client.user?.id
						) {
							const executor = botAddEntry.executor;
							if (executor && executor.id !== owner.user.id) {
								inviterUser = executor as User;
							}
						}
					}
				} catch {
					// No permission to read audit logs, fallback to owner only
				}

				// Same card for the owner and whoever added the bot (guildWelcome.ts).
				const payload = await ownerWelcomePayload(client, guild, lang);
				const sendDM = async (user: typeof owner.user) => {
					await user.send(payload);
				};

				// Send to owner
				await sendDM(owner.user).catch(() => {});

				// Send to inviter if different from owner
				if (inviterUser && inviterUser.id !== owner.user.id) {
					await sendDM(inviterUser).catch(() => {});
				}
			} catch {
				// DM may be closed, silently ignore
			}
		}

		async function ownerLogs() {
			let i: string = "";
			if (guild.vanityURLCode) {
				i = "discord.gg/" + guild.vanityURLCode;
			}

			async function createInvite(
				channel: BaseGuildTextChannel
			): Promise<string> {
				try {
					const invite = await channel.createInvite({
						maxAge: 0
					});
					const inviteCode = invite.code;

					return "discord.gg/" + inviteCode;
				} catch {
					return "None";
				}
			}

			const stats = await getShardStats(client);

			const inviteLink = await createInvite(
				channel as BaseGuildTextChannel
			);
			const owner =
				guild.members.cache.get(guild.ownerId) ||
				(await guild.fetchOwner().catch(() => null));

			const embed = new EmbedBuilder()
				.setColor("#00FF00")
				.setTimestamp(guild.joinedTimestamp)
				.setDescription(`**A new guild added iHorizon !**`)
				.addFields(
					{
						name: "🏷️・Server Name",
						value: `\`${guild.name}\``,
						inline: true
					},
					{
						name: "🆔・Server ID",
						value: `\`${guild.id}\``,
						inline: true
					},
					{
						name: "🌐・Server Region",
						value: `\`${guild.preferredLocale}\``,
						inline: true
					},
					{
						name: "👤・Member Count",
						value: `\`${guild.memberCount}\` members`,
						inline: true
					},
					{
						name: "🔗・Invite Link",
						value: `\`${inviteLink}\``,
						inline: true
					},
					{
						name: "👑・Server Owner",
						value: `(${guild.ownerId}) ${owner?.user.username || "Unknown"}`,
						inline: true
					},
					{
						name: "🪝・Vanity URL",
						value: `\`${i || "None"}\``,
						inline: true
					},
					{
						name: "🍻・New guilds total",
						value: stats.guilds.toString(),
						inline: true
					},
					{
						name: "🥛・New members total",
						value: `${stats.users.toString()} members`,
						inline: true
					},
					{
						name: "💠・Shard",
						value: `#${client.shard?.ids[0]}`,
						inline: true
					}
				)
				.setThumbnail(guild.iconURL())
				.setFooter({
					text: "iHorizon ・ Joined at",
					iconURL: "attachment://footer_icon.png"
				});

			client.func.method.channelSend(
				client.config.core.guildLogsChannelID,
				{
					embeds: [embed],
					files: [
						await client.func.displayBotName.footerAttachmentBuilder(
							guild
						)
					]
				}
			);

			if (client.email.connected && client.email.notifyNewGuild) {
				client.email.sendMail(
					client.email.ownerMail,
					guildJoinedMail({
						name: guild.name,
						id: guild.id,
						memberCount: guild.memberCount,
						locale: guild.preferredLocale,
						vanity: i || null,
						iconUrl: guild.iconURL({ extension: "png", size: 128 }),
						shard: client.shard?.ids[0] ?? 0,
						botName: client.user?.username ?? "iHorizon",
						at: Date.now(),
						ownerName: owner?.user.username ?? null,
						ownerId: guild.ownerId,
						invite: /^https:\/\//.test(inviteLink ?? "")
							? inviteLink
							: null,
						joinedAt: guild.joinedTimestamp ?? Date.now()
					})
				);
			}
		}

		async function setLangByRegion() {
			const guildLocation = guild.preferredLocale;

			switch (guildLocation) {
				case "fr":
					await client.db.set(`${guild.id}.GUILD.LANG.lang`, "fr-FR");
					break;
				case "en-US":
				case "en-GB":
					await client.db.set(`${guild.id}.GUILD.LANG.lang`, "en-US");
					break;
				case "es-ES":
					await client.db.set(`${guild.id}.GUILD.LANG.lang`, "es-ES");
					break;
				case "de":
					await client.db.set(`${guild.id}.GUILD.LANG.lang`, "de-DE");
					break;
				case "it":
					await client.db.set(`${guild.id}.GUILD.LANG.lang`, "it-IT");
					break;
				case "ja":
					await client.db.set(`${guild.id}.GUILD.LANG.lang`, "jp-JP");
					break;
				case "ko":
					await client.db.set(`${guild.id}.GUILD.LANG.lang`, "ko-KR");
					break;
				case "uk":
					await client.db.set(`${guild.id}.GUILD.LANG.lang`, "uk-UA");
					break;
				case "pl":
					await client.db.set(`${guild.id}.GUILD.LANG.lang`, "pl-PL");
					break;
				case "pt-BR":
					await client.db.set(`${guild.id}.GUILD.LANG.lang`, "pt-PT");
					break;
				case "ru":
					await client.db.set(`${guild.id}.GUILD.LANG.lang`, "ru-RU");
					break;
				default:
					await client.db.set(`${guild.id}.GUILD.LANG.lang`, "en-US");
					break;
			}
		}

		async function setBotBioByLang() {
			const lang = await client.func.getLanguageData(guild.id);
			if (!lang.bot_server_bio) return;

			const bio = client.func.customProfileHelper.buildServerBio(
				lang.bot_server_bio
			);

			client.func.customProfileHelper
				.changeGuildBotBio(guild, bio)
				.catch(() => {});
		}

		// let c = await antiPoubelle();
		const d = await blacklistLeave();
		if (d)
			await Promise.all([
				ownerLogs(),
				messageToServer(),
				getInvites(),
				ownerWelcomeDM(),
				setBotBioByLang()
			]);
	}
};
