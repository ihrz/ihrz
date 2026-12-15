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

// One stored document per era of the backup format, with invented data.
// The legacy shapes follow what each era is known to have written: no
// `version`, fewer fields, and the oddities of each period (bare image
// hashes, `afk` missing, role ids in members, forums holding messages).

const PNG_B64 =
	"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

const message = (content: string, extra: Record<string, unknown> = {}) => ({
	username: "mothlight",
	avatar: "https://cdn.discordapp.com/avatars/301234567890123456/5d1e.webp",
	content,
	embeds: [],
	files: [],
	pinned: false,
	sentAt: "2023-05-02T18:40:11.204Z",
	...extra
});

/** 2023 to 2024-01: the npm package era. Full image URLs, `afk` set. */
export const npmEra = {
	name: "Old Lantern",
	iconURL:
		"https://cdn.discordapp.com/icons/1149857120345186304/3f2c9b1e.webp",
	iconBase64: PNG_B64,
	verificationLevel: 2,
	explicitContentFilter: 1,
	defaultMessageNotifications: 1,
	afk: { name: "Snoozing", timeout: 900 },
	widget: { enabled: false, channel: null },
	channels: {
		categories: [
			{
				name: "Information",
				permissions: [
					{ roleName: "@everyone", allow: "1024", deny: "2048" },
					{ roleName: "Lamplighters", allow: "2048", deny: "0" }
				],
				children: [
					{
						type: 0,
						name: "rules",
						nsfw: false,
						parent: "Information",
						topic: "Read this.",
						rateLimitPerUser: 0,
						isNews: false,
						permissions: [
							{
								roleName: "@everyone",
								allow: "66560",
								deny: "2048"
							}
						],
						messages: [
							message("second rule", {
								sentAt: "2023-05-03T10:00:00.000Z"
							}),
							message("first rule", { pinned: true })
						],
						threads: [
							{
								type: 11,
								name: "Questions",
								archived: true,
								autoArchiveDuration: 1440,
								locked: false,
								rateLimitPerUser: 0,
								messages: [message("a question")]
							}
						]
					}
				]
			}
		],
		others: [
			{
				type: 2,
				name: "Snoozing",
				bitrate: 64000,
				userLimit: 0,
				parent: null,
				permissions: []
			}
		]
	},
	roles: [
		{
			name: "Lamplighters",
			color: "#f5a623",
			hoist: true,
			permissions: "1099511627775",
			mentionable: true,
			position: 2,
			isEveryone: false
		},
		{
			name: "@everyone",
			color: "#000000",
			hoist: false,
			permissions: "1071698660929",
			mentionable: false,
			position: 0,
			isEveryone: true
		}
	],
	bans: [{ id: "1101934460837425152", reason: "Raid account" }],
	emojis: [
		{
			name: "lantern",
			url: "https://cdn.discordapp.com/emojis/1234567890123456789.webp"
		}
	],
	members: [],
	createdTimestamp: 1_683_000_000_000,
	guildID: "1149857120345186304",
	id: "1103000000000000000"
};

/** 2024-01 to 2025-08: the fork era. `afk` absent, URL without bytes, forum holding messages, member role ids. */
export const forkEra = {
	name: "Fork Hollow",
	iconURL:
		"https://cdn.discordapp.com/icons/1149857120345186304/9a8b7c6d.png",
	verificationLevel: 1,
	explicitContentFilter: 0,
	defaultMessageNotifications: 0,
	widget: { enabled: true, channel: "general" },
	channels: {
		categories: [],
		others: [
			{
				type: 0,
				name: "general",
				nsfw: false,
				parent: null,
				topic: null,
				rateLimitPerUser: 5,
				isNews: false,
				permissions: [{ roleName: "Muted", allow: "0", deny: "2048" }],
				messages: [],
				threads: [
					{
						type: 12,
						name: "Secret",
						archived: false,
						autoArchiveDuration: 60,
						locked: true,
						rateLimitPerUser: 0,
						messages: []
					}
				]
			},
			{
				type: 15,
				name: "help-desk",
				nsfw: false,
				parent: null,
				topic: "One post per problem.",
				rateLimitPerUser: 0,
				isNews: false,
				permissions: [],
				messages: [message("posted straight into the forum")],
				threads: []
			}
		]
	},
	roles: [
		{
			name: "Muted",
			color: "#000000",
			hoist: false,
			permissions: "0",
			mentionable: false,
			position: 1,
			isEveryone: false
		}
	],
	bans: [],
	emojis: [],
	members: [
		{
			userId: "412345678901234567",
			username: "ember.fox",
			discriminator: "0",
			avatarUrl: null,
			joinedTimestamp: 1_735_689_600_000,
			roles: ["1180000000000000777"],
			bot: false
		}
	],
	createdTimestamp: 1_720_000_000_000,
	guildID: "1149857120345186304",
	id: "1260000000000000000"
};

/** 2025-08 to 2026-11: the vendored era. Bare image hashes, community channels left out, stages with userLimit 0. */
export const vendoredEra = {
	name: "Vendored Glade",
	iconURL: "a_3f2c9b1e7d6a4c0b8e5f1a2d3c4b5a69",
	bannerURL: "b1b2b3b4",
	bannerBase64: PNG_B64,
	splashURL: "c1c2c3c4",
	verificationLevel: 3,
	explicitContentFilter: 2,
	defaultMessageNotifications: 1,
	afk: null,
	widget: { enabled: true, channel: "rules" },
	channels: {
		categories: [
			{
				name: "Stage",
				permissions: [],
				children: [
					{
						type: 13,
						name: "Town Hall",
						bitrate: 64000,
						userLimit: 0,
						parent: "Stage",
						permissions: [
							{
								roleName: "Speakers",
								allow: "4194304",
								deny: "0"
							}
						]
					}
				]
			}
		],
		others: []
	},
	roles: [
		{
			name: "Speakers",
			color: "#5b8def",
			hoist: false,
			permissions: "104324673",
			mentionable: false,
			position: 1,
			isEveryone: false
		}
	],
	bans: [],
	emojis: [{ name: "glade", base64: PNG_B64 }],
	members: [],
	createdTimestamp: 1_760_000_000_000,
	guildID: "1149857120345186304",
	id: "1420000000000000000"
};

/** Format 2, as written since 2026-11-09 (the specification's example, shortened). */
export function formatTwo() {
	return {
		version: 2,
		components: [
			"settings",
			"roles",
			"channels",
			"permissions",
			"emojis",
			"stickers",
			"bans",
			"automod",
			"events",
			"messages",
			"members"
		],
		name: "Lantern Hollow",
		verificationLevel: 2,
		explicitContentFilter: 2,
		defaultMessageNotifications: 1,
		afk: { name: "Snoozing", timeout: 900 },
		widget: { enabled: true, channel: "welcome" },
		channels: {
			categories: [
				{
					name: "Information",
					permissions: [
						{ roleName: "@everyone", allow: "1024", deny: "2048" },
						{ roleName: "Lamplighters", allow: "2048", deny: "0" }
					],
					children: [
						{
							type: 0,
							name: "rules",
							nsfw: false,
							rateLimitPerUser: 0,
							parent: "Information",
							topic: "Read this before anything else.",
							permissions: [
								{
									roleName: "@everyone",
									allow: "66560",
									deny: "2048"
								}
							],
							messages: [
								message("1. Be kind.", {
									pinned: true,
									sentAt: "2026-03-02T18:40:11.204Z"
								})
							],
							isNews: false,
							threads: [],
							defaultAutoArchiveDuration: 1440,
							communityRole: "rules"
						},
						{
							type: 0,
							name: "welcome",
							nsfw: false,
							rateLimitPerUser: 0,
							parent: "Information",
							topic: null,
							permissions: [],
							messages: [],
							isNews: false,
							threads: [],
							defaultAutoArchiveDuration: 1440
						}
					]
				},
				{
					name: "Community",
					permissions: [],
					children: [
						{
							type: 0,
							name: "general",
							nsfw: false,
							rateLimitPerUser: 5,
							parent: "Community",
							topic: "Talk about anything.",
							permissions: [
								{ roleName: "Muted", allow: "0", deny: "2048" },
								{
									roleName: "",
									userId: "412345678901234567",
									allow: "0",
									deny: "3072"
								}
							],
							messages: [
								message("Movie list is in the thread below.", {
									pinned: true,
									sentAt: "2026-12-10T21:14:03.512Z"
								}),
								message("@mothlight can we do a horror one?", {
									username: "ember.fox",
									files: [
										{
											name: "poster.png",
											attachment:
												"https://cdn.discordapp.com/attachments/1/2/poster.png"
										}
									],
									sentAt: "2026-12-10T20:58:41.007Z"
								})
							],
							isNews: false,
							threads: [
								{
									type: 11,
									name: "Movie night picks",
									archived: false,
									autoArchiveDuration: 10080,
									locked: false,
									invitable: null,
									rateLimitPerUser: 0,
									messages: [
										message("Vote with reactions!", {
											username: "ember.fox"
										})
									]
								}
							],
							defaultAutoArchiveDuration: 1440,
							defaultThreadRateLimitPerUser: 0
						},
						{
							type: 15,
							name: "help-desk",
							nsfw: false,
							rateLimitPerUser: 0,
							parent: "Community",
							topic: "One post per problem.",
							permissions: [],
							messages: [],
							isNews: false,
							threads: [
								{
									type: 11,
									name: "Bot not responding",
									archived: false,
									autoArchiveDuration: 4320,
									locked: false,
									invitable: null,
									rateLimitPerUser: 0,
									messages: [
										message(
											"Fixed, it was missing the Send Messages permission."
										),
										message(
											"The music bot ignores my commands.",
											{ username: "nightjar" }
										)
									]
								}
							],
							defaultAutoArchiveDuration: 4320,
							defaultThreadRateLimitPerUser: 0,
							forum: {
								availableTags: [
									{
										name: "Solved",
										moderated: true,
										emojiName: "✅"
									},
									{
										name: "Bug",
										moderated: false,
										emojiName: null
									}
								],
								defaultSortOrder: 0,
								defaultForumLayout: 1,
								defaultReaction: "👍"
							}
						},
						{
							type: 2,
							name: "Lounge",
							bitrate: 384000,
							userLimit: 0,
							parent: "Community",
							permissions: [],
							rtcRegion: null,
							videoQualityMode: 1,
							nsfw: false,
							rateLimitPerUser: 0
						}
					]
				}
			],
			others: [
				{
					type: 2,
					name: "Snoozing",
					bitrate: 8000,
					userLimit: 0,
					parent: null,
					permissions: [],
					rtcRegion: null,
					videoQualityMode: null,
					nsfw: false,
					rateLimitPerUser: 0
				}
			]
		},
		roles: [
			{
				name: "Lamplighters",
				color: "#f5a623",
				colors: {
					primaryColor: 16098851,
					secondaryColor: 16766720,
					tertiaryColor: null
				},
				hoist: true,
				permissions: "1099511627775",
				mentionable: true,
				position: 3,
				isEveryone: false,
				unicodeEmoji: null,
				iconBase64: PNG_B64
			},
			{
				name: "Members",
				color: "#5b8def",
				colors: {
					primaryColor: 5999087,
					secondaryColor: null,
					tertiaryColor: null
				},
				hoist: false,
				permissions: "104324673",
				mentionable: false,
				position: 2,
				isEveryone: false,
				unicodeEmoji: "🌙"
			},
			{
				name: "Muted",
				color: "#000000",
				colors: {
					primaryColor: 0,
					secondaryColor: null,
					tertiaryColor: null
				},
				hoist: false,
				permissions: "0",
				mentionable: false,
				position: 1,
				isEveryone: false,
				unicodeEmoji: null
			},
			{
				name: "@everyone",
				color: "#000000",
				colors: {
					primaryColor: 0,
					secondaryColor: null,
					tertiaryColor: null
				},
				hoist: false,
				permissions: "1071698660929",
				mentionable: false,
				position: 0,
				isEveryone: true,
				unicodeEmoji: null
			}
		],
		bans: [
			{ id: "1101934460837425152", reason: "Raid account" },
			{ id: "998877665544332211", reason: null }
		],
		emojis: [
			{ name: "lantern", base64: PNG_B64 },
			{
				name: "hollow_wave",
				url: "https://cdn.discordapp.com/emojis/1234567890123456789.webp?size=4096"
			}
		],
		stickers: [
			{
				name: "Moth",
				description: "Our mascot",
				tags: "butterfly",
				format: 1,
				base64: PNG_B64
			}
		],
		automod: [
			{
				name: "Block invite links",
				eventType: 1,
				triggerType: 1,
				triggerMetadata: {
					keywordFilter: ["*discord.gg/*"],
					regexPatterns: [],
					presets: [],
					allowList: ["discord.gg/lanternhollow"],
					mentionTotalLimit: null,
					mentionRaidProtectionEnabled: false
				},
				actions: [
					{
						type: 1,
						channel: null,
						durationSeconds: null,
						customMessage: "Invites are not allowed here."
					},
					{
						type: 2,
						channel: "welcome",
						durationSeconds: null,
						customMessage: null
					}
				],
				enabled: true,
				exemptRoles: ["Lamplighters"],
				exemptChannels: ["rules"]
			}
		],
		events: [
			{
				name: "Winter movie night",
				description: "Bring snacks.",
				start: 4_102_444_800_000,
				end: 4_102_452_000_000,
				entityType: 2,
				privacyLevel: 2,
				channel: "Lounge",
				location: null
			},
			{
				name: "Already happened",
				description: null,
				start: 1_000,
				end: null,
				entityType: 3,
				privacyLevel: 2,
				channel: null,
				location: "Park"
			}
		],
		members: [
			{
				userId: "301234567890123456",
				username: "mothlight",
				discriminator: "0",
				avatarUrl: null,
				joinedTimestamp: 1_704_067_200_000,
				nickname: "Moth",
				roles: ["Lamplighters", "Members"],
				bot: false
			},
			{
				userId: "412345678901234567",
				username: "ember.fox",
				discriminator: "0",
				avatarUrl: null,
				joinedTimestamp: 1_735_689_600_000,
				nickname: null,
				roles: ["Members", "Muted"],
				bot: false
			}
		],
		createdTimestamp: 1_796_983_200_000,
		guildID: "1149857120345186304",
		id: "1580886864691200000",
		description: "A cozy server for night owls.",
		preferredLocale: "en-US",
		premiumProgressBarEnabled: true,
		systemChannelFlags: 5,
		systemChannel: "welcome",
		rulesChannel: "rules",
		publicUpdatesChannel: "welcome",
		safetyAlertsChannel: "welcome",
		iconURL:
			"https://cdn.discordapp.com/icons/1149857120345186304/a_3f2c.gif?size=4096",
		iconBase64: PNG_B64,
		welcomeScreen: {
			enabled: true,
			description: "Pull up a chair.",
			channels: [
				{ channel: "rules", description: "Start here", emoji: "📜" },
				{ channel: "gone-channel", description: "Lost", emoji: null }
			]
		},
		incomplete: []
	};
}
