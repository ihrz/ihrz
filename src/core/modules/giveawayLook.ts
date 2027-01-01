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

// What a giveaway's message looks like, always built from its data: when it
// starts, at each entry, at the end and after a reroll. The server chooses
// between iHorizon's embed (default), its own saved embeds and iHorizon's
// Components V2 card (`GUILD.GIVEAWAY_CONFIG`: `/gw config` and the dashboard).

import {
	ActionRowBuilder,
	APIEmbed,
	ButtonBuilder,
	ButtonStyle,
	Client,
	ColorResolvable,
	ContainerBuilder,
	EmbedBuilder,
	Guild,
	MediaGalleryBuilder,
	MediaGalleryItemBuilder,
	MessageFlags,
	parseEmoji,
	resolveColor,
	SectionBuilder,
	SeparatorBuilder,
	SeparatorSpacingSize,
	TextDisplayBuilder,
	ThumbnailBuilder,
	time
} from "discord.js";

import { DatabaseStructure } from "../../../types/database_structure.js";
import {
	Giveaway,
	GiveawayImageFile,
	GiveawayRequirementBody
} from "../../../types/giveaways.js";
import { LanguageData } from "../../../types/languageData.js";
import { metasTable } from "../database/tables.js";
import { mapEmbedText, readSavedEmbed } from "../functions/embedHelper.js";
import { fetchPublicImage, sniffImageType } from "../svg/remoteImage.js";
import { botSignature, fieldLines } from "./uiCard.js";

export type GiveawayLook = DatabaseStructure.GiveawayConfigSchema;
export type GiveawayStyle = NonNullable<GiveawayLook["style"]>;
export type GiveawayPhase = "running" | "ended" | "rerolled";

export const GIVEAWAY_STYLES = [
	"embed",
	"custom",
	"card"
] as const satisfies readonly GiveawayStyle[];

/** Variables of the server's own embeds. Mentions and dates only show in a description or a field. */
export const GIVEAWAY_VARS = [
	"{prize}",
	"{winnerCount}",
	"{winners}",
	"{entryCount}",
	"{endsIn}",
	"{endsAt}",
	"{hostMention}",
	"{hostUsername}",
	"{requirement}",
	"{guildName}",
	"{memberCount}"
] as const;

/** Custom ids of the buttons under a giveaway (`giveawaysManager.ts`). */
export const GIVEAWAY_BUTTON = {
	enter: "confirm-entry-giveaway",
	entries: "giveaway-list-entries"
} as const;

export interface GiveawayView {
	giveaway: Pick<
		Giveaway,
		| "prize"
		| "hostedBy"
		| "winnerCount"
		| "expireIn"
		| "embedImageURL"
		| "requirement"
		| "look"
	>;
	phase: GiveawayPhase;
	entryCount: number;
	/** User ids, empty while it runs or when nobody could win. */
	winners: string[];
}

export interface GiveawayStyleOptions {
	embedColor: string;
	embedColorEnd: string;
	reaction: string;
}

export interface GiveawayMessage {
	payload: {
		embeds?: (APIEmbed | EmbedBuilder)[];
		components: (ActionRowBuilder<ButtonBuilder> | ContainerBuilder)[];
		flags?: readonly [MessageFlags.IsComponentsV2];
		allowedMentions: { parse: [] };
	};
	/** iHorizon's embed shows `attachment://footer_icon.png`: a new message needs that file. */
	footerIcon: boolean;
}

/** The server's settings, defaults filled in. The codes are kept whatever the style, for whoever comes back to it. */
export function normalizeLook(
	config: GiveawayLook | null | undefined
): GiveawayLook & { style: GiveawayStyle } {
	return {
		style: GIVEAWAY_STYLES.find((s) => s === config?.style) ?? "embed",
		runningEmbedId: config?.runningEmbedId || null,
		endedEmbedId: config?.endedEmbedId || null
	};
}

export async function readGiveawayLook(
	client: Client,
	guildId: string
): Promise<GiveawayLook & { style: GiveawayStyle }> {
	return normalizeLook(
		(await client.db.get(
			`${guildId}.GUILD.GIVEAWAY_CONFIG`
		)) as GiveawayLook | null
	);
}

/**
 * The description of iHorizon's embed while the giveaway runs, built from its
 * data (never by editing the text already posted: that broke on French
 * typography, and on a server that had changed language).
 */
export function renderGiveawayDescription(
	lang: LanguageData,
	giveaway: {
		expireIn: Date | string | number;
		hostedBy: string;
		winnerCount: number;
	},
	entries: number
): string {
	const end = new Date(giveaway.expireIn);
	return lang.event_gw_embed_desc
		.replace("${end_string}", time(end, "R"))
		.replace("${end_string2}", time(end, "D"))
		.replace("${winners_amount}", String(giveaway.winnerCount))
		.replace("${hostedBy}", String(giveaway.hostedBy))
		.replace("${entries}", String(entries));
}

export function requirementText(
	lang: LanguageData,
	requirement: GiveawayRequirementBody | null | undefined
): string {
	const value = requirement?.value ?? "";
	switch (requirement?.type) {
		case "invites":
			return `${lang.gw_go_req_invites} : ${value}`;
		case "messages":
			return `${lang.gw_go_req_messages} : ${value}`;
		case "roles":
			return `<@&${value}>`;
		default:
			return lang.gw_go_req_none;
	}
}

const mentions = (ids: string[], separator = ", "): string =>
	ids.map((id) => `<@${id}>`).join(separator);

/** Every `{variable}` in one pass: a prize named "{winners}" stays as written. */
export function fillGiveawayText(
	text: string,
	values: Record<string, string>
): string {
	return text.replace(/\{(\w+)\}/g, (whole, name: string) =>
		Object.hasOwn(values, name) ? values[name] : whole
	);
}

export function giveawayValues(
	lang: LanguageData,
	guild: Pick<Guild, "name" | "memberCount">,
	view: GiveawayView,
	hostUsername: string
): Record<string, string> {
	const { giveaway } = view;
	const end = new Date(giveaway.expireIn);
	return {
		prize: giveaway.prize,
		winnerCount: String(giveaway.winnerCount),
		winners: mentions(view.winners) || lang.var_none,
		entryCount: String(view.entryCount),
		endsIn: time(end, "R"),
		endsAt: time(end, "f"),
		hostMention: `<@${giveaway.hostedBy}>`,
		hostUsername,
		requirement: requirementText(lang, giveaway.requirement),
		guildName: guild.name,
		memberCount: String(guild.memberCount)
	};
}

// --- Buttons -------------------------------------------------------------------

const row = (...buttons: ButtonBuilder[]) =>
	new ActionRowBuilder<ButtonBuilder>().addComponents(...buttons);

const entriesButton = (lang: LanguageData) =>
	new ButtonBuilder()
		.setCustomId(GIVEAWAY_BUTTON.entries)
		.setLabel(lang.event_gw_entries_button_title)
		.setStyle(ButtonStyle.Secondary);

/** `count`: shown on the button, so a server's own embed may leave it out. */
function enterButton(
	options: GiveawayStyleOptions,
	count: number | null
): ButtonBuilder {
	const button = new ButtonBuilder()
		.setCustomId(GIVEAWAY_BUTTON.enter)
		.setEmoji(options.reaction)
		.setStyle(ButtonStyle.Primary);
	return count === null ? button : button.setLabel(String(count));
}

function buttons(
	lang: LanguageData,
	view: GiveawayView,
	options: GiveawayStyleOptions
): ActionRowBuilder<ButtonBuilder> {
	if (view.phase === "running")
		return row(enterButton(options, view.entryCount), entriesButton(lang));
	return row(
		new ButtonBuilder()
			.setCustomId("giveaway-over")
			.setEmoji(options.reaction)
			.setLabel(lang.event_gw_finnish_button_title)
			.setStyle(ButtonStyle.Secondary)
			.setDisabled(true),
		entriesButton(lang)
	);
}

// --- iHorizon's embed ------------------------------------------------------------

function nativeDescription(lang: LanguageData, view: GiveawayView): string {
	const { giveaway } = view;
	if (view.phase === "running")
		return renderGiveawayDescription(lang, giveaway, view.entryCount);

	const end = new Date(giveaway.expireIn);
	const winners = mentions(view.winners, ",");
	if (view.phase === "ended")
		return lang.event_gw_ended_embed_desc
			.replace("${time1}", time(end, "R"))
			.replace("${time2}", time(end, "D"))
			.replace("${hostedBy}", giveaway.hostedBy)
			.replace("${entrieCount}", String(view.entryCount))
			.replace("${winners}", winners || lang.setjoinroles_var_none);
	return lang.event_gw_ended_word
		.replace("${winners}", winners || lang.setjoinroles_var_none)
		.replace("${ended}", time(end, "R"))
		.replace("${time2}", time(end, "D"))
		.replace("${hostedBy}", giveaway.hostedBy)
		.replace("${entries}", String(view.entryCount));
}

async function nativeMessage(
	client: Client,
	guild: Guild,
	lang: LanguageData,
	view: GiveawayView,
	options: GiveawayStyleOptions
): Promise<GiveawayMessage> {
	const running = view.phase === "running";
	const embed = new EmbedBuilder()
		.setColor(
			(running
				? options.embedColor
				: options.embedColorEnd) as ColorResolvable
		)
		.setTitle(view.giveaway.prize || null)
		.setDescription(nativeDescription(lang, view))
		.setImage(view.giveaway.embedImageURL)
		.setTimestamp(running ? new Date(view.giveaway.expireIn) : new Date())
		.setFooter(await client.func.displayBotName.footerBuilder(guild.id));

	return {
		payload: {
			embeds: [embed],
			components: [
				running
					? row(enterButton(options, null), entriesButton(lang))
					: row(
							new ButtonBuilder()
								.setLabel(lang.event_gw_finnish_button_title)
								.setURL(
									"https://media.tenor.com/uO4u0ib3oK0AAAAC/done-and-done-spongebob.gif"
								)
								.setStyle(ButtonStyle.Link)
						)
			],
			allowedMentions: { parse: [] }
		},
		footerIcon: true
	};
}

// --- The server's own embeds --------------------------------------------------------

/** Null when no embed is chosen for this phase, or when it was deleted since. */
async function customMessage(
	client: Client,
	guild: Guild,
	lang: LanguageData,
	view: GiveawayView,
	options: GiveawayStyleOptions
): Promise<GiveawayMessage | null> {
	const { giveaway } = view;
	const code =
		view.phase === "running"
			? giveaway.look?.runningEmbedId
			: giveaway.look?.endedEmbedId;
	const saved = code
		? await readSavedEmbed(code, (key) => metasTable.get(key))
		: null;
	if (!saved) return null;

	const host = JSON.stringify(saved.embedSource).includes("{hostUsername}")
		? await client.users.fetch(giveaway.hostedBy).catch(() => null)
		: null;
	const values = giveawayValues(
		lang,
		guild,
		view,
		host?.username ?? giveaway.hostedBy
	);
	const embed = mapEmbedText(saved.embedSource, (text) =>
		fillGiveawayText(text, values)
	);
	// The image chosen for this giveaway goes before the embed's own.
	if (giveaway.embedImageURL) embed.image = { url: giveaway.embedImageURL };

	return {
		payload: {
			embeds: [embed],
			components: [buttons(lang, view, options)],
			allowedMentions: { parse: [] }
		},
		footerIcon: false
	};
}

// --- iHorizon's card --------------------------------------------------------------------

function emojiUrl(emoji: string | undefined): string | null {
	const parsed = emoji ? parseEmoji(emoji) : null;
	return parsed?.id
		? `${client.version.discord.cdnUrl}/emojis/${parsed.id}.${parsed.animated ? "gif" : "png"}?size=128`
		: null;
}

async function cardMessage(
	client: Client,
	guild: Guild,
	lang: LanguageData,
	view: GiveawayView,
	options: GiveawayStyleOptions
): Promise<GiveawayMessage> {
	const { giveaway, phase } = view;
	const emojis = client.iHorizon_Emojis;
	const running = phase === "running";
	const end = new Date(giveaway.expireIn);
	const text = (content: string) =>
		new TextDisplayBuilder().setContent(content.slice(0, 3900));
	const line = (spacing: SeparatorSpacingSize) =>
		new SeparatorBuilder().setSpacing(spacing);

	const container = new ContainerBuilder().setAccentColor(
		resolveColor(
			(running
				? options.embedColor
				: options.embedColorEnd) as ColorResolvable
		)
	);

	const head = text(
		[
			`## ${giveaway.prize}`,
			(running ? lang.gw_card_running : lang.gw_card_over).replace(
				"${host}",
				`<@${giveaway.hostedBy}>`
			)
		].join("\n")
	);
	const tada = emojiUrl(emojis.Rainbow_Tada);
	if (tada)
		container.addSectionComponents(
			new SectionBuilder()
				.addTextDisplayComponents(head)
				.setThumbnailAccessory(new ThumbnailBuilder().setURL(tada))
		);
	else container.addTextDisplayComponents(head);

	if (giveaway.embedImageURL)
		container.addMediaGalleryComponents(
			new MediaGalleryBuilder().addItems(
				new MediaGalleryItemBuilder().setURL(giveaway.embedImageURL)
			)
		);

	if (!running)
		container
			.addSeparatorComponents(line(SeparatorSpacingSize.Large))
			.addTextDisplayComponents(
				text(
					`### ${emojis.AntiSpam_Crown} ${lang.gw_go_opt_winners}\n${mentions(view.winners) || lang.event_gw_finnish_cannot_msg}`
				)
			);

	container
		.addSeparatorComponents(line(SeparatorSpacingSize.Large))
		.addTextDisplayComponents(
			text(
				fieldLines([
					{
						emoji: emojis.AntiSpam_Timer,
						label: running ? lang.gw_card_ends : lang.gw_card_ended,
						value: `${time(end, "R")} (${time(end, "f")})`
					},
					running && {
						emoji: emojis.AntiSpam_Crown,
						label: lang.gw_go_opt_winners,
						value: String(giveaway.winnerCount)
					},
					{
						emoji: emojis.Ticket,
						label: lang.event_gw_entries_words,
						value: String(view.entryCount)
					},
					running &&
						(giveaway.requirement?.type ?? "none") !== "none" && {
							emoji: emojis.AntiSpam_Shield,
							label: lang.gw_go_opt_requirement,
							value: requirementText(lang, giveaway.requirement)
						}
				])
			)
		)
		.addSeparatorComponents(line(SeparatorSpacingSize.Small))
		.addActionRowComponents(buttons(lang, view, options))
		.addTextDisplayComponents(
			text(
				`-# ${[await botSignature(client, guild.id), running && lang.gw_card_hint].filter(Boolean).join(" · ")}`
			)
		);

	return {
		payload: {
			components: [container],
			flags: [MessageFlags.IsComponentsV2],
			allowedMentions: { parse: [] }
		},
		footerIcon: false
	};
}

/** The message of a giveaway, to send or to edit (an edit keeps the files already there). */
export async function renderGiveaway(
	client: Client,
	guild: Guild,
	lang: LanguageData,
	view: GiveawayView,
	options: GiveawayStyleOptions
): Promise<GiveawayMessage> {
	const { style } = normalizeLook(view.giveaway.look);
	if (style === "card")
		return cardMessage(client, guild, lang, view, options);
	return (
		(style === "custom" &&
			(await customMessage(client, guild, lang, view, options))) ||
		nativeMessage(client, guild, lang, view, options)
	);
}

// --- Images sent as files ------------------------------------------------------------------

/** What the bot downloads at most for an image (`fetchPublicImage`). */
export const GIVEAWAY_IMAGE_MAX_BYTES = 8 * 1024 * 1024;

const IMAGE_EXTENSIONS: Record<string, string> = {
	"image/png": "png",
	"image/jpeg": "jpg",
	"image/gif": "gif",
	"image/webp": "webp"
};

/**
 * An image uploaded in a modal, downloaded at once: its Discord link expires,
 * so the file itself is posted with the giveaway. Null when it isn't an image
 * Discord shows in an embed, or is too big. Discord's `contentType` only saves
 * a download: the bytes decide, a renamed file is refused.
 */
export async function readUploadedImage(file: {
	url: string;
	size: number;
	contentType: string | null;
}): Promise<GiveawayImageFile | null> {
	const declared = (file.contentType ?? "").split(";")[0].trim();
	if (!IMAGE_EXTENSIONS[declared] || file.size > GIVEAWAY_IMAGE_MAX_BYTES)
		return null;
	const attachment = await fetchPublicImage(file.url);
	const extension =
		attachment && IMAGE_EXTENSIONS[sniffImageType(attachment) ?? ""];
	return extension ? { attachment, name: `giveaway.${extension}` } : null;
}

export const isUploadedImage = (url: string | null | undefined): boolean =>
	!!url?.startsWith("attachment://");
