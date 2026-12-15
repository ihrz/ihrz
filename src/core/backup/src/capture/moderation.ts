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

/*
 * Bans and AutoMod rules. Bans are paginated (a server may hold far more
 * than one page); AutoMod keeps role and channel NAMES.
 */

import type { Guild, GuildBan } from "discord.js";

import type { StoredAutoModRule, StoredBan } from "../format.js";

const BAN_PAGE = 1000;

/**
 * Every ban of the server, page after page (by user id, after the last one
 * seen) until a short page. Reads a page through `size`, `values()` and its
 * keys only, so a plain Map works too.
 */
export async function fetchAllBans(guild: Guild): Promise<GuildBan[]> {
	const bans: GuildBan[] = [];
	let after: string | undefined;
	for (;;) {
		const page = await guild.bans.fetch({
			limit: BAN_PAGE,
			after,
			cache: false
		});
		bans.push(...page.values());
		if (page.size < BAN_PAGE) return bans;
		after = [...page.keys()].at(-1);
		if (!after) return bans;
	}
}

export async function captureBans(guild: Guild): Promise<StoredBan[]> {
	return (await fetchAllBans(guild)).map((ban) => ({
		id: ban.user.id,
		reason: ban.reason ?? null
	}));
}

export async function captureAutoMod(
	guild: Guild
): Promise<StoredAutoModRule[]> {
	const rules = await guild.autoModerationRules.fetch();
	const roleName = (id: string) => guild.roles.cache.get(id)?.name;
	const channelName = (id: string) => guild.channels.cache.get(id)?.name;
	const names = (
		ids: Iterable<string>,
		find: (id: string) => string | undefined
	) =>
		[...ids].flatMap((id) => {
			const name = find(id);
			return name ? [name] : [];
		});

	return [...rules.values()].map((rule) => ({
		name: rule.name,
		eventType: rule.eventType,
		triggerType: rule.triggerType,
		triggerMetadata: {
			keywordFilter: [...(rule.triggerMetadata.keywordFilter ?? [])],
			regexPatterns: [...(rule.triggerMetadata.regexPatterns ?? [])],
			presets: [...(rule.triggerMetadata.presets ?? [])],
			allowList: [...(rule.triggerMetadata.allowList ?? [])],
			mentionTotalLimit: rule.triggerMetadata.mentionTotalLimit ?? null,
			mentionRaidProtectionEnabled:
				rule.triggerMetadata.mentionRaidProtectionEnabled ?? false
		},
		actions: rule.actions.map((action) => ({
			type: action.type,
			channel: action.metadata.channelId
				? (channelName(action.metadata.channelId) ?? null)
				: null,
			durationSeconds: action.metadata.durationSeconds ?? null,
			customMessage: action.metadata.customMessage ?? null
		})),
		enabled: rule.enabled,
		exemptRoles: names(rule.exemptRoles.keys(), roleName),
		exemptChannels: names(rule.exemptChannels.keys(), channelName)
	}));
}
