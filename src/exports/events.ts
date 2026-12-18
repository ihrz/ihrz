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

// Generated from src/Events by src/core/modules/exportsManifest.ts.
// Do not edit: `bun run dev` or `bun run gen:exports` rewrites it.

import * as m0 from "../Events/antispam/onNewMessage.ts";
import * as m1 from "../Events/client/blacklistFetcher.ts";
import * as m2 from "../Events/client/deleteDatabaseDataOnGuildLeave.ts";
import * as m3 from "../Events/client/guildCreate.ts";
import * as m4 from "../Events/client/onRateLimit.ts";
import * as m5 from "../Events/client/ready.ts";
import * as m6 from "../Events/client/removeGuildLog.ts";
import * as m7 from "../Events/counter/onNewMessage.ts";
import * as m8 from "../Events/github-lines/onNewMessage.ts";
import * as m9 from "../Events/guildconfig/autoPublish.ts";
import * as m10 from "../Events/guildconfig/autoreact.ts";
import * as m11 from "../Events/guildconfig/blockBot.ts";
import * as m12 from "../Events/guildconfig/blockBotAuditLogEntry.ts";
import * as m13 from "../Events/guildconfig/blockSpam.ts";
import * as m14 from "../Events/guildconfig/boostMessage.ts";
import * as m15 from "../Events/guildconfig/ghostPingModule.ts";
import * as m16 from "../Events/guildconfig/joinDm.ts";
import * as m17 from "../Events/guildconfig/joinMessage.ts";
import * as m18 from "../Events/guildconfig/joinRole.ts";
import * as m19 from "../Events/guildconfig/leaveMessage.ts";
import * as m20 from "../Events/guildconfig/reactToMessage.ts";
import * as m21 from "../Events/guildconfig/tooNewAccount.ts";
import * as m22 from "../Events/h247/channelDelete.ts";
import * as m23 from "../Events/h247/voiceState.ts";
import * as m24 from "../Events/honeypot/honeypot.ts";
import * as m25 from "../Events/interaction/buttonHandler.ts";
import * as m26 from "../Events/interaction/contextCommandHandler.ts";
import * as m27 from "../Events/interaction/messageCommandHandler.ts";
import * as m28 from "../Events/interaction/selectMenuHandler.ts";
import * as m29 from "../Events/interaction/slashCommandHandler.ts";
import * as m30 from "../Events/invitemanager/onGuildLeave.ts";
import * as m31 from "../Events/invitemanager/onInviteCreate.ts";
import * as m32 from "../Events/invitemanager/onInviteDelete.ts";
import * as m33 from "../Events/lavalink-client/lastFMScrobbler.ts";
import * as m34 from "../Events/lavalink-client/raw.ts";
import * as m35 from "../Events/lavalink-client/stopMusicOnEmptyVoiceChannel.ts";
import * as m36 from "../Events/linked-channel/onNewMessage.ts";
import * as m37 from "../Events/logs/boostLogs.ts";
import * as m38 from "../Events/logs/ihorizon_logs.ts";
import * as m39 from "../Events/logs/logsAuditLogEntry.ts";
import * as m40 from "../Events/logs/messageDeleteLogs.ts";
import * as m41 from "../Events/logs/messageUpdateLogs.ts";
import * as m42 from "../Events/logs/slashCommandLogger.ts";
import * as m43 from "../Events/logs/voiceLogs.ts";
import * as m44 from "../Events/protection/createAllowlistOnMessage.ts";
import * as m45 from "../Events/protection/protectAuditLogEntry.ts";
import * as m46 from "../Events/protection/protectSnapshotChannelDelete.ts";
import * as m47 from "../Events/protection/protectSnapshotOrphan.ts";
import * as m48 from "../Events/protection/protectSnapshotRoleDelete.ts";
import * as m49 from "../Events/ranks/onNewMessage.ts";
import * as m50 from "../Events/reactionrole/onReactAdd.ts";
import * as m51 from "../Events/reactionrole/onReactRemove.ts";
import * as m52 from "../Events/rolesaver/onMemberJoin.ts";
import * as m53 from "../Events/rolesaver/onMemberLeave.ts";
import * as m54 from "../Events/security/onMemberJoin.ts";
import * as m55 from "../Events/starboard/onDeletedReact.ts";
import * as m56 from "../Events/starboard/onNewReact.ts";
import * as m57 from "../Events/starboard/skullboard/onDeletedReact.ts";
import * as m58 from "../Events/starboard/skullboard/onNewReact.ts";
import * as m59 from "../Events/stats/onNewMessage.ts";
import * as m60 from "../Events/stats/onVoiceUpdate.ts";
import * as m61 from "../Events/sticky/onNewMessage.ts";
import * as m62 from "../Events/suggestion/onNewMessage.ts";
import * as m63 from "../Events/ticket/deleteTicketOnLeave.ts";
import * as m64 from "../Events/ticket/deleteTicketPanel.ts";
import * as m65 from "../Events/ticket/deleteTicketPanelOnMessageDelete.ts";
import * as m66 from "../Events/ticket/deleteTicketThread.ts";
import * as m67 from "../Events/tts/messageCreate.ts";
import * as m68 from "../Events/tts/voiceState.ts";
import * as m69 from "../Events/utils/antiExe.ts";
import * as m70 from "../Events/utils/autoFeur.ts";
import * as m71 from "../Events/utils/guildOwnerSafetySetWhenMessage.ts";
import * as m72 from "../Events/utils/leashModule.ts";
import * as m73 from "../Events/utils/locknameModule.ts";
import * as m74 from "../Events/utils/nickKicker.ts";
import * as m75 from "../Events/utils/picOnlyModule.ts";
import * as m76 from "../Events/utils/prevnamesModule.ts";
import * as m77 from "../Events/utils/prevnamesModuleGuild.ts";
import * as m78 from "../Events/utils/rankRoleModule.ts";
import * as m79 from "../Events/utils/rankRoleModule_2.ts";
import * as m80 from "../Events/utils/roleLimit.ts";
import * as m81 from "../Events/utils/snipeModule.ts";
import * as m82 from "../Events/utils/supportJoinModule.ts";
import * as m83 from "../Events/utils/supportMemberModule.ts";
import * as m84 from "../Events/utils/supportModule.ts";
import * as m85 from "../Events/utils/supportTagModule.ts";
import * as m86 from "../Events/utils/voiceTalkFreeze.ts";
import * as m87 from "../Events/verify/verifyBanAdd.ts";
import * as m88 from "../Events/verify/verifyBanRemove.ts";
import * as m89 from "../Events/verify/verifyMemberLeave.ts";
import * as m90 from "../Events/voicedashboard/voiceState.ts";

const files: Record<string, unknown> = {
	"antispam/onNewMessage.ts": m0,
	"client/blacklistFetcher.ts": m1,
	"client/deleteDatabaseDataOnGuildLeave.ts": m2,
	"client/guildCreate.ts": m3,
	"client/onRateLimit.ts": m4,
	"client/ready.ts": m5,
	"client/removeGuildLog.ts": m6,
	"counter/onNewMessage.ts": m7,
	"github-lines/onNewMessage.ts": m8,
	"guildconfig/autoPublish.ts": m9,
	"guildconfig/autoreact.ts": m10,
	"guildconfig/blockBot.ts": m11,
	"guildconfig/blockBotAuditLogEntry.ts": m12,
	"guildconfig/blockSpam.ts": m13,
	"guildconfig/boostMessage.ts": m14,
	"guildconfig/ghostPingModule.ts": m15,
	"guildconfig/joinDm.ts": m16,
	"guildconfig/joinMessage.ts": m17,
	"guildconfig/joinRole.ts": m18,
	"guildconfig/leaveMessage.ts": m19,
	"guildconfig/reactToMessage.ts": m20,
	"guildconfig/tooNewAccount.ts": m21,
	"h247/channelDelete.ts": m22,
	"h247/voiceState.ts": m23,
	"honeypot/honeypot.ts": m24,
	"interaction/buttonHandler.ts": m25,
	"interaction/contextCommandHandler.ts": m26,
	"interaction/messageCommandHandler.ts": m27,
	"interaction/selectMenuHandler.ts": m28,
	"interaction/slashCommandHandler.ts": m29,
	"invitemanager/onGuildLeave.ts": m30,
	"invitemanager/onInviteCreate.ts": m31,
	"invitemanager/onInviteDelete.ts": m32,
	"lavalink-client/lastFMScrobbler.ts": m33,
	"lavalink-client/raw.ts": m34,
	"lavalink-client/stopMusicOnEmptyVoiceChannel.ts": m35,
	"linked-channel/onNewMessage.ts": m36,
	"logs/boostLogs.ts": m37,
	"logs/ihorizon_logs.ts": m38,
	"logs/logsAuditLogEntry.ts": m39,
	"logs/messageDeleteLogs.ts": m40,
	"logs/messageUpdateLogs.ts": m41,
	"logs/slashCommandLogger.ts": m42,
	"logs/voiceLogs.ts": m43,
	"protection/createAllowlistOnMessage.ts": m44,
	"protection/protectAuditLogEntry.ts": m45,
	"protection/protectSnapshotChannelDelete.ts": m46,
	"protection/protectSnapshotOrphan.ts": m47,
	"protection/protectSnapshotRoleDelete.ts": m48,
	"ranks/onNewMessage.ts": m49,
	"reactionrole/onReactAdd.ts": m50,
	"reactionrole/onReactRemove.ts": m51,
	"rolesaver/onMemberJoin.ts": m52,
	"rolesaver/onMemberLeave.ts": m53,
	"security/onMemberJoin.ts": m54,
	"starboard/onDeletedReact.ts": m55,
	"starboard/onNewReact.ts": m56,
	"starboard/skullboard/onDeletedReact.ts": m57,
	"starboard/skullboard/onNewReact.ts": m58,
	"stats/onNewMessage.ts": m59,
	"stats/onVoiceUpdate.ts": m60,
	"sticky/onNewMessage.ts": m61,
	"suggestion/onNewMessage.ts": m62,
	"ticket/deleteTicketOnLeave.ts": m63,
	"ticket/deleteTicketPanel.ts": m64,
	"ticket/deleteTicketPanelOnMessageDelete.ts": m65,
	"ticket/deleteTicketThread.ts": m66,
	"tts/messageCreate.ts": m67,
	"tts/voiceState.ts": m68,
	"utils/antiExe.ts": m69,
	"utils/autoFeur.ts": m70,
	"utils/guildOwnerSafetySetWhenMessage.ts": m71,
	"utils/leashModule.ts": m72,
	"utils/locknameModule.ts": m73,
	"utils/nickKicker.ts": m74,
	"utils/picOnlyModule.ts": m75,
	"utils/prevnamesModule.ts": m76,
	"utils/prevnamesModuleGuild.ts": m77,
	"utils/rankRoleModule.ts": m78,
	"utils/rankRoleModule_2.ts": m79,
	"utils/roleLimit.ts": m80,
	"utils/snipeModule.ts": m81,
	"utils/supportJoinModule.ts": m82,
	"utils/supportMemberModule.ts": m83,
	"utils/supportModule.ts": m84,
	"utils/supportTagModule.ts": m85,
	"utils/voiceTalkFreeze.ts": m86,
	"verify/verifyBanAdd.ts": m87,
	"verify/verifyBanRemove.ts": m88,
	"verify/verifyMemberLeave.ts": m89,
	"voicedashboard/voiceState.ts": m90
};

export default files;
