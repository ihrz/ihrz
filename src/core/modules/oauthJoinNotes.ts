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

// Short-lived notes from the gateway: a member it just added via OAuth2
// `guilds.join` (dashboard support-join, AuthRestore, verification). Discord
// reports no inviter for such arrivals, so the welcome side would say "invited
// by Unknown"; the gateway tells us the real source over bot_link
// (`guild.member.oauth-joined`), kept here until the welcome runs.

export type OAuthJoinSource = "dashboard" | "authrestore" | "verify";

const NOTE_TTL_MS = 3 * 60 * 1000;

interface Note {
	source: OAuthJoinSource;
	expires: number;
}

const notes = new Map<string, Note>();

const keyOf = (guildId: string, userId: string): string =>
	`${guildId}:${userId}`;

/** Remember that the gateway added this member via OAuth2 (bot_link event). */
export function rememberOAuthJoin(
	guildId: string,
	userId: string,
	source: OAuthJoinSource
): void {
	const now = Date.now();
	for (const [k, n] of notes) if (n.expires <= now) notes.delete(k);
	notes.set(keyOf(guildId, userId), { source, expires: now + NOTE_TTL_MS });
}

/**
 * The OAuth2 source for this arrival (consumed once), or null when there is no
 * fresh note. Expired notes are dropped.
 */
export function takeOAuthJoin(
	guildId: string,
	userId: string
): OAuthJoinSource | null {
	const key = keyOf(guildId, userId);
	const note = notes.get(key);
	if (!note) return null;
	notes.delete(key);
	return note.expires > Date.now() ? note.source : null;
}
