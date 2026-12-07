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

import { afterAll, beforeEach, describe, expect, test } from "bun:test";

import { initTables, resetTables } from "../../src/core/database/tables.ts";
import {
	fillGiveawayText,
	GIVEAWAY_STYLES,
	GIVEAWAY_VARS,
	GiveawayLook,
	GiveawayPhase,
	GiveawayView,
	giveawayValues,
	normalizeLook,
	readUploadedImage,
	renderGiveaway
} from "../../src/core/modules/giveawayLook.ts";
import en from "../../src/lang/en-US.ts";
import fr from "../../src/lang/fr-FR.ts";

const HOST = "100000000000000001";
const WINNER = "100000000000000002";
const OPTIONS = {
	embedColor: "#9a5af2",
	embedColorEnd: "#2f3136",
	reaction: "🎉"
};

const saved: Record<string, unknown> = {
	"EMBED.RUNNING": {
		embedOwner: HOST,
		embedSource: {
			title: "{prize}",
			description:
				"{winnerCount} winner(s), {entryCount} entries, by {hostMention} (@{hostUsername}) in {guildName}, {unknown}",
			fields: [{ name: "Ends", value: "{endsIn} {endsAt}" }],
			image: { url: "https://example.org/own.png" }
		}
	},
	"EMBED.ENDED": {
		embedOwner: HOST,
		embedSource: { title: "Over: {prize}", description: "{winners}" }
	}
};

const client = {
	iHorizon_Emojis: {
		Rainbow_Tada: "<a:iHorizon_Rainbow_Tada:1362488446047752000>",
		Crown: "<:c:1362488446047752001>",
		Timer: "<a:t:1362488446047752002>",
		Ticket: "<:k:1362488446047752003>",
		Security: "<:s:1362488446047752004>"
	},
	users: { fetch: async () => ({ username: "lina" }) },
	func: {
		displayBotName: {
			footerBuilder: async () => ({
				text: "iHorizon",
				iconURL: "attachment://footer_icon.png"
			})
		}
	}
};
const guild = { id: "1", name: "Night Owls", memberCount: 1337 };

beforeEach(async () => {
	await initTables(
		{
			db: { table: async () => ({ get: async (k: string) => saved[k] }) }
		} as never,
		["metasTable"]
	);
});
afterAll(resetTables);

function view(
	phase: GiveawayPhase,
	look?: GiveawayLook,
	giveaway: Partial<GiveawayView["giveaway"]> = {}
): GiveawayView {
	return {
		giveaway: {
			prize: "Nitro",
			hostedBy: HOST,
			winnerCount: 2,
			expireIn: new Date("2026-12-24T18:00:00Z"),
			embedImageURL: null,
			requirement: { type: "none", value: null },
			look,
			...giveaway
		},
		phase,
		entryCount: 12,
		winners: phase === "running" ? [] : [WINNER]
	};
}

type Json = Record<string, unknown> & {
	components?: Json[];
	accessory?: Json;
	items?: { media: { url: string } }[];
};

async function show(v: GiveawayView, lang = en) {
	const { payload, footerIcon } = await renderGiveaway(
		client as never,
		guild as never,
		lang,
		v,
		OPTIONS
	);
	const json = JSON.parse(JSON.stringify(payload)) as {
		embeds?: {
			title?: string;
			description?: string;
			image?: { url: string };
			fields?: { value: string }[];
		}[];
		components: Json[];
		flags?: number[];
		allowedMentions: { parse: string[] };
	};
	return { ...json, footerIcon, all: JSON.stringify(json) };
}

const CARD: GiveawayLook = { style: "card" };
const CUSTOM: GiveawayLook = {
	style: "custom",
	runningEmbedId: "RUNNING",
	endedEmbedId: "ENDED"
};

describe("settings", () => {
	test("iHorizon's embed unless a known style is set", () => {
		expect(normalizeLook(null).style).toBe("embed");
		expect(normalizeLook({ style: "neon" as never }).style).toBe("embed");
		for (const style of GIVEAWAY_STYLES)
			expect(normalizeLook({ style }).style).toBe(style);
	});

	test("the embeds' codes are kept while another style is used", () => {
		expect(normalizeLook({ ...CUSTOM, style: "card" })).toEqual({
			...CUSTOM,
			style: "card"
		});
	});
});

describe("iHorizon's embed", () => {
	test("a giveaway started before the setting existed keeps it", async () => {
		const m = await show(view("running"));
		expect(m.footerIcon).toBe(true);
		expect(m.flags).toBeUndefined();
		expect(m.embeds?.[0].title).toBe("Nitro");
		expect(m.embeds?.[0].description).toContain("Entries: **12**");
		const [enter, entries] = m.components[0].components!;
		expect(enter.custom_id).toBe("confirm-entry-giveaway");
		expect(enter.label).toBeUndefined();
		expect(entries.custom_id).toBe("giveaway-list-entries");
	});

	test("over, with and without a winner", async () => {
		const m = await show(view("ended"));
		expect(m.embeds?.[0].description).toContain(`<@${WINNER}>`);
		expect(m.all).not.toContain("confirm-entry-giveaway");
		const none = await show({ ...view("rerolled"), winners: [] }, fr);
		expect(none.embeds?.[0].description).not.toContain("${");
		expect(none.embeds?.[0].description).toContain(
			fr.setjoinroles_var_none
		);
	});
});

describe("the server's embeds", () => {
	test("every variable is filled, an unknown one stays as written", async () => {
		const m = await show(view("running", CUSTOM));
		const [embed] = m.embeds!;
		expect(embed.title).toBe("Nitro");
		expect(embed.description).toBe(
			`2 winner(s), 12 entries, by <@${HOST}> (@lina) in Night Owls, {unknown}`
		);
		expect(embed.fields?.[0].value).toMatch(/^<t:\d+:R> <t:\d+:f>$/);
		expect(m.footerIcon).toBe(false);
		// The count is on the button: the embed may leave it out.
		expect(m.components[0].components?.[0].label).toBe("12");
	});

	test("the end has its own embed", async () => {
		const m = await show(view("ended", CUSTOM));
		expect(m.embeds?.[0].title).toBe("Over: Nitro");
		expect(m.embeds?.[0].description).toBe(`<@${WINNER}>`);
		expect(m.components[0].components?.[0].disabled).toBe(true);
	});

	test("no embed chosen, or deleted since: iHorizon's", async () => {
		for (const look of [
			{ ...CUSTOM, runningEmbedId: null },
			{ ...CUSTOM, runningEmbedId: "GONE" }
		]) {
			const m = await show(view("running", look));
			expect(m.embeds?.[0].description).toContain("Entries: **12**");
			expect(m.footerIcon).toBe(true);
		}
	});

	test("the giveaway's image goes before the embed's own", async () => {
		const own = await show(view("running", CUSTOM));
		expect(own.embeds?.[0].image?.url).toBe("https://example.org/own.png");
		const sent = await show(
			view("running", CUSTOM, {
				embedImageURL: "attachment://giveaway.png"
			})
		);
		expect(sent.embeds?.[0].image?.url).toBe("attachment://giveaway.png");
	});

	test("a long prize is cut to Discord's limit, never refused", async () => {
		const m = await show(view("ended", CUSTOM, { prize: "x".repeat(256) }));
		expect(m.embeds?.[0].title).toHaveLength(256);
	});

	test("a prize that looks like a variable is not filled again", () => {
		const values = giveawayValues(
			en,
			guild,
			view("ended", CUSTOM, { prize: "{winners}" }),
			"lina"
		);
		expect(fillGiveawayText("{prize}", values)).toBe("{winners}");
		for (const name of GIVEAWAY_VARS)
			expect(values[name.slice(1, -1)], name).toBeString();
	});
});

describe("iHorizon's card", () => {
	test("Components V2, nobody pinged, the buttons inside", async () => {
		const m = await show(
			view("running", CARD, {
				embedImageURL: "attachment://giveaway.gif",
				requirement: { type: "roles", value: "42" }
			})
		);
		expect(m.flags).toEqual([32768]);
		expect(m.embeds).toBeUndefined();
		expect(m.allowedMentions).toEqual({ parse: [] });
		const [container] = m.components;
		expect(container.type).toBe(17);
		expect(m.all).toContain("## Nitro");
		expect(m.all).toContain("attachment://giveaway.gif");
		expect(m.all).toContain("<@&42>");
		expect(m.all).toContain("confirm-entry-giveaway");
		expect(m.all).toContain(
			"https://cdn.discordapp.com/emojis/1362488446047752000.gif"
		);
		expect(m.all).not.toContain("${");
	});

	test("over: the winners, and no way to enter any more", async () => {
		const m = await show(view("ended", CARD), fr);
		expect(m.all).toContain(`<@${WINNER}>`);
		expect(m.all).not.toContain("confirm-entry-giveaway");
		expect(m.all).toContain("giveaway-list-entries");
		const none = await show({ ...view("ended", CARD), winners: [] });
		expect(none.all).toContain(en.event_gw_finnish_cannot_msg);
	});

	test("drawn without the emojis too", async () => {
		const emojis = client.iHorizon_Emojis;
		client.iHorizon_Emojis = {} as never;
		try {
			const m = await show(view("running", CARD));
			expect(m.all).toContain("## Nitro");
			expect(m.all).not.toContain("cdn.discordapp.com");
		} finally {
			client.iHorizon_Emojis = emojis;
		}
	});
});

describe("an image sent in the modal", () => {
	test("only images, 8 MB at most: nothing else is downloaded", async () => {
		const file = { url: "https://127.0.0.1/x", size: 10 };
		expect(
			await readUploadedImage({ ...file, contentType: "text/html" })
		).toBeNull();
		expect(
			await readUploadedImage({ ...file, contentType: null })
		).toBeNull();
		expect(
			await readUploadedImage({
				...file,
				size: 8 * 1024 * 1024 + 1,
				contentType: "image/png"
			})
		).toBeNull();
	});

	test("the bytes decide: a renamed file is refused, a wrong extension corrected", async () => {
		const realFetch = globalThis.fetch;
		const send = (bytes: Buffer<ArrayBuffer>) => {
			globalThis.fetch = (async () =>
				new Response(bytes, {
					headers: { "content-type": "image/png" }
				})) as never;
			// An address, not a name: no DNS in a test.
			return readUploadedImage({
				url: "https://1.1.1.1/a.png",
				size: bytes.length,
				contentType: "image/png"
			});
		};
		try {
			expect(await send(Buffer.from("MZ not an image"))).toBeNull();
			expect(
				await send(Buffer.from("<svg onload=alert(1)></svg>"))
			).toBeNull();
			expect((await send(Buffer.from("GIF89a-------")))?.name).toBe(
				"giveaway.gif"
			);
		} finally {
			globalThis.fetch = realFetch;
		}
	});
});
