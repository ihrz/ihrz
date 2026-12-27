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

type DiDefault<M> = M extends { default: infer D } ? D & Omit<M, "default"> : M;

export interface Client_Functions {
	apiUrlParser: DiDefault<
		typeof import("../src/core/functions/apiUrlParser.js")
	>;
	assetsCalc: DiDefault<typeof import("../src/core/functions/assetsCalc.js")>;
	authRestoreHelper: DiDefault<
		typeof import("../src/core/functions/authRestoreHelper.js")
	>;
	awaitingResponse: DiDefault<
		typeof import("../src/core/functions/awaitingResponse.js")
	>;
	axios: DiDefault<typeof import("../src/core/functions/axios.js")>;
	bannerGenerator: DiDefault<
		typeof import("../src/core/functions/bannerGenerator.js")
	>;
	bannerURL: DiDefault<typeof import("../src/core/functions/bannerURL.js")>;
	batchProcessor: DiDefault<
		typeof import("../src/core/functions/batchProcessor.js")
	>;
	colors: DiDefault<typeof import("../src/core/functions/colors.js")>;
	customProfileHelper: DiDefault<
		typeof import("../src/core/functions/customProfileHelper.js")
	>;
	database_latency: DiDefault<
		typeof import("../src/core/functions/database_latency.js")
	>;
	date_and_time: DiDefault<
		typeof import("../src/core/functions/date_and_time.js")
	>;
	displayBotName: DiDefault<
		typeof import("../src/core/functions/displayBotName.js")
	>;
	economyHelper: DiDefault<
		typeof import("../src/core/functions/economyHelper.js")
	>;
	economyLogs: DiDefault<
		typeof import("../src/core/functions/economyLogs.js")
	>;
	embedHelper: DiDefault<
		typeof import("../src/core/functions/embedHelper.js")
	>;
	emojiChecker: DiDefault<
		typeof import("../src/core/functions/emojiChecker.js")
	>;
	encryptDecryptMethod: DiDefault<
		typeof import("../src/core/functions/encryptDecryptMethod.js")
	>;
	generateProgressBar: DiDefault<
		typeof import("../src/core/functions/generateProgressBar.js")
	>;
	getIp: DiDefault<typeof import("../src/core/functions/getIp.js")>;
	getLanguageData: DiDefault<
		typeof import("../src/core/functions/getLanguageData.js")
	>;
	getLanguageDataByCode: DiDefault<
		typeof import("../src/core/functions/getLanguageDataByCode.js")
	>;
	getMessageURL: DiDefault<
		typeof import("../src/core/functions/getMessageURL.js")
	>;
	hasIhorizonLogs: DiDefault<
		typeof import("../src/core/functions/hasIhorizonLogs.js")
	>;
	helper: DiDefault<typeof import("../src/core/functions/helper.js")>;
	iHorizonAssets: DiDefault<
		typeof import("../src/core/functions/iHorizonAssets.js")
	>;
	ihorizon_logs: DiDefault<
		typeof import("../src/core/functions/ihorizon_logs.js")
	>;
	image64: DiDefault<typeof import("../src/core/functions/image64.js")>;
	image_dominant_color: DiDefault<
		typeof import("../src/core/functions/image_dominant_color.js")
	>;
	intentEnabler: DiDefault<
		typeof import("../src/core/functions/intentEnabler.js")
	>;
	isAllowedLinks: DiDefault<
		typeof import("../src/core/functions/isAllowedLinks.js")
	>;
	kdenliveManipulator: DiDefault<
		typeof import("../src/core/functions/kdenliveManipulator.js")
	>;
	leashModuleHelper: DiDefault<
		typeof import("../src/core/functions/leashModuleHelper.js")
	>;
	logChannel: DiDefault<typeof import("../src/core/functions/logChannel.js")>;
	maskLink: DiDefault<typeof import("../src/core/functions/maskLink.js")>;
	mediaManipulation: DiDefault<
		typeof import("../src/core/functions/mediaManipulation.js")
	>;
	messageDiff: DiDefault<
		typeof import("../src/core/functions/messageDiff.js")
	>;
	method: DiDefault<typeof import("../src/core/functions/method.js")>;
	modalHelper: DiDefault<
		typeof import("../src/core/functions/modalHelper.js")
	>;
	moduleToggle: DiDefault<
		typeof import("../src/core/functions/moduleToggle.js")
	>;
	ms: DiDefault<typeof import("../src/core/functions/ms.js")>;
	musicPlay: DiDefault<typeof import("../src/core/functions/musicPlay.js")>;
	music_proximity: DiDefault<
		typeof import("../src/core/functions/music_proximity.js")
	>;
	numberBeautifuer: DiDefault<
		typeof import("../src/core/functions/numberBeautifuer.js")
	>;
	os_utils: DiDefault<typeof import("../src/core/functions/os_utils.js")>;
	ownerHelper: DiDefault<
		typeof import("../src/core/functions/ownerHelper.js")
	>;
	permissonsCalculator: DiDefault<
		typeof import("../src/core/functions/permissonsCalculator.js")
	>;
	prefix: DiDefault<typeof import("../src/core/functions/prefix.js")>;
	random: DiDefault<typeof import("../src/core/functions/random.js")>;
	randomExpression: DiDefault<
		typeof import("../src/core/functions/randomExpression.js")
	>;
	retrieveMyself: DiDefault<
		typeof import("../src/core/functions/retrieveMyself.js")
	>;
	roleSelectMenu: DiDefault<
		typeof import("../src/core/functions/roleSelectMenu.js")
	>;
	sanitizeInteractionOptionValue: DiDefault<
		typeof import("../src/core/functions/sanitizeInteractionOptionValue.js")
	>;
	sanitizer: DiDefault<typeof import("../src/core/functions/sanitizer.js")>;
	searchLyrics: DiDefault<
		typeof import("../src/core/functions/searchLyrics.js")
	>;
	shard_helper: DiDefault<
		typeof import("../src/core/functions/shard_helper.js")
	>;
	svg2png: DiDefault<typeof import("../src/core/functions/svg2png.js")>;
	svgKit: DiDefault<typeof import("../src/core/functions/svgKit.js")>;
	tagHelper: DiDefault<typeof import("../src/core/functions/tagHelper.js")>;
	tempVoiceCandidate: DiDefault<
		typeof import("../src/core/functions/tempVoiceCandidate.js")
	>;
	typeGuards: DiDefault<typeof import("../src/core/functions/typeGuards.js")>;
	userStatsUtils: DiDefault<
		typeof import("../src/core/functions/userStatsUtils.js")
	>;
	utcSelect: DiDefault<typeof import("../src/core/functions/utcSelect.js")>;
	validImageType: DiDefault<
		typeof import("../src/core/functions/validImageType.js")
	>;
	wait: DiDefault<typeof import("../src/core/functions/wait.js")>;
	welcomerEmbed: DiDefault<
		typeof import("../src/core/functions/welcomerEmbed.js")
	>;
	welcomerMessage: DiDefault<
		typeof import("../src/core/functions/welcomerMessage.js")
	>;
}
