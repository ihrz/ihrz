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
 * Ports the AuthRestore Verify buttons already posted to the new link.
 *
 * The old button opened Discord's OAuth2 page with `state={guildId}`, a value
 * anyone can forge. The new one opens the gateway's Verify page
 * (`/api/ihorizon/v1/authrestore/{guildId}`), which starts OAuth2 with a
 * one-time state tied to the browser, PKCE and Discord's consent screen.
 * Until a panel is ported, the gateway sends its old link through the new
 * page anyway: nothing breaks, it only costs one more redirect.
 *
 * For every guild with an AuthRestore, the panel is the recorded message
 * (`{guildId}.GUILD.RESTORECORD`); when nothing is recorded (older panels
 * never were), the last 100 messages of each text channel are searched for
 * the bot's own messages that carry an old Verify button. Only the URL of
 * that button changes: the card, the label, the emoji and the other buttons
 * stay as they are. Running it twice changes nothing the second time.
 *
 * Usage: bun run tools/PortAuthRestorePanels.ts [--apply]   (dry run by default)
 */

import {
	REST,
	Routes,
	ChannelType,
	type APIChannel,
	type APIGuild,
	type APIMessage,
	type APIUser
} from "discord.js";

import { initializeDatabase } from "../src/core/database/index.js";
import {
	authRestoreStartLink,
	portVerifyLinks
} from "../src/core/functions/authRestoreHelper.js";
import logger from "../src/core/logger.js";
import { loadConfig } from "../src/core/modules/envConfig.js";

const config = await loadConfig();

const isDryRun = !process.argv.includes("--apply");
const rest = new REST({ version: "10" }).setToken(config.discord.token);

/** Every guild the bot is in, 200 per request (Discord's maximum). */
async function guildIds(): Promise<string[]> {
	const ids: string[] = [];
	for (;;) {
		const query = new URLSearchParams({ limit: "200" });
		if (ids.length) query.set("after", ids[ids.length - 1]);
		const page = (await rest.get(Routes.userGuilds(), {
			query
		})) as APIGuild[];
		ids.push(...page.map((guild) => guild.id));
		if (page.length < 200) return ids;
	}
}

/** The bot's messages carrying an old Verify button, in the guild's text channels. */
async function scanForPanels(
	guildId: string,
	botId: string
): Promise<APIMessage[]> {
	const channels = (
		(await rest
			.get(Routes.guildChannels(guildId))
			.catch(() => [])) as APIChannel[]
	).filter(
		(channel) =>
			channel.type === ChannelType.GuildText ||
			channel.type === ChannelType.GuildAnnouncement
	);
	const found: APIMessage[] = [];
	for (const channel of channels) {
		const messages = (await rest
			.get(Routes.channelMessages(channel.id), {
				query: new URLSearchParams({ limit: "100" })
			})
			.catch(() => null)) as APIMessage[] | null;
		for (const message of messages ?? []) {
			if (message.author.id !== botId) continue;
			if (portVerifyLinks(message.components ?? [], botId, "x").changed)
				found.push(message);
		}
	}
	return found;
}

const run = async () => {
	const gateway = config.api.HorizonGateway;
	if (!gateway) throw new Error("HORIZON_GATEWAY_URL is empty");
	const me = (await rest.get(Routes.user("@me"))) as APIUser;
	const database = await initializeDatabase(config.database);
	const authRestore = await database.table("authrestore");
	const ids = await guildIds();
	logger.log(`${ids.length} guilds to check`);

	const count = {
		ported: 0,
		alreadyNew: 0,
		noButton: 0,
		messageGone: 0,
		notTheBot: 0,
		noRestore: 0,
		scanned: 0
	};

	for (const guildId of ids) {
		const restore = (await authRestore.get(guildId)) as {
			config?: { roleId?: string };
		} | null;
		const record = (await database.get(`${guildId}.GUILD.RESTORECORD`)) as {
			channelId?: string;
			messageId?: string;
		} | null;
		const recorded = !!record?.channelId && !!record.messageId;
		if (!restore?.config?.roleId) {
			if (recorded) {
				count.noRestore++;
				logger.legacy(
					`[SKIP] ${guildId} button recorded but no AuthRestore`
				);
			}
			continue;
		}

		let messages: APIMessage[];
		if (recorded) {
			const message = (await rest
				.get(
					Routes.channelMessage(
						record!.channelId!,
						record!.messageId!
					)
				)
				.catch(() => null)) as APIMessage | null;
			if (!message) {
				count.messageGone++;
				logger.legacy(
					`[SKIP] ${guildId} message ${record!.channelId}/${record!.messageId} not found`
				);
				continue;
			}
			if (message.author.id !== me.id) {
				count.notTheBot++;
				continue;
			}
			messages = [message];
		} else {
			messages = await scanForPanels(guildId, me.id);
			count.scanned++;
			if (!messages.length) {
				count.noButton++;
				logger.legacy(
					`[SKIP] ${guildId} nothing recorded, no old Verify button found`
				);
				continue;
			}
		}

		const link = authRestoreStartLink(gateway, guildId);
		for (const message of messages) {
			const { components, changed } = portVerifyLinks(
				message.components ?? [],
				me.id,
				link
			);
			if (!changed) {
				const json = JSON.stringify(message.components ?? []);
				if (json.includes(link)) count.alreadyNew++;
				else {
					count.noButton++;
					logger.legacy(
						`[SKIP] ${guildId} no Verify button on the message`
					);
				}
				continue;
			}

			count.ported++;
			logger.legacy(
				`[${isDryRun ? "DRY-RUN" : "APPLY"}] ${guildId} ${message.channel_id}/${message.id}${recorded ? "" : " (found by search)"}: ${changed} button(s) -> ${link}`
			);
			if (isDryRun) continue;
			// Components only: a Components V2 message refuses `content`/`embeds`,
			// and its flag stays as it is.
			await rest
				.patch(Routes.channelMessage(message.channel_id, message.id), {
					body: { components }
				})
				.catch((error: unknown) => {
					count.ported--;
					logger.err(`${guildId}: edit refused: ${String(error)}`);
				});
		}
	}

	logger.log(
		`Finished. ported=${count.ported} alreadyNew=${count.alreadyNew} noButton=${count.noButton} messageGone=${count.messageGone} notTheBot=${count.notTheBot} noRestore=${count.noRestore} searched=${count.scanned}`
	);
	if (isDryRun) {
		logger.warn(
			"No message was edited. Re-run with --apply to port the buttons."
		);
	}
};

run()
	.then(() => process.exit(0))
	.catch((error) => {
		logger.err(error);
		process.exit(1);
	});
