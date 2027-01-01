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

import { Client, Partials, GatewayIntentBits, Options } from "discord.js";
import { initializeDatabase } from "./database";

import * as ClientVersion from "../version.js";
import * as core from "./core.js";

import { loadConfig } from "./modules/envConfig.js";

const config = await loadConfig();
import { setMaxListeners } from "events";
import { getOS } from "./getOS.js";
import { iHorizonTimeCalculator } from "./functions/ms.js";
import { installGuildConfigCache } from "./modules/guildConfigCache.js";
setMaxListeners(0);

const DISCORD_MESSAGE_SWEEP_LIFETIME_SECONDS = 60 * 60 * 8;
const DISCORD_MESSAGE_SWEEP_INTERVAL_SECONDS = 60 * 15;

global.getOS = getOS;

global.client = new Client({
	// Mass and role mentions are opt-in per message: user-provided text
	// (tags, option values echoed in replies) must never ping @everyone,
	// @here or a role.
	allowedMentions: { parse: ["users"], repliedUser: true },
	makeCache: Options.cacheWithLimits({
		MessageManager: 100
	}),
	sweepers: {
		messages: {
			interval: DISCORD_MESSAGE_SWEEP_INTERVAL_SECONDS,
			lifetime: DISCORD_MESSAGE_SWEEP_LIFETIME_SECONDS
		},
		users: {
			interval: 60 * 30,
			filter: () => (user) => user.bot
		},
		presences: {
			interval: 60 * 15,
			filter: () => (presence) => {
				return presence.status === "offline";
			}
		},
		threads: {
			interval: 60 * 30,
			lifetime: 60 * 60
		}
	},
	intents: [
		GatewayIntentBits.AutoModerationConfiguration,
		GatewayIntentBits.AutoModerationExecution,
		GatewayIntentBits.DirectMessageReactions,
		GatewayIntentBits.DirectMessages,
		GatewayIntentBits.DirectMessageTyping,
		GatewayIntentBits.GuildExpressions,
		GatewayIntentBits.GuildIntegrations,
		GatewayIntentBits.GuildInvites,
		GatewayIntentBits.GuildMembers,
		GatewayIntentBits.GuildMessageReactions,
		GatewayIntentBits.GuildMessages,
		GatewayIntentBits.GuildMessageTyping,
		GatewayIntentBits.GuildModeration,
		GatewayIntentBits.GuildPresences,
		GatewayIntentBits.GuildScheduledEvents,
		GatewayIntentBits.Guilds,
		GatewayIntentBits.GuildVoiceStates,
		GatewayIntentBits.GuildWebhooks,
		GatewayIntentBits.MessageContent,
		GatewayIntentBits.GuildMessagePolls,
		GatewayIntentBits.DirectMessagePolls
	],
	partials: [
		Partials.Channel,
		Partials.Message,
		Partials.GuildMember,
		Partials.GuildScheduledEvent,
		Partials.User,
		Partials.Reaction,
		Partials.ThreadMember,
		Partials.Poll,
		Partials.PollAnswer,
		Partials.SoundboardSound
	],
	enforceNonce: true,
	// Discord endpoints from package.json / .env: a self-hoster can point the
	// bot at another API / gateway / CDN without touching the code.
	rest: {
		api: ClientVersion.discord.apiUrl,
		cdn: ClientVersion.discord.cdnUrl,
		mediaProxy: ClientVersion.discord.mediaProxyUrl
	}
});

client.timeCalculator = new iHorizonTimeCalculator();

client.inShard = function (guildId: string): boolean {
	const shardId = client.shard?.ids?.[0] ?? 0;
	const totalShards = client.options.shardCount ?? 1;
	let guildShard: number | null = null;

	try {
		guildShard = Number((BigInt(guildId) >> 22n) % BigInt(totalShards));
	} catch {
		guildShard = shardId;
	}
	return guildShard === shardId;
};
client.isMainShard = function (): boolean {
	return (client.shard?.ids[0] ?? 0) === 0;
};

client.version = ClientVersion;
client.config = config;

client.db = await initializeDatabase(config.database);
installGuildConfigCache(client.db);

core.main(client);
