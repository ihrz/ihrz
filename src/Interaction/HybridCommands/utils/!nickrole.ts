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

import { Client, ChatInputCommandInteraction, Role, Message } from "discord.js";

import { LanguageData } from "../../../../types/languageData.js";

import { SubCommand } from "../../../../types/command.js";

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData,
		args?: string[]
	) => {
		// Guard's Typing
		if (
			!client.user ||
			!interaction.member ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		// A whole-guild members.fetch() gates the first reply, so acknowledge the
		// slash interaction up front (sendCard then edits it) to avoid 10062
		// Unknown interaction on large servers.
		if (client.func.method.isSlash(interaction)) {
			await interaction.deferReply().catch(() => undefined);
		}

		const opts = client.func.method.options(interaction, args);
		const action_1 = opts.string("action", 0);
		const part_of_nickname = opts.string("nickname", 1)?.toLowerCase();
		const role = opts.role("role", 2);

		if (!part_of_nickname || !role) return;

		const author = interaction.member;
		const refusedReason =
			client.func.permissonsCalculator.getRefusedRoleReason(
				role,
				author,
				lang
			);
		if (refusedReason) {
			await client.func.method.interactionSend(interaction, {
				content: `${client.iHorizon_Emojis.AntiSpam_Cross} ${refusedReason}`
			});
			return;
		}
		const guildOwnerId = interaction.guild.ownerId;
		const authorIsOwner = guildOwnerId === author.id;

		let a: number = 0;
		let s: number = 0;
		let e: number = 0;

		if (action_1 === "add" || action_1 === "sub") {
			const adding = action_1 === "add";
			const emojis = client.iHorizon_Emojis;
			try {
				const members = await interaction.guild.members.fetch();
				const membersToProcess = Array.from(members.values()).filter(
					(member) =>
						(member.user.globalName
							?.toLowerCase()
							.includes(part_of_nickname!) ||
							(member.nickname &&
								member.nickname
									.toLowerCase()
									.includes(part_of_nickname!))) &&
						member.roles.cache.has(role?.id as string) !== adding &&
						(adding ||
							authorIsOwner ||
							(member.id !== guildOwnerId &&
								member.roles.highest.position <
									author.roles.highest.position))
				);

				// Count members that were skipped
				s = members.size - membersToProcess.length;

				// Send immediate response
				await client.modules.uiCard.sendCard(
					client,
					interaction,
					client.modules.uiCard.notice(
						"info",
						`${emojis.Discord_Loading} ${(adding
							? lang.massiverole_card_progress_add
							: lang.massiverole_card_progress_sub
						).replace(
							"${count}",
							membersToProcess.length.toString()
						)}`
					)
				);

				// Process in batches asynchronously
				client.func.batchProcessor.processBatchAsync(
					membersToProcess,
					async (member) => {
						try {
							if (adding) {
								await member.roles.add(
									role as Role,
									"[NickRole] Module"
								);
							} else {
								await member.roles.remove(
									role!.id,
									"[NickRole] Module"
								);
							}
							a++;
							return true;
						} catch {
							e++;
							return false;
						}
					},
					{ batchSize: 10, delay: 150 },
					async () => {
						await client.modules.uiCard.sendCard(
							client,
							interaction,
							client.modules.uiCard.buildCard({
								accent:
									e > 0
										? client.modules.uiCard.ACCENT.warning
										: role?.color ||
											client.modules.uiCard.ACCENT
												.success,
								emoji: emojis.AntiSpam_Tag,
								title: adding
									? lang.massiverole_card_title_add
									: lang.massiverole_card_title_sub,
								thumbnail: interaction.guild!.iconURL(),
								fields: [
									{
										emoji: emojis.AntiSpam_Roles,
										label: lang.utils_label_role,
										value: role?.toString() as string
									},
									{
										emoji: emojis.AntiSpam_Search,
										label: lang.utils_label_name_filter,
										value: `\`${part_of_nickname}\``
									},
									{
										emoji: emojis.AntiSpam_Check,
										label: adding
											? lang.massiverole_label_added
											: lang.massiverole_label_removed,
										value: `\`${a}\``
									},
									{
										emoji: emojis.AntiSpam_Member,
										label: lang.nickrole_label_skipped,
										value: `\`${s}\``
									},
									{
										emoji: emojis.AntiSpam_Cross,
										label: lang.utils_label_failed,
										value: `\`${e}\``
									},
									{
										emoji: emojis.AntiSpam_Crown,
										label: lang.utils_label_by,
										value: interaction.member!.toString()
									}
								],
								signature:
									await client.modules.uiCard.botSignature(
										client,
										interaction.guildId
									)
							})
						);
					}
				);
				return;
			} catch {
				// best effort: the command ends silently if the batch cannot start.
			}
		}
		return;
	}
};
