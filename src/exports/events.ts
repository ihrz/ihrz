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
import * as m9 from "../Events/guildconfig/autoreact.ts";
import * as m10 from "../Events/guildconfig/blockBot.ts";
import * as m11 from "../Events/guildconfig/blockBotAuditLogEntry.ts";
import * as m12 from "../Events/guildconfig/blockSpam.ts";
import * as m13 from "../Events/guildconfig/boostMessage.ts";
import * as m14 from "../Events/guildconfig/ghostPingModule.ts";
import * as m15 from "../Events/guildconfig/joinDm.ts";
import * as m16 from "../Events/guildconfig/joinMessage.ts";
import * as m17 from "../Events/guildconfig/joinRole.ts";
import * as m18 from "../Events/guildconfig/leaveMessage.ts";
import * as m19 from "../Events/guildconfig/reactToMessage.ts";
import * as m20 from "../Events/guildconfig/tooNewAccount.ts";
import * as m21 from "../Events/h247/channelDelete.ts";
import * as m22 from "../Events/h247/voiceState.ts";
import * as m23 from "../Events/honeypot/honeypot.ts";
import * as m24 from "../Events/interaction/buttonHandler.ts";
import * as m25 from "../Events/interaction/contextCommandHandler.ts";
import * as m26 from "../Events/interaction/messageCommandHandler.ts";
import * as m27 from "../Events/interaction/selectMenuHandler.ts";
import * as m28 from "../Events/interaction/slashCommandHandler.ts";
import * as m29 from "../Events/invitemanager/onGuildLeave.ts";
import * as m30 from "../Events/invitemanager/onInviteCreate.ts";
import * as m31 from "../Events/invitemanager/onInviteDelete.ts";
import * as m32 from "../Events/lavalink-client/lastFMScrobbler.ts";
import * as m33 from "../Events/lavalink-client/raw.ts";
import * as m34 from "../Events/lavalink-client/stopMusicOnEmptyVoiceChannel.ts";
import * as m35 from "../Events/linked-channel/onNewMessage.ts";
import * as m36 from "../Events/logs/boostLogs.ts";
import * as m37 from "../Events/logs/ihorizon_logs.ts";
import * as m38 from "../Events/logs/logsAuditLogEntry.ts";
import * as m39 from "../Events/logs/messageDeleteLogs.ts";
import * as m40 from "../Events/logs/messageUpdateLogs.ts";
import * as m41 from "../Events/logs/slashCommandLogger.ts";
import * as m42 from "../Events/logs/voiceLogs.ts";
import * as m43 from "../Events/protection/createAllowlistOnMessage.ts";
import * as m44 from "../Events/protection/protectAuditLogEntry.ts";
import * as m45 from "../Events/protection/protectSnapshotChannelDelete.ts";
import * as m46 from "../Events/protection/protectSnapshotOrphan.ts";
import * as m47 from "../Events/protection/protectSnapshotRoleDelete.ts";
import * as m48 from "../Events/ranks/onNewMessage.ts";
import * as m49 from "../Events/reactionrole/onReactAdd.ts";
import * as m50 from "../Events/reactionrole/onReactRemove.ts";
import * as m51 from "../Events/rolesaver/onMemberJoin.ts";
import * as m52 from "../Events/rolesaver/onMemberLeave.ts";
import * as m53 from "../Events/security/onMemberJoin.ts";
import * as m54 from "../Events/starboard/onDeletedReact.ts";
import * as m55 from "../Events/starboard/onNewReact.ts";
import * as m56 from "../Events/starboard/skullboard/onDeletedReact.ts";
import * as m57 from "../Events/starboard/skullboard/onNewReact.ts";
import * as m58 from "../Events/stats/onNewMessage.ts";
import * as m59 from "../Events/stats/onVoiceUpdate.ts";
import * as m60 from "../Events/sticky/onNewMessage.ts";
import * as m61 from "../Events/suggestion/onNewMessage.ts";
import * as m62 from "../Events/ticket/deleteTicketOnLeave.ts";
import * as m63 from "../Events/ticket/deleteTicketPanel.ts";
import * as m64 from "../Events/ticket/deleteTicketPanelOnMessageDelete.ts";
import * as m65 from "../Events/ticket/deleteTicketThread.ts";
import * as m66 from "../Events/tts/messageCreate.ts";
import * as m67 from "../Events/tts/voiceState.ts";
import * as m68 from "../Events/utils/antiExe.ts";
import * as m69 from "../Events/utils/autoFeur.ts";
import * as m70 from "../Events/utils/guildOwnerSafetySetWhenMessage.ts";
import * as m71 from "../Events/utils/leashModule.ts";
import * as m72 from "../Events/utils/locknameModule.ts";
import * as m73 from "../Events/utils/nickKicker.ts";
import * as m74 from "../Events/utils/picOnlyModule.ts";
import * as m75 from "../Events/utils/prevnamesModule.ts";
import * as m76 from "../Events/utils/prevnamesModuleGuild.ts";
import * as m77 from "../Events/utils/rankRoleModule.ts";
import * as m78 from "../Events/utils/rankRoleModule_2.ts";
import * as m79 from "../Events/utils/roleLimit.ts";
import * as m80 from "../Events/utils/snipeModule.ts";
import * as m81 from "../Events/utils/supportJoinModule.ts";
import * as m82 from "../Events/utils/supportMemberModule.ts";
import * as m83 from "../Events/utils/supportModule.ts";
import * as m84 from "../Events/utils/supportTagModule.ts";
import * as m85 from "../Events/utils/voiceTalkFreeze.ts";
import * as m86 from "../Events/verify/verifyBanAdd.ts";
import * as m87 from "../Events/verify/verifyBanRemove.ts";
import * as m88 from "../Events/verify/verifyMemberLeave.ts";
import * as m89 from "../Events/voicedashboard/voiceState.ts";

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
	"guildconfig/autoreact.ts": m9,
	"guildconfig/blockBot.ts": m10,
	"guildconfig/blockBotAuditLogEntry.ts": m11,
	"guildconfig/blockSpam.ts": m12,
	"guildconfig/boostMessage.ts": m13,
	"guildconfig/ghostPingModule.ts": m14,
	"guildconfig/joinDm.ts": m15,
	"guildconfig/joinMessage.ts": m16,
	"guildconfig/joinRole.ts": m17,
	"guildconfig/leaveMessage.ts": m18,
	"guildconfig/reactToMessage.ts": m19,
	"guildconfig/tooNewAccount.ts": m20,
	"h247/channelDelete.ts": m21,
	"h247/voiceState.ts": m22,
	"honeypot/honeypot.ts": m23,
	"interaction/buttonHandler.ts": m24,
	"interaction/contextCommandHandler.ts": m25,
	"interaction/messageCommandHandler.ts": m26,
	"interaction/selectMenuHandler.ts": m27,
	"interaction/slashCommandHandler.ts": m28,
	"invitemanager/onGuildLeave.ts": m29,
	"invitemanager/onInviteCreate.ts": m30,
	"invitemanager/onInviteDelete.ts": m31,
	"lavalink-client/lastFMScrobbler.ts": m32,
	"lavalink-client/raw.ts": m33,
	"lavalink-client/stopMusicOnEmptyVoiceChannel.ts": m34,
	"linked-channel/onNewMessage.ts": m35,
	"logs/boostLogs.ts": m36,
	"logs/ihorizon_logs.ts": m37,
	"logs/logsAuditLogEntry.ts": m38,
	"logs/messageDeleteLogs.ts": m39,
	"logs/messageUpdateLogs.ts": m40,
	"logs/slashCommandLogger.ts": m41,
	"logs/voiceLogs.ts": m42,
	"protection/createAllowlistOnMessage.ts": m43,
	"protection/protectAuditLogEntry.ts": m44,
	"protection/protectSnapshotChannelDelete.ts": m45,
	"protection/protectSnapshotOrphan.ts": m46,
	"protection/protectSnapshotRoleDelete.ts": m47,
	"ranks/onNewMessage.ts": m48,
	"reactionrole/onReactAdd.ts": m49,
	"reactionrole/onReactRemove.ts": m50,
	"rolesaver/onMemberJoin.ts": m51,
	"rolesaver/onMemberLeave.ts": m52,
	"security/onMemberJoin.ts": m53,
	"starboard/onDeletedReact.ts": m54,
	"starboard/onNewReact.ts": m55,
	"starboard/skullboard/onDeletedReact.ts": m56,
	"starboard/skullboard/onNewReact.ts": m57,
	"stats/onNewMessage.ts": m58,
	"stats/onVoiceUpdate.ts": m59,
	"sticky/onNewMessage.ts": m60,
	"suggestion/onNewMessage.ts": m61,
	"ticket/deleteTicketOnLeave.ts": m62,
	"ticket/deleteTicketPanel.ts": m63,
	"ticket/deleteTicketPanelOnMessageDelete.ts": m64,
	"ticket/deleteTicketThread.ts": m65,
	"tts/messageCreate.ts": m66,
	"tts/voiceState.ts": m67,
	"utils/antiExe.ts": m68,
	"utils/autoFeur.ts": m69,
	"utils/guildOwnerSafetySetWhenMessage.ts": m70,
	"utils/leashModule.ts": m71,
	"utils/locknameModule.ts": m72,
	"utils/nickKicker.ts": m73,
	"utils/picOnlyModule.ts": m74,
	"utils/prevnamesModule.ts": m75,
	"utils/prevnamesModuleGuild.ts": m76,
	"utils/rankRoleModule.ts": m77,
	"utils/rankRoleModule_2.ts": m78,
	"utils/roleLimit.ts": m79,
	"utils/snipeModule.ts": m80,
	"utils/supportJoinModule.ts": m81,
	"utils/supportMemberModule.ts": m82,
	"utils/supportModule.ts": m83,
	"utils/supportTagModule.ts": m84,
	"utils/voiceTalkFreeze.ts": m85,
	"verify/verifyBanAdd.ts": m86,
	"verify/verifyBanRemove.ts": m87,
	"verify/verifyMemberLeave.ts": m88,
	"voicedashboard/voiceState.ts": m89
};

export default files;
