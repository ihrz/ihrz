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

// The statistics image of /authrestore get: its own layout (header, four
// figures, the 30-day chart, languages, latest verifications) in the sky blue
// of the AuthRestore cards. Every user string (server, role, usernames) goes
// through svgKit.text; icons are drawn paths.

import svg2png from "../functions/svg2png.js";
import { image, measure, text } from "../functions/svgKit.js";
import { LanguageData } from "../../../types/languageData.js";

const DAY = 24 * 60 * 60 * 1000;
export const AUTHRESTORE_IMAGE_DAYS = 30;

const W = 1200;
const PAD = 48;
const C = {
	page: "#0b1020",
	card: "#ffffff",
	line: "#ffffff",
	text: "#f4f6fb",
	muted: "#9aa3b5",
	faint: "#5f6880",
	accent: "#7cb7ff",
	accentDeep: "#5865f2",
	violet: "#a78bfa",
	up: "#57f287",
	down: "#ed4245"
};
const AVATAR_COLORS = [
	"#7cb7ff",
	"#a78bfa",
	"#f472b6",
	"#34d399",
	"#fbbf24",
	"#60a5fa",
	"#fb7185"
];

export interface AuthRestoreImageMember {
	username: string;
	locale: string;
	registerTimestamp: number;
}

export interface AuthRestoreImageData {
	guildName: string;
	guildIcon: Buffer | null;
	roleName: string | null;
	authorName: string;
	createdAt: number;
	/** Every verified member, any order. */
	members: AuthRestoreImageMember[];
	hereCount: number;
	keyUses: number;
	now: number;
	/** BCP 47 locale of the server's language (`lang.stats_locale`). */
	locale: string;
	/** Discord locale -> flag emoji (`discordLocales`). */
	flags: Record<string, string>;
	lang: LanguageData;
}

/* ---------------------------------------------------------------- icons */

// 24 x 24 outline icons, drawn in the accent colour.
const ICONS = {
	members:
		'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5"/><circle cx="17" cy="9" r="2.6"/><path d="M15.8 13.7c3 .2 5.7 2.6 5.7 6.3"/>',
	calendar:
		'<rect x="3" y="4.5" width="18" height="16" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
	server: '<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5h4v5"/>',
	key: '<circle cx="8" cy="15" r="4.5"/><path d="M11.2 11.8 20 3m-4 4 3 3m-5.5-.5 2 2"/>',
	chart: '<path d="M3 20h18"/><path d="M5 16l4.5-5 4 3L20 6"/>',
	globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3Z"/>',
	check: '<circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.7 2.7L16.2 9.5"/>',
	shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6Z"/><path d="m9 12 2.2 2.2L15.3 10"/>'
};

function icon(
	name: keyof typeof ICONS,
	x: number,
	y: number,
	size: number,
	color = C.accent
): string {
	const scale = size / 24;
	return `<g transform="translate(${x} ${y}) scale(${scale})" fill="none" stroke="${color}" stroke-width="${(2 / scale).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</g>`;
}

/** A tinted round tile with an icon, for section and figure titles. */
function badge(
	name: keyof typeof ICONS,
	x: number,
	y: number,
	size = 36
): string {
	return `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${size * 0.32}" fill="${C.accent}" fill-opacity="0.14"/>${icon(name, x + size * 0.22, y + size * 0.22, size * 0.56)}`;
}

function panel(x: number, y: number, w: number, h: number): string {
	return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="${C.card}" fill-opacity="0.035" stroke="${C.line}" stroke-opacity="0.08"/>`;
}

/* ---------------------------------------------------------- data helpers */

export interface AuthRestoreDays {
	/** Start of the first day (local midnight of the bot). */
	start: number;
	perDay: number[];
	/** Verifications in the 30 days before `start`. */
	previous: number;
}

export function verificationsPerDay(
	timestamps: number[],
	now: number,
	days = AUTHRESTORE_IMAGE_DAYS
): AuthRestoreDays {
	const today = new Date(now);
	today.setHours(0, 0, 0, 0);
	const start = today.getTime() - (days - 1) * DAY;
	const perDay = new Array<number>(days).fill(0);
	let previous = 0;
	for (const at of timestamps) {
		if (!at) continue;
		const index = Math.floor((at - start) / DAY);
		if (index >= 0 && index < days) perDay[index]++;
		else if (index < 0 && index >= -days) previous++;
	}
	return { start, perDay, previous };
}

/** The top of the chart: a round value whose quarters are whole numbers. */
export function chartMax(peak: number): number {
	if (peak <= 4) return 4;
	const quarter = peak / 4;
	const power = Math.pow(10, Math.floor(Math.log10(quarter)));
	for (const k of [1, 2, 2.5, 5, 10]) {
		const step = Math.max(1, power * k);
		if (Number.isInteger(step) && step >= quarter) return step * 4;
	}
	return Math.ceil(quarter) * 4;
}

/**
 * A smooth path through the points that never goes past them (monotone
 * cubic, Fritsch-Carlson): a quiet day never dips below zero.
 */
export function monotonePath(points: [number, number][]): string {
	const n = points.length;
	if (!n) return "";
	if (n === 1) return `M${points[0][0]} ${points[0][1]}`;
	const dx: number[] = [];
	const m: number[] = [];
	for (let i = 0; i < n - 1; i++) {
		dx.push(points[i + 1][0] - points[i][0]);
		m.push((points[i + 1][1] - points[i][1]) / dx[i]);
	}
	const t = new Array<number>(n);
	t[0] = m[0];
	t[n - 1] = m[n - 2];
	for (let i = 1; i < n - 1; i++)
		t[i] = m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2;
	for (let i = 0; i < n - 1; i++) {
		if (m[i] === 0) {
			t[i] = 0;
			t[i + 1] = 0;
			continue;
		}
		const a = t[i] / m[i];
		const b = t[i + 1] / m[i];
		const s = a * a + b * b;
		if (s > 9) {
			const tau = 3 / Math.sqrt(s);
			t[i] = tau * a * m[i];
			t[i + 1] = tau * b * m[i];
		}
	}
	const f = (v: number) => v.toFixed(1);
	let d = `M${f(points[0][0])} ${f(points[0][1])}`;
	for (let i = 0; i < n - 1; i++) {
		const [x0, y0] = points[i];
		const [x1, y1] = points[i + 1];
		const h = dx[i] / 3;
		d += ` C${f(x0 + h)} ${f(y0 + t[i] * h)} ${f(x1 - h)} ${f(y1 - t[i + 1] * h)} ${f(x1)} ${f(y1)}`;
	}
	return d;
}

function relative(locale: string, at: number, now: number): string {
	const format = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
	const seconds = (at - now) / 1000;
	const abs = Math.abs(seconds);
	if (abs < 3600) return format.format(Math.round(seconds / 60), "minute");
	if (abs < 86400) return format.format(Math.round(seconds / 3600), "hour");
	if (abs < 86400 * 30)
		return format.format(Math.round(seconds / 86400), "day");
	if (abs < 86400 * 365)
		return format.format(Math.round(seconds / (86400 * 30)), "month");
	return format.format(Math.round(seconds / (86400 * 365)), "year");
}

/** "Français", "Anglais américain": the language's name in the server's language. */
function languageName(locale: string, code: string): string {
	try {
		// Without the direction marks and narrow spaces some locales add, and in
		// Arabic without parentheses: the fonts have no glyph for them.
		let name = (
			new Intl.DisplayNames(locale, { type: "language" }).of(code) ?? code
		)
			.replace(/[‎‏؜‪-‮⁦-⁩]/g, "")
			.replace(/[  ]/g, " ");
		if (/[؀-ۿ]/.test(name)) name = name.replace(/\s*\((.+)\)\s*$/, "، $1");
		return name.charAt(0).toLocaleUpperCase(locale) + name.slice(1);
	} catch {
		return code;
	}
}

function colourOf(name: string): string {
	let hash = 0;
	for (const ch of name) hash = (hash * 31 + ch.codePointAt(0)!) >>> 0;
	return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

/* ------------------------------------------------------------------ svg */

export async function authRestoreSvg(
	data: AuthRestoreImageData
): Promise<string> {
	const { lang, locale, now } = data;
	const number = new Intl.NumberFormat(locale);
	const percent = new Intl.NumberFormat(locale, {
		style: "percent",
		maximumFractionDigits: 0
	});
	const shortDate = new Intl.DateTimeFormat(locale, {
		day: "numeric",
		month: "short"
	});
	const longDate = new Intl.DateTimeFormat(locale, {
		day: "numeric",
		month: "short",
		year: "numeric"
	});
	const members = [...data.members].sort(
		(a, b) => (b.registerTimestamp || 0) - (a.registerTimestamp || 0)
	);
	const days = verificationsPerDay(
		members.map((m) => m.registerTimestamp),
		now
	);
	const total = days.perDay.reduce((a, b) => a + b, 0);
	const out: string[] = [];
	const t = async (content: string, options: Parameters<typeof text>[1]) =>
		out.push((await text(content, options)).markup);

	/* Header */
	const headerY = PAD;
	if (data.guildIcon) {
		out.push(
			image(data.guildIcon, {
				x: PAD,
				y: headerY,
				width: 72,
				height: 72,
				radius: 20
			}).markup
		);
	} else {
		out.push(
			`<rect x="${PAD}" y="${headerY}" width="72" height="72" rx="20" fill="url(#tile)"/>`
		);
		await t(data.guildName.slice(0, 1).toUpperCase() || "?", {
			x: PAD + 36,
			y: headerY + 47,
			size: 32,
			weight: 700,
			anchor: "middle",
			fill: "#ffffff"
		});
	}
	out.push(
		`<rect x="${PAD + 50}" y="${headerY + 50}" width="30" height="30" rx="10" fill="${C.page}"/>${icon("shield", PAD + 53, headerY + 53, 24)}`
	);

	let pillWidth = 0;
	if (data.roleName) {
		const label = lang.rc_img_role.replace("${role}", `@${data.roleName}`);
		pillWidth = Math.min(
			360,
			(await measure(label, { size: 15, weight: 700 })) + 44
		);
		const px = W - PAD - pillWidth;
		out.push(
			`<rect x="${px}" y="${headerY + 18}" width="${pillWidth}" height="36" rx="18" fill="${C.accent}" fill-opacity="0.12" stroke="${C.accent}" stroke-opacity="0.35"/>`
		);
		await t(label, {
			x: px + 20,
			y: headerY + 41,
			size: 15,
			weight: 700,
			fill: C.accent,
			maxWidth: pillWidth - 36
		});
	}
	const titleX = PAD + 96;
	const titleWidth = W - PAD - titleX - (pillWidth ? pillWidth + 24 : 0);
	await t(lang.rc_card_title, {
		x: titleX,
		y: headerY + 34,
		size: 32,
		weight: 700,
		fill: C.text
	});
	await t(
		`${data.guildName} · ${lang.rc_img_created
			.replace("${date}", longDate.format(new Date(data.createdAt || 0)))
			.replace("${author}", data.authorName)}`,
		{
			x: titleX,
			y: headerY + 64,
			size: 16,
			fill: C.muted,
			maxWidth: titleWidth
		}
	);

	/* Figures */
	const figY = headerY + 104;
	const figH = 140;
	const figW = (W - PAD * 2 - 16 * 3) / 4;
	const figures: {
		icon: keyof typeof ICONS;
		label: string;
		value: string;
		foot: (x: number, y: number, w: number) => Promise<void>;
	}[] = [
		{
			icon: "members",
			label: lang.rc_total_membres,
			value: number.format(members.length),
			foot: async (x, y, w) => {
				const last = members[0]?.registerTimestamp;
				await t(
					last
						? lang.rc_img_last.replace(
								"${date}",
								relative(locale, last, now)
							)
						: lang.rc_card_members_empty,
					{ x, y, size: 13, fill: C.muted, maxWidth: w }
				);
			}
		},
		{
			icon: "calendar",
			label: lang.rc_stats_last_30_days,
			value: number.format(total),
			foot: async (x, y, w) => {
				if (!days.previous) {
					await t(
						lang.rc_img_average.replace(
							"${average}",
							new Intl.NumberFormat(locale, {
								maximumFractionDigits: 1
							}).format(total / AUTHRESTORE_IMAGE_DAYS)
						),
						{ x, y, size: 13, fill: C.muted, maxWidth: w }
					);
					return;
				}
				const change = (total - days.previous) / days.previous;
				const colour =
					change > 0 ? C.up : change < 0 ? C.down : C.muted;
				const arrow =
					change > 0
						? `M${x} ${y - 2} l5 -8 l5 8 Z`
						: change < 0
							? `M${x} ${y - 10} l5 8 l5 -8 Z`
							: `M${x} ${y - 7} h10 v3 h-10 Z`;
				out.push(`<path d="${arrow}" fill="${colour}"/>`);
				const shown = `${change > 0 ? "+" : ""}${percent.format(change)}`;
				const shownWidth = await measure(shown, {
					size: 13,
					weight: 700
				});
				await t(shown, {
					x: x + 16,
					y,
					size: 13,
					weight: 700,
					fill: colour
				});
				await t(lang.rc_img_trend, {
					x: x + 22 + shownWidth,
					y,
					size: 13,
					fill: C.muted,
					maxWidth: w - 22 - shownWidth
				});
			}
		},
		{
			icon: "server",
			label: lang.rc_stats_here,
			value: number.format(data.hereCount),
			foot: async (x, y, w) => {
				const share = members.length
					? data.hereCount / members.length
					: 0;
				const label = percent.format(share);
				const labelWidth = await measure(label, {
					size: 13,
					weight: 700
				});
				const bar = w - labelWidth - 12;
				out.push(
					`<rect x="${x}" y="${y - 8}" width="${bar}" height="6" rx="3" fill="${C.line}" fill-opacity="0.1"/>`
				);
				if (share > 0) {
					out.push(
						`<rect x="${x}" y="${y - 8}" width="${Math.max(6, bar * Math.min(1, share)).toFixed(1)}" height="6" rx="3" fill="url(#bar)"/>`
					);
				}
				await t(label, {
					x: x + w,
					y,
					size: 13,
					weight: 700,
					fill: C.text,
					anchor: "end"
				});
			}
		},
		{
			icon: "key",
			label: lang.rc_total_key_used_count,
			value: number.format(data.keyUses),
			foot: async (x, y, w) => {
				await t(
					lang.rc_img_since.replace(
						"${date}",
						longDate.format(new Date(data.createdAt || 0))
					),
					{ x, y, size: 13, fill: C.muted, maxWidth: w }
				);
			}
		}
	];
	for (const [i, figure] of figures.entries()) {
		const x = PAD + i * (figW + 16);
		out.push(
			panel(x, figY, figW, figH),
			badge(figure.icon, x + 20, figY + 20)
		);
		// A long label gets smaller before it is cut.
		const labelSize =
			(await measure(figure.label, { size: 14 })) > figW - 86 ? 12 : 14;
		await t(figure.label, {
			x: x + 66,
			y: figY + 43,
			size: labelSize,
			fill: C.muted,
			maxWidth: figW - 86
		});
		await t(figure.value, {
			x: x + 20,
			y: figY + 98,
			size: 38,
			weight: 700,
			fill: C.text,
			maxWidth: figW - 40
		});
		await figure.foot(x + 20, figY + 124, figW - 40);
	}

	/* Chart */
	const chartY = figY + figH + 24;
	const chartH = 320;
	const chartW = W - PAD * 2;
	out.push(
		panel(PAD, chartY, chartW, chartH),
		badge("chart", PAD + 24, chartY + 22)
	);
	await t(lang.rc_registration_over_time, {
		x: PAD + 72,
		y: chartY + 46,
		size: 18,
		weight: 700,
		fill: C.text,
		maxWidth: 520
	});
	const peak = Math.max(0, ...days.perDay);
	const peakIndex = days.perDay.indexOf(peak);
	if (total) {
		await t(
			lang.rc_img_summary
				.replace("${totalCount}", number.format(total))
				.replace("${peakCount}", number.format(peak))
				.replace(
					"${date}",
					shortDate.format(new Date(days.start + peakIndex * DAY))
				),
			{
				x: PAD + chartW - 28,
				y: chartY + 46,
				size: 14,
				fill: C.muted,
				anchor: "end",
				maxWidth: chartW - 620
			}
		);
	}
	const plotLeft = PAD + 64;
	const plotRight = PAD + chartW - 28;
	const plotTop = chartY + 88;
	const plotBottom = chartY + chartH - 52;
	const max = chartMax(peak);
	for (let k = 0; k <= 4; k++) {
		const value = (max / 4) * k;
		const y = plotBottom - ((plotBottom - plotTop) * k) / 4;
		out.push(
			`<line x1="${plotLeft}" y1="${y}" x2="${plotRight}" y2="${y}" stroke="${C.line}" stroke-opacity="${k ? 0.07 : 0.14}"${k ? ' stroke-dasharray="4 6"' : ""}/>`
		);
		await t(number.format(value), {
			x: plotLeft - 14,
			y: y + 4,
			size: 12,
			fill: C.faint,
			anchor: "end"
		});
	}
	const step = (plotRight - plotLeft) / AUTHRESTORE_IMAGE_DAYS;
	const xOf = (i: number) => plotLeft + step * (i + 0.5);
	const yOf = (v: number) => plotBottom - ((plotBottom - plotTop) * v) / max;
	for (const [i, value] of days.perDay.entries()) {
		if (!value) continue;
		const height = plotBottom - yOf(value);
		out.push(
			`<rect x="${(xOf(i) - step * 0.28).toFixed(1)}" y="${yOf(value).toFixed(1)}" width="${(step * 0.56).toFixed(1)}" height="${height.toFixed(1)}" rx="${Math.min(5, step * 0.2).toFixed(1)}" fill="url(#column)"/>`
		);
	}
	const points = days.perDay.map(
		(v, i) => [xOf(i), yOf(v)] as [number, number]
	);
	const line = monotonePath(points);
	const last = points[points.length - 1];
	out.push(
		`<path d="${line} L${last[0].toFixed(1)} ${plotBottom} L${points[0][0].toFixed(1)} ${plotBottom} Z" fill="url(#area)"/>`,
		`<path d="${line}" fill="none" stroke="${C.accent}" stroke-width="9" stroke-opacity="0.18" stroke-linecap="round" stroke-linejoin="round"/>`,
		`<path d="${line}" fill="none" stroke="url(#stroke)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`
	);
	if (total) {
		const [px, py] = points[peakIndex];
		const label = number.format(peak);
		const lw = (await measure(label, { size: 13, weight: 700 })) + 20;
		const bx = Math.min(Math.max(px - lw / 2, plotLeft), plotRight - lw);
		out.push(
			`<rect x="${bx.toFixed(1)}" y="${(py - 42).toFixed(1)}" width="${lw.toFixed(1)}" height="26" rx="13" fill="${C.accent}"/>`,
			`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="7" fill="${C.page}" stroke="${C.accent}" stroke-width="3.5"/>`
		);
		await t(label, {
			x: bx + lw / 2,
			y: py - 24,
			size: 13,
			weight: 700,
			fill: C.page,
			anchor: "middle"
		});
	} else {
		// On a backing so the grid does not run through it.
		const width = (await measure(lang.rc_img_empty, { size: 16 })) + 40;
		const cx = (plotLeft + plotRight) / 2;
		const cy = (plotTop + plotBottom) / 2;
		out.push(
			`<rect x="${(cx - width / 2).toFixed(1)}" y="${cy - 22}" width="${width.toFixed(1)}" height="40" rx="20" fill="${C.page}" stroke="${C.line}" stroke-opacity="0.08"/>`
		);
		await t(lang.rc_img_empty, {
			x: cx,
			y: cy + 4,
			size: 16,
			fill: C.muted,
			anchor: "middle"
		});
	}
	out.push(
		`<circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="5" fill="${C.accent}"/>`
	);
	for (const i of [0, 7, 14, 21, AUTHRESTORE_IMAGE_DAYS - 1]) {
		await t(shortDate.format(new Date(days.start + i * DAY)), {
			x: xOf(i),
			y: plotBottom + 28,
			size: 12,
			fill: C.faint,
			anchor:
				i === 0
					? "start"
					: i === AUTHRESTORE_IMAGE_DAYS - 1
						? "end"
						: "middle"
		});
	}

	/* Languages and latest verifications */
	const listY = chartY + chartH + 24;
	const rows = 5;
	const rowH = 48;
	const listH = 84 + rows * rowH;
	const half = (W - PAD * 2 - 24) / 2;

	const leftX = PAD;
	out.push(
		panel(leftX, listY, half, listH),
		badge("globe", leftX + 24, listY + 22)
	);
	await t(lang.rc_recent_locales_distribution, {
		x: leftX + 72,
		y: listY + 46,
		size: 18,
		weight: 700,
		fill: C.text,
		maxWidth: half - 96
	});
	const counts = new Map<string, number>();
	for (const m of members)
		counts.set(m.locale, (counts.get(m.locale) ?? 0) + 1);
	const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
	const shown: [string, number, boolean][] = sorted
		.slice(0, sorted.length > rows ? rows - 1 : rows)
		.map(([code, count]) => [code, count, false]);
	if (sorted.length > rows) {
		shown.push([
			lang.rc_img_others,
			sorted.slice(rows - 1).reduce((a, [, c]) => a + c, 0),
			true
		]);
	}
	if (!shown.length) {
		await t(lang.var_none, {
			x: leftX + 28,
			y: listY + 112,
			size: 15,
			fill: C.muted
		});
	}
	for (const [i, [code, count, others]] of shown.entries()) {
		const y = listY + 92 + i * rowH;
		const share = members.length ? count / members.length : 0;
		const name = others ? code : languageName(locale, code);
		const flag = others ? "" : (data.flags[code] ?? "");
		if (flag) await t(flag, { x: leftX + 28, y: y + 6, size: 18 });
		else out.push(icon("globe", leftX + 28, y - 11, 20, C.faint));
		const valueText = `${number.format(count)}  ·  ${percent.format(share)}`;
		await t(valueText, {
			x: leftX + half - 28,
			y: y + 4,
			size: 14,
			weight: 700,
			fill: C.text,
			anchor: "end"
		});
		const valueWidth = await measure(valueText, { size: 14, weight: 700 });
		await t(name, {
			x: leftX + 62,
			y: y + 4,
			size: 15,
			fill: C.text,
			maxWidth: half - 62 - 28 - valueWidth - 16
		});
		const barW = half - 62 - 28;
		out.push(
			`<rect x="${leftX + 62}" y="${y + 14}" width="${barW}" height="5" rx="2.5" fill="${C.line}" fill-opacity="0.08"/>`,
			`<rect x="${leftX + 62}" y="${y + 14}" width="${Math.max(5, barW * share).toFixed(1)}" height="5" rx="2.5" fill="url(#bar)"/>`
		);
	}

	const rightX = PAD + half + 24;
	out.push(
		panel(rightX, listY, half, listH),
		badge("check", rightX + 24, listY + 22)
	);
	await t(lang.rc_recent_verifications, {
		x: rightX + 72,
		y: listY + 46,
		size: 18,
		weight: 700,
		fill: C.text,
		maxWidth: half - 96
	});
	if (!members.length) {
		await t(lang.rc_card_members_empty, {
			x: rightX + 28,
			y: listY + 112,
			size: 15,
			fill: C.muted
		});
	}
	for (const [i, member] of members.slice(0, rows).entries()) {
		const y = listY + 92 + i * rowH;
		const colour = colourOf(member.username);
		out.push(
			`<circle cx="${rightX + 44}" cy="${y}" r="16" fill="${colour}" fill-opacity="0.18" stroke="${colour}" stroke-opacity="0.5"/>`
		);
		await t(member.username.slice(0, 1).toUpperCase() || "?", {
			x: rightX + 44,
			y: y + 5,
			size: 15,
			weight: 700,
			fill: colour,
			anchor: "middle"
		});
		const when = member.registerTimestamp
			? relative(locale, member.registerTimestamp, now)
			: "";
		const whenWidth = when ? await measure(when, { size: 13 }) : 0;
		if (when) {
			await t(when, {
				x: rightX + half - 28,
				y: y + 5,
				size: 13,
				fill: C.muted,
				anchor: "end"
			});
		}
		const flag = data.flags[member.locale];
		const nameWidth = half - 72 - 28 - whenWidth - 16 - (flag ? 28 : 0);
		await t(member.username, {
			x: rightX + 72,
			y: y + 5,
			size: 15,
			weight: 700,
			fill: C.text,
			maxWidth: nameWidth
		});
		if (flag) {
			const used = Math.min(
				nameWidth,
				await measure(member.username, { size: 15, weight: 700 })
			);
			await t(flag, { x: rightX + 72 + used + 10, y: y + 5, size: 14 });
		}
	}

	const height = listY + listH + 40;
	return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${height}" viewBox="0 0 ${W} ${height}">
<defs>
<radialGradient id="glowA" cx="0.12" cy="0" r="0.7"><stop offset="0" stop-color="${C.accent}" stop-opacity="0.22"/><stop offset="1" stop-color="${C.accent}" stop-opacity="0"/></radialGradient>
<radialGradient id="glowB" cx="1" cy="1" r="0.6"><stop offset="0" stop-color="${C.violet}" stop-opacity="0.14"/><stop offset="1" stop-color="${C.violet}" stop-opacity="0"/></radialGradient>
<linearGradient id="tile" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.accent}"/><stop offset="1" stop-color="${C.accentDeep}"/></linearGradient>
<linearGradient id="bar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.accentDeep}"/><stop offset="1" stop-color="${C.accent}"/></linearGradient>
<linearGradient id="stroke" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.violet}"/><stop offset="1" stop-color="${C.accent}"/></linearGradient>
<linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.accent}" stop-opacity="0.32"/><stop offset="1" stop-color="${C.accent}" stop-opacity="0"/></linearGradient>
<linearGradient id="column" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.accent}" stop-opacity="0.22"/><stop offset="1" stop-color="${C.accent}" stop-opacity="0.04"/></linearGradient>
</defs>
<rect width="${W}" height="${height}" rx="32" fill="${C.page}"/>
<rect width="${W}" height="${height}" rx="32" fill="url(#glowA)"/>
<rect width="${W}" height="${height}" rx="32" fill="url(#glowB)"/>
<rect x="0.5" y="0.5" width="${W - 1}" height="${height - 1}" rx="31.5" fill="none" stroke="${C.line}" stroke-opacity="0.08"/>
${out.join("\n")}
</svg>`;
}

/** The PNG of `authRestoreSvg`, at twice its size. */
export async function renderAuthRestoreImage(
	data: AuthRestoreImageData
): Promise<Buffer> {
	return svg2png(await authRestoreSvg(data), { scale: 2 });
}
