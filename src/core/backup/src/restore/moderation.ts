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
 * Bans and AutoMod rules. A rule only gets the trigger metadata Discord
 * accepts for its trigger type; roles and channels are found by name.
 */

import {
	AutoModerationRuleTriggerType,
	type AutoModerationActionOptions,
	type AutoModerationTriggerMetadataOptions
} from "discord.js";

import type { StoredAutoModRule } from "../format.js";
import { channelNamed, rolesHighestFirst } from "./lookup.js";
import { REASON, type RestoreContext } from "./context.js";

export async function restoreBans(ctx: RestoreContext): Promise<void> {
	const { guild, document: doc, tally } = ctx;
	for (const ban of doc.bans) {
		await tally.step("bans", `ban ${ban.id}`, () =>
			guild.bans.create(ban.id, { reason: ban.reason ?? REASON })
		);
	}
}

/** The metadata a trigger type takes; the others would be refused. */
export function triggerMetadataFor(
	rule: Pick<StoredAutoModRule, "triggerType" | "triggerMetadata">
): AutoModerationTriggerMetadataOptions | undefined {
	const meta = rule.triggerMetadata;
	switch (rule.triggerType) {
		case AutoModerationRuleTriggerType.Keyword:
		case AutoModerationRuleTriggerType.MemberProfile:
			return {
				keywordFilter: meta.keywordFilter,
				regexPatterns: meta.regexPatterns,
				allowList: meta.allowList
			};
		case AutoModerationRuleTriggerType.KeywordPreset:
			return { presets: meta.presets, allowList: meta.allowList };
		case AutoModerationRuleTriggerType.MentionSpam:
			return {
				...(typeof meta.mentionTotalLimit === "number"
					? { mentionTotalLimit: meta.mentionTotalLimit }
					: {}),
				mentionRaidProtectionEnabled: meta.mentionRaidProtectionEnabled
			};
		default:
			return undefined;
	}
}

export async function restoreAutoMod(ctx: RestoreContext): Promise<void> {
	const { guild, document: doc, tally } = ctx;
	const roleId = (name: string) =>
		rolesHighestFirst(guild).find((role) => role.name === name)?.id;
	const channelId = (name: string | null) =>
		channelNamed(guild, name, undefined, { categories: true })?.id;
	const ids = (
		names: readonly string[],
		find: (name: string) => string | undefined
	) =>
		names.flatMap((name) => {
			const id = find(name);
			return id ? [id] : [];
		});

	for (const rule of doc.automod) {
		await tally.step("automod", `AutoMod rule ${rule.name}`, () => {
			const actions: AutoModerationActionOptions[] = rule.actions.map(
				(action) => {
					const metadata: NonNullable<
						AutoModerationActionOptions["metadata"]
					> = {};
					const channel = channelId(action.channel);
					if (channel) metadata.channel = channel;
					if (typeof action.durationSeconds === "number") {
						metadata.durationSeconds = action.durationSeconds;
					}
					if (action.customMessage)
						metadata.customMessage = action.customMessage;
					return Object.keys(metadata).length
						? { type: action.type, metadata }
						: { type: action.type };
				}
			);
			const triggerMetadata = triggerMetadataFor(rule);
			return guild.autoModerationRules.create({
				name: rule.name,
				eventType: rule.eventType,
				triggerType: rule.triggerType,
				...(triggerMetadata ? { triggerMetadata } : {}),
				actions,
				enabled: rule.enabled,
				exemptRoles: ids(rule.exemptRoles, roleId),
				exemptChannels: ids(rule.exemptChannels, channelId),
				reason: REASON
			});
		});
	}
}
