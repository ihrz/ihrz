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
 * Each user's music library: playlists and liked tracks, table
 * `music_library`, format in types/database_structure.d.ts ("Music library").
 * Personal: a user only ever reads and changes their own (the dashboard's
 * `music.library*` actions run as the actor). Tracks are kept with their
 * encoded form, so a playlist plays without searching each track again.
 *
 * Limits: 20 playlists, 10000 tracks each, 5000 liked tracks. A playlist's
 * tracks and the liked tracks are kept in pages of 250, listed by an index
 * (no read ever loads a whole list it does not need). The writes of one user
 * are queued (one shard); the liked keys are cached a minute, they are read on
 * every poll of the dashboard's player.
 */

import { randomBytes } from "node:crypto";

import type { Track, UnresolvedTrack } from "lavalink-client";

import type { DatabaseStructure } from "../../../types/database_structure.js";
import { musicLibraryTable } from "../database/tables.js";

type LibraryTrack = DatabaseStructure.LibraryTrack;
type LibraryPlaylist = DatabaseStructure.LibraryPlaylist;

export const MAX_PLAYLISTS = 20;
export const MAX_PLAYLIST_TRACKS = 10_000;
// A playlist's tracks are kept in pages of 250 (`PP_`), listed by its index (`PT_`).
export const PLAYLIST_PAGE = 250;
export const MAX_PLAYLIST_PAGES = MAX_PLAYLIST_TRACKS / PLAYLIST_PAGE;
export const MAX_FAVORITES = 5000;
export const FAVORITES_PAGE = 250;
export const NAME_MAX = 50;

const plKey = (user: string) => `PL_${user}`;
const ptKey = (user: string, id: string) => `PT_${user}_${id}`;
const ppKey = (user: string, id: string, page: number) =>
	`PP_${user}_${id}_${page}`;
const fiKey = (user: string) => `FI_${user}`;
const fpKey = (user: string, page: number) => `FP_${user}_${page}`;
const shareKey = (shareId: string) => `SHARE_${shareId}`;

// A public link's id: 12 letters and digits, at least one letter (never
// mistaken for a numeric playlist id of a music site).
export const SHARE_ID = /^(?=[A-Za-z0-9]*[A-Za-z])[A-Za-z0-9]{12}$/;
const BASE62 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

// Where iHorizon's shared playlists live (HorizonGateway `[dashboard]
// musicDomain`); also in the allowed links (isAllowedLinks.ts).
export const SHARE_HOSTS: readonly string[] = ["music.ihorizon.org"];

/**
 * The id of an iHorizon shared playlist link
 * (`https://music.ihorizon.org/playlist/{shareId}`), else null. Only the
 * address is read: the tracks come from the bot's own library
 * (`sharedPlaylist`), nothing is downloaded from that site.
 */
export function shareIdFromUrl(url: string): string | null {
	try {
		const { hostname, pathname } = new URL(url);
		if (!SHARE_HOSTS.includes(hostname.toLowerCase().replace(/^www\./, "")))
			return null;
		const id = pathname.match(/^\/playlist\/([A-Za-z0-9]+)\/?$/)?.[1];
		return id && SHARE_ID.test(id) ? id : null;
	} catch {
		return null;
	}
}

export function newShareId(): string {
	for (;;) {
		const id = [...randomBytes(12)].map((b) => BASE62[b % 62]).join("");
		if (SHARE_ID.test(id)) return id;
	}
}

export class LibraryError extends Error {
	// Recognised by its name (hasErrorName), never with instanceof.
	override name = "LibraryError";
}
const refuse = (message: string): never => {
	throw new LibraryError(message);
};

// One write at a time per user.
const queues = new Map<string, Promise<unknown>>();
function serial<T>(user: string, run: () => Promise<T>): Promise<T> {
	const prev = queues.get(user) ?? Promise.resolve();
	const next = prev.catch(() => null).then(run);
	queues.set(user, next);
	void next
		.catch(() => null)
		.finally(() => {
			if (queues.get(user) === next) queues.delete(user);
		});
	return next;
}

/** The key that makes a track unique in a list. */
export function trackKey(track: {
	info?: { sourceName?: string | null; identifier?: string | null };
}): string | null {
	const id = track.info?.identifier;
	if (!id) return null;
	return `${track.info?.sourceName || "unknown"}:${id}`.slice(0, 300);
}

/** A playing or queued track, as kept in a library (null: not keepable). */
export function toLibraryTrack(
	track: Track | UnresolvedTrack | null | undefined,
	at = Date.now()
): LibraryTrack | null {
	if (!track?.encoded || !track.info) return null;
	const key = trackKey(track);
	if (!key) return null;
	const info = track.info as Track["info"];
	return {
		key,
		encoded: track.encoded,
		identifier: info.identifier,
		title: String(info.title ?? "").slice(0, 300),
		author: String(info.author ?? "").slice(0, 200),
		uri: info.uri ?? null,
		artworkUrl: info.artworkUrl ?? null,
		duration: info.isStream ? 0 : Math.max(0, Number(info.duration) || 0),
		isStream: !!info.isStream,
		isSeekable: info.isSeekable !== false,
		sourceName: info.sourceName ?? "unknown",
		isrc: info.isrc ?? null,
		at
	};
}

/** What lavalink-client's ManagerUtils.buildTrack takes back. */
export function toLavalinkTrack(track: LibraryTrack) {
	return {
		encoded: track.encoded,
		info: {
			identifier: track.identifier,
			title: track.title,
			author: track.author,
			length: track.duration,
			artworkUrl: track.artworkUrl,
			uri: track.uri ?? "",
			sourceName: track.sourceName,
			isSeekable: track.isSeekable,
			isStream: track.isStream,
			isrc: track.isrc
		},
		pluginInfo: {}
	};
}

export function cleanName(name: string): string {
	return name.replace(/\s+/g, " ").trim().slice(0, NAME_MAX);
}

export const MOSAIC = 4;

/** Up to 4 different artworks, in the playlist's order (one album four times is one cover). */
export function coversOf(tracks: LibraryTrack[]): string[] {
	const out: string[] = [];
	for (const t of tracks) {
		if (t.artworkUrl && !out.includes(t.artworkUrl)) out.push(t.artworkUrl);
		if (out.length === MOSAIC) break;
	}
	return out;
}

const summary = (
	base: Pick<LibraryPlaylist, "id" | "name" | "createdAt">,
	tracks: LibraryTrack[]
): LibraryPlaylist => ({
	...base,
	updatedAt: Date.now(),
	count: tracks.length,
	duration: tracks.reduce((n, t) => n + (t.isStream ? 0 : t.duration), 0),
	cover: tracks.find((t) => t.artworkUrl)?.artworkUrl ?? null,
	covers: coversOf(tracks)
});

// ---- Playlists ----

export async function listPlaylists(user: string): Promise<LibraryPlaylist[]> {
	const doc = (await musicLibraryTable.get(
		plKey(user)
	)) as DatabaseStructure.LibraryPlaylists | null;
	return Array.isArray(doc?.playlists) ? doc.playlists : [];
}

const savePlaylists = (user: string, playlists: LibraryPlaylist[]) =>
	musicLibraryTable.set(plKey(user), { playlists });

/*
 * A playlist's tracks, while one operation runs: `PT_{user}_{id}` is the
 * index (the keys, page by page), page n is `PP_{user}_{id}_{n}`. A `PT_`
 * that is still one array (kept before the pages) is read as the same pages
 * and rewritten in full by the next write. Pages are read once per operation
 * and only when needed.
 */
interface PlaylistStore {
	user: string;
	id: string;
	pages: string[][];
	// The old array form, until the next write rewrites it as pages.
	legacy: boolean;
	loaded: Map<number, LibraryTrack[]>;
	// Pages to write, and pages to delete (past the end), on commit.
	touched: Set<number>;
	dropped: Set<number>;
	indexChanged: boolean;
}

function chunk<T>(list: T[], size = PLAYLIST_PAGE): T[][] {
	const out: T[][] = [];
	for (let i = 0; i < list.length; i += size)
		out.push(list.slice(i, i + size));
	return out;
}

async function openStore(user: string, id: string): Promise<PlaylistStore> {
	const doc = (await musicLibraryTable.get(ptKey(user, id))) as
		DatabaseStructure.LibraryPlaylistIndex | LibraryTrack[] | null;
	const store: PlaylistStore = {
		user,
		id,
		pages: [],
		legacy: false,
		loaded: new Map(),
		touched: new Set(),
		dropped: new Set(),
		indexChanged: false
	};
	if (Array.isArray(doc)) {
		const pages = chunk(
			dedupe(doc.filter((t) => t && typeof t.key === "string"))
		);
		store.legacy = true;
		store.pages = pages.map((p) => p.map((t) => t.key));
		pages.forEach((p, n) => store.loaded.set(n, p));
	} else if (Array.isArray(doc?.pages)) {
		store.pages = doc.pages.map((p) =>
			Array.isArray(p) ? p.filter((k) => typeof k === "string") : []
		);
	}
	return store;
}

const sizeOf = (s: PlaylistStore) => s.pages.reduce((n, p) => n + p.length, 0);

/** Page n's tracks, in the index's order (a track the index lacks is left out). */
async function readPage(s: PlaylistStore, n: number): Promise<LibraryTrack[]> {
	const hit = s.loaded.get(n);
	if (hit) return hit;
	const keys = s.pages[n] ?? [];
	let page: LibraryTrack[] = [];
	if (keys.length) {
		const stored = (await musicLibraryTable.get(ppKey(s.user, s.id, n))) as
			LibraryTrack[] | null;
		const byKey = new Map(
			(Array.isArray(stored) ? stored : []).map((t) => [t.key, t])
		);
		page = keys
			.map((k) => byKey.get(k))
			.filter((t): t is LibraryTrack => !!t);
		// A key without its track (a write cut short): the index follows.
		if (page.length !== keys.length) {
			s.pages[n] = page.map((t) => t.key);
			s.indexChanged = true;
		}
	}
	s.loaded.set(n, page);
	return page;
}

/** `limit` tracks from `offset`, in the playlist's order. */
async function sliceOf(
	s: PlaylistStore,
	offset: number,
	limit: number
): Promise<LibraryTrack[]> {
	const out: LibraryTrack[] = [];
	let skip = Math.max(0, offset);
	for (let n = 0; n < s.pages.length && out.length < limit; n++) {
		const size = s.pages[n]!.length;
		if (skip >= size) {
			skip -= size;
			continue;
		}
		const page = await readPage(s, n);
		out.push(...page.slice(skip, skip + (limit - out.length)));
		skip = 0;
	}
	return out;
}

const allOf = (s: PlaylistStore) => sliceOf(s, 0, Number.POSITIVE_INFINITY);

/** Where the track at `at` (over the whole playlist) is: page and place in it. */
function locate(s: PlaylistStore, at: number): { n: number; i: number } {
	let left = at;
	for (let n = 0; n < s.pages.length; n++) {
		const size = s.pages[n]!.length;
		if (left < size) return { n, i: left };
		left -= size;
	}
	return refuse("track not found");
}

/** Every track again, in full pages (the old array, too many pages). */
function repage(s: PlaylistStore, tracks: LibraryTrack[]): void {
	const pages = chunk(tracks);
	for (let n = pages.length; n < s.pages.length; n++) s.dropped.add(n);
	s.pages = pages.map((p) => p.map((t) => t.key));
	s.loaded = new Map(pages.map((p, n) => [n, p]));
	s.touched = new Set(pages.map((_, n) => n));
	for (const n of s.touched) s.dropped.delete(n);
	s.indexChanged = true;
}

// Empty pages at the end go (an empty page in the middle stays: no key moves).
function trimEnd(s: PlaylistStore): void {
	while (s.pages.length && !s.pages.at(-1)!.length) {
		const n = s.pages.length - 1;
		s.pages.pop();
		s.loaded.delete(n);
		s.touched.delete(n);
		s.dropped.add(n);
	}
}

/** Writes what changed: the pages first, then the index, then the leftovers go. */
async function commit(s: PlaylistStore): Promise<void> {
	if (s.legacy) repage(s, await allOf(s));
	for (const n of s.touched)
		await musicLibraryTable.set(
			ppKey(s.user, s.id, n),
			s.loaded.get(n) ?? []
		);
	if (s.indexChanged || s.touched.size || s.dropped.size) {
		const index: DatabaseStructure.LibraryPlaylistIndex = {
			pages: s.pages
		};
		await musicLibraryTable.set(ptKey(s.user, s.id), index);
	}
	for (const n of s.dropped)
		if (n >= s.pages.length)
			await musicLibraryTable.delete(ppKey(s.user, s.id, n));
	s.legacy = false;
	s.touched.clear();
	s.dropped.clear();
	s.indexChanged = false;
}

/** The cover mosaic, read from the first pages only (as far as needed). */
async function coversFromStore(s: PlaylistStore): Promise<string[]> {
	const out: string[] = [];
	for (let n = 0; n < s.pages.length && out.length < MOSAIC; n++) {
		if (!s.pages[n]!.length) continue;
		for (const url of coversOf(await readPage(s, n)))
			if (!out.includes(url) && out.length < MOSAIC) out.push(url);
	}
	return out;
}

/** The playlist's summary after a change (`duration`: the new total). */
async function resummarise(
	s: PlaylistStore,
	playlist: LibraryPlaylist,
	duration: number,
	covers?: string[]
): Promise<LibraryPlaylist> {
	const mosaic = covers ?? (await coversFromStore(s));
	return {
		...playlist,
		updatedAt: Date.now(),
		count: sizeOf(s),
		duration: Math.max(0, duration),
		cover: mosaic[0] ?? null,
		covers: mosaic
	};
}

const playTime = (t: LibraryTrack) => (t.isStream ? 0 : t.duration);

/**
 * listPlaylists, with the mosaic of the playlists kept before `covers`
 * existed: computed from their first tracks and saved once (in the user's
 * write queue, so a write in progress is not undone).
 */
export async function listPlaylistsWithCovers(
	user: string
): Promise<LibraryPlaylist[]> {
	const playlists = await listPlaylists(user);
	if (!playlists.some((p) => !Array.isArray(p.covers))) return playlists;
	return serial(user, async () => {
		const fresh = await listPlaylists(user);
		let changed = false;
		for (const p of fresh) {
			if (Array.isArray(p.covers)) continue;
			p.covers = await coversFromStore(await openStore(user, p.id));
			changed = true;
		}
		if (changed) await savePlaylists(user, fresh);
		return fresh;
	});
}

async function findPlaylist(user: string, id: string) {
	const playlists = await listPlaylists(user);
	const index = playlists.findIndex((p) => p.id === id);
	if (index < 0) refuse("playlist not found");
	return { playlists, index, playlist: playlists[index]! };
}

/** Every track of a playlist (to play or copy it: up to 40 page reads). */
export async function playlistTracks(
	user: string,
	id: string
): Promise<{ playlist: LibraryPlaylist; tracks: LibraryTrack[] }> {
	const { playlist } = await findPlaylist(user, id);
	return { playlist, tracks: await allOf(await openStore(user, id)) };
}

/** `limit` tracks of a playlist from `offset`, and how many it holds. */
export async function playlistSlice(
	user: string,
	id: string,
	offset: number,
	limit: number
): Promise<{
	playlist: LibraryPlaylist;
	total: number;
	tracks: LibraryTrack[];
}> {
	const { playlist } = await findPlaylist(user, id);
	const store = await openStore(user, id);
	return {
		playlist,
		total: sizeOf(store),
		tracks: await sliceOf(store, offset, limit)
	};
}

/** One track of a playlist by its key (reads its page only), or null. */
export async function findPlaylistTrack(
	user: string,
	id: string,
	key: string
): Promise<LibraryTrack | null> {
	await findPlaylist(user, id);
	const store = await openStore(user, id);
	const n = store.pages.findIndex((p) => p.includes(key));
	if (n < 0) return null;
	return (await readPage(store, n)).find((t) => t.key === key) ?? null;
}

async function writeTracks(
	user: string,
	id: string,
	tracks: LibraryTrack[]
): Promise<void> {
	const store = await openStore(user, id);
	repage(store, tracks);
	await commit(store);
}

export function createPlaylist(
	user: string,
	rawName: string,
	first: LibraryTrack[] = []
): Promise<LibraryPlaylist> {
	return serial(user, async () => {
		const name = cleanName(rawName);
		if (!name) refuse("the playlist needs a name");
		const playlists = await listPlaylists(user);
		if (playlists.length >= MAX_PLAYLISTS)
			refuse(`at most ${MAX_PLAYLISTS} playlists`);
		if (playlists.some((p) => p.name.toLowerCase() === name.toLowerCase()))
			refuse("a playlist already has this name");
		let id = "";
		do id = randomBytes(4).toString("hex");
		while (playlists.some((p) => p.id === id));
		const tracks = dedupe(first).slice(0, MAX_PLAYLIST_TRACKS);
		const playlist = summary({ id, name, createdAt: Date.now() }, tracks);
		await writeTracks(user, id, tracks);
		await savePlaylists(user, [...playlists, playlist]);
		return playlist;
	});
}

export function renamePlaylist(
	user: string,
	id: string,
	rawName: string
): Promise<LibraryPlaylist> {
	return serial(user, async () => {
		const name = cleanName(rawName);
		if (!name) refuse("the playlist needs a name");
		const { playlists, index } = await findPlaylist(user, id);
		if (
			playlists.some(
				(p) =>
					p.id !== id && p.name.toLowerCase() === name.toLowerCase()
			)
		)
			refuse("a playlist already has this name");
		playlists[index] = {
			...playlists[index]!,
			name,
			updatedAt: Date.now()
		};
		await savePlaylists(user, playlists);
		return playlists[index]!;
	});
}

export function deletePlaylist(user: string, id: string): Promise<void> {
	return serial(user, async () => {
		const { playlists, playlist } = await findPlaylist(user, id);
		const store = await openStore(user, id);
		await savePlaylists(
			user,
			playlists.filter((p) => p.id !== id)
		);
		if (!store.legacy)
			for (let n = 0; n < store.pages.length; n++)
				await musicLibraryTable.delete(ppKey(user, id, n));
		await musicLibraryTable.delete(ptKey(user, id));
		if (playlist.shareId)
			await musicLibraryTable.delete(shareKey(playlist.shareId));
	});
}

function dedupe(tracks: LibraryTrack[]): LibraryTrack[] {
	const seen = new Set<string>();
	return tracks.filter((t) => !seen.has(t.key) && seen.add(t.key));
}

// Changes the tracks of a playlist (in the user's queue) and keeps its
// summary in step. `edit` answers the new summary, or null when nothing
// changed (nothing is written then).
function editTracks<T>(
	user: string,
	id: string,
	edit: (
		store: PlaylistStore,
		playlist: LibraryPlaylist
	) => Promise<{ playlist: LibraryPlaylist | null; result: T }>
): Promise<{ playlist: LibraryPlaylist; result: T }> {
	return serial(user, async () => {
		const { playlists, index, playlist } = await findPlaylist(user, id);
		const store = await openStore(user, id);
		const { playlist: next, result } = await edit(store, playlist);
		if (!next) return { playlist, result };
		await commit(store);
		playlists[index] = next;
		await savePlaylists(user, playlists);
		return { playlist: next, result };
	});
}

/** Adds tracks at the end; the ones already there are skipped. */
export function addToPlaylist(user: string, id: string, add: LibraryTrack[]) {
	return editTracks<{ added: number; skipped: number }>(
		user,
		id,
		async (s, playlist) => {
			const have = new Set(s.pages.flat());
			const fresh = dedupe(add).filter((t) => !have.has(t.key));
			if (!fresh.length)
				return { playlist: null, result: { added: 0, skipped: 0 } };
			const count = sizeOf(s);
			if (count >= MAX_PLAYLIST_TRACKS)
				refuse(
					`a playlist holds at most ${MAX_PLAYLIST_TRACKS} tracks`
				);
			const kept = fresh.slice(0, MAX_PLAYLIST_TRACKS - count);
			// Too many pages for what is added (half empty after removals):
			// everything is written again in full pages first.
			const lastSize = s.pages.at(-1)?.length ?? PLAYLIST_PAGE;
			const free = PLAYLIST_PAGE - lastSize;
			const extra = Math.ceil(
				Math.max(0, kept.length - free) / PLAYLIST_PAGE
			);
			if (s.pages.length + extra > MAX_PLAYLIST_PAGES)
				repage(s, await allOf(s));
			let last = s.pages.length - 1;
			if (last >= 0) await readPage(s, last);
			for (const t of kept) {
				if (last < 0 || s.pages[last]!.length >= PLAYLIST_PAGE) {
					s.pages.push([]);
					last++;
					s.loaded.set(last, []);
					s.dropped.delete(last);
				}
				s.pages[last]!.push(t.key);
				s.loaded.get(last)!.push(t);
				s.touched.add(last);
			}
			// Added at the end: the mosaic only grows from them.
			const covers = Array.isArray(playlist.covers)
				? coversOf([
						...playlist.covers.map(
							(url) => ({ artworkUrl: url }) as LibraryTrack
						),
						...kept
					])
				: undefined;
			const duration =
				playlist.duration + kept.reduce((n, t) => n + playTime(t), 0);
			return {
				playlist: await resummarise(s, playlist, duration, covers),
				result: {
					added: kept.length,
					skipped: fresh.length - kept.length
				}
			};
		}
	);
}

export function removeFromPlaylist(user: string, id: string, key: string) {
	return editTracks(user, id, async (s, playlist) => {
		const n = s.pages.findIndex((p) => p.includes(key));
		if (n < 0) refuse("track not found");
		const page = await readPage(s, n);
		const gone = page.find((t) => t.key === key);
		s.loaded.set(
			n,
			page.filter((t) => t.key !== key)
		);
		s.pages[n] = s.pages[n]!.filter((k) => k !== key);
		s.touched.add(n);
		trimEnd(s);
		const affectsCovers =
			!Array.isArray(playlist.covers) ||
			(!!gone?.artworkUrl && playlist.covers.includes(gone.artworkUrl));
		return {
			playlist: await resummarise(
				s,
				playlist,
				playlist.duration - (gone ? playTime(gone) : 0),
				affectsCovers ? undefined : playlist.covers
			),
			result: null
		};
	});
}

/** Moves the track at `from` to `to` (places over the whole playlist). */
export function movePlaylistTrack(
	user: string,
	id: string,
	from: number,
	to: number
) {
	return editTracks(user, id, async (s, playlist) => {
		const total = sizeOf(s);
		if (from >= total || to >= total) refuse("track not found");
		const a = locate(s, from);
		const b = locate(s, to);
		let moved: LibraryTrack | undefined;
		if (a.n === b.n) {
			const page = [...(await readPage(s, a.n))];
			[moved] = page.splice(a.i, 1);
			page.splice(b.i, 0, moved!);
			s.loaded.set(a.n, page);
			s.pages[a.n] = page.map((t) => t.key);
			s.touched.add(a.n);
		} else {
			// Across pages: the pages between are read, reordered, and keep
			// their sizes.
			const lo = Math.min(a.n, b.n);
			const hi = Math.max(a.n, b.n);
			const sizes: number[] = [];
			const span: LibraryTrack[] = [];
			let base = 0;
			for (let n = 0; n < lo; n++) base += s.pages[n]!.length;
			for (let n = lo; n <= hi; n++) {
				const page = await readPage(s, n);
				sizes.push(page.length);
				span.push(...page);
			}
			[moved] = span.splice(from - base, 1);
			span.splice(to - base, 0, moved!);
			let at = 0;
			sizes.forEach((size, k) => {
				const page = span.slice(at, at + size);
				at += size;
				s.loaded.set(lo + k, page);
				s.pages[lo + k] = page.map((t) => t.key);
				s.touched.add(lo + k);
			});
		}
		return {
			playlist: await resummarise(
				s,
				playlist,
				playlist.duration,
				moved?.artworkUrl || !Array.isArray(playlist.covers)
					? undefined
					: playlist.covers
			),
			result: null
		};
	});
}

// ---- Liked tracks ----

const keysCache = new Map<string, { at: number; keys: Set<string> }>();
const KEYS_TTL = 60_000;
// Bumped by each like / unlike: a read that started before it (music.state
// polls all the time) must not put the old hearts back in the cache.
const keysGen = new Map<string, number>();

/** After a write: the cache holds what was just written, older reads are void. */
function keysWritten(
	user: string,
	index: DatabaseStructure.LibraryFavoritesIndex
): void {
	keysGen.set(user, (keysGen.get(user) ?? 0) + 1);
	keysCache.set(user, { at: Date.now(), keys: new Set(index.pages.flat()) });
}

async function favoritesIndex(
	user: string
): Promise<DatabaseStructure.LibraryFavoritesIndex> {
	const doc = (await musicLibraryTable.get(
		fiKey(user)
	)) as DatabaseStructure.LibraryFavoritesIndex | null;
	return { pages: Array.isArray(doc?.pages) ? doc.pages : [] };
}

/** The keys of the user's liked tracks. */
export async function favoriteKeys(user: string): Promise<Set<string>> {
	const hit = keysCache.get(user);
	if (hit && Date.now() - hit.at < KEYS_TTL) return hit.keys;
	const gen = keysGen.get(user) ?? 0;
	const keys = new Set((await favoritesIndex(user)).pages.flat());
	// A like landed while this read was out: what it read is already old.
	if ((keysGen.get(user) ?? 0) !== gen)
		return keysCache.get(user)?.keys ?? keys;
	keysCache.set(user, { at: Date.now(), keys });
	return keys;
}

export async function favoritesCount(user: string): Promise<number> {
	return (await favoriteKeys(user)).size;
}

/** Likes (or unlikes) a track. Answers whether it is liked now. */
export function setFavorite(
	user: string,
	track: LibraryTrack,
	liked: boolean
): Promise<boolean> {
	return serial(user, async () => {
		const index = await favoritesIndex(user);
		const pageOf = index.pages.findIndex((p) => p.includes(track.key));
		if (liked === pageOf >= 0) return liked;
		if (!liked) {
			await removeFavoriteAt(user, index, pageOf, track.key);
			return false;
		}
		if (index.pages.reduce((n, p) => n + p.length, 0) >= MAX_FAVORITES)
			refuse(`at most ${MAX_FAVORITES} liked tracks`);
		let last = index.pages.length - 1;
		if (last < 0 || index.pages[last]!.length >= FAVORITES_PAGE) {
			index.pages.push([]);
			last++;
		}
		const stored = (await musicLibraryTable.get(fpKey(user, last))) as
			LibraryTrack[] | null;
		const page = Array.isArray(stored) ? stored : [];
		page.push(track);
		index.pages[last]!.push(track.key);
		await musicLibraryTable.set(fpKey(user, last), page);
		await musicLibraryTable.set(fiKey(user), index);
		keysWritten(user, index);
		return true;
	});
}

/** Unlikes a track by its key. */
export function removeFavorite(user: string, key: string): Promise<void> {
	return serial(user, async () => {
		const index = await favoritesIndex(user);
		const pageOf = index.pages.findIndex((p) => p.includes(key));
		if (pageOf < 0) refuse("track not found");
		await removeFavoriteAt(user, index, pageOf, key);
	});
}

async function removeFavoriteAt(
	user: string,
	index: DatabaseStructure.LibraryFavoritesIndex,
	page: number,
	key: string
): Promise<void> {
	const stored = (await musicLibraryTable.get(fpKey(user, page))) as
		LibraryTrack[] | null;
	const tracks = (Array.isArray(stored) ? stored : []).filter(
		(t) => t.key !== key
	);
	index.pages[page] = index.pages[page]!.filter((k) => k !== key);
	// An emptied last page goes; a page in the middle stays (keys move nowhere).
	if (!index.pages[page]!.length && page === index.pages.length - 1) {
		index.pages.pop();
		await musicLibraryTable.delete(fpKey(user, page));
	} else {
		await musicLibraryTable.set(fpKey(user, page), tracks);
	}
	await musicLibraryTable.set(fiKey(user), index);
	keysWritten(user, index);
}

/** Liked tracks, the latest first: `offset`, `limit` over all of them. */
export async function favoritesPage(
	user: string,
	offset: number,
	limit: number
): Promise<{ count: number; tracks: LibraryTrack[] }> {
	const { pages } = await favoritesIndex(user);
	const count = pages.reduce((n, p) => n + p.length, 0);
	const out: LibraryTrack[] = [];
	let skip = offset;
	for (let n = pages.length - 1; n >= 0 && out.length < limit; n--) {
		const size = pages[n]!.length;
		if (skip >= size) {
			skip -= size;
			continue;
		}
		const stored = (await musicLibraryTable.get(fpKey(user, n))) as
			LibraryTrack[] | null;
		const page = (Array.isArray(stored) ? stored : []).slice().reverse();
		out.push(...page.slice(skip, skip + (limit - out.length)));
		skip = 0;
	}
	return { count, tracks: out };
}

/** A liked track by its key, or null. */
export async function findFavorite(
	user: string,
	key: string
): Promise<LibraryTrack | null> {
	const { pages } = await favoritesIndex(user);
	const n = pages.findIndex((p) => p.includes(key));
	if (n < 0) return null;
	const stored = (await musicLibraryTable.get(fpKey(user, n))) as
		LibraryTrack[] | null;
	return (
		(Array.isArray(stored) ? stored : []).find((t) => t.key === key) ?? null
	);
}

/** Every liked track, the latest first (to play them). */
export async function allFavorites(
	user: string,
	max = MAX_FAVORITES
): Promise<LibraryTrack[]> {
	return (await favoritesPage(user, 0, max)).tracks;
}

// ---- Public links ----

/** Gives a playlist a public link (or takes it away). */
export function setShared(
	user: string,
	id: string,
	shared: boolean
): Promise<LibraryPlaylist> {
	return serial(user, async () => {
		const { playlists, index, playlist } = await findPlaylist(user, id);
		if (shared && !playlist.shareId) {
			let shareId = newShareId();
			while (await musicLibraryTable.has(shareKey(shareId)))
				shareId = newShareId();
			const link: DatabaseStructure.LibraryShare = {
				userId: user,
				playlistId: id
			};
			await musicLibraryTable.set(shareKey(shareId), link);
			playlists[index] = { ...playlist, shareId };
		} else if (!shared && playlist.shareId) {
			await musicLibraryTable.delete(shareKey(playlist.shareId));
			playlists[index] = { ...playlist, shareId: null };
		} else return playlist;
		await savePlaylists(user, playlists);
		return playlists[index]!;
	});
}

/** A playlist behind a public link, while it is still shared. */
export async function sharedPlaylist(shareId: string): Promise<{
	userId: string;
	playlist: LibraryPlaylist;
	tracks: LibraryTrack[];
} | null> {
	if (!SHARE_ID.test(shareId)) return null;
	const link = (await musicLibraryTable.get(
		shareKey(shareId)
	)) as DatabaseStructure.LibraryShare | null;
	if (!link?.userId || !link.playlistId) return null;
	const playlist = (await listPlaylists(link.userId)).find(
		(p) => p.id === link.playlistId && p.shareId === shareId
	);
	if (!playlist) return null;
	return {
		userId: link.userId,
		playlist,
		tracks: await allOf(await openStore(link.userId, playlist.id))
	};
}

/** `name`, or `name (2)`, `name (3)`… when the user already has it. */
export async function freeName(user: string, raw: string): Promise<string> {
	const base = cleanName(raw) || "Playlist";
	const taken = new Set(
		(await listPlaylists(user)).map((p) => p.name.toLowerCase())
	);
	if (!taken.has(base.toLowerCase())) return base;
	for (let n = 2; n < 100; n++) {
		const suffix = ` (${n})`;
		const name = base.slice(0, NAME_MAX - suffix.length) + suffix;
		if (!taken.has(name.toLowerCase())) return name;
	}
	return base;
}

/** Tests only. */
export const __libraryTest = { keysCache, keysGen, queues };
