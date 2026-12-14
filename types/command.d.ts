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
	ApplicationCommandType,
	AutocompleteInteraction,
	ChatInputCommandInteraction,
	Client,
	Message
} from "discord.js";

import { Option } from "./option.js";
import type { LanguageData } from "./languageData.js";
import type { ToggleableModule } from "../src/core/functions/moduleToggle.js";

export interface NameLocalizations {
	fr: string;
	ja: string;
	ru: string;
	"es-ES": string;
	ko: string;
	uk: string;
	de: string;
	it: string;
	"pt-BR": string;
	pl: string;
}

export interface DescriptionLocalizations {
	fr: string;
	ja: string;
	ru: string;
	"es-ES": string;
	ko: string;
	uk: string;
	de: string;
	it: string;
	"pt-BR": string;
	pl: string;
}

export interface Command {
	name: string;
	prefixName?: string;
	commandFullName?: string;
	description: string;
	name_localizations?: NameLocalizations;
	description_localizations: DescriptionLocalizations;
	integration_types?: number[];
	contexts?: number[];
	permission: bigint | 0 | null | bigint[];
	/** Also enough when run in a thread where the member has it (thread tickets: Manage Threads). */
	threadPermission?: bigint;
	/**
	 * Discord permissions iHorizon itself needs to run it (one flag, or several), checked by the executor right
	 * after the member's own `permission`: role-level ones (ban, kick, roles…) on the bot's roles, channel ones
	 * (messages, history, threads…) in the channel it runs in. Missing ones are named to the member instead of a
	 * crash on Discord's "Missing Permissions". Never sent to Discord; exported as `botPermissions` in commands.json.
	 */
	botPermission?: bigint | bigint[];
	category: string;
	options?: Option[];
	thinking: boolean;
	ephemeral?: boolean;
	channel_types?: number[];
	type: ApplicationCommandType | "PREFIX_IHORIZON_COMMAND";
	aliases?: string[];
	autocomplete?(
		client: Client,
		interaction: AutocompleteInteraction
	): Promise<unknown>;
	run?(
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData,
		args?: string[]
	): Promise<unknown>;
	cooldown?: number;
	/**
	 * The module a server can turn off (moduleToggle.ts): while it is off, the executor refuses every
	 * subcommand of this command, except those marked `moduleFree`.
	 */
	module?: ToggleableModule;
}

export interface SubCommand {
	run(
		client: Client,
		interaction: ChatInputCommandInteraction<"cached"> | Message,
		lang: LanguageData,
		args?: string[]
	): Promise<unknown>;
}

export interface SubCommandModule {
	subCommand: SubCommand;
}
