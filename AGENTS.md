# AGENTS.md — iHorizon Discord Bot

> Stack: TypeScript + Bun + discord.js. Bot in production since 2020.
> Source of truth is always the existing codebase. Never invent a pattern.

## Codebase rules

- Respect existing patterns. Clean code, follow the module you are editing.
- No French comments. No emojis. No decorative characters in code (the licence header below is the only exception).
- User-visible strings: NEVER hardcoded. Technical / log strings: allowed.
- Never invent a new pattern when one already exists. Search first (`src/core/functions`, `src/core/modules`, `src/Interaction`, `src/assets`).

## Licence header

Every `.ts` file MUST start with this exact static header (year is fixed per file, new files use current year):

```ts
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
```

Source of truth: `tools/LicenceHeader.ts`. Verify with:

```sh
bun run check:licence
```

## Logger (global, no import)

`console.*` is FORBIDDEN everywhere. `client` and `logger` are globals (see `types/global.d.ts`).

```ts
logger.log("message");
logger.warn("message");
logger.err("message");
logger.debug("message"); // no-op unless client.config.core.devMode
```

## i18n — Languages (STRICT)

- Per-guild language: `await client.func.getLanguageData(guildId)` (see `src/core/functions/getLanguageData.ts`, fallback `en-US` only for guild config lookup, never for user strings).
- Files: `src/lang/*.ts` (`ar-EG, de-DE, en-US, es-ES, fr-FR, fr-ME, it-IT, jp-JP, pt-PT, ru-RU`), one default-exported object of `key: "text"` (or `string[]`).
- Typing: `en-US.ts` is the reference, `LanguageData` is `typeof` it (`types/languageData.d.ts`, nothing to regenerate). Every other file ends with `satisfies LanguageData`, so a missing, extra or mistyped key fails `bun run build`. `src/lang/work_in_progress/` files use `satisfies Partial<LanguageData>` and are not loadable.
- Placeholders are plain names inside the strings (`"${roles}"`, `"${authorId}"`, `"{mode}"`), replaced at the call site with plain strings: `.replace("${roles}", value)` / `.replaceAll(...)`, double quotes, never template literals, never a regex. Never an expression (`${interaction.user.id}`): `check:lang` rejects it. Whoever ran the command is `author` (`${author}`, `${authorId}`, `${authorUsername}`), counts are `<thing>Count`.
- Emojis are `${emoji_<Name>}` (`${emoji_Yes}` = `client.iHorizon_Emojis.Yes`), resolved when the language is loaded (`getLanguageDataByCode`): never replace them at the call site.
- After touching any key:

```sh
bun run check:lang     # keys + placeholder parity against en-US
bun run build          # tsc: satisfies LanguageData
```

- Rules:
  - NO user-visible string in clear text outside `src/lang/*.ts`. Everything goes in the language files.
  - Every new key MUST be translated in ALL languages immediately. No missing language. No fallback logic. No hardcode.

## Core functions (`client.func`)

- Implementations live in `src/core/functions/`, consumed as `client.func.<name>` (e.g. `client.func.svg2png`, `client.func.numberBeautifuer`, `client.func.sanitizing` — keep exact existing names, including historical typos).
- Types: `types/client_functions.d.ts`. Regenerate with:

```sh
bun run type:func
```

- Generator: `tools/Client_Func_Typator.ts`. If you add a function file, run it.
- `type:func` generates BOTH `types/client_functions.d.ts` and `types/client_modules.d.ts` as plain `typeof import()` interfaces — one entry per top-level file of `src/core/functions` / `src/core/modules`, accurate for every export kind (function, const, class). `client.func` wraps each in `DiDefault<M> = M extends { default: infer D } ? D & Omit<M, "default"> : M`, mirroring the loader's `module.default ? Object.assign(default, namespace) : namespace`: a default-exporting file stays callable (`client.func.<file>(...)`) AND its named exports are reachable (`client.func.<file>.<name>`). Both `.d.ts` are fully generated with **no hand-fixes** — regenerate freely (`bun run type:func`), nothing to restore. (The old AST `FunctionAnalyzer` in the typator is superseded, kept unused.)
- Only the top-level files of `src/core/functions` / `src/core/modules` become entries (`gen:exports` / `type:func` skip subfolders). A file may re-export a subfolder (`export * from "./method/<x>.js"`): `typeof import()` captures those, so `client.func.method.*` keeps every function.
- **DI rule (hot-reload Part 1, `guide/HOT_RELOAD_ROLLING_DEPLOY.md`):** commands, events and components reach shared logic ONLY through the injected client — `client.func.*` / `client.modules.*` (or `interaction.client.*` / `message.client.*` in component handlers with no `client` param) — NEVER by importing a function from a `core/functions` / `core/modules` file, so a file can be hot-swapped with nothing to re-import. Enforced by **`bun run check:client-imports`** (`tools/client-imports.ts`, ts-morph): `--apply` migrates, `--check` fails on any shared-function import used in a **handler**. The only exception is **module-scope** usage (a top-level `const`/helper built at load time, where `client` does not exist yet): it keeps its file import and is not flagged.

## Commands

- Location: `src/Interaction/HybridCommands/<category>/<command>.ts`.
- Template: `src/Interaction/HybridCommands/!BlankHybridCommandTemplate.ts` (also `!BlankHybridSubCommandTemplate.ts`). Copy it. `Command` type: `types/command.d.ts`.
- **25 options max per command (Discord).** A command's `options` array is capped at 25 by Discord — a 26th subcommand makes registration crash at boot (`Invalid Form Body … options[BASE_TYPE_MAX_LENGTH]: Must be 25 or fewer in length`). A group command (`utils`, `economy`, `fun`…) must therefore stay ≤ 25 subcommands. Count before adding one: `grep -c 'ApplicationCommandOptionType.Subcommand' <command>.ts` (and `tsc`/`check:exports` will NOT catch the overflow — it's a runtime Discord error). When a group is full, add the new subcommand to a **sibling group that still has room** (e.g. auto-publish lives at `/utilss autopublish` because `/utils` was already at 25), or free a slot by nesting a related pair into a `SubcommandGroup` (one top-level option holding up to 25 subcommands, like `economy`'s `role` group), or, as a last resort, make it a standalone `command`. (A brand-new file needs `git add -N` before `bun run gen:exports` sees it.)
- `botPermission` (command or subcommand option, next to `permission`, one flag or an array): what the BOT needs for the command's main action. `runCommand` checks it right after the member's permission (`checkBotPermission`): role-level flags on the bot's roles, channel flags (`CHANNEL_PERMISSIONS`: messages, history, reactions, threads…) in the channel the command runs in, and names the missing ones (`var_bot_missing_perm`) instead of the 50013 crash. Declare it for every Discord call the command can't do without (bans, kicks, timeouts, roles, channels, nicknames, webhooks, emojis…), never a hand check at the top of `run`. It can't express: a channel given as an option or stored in config, the member's voice channel, a permission that depends on the mode (text vs thread tickets) or that is only optional (a log post): those keep their own check or catch. Stripped from the Discord sync (`removePermissionProperties`), exported as `botPermissions` in `commands.json`, shown as "iHorizon needs" on the docs' command pages. Tested by `test/commands/botPermission.test.ts`.
- Usable in DMs and as a user-installed app (`integration_types: [0, 1]`, `contexts: [0, 1, 2]`, e.g. `/schedule`, `/profil`): no `guild` / `member` guard (the author is `authorOf(interaction)`), never read the channel (no message collector: menus, buttons and modals only) and edit a slash reply through its interaction (`editReply`, `i.update`), never `message.edit`: in a group DM or a server without the bot, the bot cannot see the channel.
- New command: add its keys to every language file under a comment header:

```ts
	// /<slash-command-name>
	command_key_here: "text",
```

- New category: same, plus a module placeholder header listing its commands:

```ts
	// <Placeholder> module
	// /<cmd1>, /<cmd2>, ...

	// /<slash-command-name>
	command_key_here: "text",
```

- Each category directory MUST contain a strict-JSON `init.json` (no comments), e.g. `src/Interaction/HybridCommands/backup/init.json`:

```json
{
	"categoryInitializer": {
		"categoryName": "backup",
		"categoryColor": "#11304c",
		"options": {
			"description": "help_backup_dsc",
			"emoji": "${client.iHorizon_Emojis.Save_Clip}",
			"placeholder": "help_backup_fields"
		}
	}
}
```

Rules: `categoryName` is lowercase, single glued word. `description` / `placeholder` are language keys, not raw text. `emoji` is the literal string `"${client.iHorizon_Emojis.<Name>}"` or a plain UTF-8 emoji.

## Generated exports (`src/exports`)

- Shards never scan the source tree: every handler in `src/core/handlers/` loads its generated `src/exports/<name>.ts` (static imports, keyed by path). Generator and rules (which files, `!name.ts` subcommands): `src/core/modules/exportsManifest.ts`.
- Adding, renaming or deleting a command, subcommand, `init.json`, event, button, select menu, `src/core/functions` file or SVG template: run `bun run gen:exports` (or `bun run dev`, which rewrites the changed ones) and commit `src/exports` with the change. Never edit them by hand.
- Only files git knows are exported (`git ls-files --cached`): a new, untracked file is skipped without a word, and `check:exports` still says up to date. Run `git add -N <file>` (or stage it) before `gen:exports`.
- The ShardingManager (`src/index.ts`) only checks them (`checkExports`) and warns when stale, it never writes in prod.
- It then builds the shard bundle once (`src/core/modules/shardBundle.ts`: `Bun.build` of `src/core/bot.ts`, packages external, linked sourcemap) into `dist/shard/bot.js`, which every shard runs. Inside the bundle `import.meta.dir` / `__dirname` point at `dist/shard`: resolve paths from `process.cwd()`, and never `import()` a computed path (add an export instead, like `src/exports/lang.ts`). `IHORIZON_NO_BUNDLE=1` runs `src` directly.

## Mention assistant (`src/core/modules/mentionAssistant.ts`)

- iHorizon's AI assistant (HorizonGateway, `POST /api/ihorizon/v1/ai/ask`, `GatewayMethod.AiAsk`, `x-admin-key` = `HORIZON_API_TOKEN`, local gateway URL first like `svg2png`) has no command: a member asks it with `@iHorizon <question>`. Body `{question, userId, guildId}` (`guildId` = the message's server, accepted with `x-admin-key` only), never `lang` (the gateway detects it). The gateway STORES each question with its answer, author and server for 90 days (bot owners read them in the dashboard, Settings › AI; deleted on request on the support server): users are told by `ai_mention_disclaimer` (under every answer, counted in `formatAnswer`'s 2000-character budget) and `ai_intro_footer` (arrival card), both linking https://bot.ihorizon.org/policy — keep that notice if you reword them; non-stream answer `{answer, lang, sources, refused, timings}`, errors `{error}` (400, 401, 429 `daily limit reached` with `reset` / `too many questions` with `limit`, `window`, `reset` and `retry-after` / `one question at a time`, 503 `assistant busy` / `assistant unavailable`). Quotas per Discord account (200 questions per UTC day shared with the dashboard, 10 per rolling 30 minutes, one at a time) are the gateway's: never count them in the bot. The `x-ai-*` headers describe the DAILY quota only: the 30-minute refusal reads the body's `reset`, then `retry-after`, then a whole window (`ai_mention_slow_down`); the daily one reads the body's `reset`, then `x-ai-reset`, then the next 00:00 UTC (`ai_mention_daily_limit`).
- Routing is ONE place, `messageCommandHandler.ts::routeMessage`: the text command the bot would run wins (`parseMessageCommand`, the guild prefix; the mention is the default prefix until a server sets its own, `prefix.ts::guildPrefix`), else `mentionQuestion`: a guild message starting with `<@botId>` / `<@!botId>` followed by text (a reply-ping puts no mention in the content), not a bot / webhook / system message, server language `en-US`, `fr-FR` or `fr-ME`, `apiToken` set (self-hosted: off). Then the command path's guards: global blacklist, `UseApplicationCommands` in the channel. A mention alone keeps its info message (`rankRoleModule.ts`).
- A reply to one of the assistant's own replies is also a question, without the mention (`rememberAnswer` keeps the ids of the replies `answerMention` posts, 5000 at most, in memory: after a restart, an older answer needs the mention again; `repliedText` drops a leading mention). The command still wins and the language gate applies. Each question stays independent: no history is sent (a 2B model gets lost in one).
- `sendAssistantIntro` (`guildCreate.ts::messageToServer`, right after the arrival card, same channel): on a server in English or French with the gateway key, a Components V2 card (`guildWelcome.ts::assistantIntroPayload`, accent and layout of the arrival card, bot avatar thumbnail, emojis `Sparkles` / `Message_Commands` / `Documentation` / `Thinking`, keys `ai_intro_title|text|examples|footer`, `${botMention}` = the bot's mention, `allowedMentions: { parse: [] }`) explains how to ask, with a Documentation button to the docs section (`#ask-ihorizon-a-question`, French: `/docs/fr/…#poser-une-question-a-ihorizon`). NOT remembered as an answer (answers live in memory only and this card stays for months, so it does not offer replying to it). Never written by the AI (product decision 2026-12-06: the 2B model writes free text poorly). Language read from the database (just set by `setLangByRegion`), not the 30 s cache.
- `answerMention`: question at most 500 characters once whitespace is collapsed (mentions as names via `cleanContent`; longer = `ai_mention_too_long`, no call), typing indicator refreshed every 8 s, 180 s timeout, reply with `allowedMentions: { parse: [], repliedUser: true }` and suppressed embeds. `formatAnswer` keeps the Markdown, adds 3 https sources at most and the `-#` AI note, shortens the answer at a paragraph / line / sentence / word (open code block closed) to stay under 2000 characters. Errors are `ai_mention_*` keys; nothing throws (network errors are logged, the member gets `ai_mention_unavailable`). Tests: `test/core/mentionAssistant.test.ts`.

## Member arrival lookups (`joinMessage.ts::trackArrivalInvite`)

- The welcome side waits for the arrival's invite lookup: never one Discord request per member. Invites (`fetchInvitesOnce`) and the vanity link (`fetchVanityOnce`) are fetched once per guild for the arrivals of `LOOKUP_REUSE_MS`, and awaited at most `INVITE_RESOLVE_TIMEOUT_MS` (a vanity fetch per member used to stall every welcome of a burst behind its rate-limited route).
- Each shared lookup turns the counts that went up since the snapshot into credits (one per new use, kept `CREDIT_TTL_MS`); each arrival takes one (`takeCredit`), so a burst credits every member, not only the first. Tests: `test/memberArrival/inviteBurst.test.ts`.

## Backups (`src/core/backup/src`, `client.backup`)

- Original implementation (2026-12): written from the behaviour and the stored format only, it shares no code with discord-backup / discord-rebackup; keep it that way (never copy from those projects). `client.backup` = the namespace of `engine.ts`; commands, `backupPanels.ts`, `gatewayLinkActions/server.ts` and schedules use it.
- Layout: `format.ts` (stored types, `normalizeDocument` for every era, pure), `capture/` (one module per part, `captureGuild`), `restore/` (`clear.ts`, then the stages of `run.ts::RESTORE_STAGES`, report in `context.ts`), `store.ts` (`backups` table + `metas/BACKUPS.{userId}.{backupId}`, decimal ids only), `jobs.ts` (`create`, `createForUser`, `load`: locks, limits), `media.ts` (every download: public hosts, 30 s, size cap), `components.ts` (parts, limits, schedules, rotation, pure), `schedule.ts`.
- Format 2 since 2026-11-09. Older documents (no `version`) are read, never rewritten: missing lists filled, `version` / `components` / optional keys left absent, bare image hashes skipped, member role ids ignored (members stage = format 2 only). A new field = its type in `format.ts`, its capture, its restore, its reading in `normalizeDocument`, a fixture in `test/backup/fixtures.ts`.
- Errors by `name`: `BackupBusyError`, `BackupLimitError`, `BackupNotFoundError`, `BackupEmptyError`. Limits: 20 per user, 5 automatic per server (rotation never removes a manual one), 20 messages per channel and thread (captured; at restore the newest 20 of an older backup), 2000 members restored.
- A restore never aborts: one counted step per Discord call (`{ok, failed}` per part). Images and files reach discord.js as bytes or `data:` URIs, never a URL (no timeout there) nor a path. Messages are replayed LAST (`ctx.replays`, queued by the channels stage, run after every stage): the server is rebuilt first. Replay webhooks (`MessagesBackup`) are deleted once their channel is done.
- Tests: `test/backup/` (fake server `world.ts`, one fixture per era).

## Global blacklist (`owner/blacklist.ts`, `owner/unblacklist.ts`)

- One rule for every listing: no exception by reason, user or wording in the code. A listing is lifted with `/unblacklist` after an appeal (website Terms of Service, section 3: an answer within 7 days); never block that path in code.
- `/unblacklist` lifts the bans the global blacklist placed (`isGlobalBlacklistBan`; the inline copy inside its `broadcastEval` must match it) on every server where the bot has Ban Members, whatever its size: the blacklist also bans on arrival in bigger servers (`Events/client/blacklistFetcher.ts`). A ban the server placed for another reason stays. The website's Terms of Service describe this: change both together.
- The privacy policy (`ihorizon.org/src/pages/Policy.tsx`) lists what a listing keeps (ID, date, reason, deciding owner) and for how long (while active): a new field or effect goes there too.

## Supporter role (`/support`, `src/core/modules/supportRole.ts`)

- `GUILD.SUPPORT` (`rolesId`, `type` `bio|tag|both|either`, `input`). Wearing the tag = `wearsServerTag`: `primaryGuild.identityEnabled === true` and `identityGuildId === guild.id` (Discord keeps the id when the tag is hidden). A status is read only while the member is online (`statusMatches` is null otherwise); `supportQualifies` then returns null and the role is left as is unless the tag alone decides.
- A tag change never comes as a presence update: Discord sends GUILD_MEMBER_UPDATE, which discord.js turns into `userUpdate` for a known user (`Events/utils/supportTagModule.ts`, servers from `tagChangedGuilds`), else `guildMemberUpdate` with a partial old member (`supportMemberModule.ts`). Also `presenceUpdate` (`supportModule.ts`) and arrivals (`supportJoinModule.ts`). Every check goes through `applySupportRole`: one at a time per member, what the bot just did trusted for 60 s.
- Whole server: `refreshSupportRoles` (setup, `GUILD.SUPPORT` handler, sweep) reads every member (`guild.members.fetch()`) when the tag counts, only online members in status-only mode. `sweepSupportRoles` runs 10 min after start, then daily, only on servers whose condition reads the tag.
- Never remove the role on the tag from cached data: fetch the member from Discord first (`force: true`).
- Role the bot can't give: `supportRoleProblem` (= `roleProblem(..., false)`; permissions not judged, the dashboard only warns). `/support on` refuses with `roleProblemText`; the gateway handler throws `the bot cannot give the supporter role: ...` and keeps the setting. Problems and Discord refusals are logged `[Support] guild ...` once per server every 30 min.
- Tests: `test/events/supportTag.test.ts` (real discord.js client, `supportWorld.ts`), `supportHandler.test.ts`, `supportCard.test.ts`.

## Modules a server can turn off (fun, economy, tickets)

- Whether a module is off is read in ONE place: `src/core/functions/moduleToggle.ts` (`SWITCHES`: the stored key and the value that means off; `isModuleDisabled`, `replyIfModuleDisabled`).
- Commands never check it themselves: the root command declares `module: "fun" | "economy" | "ticket"` and the executor (`commandExecutor.ts::refusedByModule`, right before `run`) refuses every subcommand with the module's refusal. An option marked `moduleFree: true` still runs (the `config` that turns the module back on, `economy add|greset|ureset`); `moduleRefusal: "<lang key>"` replaces the refusal (`/ticket open`, `/ticket panel`). A new subcommand of these commands is protected without writing anything.
- Core code, buttons and dashboard actions use `isModuleDisabled(client, guildId, module)`. Never read `GUILD.FUN.states`, `ECONOMY.disabled` or `GUILD.TICKET.disable` elsewhere (only the `config` subcommands write them). A new module that can be turned off = a new entry in `SWITCHES` + its refusal + `module` on its root command.

## Tickets in private threads (`TicketPanel.ticketType`)

- A panel opens channels (`ticketType` absent or `"channel"`, in `category`) or private threads (`"thread"`, in the option's `threadChannelId`, else the panel's `threadChannel`, else the panel message's channel). Logic in `src/core/modules/ticketThreads.ts`; a ticket is a `TicketChannel` (`BaseGuildTextChannel | AnyThreadChannel`).
- Staff of a thread ticket = members of the roles with `ManageThreads` on the thread's channel (`permissionsFor(role, false).has(ManageThreads)`: administrator roles included, as they see every ticket channel; @everyone and bot roles left out) and of the roles to ping, 50 at most, added at creation. Their role ids are kept on the ticket (`TICKET_ALL…{channelId}.staffRoles`, with `type: "thread"`), so the author's member menu never removes them.
- Every ticket operation branches on `channel.isThread()`: overwrites for a channel; `members.add/remove` (archived thread woken up first), `edit({locked, archived})` for close/reopen on a thread. A thread ticket is looked up with `fetchTicketChannel` (an archived thread is not in the cache). `threadDelete` cleans `TICKET_ALL` (`channelDelete` does not fire for threads).
- Who sees a thread ticket (dashboard `canSee`): its members and whoever has `ManageThreads` there, never every viewer of its channel.
- Commands: a subcommand may declare `threadPermission` (bigint) next to `permission`; run inside a thread where the member has it, it stands in for `permission` (`commandExecutor.ts::checkNativePermission`). Generic, no `/ticket` subcommand uses it any more (see below). `commandsSync.ts` strips it like `permission` (a bigint breaks `JSON.stringify`): any new bigint field must be stripped there too.

## Ticket rights (one rule, `ticketsManager.ts`)

- Staff of a ticket = `isTicketStaff(member, channel)`: `Administrator`, or `ManageChannels` from `channel.permissionsFor(member)` on the ticket channel itself (channel level, never `member.permissions`), or `ManageThreads` there when the ticket is a thread. Takes the channel object (an archived thread is not in the cache: fetch it with `fetchTicketChannel`). `canManageTicket` = the author or `isTicketStaff`.
- Every ticket operation goes through `hasTicketRight(member, channel, authorId, { command, staffOnly })` (commands and buttons: `denyUnlessTicketStaff`, which answers `var_doesnt_have_permissions` with `ManageChannels` / `ManageThreads`; dashboard: `requireTicketRight` in `gatewayLinkActions/tickets.ts`). `command` = the subcommand path ("ticket close"): a `/perm` rule on it the member passes (`checkMemberCommandPermission(...).allowed`) grants the staff right; no rule grants nothing. `staffOnly`: the author alone is not enough.
- Author or staff: `close`, `add-member`, `remove-member`, `rename`, `open`, `delete`, `transcript` (and their buttons, dashboard actions). Staff only: `remind`, `unlink`. These subcommands have `permission: null` in `ticket.ts`: the check is in their run, never a server-wide permission. A new ticket operation uses the same guard.
- The member menu (`t-embed-select-user`, `TicketAddMember_2`) is the author's: anyone else gets `ticket_select_user_not_author` (ephemeral). After a change, the menu of the ticket message is edited so its default users are the members let in by hand (`handPickedMembers`: member overwrites allowing ViewChannel, or thread members, never the author, the bot or the thread staff), 25 at most (`memberMenuWithDefaults`).
- One OPEN ticket per member: `findOpenTicket` reads every entry of `TICKET_ALL.<userId>`. Closed = `TicketChannelData.closed` (set by `closeTicketChannel`, removed by `reopenTicketChannel`), else for older entries the author denied ViewChannel on the channel, or a locked thread (`isTicketClosed`). An entry whose channel Discord says is gone (10003) is deleted, that entry only. The refusal `event_ticket_already_opened` links the open ticket.
- Module off (`isModuleDisabled`): panels refuse with `open_disabled_command`; the Delete / Transcript buttons and the member menu with `ticket_disabled_command` (`refuseIfTicketModuleDisabled`).
- Panels: `MAX_TICKET_PANELS` = 50 = HorizonGateway `dash_tickets::MAX_PANELS_PER_GUILD`, counted on the objects of `GUILD.TICKET_PANEL` (`countTicketPanels`; the `{messageId} = code` strings are links). `/ticket panel` refuses a NEW panel past it (`ticket_panel_limit_reached`). Posting a panel is `sendTicketPanel(channel, panel, lang)`, shared by `/ticket panel` and the dashboard action `tickets.panel-send` (command `ticket panel`, actor must view/send in the text channel): embed + the bot's button (`event_ticket_button_name`) or menu, link written, thread hubs ensured. Never post a panel another way.
- A published copy whose link or panel is gone answers `ticket_panel_no_longer_exists` (v1 and v2, button and menu). `messageDelete` (`deleteTicketPanelOnMessageDelete.ts::forgetDeletedPanelMessage`) removes `GUILD.TICKET.<id>` and the string link `GUILD.TICKET_PANEL.<id>` of a deleted bot message (a partial message has no author: its id is enough), never a panel object.
- Channel tickets of a v2 panel: category = the option's, else the panel's, else `GUILD.TICKET.category` (`/ticket set-category`); the `/ticket panel` "who sees" summary uses the same fallback.
- Deleting a ticket DMs the transcript to its owner (when someone else deletes it) whether or not a log channel is set.
- Closing a thread ticket: lock first (a thread that can't be locked is reported as not closed), remove the author if still in the thread, announce, archive last (a message sent to an archived thread wakes it up). Reopening never fails on an author who left the server. Staff are added in the background (a failed add is logged); a thread whose author can't be added is deleted.
- `/ticket panel` in thread mode warns (`threadStaffCheck`): nobody can manage threads on the threads' channel (administrators counted), or no staff member would be added. Its summary is split in four blocks (where tickets open, who sees each ticket — the roles really added and their member count —, who is mentioned, inside the ticket); keep "who sees" computed from `threadStaffCheck`, never a static text. Checked against `threadChannel` while editing, and against the channel the panel is sent to when `threadChannel` is unset.
- A threads' channel other than the panel's gets a hub (`ensureThreadHub`: one message per channel, id in `GUILD.TICKET_THREAD_HUB.<channelId>`, posted again when deleted, posted when a ticket opens there and when `/ticket panel` sends the panel). Its button `ticket-thread-summary` answers ephemerally with `threadTicketSummary`: the thread tickets of that channel the clicker can see (`canSeeThread`, shared with the dashboard), open first, 15 at most. Never a public list: the channel may be seen by everyone.
- The gateway mirrors these fields (`HorizonGateway/src/dash_tickets.rs`, `normalize_panel`) and checks the threads' channels (text channel of the guild): a new panel field must be added there too, or a dashboard save drops it.

## Giveaways (`giveawayLook.ts`)

- A giveaway's message is ALWAYS drawn by `renderGiveaway` from its data (start, each entry or leave, end, reroll), never by editing the embed already posted. Three looks (`GUILD.GIVEAWAY_CONFIG.style`, `GiveawayConfigSchema`): `embed` (iHorizon's, default), `custom` (the server's saved embeds, `runningEmbedId` / `endedEmbedId`, variables `GIVEAWAY_VARS` filled in one pass; none chosen or deleted = iHorizon's) and `card` (Components V2).
- The settings are read once, when the giveaway starts, and copied into it (`Giveaway.look`): Discord can't turn a plain message into a Components V2 one, nor back. Never read the server's settings to redraw a giveaway.
- An image sent in the modal (`file_upload` field of `modalHelper`, `readUploadedImage`) is checked (8 MB, PNG / JPEG / GIF / WebP read from its bytes with `sniffImageType`, never from its name or Discord's type) and downloaded at once (Discord's links expire), posted as `giveaway.<ext>` with the message and stored as `embedImageURL: "attachment://giveaway.<ext>"`. An edit of the message never passes `files` or `attachments`: they would drop that image. Its current link is read from the message (`community.ts::postedImageUrl`).
- The dashboard writes the same section (HorizonGateway `guild_rules.rs::check_giveaway_config`): a new field must be added there too, or the save is refused.
- A giveaway's message is looked up by `giveawayMessage` only: "gone" (deleted from the data) ONLY on Discord's Unknown Channel / Unknown Message, "unreadable" on anything else (no Read Message History, no access, network): the giveaway is kept, `finish` logs and skips the announcement, `reroll` returns `"unreadable"` (`reroll_message_unreadable`). A `.catch(() => null)` read as "message gone" used to delete a giveaway with all its entries.

## AuthRestore (`/authrestore`, `authRestoreHelper.ts`)

- Replies are Components V2 cards in the sky blue of its emojis (`AUTHRESTORE_ACCENT`, `AuthRestore_*` emojis from emoji.gg). `get` is one card with tabs (overview, members 8 per page, statistics): the statistics image (`authRestoreImage.ts`, its own layout: four figures, a monotone curve that never dips below zero, languages, latest verifications; dates and names in `lang.stats_locale`; Arabic names without parentheses or direction marks, which its font lacks) is drawn the first time its tab opens and attached only while it is shown. `get` and `set` are deferred privately (`ephemeral` in the command): the key is shown there only, as a spoiler.
- The **Verify** button is put on and taken off with `setVerifyButton` / `removeVerifyButton` only (`/authrestore set`, `/authrestore delete`, the `GUILD.RESTORECORD` handler): they change the button's row and keep everything else. `message.edit({ components: [row] })` wiped a Components V2 card.
- The button links to the gateway's Verify page (`createOauth2LinkWithGuild` = `{HorizonGateway}/api/ihorizon/v1/authrestore/{guildId}`), never to Discord directly: the gateway starts OAuth2 with a one-time state tied to the browser, PKCE and Discord's consent screen. The old link (`discord.com/oauth2/authorize…&state={guildId}`) let anyone forge a link that joined people to another server without showing them Discord's screen; the gateway now never exchanges such a link and sends it through the new page. Buttons already posted are moved to the new link with `bun run tools/PortAuthRestorePanels.ts [--apply]` (dry run by default; only the button URL changes, run it again safely). `isVerifyRow` recognises both links.
- A card's buttons go away by drawing the card again without them, never with `components: []` (that empties a Components V2 message).

## Anti-alt verification (`/verify`, `src/core/modules/verification.ts`)

- Members press **Verify** on the panel (`verifyPanelPayload`, a link to `verifyUrl()`: `VERIFY_URL` of the `.env`, else `https://verify.ihorizon.org` on the production branch when `HORIZON_API_TOKEN` is set, else no panel). HorizonGateway logs them in with Discord, turns their address into a **print** (keyed HMAC per server, IPv6 /64, `HorizonGateway/src/dash_verify.rs`) and sends `guild.verify.submitted` (`types/gateway_link.d.ts`). The bot never sees an address: never add one to an event, a log, a card or the database. With `[verify] hcaptchaSiteKey` + `hcaptchaSecret` set on the gateway, the page asks for an hCaptcha before Discord (`dash_verify::captcha_gate`, checked server-side, fails closed); the bot gets nothing new and nobody reaches it without passing it.
- Config `GUILD.VERIFY` (`VerifyConfig`): `/verify panel` (Administrator: one Components V2 card, `SETTINGS` in the selector, the picked setting's menu below it, one field saved per change because the dashboard may be open too; a new setting = an entry of `SETTINGS`, its control, `verify_field_*` and `verify_cfg_help_*`), the dashboard module, and `panel` written by the bot only (`sendVerifyPanel`; the `GUILD.VERIFY` gateway handler posts it when the channel changes, only where the author can view and write (`assertActorCanSend`, like STICKY / CONFESSION), `refreshVerifyPanel` when the retention changes). Turned on, the card warns when no log channel is set (held members wait in `/verify pending` and on the dashboard, nobody is alerted: `verify_setup_no_log`) or when the bot can't view, send or embed links in it (`logChannelState`, `verify_setup_log_broken`).
- Table `verify` (`verifyTable`, bot only writer, no dot in keys): `P_{guild}_{print}` accounts per print, `M_{guild}_{user}` the member, `D_{guild}_{day}` + `I_{guild}` for the retention (30..365 days, 365 by default), purged at the server's next verification, at boot and once a day (`sweepExpired`, every server of the shard: a quiet server keeps nothing longer). A member who verifies from another network keeps their earlier prints (`older`, 20 at most, each until its own day expires): dropping them would free the first connection for an alternate account. `H_{guild}` (`VerifyHeldIndex`) the members held for the staff, `S_{guild}` (`VerifyStats`) the daily counts. A list left empty by `/verify forget` is deleted and its day leaves `I_`. All changes of a server, `H_` and `S_` included, go through `inGuild` (one at a time; the `*Now` helpers run inside it, never call `inGuild` from inside it). Prints are compared within one server only.
- `judge`: another account with the same print = `alt`, one of them banned = `evasion` (ban marks come from `Events/verify/verifyBanAdd.ts` / `verifyBanRemove.ts`, `markBanned`). `statusOf`: an approval holds until a banned account shows up. Actions (`altAction` default `hold`, `evasionAction` default `ban`): `allow` gives the role and logs, `hold` gives nothing and logs with the staff's buttons (`Components/Buttons/verify-decide.ts`, see the decision path below), `kick` / `ban` when the bot can, else `hold` (`action_failed`). The member gets a DM card of the decision (`notifyDecision`, `notifyMember` on by default, `/verify panel dm`). Tests: `test/verify/decision.test.ts`.
- Shared networks: `guild.verify.submitted.network` (`tor` | `vpn` | `relay` = iCloud Private Relay | `hosting`) comes from public data the gateway keeps in memory (43 lists in `HorizonGateway/src/net_lists.rs`, 4248 networks in `net_networks.rs`). Such an address is shared by many people: `verifyFromNetwork` never compares nor keeps the print, and applies `vpnAction` (`refuse` by default: status `vpn`, the page asks to verify again without it; `hold`; `allow`). The log card says which network. Tests: `test/verify/network.test.ts`.
- The role: `giveVerifiedRole` returns why it was not given (`RoleProblem`: `missing`, `unmanageable`, `dangerous` = one of `DANGEROUS_FLAGS`, the same list as the join roles, `permission`, `position`, `failed`), null when the member holds it. Never report a role without that null: a verified member without the role is `held`, the log card says why with an **Approve** button only, the button and `/verify approve` refuse (no DM, nothing decided) until it can be given. `/verify panel` and the `GUILD.VERIFY` gateway handler check it with `roleProblem` (the dashboard lets any role be picked). Tests: `test/verify/role.test.ts`, `panel.test.ts`.
- AuthRestore link (`authRestore`): when the server linked it AND AuthRestore exists (`authRestoreReady`: `authrestore/{guild}.config.roleId`), it is required: the page says so before the login, the gateway asks `guilds.join` and saves every member let in or held, after the bot's answer (`VerifySubmittedEvent.authRestore`, `savedForAuthRestore`: never a banned, kicked or refused one); a member who cancels on Discord is not verified (product decision 2026-12-11). `/verify panel` warns when it is linked without an AuthRestore (`verify_setup_authrestore_missing`) and its card shows the real state.
- Erasure: staff only (`/verify forget` erases everything kept about a member). NO self-service erasure, not even delayed (product decision 2026-12-11): verify, erase, then verify another account was a way around the verification. Requests go to the server's staff or to us (privacy policy). Leaving a server erases its data (`deleteGuildVerify` in `deleteDatabaseDataOnGuildLeave.ts`). `forgetMember` also takes the id out of every other hold (`matches`, `banned`) and out of the `matches` of the accounts that still share one of the member's prints. Not reached (no scan of every record): an account that matched them through a print they no longer have (expired, or past the 20 kept) keeps the id in its `M_.matches` until its own record expires.
- Held members (`H_{guild}` = `{ members: { userId: VerifyHold } }`, `types/database_structure.d.ts`): written by `settleSubmission` after each verification (the log card is posted first, its id kept in `cards`, 5 at most, newest last) for every way a member waits: `alt`, `evasion`, `role` (`roleProblem`), `network` (`network`), `action_failed` (the kick or ban the bot couldn't do). A hold also keeps `status`, `banned`, `authRestore` to draw its cards again (never sent to the dashboard). Removed when decided (any path), on leave (`Events/verify/verifyMemberLeave.ts`) and ban (`verifyBanAdd.ts`) through `dropHold`: a leave or a ban reads nothing on a server known to have no hold (`mayHaveHolds`, in memory per server, set by every H_ read or write made in the queue, an hour at most, never from `GUILD.VERIFY`: holds stay when the verification is turned off; a read outside the queue may only say "has holds"), by `forgetMember`, by a new verification that lets the member in or out (verified, kicked, banned; a VPN refusal decides nothing and keeps it), past `retentionDays` (`purgeExpired`; `sweepExpired` also visits a server that has `H_` but no `I_`), and with the server (`deleteGuildVerify`). 500 per server (`HOLDS_MAX`): past it the oldest goes, logged. Accepted: a member who leaves while their hold is being written (queued) stays listed; the list marks them gone and deciding drops it. A failed H_ / S_ write after the action is logged and the gateway still gets its answer (`settleQuietly`).
- Counts (`S_{guild}` = `{ days: { YYYYMMDD: { verified, held, kicked, banned, vpn, approved } } }`, UTC, counts only, never an id): a verification counts its outcome (`not_member`, `disabled`, `bot` count nothing), a staff decision `approved` / `kicked` / `banned` (`settleDecision`). 90 days kept (`STATS_DAYS`), trimmed at each write.
- One decision path: `decideHeld(guild, actor, userId, "approve" | "kick" | "ban", source)` in `src/core/modules/verificationDecisions.ts`, used by the cards' buttons, `/verify pending`, `/verify approve` and the dashboard. Never decide another way. Rights: approve = Manage Roles, and the verified role below the actor's highest role, and the role taken away (`removeRoleId`) too when the member holds it; kick = Kick Members, ban = Ban Members. For `source: "button"`, `mayDecide` applies the commands' rule to the mirrored command (`verify approve`, `mod kick`, `mod ban`): a `/perm` rule passed grants it, a rule not passed refuses it, no rule = the native permission; commands and dashboard actions already checked it (`commandExecutor`, `authorize`). The member below the actor (owner exempt); the bot able to act (`giveVerifiedRole`'s `RoleProblem`, `kickable`, `bannable`, Ban Members for an id), all BEFORE any DM. Not on the server: approve and kick are refused (`left`, the hold dropped), a ban by id works. Approve also works on a stored record without a hold (`/verify approve`, overrides an alt mark); kick and ban need a hold. Order: checks, then the DM before a kick or a ban, after the role for an approval, then the action (audit reason = the hold's: `verify_reason_alt|evasion|network|refused`), the hold dropped and counted, every card of the hold drawn again (decided by, no button, its own time), an `ihorizon_logs` entry. Once the action is done on Discord, a failure of that bookkeeping is logged, never returned as a refusal. Accepted: the DM is already sent when Discord refuses a kick or a ban after every check passed. One decision at a time per member (`busy`). A card's button whose hold is gone decides only for a member held before holds were kept: verification on, a role set, an `M_` record `alt` or `evasion`, on the server without the role. Anything else (forgotten, never held, verification off or without a role) is `already_decided`, like `left`: that card loses its buttons (`cardWithoutDecisionButtons`, everything else kept). Every edit of a Components V2 card passes `MessageFlags.IsComponentsV2` (`logCardPayload`, `cardPayload`, `cardWithoutDecisionButtons`) and a failed edit is logged. The button handler defers first.
- `/verify pending` (Manage Roles, ephemeral): `pendingListCard`, 10 per page, newest first (member, reason `verify_hold_*`, since, matches, network, gone), a menu opens one (`pendingDecisionCard`: its log card with the same `verify-decide` buttons, and Back). The collector only takes `verify-pending-*` ids. `/verify info` shows a hold too (a shared network keeps only the hold).
- Dashboard actions (`gatewayLinkActions/verification.ts`, the gateway relays the names of its own table): `verify.pending` (GET, `verify pending`, `page` 0-based, 25 per page: `{ holds: Hold[], total, page, pages, logChannel: { id, ok } | null, users }`), `verify.info` (GET, `verify info`, `userId`: `{ record: { status, at, matches, approvedBy?, older (count) } | null, hold: Hold | null, users }`), `verify.stats` (GET, `verify info`: `{ days: [{ day: YYYYMMDD, verified, held, kicked, banned, vpn, approved }] (30, oldest first, zeros), totals, pending }`), `verify.approve` (`verify approve`: `{ status: "approved", roleGiven, dmSent }`), `verify.kick` (`mod kick`: `{ status: "kicked", dmSent }`), `verify.ban` (`mod ban`: `{ status: "banned", dmSent }`), `verify.forget` (`verify forget`: `{ forgotten }`), `verify.panel-repost` (`verify panel`, the actor must view and write in the channel: `{ channelId, messageId }`). `Hold` = `{ userId, at, reason, network?, matches, roleProblem?, inGuild }`; `User` = `{ username, globalName, avatarURL, inGuild, bot, banned? }` for the held members and their matches (cache, then 50 fetches at most; unknown: absent). Errors: `decideError` (`forbidden: …` including `the role taken away is not below your highest role`, `held member not found`, `the member left the server`, `the bot can't kick|ban this member …`, `the bot cannot give the verified role: …`). A new field of a hold the dashboard shows = `holdWire` and the dashboard.
- Tests: `test/verify/verification.test.ts`, `holds.test.ts` (holds, counts, forget), `decide.test.ts` (decision path, buttons), `pending.test.ts` (`/verify pending` in every language), `handler.test.ts` (`GUILD.VERIFY` handler), `test/gatewayLink/verification.test.ts` (dashboard actions); fake server in `test/verify/world.ts`.

## Confessions (`confessionManager.ts`)

- The panel is iHorizon's Components V2 card by default (`confessionPanelPayload` returns `{ v2, message }`), or the server's saved embed (`GUILD.CONFESSION.embedId`) with the button. `/confession panel` and the dashboard (`GUILD.CONFESSION` handler) post it with `sendConfessionPanel`; the panel posted again at the bottom after each confession is rebuilt from the database, never copied from the old message.
- The card shows the cooldown, the threads line and the "turned off" state (button greyed out), so `refreshConfessionPanel` runs after any of `button`, `embedId`, `cooldown`, `thread`, `disable` changes. It edits the panel in place, or posts it again in its channel (new id stored, old message deleted) when it goes from card to embed or back: Discord turns neither into the other.
- A confession (`confessionCard`) and an anonymous reply (`confessionReplyCard`) are Components V2 cards. The member's text always goes through `confessionQuote`: markdown escaped, `<@…>` / `<#…>` / `</…>` written out (never a mention), clipped to fit the card. A signed confession's avatar is an `image64` snapshot sent as `attachment://confession_author.png`.
- `GUILD.CONFESSION.ALL_CONFESSIONS` is always read through `confessionList` (an object of entries, left by an older version, is read as its entries, without the confession's text it held), and `repairConfessionList` rewrites it as an array before each `push` (which refuses anything else: the confession was posted but never recorded).
- Emojis `Confession_*` (`src/assets/emojis`, from emoji.gg): `Letter` (title, the button's default emoji), `Anonymous`, `Signed`, `Lock`, `Thread`, `Reply`, `Sent`, `Timer`.

## Last.fm (`/lastfm`)

- Cards in `src/core/modules/lastfmCards.ts`, built with `uiCard.buildCard` (accent `LASTFM_ACCENT`): `lastfmStatusCard` (status, config, login all answer with it) and `lastfmOverviewCard`. No embed left in the category.
- Public reads go through `client.lastFMScrobbler.read(method, params)` (GET, unsigned, kept 2 min, `errorCode` 17 = data hidden by the user); signed calls (`auth.*`, `track.*`) stay in `callLastFM`. The scrobble state of a listener: `lastFMScrobbler.listening(userId, guildId)`.
- Last.fm answers one item as an object and several as an array (`asList`); its grey star image means "no image" (`lastfmImage`); names go through `mdLink` (markdown escaped, brackets and parentheses neutralised).

## Google Forms (`src/core/modules/googleForms.ts`)

- A link's format is `GoogleFormLink` (`types/database_structure.d.ts`). HorizonGateway mirrors every field (`src/dash_gforms.rs`: `LinkInput`, `parse_link_input`, `new_link`, `apply_update`, `check_config_section`): a new link field must be added there too, or a dashboard save refuses or drops it.
- Applications (`link.review`): `V_{guildId}_{linkId}` is written by the bot only (`withReviews`). A decision's effects on the applicant (roles, private message) go through `applyDecision`, shared by `decideReview` (card buttons, dashboard) and the automatic refusal below.
- Blacklist: `applicantBlacklisted(client, guild, link, userId)` returns the list the applicant is on, `"form"` (`link.blacklist`: user ids, 200 at most, `formBlacklist`), `"server"` (`{guildId}.BLACKLIST.{id}.blacklisted === true`, like the ban on join) or `"bot"` (the `blacklist` table, `blacklisted === true`), else null. The applicant is the member found, else the id or mention given as the answer (`applicantId`): the username of someone not on the server cannot be checked. Test responses are never checked.
- A blacklisted applicant in review mode is refused in `handleFormSubmitted`: the card is posted already decided (no buttons, `gforms_blacklist_refused`), the `V_` entry is `refused` with `decidedBy` = the bot, `decidedByName` = `gforms_blacklist_by`, `reason` = `gforms_blacklist_reason` (for the staff) and `blacklist` = the list; then `applyDecision` with no reason: the refused roles and the usual refusal message. Never tell the applicant about the blacklist. Without review mode: no role, the card says why (`gforms_blacklist_no_roles`). The ack carries `autoRefused: true`.

## Log channels (`/setlogs`, ticket logs)

- A log is always sent to `await getLogChannel(guild, type)` (`src/core/functions/logChannel.ts`; commands and events: `client.func.logChannel.getLogChannel`), never to a channel read by hand from `GUILD.SERVER_LOGS.<type>` / `GUILD.TICKET.logs`. It returns the text channel, or, when the configured channel is a **forum**, that type's post: created at the first log (named with the `setlogschannel_var_*` label in the guild's language, first message `logs_forum_post_intro`), remembered in `GUILD.LOG_POSTS.<forumId>.<type>`, reopened when archived, first tag applied when the forum requires one, one creation at a time per forum and type.
- `getConfiguredLogChannel` is the configured channel itself (a forum stays a forum): for checks such as "the channel was deleted".
- A new log type = a `LogType` + its `POST_NAME` label; its setting accepts `ChannelType.GuildForum`.

## Server logs from audit log entries (`logsEngine.ts`)

- The moderation (kick, ban, unban), roles and channel logs are built from `guildAuditLogEntryCreate` entries (`src/core/modules/logsEngine.ts`, event `src/Events/logs/logsAuditLogEntry.ts`), like protection (`protectionEngine.ts`). Never answer a gateway event (member remove, member update, channel update) with `guild.fetchAuditLogs` to learn who did it: the entry Discord pushes already carries the executor, target, reason and changes. The only REST audit reads left are one-offs (`guildCreate`: who added iHorizon; `moderationOps`: the ban list).
- Cost order, keep it: an action no log is about, the bot's own entries (it logs its actions itself through `ihorizon_logs`) and entries without executor are dropped before any read; then `hasLogChannel` (cached `getCachedGuildValue`) before `getLogChannel`; `client.users.fetch` only for a user Discord sent without a name (`fullUser`).
- Channel entries are gathered per `guild:channel:executor` (1.5 s quiet, 5 s at most) into one card. Shown: name changes, overwrites added and changed (allow/deny diff); not shown: overwrite deletions and other channel fields.
- Shared with protection: `auditEntry.ts` (`changesOf`, `roleIdsOf`, `overwriteTarget`) and `expiringStore.ts` (`ExpiringStore`, whose `wait` resolves when a key is written later: gateway events and entries arrive in any order).
- BlockBot (`GUILD.BLOCK_BOT`): `botAdditions.ts` remembers who added each bot from `BotAdd` entries (`Events/guildconfig/blockBotAuditLogEntry.ts`); `blockBot.ts` waits for it with `whoAddedBot` (5 s, under `memberArrival`'s 10 s hold cap).
- A new audit-log based log = its action in `LOG_TYPE` + its renderer, tested in `test/logs/logsEngine.test.ts` (the fake guild has no `fetchAuditLogs`).

## HTML transcripts (sweety-html-transcripts)

- One instance, `client.transcripts` (`createTranscripts(discordjs(client))` in `core.ts`: whole channel, no "Powered by"). A file: `await client.transcripts.attachment(channel.id, { filename, footer })` (an `AttachmentPayload`; `footer` takes `{count}`, the lang key `ticket_transcript_footer`). Never the deprecated `DiscordJSTranscript` / `createTranscript`.

## Images hosted by iHorizon (`bot.ihorizon.org/assets`)

- Every image the bot shows from its website is a member of `iHorizonAsset` in `src/core/functions/iHorizonAssets.ts`, and its URL comes from `iHorizonAssetURL(asset, lang?)` (commands: `client.func.iHorizonAssets.*`). Never write such a URL in a file.
- The URL ends with `?v=<process start>` (Unix epoch ms, from `process.uptime()` like `+status`, computed once): Discord's image proxy keeps one copy per URL, so an image replaced on the site shows after the next restart. New image = a new member of the enum.

## Emojis

- Mandatory namespace: `client.iHorizon_Emojis.<Pascal_Snake_Case>`, e.g. `client.iHorizon_Emojis.Save_Clip`.
- Files: `src/assets/emojis/`. Check creation tool: `bun run check:emoji` (`tools/Emoji_Creator.ts`).
- Created before any shard connects: `syncEmojisBeforeStart` in `src/index.ts` (ShardingManager, 10 s at most, then the shards start anyway) or in `core.ts` for a bot started alone (`bun run dev`). Every shard loads the saved mapping `src/files/emojis.json` (`savedEmojis`) into `client.iHorizon_Emojis` before logging in; the ready handler's `startSync` only refreshes it (the main shard creates what is still missing). discord.js does not await the ready handler: an emoji created there was missing for the events arriving meanwhile (`emojis.Paper` in the edit log, 2026-12-04).
- Crash-proof accessor (post-incident, 2026-12-29): `savedEmojis` returns a **Proxy** over the map, so reading a missing emoji-name key never yields `undefined`/`""` — both crash the discord.js builders (`.setEmoji(undefined)` throws "Expected the value to be an object, but received undefined instead"; `.setEmoji("")` throws "not to be null"). A missing `[A-Za-z0-9_]+` key triggers a throttled (`EMOJI_RELOAD_THROTTLE_MS`, 2 s) re-read of `emojis.json` from disk (a sibling shard may have just created it — all shards share the disk) and, if still absent, returns `EMOJI_FALLBACK` (a real unicode emoji, `\u25AB\uFE0F`). A sharded shard that booted before the main shard finished creating the 84 new icons used to take down every command referencing one. Don't "fix" a missing-emoji read back to `undefined`, and keep the fallback a real unicode emoji (never `""` or a space).

## SVG -> PNG

- Every generated image is SVG rendered by `client.func.svg2png` (resvg). There is no HTML renderer anymore (no `html2png`, no `src/assets/html`). Full guide: `src/assets/svg/README.md`.
- Templates: `src/assets/svg/*.svg` with `{snake_case}` placeholders (`client.svgfiles`). Layout-driven images reuse the modules in `src/core/modules/` (`statsPage.ts` for stats/leaderboards/charts, `podiumCard.ts`, `musicCards.ts`, `socialCards.ts`).
- Fill with `client.func.svgKit.fill`: plain values are escaped; generated markup comes from `svgKit.text` / `paragraph` / `image` / `raw`. Never `raw()` user input.
- User text goes through `svgKit.text` (emoji via Twemoji, `maxWidth` ellipsis). Images are embedded buffers: avatars via `image64`, any other URL via `svgKit.fetchImage` (public hosts only).
- Never call `new Resvg(...).render()` (leaks under Bun): always `svg2png`.
- Characters missing from the base fonts are drawn from `src/assets/fonts/fallback` (static Regular Noto fonts), routed by `src/core/svg/glyphFallbacks.json`. After changing that folder run `tools/Font_Fallback_Import.py`, then `bun run tools/Font_Fallback_Generator.ts`, then restart HorizonGateway (it reads the fonts once at boot). A font must be checked with `bun test test/svg`: some marks abort local resvg when they end a text (see `svgKit.text`).
- No WebP decoding anywhere (resvg-js cannot, and there is no browser at runtime): download Discord media with `svgKit.fetchImage` (asks the CDN / media proxy for PNG) or request `extension: "png"`. Puppeteer is a devDependency for `tools/ChangelogPdf.ts` only, never import it from `src/`.

## Components V2 (STRICT)

- Welcomer (join/leave) messages MUST be sent via `client.func.welcomerMessage` (see `src/core/functions/welcomerMessage.ts`). Never rebuild the Container + Thumbnail manually in events.
- Thumbnails: NEVER use a raw `displayAvatarURL()` CDN URL. Always snapshot the avatar via `client.func.image64.image64` and send it as an `attachment://` file, otherwise the thumbnail shows "media lost" when the user changes their avatar.
- Same rule for SVG images: embed avatars as buffers (`svgKit.image(await image64(url))`), never as a remote URL.
- A plain message (content, embeds) can never be edited into a Components V2 card: Discord refuses it (`MESSAGE_CANNOT_USE_LEGACY_FIELDS_WITH_COMPONENTS_V2`). After a plain reply in slash (the `promptYesOrNo` prompt, a loading text), send the card with `interaction.followUp(cardPayload(card))`, not `sendCard` (which edits the reply); a prefix command's card is already a new reply. Examples: `economy/!add.ts`, `moderation/!clear-all-warns.ts`. Better still, make the prompt itself a card (`invitesmanager/!reset.ts`).
- The reverse is refused too: a Components V2 message edited with `content` or `embeds`, even empty (`content: null` is sent as `""`). A stored message is edited with components only once it has the flag (`message.flags.has(MessageFlags.IsComponentsV2)`, as `honeypotManager.refreshTrapMessage` and the status panel do). After a card in slash, a warning is a new message (`i.followUp({ content, flags: Ephemeral })`), never `interactionSend({ content })`, which would edit the card (`moderation/!rolepanel.ts`). The executor's error message follows the same rule (`handleExecutionError`).
- A prefix command is answered by `interactionSend` through `answerPrefixCommand` (`src/core/modules/prefixReply.ts`): a reply that doesn't fail when the command's message was deleted, the channel without the reply when Read Message History is missing, and when the bot can't write in the channel at all a DM to the author naming the missing permissions (once per author and channel every 10 minutes) and a `CannotAnswerError`, which the executor doesn't report as a crash. Any other refusal is thrown as it is: never hide it behind a fallback (the old fallback edited the author's own message, which always fails and showed a misleading "Components V2" error).

## Standalone binary and runtime files

- `bun run build:binary` (`tools/Standalone_Build.ts`, entry `src/standalone.ts`) compiles one executable that is both the ShardingManager and every shard (forks itself). It embeds `src/exports` plus `src/assets` (`src/exports/assets.ts`, `type: "file"`), extracted once per build into `.ihorizon/resources/<build id>` (`src/core/modules/resources.ts`).
- Any file shipped in `src/assets` is reached through `resourcePath("assets", ...)`, never `process.cwd() + "/src/assets"`: in the binary the source tree does not exist. Writable data stays under `process.cwd()` (`src/files`, `v.txt`).
- `IS_STANDALONE` is true inside the binary. Build info (branch, commit) comes from the `IHORIZON_BUILD` define there, from git otherwise (`src/version.ts`). No runtime read of `package.json`: import it.

## Configuration (`.env`)

- `client.config` (`ConfigData`, `types/configDatad.d.ts`) is built at runtime from environment variables by `loadConfig()` in `src/core/modules/envConfig.ts` (Bun loads `.env`). Never import `src/files/config.ts`: it is only a legacy fallback, migrated with `bun run config:env`.
- New option: add the variable to `configFromEnv` and `configToEnv`, document it in `.env.example` and in the docs configuration page (EN + FR), cover it in `test/config/envConfig.test.ts`. Connection settings are one URL each (`LAVALINK_URL`, `DATABASE_URL`), lists comma-separated, booleans strict.

## Command logs (`slash_logs`)

- Every slash, context-menu and prefix command is logged through `commandLogs(client)` / `logPrefixCommand` (`src/Events/logs/slashCommandLogger.ts`) into the `slash_logs` table (`src/core/modules/slashLogStore.ts`, schema `DatabaseStructure.SlashLogEntry`). HorizonGateway reads it for the owner-only explorer of the dashboard: changing a field or a key breaks it, update both sides.
- Keys never contain a dot (HorizonDB stores the first dotted segment as one document): `h{YYYYMMDDHH}_s{shard}`, `d{YYYYMMDD}_s{shard}`, `shards`. A shard only writes its own keys. Kept 90 days (`SLASH_LOG_RETENTION_DAYS`).

## Music library (`music_library`)

- Each user's playlists and liked tracks: `src/core/modules/musicLibrary.ts`, format in `types/database_structure.d.ts` ("Music library"). Keys never hold a dot. 20 playlists of up to 10000 tracks (`MAX_PLAYLIST_TRACKS`), 5000 liked tracks.
- A playlist's tracks are pages of 250 (`PLAYLIST_PAGE`): `PT_{user}_{playlist}` is the index (`LibraryPlaylistIndex`, keys page by page, 40 pages at most), page n is `PP_{user}_{playlist}_{n}`. An old `PT_` that is still the `LibraryTrack[]` itself is read as the same pages and rewritten as pages by the next write: never assume either form, go through `openStore`.
- Every write of a user goes through `serial` (one queue per user). Pages are written first, then the index, then `PL_` (count, duration, cover, covers): the mosaic and the counts never need every page. Reads take what they show (`playlistSlice`, `findPlaylistTrack`); only playing, sharing and copying a playlist read it whole (`playlistTracks`, `sharedPlaylist`).
- HorizonGateway reads `SHARE_`, `PL_`, `PT_` and the `PP_` pages of the page it shows (`wiring::playlist_public`): changing a key or a shape breaks the public playlist page, update both sides.
- The heart of the track playing travels with every music state sent to the dashboard (`gatewayLinkActions/music.ts::heartOf`: `currentKey`, `liked`, `null` when the library can't be read), not only `music.state`: a control that changes the track answers with the new track's heart. `music.like` takes `current` (the key of the track the dashboard shows as playing): liking is refused with `the track has changed` when another track plays, unliking removes exactly that key.

## Member counters (`/membercount`, `memberCountManager.ts`)

- One counter per key of `GUILD.MCOUNT` (`MemberCountSchema`: `member`, `online`, `bot`, `voice`, `boost`, `roles`, `channel`), each `{ name, enable, channel }`; the order and the placeholder of each are `COUNTERS`. The name is a template: its first `{…Count}` becomes the number (`counterName`, 100 characters at most), whatever the counter.
- `/membercount` is a panel (no option): a counter selector, its voice channel, Create the channel (voice, top of the server, Connect denied to @everyone, retried without the lock when overwrites are refused), Change the name (modal), Turn off / on, Remove. It saves one counter at a time (`GUILD.MCOUNT.<key>`, the dashboard may be open on the others) and refuses a channel another counter shows or that the bot can't rename (View Channel, Connect, Manage Channels).
- Discord allows two renames per channel every 10 minutes: `Refresh` renames only when the name changes, and a change refreshes in the background (`refreshGuild(guildId, [key])`, never awaited). The dashboard's `GUILD.MCOUNT` handler does the same.

## Music changes (`musicChanges.ts`)

- Every change of a guild's music calls `musicChanged(client, guildId)`: it tells HorizonGateway (`op: "music"`, one per 100 ms burst), which wakes the dashboard / Activity players open on that guild so they re-read `music.state` at once (several people on one player used to wait for their 10 s poll). Already wired: the queue watcher (`nextTrackSync.ts`: tracks added, removed, shuffled), the player events (`playerManager.ts`: trackStart, queueEnd, playerCreate, playerDestroy) and the controls that change no track (`musicControls.ts`: pause, resume, loop, volume). A new way of changing the music that goes through none of these calls it too.

## Now playing panel (`nowPlayingPanel.ts`)

- One live panel per guild (`activePanels`); opening a new one closes the previous one. A play posted in a channel rather than in answer to someone (dashboard `music.play`, library plays, panel buttons) passes `reuse: { channelId }` to `announceMusicPlay` / `openNowPlayingPanel`: the guild's live panel in that channel shows the notes (`renew`) and no new message is posted. A command's reply (`/music play`, `/music nowplaying`) never reuses: it must answer its interaction.

## `/about` and `/shards` (bot category)

- `/about` (`HybridCommands/bot/about.ts`, cards in `src/core/modules/aboutCards.ts`) replaced `/botinfo`, `/status`, `/ping`, `/invite` and `+updates`: one card, four tabs (overview, system, latency, updates). Their prefix names are aliases of `/about` and each opens its tab (`ABOUT_ALIASES`: `+speed` the latency, `+changes` the updates...). `+updates` stays valid: the newsletter DM (`newsletter_dm_body`) names it. A new tab = a member of `AboutTab`, its card, its `about_tab_*` key.
- Servers, channels and members across the shards: `client.func.shard_helper.getShardStats` (also used by `guildCreate`, `removeGuildLog`, `ready`), never a copy of it in a command.
- `/shards` (`HybridCommands/bot/shards.ts`) replaced the owner-only `+shardinfo` and is public: never a server name or id in it, except in the bot owners' block (`isBotOwner`). First page = the shard card image (`shardInfoCard.ts`) and the totals, then one page per shard (`collectShardProbes`). Pages with an image go through `sendPaginatedCard`'s `pageFiles`: the files are sent again with every page and the previous ones dropped, so a page never points at an attachment another page left.

## README stats and links (`README.md`)

- The stats grid in `README.md` (Users, Servers, Shards, GitHub Stars) is written by hand — refresh it from the live source, never guess:
  - **Users / Servers / Shards**: the gateway's public bot route `GET https://dash.ihorizon.org/api/ihorizon/v1/bot` — `info.members`, `info.servers`, `info.shards` (the BOT cache, parity with `bot-info.ts` / `getBotInfo()`, refreshed every 15 s; served by HorizonGateway `routes.rs::bot_handler`). Round to the shown style (`500,000+`, `3,400+`).
  - **GitHub Stars**: `stargazers_count` from `https://api.github.com/repos/ihrz/ihrz` (the GitHub mirror), shown as `N+`.
- Links to the bot's website MUST use `https://bot.ihorizon.org/...` (e.g. `/docs`, `/policy`, `/tos`, `/appeal`, `/search`, `/assets/...`, `/cdn/...`, `/invite`, `/discord`). Since 2026-12-19, `www.ihorizon.org` is the site of the iHorizon Project collective (`ihrz/landing`): it only 301s the bot's old paths to bot.ihorizon.org, so never link the bot's pages or assets through `www.` or the bare domain.

## Music links (`src/core/extractors`)

- An extractor turns a platform's link into metadata only (`common/types.ts`: a song, an album, a playlist); its handler in `musicPlay.ts` (`handle<Platform>`, called by `searchQueryOnNode`) finds each track on Deezer through the node. Nothing is ever streamed from the platform itself.
- Ava Music (`ava/index.ts`): `heyava.fr/s/{code}` and `heyava.fr/lecteur/?s={code}` are read without an account (`GET /api/share/{code}`). A track is played exactly when Ava took it from Deezer (`deezer.com/track/{id}`), else searched by title and artist; an album or an artist becomes its provider's link (Deezer, Apple Music, YouTube Music). A public Ava playlist is read without an account (`GET /api/account/profile/{userId}/playlist/{playlistId}`, opened by Ava for us in 2026-12: cached 60 s, 120 requests a minute per IP); private, unknown playlist or unknown profile: the same 404. Never an Ava account in the bot (never a member's lent credentials). A player link `heyava.fr/lecteur/playlist?id=…` is a playlist of its owner's own library (no owner in it; a private one is a 404 even for its owner): nobody else can read it. Every heyava.fr link goes to `handleAvaMusic` (`isAvaURL` checks the host only), so an unreadable one ends in no result, never in the generic link search.
- Apple Music (`apple-music/index.ts`) reads the page's schema.org JSON-LD. A playlist's JSON-LD lists its tracks WITHOUT their artists: each track's artist comes from the page's `serialized-server-data` (track lockups `track-lockup - <playlist> - <song id>`, `artistName`, artist link in `subtitleLinks`, matched by song id, `playlistArtists`), the curator only for a track found nowhere (every track used to be searched as "<title> Apple Music Classic Rock"). The live test checks an editorial playlist's shape, never its content (Apple renews it and re-releases songs under new ids); the parsing is pinned offline by `test/extractors/apple-music-playlist.test.ts`.
- A Deezer album or artist page goes to the node as is (`node.search({query: url, source: "deezer"})`): the generic link branch of `searchQueryOnNode` weighs a URL against a SoundCloud search and could pick the wrong one.

## Database

- Access via `client.db.get()` / `client.db.set()`.
- Schemas MUST be declared in `types/database_structure.d.ts`. When you `.get()` JSON, type it with that file. Never invent an untyped schema.
- The bot also opens the gateway-owned `dashboard` table READ-ONLY as `dashboardTable` (`src/core/database/tables.ts`): read only, never write (it belongs to the gateway). Used by `/profil` (`profil/!show.ts`), which reads `PUBLIC_PROFILE.{userId}` — present once a user has set up their public card — to skip the "claim your public card" nudge for people who already have one, and to show the viewer's own username in the link. The key and shape are the gateway's (`public_profile.rs`); a change there only makes the nudge over- or under-show (a soft failure, inside a try/catch that falls back to showing it).

## Dependencies (Bun-first)

- No new npm dependency unless strictly necessary (image buffering with png handling: OK; API wrapper: NOT OK — write it with fetch).
- Prefer Bun natives over Node APIs: `Bun.file` over `node:fs`, native `fetch` (see `src/core/functions/axios.ts` wrapper) over extra HTTP libs.

## Every change: queue changelog + documentation (MANDATORY)

Any change you make (on request or on your own initiative) that is visible to users, server admins or self-hosters MUST, in the same task:

1. Be queued in the changelog for the next release, in BOTH files:
    - `CHANGELOG_QUEUE.md` (EN) and `CHANGELOG_QUEUE_FR.md` (FR), at the repo root.
    - One bullet per change under the matching section (new section with an emoji `##` heading if needed, same style as `CHANGELOG.md`), small fixes under `🛠️ Fixes & improvements`. Update an existing bullet instead of duplicating it when you touch the same feature again.
    - Purely internal changes (refactor, tooling, tests, CI) are skipped unless they change behaviour.
    - At release (see below), the queue is the source for `CHANGELOG.md` / `CHANGELOG_FR.md`, then both queue files are reset to their empty template.
2. Be documented on the website docs: `../ihorizon.org/docs/docs/en/` AND `../ihorizon.org/docs/docs/fr/` (Markdown read by the site's own engine, `scripts/docs/`; menu in `../ihorizon.org/docs/menu.mjs`; syntax in `docs/CONTRIBUTING.md`).
    - Command pages (`commands/<category>.md`): the `## \`/cmd\`` headings and option tables are generated from `docs/commands.json` (a copy of `src/files/commands.json`) by `pnpm docs:commands`: never hand-edit those, update the catalog, run it, and edit the prose around them (description, usage, examples). `pnpm test` there fails while the pages are behind the catalog or a link is broken, and that blocks the deployment.
    - New page: add it in both languages and to `docs/menu.mjs`. Never change a page's address or an existing anchor (the bot, Google and the AI assistant link to them).
    - Commit in the `ihorizon.org` repo separately, style `docs(<area>): ...` (e.g. `docs(music): /music play replies with the live player panel`).

3. Be in the `README.md` when it adds, renames or removes a feature: the matching category under "Key Features", in one line, and only what the bot really does. "The markdown" in a request means this file first. Its figures (commands, categories, users, servers) are the ones the bot publishes itself (`content` and `info` of HorizonGateway's public `GET /api/ihorizon/v1/bot`, shown on the website): update them with it, and `STATS` in `../ihorizon.org/scripts/seo-pages.mjs`, which follows this README (`pnpm og` there).

Report the three updates (queue, docs, README) in your final summary.

## Release (version + changelog + newsletter)

- The current version lives in `package.json` (`"version": "YYYY.M.P"`). Bumping it IS the release: on boot `src/index.ts` calls `writeVersionFile()` (`v.txt` vs `v.old.txt`), and shard 0 then runs `checkAndNotifyRelease()` (`src/core/modules/releaseNotifier.ts`), which DMs every server owner once. See its header comments for the anti-spam guards (main-shard only, claim-before-send, distributed lock, circuit-breaker) — do not weaken them.
- Its live state is `metas/newsletter_status` (`NewsletterStatus` in `types/database_structure.d.ts`), written by `StatusBoard` in the same file: only the runner writes, in order, never throwing, after each DM, each phase (`collecting`, `waiting-shards`, `sending`, `backoff`, `finished`, `aborted`) and each heartbeat, with the 25 latest DMs and the 10 previous runs. The dashboard's Settings › Release notes (bot owners) reads it through the gateway (`GET /api/ihorizon/v1/dashboard/release-notifier`, `HorizonGateway/src/dash_release.rs`). A new counter or phase = the type, `StatusBoard`, the gateway's `dash_release::normalize` and the dashboard page. Tested by `test/releaseNotifier/statusBoard.test.ts`.
- Find the range to document: the last commit that bumped `package.json` version up to `HEAD` (e.g. `git log --oneline <last-bump>..HEAD`). Only list what is genuinely new since that commit: verify each candidate against the tree AT the bump commit (`git show <bump>:<file>`, `git log <bump>..HEAD -- <file>`) — files touched again after a release must not be re-announced.
- Start from `CHANGELOG_QUEUE.md` / `CHANGELOG_QUEUE_FR.md` (then reset them), and cross-check against the commit range above.
- Rewrite `CHANGELOG.md` (EN) and `CHANGELOG_FR.md` (FR): they contain the LATEST release only, never appended history. Keep the established style (emoji `##` sections, `---` separators, `🛠️ Fixes & improvements` list at the end).
- PDFs are mandatory for the newsletter attachment. Exact paths (built by `getPdfPath()`, no fallback on names):
    - `changelogs/en/<version>/CHANGELOG_EN_<version>.pdf`
    - `changelogs/fr/<version>/CHANGELOG_FR_<version>.pdf`
    Missing PDF = DM sent without attachment (graceful, but avoid it).
- Generate them with the committed tool (no new dependency, uses the installed `puppeteer`):
    ```sh
    bun run tools/ChangelogPdf.ts [version]  # defaults to package.json version
    ```
    It renders both CHANGELOG markdowns to styled HTML and prints them via `page.pdf()` (A4, 15–18mm margins). Gotchas already handled inside (plus manual checks):
    - The repo puppeteer config points to a dead `/nix/store/.../bin/chromium`: the tool auto-resolves the newest cached `chrome-headless-shell` (`~/.cache/puppeteer/...`) and launches with `--no-sandbox --disable-setuid-sandbox`, like `/togif`.
    - Emoji fonts exist on the system (Noto Color Emoji) — emojis render fine.
    - Verify output with `file *.pdf` (PDF 1.4, 2 pages typical) and a screenshot of the HTML before shipping.

## Commands to run

```sh
bun run dev            # dev bot, bypasses ShardingManager (src/core/bot.ts)
pm2 start pm2.config.cjs  # prod: local ./.bun Bun (installed/upgraded), git pull, bun install, then src/index.ts
bun run check:lang     # language keys + placeholders vs en-US
bun run type:func      # retype client.func
bun run gen:exports    # regenerate src/exports (check:exports to verify)
bun run config:env     # move a legacy src/files/config.ts into .env
bun run build:binary   # standalone executable in dist/ (--target for other platforms)
bun run check:licence  # licence headers
bun run build          # tsc
bun run format         # prettier --write "**/*.ts"
```

## Never do

- Hardcode a user-visible string. Put it in `src/lang/*.ts`, all languages.
- Use `console.*`, `node:fs` when a Bun native exists, or add an npm package without necessity.
- Create a command/category without its language comment block (and `init.json` for categories).
- Use `client.iHorizon_Emojis` with wrong casing or a path outside `src/assets/emojis`.
- Ship a user-visible change without its `CHANGELOG_QUEUE*.md` entry (EN + FR) and its `../ihorizon.org` docs update (EN + FR).
- Skip verification: after code changes run the relevant `check:lang` / `type:func` / `check:licence`, and `bun run dev` to test.
