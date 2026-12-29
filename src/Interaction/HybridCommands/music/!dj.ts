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
	ButtonStyle,
	ChatInputCommandInteraction,
	Client,
	ComponentType,
	ContainerBuilder,
	Message,
	RoleSelectMenuBuilder
} from "discord.js";
import { LanguageData } from "../../../../types/languageData.js";
import { SubCommand } from "../../../../types/command.js";
import { DatabaseStructure } from "../../../../types/database_structure.js";
import type { MusicDjAction } from "../../../core/modules/musicControls.js";

const TOGGLE_PREFIX = "musicdj-toggle-";
const ROLE_SELECT = "musicdj-role";

// The DJ actions, in panel order. Each maps 1:1 to a musicControls check
// (musicControls.ts › musicRights). Emojis are the pack's player icons.
const ACTION_KEYS: MusicDjAction[] = [
	"skip",
	"previous",
	"pause",
	"stop",
	"shuffle",
	"loop",
	"volume",
	"skipTo",
	"clear",
	"removeOthers"
];

export const subCommand: SubCommand = {
	run: async (
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData
	) => {
		if (
			!interaction.member ||
			!client.user ||
			!interaction.guild ||
			!interaction.channel
		)
			return;

		const key = `${interaction.guildId}.GUILD.MUSIC.dj`;
		const e = client.iHorizon_Emojis;
		const signature = await client.modules.uiCard.botSignature(
			client,
			interaction.guildId
		);
		const guildIcon = interaction.guild.iconURL({ size: 256 });

		const stored = (await client.db.get(
			key
		)) as DatabaseStructure.MusicDjSchema | null;

		let roleId: string | null = stored?.roleId ?? null;
		const actions: Record<MusicDjAction, boolean> = {
			skip: !!stored?.actions?.skip,
			previous: !!stored?.actions?.previous,
			pause: !!stored?.actions?.pause,
			stop: !!stored?.actions?.stop,
			shuffle: !!stored?.actions?.shuffle,
			loop: !!stored?.actions?.loop,
			volume: !!stored?.actions?.volume,
			skipTo: !!stored?.actions?.skipTo,
			clear: !!stored?.actions?.clear,
			removeOthers: !!stored?.actions?.removeOthers
		};

		const META: Record<MusicDjAction, { emoji: string; label: string }> = {
			skip: { emoji: e.Player_Next, label: lang.music_dj_action_skip },
			previous: {
				emoji: e.Player_Playlist,
				label: lang.music_dj_action_previous
			},
			pause: { emoji: e.Player_Pause, label: lang.music_dj_action_pause },
			stop: {
				emoji: e.AntiSpam_PlayerStop,
				label: lang.music_dj_action_stop
			},
			shuffle: {
				emoji: e.AntiSpam_Queue,
				label: lang.music_dj_action_shuffle
			},
			loop: { emoji: e.Player_Repeat, label: lang.music_dj_action_loop },
			volume: {
				emoji: e.AntiSpam_Headphone,
				label: lang.music_dj_action_volume
			},
			skipTo: {
				emoji: e.Player_Queue_Add,
				label: lang.music_dj_action_skipTo
			},
			clear: {
				emoji: e.AntiSpam_Trash,
				label: lang.music_dj_action_clear
			},
			removeOthers: {
				emoji: e.AntiSpam_Trash,
				label: lang.music_dj_action_removeOthers
			}
		};

		const roleSelect = new RoleSelectMenuBuilder()
			.setCustomId(ROLE_SELECT)
			.setPlaceholder(lang.music_dj_select_role)
			.setMinValues(0)
			.setMaxValues(1);
		if (roleId) roleSelect.setDefaultRoles([roleId]);

		const toggleButton = (action: MusicDjAction): ButtonBuilder =>
			new ButtonBuilder()
				.setCustomId(`${TOGGLE_PREFIX}${action}`)
				.setStyle(
					actions[action]
						? ButtonStyle.Success
						: ButtonStyle.Secondary
				)
				.setLabel(META[action].label)
				.setEmoji(META[action].emoji)
				// No role chosen yet ⇒ the toggles do nothing: set the role first.
				.setDisabled(!roleId);

		function render(ended = false): ContainerBuilder {
			const enabled = ACTION_KEYS.filter((a) => actions[a]);
			const container = client.modules.uiCard.buildCard({
				accent: roleId
					? client.modules.uiCard.ACCENT.success
					: client.modules.uiCard.ACCENT.warning,
				emoji: e.AntiSpam_Headphone,
				title: lang.music_dj_panel_title,
				description: lang.music_dj_panel_desc,
				thumbnail: guildIcon,
				fields: [
					{
						emoji: e.AntiSpam_Roles,
						label: lang.music_dj_field_role,
						value: roleId ? `<@&${roleId}>` : lang.music_dj_no_role
					},
					{
						emoji: e.AntiSpam_Play,
						label: lang.music_dj_field_allowed,
						value: enabled.length
							? enabled.map((a) => META[a].label).join(", ")
							: lang.music_dj_none
					}
				],
				signature
			});
			if (ended) return container;
			container.addActionRowComponents(
				new ActionRowBuilder<RoleSelectMenuBuilder>().addComponents(
					roleSelect
				)
			);
			for (let i = 0; i < ACTION_KEYS.length; i += 5) {
				container.addActionRowComponents(
					new ActionRowBuilder<ButtonBuilder>().addComponents(
						ACTION_KEYS.slice(i, i + 5).map((a) => toggleButton(a))
					)
				);
			}
			return container;
		}

		const message = await client.func.method.interactionSend(
			interaction,
			client.modules.uiCard.cardPayload(render()) as never
		);

		const persist = () =>
			client.db.set(key, {
				roleId,
				actions
			} satisfies DatabaseStructure.MusicDjSchema);

		const mine = (userId: string): boolean =>
			userId ===
			(interaction.member as { user?: { id?: string } })?.user?.id;

		const buttons = message.createMessageComponentCollector({
			componentType: ComponentType.Button,
			time: 240_000
		});
		const roles = message.createMessageComponentCollector({
			componentType: ComponentType.RoleSelect,
			time: 240_000
		});

		buttons.on("collect", async (i) => {
			if (!mine(i.user.id)) {
				await i.reply({
					content: lang.help_not_for_you,
					flags: [1 << 6]
				});
				return;
			}
			const action = i.customId.slice(
				TOGGLE_PREFIX.length
			) as MusicDjAction;
			if (!ACTION_KEYS.includes(action)) {
				await i.deferUpdate();
				return;
			}
			actions[action] = !actions[action];
			await persist();
			await i.update(
				client.modules.uiCard.cardPayload(render()) as never
			);
		});

		roles.on("collect", async (i) => {
			if (!mine(i.user.id)) {
				await i.reply({
					content: lang.help_not_for_you,
					flags: [1 << 6]
				});
				return;
			}
			roleId = i.values[0] ?? null;
			roleSelect.setDefaultRoles(roleId ? [roleId] : []);
			await persist();
			await i.update(
				client.modules.uiCard.cardPayload(render()) as never
			);
		});

		buttons.on("end", async () => {
			await message
				.edit(client.modules.uiCard.cardPayload(render(true)) as never)
				.catch(() => undefined);
		});
	}
};
