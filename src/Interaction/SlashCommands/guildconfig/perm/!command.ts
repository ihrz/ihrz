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
	ActionRowBuilder,
	ButtonBuilder,
	ButtonInteraction,
	ButtonStyle,
	ChatInputCommandInteraction,
	Client,
	ComponentType,
	Message
} from "discord.js";
import { LanguageData } from "../../../../../types/languageData.js";
import { Command, SubCommand } from "../../../../../types/command.js";

import { DatabaseStructure } from "../../../../../types/database_structure.js";
import { Option } from "../../../../../types/option.js";

function normalizePermissionData(
	permData?: Partial<DatabaseStructure.PermCommandData> | null
): DatabaseStructure.PermCommandData {
	const users = permData?.users ?? [];
	const roles = permData?.roles ?? [];
	const hasCustomTargets = users.length > 0 || roles.length > 0;
	const level = permData?.level ?? (hasCustomTargets ? null : 0);

	return {
		users,
		roles,
		level: level === 0 && hasCustomTargets ? null : level
	};
}

function hasPermissionRequirements(
	permData: DatabaseStructure.PermCommandData
): boolean {
	return (
		permData.users.length > 0 ||
		permData.roles.length > 0 ||
		(permData.level ?? 0) > 0
	);
}

function formatPermissionLevel(
	level: DatabaseStructure.PermCommandLevel,
	lang: LanguageData
): string {
	return level === null ? lang.var_none : level.toString();
}

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached">,
		lang: LanguageData
	) => {
		if (
			!interaction.member ||
			!client.user ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const choice = interaction.options.getString("action")!;

		if (choice === "change") {
			const requestedCommand = interaction.options.getString("command");
			const perms = interaction.options.getString("permission");
			const customRole = interaction.options.getRole("custom-role");
			const customUser = interaction.options.getMember("custom-user");

			if (!requestedCommand) {
				await client.func.method.interactionSend(interaction, {
					content: lang.perm_add_args_error
				});
				return;
			}

			const commandParts = requestedCommand.split(" ");
			let fetchedCommand: Command | Option | undefined;

			if (commandParts.length === 1) {
				fetchedCommand = client.commands.get(requestedCommand);
			} else if (commandParts.length >= 2) {
				fetchedCommand = client.subCommands.get(requestedCommand);
			}

			if (!fetchedCommand) {
				await client.func.method.interactionSend(
					interaction,
					lang.var_unreachable_command
				);
				return;
			}

			// Get existing permissions
			const existingPerms = (await client.db.get(
				`${interaction.guildId}.UTILS.PERMS.${requestedCommand}`
			)) as
				| DatabaseStructure.PermCommandData
				| DatabaseStructure.PermLevel
				| undefined;

			// Initialize new permission structure
			let newPerms = normalizePermissionData();

			const commandType =
				commandParts.length === 1
					? lang.var_command
					: commandParts.length === 2
						? lang.var_subcommand
						: lang.var_subcommand_group;

			// Convert existing permissions to new structure
			if (existingPerms) {
				if (typeof existingPerms === "number") {
					newPerms.level = existingPerms;
				} else {
					newPerms = normalizePermissionData(existingPerms);
				}
			}

			const changes: string[] = [];

			// Check for permission level changes
			if (perms) {
				const permLevel = parseInt(perms);
				const normalizedLevel =
					permLevel === 0
						? null
						: (permLevel as DatabaseStructure.PermLevel);

				if (normalizedLevel !== newPerms.level) {
					changes.push(
						`${lang.perm_set_chng_perm_lvl}: ${formatPermissionLevel(newPerms.level, lang)} ➡️ ${formatPermissionLevel(normalizedLevel, lang)}`
					);
					newPerms.level = normalizedLevel;
				}
			}

			// Toggle role (add if not present, remove if present)
			if (customRole) {
				const roleIndex = newPerms.roles.indexOf(customRole.id);
				if (roleIndex === -1) {
					changes.push(
						`${lang.perm_set_add_role}: ${customRole.toString()}`
					);
					newPerms.roles.push(customRole.id);
				} else {
					changes.push(
						`${lang.perm_rmv_role}: ${customRole.toString()}`
					);
					newPerms.roles.splice(roleIndex, 1);
				}
			}

			// Toggle user (add if not present, remove if present)
			if (customUser) {
				const userIndex = newPerms.users.indexOf(customUser.id);
				if (userIndex === -1) {
					changes.push(
						`${lang.perm_set_add_usr}: ${customUser.toString()}`
					);
					newPerms.users.push(customUser.id);
				} else {
					changes.push(
						`${lang.perm_rmv_usr}: ${customUser.toString()}`
					);
					newPerms.users.splice(userIndex, 1);
				}
			}

			newPerms = normalizePermissionData(newPerms);

			// Save the updated permissions to the database
			if (!hasPermissionRequirements(newPerms)) {
				// If all permissions are cleared, delete the entry from the database
				await client.db.delete(
					`${interaction.guildId}.UTILS.PERMS.${requestedCommand}`
				);

				await client.modules.uiCard.sendCard(
					client,
					interaction,
					client.modules.uiCard.buildCard({
						accent: client.modules.uiCard.ACCENT.success,
						emoji: client.iHorizon_Emojis.AntiSpam_Settings,
						title: `${commandType} : \`${requestedCommand}\``,
						description: lang.perm_set_command_reset,
						signature: await client.modules.uiCard.botSignature(
							client,
							interaction.guildId
						)
					})
				);
			} else {
				const changesSummary =
					changes.length > 0
						? `${changes.join("\n")}`
						: lang.perm_set_no_modified;

				await client.db.set(
					`${interaction.guildId}.UTILS.PERMS.${requestedCommand}`,
					newPerms
				);

				await client.modules.uiCard.sendCard(
					client,
					interaction,
					client.modules.uiCard.buildCard({
						accent: client.modules.uiCard.ACCENT.success,
						emoji: client.iHorizon_Emojis.AntiSpam_Settings,
						title: `${commandType} : \`${requestedCommand}\``,
						description: changesSummary,
						signature: await client.modules.uiCard.botSignature(
							client,
							interaction.guildId
						)
					})
				);
			}
		} else if (choice === "list") {
			const res = (await client.db.get(
				`${interaction.guildId}.UTILS.PERMS`
			)) as DatabaseStructure.UtilsPermsData;

			if (!res || Object.keys(res).length === 0) {
				await client.func.method.interactionSend(interaction, {
					content: lang.perm_list_no_command_set
				});
				return;
			}

			// Initialize grouping objects
			const groupedByLevel: Record<
				DatabaseStructure.PermLevel,
				string[]
			> = {
				1: [],
				2: [],
				3: [],
				4: [],
				5: [],
				6: [],
				7: [],
				8: [],
				9: []
			};
			const groupedByRole: Record<string, string[]> = {};
			const groupedByUser: Record<string, string[]> = {};

			// Process each command's permissions [same as before]
			for (const [commandName, permData] of Object.entries(res)) {
				if (typeof permData === "number") {
					if (!groupedByLevel[permData]) {
						groupedByLevel[permData] = [];
					}
					groupedByLevel[permData].push(`\`${commandName}\``);
				} else {
					const normalizedPermData =
						normalizePermissionData(permData);
					const permLevel = normalizedPermData.level;

					if (permLevel && permLevel > 0) {
						if (!groupedByLevel[permLevel]) {
							groupedByLevel[permLevel] = [];
						}
						groupedByLevel[permLevel].push(`\`${commandName}\``);
					}

					normalizedPermData.roles.forEach((roleId) => {
						if (!groupedByRole[roleId]) {
							groupedByRole[roleId] = [];
						}
						groupedByRole[roleId].push(commandName);
					});

					normalizedPermData.users.forEach((userId) => {
						if (!groupedByUser[userId]) {
							groupedByUser[userId] = [];
						}
						groupedByUser[userId].push(commandName);
					});
				}
			}

			// Prepare all fields
			const allFields: {
				name: string;
				value: string;
				inline?: boolean;
			}[] = [];

			// Add permission levels
			Object.entries(groupedByLevel)
				.sort(([a], [b]) => parseInt(a) - parseInt(b))
				.forEach(([level, commands]) => {
					if (commands.length >= 1) {
						allFields.push({
							name: `**${lang.var_permission} ${level}**`,
							value: commands.join(", ")
						});
					}
				});

			// Add roles
			for (const [roleId, commands] of Object.entries(groupedByRole)) {
				const role = interaction.guild.roles.cache.get(roleId);
				if (role) {
					const codeBlock = `${role.toString()}\n\`\`\`\n${commands
						.map((cmd, i) => `${i + 1} ${cmd}`)
						.join("\n")}\n\`\`\``;
					allFields.push({
						name: "** **",
						value: codeBlock,
						inline: true
					});
				}
			}

			// Add users
			for (const [userId, commands] of Object.entries(groupedByUser)) {
				const user = await client.users.fetch(userId);
				if (user) {
					const codeBlock = `${user.toString()}\n\`\`\`\n${commands
						.map((cmd, i) => `${i + 1} ${cmd}`)
						.join("\n")}\n\`\`\``;
					allFields.push({
						name: "** **",
						value: codeBlock,
						inline: true
					});
				}
			}

			// Pagination logic (8 per page: one block each, under the
			// 40 components of a V2 message)
			const fieldsPerPage = 8;
			const pages = Math.ceil(allFields.length / fieldsPerPage);
			let currentPage = 0;
			const signature = await client.modules.uiCard.botSignature(
				client,
				interaction.guildId
			);

			// Create the card for current page
			const createEmbed = (page: number) => {
				const startIdx = page * fieldsPerPage;
				const endIdx = Math.min(
					startIdx + fieldsPerPage,
					allFields.length
				);

				return client.modules.uiCard.buildCard({
					accent: client.modules.uiCard.ACCENT.neutral,
					emoji: client.iHorizon_Emojis.AntiSpam_Crown,
					title: lang.var_permission,
					blocks: allFields
						.slice(startIdx, endIdx)
						.map((field) =>
							field.name === "** **"
								? field.value
								: `${field.name}\n${field.value}`
						),
					signature,
					footer: client.modules.uiCard.pageLabel(lang, page, pages)
				});
			};

			// Create navigation buttons
			const createButtons = (page: number) => {
				const row = new ActionRowBuilder<ButtonBuilder>().addComponents(
					new ButtonBuilder()
						.setCustomId("prev")
						.setLabel("◀")
						.setStyle(ButtonStyle.Primary)
						.setDisabled(page === 0),
					new ButtonBuilder()
						.setCustomId("next")
						.setLabel("▶")
						.setStyle(ButtonStyle.Primary)
						.setDisabled(page === pages - 1)
				);
				return row;
			};

			const withButtons = (page: number) =>
				createEmbed(page).addActionRowComponents(createButtons(page));

			// Only show pagination if there is more than one page
			if (allFields.length <= fieldsPerPage) {
				await client.modules.uiCard.sendCard(
					client,
					interaction,
					createEmbed(0)
				);
				return;
			}

			// Send initial message with buttons
			const message = (await client.func.method.interactionSend(
				interaction,
				client.modules.uiCard.cardPayload(
					withButtons(currentPage)
				) as never
			)) as Message;

			// Create button collector
			const collector = message.createMessageComponentCollector({
				componentType: ComponentType.Button,
				time: 300000 // 5 minutes
			});

			collector.on("collect", async (i: ButtonInteraction) => {
				if (i.user.id !== interaction.user.id) {
					await i.reply({
						content: lang.help_not_for_you,
						flags: [1 << 6]
					});
					return;
				}

				if (i.customId === "prev") {
					currentPage = Math.max(0, currentPage - 1);
				} else if (i.customId === "next") {
					currentPage = Math.min(pages - 1, currentPage + 1);
				}

				await i.update(
					client.modules.uiCard.cardPayload(
						withButtons(currentPage)
					) as never
				);
			});

			collector.on("end", async () => {
				// Remove buttons when collector expires
				await message
					.edit(
						client.modules.uiCard.cardPayload(
							createEmbed(currentPage)
						) as never
					)
					.catch(() => {});
			});
		} else if (choice === "delete") {
			const commands = interaction.options.getString("command");

			// If command is specified, delete permissions for that command only
			if (commands) {
				const existingPerms = (await client.db.get(
					`${interaction.guildId}.UTILS.PERMS.${commands}`
				)) as
					| DatabaseStructure.PermCommandData
					| DatabaseStructure.PermLevel
					| undefined;

				if (!existingPerms) {
					await client.func.method.interactionSend(interaction, {
						content: lang.perm_command_delete_dont_exist
					});
					return;
				}

				await client.db.delete(
					`${interaction.guildId}.UTILS.PERMS.${commands}`
				);
				await client.modules.uiCard.sendCard(
					client,
					interaction,
					client.modules.uiCard.notice(
						"success",
						lang.perm_command_delete_command_deleted.replace(
							"${commands}",
							commands
						)
					)
				);
				return;
			} else {
				await client.func.method.interactionSend(interaction, {
					content: lang.perm_command_delete_specify_command
				});
				return;
			}
		} else if (choice === "delete-all") {
			const perms = interaction.options.getString("permission");
			const customRole = interaction.options.getRole("custom-role");
			const customUser = interaction.options.getUser("custom-user");

			const changes = [];

			// We need at least one of the options to proceed
			if (!perms && !customRole && !customUser) {
				await client.func.method.interactionSend(interaction, {
					content: lang.perm_command_delete_all_one
				});
				return;
			}

			// only one of the options can be specified
			if (
				(perms && customRole) ||
				(perms && customUser) ||
				(customRole && customUser)
			) {
				await client.func.method.interactionSend(interaction, {
					content: lang.perm_command_delete_all_one_option
				});
				return;
			}

			// Get existing permissions
			const existingPerms = (await client.db.get(
				`${interaction.guildId}.UTILS.PERMS`
			)) as DatabaseStructure.UtilsPermsData;

			if (!existingPerms || Object.keys(existingPerms).length === 0) {
				await client.func.method.interactionSend(interaction, {
					content: lang.perm_list_no_command_set
				});
				return;
			}

			// Delete all permissions according to the specified option accross all commands
			if (perms) {
				for (const [commandName, permData] of Object.entries(
					existingPerms
				)) {
					if (typeof permData === "number") {
						if (permData === parseInt(perms)) {
							await client.db.delete(
								`${interaction.guildId}.UTILS.PERMS.${commandName}`
							);
							changes.push(
								`- ${commandName} (${lang.var_level}: ${permData})\n`
							);
						}
					} else {
						const normalizedPermData =
							normalizePermissionData(permData);
						if (normalizedPermData.level === parseInt(perms)) {
							await client.db.delete(
								`${interaction.guildId}.UTILS.PERMS.${commandName}`
							);
							changes.push(
								`- ${commandName} (${lang.var_level}: ${normalizedPermData.level})\n`
							);
						}
					}
				}
			}

			if (customRole) {
				for (const [commandName, permData] of Object.entries(
					existingPerms
				)) {
					if (typeof permData !== "number") {
						const normalizedPermData =
							normalizePermissionData(permData);
						const roleIndex = normalizedPermData.roles.indexOf(
							customRole.id
						);
						if (roleIndex !== -1) {
							normalizedPermData.roles.splice(roleIndex, 1);
							const nextPermData =
								normalizePermissionData(normalizedPermData);
							if (!hasPermissionRequirements(nextPermData)) {
								await client.db.delete(
									`${interaction.guildId}.UTILS.PERMS.${commandName}`
								);
							} else {
								await client.db.set(
									`${interaction.guildId}.UTILS.PERMS.${commandName}`,
									nextPermData
								);
							}
							changes.push(
								`- ${commandName} (${lang.var_roles}: @${customRole.name})\n`
							);
						}
					}
				}
			}

			if (customUser) {
				for (const [commandName, permData] of Object.entries(
					existingPerms
				)) {
					if (typeof permData !== "number") {
						const normalizedPermData =
							normalizePermissionData(permData);
						const userIndex = normalizedPermData.users.indexOf(
							customUser.id
						);
						if (userIndex !== -1) {
							normalizedPermData.users.splice(userIndex, 1);
							const nextPermData =
								normalizePermissionData(normalizedPermData);
							if (!hasPermissionRequirements(nextPermData)) {
								await client.db.delete(
									`${interaction.guildId}.UTILS.PERMS.${commandName}`
								);
							} else {
								await client.db.set(
									`${interaction.guildId}.UTILS.PERMS.${commandName}`,
									nextPermData
								);
							}
							changes.push(
								`- ${commandName} (${lang.var_user}: ${customUser.id})\n`
							);
						}
					}
				}
			}

			if (changes.length === 0) {
				await client.func.method.interactionSend(interaction, {
					content: lang.perm_command_delete_all_zero_change
				});
				return;
			} else {
				let msg = `\`\`\`diff\n${changes.join("")}\`\`\``;
				const type = perms
					? lang.var_permission
					: customRole
						? lang.var_roles
						: lang.var_user;
				const value = perms
					? perms
					: customRole
						? customRole.toString()
						: customUser
							? customUser.toString()
							: "";

				msg += lang.perm_command_delete_all_command_ok
					.replace("${changeCount}", changes.length.toString())
					.replace("${type}", type)
					.replace("${value}", value);
				await client.modules.uiCard.sendCard(
					client,
					interaction,
					client.modules.uiCard.notice("success", msg)
				);
				return;
			}
		}
	}
};
