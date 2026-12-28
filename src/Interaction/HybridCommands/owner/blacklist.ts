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
	ApplicationCommandOptionType,
	ButtonBuilder,
	ButtonStyle,
	ActionRowBuilder,
	ChatInputCommandInteraction,
	ApplicationCommandType,
	Message,
	ComponentType
} from "discord.js";

import { LanguageData } from "../../../../types/languageData.js";
import { Command } from "../../../../types/command.js";
import { blacklistTable } from "../../../Events/client/ready.js";
import { DatabaseStructure } from "../../../../types/database_structure.js";

export const command: Command = {
	name: "blacklist",

	description: "Add a user to the blacklist!",
	description_localizations: {
		fr: "Ajoutez un utilisateur à la liste noir",
		ja: "ユーザーをブラックリストに追加！",
		ru: "Добавить пользователя в черный список!",
		"es-ES": "Añadir un usuario a la lista negra!",
		ko: "사용자를 블랙리스트에 추가해요!",
		uk: "Додати користувача до чорного списку!",
		de: "Füge einen Nutzer zur Blacklist hinzu!",
		it: "Aggiungi un utente alla blacklist!",
		"pt-BR": "Adicione um usuário à blacklist!",
		pl: "Dodaj użytkownika do czarnej listy!"
	},

	options: [
		{
			name: "user",
			type: ApplicationCommandOptionType.User,

			description: "The user you want to blacklist...",
			description_localizations: {
				fr: "L'utilisateur que vous voulez blacklist",
				ja: "ブラックリストに入れたいユーザー...",
				ru: "Пользователь, которого вы хотите добавить в черный список...",
				"es-ES": "El usuario que quieres poner en lista negra...",
				ko: "블랙리스트에 추가할 사용자...",
				uk: "Користувач, якого ви хочете внести до чорного списку...",
				de: "Das Mitglied, das du auf die Blacklist setzt ...",
				it: "L'utente da mettere in blacklist...",
				"pt-BR": "O usuário que você quer pôr na blacklist...",
				pl: "Użytkownik do dodania na czarną listę..."
			},

			required: false,

			permission: null
		},
		{
			name: "reason",
			type: ApplicationCommandOptionType.String,

			description: "The reason why you want to blacklist this member",
			description_localizations: {
				fr: "La raison de pourquoi vous voulez le mettre dans la liste-noire",
				ja: "このメンバーをブラックリストに入れる理由",
				ru: "Причина добавления в черный список",
				"es-ES":
					"La razón por la que quieres poner en lista negra a este miembro",
				ko: "이 멤버를 블랙리스트에 추가하는 사유",
				uk: "Причина внесення цього учасника до чорного списку",
				de: "Der Grund, warum du dieses Mitglied auf die Blacklist setzt",
				it: "Il motivo per cui vuoi mettere in blacklist questo membro",
				"pt-BR":
					"O motivo pelo qual você quer pôr este membro na blacklist",
				pl: "Powód dodania tego członka na czarną listę"
			},

			required: false,

			permission: null
		}
	],

	aliases: ["bl"],

	thinking: false,
	category: "owner",
	type: ApplicationCommandType.ChatInput,
	permission: null,
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData,
		args?: string[]
	) => {
		// Slow owner-only lookups/bans run before the first reply; acknowledge
		// the slash interaction up front so a late reply can't hit 10062.
		if (client.func.method.isSlash(interaction)) {
			await interaction.deferReply().catch(() => undefined);
		}

		if (
			await client.func.ownerHelper.isBotOwner(
				interaction.member?.user.id as string
			)
		) {
			run_for_bot_owner(client, interaction, lang, args);
		} else if (
			await client.func.ownerHelper.isGuildOwner(
				interaction.member?.user.id as string,
				interaction.guild!
			)
		) {
			run_for_guild_owner(client, interaction, lang, args);
		} else {
			// Neither a bot owner nor on the server's owner list: say so (no silent timeout).
			await client.func.method.interactionSend(interaction, {
				content: lang.owner_list_not_allowed
			});
		}
	}
};

export async function run_for_bot_owner(
	client: Client,
	interaction: ChatInputCommandInteraction<"cached"> | Message,
	lang: LanguageData,
	args?: string[]
) {
	// Guard's Typing
	if (
		!client.user ||
		!interaction.member ||
		!interaction.guild ||
		!interaction.channel
	)
		return;

	if (
		!(await client.func.ownerHelper.isBotOwner(interaction.member.user.id))
	) {
		await client.func.method.interactionSend(interaction, {
			content: lang.blacklist_not_owner
		});
		return;
	}

	const blacklistedUsers = await blacklistTable.all();

	const opts = client.func.method.options(interaction, args);
	const targetUser = await opts.user("user", 0);
	const reason =
		"iHorizon Project Blacklist - " +
		(opts.longString("reason", 1) || "blacklisted!");

	const member = targetUser
		? interaction.guild.members.cache.get(targetUser?.id)
		: null;

	if (client.func.ownerHelper.isBotDev(member?.id as string)) {
		await client.func.method.interactionSend(interaction, {
			content: lang.unowner_cant_unowner_creator
		});
		return;
	}

	// A co-owner cannot blacklist (and network-ban) another co-owner: only
	// the developers from the config can.
	if (
		targetUser &&
		!client.func.ownerHelper.isBotDev(interaction.member.user.id) &&
		(await client.func.ownerHelper.isBotOwner(targetUser.id))
	) {
		await client.func.method.interactionSend(interaction, {
			content: lang.blacklist_cant_blacklist_owner
		});
		return;
	}

	if (!member && !targetUser) {
		if (!blacklistedUsers.length) {
			await client.func.method.interactionSend(interaction, {
				content: lang.blacklist_no_one_blacklist.replace(
					"${emoji_No}",
					client.iHorizon_Emojis.AntiSpam_Cross
				)
			});
			return;
		}

		let currentPage = 0;
		const usersPerPage = 5;
		const pages: { title: string; description: string }[] = [];

		for (let i = 0; i < blacklistedUsers.length; i += usersPerPage) {
			const pageUsers = blacklistedUsers.slice(i, i + usersPerPage);
			const pageContent = pageUsers
				.map((userObj) => {
					return `<@${userObj.id}>\n├─ ${userObj.value.createdAt !== undefined ? client.func.date_and_time.format(new Date(userObj.value.createdAt), "MMM DD YYYY") : lang.profil_unknown}\n├─ \`${userObj.value.reason || lang.blacklist_var_no_reason}\`\n├─ By ${userObj.value.owner || lang.profil_unknown}`;
				})
				.join("\n");

			pages.push({
				title: lang.blacklist_embed_title.replace(
					"${page}",
					(i / usersPerPage + 1).toString()
				),
				description: pageContent
			});
		}

		const createEmbed = async () => {
			return new EmbedBuilder()
				.setColor("#2E2EFE")
				.setTitle(pages[currentPage]?.title)
				.setDescription(pages[currentPage]?.description)
				.setFooter(
					await client.func.displayBotName.footerPaginationBuilder(
						interaction.guildId!,
						lang,
						currentPage + 1,
						pages.length
					)
				)
				.setTimestamp();
		};

		const row = new ActionRowBuilder<ButtonBuilder>().addComponents(
			new ButtonBuilder()
				.setCustomId("previousPage")
				.setLabel("<<<")
				.setStyle(ButtonStyle.Secondary),
			new ButtonBuilder()
				.setCustomId("nextPage")
				.setLabel(">>>")
				.setStyle(ButtonStyle.Secondary)
		);

		const messageEmbed = await client.func.method.interactionSend(
			interaction,
			{
				embeds: [await createEmbed()],
				components: [row],
				files: [
					await client.func.displayBotName.footerAttachmentBuilder(
						interaction
					)
				]
			}
		);

		const collector = messageEmbed.createMessageComponentCollector({
			filter: async (i) => {
				await i.deferUpdate();
				return interaction.member?.user.id === i.user.id;
			},
			time: 60_000 * 16 // 16 minutes
		});

		collector.on("collect", async (interaction: { customId: string }) => {
			if (interaction.customId === "previousPage") {
				currentPage = (currentPage - 1 + pages.length) % pages.length;
			} else if (interaction.customId === "nextPage") {
				currentPage = (currentPage + 1) % pages.length;
			}

			messageEmbed.edit({ embeds: [await createEmbed()] });
		});

		collector.on("end", () => {
			row.components.forEach((component) => {
				if (
					client.func.typeGuards.isComponentBuilder(
						component,
						ComponentType.Button
					)
				) {
					component.setDisabled(true);
				}
			});
			messageEmbed.edit({ components: [row] });
		});
		return;
	}

	// Function to broadcast ban across all shards
	async function broadcastBanAcrossShards(userId: string, reason: string) {
		// Get total guild count across all shards
		const results = await client.shard?.broadcastEval(
			async (c, { userId, reason }) => {
				const guilds = c.guilds.cache.filter(
					(g) => g.memberCount <= 500
				);
				let successCount = 0;
				const totalGuilds = guilds.size;

				const batchSize = 10;
				const delay = 100;
				const guildIds = Array.from(guilds.keys());

				for (let i = 0; i < guildIds.length; i += batchSize) {
					const batch = guildIds.slice(i, i + batchSize);

					const batchPromises = batch.map(async (guildId) => {
						const guild = c.guilds.cache.get(guildId);
						if (guild) {
							try {
								await guild.members.ban(userId, { reason });
								return true;
							} catch {
								return false;
							}
						}
						return false;
					});

					const batchResults = await Promise.all(batchPromises);
					successCount += batchResults.filter((r) => r).length;

					if (i + batchSize < guildIds.length) {
						await new Promise((resolve) =>
							setTimeout(resolve, delay)
						);
					}
				}

				return { successCount, totalGuilds };
			},
			{ context: { userId, reason } }
		);

		// Sum up results from all shards
		const totalSuccess =
			results?.reduce((acc, curr) => acc + curr.successCount, 0) || 0;
		const totalGuilds =
			results?.reduce((acc, curr) => acc + curr.totalGuilds, 0) || 0;

		return { totalSuccess, totalGuilds };
	}

	if (member) {
		if (member.user.id === client.user.id) {
			await client.func.method.interactionSend(interaction, {
				content: lang.blacklist_bot_lol
			});
			return;
		}

		const fetched = await blacklistTable.get(`${member.user.id}`);

		if (fetched) {
			await client.func.method.interactionSend(interaction, {
				content: lang.blacklist_already_blacklisted.replaceAll(
					"${memberUsername}",
					member.user.globalName || member.user.username
				)
			});
			return;
		}

		await blacklistTable.set(`${member.user.id}`, {
			blacklisted: true,
			reason,
			owner: interaction.member.user.id,
			createdAt: new Date().getTime()
		});

		await member
			.ban({ reason })
			.then(async () => {
				await client.func.method.interactionSend(interaction, {
					content: lang.blacklist_command_work.replaceAll(
						"${memberUsername}",
						String(member?.user.globalName || member?.user.username)
					)
				});
			})
			.catch(async () => {
				await client.func.method.interactionSend(interaction, {
					content: lang.blacklist_blacklisted_but_can_ban_him.replace(
						"${emoji_No}",
						client.iHorizon_Emojis.AntiSpam_Cross
					)
				});
			});

		// Immediate response to user
		await client.func.method.channelSend(interaction, {
			content: lang.batch_ban_process
				.replace("${memberUsername}", member.user.username)
				.replace("${guildCount}", "all shards")
		});

		// Asynchronous background processing across all shards
		setImmediate(async () => {
			const { totalSuccess, totalGuilds } =
				await broadcastBanAcrossShards(member.user.id, reason);
			const score = `${totalSuccess}/${totalGuilds}`;
			const username = member?.user.username;

			// Final notification
			await client.func.method.channelSend(interaction, {
				content: lang.blacklist_command_work_shard
					.replace("{score}", score)
					.replace("${username}", username)
					.replace("${totalSuccess}", totalSuccess.toString())
			});
		});
	} else if (targetUser) {
		if (targetUser.id === client.user.id) {
			await client.func.method.interactionSend(interaction, {
				content: lang.blacklist_bot_lol
			});
			return;
		}

		const fetched = await blacklistTable.get(`${targetUser.id}`);

		if (fetched) {
			await client.func.method.interactionSend(interaction, {
				content: lang.blacklist_already_blacklisted.replaceAll(
					"${memberUsername}",
					targetUser.globalName || targetUser.username
				)
			});
			return;
		}

		await blacklistTable.set(`${targetUser.id}`, {
			blacklisted: true,
			reason,
			owner: interaction.member.user.id,
			createdAt: new Date().getTime()
		});

		await client.func.method.interactionSend(interaction, {
			content: lang.blacklist_command_work.replaceAll(
				"${memberUsername}",
				targetUser.globalName || targetUser.username
			)
		});

		// Immediate response to user
		await client.func.method.channelSend(interaction, {
			content: lang.batch_ban_process
				.replace(
					"${memberUsername}",
					targetUser.globalName || targetUser.username
				)
				.replace("${guildCount}", "all shards")
		});

		// Asynchronous background processing across all shards
		setImmediate(async () => {
			const { totalSuccess, totalGuilds } =
				await broadcastBanAcrossShards(targetUser!.id, reason);
			const username = String(
				targetUser?.globalName || targetUser?.username
			);
			const score = `${totalSuccess}/${totalGuilds}`;

			// Final notification
			await client.func.method.channelSend(interaction, {
				content: lang.blacklist_command_work_shard
					.replace("{score}", score)
					.replace("${username}", username)
					.replace("${totalSuccess}", totalSuccess.toString())
			});
		});
	}
}

export async function run_for_guild_owner(
	client: Client,
	interaction: ChatInputCommandInteraction<"cached"> | Message,
	lang: LanguageData,
	args?: string[]
) {
	// Guard's Typing
	if (
		!client.user ||
		!interaction.member ||
		!interaction.guild ||
		!interaction.channel
	)
		return;

	if (
		!(await client.func.ownerHelper.isGuildOwner(
			interaction.member.user.id,
			interaction.guild
		))
	) {
		await client.func.method.interactionSend(interaction, {
			content: lang.blacklist_not_owner
		});
		return;
	}

	const blacklistedUsers: DatabaseStructure.BlacklistSchema | null =
		await client.db.get(`${interaction.guildId}.BLACKLIST`);

	const blacklistedUsersArray = blacklistedUsers
		? Object.entries(blacklistedUsers).map(([id, value]) => ({ id, value }))
		: [];

	const opts = client.func.method.options(interaction, args);
	const targetUser = await opts.user("user", 0);
	const reason =
		"Blacklist - " + (opts.longString("reason", 1) || "blacklisted!");

	const member = targetUser
		? interaction.guild.members.cache.get(targetUser?.id)
		: null;

	// The Discord owner, even when not cached as a member.
	if (targetUser?.id === interaction.guild.ownerId) {
		await client.func.method.interactionSend(interaction, {
			content: lang.unowner_cant_unowner_creator
		});
		return;
	}

	// A member of the owner list is blacklisted (banned) by the Discord
	// owner only, never by a fellow owner.
	if (
		targetUser &&
		(await client.func.ownerHelper.isOwnerListProtected(
			interaction.member.user.id,
			targetUser.id,
			interaction.guild
		))
	) {
		await client.func.method.interactionSend(interaction, {
			content: lang.owner_list_only_discord_owner
		});
		return;
	}

	if (!member && !targetUser) {
		if (!blacklistedUsersArray.length) {
			await client.func.method.interactionSend(interaction, {
				content: lang.blacklist_no_one_blacklist.replace(
					"${emoji_No}",
					client.iHorizon_Emojis.AntiSpam_Cross
				)
			});
			return;
		}

		let currentPage = 0;
		const usersPerPage = 5;
		const pages: { title: string; description: string }[] = [];

		for (let i = 0; i < blacklistedUsersArray.length; i += usersPerPage) {
			const pageUsers = blacklistedUsersArray.slice(i, i + usersPerPage);
			const pageContent = pageUsers
				.map((userObj) => {
					return `<@${userObj.id}>\n├─ ${userObj.value.createdAt !== undefined ? client.func.date_and_time.format(new Date(userObj.value.createdAt), "MMM DD YYYY") : lang.profil_unknown}\n├─ \`${userObj.value.reason || lang.blacklist_var_no_reason}\`\n├─ By ${userObj.value.owner || lang.profil_unknown}`;
				})
				.join("\n");

			pages.push({
				title: lang.blacklist_embed_title.replace(
					"${page}",
					(i / usersPerPage + 1).toString()
				),
				description: pageContent
			});
		}

		const createEmbed = async () => {
			return new EmbedBuilder()
				.setColor("#2E2EFE")
				.setTitle(pages[currentPage]?.title)
				.setDescription(pages[currentPage]?.description)
				.setFooter(
					await client.func.displayBotName.footerPaginationBuilder(
						interaction.guildId!,
						lang,
						currentPage + 1,
						pages.length
					)
				)
				.setTimestamp();
		};

		const row = new ActionRowBuilder<ButtonBuilder>().addComponents(
			new ButtonBuilder()
				.setCustomId("previousPage")
				.setLabel("<<<")
				.setStyle(ButtonStyle.Secondary),
			new ButtonBuilder()
				.setCustomId("nextPage")
				.setLabel(">>>")
				.setStyle(ButtonStyle.Secondary)
		);

		const messageEmbed = await client.func.method.interactionSend(
			interaction,
			{
				embeds: [await createEmbed()],
				components: [row],
				files: [
					await client.func.displayBotName.footerAttachmentBuilder(
						interaction
					)
				]
			}
		);

		const collector = messageEmbed.createMessageComponentCollector({
			filter: async (i) => {
				await i.deferUpdate();
				return interaction.member?.user.id === i.user.id;
			},
			time: 60_000 * 16 // 16 minutes
		});

		collector.on("collect", async (interaction: { customId: string }) => {
			if (interaction.customId === "previousPage") {
				currentPage = (currentPage - 1 + pages.length) % pages.length;
			} else if (interaction.customId === "nextPage") {
				currentPage = (currentPage + 1) % pages.length;
			}

			messageEmbed.edit({ embeds: [await createEmbed()] });
		});

		collector.on("end", () => {
			row.components.forEach((component) => {
				if (
					client.func.typeGuards.isComponentBuilder(
						component,
						ComponentType.Button
					)
				) {
					component.setDisabled(true);
				}
			});
			messageEmbed.edit({ components: [row] });
		});
		return;
	}

	if (member) {
		if (member.user.id === client.user.id) {
			await client.func.method.interactionSend(interaction, {
				content: lang.blacklist_bot_lol
			});
			return;
		}

		const fetched = await client.db.get(
			`${interaction.guildId}.BLACKLIST.${member.user.id}`
		);

		if (fetched) {
			await client.func.method.interactionSend(interaction, {
				content: lang.blacklist_already_blacklisted.replaceAll(
					"${memberUsername}",
					member.user.globalName || member.user.username
				)
			});
			return;
		}

		await client.db.set(
			`${interaction.guildId}.BLACKLIST.${member.user.id}`,
			{
				blacklisted: true,
				reason,
				owner: interaction.member.user.id,
				createdAt: new Date().getTime()
			}
		);

		await member
			.ban({ reason })
			.then(async () => {
				await client.func.method.interactionSend(interaction, {
					content: lang.blacklist_command_work.replaceAll(
						"${memberUsername}",
						String(member?.user.globalName || member?.user.username)
					)
				});
			})
			.catch(async (err) => {
				logger.err(err);
				await client.func.method.interactionSend(interaction, {
					content: lang.blacklist_blacklisted_but_can_ban_him.replace(
						"${emoji_No}",
						client.iHorizon_Emojis.AntiSpam_Cross
					)
				});
			});
	} else if (targetUser) {
		if (targetUser.id === client.user.id) {
			await client.func.method.interactionSend(interaction, {
				content: lang.blacklist_bot_lol
			});
			return;
		}

		const fetched = await client.db.get(
			`${interaction.guildId}.BLACKLIST.${targetUser.id}`
		);

		if (fetched) {
			await client.func.method.interactionSend(interaction, {
				content: lang.blacklist_already_blacklisted.replaceAll(
					"${memberUsername}",
					targetUser.globalName || targetUser.username
				)
			});
			return;
		}

		await client.db.set(
			`${interaction.guildId}.BLACKLIST.${targetUser.id}`,
			{
				blacklisted: true,
				reason,
				owner: interaction.member.user.id,
				createdAt: new Date().getTime()
			}
		);

		await client.func.method.interactionSend(interaction, {
			content: lang.blacklist_command_work.replaceAll(
				"${memberUsername}",
				targetUser.globalName || targetUser.username
			)
		});
	}
}
