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
	AttachmentBuilder,
	ButtonBuilder,
	ButtonStyle,
	ChatInputCommandInteraction,
	Client,
	ContainerBuilder,
	MediaGalleryBuilder,
	MediaGalleryItemBuilder,
	MessageFlags,
	SeparatorBuilder,
	SeparatorSpacingSize,
	TextDisplayBuilder,
	escapeMarkdown
} from "discord.js";
import { LanguageData } from "../../../../types/languageData.js";

import { SavedMembersAuthRestore } from "../../../core/functions/authRestoreHelper.js";
import { discordLocales } from "../../../core/locales.js";

import { SubCommand } from "../../../../types/command.js";
import { authRestoreTable } from "../../../Events/client/ready.js";

const PER_PAGE = 8;
const IMAGE = "authrestore.png";

type Tab = "overview" | "members" | "stats";

const text = (content: string) => new TextDisplayBuilder().setContent(content);
const stamp = (ms: number, style: "D" | "R") =>
	`<t:${Math.floor(ms / 1000)}:${style}>`;

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached">,
		lang: LanguageData
	) => {
		if (
			!interaction.member ||
			!client.user ||
			!interaction.user ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const secretCode = interaction.options.getString("key")!;
		const Data =
			await client.func.authRestoreHelper.getGuildDataPerSecretCode(
				secretCode
			);
		const AllUsersData = (await authRestoreTable.get(
			"saved_users"
		)) as SavedMembersAuthRestore;

		if (!Data || !Data.id || !Data.data.members)
			return client.func.method.interactionSend(interaction, {
				content: lang.rc_key_doesnt_exist
					.replace(
						"${emoji_No}",
						client.iHorizon_Emojis.AntiSpam_Cross
					)
					.replace("${secretCode}", secretCode),
				flags: [1 << 6]
			});

		await client.func.authRestoreHelper.securityCodeUpdate({
			guildId: Data.id,
			apiToken: client.config.api.apiToken,
			secretCode
		});

		const emojis = client.iHorizon_Emojis;
		const config = Data.data.config;
		// The key may be the one of another server: its own roles and members.
		const restoreGuild = client.guilds.cache.get(Data.id) ?? null;
		const guildName = restoreGuild?.name ?? Data.id;
		const members = (AllUsersData || [])
			.filter((x) => Data.data.members.includes(x.id))
			.sort(
				(a, b) =>
					(b.registerTimestamp || 0) - (a.registerTimestamp || 0)
			);
		const hereCount = members.filter((m) =>
			(restoreGuild ?? interaction.guild).members.cache.has(m.id)
		).length;
		const role = restoreGuild?.roles.cache.get(config.roleId);
		const roleText =
			Data.id === interaction.guildId && role
				? role.toString()
				: role
					? `**@${escapeMarkdown(role.name)}**`
					: `\`${config.roleId}\``;
		const last = members[0]?.registerTimestamp;
		const pages = Math.max(1, Math.ceil(members.length / PER_PAGE));
		const signature = await client.modules.uiCard.botSignature(
			client,
			interaction.guildId
		);

		let tab: Tab = "overview";
		let page = 0;
		// Drawn the first time the statistics are opened; null: it failed.
		let image: Buffer | null | undefined;

		const drawImage = async (): Promise<Buffer | null> => {
			const iconURL = restoreGuild?.iconURL({
				size: 256,
				extension: "png"
			});
			return client.modules.authRestoreImage
				.renderAuthRestoreImage({
					guildName,
					guildIcon: iconURL
						? await client.modules.statsPage.fetchAvatar(iconURL)
						: null,
					roleName: role?.name ?? null,
					authorName: config.author.username,
					createdAt: config.createDate || 0,
					members,
					hereCount,
					keyUses: config.securityCodeUsed || 0,
					now: Date.now(),
					locale: lang.stats_locale,
					flags: discordLocales,
					lang
				})
				.catch((err) => {
					logger.err(err as Error);
					return null;
				});
		};

		const tabRow = () =>
			new ActionRowBuilder<ButtonBuilder>().addComponents(
				(
					[
						[
							"overview",
							lang.rc_card_tab_overview,
							emojis.AuthRestore_Shield
						],
						[
							"members",
							`${lang.rc_card_tab_members} (${members.length})`,
							emojis.AuthRestore_Members
						],
						[
							"stats",
							lang.rc_card_tab_stats,
							emojis.AuthRestore_Stats
						]
					] as const
				).map(([id, label, emoji]) => {
					const button = new ButtonBuilder()
						.setCustomId(`ar_tab_${id}`)
						.setLabel(label)
						.setStyle(
							tab === id
								? ButtonStyle.Primary
								: ButtonStyle.Secondary
						);
					if (emoji) button.setEmoji(emoji);
					return button;
				})
			);

		const overview = () =>
			[
				`${emojis.AuthRestore_Verified} ${lang.rc_card_role.replace("${role}", roleText)}`,
				`${emojis.AuthRestore_Members} ${lang.rc_card_members.replace("${memberCount}", String(members.length)).replace("${hereCount}", String(hereCount))}`,
				`${emojis.AuthRestore_Key} ${lang.rc_card_key_uses.replace("${useCount}", String(config.securityCodeUsed || 0))}`,
				`${emojis.AntiSpam_Timer} ${lang.rc_card_created.replace("${date}", stamp(config.createDate || 0, "D")).replace("${author}", `<@${config.author.id}>`)}`,
				`${emojis.AuthRestore_Sparkles} ${lang.rc_card_last.replace("${date}", last ? stamp(last, "R") : lang.var_none)}`,
				"",
				`-# ${emojis.AuthRestore_Lock} ${lang.rc_card_key_note}`
			].join("\n");

		const memberPage = () => {
			if (!members.length) return lang.rc_card_members_empty;
			return members
				.slice(page * PER_PAGE, (page + 1) * PER_PAGE)
				.map((member, i) => {
					const flag =
						discordLocales[member.locale] ||
						emojis.AuthRestore_Globe;
					const verified = member.registerTimestamp
						? ` · ${lang.rc_card_member_verified.replace("${date}", stamp(member.registerTimestamp, "R"))}`
						: "";
					return `**${page * PER_PAGE + i + 1}.** <@${member.id}> · ${flag} \`${member.locale}\`\n-# ${escapeMarkdown(member.username)}${verified}`;
				})
				.join("\n");
		};

		const card = (interactive: boolean): ContainerBuilder => {
			const container = new ContainerBuilder()
				.setAccentColor(
					client.func.authRestoreHelper.AUTHRESTORE_ACCENT
				)
				.addTextDisplayComponents(
					text(
						`## ${emojis.AuthRestore_Shield} ${lang.rc_card_title}\n-# ${escapeMarkdown(guildName)}`
					)
				);
			if (interactive) container.addActionRowComponents(tabRow());
			container.addSeparatorComponents(
				new SeparatorBuilder().setSpacing(SeparatorSpacingSize.Large)
			);

			if (tab === "overview")
				container.addTextDisplayComponents(text(overview()));
			if (tab === "members") {
				container.addTextDisplayComponents(text(memberPage()));
				if (interactive && pages > 1) {
					container.addActionRowComponents(
						new ActionRowBuilder<ButtonBuilder>().addComponents(
							new ButtonBuilder()
								.setCustomId("ar_prev")
								.setLabel(lang.var_previous)
								.setStyle(ButtonStyle.Secondary)
								.setDisabled(page === 0),
							new ButtonBuilder()
								.setCustomId("ar_page")
								.setLabel(
									client.modules.uiCard.pageLabel(
										lang,
										page,
										pages
									)
								)
								.setStyle(ButtonStyle.Secondary)
								.setDisabled(true),
							new ButtonBuilder()
								.setCustomId("ar_next")
								.setLabel(lang.var_next)
								.setStyle(ButtonStyle.Secondary)
								.setDisabled(page >= pages - 1)
						)
					);
				}
			}
			if (tab === "stats") {
				if (image) {
					container.addMediaGalleryComponents(
						new MediaGalleryBuilder().addItems(
							new MediaGalleryItemBuilder().setURL(
								`attachment://${IMAGE}`
							)
						)
					);
				} else {
					container.addTextDisplayComponents(
						text(
							`${emojis.AuthRestore_Cross} ${lang.rc_card_stats_failed}`
						)
					);
				}
			}

			return container
				.addSeparatorComponents(new SeparatorBuilder())
				.addTextDisplayComponents(text(`-# ${signature}`));
		};

		// The image goes with the statistics tab only: leaving it removes it.
		const render = (interactive: boolean) => ({
			components: [card(interactive)],
			flags: [MessageFlags.IsComponentsV2] as const,
			allowedMentions: { parse: [] },
			files:
				tab === "stats" && image
					? [new AttachmentBuilder(image, { name: IMAGE })]
					: [],
			attachments: []
		});

		const message = await client.func.method.interactionSend(interaction, {
			...render(true),
			withResponse: true
		} as never);

		const collector = message.createMessageComponentCollector({
			time: 60_000 * 15
		});

		collector.on("collect", async (i) => {
			if (i.user.id !== interaction.user.id) return;
			await i.deferUpdate();

			if (i.customId.startsWith("ar_tab_")) {
				tab = i.customId.slice("ar_tab_".length) as Tab;
				page = 0;
			} else if (i.customId === "ar_next") {
				page = Math.min(page + 1, pages - 1);
			} else if (i.customId === "ar_prev") {
				page = Math.max(page - 1, 0);
			}
			if (tab === "stats" && image === undefined)
				image = await drawImage();

			// An ephemeral reply is only editable through the interaction.
			await interaction
				.editReply(render(true) as never)
				.catch(() => undefined);
		});

		collector.on("end", async () => {
			const { files, attachments, ...still } = render(false);
			void files;
			void attachments;
			await interaction.editReply(still as never).catch(() => undefined);
		});
	}
};
