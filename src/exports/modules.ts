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

// Generated from src/core/modules by src/core/modules/exportsManifest.ts.
// Do not edit: `bun run dev` or `bun run gen:exports` rewrites it.

import * as m0 from "../core/modules/aboutCards.ts";
import * as m1 from "../core/modules/antiSpamEngine.ts";
import * as m2 from "../core/modules/appealServer.ts";
import * as m3 from "../core/modules/audioNode.ts";
import * as m4 from "../core/modules/auditEntry.ts";
import * as m5 from "../core/modules/authRestoreImage.ts";
import * as m6 from "../core/modules/autoPause.ts";
import * as m7 from "../core/modules/automodRules.ts";
import * as m8 from "../core/modules/autorenewManager.ts";
import * as m9 from "../core/modules/backupPanels.ts";
import * as m10 from "../core/modules/boostMessage.ts";
import * as m11 from "../core/modules/botAdditions.ts";
import * as m12 from "../core/modules/channelLock.ts";
import * as m13 from "../core/modules/communityMessages.ts";
import * as m14 from "../core/modules/confessionManager.ts";
import * as m15 from "../core/modules/dangerousPermissions.ts";
import * as m16 from "../core/modules/economyCards.ts";
import * as m17 from "../core/modules/economyLock.ts";
import * as m18 from "../core/modules/emojiImport.ts";
import * as m19 from "../core/modules/emojisManager.ts";
import * as m20 from "../core/modules/envConfig.ts";
import * as m21 from "../core/modules/errorManager.ts";
import * as m22 from "../core/modules/expiringStore.ts";
import * as m23 from "../core/modules/exportsManifest.ts";
import * as m24 from "../core/modules/gatewayLink.ts";
import * as m25 from "../core/modules/gatewayLinkHandlers.ts";
import * as m26 from "../core/modules/githubLinesManager.ts";
import * as m27 from "../core/modules/giveawayLook.ts";
import * as m28 from "../core/modules/giveawaysDatabaseManager.ts";
import * as m29 from "../core/modules/giveawaysManager.ts";
import * as m30 from "../core/modules/googleForms.ts";
import * as m31 from "../core/modules/guildConfigCache.ts";
import * as m32 from "../core/modules/guildWelcome.ts";
import * as m33 from "../core/modules/h247Manager.ts";
import * as m34 from "../core/modules/h247ShardHint.ts";
import * as m35 from "../core/modules/honeypotManager.ts";
import * as m36 from "../core/modules/infrastructureMonitoringManager.ts";
import * as m37 from "../core/modules/lastFMScrobblerManager.ts";
import * as m38 from "../core/modules/lastfmCards.ts";
import * as m39 from "../core/modules/logCard.ts";
import * as m40 from "../core/modules/logsEngine.ts";
import * as m41 from "../core/modules/mailTemplates.ts";
import * as m42 from "../core/modules/memberArrival.ts";
import * as m43 from "../core/modules/memberCountManager.ts";
import * as m44 from "../core/modules/memberToolsManager.ts";
import * as m45 from "../core/modules/mentionAssistant.ts";
import * as m46 from "../core/modules/moderationOps.ts";
import * as m47 from "../core/modules/musicApo.ts";
import * as m48 from "../core/modules/musicApoState.ts";
import * as m49 from "../core/modules/musicAutocomplete.ts";
import * as m50 from "../core/modules/musicCards.ts";
import * as m51 from "../core/modules/musicChanges.ts";
import * as m52 from "../core/modules/musicControls.ts";
import * as m53 from "../core/modules/musicCrossfadeSkip.ts";
import * as m54 from "../core/modules/musicHistory.ts";
import * as m55 from "../core/modules/musicHistoryView.ts";
import * as m56 from "../core/modules/musicLibrary.ts";
import * as m57 from "../core/modules/musicLibraryPanel.ts";
import * as m58 from "../core/modules/musicLibraryPlay.ts";
import * as m59 from "../core/modules/musicLibraryView.ts";
import * as m60 from "../core/modules/musicLove.ts";
import * as m61 from "../core/modules/musicResume.ts";
import * as m62 from "../core/modules/musicSearchCache.ts";
import * as m63 from "../core/modules/musicVolume.ts";
import * as m64 from "../core/modules/nextTrackSync.ts";
import * as m65 from "../core/modules/nightModeManager.ts";
import * as m66 from "../core/modules/nowPlayingPanel.ts";
import * as m67 from "../core/modules/oauthJoinNotes.ts";
import * as m68 from "../core/modules/pfpsManager.ts";
import * as m69 from "../core/modules/playerManager.ts";
import * as m70 from "../core/modules/podiumCard.ts";
import * as m71 from "../core/modules/prefixReply.ts";
import * as m72 from "../core/modules/prevnamesHistory.ts";
import * as m73 from "../core/modules/protectionEngine.ts";
import * as m74 from "../core/modules/queuePanel.ts";
import * as m75 from "../core/modules/reactionBoard.ts";
import * as m76 from "../core/modules/releaseNotifier.ts";
import * as m77 from "../core/modules/resources.ts";
import * as m78 from "../core/modules/scheduleCards.ts";
import * as m79 from "../core/modules/serverAudit.ts";
import * as m80 from "../core/modules/shardBundle.ts";
import * as m81 from "../core/modules/shardInfoCard.ts";
import * as m82 from "../core/modules/shardLogChannel.ts";
import * as m83 from "../core/modules/shardShutdown.ts";
import * as m84 from "../core/modules/slashLogStore.ts";
import * as m85 from "../core/modules/socialCards.ts";
import * as m86 from "../core/modules/statsAnalytics.ts";
import * as m87 from "../core/modules/statsCanvas.ts";
import * as m88 from "../core/modules/statsCommand.ts";
import * as m89 from "../core/modules/statsPage.ts";
import * as m90 from "../core/modules/statusPanelCard.ts";
import * as m91 from "../core/modules/stickyMessageManager.ts";
import * as m92 from "../core/modules/suggestionManager.ts";
import * as m93 from "../core/modules/supportRole.ts";
import * as m94 from "../core/modules/tempRoleManager.ts";
import * as m95 from "../core/modules/tempVoiceBlock.ts";
import * as m96 from "../core/modules/tempbanManager.ts";
import * as m97 from "../core/modules/ticketThreads.ts";
import * as m98 from "../core/modules/ticketTranscripts.ts";
import * as m99 from "../core/modules/ticketsManager.ts";
import * as m100 from "../core/modules/trackClock.ts";
import * as m101 from "../core/modules/ttsManager.ts";
import * as m102 from "../core/modules/uiCard.ts";
import * as m103 from "../core/modules/uptimeKuma.ts";
import * as m104 from "../core/modules/verification.ts";
import * as m105 from "../core/modules/verificationDecisions.ts";
import * as m106 from "../core/modules/voiceModes.ts";
import * as m107 from "../core/modules/warnSystem.ts";

const files: Record<string, unknown> = {
	"aboutCards.ts": m0,
	"antiSpamEngine.ts": m1,
	"appealServer.ts": m2,
	"audioNode.ts": m3,
	"auditEntry.ts": m4,
	"authRestoreImage.ts": m5,
	"autoPause.ts": m6,
	"automodRules.ts": m7,
	"autorenewManager.ts": m8,
	"backupPanels.ts": m9,
	"boostMessage.ts": m10,
	"botAdditions.ts": m11,
	"channelLock.ts": m12,
	"communityMessages.ts": m13,
	"confessionManager.ts": m14,
	"dangerousPermissions.ts": m15,
	"economyCards.ts": m16,
	"economyLock.ts": m17,
	"emojiImport.ts": m18,
	"emojisManager.ts": m19,
	"envConfig.ts": m20,
	"errorManager.ts": m21,
	"expiringStore.ts": m22,
	"exportsManifest.ts": m23,
	"gatewayLink.ts": m24,
	"gatewayLinkHandlers.ts": m25,
	"githubLinesManager.ts": m26,
	"giveawayLook.ts": m27,
	"giveawaysDatabaseManager.ts": m28,
	"giveawaysManager.ts": m29,
	"googleForms.ts": m30,
	"guildConfigCache.ts": m31,
	"guildWelcome.ts": m32,
	"h247Manager.ts": m33,
	"h247ShardHint.ts": m34,
	"honeypotManager.ts": m35,
	"infrastructureMonitoringManager.ts": m36,
	"lastFMScrobblerManager.ts": m37,
	"lastfmCards.ts": m38,
	"logCard.ts": m39,
	"logsEngine.ts": m40,
	"mailTemplates.ts": m41,
	"memberArrival.ts": m42,
	"memberCountManager.ts": m43,
	"memberToolsManager.ts": m44,
	"mentionAssistant.ts": m45,
	"moderationOps.ts": m46,
	"musicApo.ts": m47,
	"musicApoState.ts": m48,
	"musicAutocomplete.ts": m49,
	"musicCards.ts": m50,
	"musicChanges.ts": m51,
	"musicControls.ts": m52,
	"musicCrossfadeSkip.ts": m53,
	"musicHistory.ts": m54,
	"musicHistoryView.ts": m55,
	"musicLibrary.ts": m56,
	"musicLibraryPanel.ts": m57,
	"musicLibraryPlay.ts": m58,
	"musicLibraryView.ts": m59,
	"musicLove.ts": m60,
	"musicResume.ts": m61,
	"musicSearchCache.ts": m62,
	"musicVolume.ts": m63,
	"nextTrackSync.ts": m64,
	"nightModeManager.ts": m65,
	"nowPlayingPanel.ts": m66,
	"oauthJoinNotes.ts": m67,
	"pfpsManager.ts": m68,
	"playerManager.ts": m69,
	"podiumCard.ts": m70,
	"prefixReply.ts": m71,
	"prevnamesHistory.ts": m72,
	"protectionEngine.ts": m73,
	"queuePanel.ts": m74,
	"reactionBoard.ts": m75,
	"releaseNotifier.ts": m76,
	"resources.ts": m77,
	"scheduleCards.ts": m78,
	"serverAudit.ts": m79,
	"shardBundle.ts": m80,
	"shardInfoCard.ts": m81,
	"shardLogChannel.ts": m82,
	"shardShutdown.ts": m83,
	"slashLogStore.ts": m84,
	"socialCards.ts": m85,
	"statsAnalytics.ts": m86,
	"statsCanvas.ts": m87,
	"statsCommand.ts": m88,
	"statsPage.ts": m89,
	"statusPanelCard.ts": m90,
	"stickyMessageManager.ts": m91,
	"suggestionManager.ts": m92,
	"supportRole.ts": m93,
	"tempRoleManager.ts": m94,
	"tempVoiceBlock.ts": m95,
	"tempbanManager.ts": m96,
	"ticketThreads.ts": m97,
	"ticketTranscripts.ts": m98,
	"ticketsManager.ts": m99,
	"trackClock.ts": m100,
	"ttsManager.ts": m101,
	"uiCard.ts": m102,
	"uptimeKuma.ts": m103,
	"verification.ts": m104,
	"verificationDecisions.ts": m105,
	"voiceModes.ts": m106,
	"warnSystem.ts": m107
};

export default files;
