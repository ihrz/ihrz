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

import { readyTables } from "../readyTables.ts";
import { beforeEach, describe, expect, mock, test } from "bun:test";

import { createWorld, pathTable } from "./world.ts";

const backups = pathTable();
const metas = pathTable();
const schedules = pathTable();
mock.module("../../src/Events/client/ready.js", () =>
	readyTables({
		backupsTable: backups,
		metasTable: metas,
		backupSchedulesTable: schedules
	})
);

const { createForUser, load } =
	await import("../../src/core/backup/src/jobs.ts");
const store = await import("../../src/core/backup/src/store.ts");
const { isGuildBusy, isUserCreating } =
	await import("../../src/core/backup/src/locks.ts");
const { runDueBackupSchedules } =
	await import("../../src/core/backup/src/schedule.ts");
const { MAX_BACKUPS_PER_USER } =
	await import("../../src/core/backup/src/components.ts");

const USER = "301234567890123456";

const rejection = (p: Promise<unknown>) =>
	p.then(
		() => null,
		(error: Error) => error
	);

function fillIndex(
	entries: Record<string, { auto?: boolean; guildId?: string }>
) {
	for (const [id, entry] of Object.entries(entries)) {
		metas.rows.set("BACKUPS", {
			...((metas.rows.get("BACKUPS") as object) ?? {}),
			[USER]: {
				...(((metas.rows.get("BACKUPS") as Record<string, object>) ??
					{})[USER] ?? {}),
				[id]: {
					guildName: "g",
					categoryCount: 0,
					channelCount: 0,
					...entry
				}
			}
		});
		backups.rows.set(id, { id, name: "g" });
	}
}

beforeEach(() => {
	backups.rows.clear();
	metas.rows.clear();
	schedules.rows.clear();
});

describe("createForUser", () => {
	test("saves the document and the owner's index entry", async () => {
		const w = createWorld();
		const category = w.channel({ name: "Info", type: 4 });
		w.channel({ name: "rules", type: 0, parentId: category.id });
		w.channel({ name: "Lounge", type: 2 });
		const { data, count } = await createForUser(w.guild as never, USER, [
			"channels",
			"nope"
		]);

		expect(count).toBe(1);
		expect(data.components).toEqual(["channels"]);
		expect(await backups.get(data.id)).toMatchObject({
			id: data.id,
			version: 2
		});
		expect(await store.getUserBackups(USER)).toEqual({
			[data.id]: {
				guildName: "Live Server",
				guildId: w.guild.id,
				createdTimestamp: data.createdTimestamp,
				components: ["channels"],
				auto: false,
				categoryCount: 1,
				channelCount: 2
			}
		});
	});

	test("refuses past the per-user limit unless told to bypass it", async () => {
		const full: Record<string, object> = {};
		for (let i = 0; i < MAX_BACKUPS_PER_USER; i++)
			full[String(500 + i)] = {};
		fillIndex(full);
		const w = createWorld();
		const error = await rejection(
			createForUser(w.guild as never, USER, ["bans"])
		);
		expect(error?.name).toBe("BackupLimitError");
		expect(error?.message).toBe("Backup limit reached");

		const { data, count } = await createForUser(
			w.guild as never,
			USER,
			["bans"],
			{
				auto: true,
				bypassLimit: true
			}
		);
		expect(count).toBe(MAX_BACKUPS_PER_USER + 1);
		expect((await store.getUserBackups(USER))[data.id].auto).toBe(true);
	});

	test("keeps nothing when no part could be read", async () => {
		const w = createWorld();
		w.guild.bans.fetch = async () => {
			throw new Error("Missing Permissions");
		};
		const error = await rejection(
			createForUser(w.guild as never, USER, ["bans"])
		);
		expect(error?.name).toBe("BackupEmptyError");
		expect(error?.message).toBe("Nothing could be read");
		expect(backups.rows.size).toBe(0);
		expect(await store.getUserBackups(USER)).toEqual({});
	});

	test("one operation at a time per user and per server", async () => {
		const w = createWorld();
		const other = createWorld();
		let release!: () => void;
		const gate = new Promise<void>((resolve) => (release = resolve));
		const fetchBans = w.guild.bans.fetch;
		w.guild.bans.fetch = async (opts) => {
			await gate;
			return fetchBans(opts);
		};
		const running = createForUser(w.guild as never, USER, ["bans"]);
		expect(isUserCreating(USER)).toBe(true);
		expect(isGuildBusy(w.guild.id)).toBe(true);

		const sameUser = await rejection(
			createForUser(other.guild as never, USER, ["bans"])
		);
		expect(sameUser?.name).toBe("BackupBusyError");
		const sameGuild = await rejection(
			load({ name: "x" } as never, w.guild as never)
		);
		expect(sameGuild?.name).toBe("BackupBusyError");

		release();
		await running;
		expect(isUserCreating(USER)).toBe(false);
		expect(isGuildBusy(w.guild.id)).toBe(false);
	});
});

describe("store", () => {
	test("fetches a normalised document with its size", async () => {
		await backups.set("1103000000000000000", {
			name: "Old",
			roles: [],
			channels: { categories: [], others: [] },
			bans: [],
			emojis: [],
			members: []
		});
		const fetched = await store.fetchBackup("1103000000000000000");
		expect(fetched.id).toBe("1103000000000000000");
		expect(fetched.data.stickers).toEqual([]);
		expect(fetched.data.afk).toBeNull();
		expect(fetched.size).toBeGreaterThan(0);
		expect(Number.isInteger(fetched.size * 100)).toBe(true);
		expect(await store.list()).toEqual(["1103000000000000000"]);
	});

	test("a missing backup or a path-like id is not found", async () => {
		for (const id of ["999", "1.roles", "", "abc"]) {
			const error = await rejection(store.fetchBackup(id));
			expect(error?.message).toBe("No backup found");
		}
		const error = await rejection(
			load("999", createWorld().guild as never)
		);
		expect(error?.message).toBe("No backup found");
	});

	test("removeForUser deletes the document and the index entry", async () => {
		fillIndex({ "700": {}, "701": {} });
		await store.removeForUser(USER, "700");
		expect(await backups.get("700")).toBeUndefined();
		expect(Object.keys(await store.getUserBackups(USER))).toEqual(["701"]);
		await store.remove("701");
		expect(await backups.get("701")).toBeUndefined();
		expect(Object.keys(await store.getUserBackups(USER))).toEqual(["701"]);
	});

	test("load restores a stored backup by id", async () => {
		const source = createWorld();
		source.bans.set("1101934460837425152", {
			user: { id: "1101934460837425152" },
			reason: "spam"
		});
		const { data } = await createForUser(source.guild as never, USER, [
			"bans"
		]);
		const target = createWorld();
		const report = await load(data.id, target.guild as never);
		expect(report).toEqual({ bans: { ok: 1, failed: 0 } });
		expect(target.calls("ban.create")).toEqual([
			"ban.create 1101934460837425152 spam"
		]);
	});
});

describe("scheduled backups", () => {
	const WEEK = { every: 1, unit: "week" as const };

	function scheduledServer() {
		const w = createWorld();
		const dms: string[] = [];
		Object.assign(w.guild, { ownerId: USER });
		const client = {
			guilds: { cache: new Map([[w.guild.id, w.guild]]) },
			users: {
				fetch: async () => ({
					send: async (p: unknown) => void dms.push(JSON.stringify(p))
				})
			},
			func: {
				getLanguageData: async () => ({
					backup_schedule_dm_failed: "failed on ${guildName}",
					backup_schedule_dm_limit: "limit ${max} on ${guildName}"
				})
			}
		};
		return { w, dms, client };
	}

	async function due(guildId: string, extra: Record<string, unknown> = {}) {
		await schedules.set(guildId, {
			ownerId: USER,
			...WEEK,
			components: ["bans"],
			nextRunAt: Date.now() - 1000,
			lastRunAt: null,
			lastError: null,
			...extra
		});
	}

	test("rotates the oldest automatic backup of the server once the new one is saved", async () => {
		const { w, client } = scheduledServer();
		const autos: Record<string, object> = {};
		for (let i = 0; i < 5; i++)
			autos[String(100 + i)] = { auto: true, guildId: w.guild.id };
		fillIndex({
			...autos,
			"500": { auto: false, guildId: w.guild.id },
			"200": { auto: true, guildId: "other" }
		});
		await due(w.guild.id);

		await runDueBackupSchedules(client as never);

		const index = await store.getUserBackups(USER);
		expect(index["100"]).toBeUndefined();
		expect(await backups.get("100")).toBeUndefined();
		for (const kept of ["101", "102", "103", "104", "500", "200"])
			expect(index[kept]).toBeDefined();
		const fresh = Object.keys(index).filter((id) => id.length > 5);
		expect(fresh).toHaveLength(1);
		expect(index[fresh[0]]).toMatchObject({
			auto: true,
			guildId: w.guild.id,
			components: ["bans"]
		});
		const record = (await schedules.get(w.guild.id)) as {
			nextRunAt: number;
			lastRunAt: number;
			lastError: null;
		};
		expect(record.lastError).toBeNull();
		expect(record.lastRunAt).toBeGreaterThan(0);
		expect(record.nextRunAt).toBeGreaterThan(Date.now());
	});

	test("never removes a manual backup: the owner is told once", async () => {
		const { w, client, dms } = scheduledServer();
		const manuals: Record<string, object> = {};
		for (let i = 0; i < MAX_BACKUPS_PER_USER; i++)
			manuals[String(500 + i)] = { auto: false, guildId: w.guild.id };
		fillIndex(manuals);
		await due(w.guild.id);
		await runDueBackupSchedules(client as never);
		expect(Object.keys(await store.getUserBackups(USER))).toHaveLength(
			MAX_BACKUPS_PER_USER
		);
		expect(
			((await schedules.get(w.guild.id)) as { lastError: string })
				.lastError
		).toBe("limit");
		expect(dms).toHaveLength(1);
		expect(dms[0]).toContain(
			`limit ${MAX_BACKUPS_PER_USER} on Live Server`
		);

		await due(w.guild.id, { lastError: "limit" });
		await runDueBackupSchedules(client as never);
		expect(dms).toHaveLength(1);
	});

	test("an incomplete run keeps nothing and reports the failure", async () => {
		const { w, client, dms } = scheduledServer();
		w.guild.bans.fetch = async () => {
			throw new Error("Missing Permissions");
		};
		await schedules.set(w.guild.id, {
			ownerId: USER,
			...WEEK,
			components: ["bans", "channels"],
			nextRunAt: Date.now() - 1000,
			lastRunAt: null,
			lastError: null
		});
		await runDueBackupSchedules(client as never);
		expect(await store.getUserBackups(USER)).toEqual({});
		expect(backups.rows.size).toBe(0);
		expect(
			((await schedules.get(w.guild.id)) as { lastError: string })
				.lastError
		).toBe("failed");
		expect(dms[0]).toContain("failed on Live Server");
	});

	test("a new server owner turns the schedule off", async () => {
		const { w, client } = scheduledServer();
		Object.assign(w.guild, { ownerId: "999999999999999999" });
		await due(w.guild.id);
		await runDueBackupSchedules(client as never);
		expect(await schedules.get(w.guild.id)).toBeUndefined();
		expect(backups.rows.size).toBe(0);
	});
});
