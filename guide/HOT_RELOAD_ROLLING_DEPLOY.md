# Hot-reload & rolling deploy — design

> **Status:** IMPLEMENTED (2026-12-29). Part 1 (client DI), Tier 1 (rolling
> deploy) and Tier 2 (in-process soft reload) all shipped on `dev`. The sections
> below are the original design; the notes here record what changed in practice.
>
> **Key deviation — the import mechanism.** The design assumed Node-style
> cache-busting (`import(url + "?v=hash")` → fresh module). **Bun ignores query
> strings for module resolution** (verified on Bun 1.4.5): a re-import returns
> the cached module. Bundling a file to re-import it is also unsafe here — it
> re-executes the module-scope code of everything it pulls in and breaks on the
> global `client`/`logger` and CJS interop (`jimp`). So the engine
> (`src/core/hotReload.ts`) copies a changed file to a uniquely named **sibling**
> in the same directory, imports that (its relative imports resolve to the
> already-cached real modules — same discord.js, same globals, same stateful
> singletons), then deletes it. Only the one leaf file is fresh; nothing is
> re-executed or duplicated. Commands rebuild as a unit (fresh modules built
> first, then the collections cleared and the loaders re-run). Temp siblings are
> gitignored (`*.__hot-*__.*`) and swept at each reload.
>
> **What shipped:** `src/core/handlers/loadEvent.ts` keeps a listener registry
> (`client.eventRegistry`) + `reloadEvent`; the command/component loaders accept a
> pre-imported manifest and expose `registerButton/Function/Module/SelectMenu/Svg`;
> `getLanguageDataByCode.cacheLanguageData` re-bakes a changed language in place;
> `src/core/hotReload.ts` is the engine (`softReload`, `rebuildCommands`,
> `runReload`, `startHotReloadWatcher`); `client.hotReloadSoft` is set per shard
> and called by `deployWatcher.ts` via `broadcastEval` when `planDeploy` says a
> deploy is all-soft AND `IHORIZON_NO_BUNDLE=1`. Gated to source mode; a bundled
> shard or any hard change takes the rolling restart. `deploy_status.mode` records
> `soft`/`hard` (gateway/dashboard surfacing of it is a follow-up).
>
> **Open follow-ups:** `SWAP_SAFE_MODULES` is still empty (every core/modules
> change is hard until reviewed one file at a time); the gateway `dash_deploy` +
> dashboard don't yet display `mode`; a full-stack sharded soft-deploy dry-run is
> the gate before enabling `IHORIZON_NO_BUNDLE=1` on prod.

## 1. Goal & motivation

Today every change — even a one-line command edit like removing `/ether` or
tweaking the `/profil` nudge — needs a full bot restart to take effect. We want
to **apply new code without taking the whole bot down**, and ideally without even
restarting the Discord connection for leaf changes.

Two mechanisms, very different in cost and risk:

- **Tier 1 — rolling restart:** respawn shards one at a time so the bot as a whole
  stays up (only `1/N` of guilds blip for a few seconds). Covers **every** kind of
  change because each shard is a fresh process. Low risk, small code.
- **Tier 2 — in-process hot-swap:** re-import changed command/event/function
  modules into the live process and rebind them, no restart. Great for fast
  iteration, but only safe for the **leaf, stateless** layer, and only after the
  **Part 1** refactor below.

A `needingHardReset` classifier decides, per deploy, which mechanism applies.

### Non-goals
- Zero-downtime gateway *resume* across a process restart (discord.js keeps the
  session id in memory; a respawned shard re-IDENTIFYs). Rolling makes the *bot*
  stay up, not each individual shard's socket.
- Hot-swapping core/stateful code (DB, audio node, gatewayLink, managers, the
  `Client` itself). Those always take a rolling restart.
- Live dependency (`node_modules`) upgrades without restart.

## 2. The three axes of a deploy

A change is classified on three independent axes:

1. **`needsDiscordSync`** — a command's *shape* changed (name/options/description).
   Requires `synchronizeCommands(client)` (`src/core/commandsSync.ts:196`, a REST
   `PUT`; **global propagation ~1 h**, guild instant). Independent of how code is
   applied.
2. **`hotSwappable`** — only leaf, stateless handler code changed → Tier 2
   in-process swap is possible.
3. **`needsHardReset`** — core/stateful/deps changed → Tier 1 rolling restart.

Precedence: `needsHardReset` ⇒ rolling restart (which also re-syncs commands and
re-attaches everything). Else `hotSwappable` ⇒ swap, plus a Discord re-sync if
`needsDiscordSync`.

## 3. Current architecture (grounded)

- **ShardingManager** — `src/index.ts:166` `new ShardingManager(shardEntry, { totalShards, shardList, token, respawn: true })`; `manager.spawn({ amount, delay: 5500, timeout: -1 })` `:211`. Per-shard listeners `:179-209` are log-only; `"death"` `:201` relies on `respawn:true` (no manual respawn). **No manager↔shard custom IPC exists today** — only `client.shard.broadcastEval` (shard→all eval) and discord.js's own voice `shard.send`. Cross-shard hints use files on disk (H24/7).
- **Shard entry** — bundled `dist/shard/bot.js` (`buildShardBundle()`, `Bun.build` of `src/core/bot.ts`, `packages:"external"`, linked sourcemap; `src/core/modules/shardBundle.ts:39-74`), or `./src/core/bot.ts` when `IHORIZON_NO_BUNDLE=1` (`:40-43`), or the binary itself when standalone.
- **Boot order** — `bot.ts` (Client, `client.db`) → `core.main()` (creates the runtime Collections `core.ts:100-119`, managers) → handler loaders in fixed order `core.ts:183-196` → `login()` → `clientReady` (`src/Events/client/ready.ts`: `initTables`, `client.player.init` `:465`, `gatewayLink.start()` `:479`, timers `:501-570`).
- **Command dispatch** — `client.commands` / `subCommands` / `message_commands` / `applicationsCommands` are plain **mutable** `Collection`s, populated once at boot and **re-looked-up on every interaction/message** (`slashCommandHandler.ts:51,60`, `messageCommandHandler.ts:75,125`, `contextCommandHandler.ts:44`). → Swapping a `Command` object in the collection is picked up on the next invocation; the old reference lives only for the duration of one call. **Duplicate name during load ⇒ `process.exit(1)`** (`loadSlashCommands.ts:81`, `loadHybridCommands`).
- **Events** — `loadEvent.ts:43-48` does `client.on(name, run.bind(null, client))` and **does not keep the bound reference** → cannot `client.off` the exact listener. Re-running the loader today would **double-fire**. `restEvent` path identical.
- **`client.func`** — `loadAnotherStuff.ts:41-48` assigns `client.func[basename] = module.default || module`. **Idempotent** — re-running rebinds cleanly (unlike events). Only **top-level `src/core/functions/*`** become `client.func.*` (`exportsManifest.ts` `functions` spec, `isTopLevel`). **`src/core/modules/*` is NOT on the client at all.**
- **Stateful things that must survive any swap** — Lavalink `client.player` + node sessions (`playerManager.ts:60`, `audioNode.ts`), the HorizonGateway WebSocket (`gatewayLink.ts:53`, one per shard), `client.db` singleton (`database/index.ts:35`), timers (`ready.ts:501-570`), and the in-memory caches/Collections.

## 4. Part 1 — client-injection refactor (the foundation)

**Rule:** a command or event may reach shared *value* logic **only through the
injected `client`** (`client.func.*`, `client.modules.*`). It must not `import` a
function from another source file. Allowed imports stay: `import type …`,
discord.js, Node builtins, and the framework types (`Command`, `SubCommand`,
`BotEvent`, `LanguageData`).

**Why it is the enabler, not just hygiene:** a command that does
`import { foo } from "../../core/functions/foo.js"` freezes `foo` at the command's
own import time. Re-importing just the command module on hot-swap re-resolves its
static imports to the **cached** copies (ESM has no cache invalidation), so the
change wouldn't take. If the command instead reads `client.func.foo` at *call
time*, hot-swap becomes: re-import the changed module, rebind it on `client` once,
and every live command/event uses the new code **with nothing to re-import**. The
`client` is the single swap point.

**Scale (measured):** ~**330 of ~420** command/event files import value functions
directly, across ~**566 import sites**. So this is ~80% of the surface — the
"major global change", part one.

**The complication:** a large share import from `src/core/modules/*` (`logCard`,
`uiCard`, `verification`, `slashLogStore`, `scheduleCards`, `logsEngine`,
`boostMessage`, `authRestoreHelper`, …), which is **not exposed on the client**.
So Part 1 is two steps, not a rename:

### 4a. Grow the client surface
Add a generated `client.modules.*` namespace mirroring `src/core/modules/*`, using
the exact machinery that already builds `client.func`:
- New `EXPORT_SPEC` `modules` in `exportsManifest.ts` (`root: "core/modules"`, `kind: "module"`, top-level `.ts`).
- New loader step in `loadAnotherStuff.ts`: `client.modules[basename] = module` (idempotent, same as `func`).
- Extend the client typator (`tools/Client_Func_Typator.ts`, run by `type:func`) with a **separate `typeof import()` generator** (`generateModuleInterfaces` → `types/client_modules.d.ts`): the existing function analyzer only captures exported *function declarations*, but `core/modules/*` is mostly classes/consts, so a `typeof import()` per top-level file is used instead (accurate for every export kind). **DONE in Part 1a.**
- Mapping is mechanical: `import { sendLogCard } from ".../core/modules/logCard.js"` → `client.modules.logCard.sendLogCard`; `import { generatePassword } from ".../core/functions/random.js"` → `client.func.random.generatePassword`; `import { authorOf } from ".../core/functions/method/source.js"` → `client.func.method.authorOf` (method.ts re-exports its subfolder).

### 4b. Codemod the 566 sites
A ts-morph codemod per command/event file:
- For each value import from `core/functions`/`core/modules` (or a sibling command/event file), delete the import and rewrite call sites to `client.func.<file>.<name>` / `client.modules.<file>.<name>`. `client` is always in scope (handlers take it as their first `run` parameter).
- **Type-only** symbols (e.g. `LogCardOptions`) stay as `import type`.
- Flag (don't auto-rewrite) the rare file that calls a helper at **module scope** (outside `run`, where `client` isn't available) — handle by hand.

### 4c. Enforce it
New `check:client-imports` (a `tools/*` checker, wired into the pre-commit/CI set):
**fail** if a file under `Interaction/*Commands` or `Events/` has a value import
from `core/functions`, `core/modules`, or another command/event file. Without this
the pattern creeps back. Type imports, discord.js, node builtins, framework types
pass.

**State caveat:** exposing a *stateful* module on the client (e.g. `verification`'s
queue, `slashLogStore`'s buffers, `playerManager`) does **not** make it
hot-swappable — those stay `needsHardReset`. Part 1 centralizes the *access
pattern*; it does not make stateful code reloadable.

## 5. Part 2 — Tier 1 rolling restart

Smallest, most robust, covers everything. Mostly already present.

1. **Trigger — a `production`-branch watcher (chosen).** The `dev → production` merge IS the deploy signal: a watcher on the bot host polls `origin/production` (`git fetch` + SHA compare, ~30 s) or takes a GitLab push webhook on `production`. On a new commit it runs the pipeline: `git fetch` → reset to the new production SHA → classify the diff (`needingHardReset`, §7) → rebuild bundle if needed (`buildShardBundle()`) → rolling restart (hard) or `broadcast(reload:soft)` (soft) → write the deploy status. Guards: act on `production` only, never redeploy the same SHA, one deploy at a time (lock), and bail (no deploy, log it) if the build fails. Runs in the manager process, or a sidecar that signals the manager over the IPC channel. **Deploy status log ("did it go well"):** each deploy records `{at, from, to, mode: hard|soft, changed:[categories], shards:[{id, outcome: restarted|resumed|failed, musicSurvived}], durationMs, result: ok|failed, error?}` — mirror the release-notifier status board exactly (the bot writes `metas/deploy_status` → a gateway `dash_deploy.rs` read route → an owners-only dashboard page, like Settings › Release notes), so a bad deploy is visible per-shard immediately.
2. **Staggered respawn** — use discord.js built-in `manager.respawnAll({ shardDelay, respawnDelay, timeout })` (respawns shards one by one). Each respawned shard is a fresh process and loads the new `dist/shard/bot.js`. `shardDelay` must exceed a shard's reconnect+`clientReady` time so only one shard is down at a time.
3. **Music must survive the restart — required fix.** Today `audioNode.endResumingOnExit()` (`audioNode.ts:162-175`) **disables** Lavalink session resume on `SIGTERM`/`SIGINT` (players dropped). That is correct for a real shutdown but **wrong for a deploy**: we want the 30 s resume *armed* so the new shard process reconnects and `restoreMusicSessions` (`ready.ts:470`) picks the players back up. → Add a "deploy restart" signal (env var or a distinct signal) that **skips** `endResumingOnExit`, so a rolling deploy keeps music playing. This is the single most important behavioural change for Tier 1.
4. **Drain (optional, nice-to-have)** — before kill, stop accepting new interactions on that shard and let in-flight ones finish; close the gatewayLink WS (`gatewayLink.ts`, no close hook today) and clear timers (`ready.ts`). Not strictly required (`shardShutdown.ts` already kills with a 10 s grace), but cleaner.

Tier 1 alone already solves the "redeploy for every command tweak" pain and is the recommended default for bundled prod.

## 6. Part 3 — Tier 2 in-process hot-swap (leaf layer only)

Enabled by Part 1. On a `soft` reload the shard does, per changed file:

- **Command** → `import(fileURL + "?v=" + hash)` (cache-bust → fresh module) → `client.commands.set(name, fresh.command)` (+ `message_commands`/`subCommands` as today). Next invocation uses it (dispatch re-looks-up). The duplicate-name guard that does `process.exit(1)` must be bypassed on the reload path (we're replacing, not adding).
- **Function / stateless module** → re-import fresh → reassign `client.func[name]` / `client.modules[name]`. Commands read it at call time → instant.
- **Event** → re-import fresh, but **detach first**. Requires the **listener-registry fix**: `loadEvent` must store each bound listener (`Map<eventName, Map<file, boundFn>>`) so a reload can `client.off(name, oldBound)` before `client.on(name, newBound)`. Without it, reload double-fires.
- **lang** → already lazy (`exportsManifest` `lang` spec) → re-import.

**ESM reality:** cache-busting gives a fresh copy but the **old module stays in
memory** (no un-import in Node/Bun). Fine for occasional reloads; a memory creep
under very frequent swaps.

**Bundle-vs-source constraint:** cache-bust re-import works on **source files**,
not on the single `dist/shard/bot.js`. So Tier 2 requires running from source
(`IHORIZON_NO_BUNDLE=1`). Recommendation: **bundled prod → Tier 1 only; source
mode (dev, or a source-mode prod) → Tier 2**. (See open question 1.)

## 7. The `needingHardReset` classifier

Input: `git diff --name-only <deployed-rev>..<target-rev>`. Map each path via
`exportsManifest`'s `EXPORT_SPECS` categories:

- **Hot-swappable (`hard=false`):** `hybridCommands`, `slashCommands`,
  `messageCommands`, `*ApplicationCommands`, `events` (with the listener registry),
  `buttons`, `selectMenus`, `functions`, `lang`, `svg`, and **stateless**
  `modules`.
- **Types-only (`.d.ts`):** always soft — a declaration file is erased at
  compile time, has no emitted JS and no runtime module, so `classifyPath`
  returns it as a swap-safe no-op (`softReload` finds no category and skips it).
  A `.d.ts` edit alone never forces a restart, even under `types/`.
- **Generated manifests (`src/exports/*`):** soft — they only list static
  imports of the leaf files (classified on their own), and `softReload`
  regenerates/skips them. A command add/remove regenerates its manifest; that
  change must not force a hard deploy, or every new command would restart. The
  command leaf in the same diff drives `rebuildCommands`.
- **Hard reset (`hard=true`):** everything else — `index.ts`, `standalone.ts`,
  `core/bot.ts`, `core/core.ts`, `core/handlers/*`, `core/database/*`, the
  `Client` construction, `package.json`/lockfile/`tsconfig`, and **stateful**
  `core/modules/*`.
- **`needsDiscordSync`:** set when a command file's exported shape (name/options/
  description) differs — compare the generated `commands.json` before/after.

`core/modules/*` needs an explicit **stateful denylist** (holds a socket, timer,
queue, cache, or voice/audio session) — e.g. `playerManager`, `audioNode`,
`gatewayLink`, `verification`, `slashLogStore`, `memberCountManager`,
`giveawaysManager`, `temproleManager`, `tempbanManager`, `notifier`/`blogger`. A
change to any of those ⇒ `hard=true`, regardless of its export category. Everything
not on the denylist is swap-safe. Keep the denylist in code next to the classifier,
with a test asserting every `core/modules/*` file is classified.

## 8. IPC protocol

Manager↔shard (new; none today):
- **shard → manager:** `client.shard.send(msg)`; manager reads `shard.on("message", msg)`.
- **manager → shards:** `manager.broadcast(msg)` for soft reload; `manager.respawnAll(opts)` for hard.

Messages:
```
deploy        { op: "deploy", rev }                         shard→manager (owner /deploy)
reload:soft   { op: "reload:soft", changed: string[], rev } manager→shards
reload:ack    { op: "reload:ack", shardId, ok, error? }     shard→manager
```
Manager flow on `deploy`: `git pull` → classify diff → if any `hard`
(`rebuild bundle` then) `respawnAll({ shardDelay })`; else `broadcast(reload:soft)`
and collect acks; re-run `synchronizeCommands` if `needsDiscordSync` (main shard).

## 9. Blockers found in the current code (must address)

1. **`audioNode.endResumingOnExit` disables resume on SIGTERM** (`audioNode.ts:162-175`) — hostile to rolling deploy; needs a deploy-mode bypass (§5.3).
2. **`loadEvent` keeps no listener reference** (`loadEvent.ts:43-48`) — blocks event hot-swap; needs the registry (§6).
3. **Duplicate-name load does `process.exit(1)`** — the reload path must replace, not re-add (§6).
4. **No manager↔shard IPC** — add the message channel (§8).
5. **No clean teardown** of gatewayLink WS / timers on shutdown — fine for hard restart, relevant only for optional drain (§5.4).
6. **`client.modules` doesn't exist** — Part 1 §4a must build it before anything else.

## 10. Rollout (phased, each shippable alone)

1. **Part 1a** — build `client.modules.*` (spec + loader + typator). No behaviour change.
2. **Part 1b** — codemod a few leaf command groups as a pilot; verify `check:lang`/`build`; land `check:client-imports` in **warn** mode.
3. **Part 1c** — codemod the rest in batches (by category/folder); flip the check to **fail**.
4. **Tier 1** — manager IPC + `/deploy` + `respawnAll` + the audio-resume deploy bypass. Ship this; it already removes the restart pain for everything.
5. **Classifier** — the `needingHardReset` diff-classifier + stateful denylist + tests.
6. **Tier 2** — listener registry, reload-aware command set, soft-reload path, source-mode gate. Dev first, then consider source-mode prod.

## 11. Testing

- Part 1: `bun run build` (the `check:client-imports` + the typator-generated `client.modules` types catch regressions), plus a smoke run (`bun run dev`) exercising a few migrated commands.
- Tier 1: local full stack (DB + gateway + bot), trigger `/deploy`, assert the bot stays reachable while shards cycle and **music keeps playing** across a shard's restart.
- Classifier: unit test over a synthetic diff set; a test asserting every `core/modules/*` file is either on the stateful denylist or marked swap-safe.
- Tier 2: local source-mode, edit a command + an event live, assert no double-fire (registry) and the new behaviour on next invocation without a restart.
- Tier 2 on demand (owner test command): `reload <src/path…>` — a prefix command (`src/Interaction/MessageCommands/utils/reload.ts`, owner-only) that calls `client.hotReloadSoft` and reports the `SoftReloadResult`. Boot `bun run dev`, edit a leaf file (a command, event, `src/lang/*`…), then `{prefix}reload src/Interaction/…/file.ts` and watch it swap in place — or refuse with the hard-change reason for a core/module file — without going through the watcher. Several paths at once are accepted.

## 12. Open questions (for review)

1. **Prod execution mode:** keep bundled prod (→ Tier 1 only) or move prod to
   source mode so Tier 2 works in production too? (Bundle is a startup/packaging
   optimization; source mode is slightly slower cold-start but enables hot-swap.)
2. **Client surface shape:** ✅ RESOLVED — a new `client.modules.*` namespace
   (accepted), mirroring `client.func`. Both now typed via `typeof import` (done).
3. **Trigger:** ✅ RESOLVED — a `production`-branch watcher: the `dev → production`
   merge IS the deploy signal (§5.1), plus the deploy status log.
4. **Codemod cadence:** ✅ RESOLVED — one automated ts-morph pass (Part 1b: 315
   files migrated, 47 flagged for manual handling); the enforcing
   `check:client-imports` lands once the flagged files are cleared.
5. **Stateful denylist ownership:** hand-maintained list vs. a marker/export
   convention in each `core/modules/*` file (`export const HOT_SWAP = false`).
