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

import type { LanguageData } from "./languageData.js";
import { ApplicationCommandOptionType } from "discord.js";
import type {
	DescriptionLocalizations,
	NameLocalizations
} from "./command.d.ts";

export interface Choice {
	name: string;
	name_localizations: NameLocalizations;
	value: string | boolean;
}

export interface Option {
	type: ApplicationCommandOptionType;
	options?: Option[];
	name: string;
	prefixName?: string;
	commandFullName?: string;
	name_localizations?: NameLocalizations;
	description_localizations: DescriptionLocalizations;
	description: string;
	required?: boolean;
	autocomplete?: boolean;
	channel_types?: number[];
	choices?: Choice[];
	aliases?: string[];
	thinking?: boolean;
	ephemeral?: boolean;
	permission: bigint | bigint[] | null;
	/** Also enough when run in a thread where the member has it (thread tickets: Manage Threads). */
	threadPermission?: bigint;
	/**
	 * Discord permissions iHorizon itself needs to run it (one flag, or several), checked by the executor right
	 * after the member's own `permission`: role-level ones (ban, kick, roles…) on the bot's roles, channel ones
	 * (messages, history, threads…) in the channel it runs in. Missing ones are named to the member instead of a
	 * crash on Discord's "Missing Permissions". Never sent to Discord; exported as `botPermissions` in commands.json.
	 */
	botPermission?: bigint | bigint[];
	cooldown?: number;
	/** Runs even while its command's module is off (its config, admin resets): see Command.module. */
	moduleFree?: boolean;
	/** The refusal shown when its command's module is off, instead of the module's usual one. */
	moduleRefusal?: keyof LanguageData;
}
