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

/**
 * Ava Music (https://heyava.fr): a free player gathering Deezer, Apple Music,
 * YouTube Music and SoundCloud. What it shares points at one of those
 * catalogues; nothing is ever played from Ava itself.
 *
 *   https://heyava.fr/s/{code}            a share (8 letters and digits)
 *   https://heyava.fr/lecteur/?s={code}   the same share, opened in the player
 *   https://heyava.fr/lecteur/playlist?user={userId}&id={playlistId}
 *                                         an Ava playlist, as the player shows it
 *
 * Read without an account:
 *   GET /api/share/{code} -> {kind, provider, id, title, artists, seconds, at}
 *     kind: track | album | artist | playlist | episode
 *     provider: deezer | apple | youTube | soundCloud (ava for a playlist,
 *     whose id is "{userId}/{playlistId}"; podcast for an episode)
 *   GET /api/account/profile/{userId}/playlist/{playlistId}
 *     -> {playlist: {name, owner, tracks: [{title, artist, seconds,
 *        playable: {provider, id, artists}}]}}
 *     A public playlist answers without an account (since 2026-12, cached
 *     60 s, 120 requests a minute per IP); a private or unknown playlist, or
 *     an unknown profile, is the same 404. The link copied from one's own
 *     playlist (`/lecteur/playlist?id=…`, no owner) cannot be read: a share
 *     or a profile link (`user=` and `id=`) can.
 *
 * An album or an artist comes back as its provider's own link, which the bot
 * already plays; a track or a playlist as metadata (handleAvaMusic).
 */

import { fetchJson } from "../common/http.js";
import type { RawPlaylist, RawTrack, Track } from "../common/types.js";

const ORIGIN = "https://heyava.fr";
const HOSTS = ["heyava.fr", "www.heyava.fr"];
// The player's own checks (share codes, playlist ids).
const SHARE_CODE = /^[A-Za-z0-9]{8}$/;
const USER_ID = /^[A-Za-z0-9]{1,64}$/;
const PLAYLIST_ID = /^[A-Za-z0-9_-]{1,64}$/;
const NUMERIC_ID = /^\d{1,20}$/;
const TIMEOUT_MS = 10_000;

/** An album or an artist: the page of its provider, played like any link. */
export interface AvaLink {
	type: "link";
	url: string;
	title: string;
}

export type AvaResult = RawTrack | RawPlaylist | AvaLink;

type AvaRef = { share: string } | { user: string; playlist: string };

/** What an Ava link points at, or null when it is not one this extractor reads. */
export function avaRef(input: string): AvaRef | null {
	let url: URL;
	try {
		url = new URL(input.trim());
	} catch {
		return null;
	}
	if (url.protocol !== "https:" && url.protocol !== "http:") return null;
	if (!HOSTS.includes(url.hostname.toLowerCase())) return null;

	const path = url.pathname.replace(/\/+$/, "");
	const share = /^\/s\/([^/]+)$/.exec(path)?.[1] ?? url.searchParams.get("s");
	if (share && SHARE_CODE.test(share)) return { share };

	if (path === "/lecteur/playlist") {
		const user = url.searchParams.get("user") ?? "";
		const playlist = url.searchParams.get("id") ?? "";
		if (USER_ID.test(user) && PLAYLIST_ID.test(playlist)) {
			return { user, playlist };
		}
	}
	return null;
}

/**
 * Any heyava.fr link: those it cannot read (a playlist of someone's own
 * library, `/lecteur/playlist?id=…` without its owner, or a private one)
 * then end in no result, never in a search of the link on other services.
 */
export function isAvaURL(input: string): boolean {
	try {
		return HOSTS.includes(new URL(input.trim()).hostname.toLowerCase());
	} catch {
		return false;
	}
}

const text = (value: unknown) =>
	typeof value === "string" ? value.trim() : "";
const seconds = (value: unknown) =>
	typeof value === "number" && Number.isFinite(value) && value > 0
		? Math.round(value)
		: 0;

/** A track's page on its provider; Deezer's is what the bot plays exactly. */
export function trackUrl(provider: string, id: string): string | null {
	switch (provider) {
		case "deezer":
			return NUMERIC_ID.test(id)
				? `https://www.deezer.com/track/${id}`
				: null;
		case "apple":
		case "appleMusic":
			return NUMERIC_ID.test(id)
				? `https://music.apple.com/us/song/song/${id}`
				: null;
		case "youTube":
			return /^[\w-]{11}$/.test(id)
				? `https://music.youtube.com/watch?v=${id}`
				: null;
		default:
			return null;
	}
}

/** An album's page on its provider: Deezer, Apple Music, or a YouTube Music playlist. */
function albumUrl(provider: string, id: string): string | null {
	if (provider === "deezer" && NUMERIC_ID.test(id)) {
		return `https://www.deezer.com/album/${id}`;
	}
	if (provider === "apple" && NUMERIC_ID.test(id)) {
		return `https://music.apple.com/us/album/album/${id}`;
	}
	if (provider === "youTube" && /^(OLAK5uy_|PL|RD)[\w-]+$/.test(id)) {
		return `https://music.youtube.com/playlist?list=${id}`;
	}
	return null;
}

/** An artist's page: Deezer only (its top tracks). */
function artistUrl(provider: string, id: string): string | null {
	return provider === "deezer" && NUMERIC_ID.test(id)
		? `https://www.deezer.com/artist/${id}`
		: null;
}

function song(
	title: string,
	artist: string,
	duration: number,
	url: string
): Track {
	return {
		type: "song",
		title,
		artist: { name: artist, url: "" },
		duration,
		url
	};
}

interface PlaylistBody {
	playlist?: {
		name?: unknown;
		owner?: unknown;
		tracks?: unknown;
	};
}

interface PlaylistTrack {
	title?: unknown;
	artist?: unknown;
	seconds?: unknown;
	playable?: { provider?: unknown; id?: unknown; artists?: unknown };
}

/** A public Ava playlist; private or unknown ones throw. */
export async function playlist(
	user: string,
	playlistId: string
): Promise<RawPlaylist> {
	if (!USER_ID.test(user) || !PLAYLIST_ID.test(playlistId)) {
		throw new Error("Invalid Ava playlist");
	}
	const body = await fetchJson<PlaylistBody>(
		`${ORIGIN}/api/account/profile/${user}/playlist/${playlistId}`,
		{ timeoutMs: TIMEOUT_MS }
	);
	const list = body?.playlist;
	if (!list) throw new Error("Ava playlist not found or private");
	const page = `${ORIGIN}/lecteur/playlist?user=${user}&id=${playlistId}`;
	const tracks = (Array.isArray(list.tracks) ? list.tracks : []).flatMap(
		(raw: PlaylistTrack): Track[] => {
			const title = text(raw?.title);
			if (!title) return [];
			const playable = raw.playable ?? {};
			const artists = Array.isArray(playable.artists)
				? playable.artists
						.filter((a) => typeof a === "string")
						.join(", ")
				: "";
			return [
				song(
					title,
					text(raw.artist) || artists,
					seconds(raw.seconds),
					trackUrl(text(playable.provider), text(playable.id)) ?? page
				)
			];
		}
	);
	return {
		type: "playlist",
		title: text(list.name),
		description: "",
		creator: text(list.owner)
			? { name: text(list.owner), url: "" }
			: undefined,
		numTracks: tracks.length,
		tracks
	};
}

interface ShareBody {
	kind?: unknown;
	provider?: unknown;
	id?: unknown;
	title?: unknown;
	artists?: unknown;
	seconds?: unknown;
}

/** What a share points at; null for what the bot cannot play (a podcast episode, a SoundCloud album). */
export async function fromShare(
	share: ShareBody,
	shareUrl: string
): Promise<AvaResult | null> {
	const provider = text(share.provider);
	const id = text(share.id);
	const title = text(share.title);
	switch (text(share.kind)) {
		case "track":
			return title
				? song(
						title,
						text(share.artists),
						seconds(share.seconds),
						trackUrl(provider, id) ?? shareUrl
					)
				: null;
		case "album": {
			const url = albumUrl(provider, id);
			return url ? { type: "link", url, title } : null;
		}
		case "artist": {
			const url = artistUrl(provider, id);
			return url ? { type: "link", url, title } : null;
		}
		case "playlist": {
			const [user, list] = id.split("/");
			return provider === "ava" && user && list
				? await playlist(user, list)
				: null;
		}
		default:
			return null;
	}
}

/** Reads an Ava link: a share, or a playlist as the player shows it. */
export async function ava(input: string): Promise<AvaResult | null> {
	const ref = avaRef(input);
	if (!ref) return null;
	if ("share" in ref) {
		const share = await fetchJson<ShareBody>(
			`${ORIGIN}/api/share/${ref.share}`,
			{ timeoutMs: TIMEOUT_MS }
		);
		return await fromShare(share ?? {}, `${ORIGIN}/s/${ref.share}`);
	}
	return await playlist(ref.user, ref.playlist);
}

export default ava;
