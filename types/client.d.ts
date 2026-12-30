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

import { iHorizonTimeCalculator } from "../src/core/functions/ms.js";

import { GiveawayManager } from "../src/core/modules/giveawaysManager.js";
import {
	AnySelectMenuInteraction,
	ButtonInteraction,
	Collection,
	Snowflake
} from "discord.js";
import type { LanguageData } from "./languageData.js";
import { LavalinkManager } from "lavalink-client";

import { AnotherCommand } from "./anotherCommand.js";
import { BotContent } from "./botContent.js";
import { Category } from "./category.js";

import type { VanityInviteData } from "./vanityUrlData.d.ts";

export interface InviteCacheData {
	uses: number | null;
	inviterId: string | null;
	inviterUsername: string | null;
}
import { Command } from "./command.js";
import emojis from "../src/files/emojis.json";

import * as ClientVersion from "../src/version.js";
import { Assets } from "./assets.js";
import { ConfigData } from "./configDatad.js";
import { StreamNotifier } from "../src/core/StreamNotifier.js";
import { KdenLive } from "../src/core/functions/kdenliveManipulator.js";
import { MemberCountModule } from "../src/core/modules/memberCountManager.js";
import { GatewayLink } from "../src/core/modules/gatewayLink.js";
import type { Client_Functions } from "./client_functions.d.ts";
import type { Client_Modules } from "./client_modules.d.ts";
import { AutoRenew } from "../src/core/modules/autorenewManager.js";
import { EmojisManager } from "../src/core/modules/emojisManager.ts";
import { InfrastructureMonitoring } from "../src/core/modules/infrastructureMonitoringManager.ts";
import { NightModeManager } from "../src/core/modules/nightModeManager.ts";
import { GithubLinesManager } from "../src/core/modules/githubLinesManager.ts";
import { UnifiedDatabase } from "../src/core/database/types.ts";
import * as backup from "../src/core/backup/src/engine.ts";
import type {
	DiscordJSFile,
	TranscriptAdapter,
	Transcripts
} from "sweety-html-transcripts";
import { BloggerNotifier } from "../src/core/Blogger.ts";
import { TemproleManager } from "../src/core/modules/tempRoleManager.ts";
import { TempbanManager } from "../src/core/modules/tempbanManager.ts";
import { Mailer } from "../src/core/Mailer.ts";
import { LastFMScrobblerManager } from "../src/core/modules/lastFMScrobblerManager.ts";
import { Team } from "./teams";

// Default export of a file of Interaction/Components (loadAnotherStuff.ts):
// buttonHandler.ts passes the language, a forwarded call may not.
export type ButtonComponentHandler = (
	interaction: ButtonInteraction,
	lang?: LanguageData
) => unknown;
export type SelectMenuComponentHandler = (
	interaction: AnySelectMenuInteraction
) => unknown;

/**
 * One bound event listener, remembered so a hot-reload can detach the exact
 * function (client.off / client.rest.off) before binding the fresh module.
 * Keyed in `Client.eventRegistry` by the event file's path in the generated
 * manifest (e.g. "client/ready.ts"), one listener per file.
 */
export interface LoadedEventListener {
	name: string;
	rest: boolean;
	listener: (...args: unknown[]) => Promise<unknown>;
}

declare module "discord.js" {
	export interface Client {
		func: Client_Functions;
		modules: Client_Modules;
		commands: Collection<string, Command>;
		subCommands: Collection<string, Command>;
		category: Category[];
		message_commands: Collection<string, Command>;
		player: LavalinkManager;
		invites: Collection<string, Collection<string, InviteCacheData>>;
		vanityInvites: Collection<Snowflake, VanityInviteData | null>;
		buttons: Collection<string, ButtonComponentHandler>;
		selectmenu: Collection<string, SelectMenuComponentHandler>;
		/**
		 * Every event listener bound by `loadEvent`, keyed by the event file's
		 * manifest path. Keeps the exact bound function so a hot-reload can
		 * detach it before binding the fresh module (`reloadEvent`), which a
		 * plain re-run of the loader could not do (it would double-fire).
		 */
		eventRegistry: Map<string, LoadedEventListener>;
		db: UnifiedDatabase;
		applicationsCommands: Collection<string, AnotherCommand>;
		iHorizon_Emojis: typeof emojis;
		/**
		 * Reloads `iHorizon_Emojis` from the shared emojis.json on disk. Set on
		 * every shard at boot (core.ts); the ShardingManager calls it through
		 * `broadcastEval` once a (re)sync rewrites the mapping, so each shard
		 * picks up freshly created emoji ids without a restart.
		 */
		reloadIHorizonEmojis?: () => void;
		/**
		 * Hot-swap the given changed source files into this shard in place
		 * (Tier 2, src/core/hotReload.ts). Set per shard at boot; the
		 * ShardingManager's deploy watcher calls it through broadcastEval on a
		 * soft deploy. Resolves to whether the swap applied (false ⇒ the manager
		 * falls back to a rolling restart).
		 */
		hotReloadSoft?: (changed: readonly string[]) => Promise<{
			ok: boolean;
			reason?: string;
			swapped?: string[];
			hardPaths?: string[];
			touchesCommands?: boolean;
		}>;
		giveawaysManager: GiveawayManager;
		content: BotContent[];
		timeCalculator: iHorizonTimeCalculator;
		version: typeof ClientVersion;
		assets: Assets;
		config: ConfigData;
		isModuled?: boolean;
		owners: string[];
		team: Team;
		notifier: StreamNotifier;
		kdenlive: KdenLive;
		svgfiles: Record<string, string>;
		memberCountManager: MemberCountModule;
		gatewayLink: GatewayLink;
		autoRenewManager: AutoRenew;
		emojisManager: EmojisManager;
		infrastructureMonitoring: InfrastructureMonitoring;
		nightmodeManager: NightModeManager;
		githubLinesManager: GithubLinesManager;
		temproleManager: TemproleManager;
		tempbanManager: TempbanManager;
		backup: typeof backup;
		// IN SHARD
		inShard: (guildId: string) => boolean;
		isMainShard: () => boolean;
		// END OF SHARD FUNCS

		/** HTML transcripts of a channel (sweety-html-transcripts, one instance: core.ts). */
		transcripts: Transcripts<TranscriptAdapter<DiscordJSFile>>;
		blogger: BloggerNotifier;
		email: Mailer;
		lastFMScrobbler: LastFMScrobblerManager;
		creator: User | null;
	}
}
