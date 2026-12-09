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
	BaseGuildTextChannel,
	ButtonInteraction,
	TextInputStyle,
	SnowflakeUtil,
	MessageReplyOptions,
	ButtonBuilder,
	ButtonStyle,
	ActionRowBuilder
} from "discord.js";
import { iHorizonModalResolve } from "../../../core/functions/modalHelper.js";
import { sendLogCard } from "../../../core/modules/logCard.js";
import { DatabaseStructure } from "../../../../types/database_structure.js";
import { generatePassword } from "../../../core/functions/random.js";
import maskLink from "../../../core/functions/maskLink.js";
import { tempTable } from "../../../Events/client/ready.js";
import {
	confessionCard,
	confessionPanelPayload,
	isConfessionBanned,
	pruneConfessions,
	repairConfessionList
} from "../../../core/modules/confessionManager.js";

export default async function (interaction: ButtonInteraction<"cached">) {
	/**
	 * Why doing this?
	 * On iHorizon Production, we have some ~problems~ 👎
	 * All of the guildMemberAdd, guildMemberRemove sometimes emiting in double, triple, or quadruple.
	 */
	const nonce = SnowflakeUtil.generate().toString();

	if (
		await interaction.client.db.get(
			`${interaction.guildId}.GUILD.CONFESSION.disable`
		)
	)
		return;

	const allDataConfession = (await interaction.client.db.get(
		`${interaction.guildId}.GUILD.CONFESSION`
	)) as DatabaseStructure.ConfessionSchema;
	const confessionTime = await tempTable.get(
		`CONFESSION_COOLDOWN.${interaction.guildId}.${interaction.user.id}`
	);
	const lang = await interaction.client.func.getLanguageData(
		interaction.guildId
	);

	if (isConfessionBanned(allDataConfession, interaction.user.id)) {
		await interaction.reply({
			content: lang.confession_banned_error,
			flags: [1 << 6]
		});
		return;
	}

	const timeout =
		allDataConfession?.cooldown || client.timeCalculator.to_ms("5min");
	const panel = allDataConfession.panel;

	if (
		confessionTime !== null &&
		timeout - (Date.now() - confessionTime) > 0
	) {
		const time = interaction.client.timeCalculator.to_beautiful_string(
			timeout - (Date.now() - confessionTime),
			lang
		);

		await interaction.reply({
			content: lang.monthly_cooldown_error.replaceAll("${time}", time),
			flags: [1 << 6]
		});
		return;
	}

	const channel = panel?.channelId
		? interaction.guild?.channels.cache.get(panel.channelId)
		: undefined;

	if (
		panel?.channelId !== interaction.channelId ||
		panel?.messageId !== interaction.message.id
	) {
		return;
	}

	const submitInteraction = await iHorizonModalResolve(
		{
			customId: "selection_modal",
			title: lang.confession_module_modal_title,
			deferUpdate: true,
			fields: [
				{
					customId: "case_name",
					label: lang.confession_module_modal_components1_label,
					placeHolder:
						lang.confession_module_modal_components1_placeholder,
					style: TextInputStyle.Paragraph,
					required: true,
					maxLength: 2500,
					minLength: 2
				},
				{
					type: "checkbox",
					customId: "case_private",
					label: lang.confession_module_modal_components2_label,
					default: true
				}
			]
		},
		interaction
	);

	if (!submitInteraction) return;

	const name = maskLink(
		submitInteraction.fields.getTextInputValue("case_name")
	);
	// Ticked (the default): anonymous.
	const view = submitInteraction.fields.getCheckbox("case_private");
	const code = generatePassword({
		length: 6,
		numbers: true,
		lowercase: true
	});

	// A signed confession keeps the avatar it was written with.
	const avatar = view
		? null
		: await interaction.client.func.image64
				.image64(
					interaction.user.displayAvatarURL({
						size: 256,
						extension: "png"
					})
				)
				.catch(() => undefined);
	const card = confessionCard(interaction.client, lang, {
		code,
		text: name,
		author: view ? null : { id: interaction.user.id, avatar },
		thread: allDataConfession.thread === "yes",
		at: Date.now()
	});
	const msg = await (channel as BaseGuildTextChannel).send({
		...card,
		enforceNonce: true,
		nonce
	});
	let threadChannel: string | null = null;

	if (allDataConfession.thread === "yes") {
		const thread = await msg
			.startThread({
				name: `${lang.help_confession_fields} #${code}`,
				reason: "[Confession] Module"
			})
			.catch(() => null);

		if (thread) {
			threadChannel = thread.id;
			thread
				.edit({ invitable: true, locked: false, archived: false })
				.catch(() => {});
		}
	}

	await repairConfessionList(interaction.client, interaction.guildId);
	await interaction.client.db.push(
		`${interaction.guildId}.GUILD.CONFESSION.ALL_CONFESSIONS`,
		{
			code: code,
			userId: interaction.user.id,
			timestamp: Date.now(),
			private: view,
			threadChannel,
			messageId: msg.id
		}
	);

	await pruneConfessions(interaction.client, interaction.guildId);

	await submitInteraction
		.followUp({
			content: lang.confession_sent_confirmation.replace("${code}", code),
			flags: [1 << 6]
		})
		.catch(() => {});

	await tempTable.set(
		`CONFESSION_COOLDOWN.${interaction.guildId}.${interaction.user.id}`,
		Date.now()
	);

	// The panel may have been reposted while the modal was open: read its
	// current id, and let only the confession that really deleted it repost it.
	const currentPanel = (await interaction.client.db.get(
		`${interaction.guildId}.GUILD.CONFESSION.panel`
	)) as DatabaseStructure.ConfessionSchema["panel"] | null;
	const panelMessage = currentPanel
		? await interaction.channel?.messages
				.fetch(currentPanel.messageId)
				.catch(() => null)
		: null;
	const panelDeleted = await panelMessage
		?.delete()
		.then(() => true)
		.catch(() => false);

	if (panelMessage && panelDeleted) {
		// Rebuilt from the database (a card cannot be copied as an embed).
		const panelPayload = await confessionPanelPayload(
			interaction.client,
			interaction.guild,
			allDataConfession,
			lang
		);

		interaction.client.func.method
			.channelSend(interaction.message, {
				...panelPayload.message,
				allowedMentions: { parse: [] }
			} as MessageReplyOptions)
			.then(async (msg) => {
				const messageId = msg.id;
				const channelId = msg.channelId;

				await msg.client.db.set(
					`${interaction.guildId}.GUILD.CONFESSION.panel`,
					{
						channelId,
						messageId
					}
				);
			})
			.catch((error) =>
				logger.err(`[Confession] Panel repost failed: ${error}`)
			);
	}

	const someinfo = await client.db.get(
		`${interaction.guildId}.GUILD.SERVER_LOGS.confession`
	);
	if (someinfo) {
		const channel =
			interaction.guild.channels.cache.get(someinfo) ||
			(await interaction.guild.channels
				.fetch(someinfo)
				.catch(() => null));
		if (!channel) {
			await client.db.delete(
				`${interaction.guildId}.GUILD.SERVER_LOGS.confession`
			);
			return;
		}

		await sendLogCard(
			await client.func.logChannel.getLogChannel(
				interaction.guild,
				"confession"
			),
			{
				kind: "info",
				emoji: interaction.client.iHorizon_Emojis.Pages,
				title: `${lang.confession_embed_logs_title}: ${code}`,
				description: name,
				rows: [
					new ActionRowBuilder<ButtonBuilder>().addComponents(
						new ButtonBuilder()
							.setStyle(ButtonStyle.Secondary)
							.setLabel(lang.userinfo_button_label)
							.setCustomId(
								`confessionauthor%${interaction.user.id}`
							)
					)
				]
			}
		);
	}

	return;
}
