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

import { discord } from "../../../version.js";

// The invite host with the dot escaped, for the invite link regexes below.
const INVITE_HOST = discord.inviteUrl
	.replace(/^https?:\/\//, "")
	.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function isValidDiscordInvite(input: string): boolean {
	// Clean input by removing whitespace
	const trimmed = input.trim();

	// If empty, return false
	if (!trimmed) {
		return false;
	}

	// Regular expressions for different formats
	const patterns = [
		new RegExp(`^https://${INVITE_HOST}/[a-zA-Z0-9]+$`), // https://<invite-host>/<code>
		new RegExp(`^${INVITE_HOST}/[a-zA-Z0-9]+$`), // <invite-host>/<code>
		/^[a-zA-Z0-9]+$/ // <code> only
	];

	// Check if input matches any of the patterns
	return patterns.some((pattern) => pattern.test(trimmed));
}

export function isValidDiscordInviteCode(VanityCode: string): boolean {
	if (VanityCode.length > 32) {
		return false;
	}
	const regex = /^[a-z0-9]+(-[a-z0-9]+)*$/i;
	if (!regex.test(VanityCode)) {
		return false;
	}

	return true;
}
