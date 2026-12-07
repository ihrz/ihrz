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

import { GiveawayEndedStatus } from "../src/core/modules/giveawaysManager.ts";
import { DatabaseStructure } from "./database_structure.js";

export interface GiveawayRequirementBody {
	type: "none" | "invites" | "messages" | "roles";
	value: string | null;
}

export interface Giveaway {
	isValid: boolean;
	guildId: string;
	channelId: string;

	entries: string[];
	winners: string[] | string;
	winnerCount: number;

	prize: string;
	hostedBy: string;
	ended: GiveawayEndedStatus;

	expireIn: Date;
	duration?: number;

	/** A link, or `attachment://giveaway.*` when the image is a file of the giveaway's message. */
	embedImageURL: string | null;

	requirement: GiveawayRequirementBody;

	/** The server's settings when it started; absent (older giveaways) = iHorizon's embed. */
	look?: DatabaseStructure.GiveawayConfigSchema;
}

/** An image sent as a file, posted with the giveaway's message. */
export interface GiveawayImageFile {
	attachment: Buffer;
	name: string;
}

export interface GiveawayCreateOptions {
	duration: number;
	prize: string;
	winnerCount: number;
	hostedBy: string;
	embedImageURL: string | null;
	/** Wins over `embedImageURL`. */
	imageFile?: GiveawayImageFile | null;
	requirement: GiveawayRequirementBody;
}

export interface GiveawaysManagerOptions {
	storage: string;
	config: {
		botsCanWin: boolean;
		embedColor: string;
		embedColorEnd: string;
		reaction: string;
		forceUpdateEvery: number;
		endedGiveawaysLifetime: number;
	};
}

export interface GiveawayData {
	guildId?: string;
	messageId?: string;
}

export interface GiveawayFetch {
	entries: string | string[];
	winners: string | string[];
}
