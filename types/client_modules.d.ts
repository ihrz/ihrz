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

export interface Client_Modules {
	aboutCards: typeof import("../src/core/modules/aboutCards.js");
	antiSpamEngine: typeof import("../src/core/modules/antiSpamEngine.js");
	appealServer: typeof import("../src/core/modules/appealServer.js");
	audioNode: typeof import("../src/core/modules/audioNode.js");
	auditEntry: typeof import("../src/core/modules/auditEntry.js");
	authRestoreImage: typeof import("../src/core/modules/authRestoreImage.js");
	autoPause: typeof import("../src/core/modules/autoPause.js");
	automodRules: typeof import("../src/core/modules/automodRules.js");
	autorenewManager: typeof import("../src/core/modules/autorenewManager.js");
	backupPanels: typeof import("../src/core/modules/backupPanels.js");
	boostMessage: typeof import("../src/core/modules/boostMessage.js");
	botAdditions: typeof import("../src/core/modules/botAdditions.js");
	channelLock: typeof import("../src/core/modules/channelLock.js");
	communityMessages: typeof import("../src/core/modules/communityMessages.js");
	confessionManager: typeof import("../src/core/modules/confessionManager.js");
	dangerousPermissions: typeof import("../src/core/modules/dangerousPermissions.js");
	economyCards: typeof import("../src/core/modules/economyCards.js");
	economyLock: typeof import("../src/core/modules/economyLock.js");
	emojiImport: typeof import("../src/core/modules/emojiImport.js");
	emojisManager: typeof import("../src/core/modules/emojisManager.js");
	envConfig: typeof import("../src/core/modules/envConfig.js");
	errorManager: typeof import("../src/core/modules/errorManager.js");
	expiringStore: typeof import("../src/core/modules/expiringStore.js");
	exportsManifest: typeof import("../src/core/modules/exportsManifest.js");
	gatewayLink: typeof import("../src/core/modules/gatewayLink.js");
	gatewayLinkHandlers: typeof import("../src/core/modules/gatewayLinkHandlers.js");
	githubLinesManager: typeof import("../src/core/modules/githubLinesManager.js");
	giveawayLook: typeof import("../src/core/modules/giveawayLook.js");
	giveawaysDatabaseManager: typeof import("../src/core/modules/giveawaysDatabaseManager.js");
	giveawaysManager: typeof import("../src/core/modules/giveawaysManager.js");
	googleForms: typeof import("../src/core/modules/googleForms.js");
	guildConfigCache: typeof import("../src/core/modules/guildConfigCache.js");
	guildWelcome: typeof import("../src/core/modules/guildWelcome.js");
	h247Manager: typeof import("../src/core/modules/h247Manager.js");
	h247ShardHint: typeof import("../src/core/modules/h247ShardHint.js");
	honeypotManager: typeof import("../src/core/modules/honeypotManager.js");
	infrastructureMonitoringManager: typeof import("../src/core/modules/infrastructureMonitoringManager.js");
	lastFMScrobblerManager: typeof import("../src/core/modules/lastFMScrobblerManager.js");
	lastfmCards: typeof import("../src/core/modules/lastfmCards.js");
	logCard: typeof import("../src/core/modules/logCard.js");
	logsEngine: typeof import("../src/core/modules/logsEngine.js");
	mailTemplates: typeof import("../src/core/modules/mailTemplates.js");
	memberArrival: typeof import("../src/core/modules/memberArrival.js");
	memberCountManager: typeof import("../src/core/modules/memberCountManager.js");
	memberToolsManager: typeof import("../src/core/modules/memberToolsManager.js");
	mentionAssistant: typeof import("../src/core/modules/mentionAssistant.js");
	moderationOps: typeof import("../src/core/modules/moderationOps.js");
	musicApo: typeof import("../src/core/modules/musicApo.js");
	musicApoState: typeof import("../src/core/modules/musicApoState.js");
	musicAutocomplete: typeof import("../src/core/modules/musicAutocomplete.js");
	musicCards: typeof import("../src/core/modules/musicCards.js");
	musicChanges: typeof import("../src/core/modules/musicChanges.js");
	musicControls: typeof import("../src/core/modules/musicControls.js");
	musicCrossfadeSkip: typeof import("../src/core/modules/musicCrossfadeSkip.js");
	musicHistory: typeof import("../src/core/modules/musicHistory.js");
	musicHistoryView: typeof import("../src/core/modules/musicHistoryView.js");
	musicLibrary: typeof import("../src/core/modules/musicLibrary.js");
	musicLibraryPanel: typeof import("../src/core/modules/musicLibraryPanel.js");
	musicLibraryPlay: typeof import("../src/core/modules/musicLibraryPlay.js");
	musicLibraryView: typeof import("../src/core/modules/musicLibraryView.js");
	musicLove: typeof import("../src/core/modules/musicLove.js");
	musicResume: typeof import("../src/core/modules/musicResume.js");
	musicSearchCache: typeof import("../src/core/modules/musicSearchCache.js");
	musicVolume: typeof import("../src/core/modules/musicVolume.js");
	nextTrackSync: typeof import("../src/core/modules/nextTrackSync.js");
	nightModeManager: typeof import("../src/core/modules/nightModeManager.js");
	nowPlayingPanel: typeof import("../src/core/modules/nowPlayingPanel.js");
	oauthJoinNotes: typeof import("../src/core/modules/oauthJoinNotes.js");
	pfpsManager: typeof import("../src/core/modules/pfpsManager.js");
	playerManager: typeof import("../src/core/modules/playerManager.js");
	podiumCard: typeof import("../src/core/modules/podiumCard.js");
	prefixReply: typeof import("../src/core/modules/prefixReply.js");
	prevnamesHistory: typeof import("../src/core/modules/prevnamesHistory.js");
	protectionEngine: typeof import("../src/core/modules/protectionEngine.js");
	queuePanel: typeof import("../src/core/modules/queuePanel.js");
	reactionBoard: typeof import("../src/core/modules/reactionBoard.js");
	releaseNotifier: typeof import("../src/core/modules/releaseNotifier.js");
	resources: typeof import("../src/core/modules/resources.js");
	scheduleCards: typeof import("../src/core/modules/scheduleCards.js");
	serverAudit: typeof import("../src/core/modules/serverAudit.js");
	shardBundle: typeof import("../src/core/modules/shardBundle.js");
	shardInfoCard: typeof import("../src/core/modules/shardInfoCard.js");
	shardLogChannel: typeof import("../src/core/modules/shardLogChannel.js");
	shardShutdown: typeof import("../src/core/modules/shardShutdown.js");
	slashLogStore: typeof import("../src/core/modules/slashLogStore.js");
	socialCards: typeof import("../src/core/modules/socialCards.js");
	statsAnalytics: typeof import("../src/core/modules/statsAnalytics.js");
	statsCanvas: typeof import("../src/core/modules/statsCanvas.js");
	statsCommand: typeof import("../src/core/modules/statsCommand.js");
	statsPage: typeof import("../src/core/modules/statsPage.js");
	statusPanelCard: typeof import("../src/core/modules/statusPanelCard.js");
	stickyMessageManager: typeof import("../src/core/modules/stickyMessageManager.js");
	suggestionManager: typeof import("../src/core/modules/suggestionManager.js");
	supportRole: typeof import("../src/core/modules/supportRole.js");
	tempRoleManager: typeof import("../src/core/modules/tempRoleManager.js");
	tempVoiceBlock: typeof import("../src/core/modules/tempVoiceBlock.js");
	tempbanManager: typeof import("../src/core/modules/tempbanManager.js");
	ticketThreads: typeof import("../src/core/modules/ticketThreads.js");
	ticketTranscripts: typeof import("../src/core/modules/ticketTranscripts.js");
	ticketsManager: typeof import("../src/core/modules/ticketsManager.js");
	trackClock: typeof import("../src/core/modules/trackClock.js");
	ttsManager: typeof import("../src/core/modules/ttsManager.js");
	uiCard: typeof import("../src/core/modules/uiCard.js");
	uptimeKuma: typeof import("../src/core/modules/uptimeKuma.js");
	verification: typeof import("../src/core/modules/verification.js");
	verificationDecisions: typeof import("../src/core/modules/verificationDecisions.js");
	voiceModes: typeof import("../src/core/modules/voiceModes.js");
	warnSystem: typeof import("../src/core/modules/warnSystem.js");
}
