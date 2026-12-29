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

// iHorizon branded icon packs (AntiSpam_* and Backup_*): a brand-gradient
// (purple → magenta) rounded-square badge with a white line glyph, rendered to
// the application-emoji PNGs the bot syncs at boot (src/assets/emojis).
// Run with: `bun run tools/icons/gen-icons.ts`.
//
// Glyphs are from Lucide (https://lucide.dev), ISC licensed, vendored under
// tools/icons/glyphs/. Each is white-stroked on the badge, never recoloured.

import { Resvg } from "@resvg/resvg-js";
import { readFileSync, writeFileSync } from "node:fs";

const GLYPHS = `${import.meta.dir}/glyphs`;
const OUT = `${import.meta.dir}/../../src/assets/emojis`;

// iHorizon brand gradient (purple → magenta), taken from the bot's branded
// SVGs (e.g. src/assets/svg/infrastructureStatus.svg chartLine). Darker and
// richer than the old flat pink, so white glyphs stay legible.
const TOP = "#8b5cf6";
const BOTTOM = "#ff40c4";

// Emoji name (without the iHorizon_ prefix the loader strips) → Lucide glyph.
const ICONS: Record<string, string> = {
	AntiSpam_Power: "power",
	AntiSpam_Bot: "bot",
	AntiSpam_Gavel: "gavel",
	AntiSpam_Clock: "clock",
	AntiSpam_Trash: "trash-2",
	AntiSpam_Timer: "timer",
	AntiSpam_Gauge: "gauge",
	AntiSpam_Roles: "users",
	AntiSpam_Channels: "hash",
	AntiSpam_Check: "check",
	AntiSpam_Cross: "x",
	AntiSpam_Ban: "ban",
	AntiSpam_Kick: "user-minus",
	AntiSpam_Mute: "mic-off",
	AntiSpam_Chill: "leaf",
	AntiSpam_Guard: "shield",
	AntiSpam_Extreme: "flame",
	AntiSpam_Shield: "shield-alert",
	AntiSpam_Spam: "message-square-warning",
	AntiSpam_Mention: "at-sign",
	AntiSpam_Link: "link",
	AntiSpam_Invite: "user-plus",
	AntiSpam_Telegram: "send",
	AntiSpam_Refresh: "refresh-cw",
	AntiSpam_Back: "arrow-left",
	AntiSpam_Webhook: "webhook",
	AntiSpam_Settings: "settings",
	AntiSpam_Plus: "square-plus",
	AntiSpam_Edit: "square-pen",
	AntiSpam_Tag: "tag",
	AntiSpam_Minus: "square-minus",
	AntiSpam_Member: "user-round",
	AntiSpam_Unban: "user-round-check",
	AntiSpam_Crown: "crown",
	AntiSpam_Server: "server",
	AntiSpam_Folder: "folder",
	AntiSpam_Warn: "triangle-alert",
	AntiSpam_Schedule: "calendar-clock",
	AntiSpam_Sparkles: "sparkles",
	AntiSpam_Stats: "chart-column",
	AntiSpam_Voice: "volume-2",
	AntiSpam_Coin: "coins",
	AntiSpam_Wallet: "wallet",
	AntiSpam_Pause: "pause",
	AntiSpam_Play: "play",
	AntiSpam_Camera: "camera",
	AntiSpam_Pointer: "mouse-pointer-click",
	AntiSpam_Party: "party-popper",
	AntiSpam_Pin: "pin",
	AntiSpam_Lock: "lock",
	AntiSpam_Unlock: "lock-open",
	AntiSpam_Mic: "mic",
	AntiSpam_Music: "music",
	AntiSpam_Home: "house",
	AntiSpam_Eye: "eye",
	AntiSpam_EyeOff: "eye-off",
	AntiSpam_Chat: "message-square",
	AntiSpam_ChatOff: "message-square-off",
	AntiSpam_Globe: "globe",
	AntiSpam_Users: "users-round",
	AntiSpam_Transfer: "arrow-left-right",
	AntiSpam_Trust: "shield-check",
	AntiSpam_Untrust: "shield-x",
	AntiSpam_Heart: "heart",
	AntiSpam_Import: "download",
	AntiSpam_Image: "image",
	AntiSpam_Palette: "palette",
	AntiSpam_Save: "save",
	AntiSpam_Transcript: "scroll-text",
	AntiSpam_Paper: "file-text",
	AntiSpam_Pages: "files",
	AntiSpam_Search: "search",
	AntiSpam_Docs: "book-open",
	AntiSpam_Queue: "list-music",
	AntiSpam_Headphone: "headphones",
	AntiSpam_PlayerStop: "circle-stop",
	AntiSpam_Bell: "bell",
	AntiSpam_Lightbulb: "lightbulb",
	AntiSpam_Bug: "bug",
	AntiSpam_Trophy: "trophy",
	AntiSpam_Ticket: "ticket",
	AntiSpam_Star: "star",
	AntiSpam_Smile: "smile",
	AntiSpam_Wrench: "wrench",

	// Backup pack: the /backup embeds show these next to the AntiSpam icons, so
	// they use the same gradient badge and glyph treatment (they used to be a
	// mismatched hand-drawn set).
	Backup_Main: "database",
	Backup_Restore: "rotate-ccw",
	Backup_Delete: "trash-2",
	Backup_Done: "check",
	Backup_Schedule: "calendar-clock",
	Backup_Settings: "settings",
	Backup_Perms: "key-round",
	Backup_Roles: "tags",
	Backup_Members: "users-round",
	Backup_Channels: "hash",
	Backup_Messages: "message-square",
	Backup_Events: "calendar-days",
	Backup_Emojis: "smile",
	Backup_Stickers: "sticker",
	Backup_Bans: "ban",
	Backup_Automod: "bot"
};

/** The inner markup of a Lucide 24×24 SVG (its paths/shapes). */
function glyphInner(svg: string): string {
	const open = svg.indexOf(">", svg.indexOf("<svg")) + 1;
	return svg.slice(open, svg.lastIndexOf("</svg>")).trim();
}

/** The badge: 128×128, pink gradient squircle, white glyph centred. */
function badge(inner: string): string {
	return `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="0.35" y2="1">
    <stop offset="0" stop-color="${TOP}"/><stop offset="1" stop-color="${BOTTOM}"/>
  </linearGradient></defs>
  <rect x="6" y="6" width="116" height="116" rx="32" fill="url(#bg)"/>
  <g transform="translate(31,31) scale(2.75)" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <g stroke="#17082b" stroke-opacity="0.4" stroke-width="3.9">${inner}</g>
    <g stroke="#ffffff" stroke-width="2.9">${inner}</g>
  </g>
</svg>`;
}

let count = 0;
for (const [name, glyph] of Object.entries(ICONS)) {
	const svg = badge(
		glyphInner(readFileSync(`${GLYPHS}/${glyph}.svg`, "utf8"))
	);
	const png = new Resvg(svg, { fitTo: { mode: "width", value: 128 } })
		.render()
		.asPng();
	writeFileSync(`${OUT}/iHorizon_${name}.png`, png);
	count++;
}
console.log(`Rendered ${count} icons into ${OUT}`);
