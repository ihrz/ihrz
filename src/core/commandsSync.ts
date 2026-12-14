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
	REST,
	Routes,
	Client,
	ApplicationCommand,
	PermissionFlagsBits
} from "discord.js";
import logger from "./logger.js";

export function removePermissionProperties(obj: unknown): unknown {
	// If obj is an array, map through its elements
	if (Array.isArray(obj)) {
		return obj.map((item) => removePermissionProperties(item));
	}

	// If obj is not an object or is null, return it as is
	if (typeof obj !== "object" || obj === null) {
		return obj;
	}

	// Create a new object to store cleaned properties
	const cleanedObj: Record<string, unknown> = {};

	// Iterate through object properties
	for (const [key, value] of Object.entries(obj)) {
		// Skip permission-related properties
		// threadPermission, botPermission: bigints like permission, read by the executor only.
		if (
			key === "perm" ||
			key === "permission" ||
			key === "threadPermission" ||
			key === "botPermission"
		) {
			continue;
		}

		// Recursively clean nested objects/arrays
		cleanedObj[key] = removePermissionProperties(value);
	}

	return cleanedObj;
}

// One name per bit: discord.js keeps deprecated aliases (for example
// ManageEmojisAndStickers and ManageGuildExpressions share a bit), and the
// later entry is the current name.
const PERMISSION_NAMES_BY_BIT = new Map<bigint, string>(
	Object.entries(PermissionFlagsBits).map(([name, flag]) => [flag, name])
);

export function readablePermissionNames(permission: unknown): string[] {
	const values = Array.isArray(permission) ? permission : [permission];
	const names = new Set<string>();

	for (const value of values) {
		if (typeof value !== "bigint" && typeof value !== "number") continue;

		const bits = BigInt(value);
		if (bits === 0n) continue;

		for (const [flag, name] of PERMISSION_NAMES_BY_BIT) {
			if ((bits & flag) === flag) names.add(name);
		}
	}

	return [...names];
}

// Spreadable fragment: { permissions } when at least one bit is set, else {}.
export function readablePermissionField(permission: unknown): {
	permissions?: string[];
} {
	const names = readablePermissionNames(permission);
	return names.length > 0 ? { permissions: names } : {};
}

// Spreadable fragment for what the bot itself needs: { botPermissions } when set, else {}.
export function readableBotPermissionField(permission: unknown): {
	botPermissions?: string[];
} {
	const names = readablePermissionNames(permission);
	return names.length > 0 ? { botPermissions: names } : {};
}

// Same walk as removePermissionProperties, but a "permission" is exported as
// a readable "permissions" array of PermissionFlagsBits names (never a bigint).
// Only meant for the commands.json export, never for the Discord sync.
// The result keeps the input's shape (minus perm/permission): its readers
// (ready.ts, tests) walk it freely, so it stays untyped on the way out.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function withReadablePermissions(obj: unknown): any {
	if (Array.isArray(obj)) {
		return obj.map((item) => withReadablePermissions(item));
	}

	if (typeof obj !== "object" || obj === null) {
		return obj;
	}

	const cleanedObj: Record<string, unknown> = {};

	for (const [key, value] of Object.entries(obj)) {
		if (key === "perm" || key === "threadPermission") continue;

		if (key === "permission") {
			Object.assign(cleanedObj, readablePermissionField(value));
			continue;
		}

		// What the bot itself needs: its own readable array, `botPermissions`.
		if (key === "botPermission") {
			Object.assign(cleanedObj, readableBotPermissionField(value));
			continue;
		}

		cleanedObj[key] = withReadablePermissions(value);
	}

	return cleanedObj;
}

// commands.json export only: options sorted A→Z by name at every level
// (subcommands, groups, arguments), plain code point order like the
// commands, so the file stays stable between boots. Never for the Discord
// sync, where required options must come first.
export function sortedOptions(options: unknown): unknown {
	if (!Array.isArray(options)) return options;
	return [...options]
		.map((option) =>
			option && typeof option === "object" && "options" in option
				? { ...option, options: sortedOptions(option.options) }
				: option
		)
		.sort((a, b) => {
			const x = String(a?.name ?? "");
			const y = String(b?.name ?? "");
			return x < y ? -1 : x > y ? 1 : 0;
		});
}

// The Entry Point command ("Launch", type 4) that Discord creates when the app's Activities are enabled: a bulk
// overwrite without it is refused WHOLE ("You cannot remove this app's Entry Point command in a bulk update
// operation"), so no slash command was published anymore. It is sent back as Discord has it (id, handler…).
export const PRIMARY_ENTRY_POINT = 4;

export function entryPointCommands(
	existing: unknown
): Record<string, unknown>[] {
	if (!Array.isArray(existing)) return [];
	return existing
		.filter(
			(c): c is Record<string, unknown> =>
				!!c && typeof c === "object" && c.type === PRIMARY_ENTRY_POINT
		)
		.map((c) => {
			const keep: Record<string, unknown> = {};
			for (const k of [
				"id",
				"name",
				"name_localizations",
				"description",
				"description_localizations",
				"type",
				"handler",
				"integration_types",
				"contexts",
				"default_member_permissions",
				"nsfw"
			])
				if (c[k] !== undefined) keep[k] = c[k];
			return keep;
		});
}

export async function synchronizeCommands(client: Client): Promise<void> {
	try {
		const rest = new REST().setToken(
			process.env.BOT_TOKEN || client.config.discord.token
		);
		const appCmds = client.applicationsCommands.map((command) => ({
			name: command.name,
			type: command.type,
			integration_types: command.integration_types,
			contexts: command.contexts
		}));

		const slashCommands =
			client.commands?.map((command) => {
				const commandData = {
					name: command.name,
					name_localizations: command.name_localizations,
					type: command.type,
					description: command.description,
					description_localizations:
						command.description_localizations,
					options: removePermissionProperties(command.options) || [],
					integration_types: command.integration_types || [0],
					contexts: command.contexts || [0]
				};
				return commandData;
			}) || [];

		// Kept as is: Discord refuses a bulk update that would remove it.
		const entryPoints = entryPointCommands(
			await rest
				.get(Routes.applicationCommands(String(client.user?.id)))
				.catch(() => [])
		);
		const allCommands = [...slashCommands, ...appCmds, ...entryPoints];

		logger.log(
			`${client.config.console.emojis.LOAD} >> Currently, ${client.commands?.size || 0} Slash Commands (/) are waiting for refreshing.`
				.white
		);
		logger.log(
			`${client.config.console.emojis.LOAD} >> Currently, ${client.applicationsCommands?.size || 0} application commands ([]) are waiting for refreshing.`
				.white
		);

		const data = await rest.put(
			Routes.applicationCommands(String(client.user?.id)),
			{ body: allCommands }
		);

		logger.log(
			`${client.config.console.emojis.OK} >> Currently, ${(data as ApplicationCommand[]).length} applications are now synchronized.`
				.white
		);
	} catch (error) {
		logger.err(error);
		throw error;
	}
}
