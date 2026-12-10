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

import { expect, test } from "bun:test";

const { authRestoreSvg, chartMax, monotonePath, verificationsPerDay } =
	await import("../../src/core/modules/authRestoreImage.ts");
const en = (await import("../../src/lang/en-US.ts")).default;

const DAY = 86_400_000;
const now = new Date(2026, 11, 10, 15, 0).getTime();

test("verifications are counted per day, with the 30 days before apart", () => {
	const days = verificationsPerDay(
		[
			now,
			now - 1000,
			now - 29 * DAY,
			now - 30 * DAY,
			now - 59 * DAY,
			now - 90 * DAY,
			0
		],
		now
	);
	expect(days.perDay).toHaveLength(30);
	expect(days.perDay[29]).toBe(2);
	expect(days.perDay[0]).toBe(1);
	expect(days.previous).toBe(2);
	expect(days.perDay.reduce((a, b) => a + b, 0)).toBe(3);
});

test("the chart's top is round and its quarters are whole numbers", () => {
	for (const peak of [0, 1, 3, 4, 5, 9, 14, 37, 120, 999, 4321]) {
		const max = chartMax(peak);
		expect(max).toBeGreaterThanOrEqual(Math.max(4, peak));
		expect(Number.isInteger(max / 4)).toBe(true);
	}
	expect(chartMax(14)).toBe(20);
});

test("the curve never goes below a quiet day", () => {
	const base = 200;
	const values = [0, 0, 9, 0, 1, 14, 0, 0, 3];
	const path = monotonePath(values.map((v, i) => [i * 10, base - v * 10]));
	const ys = [...path.matchAll(/-?\d+(?:\.\d+)?/g)]
		.map((m) => Number(m[0]))
		.filter((_, i) => i % 2 === 1);
	expect(Math.max(...ys)).toBeLessThanOrEqual(base);
	expect(Math.min(...ys)).toBeGreaterThanOrEqual(base - 140);
});

test("user strings are escaped, never markup", async () => {
	const svg = await authRestoreSvg({
		guildName: "<b>Haven</b>",
		guildIcon: null,
		roleName: 'x"/><script>',
		authorName: "lina & co",
		createdAt: now - 100 * DAY,
		members: [
			{
				username: "<img src=x>",
				locale: "fr",
				registerTimestamp: now - DAY
			},
			{
				username: "theo",
				locale: "en-US",
				registerTimestamp: now - 40 * DAY
			}
		],
		hereCount: 1,
		keyUses: 3,
		now,
		locale: "en-US",
		flags: {},
		lang: en
	});
	expect(svg.startsWith("<svg")).toBe(true);
	expect(svg).not.toContain("<b>Haven");
	expect(svg).not.toContain("<script>");
	expect(svg).not.toContain("<img src=x>");
	expect(svg).toContain("&lt;img src=x&gt;");
	expect(svg).toContain("lina &amp; co");
});
