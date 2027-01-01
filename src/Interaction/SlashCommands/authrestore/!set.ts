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
	Channel,
	ChatInputCommandInteraction,
	Client,
	GuildTextBasedChannel
} from "discord.js";
import { LanguageData } from "../../../../types/languageData.js";

import { authRestoreTable } from "../../../Events/client/ready.js";
import { DatabaseStructure } from "../../../../types/database_structure.js";

import { SubCommand } from "../../../../types/command.js";

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached">,
		lang: LanguageData
	) => {
		// Guard's Typing
		if (
			!interaction.member ||
			!client.user ||
			!interaction.user ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const channel = interaction.options.getChannel(
			"channel"
		) as Channel | null;
		const messagei = interaction.options.getString("message_id");
		const role = interaction.options.getRole("role");

		if (!role) {
			return await client.func.method.interactionSend(interaction, {
				content: lang.buttonreaction_roles_not_found
			});
		}

		// A server keeps one key: running `set` again would replace it (and
		// lock out whoever holds it). `/authrestore delete` removes the button
		// first, on purpose; force-join renews the key by its own design.
		const record: DatabaseStructure.AuthRestoreSchema | null =
			await client.db.get(`${interaction.guildId}.GUILD.RESTORECORD`);
		if (
			client.func.authRestoreHelper.authRestoreKeyInForce(
				record,
				await authRestoreTable.get(interaction.guildId)
			)
		) {
			return await client.func.method.interactionSend(interaction, {
				content: lang.rc_set_key_already_set,
				flags: [1 << 6]
			});
		}

		await (channel as GuildTextBasedChannel | null)?.messages
			.fetch(messagei!)
			.then(async (msg) => {
				if (msg?.author.id !== client.user?.id) {
					return await client.func.method.interactionSend(
						interaction,
						{
							content:
								lang.buttonreaction_message_other_user_error
						}
					);
				}

				const buttonLink =
					client.func.authRestoreHelper.createOauth2LinkWithGuild({
						guildId: interaction.guildId,
						clientId: client.user.id,
						scope: "identify+guilds+guilds.join"
					});

				client.func.authRestoreHelper
					.createAuthRestore({
						guildId: interaction.guildId,
						apiToken: client.config.api.apiToken,
						roleId: role?.id,
						author: interaction.user
					})
					.then(async (res) => {
						// A refused config has no key: never show "undefined".
						if (res?.status !== "OK" || !res.secretCode) {
							await client.func.method.interactionSend(
								interaction,
								{ content: lang.rc_command_horizongw_down }
							);
							return;
						}
						const secretCode = res.secretCode;
						const emojis = client.iHorizon_Emojis;
						await client.func.authRestoreHelper
							.setVerifyButton(msg, {
								clientId: client.user!.id,
								link: buttonLink,
								label: lang.rc_verify,
								emoji: emojis.AuthRestore_Verified
							})
							.catch((err) => logger.err(err as Error));

						const msgLink = `${client.version.discord.baseUrl}/channels/${interaction.guildId}/${channel?.id}/${messagei}`;

						// Deferred privately (`ephemeral` in the command): the key never shows in public.
						await client.func.method.interactionSend(
							interaction,
							client.modules.uiCard.cardPayload(
								client.modules.uiCard.buildCard({
									accent: client.func.authRestoreHelper
										.AUTHRESTORE_ACCENT,
									emoji: emojis.AuthRestore_Shield,
									title: lang.rc_card_ready_title,
									description: lang.rc_card_ready_text
										.replace("${verify}", lang.rc_verify)
										.replace("${msgLink}", msgLink)
										.replace("${role}", role.toString()),
									blocks: [
										`${emojis.AuthRestore_Key} ${lang.rc_card_key.replace("${secretCode}", secretCode)}\n-# ${emojis.AuthRestore_Lock} ${lang.rc_card_key_note}`
									],
									signature:
										await client.modules.uiCard.botSignature(
											client,
											interaction.guildId
										)
								})
							) as never
						);

						await client.func.authRestoreHelper.sendKeyByDm(
							() =>
								interaction.user.send(
									lang.rc_command_ok_dm
										.replace(
											"${guildName}",
											interaction.guild.name
										)
										.replace("${secretCode}", secretCode)
								),
							(delivered) =>
								interaction.followUp({
									content: delivered
										? lang.rc_command_dm_ok
										: lang.rc_command_dm_failed,
									flags: [1 << 6]
								})
						);

						await client.db.set(
							`${interaction.guildId}.GUILD.RESTORECORD`,
							{
								channelId: channel?.id,
								messageId: messagei
							}
						);
					})
					.catch(async () => {
						await client.func.method.interactionSend(interaction, {
							content: lang.rc_command_horizongw_down
						});
						return;
					});
			})
			.catch(async (err) => {
				await client.func.method.interactionSend(interaction, {
					content:
						lang.reactionroles_cant_fetched_reaction_remove +
						"\n" +
						err
				});
				return;
			});
		return;
	}
};
