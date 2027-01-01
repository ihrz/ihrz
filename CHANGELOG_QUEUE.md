# Changelog queue (next release)

Changes merged since the last release, waiting to be folded into `CHANGELOG.md` at the next version bump.

---

## 🔌 Configurable Discord endpoints (self-hosting)

- Self-hosters can now point the bot at another Discord API / gateway / CDN through the environment: `DISCORD_BASE_URL`, `DISCORD_CDN_URL`, `DISCORD_INVITE_URL`, `DISCORD_GIFT_URL` and `DISCORD_MEDIA_PROXY_URL` (empty = the package.json default)
- The bot routes its REST and gateway requests through these endpoints, so a proxy or mirror works end to end
- All the hardcoded Discord URLs (`discord.com`, `cdn.discordapp.com`, `discord.gg`, `discord.gift`, `media.discordapp.net`) now read from this single source (`client.version.discord`)

---

## 🧠 Assistant logs — export, and tidier source links

- Bot owners can now **export every question asked to the AI assistant** (with its answer) from *Settings › AI* as **CSV or JSON** — the filters on screen are applied, so you can pull just refusals, one surface, or a single account
- The assistant's **doc links** now point straight at **`bot.ihorizon.org/docs`** (the canonical docs), instead of the `www` address that only redirected there

---

## 🎨 A fresh, cohesive look — one custom icon set everywhere

- iHorizon's whole interface now shares **one custom icon pack**: a cohesive set of **brand-gradient badge icons** (purple→magenta) across every panel, menu, button, command reply and the **`/help` categories** — 100 icons, moderation and backup sets alike, all drawn in the same style
- **`/antispam`** also became a **single Components V2 panel** (like `/automod` and `/protect`), with bypass roles and ignored channels folded right in
- Discord's own badges, presence/status dots, Nitro/Boost, brand logos (Last.fm…) and reaction emojis are left untouched, so they still mean what they should

---

## 🔑 API tokens — let an AI agent drive your dashboard, safely

- Create **personal access tokens** from the web dashboard (*Settings › API tokens*) so an **AI agent or MCP client** can act on the dashboard API for you — no password, no session cookie
- Each token is **scoped**: pick **read-only** or **read & write**, and limit it to **all the servers you manage** or **only the ones you choose** — a token can never reach a server outside its scope, even one you come to manage later
- The token is shown **once** at creation (treat it like a password); revoke any token at any time, up to 20 per account
- Built as the foundation for the upcoming iHorizon MCP, so your own AI tools can read and change your settings within the limits you set

---

## 🤖 iHorizon MCP — drive your dashboard from your AI agent

- The **iHorizon MCP** is published: `npx -y @ihrz/mcp` plugs iHorizon into your AI agent (**Claude Code**, **opencode**)
- It **reads** your dashboard and, with a **read & write** API token, **changes** your config and runs bot actions — always within the token's scope, with a confirmation step before any write
- Authenticated by a **personal access token** you create in *Settings › API tokens*; source at [gitlab.com/ihrz/mcp](https://gitlab.com/ihrz/mcp)

---

## 🎧 DJ role — share music control, action by action

- **`/music dj`** (Administrator) sets up a **DJ role**: pick one role, then toggle, **per action**, what its members may control on the music — **skip, previous, pause/resume, stop, shuffle, loop, volume, jump to a track, clear the queue, remove others' tracks**
- Members with the DJ role can then use exactly those controls **even when they did not queue the track** — handy for events and radios without handing out *Manage Server*
- Server managers (owner, Administrator, Manage Server) always keep full control, and everyone still manages their own tracks
- Set it from a modern **Components V2 panel** (`/music dj`) or from the **web dashboard** (*Voice › DJ role*, admins) — a role picker and one toggle per action; the DJ's rights then apply wherever the music is controlled: slash commands, the player panels, the dashboard player and the Discord Activity

---

## 📣 Auto-publish — crosspost your announcements automatically

- Turn on **auto-publish** with `/utilss autopublish` (a channel menu picks the announcement channels, a button flips it on or off, and **Save** stores it) or the dashboard
- From then on, every new message posted in one of the chosen **announcement channels** is **published automatically** to the servers that follow them — no more pressing *Publish* by hand
- Works only in announcement channels, skips anything already published, and stays quiet when iHorizon is missing **Manage Messages** there
- **Off by default**: leave it off and nothing is crossposted

---

## ✨ Smaller touches

- **Turn the AI assistant off per server** — `/guildconfig ai-assistant disable` (Administrator) stops iHorizon from answering `@iHorizon` mentions on your server; `enable` turns it back on. On by default
- **New command aliases** — `+roleadd` and `+roledel` now run `/utils addrole` and `/utils delrole`, alongside the existing `+addrole` / `+delrole`
- **`/antispam`** is now a **single command** — one **Components V2** panel with everything: the spam settings and presets **plus the bypass roles and ignored channels**, instead of the old `manage` / `bypass-roles` / `ignore-channels` subcommands
- **AuthRestore** — the **Verify** button now goes through iHorizon's own page before Discord: Discord's authorization screen is **always shown**, and a verification only counts in the browser that started it. A copied or crafted link can no longer add someone to a server without them seeing what they accept. Buttons already posted keep working and are moved to the new link
- **`/invites inviter [member]`** — one card showing **who invited that member** (with the invite code) and **everyone they have invited** (the total and the first names on the list); leave the member out to look yourself up
- **`/custom avatar` and `/custom banner`** now refuse an image over **10 MB** with a clear message, instead of letting Discord reject the upload
- **Google Forms** — responses from **blacklisted members** are now listed apart (a collapsed section under the latest responses on the dashboard), instead of being mixed in with the rest
- **`/utils emojis`** no longer errors out when cloning emojis: the command now acknowledges the interaction up front, so Discord stops answering *Unknown interaction* while the emojis are being added
- The same fix was applied to the other slow commands that could hit it — **`/utils vc`**, **`/utils nickrole`**, **`/utils vanity-generator`** and **`/utils renew`** acknowledge the interaction before their slow work, so they no longer risk the *Unknown interaction* error
- **Music resumes after a bot restart** — when iHorizon itself restarts (an update or a crash), it now puts the music back on its own for **every** active session, not only 24/7: the current track at its position, the whole queue, the voice channel, and the volume and loop mode all come back
- **The music volume is remembered** — when a manager sets `/music volume`, it also becomes the server's **default volume**: every later track starts at it instead of snapping back. A manager can set the default with `/music volume` even when nothing is playing (the exact level sticks across restarts). The volume scale is now **perceptual**: `50%` sounds about half as loud instead of barely quieter, and low percentages are genuinely quiet (the number you set and see is unchanged)
- **Welcome message for dashboard joins** — when a member is added to a server through iHorizon's dashboard login (the *join the support server* option, OAuth2), the welcome now says they **joined via iHorizon (the dashboard)** instead of *invited by Unknown*. These joins are now **counted** under a virtual **Dashboard** inviter in the invite logger (shown in `/invites`), and decremented when the member leaves — like a real inviter
- **Find the right feature** — ask the iHorizon assistant in your own words and it now points you to the exact command or dashboard page (*"what command makes a rules message that gives a role when accepted?"* → `/rolebutton`). A new **Find the right feature** help page lists what you'd want to do across every module and the command or dashboard page that does it
- **Ticket panels on the dashboard — fixed and clearer** — **New panel** now saves a draft right away (it no longer vanishes on reload), **Save** and **Send** are two clearly separate steps (Send stays locked until the panel is saved, so it can't publish an empty or stale panel), empty questions or placeholders are flagged with a precise message instead of a generic "Save failed", and creating/editing/sending panels is clearly reserved for administrators (server managers can still view them)
- **Music pauses when iHorizon is left alone** — when the last person leaves its voice channel the music pauses on its own, and resumes the moment someone comes back (a 24/7 session stays connected, it just pauses). The web dashboard, the Discord Activity and the now-playing panel button now reflect pause/resume live, including on phones
- **`/help` autocompletes commands** — typing in `/help` now suggests matching commands as you go, shown with `/` for slash commands and your server's prefix for prefix-only commands
- **`/profil`** — looking up your own profile, if you don't already have a public card, now shows a small card inviting you to claim your shareable **public profile card** at `discord.wf/@yourname` (your bio, your links and your stats), set up on the dashboard
- **Deploy status (self-hosters)** — a new **Settings › Deploy** page (bot owners) follows iHorizon's production-branch rolling deploy live: the current state, the commit it moved from and to, how many shards restarted, how long it took and the recent deploys. For self-hosters who run the optional rolling-deploy watcher
- **Hot deploys without a restart (self-hosters)** — when the deploy watcher runs from source (`IHORIZON_NO_BUNDLE=1`) and a deploy only touches swap-safe leaf code (commands, events, functions, buttons and menus, languages), it is now applied **in place, with no shard restart** — the code swaps live and Discord commands re-sync if their shape changed. Anything else (core/stateful code, a bundled instance, an unknown diff) still takes the rolling restart, and a shard that can't apply the swap falls back to one. Developers get the same live reload while running `bun run dev` with `IHORIZON_HOT=1`

---

## 🛡️ Verification — catch alternate accounts and ban evasion

- **`/verify`**: members press **Verify** on a panel, log in with Discord on iHorizon's verification page (verify.ihorizon.org), and get their role. An account that verifies from the same connection as another account of the server is flagged as a **possible alt**; from the same connection as a **banned** account, as **ban evasion**
- You choose what happens: let them in and log it, **hold them for the staff** (default for alts: the log card has **Approve**, **Kick** and **Ban** buttons), kick or ban (default for ban evasion). Everything is set on one card with `/verify panel` (a menu picks the setting, each change is saved at once); then `/verify pending`, `/verify approve`, `/verify info`, `/verify forget`, or the **Verification** module of the dashboard
- **Privacy first**: your IP address is **never stored**. Only an unreadable print of your connection is kept, tied to one server (it can't follow you from server to server), for one year at most, then erased by itself (you can choose less, from 30 days). No browser fingerprinting, no IP sent to any third party. Everything is also erased when iHorizon leaves the server, and the staff can erase a member with `/verify forget`
- **Linked with AuthRestore** if you want: every member who verifies is also saved for AuthRestore, and the page tells them before they log in. `/verify panel` and the dashboard say when the AuthRestore isn't set up yet, and the dashboard shows how many members are saved
- **If the role can't be given** (it is above iHorizon's, it carries moderator permissions every member would get, or Manage Roles is missing), the log says so and how to fix it, with an **Approve** button to give it afterwards. `/verify panel` and the dashboard warn you as soon as you pick such a role
- **A DM after the staff's decision**: a held member is told by DM when the staff approve, kick or ban them (on by default)
- **A captcha against bots**: the verification page asks for an hCaptcha before going to Discord, so scripts can't verify accounts in bulk. iHorizon keeps nothing from it and still never stores your IP address; the captcha is served by hCaptcha under its own privacy policy, linked on the page
- **VPN, Tor and proxies**: a verification through a VPN, Tor, a hosting company or iCloud Private Relay is refused by default (the page asks to turn it off), held for the staff or let in, your choice. Detected with the server lists of 23 VPNs and 4,248 networks of VPNs, hosting companies (VPS, dedicated servers, clouds) and company gateways, refreshed every day and checked on iHorizon's own server: the address is never sent to any service. Such connections are shared by many people, so they are never used to flag an alt
- **Every member waiting for a decision, in one place**: `/verify pending` lists the held members (possible alts, ban evasion, VPN, a role iHorizon couldn't give), newest first, and opens each one's card with **Approve**, **Kick** and **Ban**. The dashboard's **Verification** module shows the same list with the counts of the last 30 days, and approves, kicks or bans from the web. It also looks up any member (result, accounts on the same connection, who approved them, **Forget**) and reposts the Verify message. Before, a held member was only a card in the log channel, and nowhere at all without one
- **Held through a VPN? You can now approve them**: a member held for a shared network is kept like the others, so `/verify approve`, `/verify info` and `/verify forget` find them
- **The verification page**: when too many people verify from the same connection at once, it asks to wait a minute instead of showing an error; when iHorizon takes long to answer, it says the verification was sent and the result shows on Discord, instead of "unavailable". Another website can no longer start a verification on your behalf, and members saved for AuthRestore at the same moment are all kept
- **Warnings**: `/verify panel` says when no log channel is set (nobody is alerted when someone is held) or when iHorizon can't post in it
- **Fixed**: a decision checks everything before the DM (a ban or a kick iHorizon can't do no longer tells the member it happened); approving someone who left says so instead of DMing "you now have access"; `/verify approve` checks the role hierarchy like the buttons (the role taken away included), and the buttons follow your `/perm` rules like the commands; once decided, every card of the member loses its buttons and keeps its details (network, banned accounts, AuthRestore); the kick or ban reason says why (alternate account, ban evasion, VPN); a held member who leaves or is banned is no longer listed; `/verify forget` leaves nothing behind; the dashboard only moves the Verify message to a channel you can write in

---

## 🚪 Appeal server — give banned members a way back

- Choose an **appeal server** from the dashboard (**Moderation › Appeal server**): turn it on and pick one of your servers where iHorizon is present
- From then on, every member iHorizon bans first receives a **DM with an invite** to that server, sent just before the ban, so they can appeal instead of being shut out with no way back
- It covers **every ban iHorizon places on your server** — a `/ban`, a temporary ban, a warning sanction, the anti-spam, the protection, the honeypot, the anti-alt verification, an account that is too new, or a ban from the dashboard
- **Off by default**: leave it off and nothing changes — no invite is sent

---

## 📊 Member counters — one panel for every counter

- **`/membercount`** opens a panel instead of taking three options: pick a counter (members, online members, bots, members in voice, boosts, roles, channels), then its voice channel, or press **Create the channel** and iHorizon makes a locked voice channel at the top of the server. **Change the name** keeps your own text around the number, **Turn off** pauses a counter, **Remove** forgets it; every change is saved and shown at once, and the card shows what each channel displays right now
- A channel another counter already uses, or one iHorizon can't rename, is refused with the permissions to give it
- Counters are renamed only when their number changes: Discord allows two renames per channel every 10 minutes, and the 5-minute refresh used them all, so a change of yours could wait 10 minutes

---

## 🤖 Ask iHorizon — mention the bot with your question

Mention iHorizon at the start of a message followed by a question (`@iHorizon how do I set up the welcome message?`) and its AI assistant answers in reply, with up to 3 links to its sources and a note that the answer comes from an AI and can be wrong. It works on servers whose language is English or French, and answers in the language of the question. Each account can ask 200 questions a day (shared with the dashboard) and 10 every 30 minutes at most, one at a time; when a limit is reached, the bot says when you can ask again. The mention still works as the prefix: `@iHorizon help` runs `help` as before, and a mention alone still shows the bot's info. On a server with its own prefix, everything written after the mention is a question. To ask another question, simply reply to one of its answers, without mentioning it again (each question is answered on its own: the assistant does not remember the previous one). When iHorizon joins a server in English or French, it explains how to ask it a question right after its welcome card. Questions and their answers are kept 90 days, readable by the iHorizon team only, to check and improve the assistant (ask on the support server to have yours deleted); the bot's owners browse them in the dashboard (Settings › AI). The note under each answer and the arrival card say so, with a link to the privacy policy.

The same assistant is in the **dashboard** (when it is in English or French): a bubble in the bottom corner on a computer, an **Ask AI** tab in the bottom bar on a phone, or `Ctrl+K` › *Ask the AI assistant*. The answer appears word by word, with its sources, and the bubble tells you how many questions you have left today. On **www.ihorizon.org** and in the **documentation**, an *Ask the assistant* button does the same without an account: 50 questions a day per visitor. It knows every page of the dashboard, its settings and who can open it: ask from the dashboard, and it tells you first which page to open and what to set there, then the command. It also answers about [Wavyzon](https://wavyzon.ihorizon.org/docs/), iHorizon's audio server, and [HorizonDB](https://horizondb.ihorizon.org/docs/), its database. A new documentation page guides you without it too, [Where to set each thing](https://bot.ihorizon.org/docs/dashboard-guide/modules/): every module, what you set in it, who can open it and the matching command. It reads the documentation in the language of your question: a question in French gets the French pages, with the French names of the buttons.

---

## 📚 Documentation — rebuilt, with a search made for commands

The [documentation](https://bot.ihorizon.org/docs/) now has the design of iHorizon's website, on a computer and on a phone, light or dark. Each command reads like in Discord: its name, then its options in the order you type them, filled when they are required, dashed when they are optional. The search (the `/` key or `Ctrl+K`) finds a command by its name, its prefix form or an alias (`/ban`, `+gstart`…), and the EN/FR button keeps you on the same page. A documentation link pasted in Discord shows an image with the page's title and commands. The addresses of the pages have not changed, and about twenty dead links were repaired. The examples of the bot's replies, in the documentation and on the home page, look exactly like what iHorizon sends today: cards instead of old embeds, the music panel with its Love button, `/help`, `/perm list`, backups, logs…

---

## 🫶 Donate — support iHorizon

iHorizon is free, with no paid tier, and run by volunteers. A new page, [bot.ihorizon.org/donate](https://bot.ihorizon.org/donate), lets you help pay for its servers and domains with **PayPal**, **Revolut** or **crypto** (USDC on Solana, Ethereum, Solana, Litecoin): each coin has its QR code to scan and a copy button. A donation unlocks nothing: everything stays free for everyone. The page is in the website's menu and footer, and lists the other ways to help: voting on Top.gg or Botillon, the community, bug reports, the code. iHorizon's assistant knows the page too: ask it how to give money to iHorizon and it sends you there (never to `/economy pay`, which gives coins to a member).

---

## 🌐 Socials — every iHorizon account on one page

iHorizon is on **TikTok**: follow [@iHorizonBot](https://www.tiktok.com/@ihorizonbot). A new page, [bot.ihorizon.org/socials](https://bot.ihorizon.org/socials), gathers every official account: TikTok, YouTube and X, the support and backup Discord servers, the code on GitLab and GitHub (with their live star counts), and the lists to vote for the bot on (Top.gg, Botillon, Discord's App Directory). It is in the website's footer and in the *More* menu on a phone.

## 📥 My data — download everything iHorizon keeps about you

The dashboard's new **Settings › My data** page gives you, once every 30 days, one file (JSON) with everything iHorizon keeps about your Discord account: profile, name history, public card, XP, economy, invites, warnings and statistics on each of your servers, verification, AuthRestore, playlists, reminders, backups list, your commands of the last 90 days, your questions to the AI assistant and your bug reports. It also says what is not in it and how to correct or erase things. Your Discord tokens and other people's data are never in it. The page stays open to everyone, whatever the dashboard's access mode. Bot owners can export any account to answer a request sent to appeal@ihorizon.org.

---

## 🎉 Giveaways — choose their look, send your image

With **`/gw config`** (administrators) or the dashboard (**Community › Look of the giveaways**, with a live preview), choose how the giveaways of your server are shown: **iHorizon's embed** (as before, the default), **your own embeds**, one while the giveaway runs and one once it is over, with variables (`{prize}`, `{winners}`, `{entryCount}`, `{endsIn}`, `{hostMention}`…), or the new **iHorizon card**, with the image in large and the buttons inside. A change applies to the giveaways started after it.

In the `/gw go` panel (also `+giveaway`), the giveaway's image is given by its link **or by sending a file** (PNG, JPEG, GIF or WebP, 8 MB at most), and removed from the menu. It stays visible until the end of the giveaway and after. And when a setting is missing or not valid at launch, a **Back to editing** button, which works for 10 minutes, reopens the panel with everything you had set.

---

## ℹ️ `/about` and `/shards` — the bot in one card, every shard on its own page

`/botinfo`, `/status`, `/ping`, `/invite` and `+updates` are now one command, **`/about`**: a card with four tabs. **Overview**: the servers, members and channels of every shard, how many shards there are and which one your server is on, when and by whom the bot was made. **System**: who hosts the bot and where, as a Google Maps link (self-hosters set it with `HOSTER_NAME`, `HOSTER_LOCATION`, `HOSTER_URL` and `HOSTER_LOCATION_URL` in the `.env`), then processor, memory, operating system with its kernel, when the machine and the bot started, version. **Latency**: the Discord gateway, then Discord, Cloudflare, Google and the iHorizon website, all measured at once the first time you open the tab and kept while you browse the others, with the average of them all (the gateway included) and a **Measure again** button. **Updates**: version, commit and branch, the GitLab, releases and commit links, the newsletter button, and the changelog PDF, sent only to whoever asks for it. The invite, dashboard, documentation and support buttons stay on every tab. The old text names still work and open the matching tab: `+ping` or `+speed` the latency, `+status` the system, `+updates` or `+changes` the updates, `+botinfo` or `+invite` the overview.

**`/shards`** (also `+shard`) is new and open to everyone: a first page with the image of every shard and the totals, then one page per shard with its state, ping, servers and their share of the total, members, channels, voice connections, memory and uptime; your server's shard is marked. It replaces `+shardinfo`, which only iHorizon's team could use (they still get its diagnostics there).

---

## 📖 `/help` — a new help card

`/help` is redesigned with Discord's new components. The home card shows the iHorizon banner in your server's language, how many categories and commands there are, who made the bot, how to change its language, the category menus, and buttons to search a command on the website, open the dashboard, the documentation and the support server. A category lists its commands 6 per page, each on the same layout: the command (click it to fill in the slash command), what it does, then its prefix form and its padlock; **Details** shows a command's description, usage (with what `[...]` and `<...>` mean), permission and aliases, only to you. `/help command-name` uses the same card. Commands that only group subcommands (such as `/honeypot`) are no longer listed on their own.

---

## 🤝 Supporter role — the status, the server tag, both, or one of the two

The supporter role (`/support`, or the dashboard's **Supporter role** module) could ask for the custom status **or** the server tag, one at a time. Two new choices: **both** (the keyword in the status **and** the server tag) and **one of the two** (either is enough). The custom status is also read wherever it is: a member playing a game no longer loses the role because the game came first. Setting it up now gives the role at once to members online who already match (it used to wait for their next status change), and a fix makes it work at all: the bot wrongly saw nearly every role as above its own and gave nothing. `/support` answers with a clear card: the condition, the keyword looked for (or your vanity code), the role, and a warning when nothing can match (status mode without a keyword or vanity invite).

---

## 🍯 Honeypot — a new trap message, with its catch count

The honeypot's trap message is redesigned with Discord's new components: a clear warning card with the honeypot picture and, below it, a button that shows **how many accounts the trap has sanctioned** (kicks and bans that went through: a member iHorizon could not sanction, such as your staff, is never counted). Click it to see when the last one was caught. The count updates by itself after each catch; a trap posted before this update switches to the new look at its next catch, or when you send it again with `/honeypot config`. How the trap works does not change.

---

## ✉️ Owner e-mails — a clean HTML design

The e-mails iHorizon sends to its owner (bot online, added to a server, removed from a server) are redesigned: a tidy card with the server's icon, its details in clear rows (ID, members, owner, language, vanity URL, date, shard), an invite button when there is one, light and dark mode, and a plain-text version for mail apps that do not show HTML. Server names are always shown as text, never as HTML.

---

## 📝 Google Forms — applications: accept or refuse

A linked Google Form can now run **applications**: turn it on per form in the dashboard. Each response arrives as a card with **Accept** and **Refuse** buttons, for the form's **reviewer role**, administrators and the owner. The role is given **only when the application is accepted**; a refusal can give a **refused role** instead, or nothing. The applicant gets a **private message** with the decision and, when refused, the reason you wrote (optional, and the message can be turned off). The card then shows who decided and when, in place of the buttons. In the dashboard, the latest responses show each application's state (waiting, accepted or refused, by whom, with the reason) and can be accepted or refused from there too. Forms without applications work as before: the role is given at once.

**Blacklist**: each form also has its own blacklist (members, or the user ID of someone who isn't on the server, 200 at most), and the server's blacklist and iHorizon's global blacklist count too. An application from someone on one of them is **refused at once**: the card arrives already decided, telling the staff which list matched, the refused roles are given and the usual refusal message is sent without any reason (the applicant never learns about the blacklist). Without applications, the card is still posted but no role is given. Test responses are never refused.

---

## 💎 Boost messages — thank your boosters

A new **boost message**, set with **`/guildconfig set boost-message`** (administrators) or the dashboard's new **Boost messages** module: when a member **boosts** the server, or **stops boosting**, iHorizon posts a message in the channel you pick, sends it by private message, or both. Write your own text (markdown, the server's emojis, the member variables plus `{boostCount}` and `{boostTier}`) or keep the translated default, add an **embed saved with `/embed`**, or send the embed alone. Boost and boost-ended each have their own settings, a **Send a test** button tries them, and the dashboard shows a live Discord preview. Only the member is ever mentioned.

---

## 📣 Notifier — Kick, Bluesky, Mastodon, and a channel per account

The notifier follows three new platforms: **Kick** (a message when the streamer goes live, like Twitch), **Bluesky** and **Mastodon** (a message for each new post — not replies, reposts or boosts). Add them with `/notifier add` or from the dashboard: paste a link, an `@handle` or an ID, and iHorizon stores the right account (a Bluesky account is kept by its permanent ID, so it is still followed after a change of handle).

Each followed account can now post in **its own channel**: pick one in the dashboard, next to the account, or with the new `channel` option of `/notifier add`. Accounts without one post in the default channel, as before.

---

## 📜 Transcripts — cleared messages, and every transcript in the dashboard

Messages deleted with **`/clear`** (or the dashboard's channel tools) are now kept as a transcript too: the clear's log entry in `ihorizon-logs` gets a **📜 Transcript** button that opens them on **transcript.ihorizon.org**, as a ticket's transcript. Only the moderator who cleared, the server's managers and iHorizon's team can read it, never the authors of the deleted messages.

The dashboard has a new **Transcripts** module (Tickets & support): every transcript of the server, tickets and clears, newest first, with who opened or cleared, when, and an **Open** button.

---

## 💜 Music — Love button and `/music playlist`

The now-playing panel has a **Love** heart: one click puts the track in your liked tracks (if it already is, a **Remove** button is offered for a minute). **`/music playlist`** opens your library in Discord: your liked tracks and playlists, a menu to open one, 10 tracks per page, and **Play** — the same library as the dashboard's player. The heart, the broken heart and the playlist icon are iHorizon's own icons, in the style of the player's buttons.

---

## 🖥️ Dashboard — one message editor everywhere, and more

- **Public cards** (`discord.wf/@username`): a calm loading screen on the card's own dark background, with the iHorizon logo (without the grey frame it had) and a thin bar, instead of a spinning, pulsing logo on a light page
- Every long message field (welcome, leave and DM messages, boost messages, level-up, tags, sticky messages, embeds, the notifier, suggestions, messages sent in a channel…) now has the same tools: the formatting bar, the variables, a channel link and an **emoji picker** with two tabs, the **server's emojis** and **Discord's own emojis** (1,898, searchable by name)
- **Roles iHorizon can't give are greyed out**, with the reason (above its own role, managed by an integration, Manage Roles missing), everywhere it gives one: join roles, verification, levels, shop, reaction roles, role menus, Google Forms, supporter role, temporary roles. A role with sensitive permissions (Administrator, Ban Members…) is flagged, with what everyone would get, and refused for the verification. Roles saved before are checked too
- **Night mode** has its own module (Protection group)
- **Release notes** (bot owners, self-hosters included): **Settings › Release notes** follows, live, the DMs the bot sends to every server owner after an update: progress, time left, DMs sent, closed or to retry, unsubscribed owners, the latest DMs and the previous runs
- **Bot profile**: set the bot's name on your server from the same page as its bio, banner and avatar
- **Confessions**: the panel's appearance (button text, emoji, colour, embed) is editable with a live preview, and administrators see who wrote each confession
- **Level-up message**: its variables are shown as chips you can click
- **Server info**: a bot without an avatar shows Discord's default avatar instead of a blank space
- **Music player**: the silent sound that gives the page its media keys only plays while the bot is playing, no longer on every click of the page
- The music player's lyrics no longer jump back to the previous line for an instant, and a shared playlist page shows its owner's avatar again

---

## 🛡️ AuthRestore — cards instead of embeds

- **`/authrestore get`** is one card with three tabs: **Overview** (role, verified members and how many are on the server, key uses, creation, last verification), **Members** (8 per page, with their language and when they verified) and **Statistics**, a new image made for it: four figures with their context (latest verification, trend against the 30 days before, share of the members on the server), the verifications of the last 30 days on a smooth curve that never dips below zero, the languages with their share and the latest verifications, dated in the server's language (one figure was shown twice)
- **`/authrestore force-join`**, **`/authrestore roles`** and the confirmation of **`/authrestore set`** are cards too, with their own emojis; the key shows as a spoiler
- **Fixed**: the **Verify** button no longer wipes the message it is put on: a Components V2 card kept only the button, and other buttons were removed. `/authrestore delete` and the dashboard take off or put back the button only

---

## 🤫 Confessions — one panel for everything

`/confession channel`, `/confession config`, `/confession thread` and `/confession cooldown` are replaced by **`/confession panel`** (administrators): one card to post the panel in a channel, turn confessions and threads on or off, set the cooldown, and **customise the panel**: the button's text, emoji (a unicode one or one of the server's) and colour (blue, grey, green, red), and an **embed saved with `/embed`** shown instead of iHorizon's card, by its code. Every change (button, embed, cooldown, threads, on or off) updates the posted panel at once, and the card shows a preview of the button. `/confession delete`, `ban` and `unban` do not change.

- **A new look**: the panel, each confession and each anonymous reply are now Components V2 cards, with their own emojis. The panel explains how anonymous confessions are (and that staff can see the author when confession logs are on), shows the cooldown and the threads, and greys its button out while confessions are off. The button gets an envelope when no emoji is chosen
- **Confessions as typed**: the text is shown in a quote, without formatting, and a mention stays written out instead of becoming a name. A signed confession shows its author's mention and avatar
- **Fixed**: on a server whose list of confessions was stored in an older shape, a new confession was posted but never recorded, so the panel stopped coming back under it and **Respond Anonymously**, `/confession delete` and `/confession ban` did not work. The list is now repaired on the next confession, and replying to an unknown confession says so instead of doing nothing

---

## 🇺🇦 iHorizon speaks Ukrainian

Ukrainian is now a full language of iHorizon: pick **Українська** with `/setlang`. Every reply, card, menu and log is translated, slash commands show Ukrainian descriptions in a Ukrainian Discord app, and the dashboard has a Ukrainian version too. A server whose Discord region is Ukrainian starts in Ukrainian. The language menu now shows every language in its own name (Français, Deutsch, 日本語…).

---

## ⚠️ Moderation — a real warning system

Warnings now work like in the big moderation bots. **`/mod warnconfig`** (administrators) sets **automatic sanctions**: reach 3 warnings and get a 1-hour timeout, 5 and get kicked, 7 and get banned — any threshold you like, up to 10. Warnings can **expire** after a number of days: they stay in the history but no longer count. Each warning can carry a **private staff note**, shown in `/mod warnlist`, the logs and the dashboard, never to the member. The warned member gets a clear card by private message with the reason and their number of active warnings. You can no longer warn yourself, a bot or someone above you. Every warning counts, including the automatic ones (anti-spam, timeouts…).

The same settings are in the dashboard, in a new **Warnings** module, and the **Sanctions** module shows notes, expired warnings and the sanction a warning triggered.

Every `/mod` command now answers with a **Components V2 card**: warn, warnlist, warnconfig, clearwarn, clear-all-warns, tempmute, unmute, unmuteall, unban, tempban, temprole, clear, lock, unlock, lock-all and unlock-all join ban, kick, baninfo, banlist and mutelist.

---

## 🎫 Tickets — transcripts on the web

When a ticket is closed or deleted, its transcript is now also kept on **transcript.ihorizon.org**: a link button (📜 Transcript) comes with the closing message, the ticket log, the DM to its author and `/ticket transcript` (which also saves the ticket as it is). The page shows the whole conversation as in Discord — messages, replies, embeds, images and files, staff and author tags — with the people of the ticket, a search and a print/PDF button. It opens after signing in with Discord on the dashboard, and only for the people of the ticket, its staff and the server's managers. The HTML file is still attached as before, and the transcript sent by private message is now a card (server, ticket, date, file and button). Transcripts are erased when iHorizon leaves the server.

---

## 💾 Backups — rebuilt from the ground up

`/backup` now runs on **Components V2 panels** with a dedicated emoji set. **Choose what goes in a backup, and what comes back out of it**: server settings, roles, channels, channel permissions, emojis, stickers, bans, AutoMod rules, events, messages and members. A restore only wipes what you selected.

**`/backup schedule`** (server owner) backs a server up automatically, from every day to every year. The latest 5 automatic backups of each server are kept. Each user can hold **20 backups** at most.

Backups now also save stickers, AutoMod rules, events, role order, icons and gradients, forums and their tags, member permission overrides, community channels, the welcome screen and more. Restores no longer lose channel permissions, no longer turn forums into text channels, can no longer hang, and end with a per-category report.

The `save-message` option of `/backup create` is replaced by the panel.

---

## 🎶 Music — a live player panel

`/music play` and `/music nowplaying` now reply with the same **Components V2 live player**: a compact player card (blurred artwork backdrop, cover, title, artist and a progress bar with the elapsed and total time, set in JetBrains Mono), the voice channel, who asked for the track, what comes next, the volume, loop mode and queue size, the platform the track comes from and an **Open** button. **Pause/Resume**, **Skip**, **Loop**, **Lyrics** and **Stop** work right from the panel for listeners of the bot's voice channel, and each action is announced in the channel.

The panel follows the queue by itself (new artwork, colours and card on every track change), so the separate "now playing" message is gone; `/music play` adds a note when your track was queued behind another one. One live panel per server: opening a new one freezes the previous one. The player buttons get a new set of emojis.

---

## 🎶 Music — smooth transitions, for real

The cross-fade announced with the new music backend now actually happens: the next track of the queue fades in during the last 3 seconds of the current one, with no silence in between. Very short tracks and live streams follow each other without a gap.

---

## 🎶 Music — a new `/music queue`

`/music queue` is redrawn as a modern panel: the track playing now with its artwork and position, then the upcoming tracks ten per page with their author, length and who asked for them, plus the number of tracks, the time left and the loop mode. Anyone can browse it; listeners in the bot's voice channel can also **shuffle** the queue or **skip straight to** any track from a menu.

---

## 🎤 Music — lyrics that work, and track suggestions

- Lyrics show up again everywhere (`/music lyrics`, the **Lyrics** button of the player, `/music trackinfo`): they now come from lyrics.ovh through the music backend, and are remembered per song so they appear instantly the next time.
- **Synced lyrics** on the dashboard's player: when the music server has timed lyrics (LRCLIB), the line being sung fills and glows with the track, the others fade around it, and the lyrics scroll by themselves; on a computer they take the whole player (in the spirit of Radiant Lyrics by meowarex).
- `/music play` and `/music lyrics` **suggest tracks as you type** ("Title - Artist (3:20)", from Deezer, then SoundCloud); picking one plays, or fetches the lyrics of, exactly that song. A pasted link is kept as is.
- `/music trackinfo` works again: it takes an optional title (empty: the track playing now) and shows a card with the artwork, length, source and lyrics.

---

## 🎚️ Music — skips crossfade

`/music skip`, the now playing panel's skip button and jumps from the queue panel now fade into the next track over 3 s on a Wavyzon node, instead of cutting. The new track starts immediately; it is announced when the fade ends. Other nodes, a paused player and the last seconds of a track keep the plain skip.

---

## 🎛️ Music — Equalizer APO configs for each server

`/music apo` opens a panel where the server's administrators and owners keep up to **5 Equalizer APO configurations** (`.txt` files of 15 KiB and 50 command lines at most: AutoEQ headphone profiles, REW exports, parametric or graphic EQ, convolution and reverb). Each config can be added, renamed, replaced, deleted and **frozen**: a frozen config can still be applied but not changed or deleted, until the person who froze it, a server owner or a bot owner unfreezes it. One config is **applied by default** to everything the server plays, right away and for every next track, and the whole module can be switched off. The music node checks each file before it is saved, and the lines it skips are listed. A file attached to `/music apo` is added as a new config. The same configs, with the same rules, can be managed from the dashboard (**Equalizer APO** module, administrators). Needs Wavyzon with its `apo` plugin.

---

## 📜 Music — a new music history

`/music history` is rebuilt as a **Components V2** card in the colours of the latest artwork: what the server played over the last 30 days, the number of tracks and the listening time, the most played artist and who requested the most, a mosaic of the latest artworks, then five plays per page with their artwork, link, length, source, who asked for it and when (in each reader's own time zone). **Export** sends the full history as a text file, only to you. **Clear** now needs the Manage Server permission and a confirmation; anyone else pressing the buttons is told why nothing happens.

---

## 💜 Music — your playlists and liked tracks

Everyone now has a personal **music library** in the dashboard's player: **like** a track with the heart (up to 5,000 liked tracks) and keep up to **20 playlists** of **10,000 tracks** each. Create a playlist empty or from what is playing and the queue, add any track of the queue or of your liked tracks to it, rename it, reorder it, remove tracks, and **play or shuffle** a playlist or your liked tracks in your voice channel in one click. Tracks are kept ready to play, so even a 10,000-track playlist starts at once, and a long playlist opens page by page (in the player, `/music playlist` and its public page) instead of loading everything. Your library is yours only and follows you on every server; editing it never shows up in a server's activity log.

**Import** a TIDAL, Spotify, Apple Music, Deezer, YouTube or SoundCloud playlist or album from its link into a new playlist (10,000 tracks at most), and **share** any of your playlists with a public link on `music.ihorizon.org/playlist/…`: a page with its cover, owner and tracks, a preview of its own on Discord, and an **Add to my library** button that copies it into the visitor's own library. Sharing is off until you turn it on for a playlist, and the link stops working as soon as you remove it. `/music play` takes these links too: paste one and the whole shared playlist plays at once.

---

## 🔄 Music — the music server can restart

When the music server (Wavyzon / Lavalink) restarts or loses its connection, the music now **picks up where it was on its own**: the bot takes its session back, or else puts every player back (track, position, volume, pause, filters, Equalizer APO). Meanwhile, music commands, the player panel and the dashboard say that the music server is restarting instead of "nothing is playing" or an error; stop, shuffle, loop and clearing the queue keep working. The bot tries to reconnect every 5 seconds instead of every 50.

---

## 🎧 Music — who controls the player

No more voice channels where anyone cuts the others' music: everyone controls **their own** tracks, and managers keep control of everything.

| Action | Everyone in the voice channel | Whoever requested the track playing | Managers* |
| --- | :---: | :---: | :---: |
| Add a track | ✅ | ✅ | ✅ |
| Remove their own tracks from the queue | ✅ | ✅ | ✅ |
| `/music clear-queue` | their tracks only | their tracks only | the whole queue |
| Pause, resume, skip, volume | ❌ | ✅ | ✅ |
| Previous, shuffle, loop, stop | ❌ | ❌ | ✅ |
| Skip to a track, remove someone else's | ❌ | ❌ | ✅ |

\* The server's owner, **Administrator** or **Manage Server** permission, or one of iHorizon's owners.

Alone with iHorizon in the channel, you control everything; if whoever requested the track playing has left the channel, any listener can pause it, skip it or set the volume. The same rules apply to the `/music` commands, the buttons of the player and queue panels, the dashboard's player and the Discord Activity, which grey out what you can't do.

---

## 🧰 Utilities — new cards everywhere

Every utility command answers with a **Components V2** card instead of an embed: one clear title with an emoji from the bot's pack, one detail per line, dates shown in each reader's own time zone, the server's bot name as a quiet signature, and colours that say what happened (green when done, red when destructive, orange when something failed). `/userinfo`, `/serverinfo`, `/avatar`, `/banner`, `/inviteinfo` (one card now, with the inviter and the expiry), `/serverpic`, `/where`, `/vc` and `/snipe` get richer cards; the lists (`/allbots`, `/admin-users`, `/admin-roles`, `/allwebhooks`, `/role-members`, `/prevnames`, `/leashlist`, `/locknamelist`) turn pages with Previous / Next that only the author can use; mass actions (`/massiverole`, `/nickrole`, `/massmove`, `/bringall`, `/derank`, `/unbanall`) show what they did and what failed; the media-only, nick-kicker and whitelisted-roles panels keep their menus inside the card. Fixes on the way: `/vc` counted deafened members as muted, `/locknamelist` showed wrong dates, `/util move` tried to move members who weren't in a voice channel, `/admin-users` can really hide bots now, and `/prevnames` only offers to erase your own history.

The same cards reach **moderation**, **fun** and the **invites manager**. `/ban` and `/kick` say who was sanctioned, by whom and why; `/baninfo` shows the real ban date (or that it's unknown); `/banlist`, `/mutelist` and `/warnlist` turn pages, with timeouts and warns dated in your own time zone; `/unwarn` and `/rolepanel` show what changed. The animal pictures share one card, the random results (`/dice`, `/heads-tails`, `/number`, `/gay`, `/rate`…) show a score bar, `/love`, `/tweet`, `/youtube` and `/catsay` keep their images inside the card, and `/poll` still collects its reactions. `/invites` details regular, left and bonus invites and who invited the member; `/leaderboard` turns pages and shows your own rank. Fix on the way: `/kick` no longer announces a kick that failed.

---

## 📊 Stats — rebuilt from scratch

`/stats` answers with a **Components V2** card: a few sentences on what stands out (when you are most active, this week against the last, your favourite channel, your streak, who leads), a new image, and a menu to switch views without running the command again. The images are redrawn from the ground up: big figures with their trend against last week, a daily chart (messages as bars, voice as a curve), and a **weekday × hour heatmap** that shows when the server, a member or a channel is really active, with the peak outlined. Messages are always blue and voice always coral. Hours follow the server's time zone (from its language) and dates and weekdays are written in the server's language.

- `/stats ustats`: messages, voice time, active days and current streak, server rank, favourite text and voice channels; the **Rhythm** view adds average message length, voice sessions, longest session and best streak.
- `/stats gstats`: messages, voice, active members and peak hour, top members by messages and by voice; **Rhythm** and **Channels** views.
- `/stats channel-stats`: one text or voice channel, with its members and its rhythm.
- `/stats compare`: two members face to face on six measures, and both daily curves.
- `/stats top-messages` / `/stats top-voice`: a ranked list with avatars over 24 hours, 7 or 30 days (up to 15 members).

Fixes on the way: the 30-day figures were labelled "14d", and the activity chart could be cut off by the footer.

---

## 🖥️ Dashboard — changes apply instantly

Settings saved on the dashboard are now applied right away by the bot, with the same checks as the matching commands: H24/7, the server language bio, the bot's name and avatar, member counters, sticky messages, reaction roles (buttons and select menus), the honeypot trap, the confession panel, temporary bans and roles, TTS join/leave and the AuthRestore verify button. A change the bot refuses is reverted and reported. The music history now keeps each track's artwork for the dashboard.

---

## 🎟️ Tickets — simple or advanced panels

`/ticket panel` gets a mode. **Simple**: one button opens a ticket, with no options or questions; the embed is optional and a localized default is used. **Advanced**: the select menu with options and forms, as before. New panels start in simple mode, existing ones stay advanced, and advanced-only settings are hidden in simple mode. `/ticket set-here` is removed (simple mode replaces it); panels already posted keep working.

---

## 🔐 Protection — a real-time engine

Protection now reacts to Discord's audit log events as they happen, instead of fetching the audit log on every change: sanctions and restorations run in parallel and are much faster during a raid.

- Changes are reverted from their previous values in one request (channels, permission overwrites, roles, server settings including icon and banner, webhooks, member roles)
- Deleted channels and roles are rebuilt with their categories, overwrites and **members** (the role goes back to its members, not to the attacker)
- New coverage: permission overwrites, member prune, webhook updates and deletions
- **Administrator** granted by editing a role (including @everyone) or by creating one with it is now caught
- An attacker can no longer get their removed roles back, and a mass role deletion no longer slows the bot down for other servers
- The `/protect` panel gets an **All rules** choice: it shows how many rules are enabled, sets the bypass and the sanction of every enabled rule at once, and turns every rule on or off with **Enable all** / **Disable all**


---

## 📋 Logs — the same real-time engine

The moderation, roles and channel logs now come straight from Discord's audit log events, like protection, instead of fetching the audit log each time something happened (once per member leaving the server, twice per channel moved). They are posted as soon as the action is done, never mix up two actions made at the same moment, and cost iHorizon almost no requests to Discord.

- Kicks, bans, unbans and role changes are logged as before; the bot only needs **View Audit Log** (Manage Server is no longer required)
- **Channel logs**: everything one person changes on a channel at once (its name, several permissions) arrives as **one card** instead of one per change, and **permissions added for a role or a member** are now logged too (they were often missed)
- **Bot blocker** (`/guildconfig block bot`): who added a bot is known as soon as Discord says so, with no extra wait

---

## 🛡️ Anti-spam & anti-advertising — rewritten

- Spam is punished **immediately**: a sustained raid from several accounts used to escape the sanction entirely
- Detection is a sliding window plus duplicate content, which also catches slow cross-channel spam, and regular members chatting fast no longer get muted by flags that piled up for hours
- Only the spam burst is deleted (not hours of the member's history), and escalating mutes cool down after 24 h
- Anti-advertising matches allowed sites by their exact domain (look-alike domains and links hiding an allowed name no longer slip through), detects `discord.com/invite` without `https://` and covers threads and voice-channel chats
- Links are no longer fetched to check them

---

## 🖼️ Images — a new renderer

Every generated image (rank cards, welcome cards, captcha, memes, `/tweet` and `/youtube` cards, stats pages, podiums, latency monitoring, the music player card) moved to a new renderer: much faster, with emojis, **Arabic, Japanese and Korean** text and long names cut cleanly. The captcha draws new noise on every render, and the economy podium now draws its coin.

---

## 🔒 Security — update your instance

This release fixes several security issues. **If you host your own iHorizon instance, update as soon as possible.**

- Stored settings reject reserved key names, and tag names and auto-react words can no longer contain a dot (letters of every language still work)
- Media commands, welcomer and giveaway image URLs, Blogger RSS feeds and GitHub/GitLab line previews only reach public http(s) hosts (checked on every redirect, internal addresses refused even through DNS tricks), with size and time limits; images over about 16.7 million pixels are ignored
- `/util unzip-emojis` imports at most 50 emojis, one at a time, skips oversized files and stops reading a file that lies about its size
- `/guildconfig config restore` only restores a backup saved on the same server and never changes the bot owners of the server; backups made before this release can no longer be restored. It is now limited to server owners and keeps the current protection, allowlist, blacklist and member (economy) data
- Bot-owner commands always check the owner
- Economy: withdrawing from an empty bank is refused, `/economy shop` charges every purchase on your current balance, and money and cooldown commands can no longer be run several times at once (a second one sent too fast gets a short notice). `/economy rob` and `/economy pay` also lock the other member, and `/economy deposit` / `/economy withdraw` only accept whole positive amounts
- Giveaway commands only act on giveaways of the current server
- `/mod tempban`, `/mod ban` and `/mod kick` refuse to act on a member whose highest role is equal to or above yours
- `/utils addrole`, `/utils delrole`, `/economy role add`, `/mod temprole`, `/utils massiverole`, `/utils nickrole`, `/utils addrolereact`, level rewards and role panels (buttons, reactions, select menus) refuse a role above your own highest role or carrying permissions you don't have; `massiverole`/`nickrole` removal skips members ranked at or above you, and self-assign panels never give an Administrator role, only the roles of their own menu
- `/tag edit` is limited to the tag's author and administrators, and refuses invalid names or a name already in use
- `/ticket delete`, `/ticket transcript` and `/ticket open` require the ticket author or staff from the command too, not only from the buttons
- Bot messages no longer ping `@everyone`, `@here` or roles from user text (tags, echoed options, sticky messages); stream notifications and ticket staff pings keep their configured mentions
- Context-menu commands enforce their required permission, and an unknown command permission now denies instead of allowing
- `/perm set-user` level 0 can no longer remove the level of someone ranked equal or higher
- The night-mode timezone picker and the role-select role picker only accept the person who opened them
- AuthRestore security keys are no longer stored in the command logs
- "Convert to MP4" refuses files over 25 MB or audio longer than 10 minutes straight away
- `/mod unmute`, `/mod unmuteall`, `/utils lockname` and `/utils unlockname` no longer act on the server owner or a member ranked equal or higher
- Temporary voice buttons (name, limit, region) only change the channel you own, even if you move to another channel before submitting
- `/utils embed` only copies from, sends to or replaces in channels where you have the matching permissions
- Only the iHorizon developers can add or remove bot owners and blacklist a bot owner (a co-owner could add more co-owners or network-ban another one)
- Durations typed by members (`/schedule`, tempban, giveaways...) are refused past 64 characters: a long one could freeze a shard for seconds. `/schedule` refuses an invalid time and keeps at most 25 reminders per member, up to 10 years ahead
- `/guildconfig show` pages only turn for the admin who ran it; `/authrestore roles` only accepts the key of the current server; `/status` no longer shows the host's kernel version
- Anti-exe also blocks `.scr`, `.com`, `.pif`, `.cpl`, `.jar`, `.lnk`, `.hta`, `.js`, `.jse`, `.vbe`, `.wsf`, `.reg`, `.iso`, `.img`, `.msix` and `.appx`
- Self-hosting: media generation uses a private folder (`.ihorizon/media-manipulation`) instead of a shared one in `/tmp`, and name histories keep the latest 200 entries
- Self-hosting: nodemailer updated to 10.4.0 and undici patched; server names are escaped in owner notification emails

---

## ⚙️ Self-hosting — `.env` configuration and a standalone binary

The bot is configured with environment variables, read from a `.env` file (`cp .env.example .env`), instead of `src/files/config.ts`. Connections are a single URL each: `LAVALINK_URL=ws://password@host:2333` (several nodes comma-separated, `wss://` for TLS) and `DATABASE_URL` (`sqlite`, `json`, `memory`, `postgres://...` or `ws://...` for HorizonDB). Lists are comma-separated (`OWNERS=id1,id2`), and a typo in a value stops the bot at startup with a clear message instead of being guessed. Nothing is compiled into the code anymore, so the same build runs any bot.

An existing `config.ts` keeps working for now (with a warning): `bun run config:env` moves it into `.env`, keeps what `.env` already had, checks the result and moves the old file to `config.ts.migrated` at the project root, ignored by Git since it still holds your secrets (installer backups such as `.env.bak.*` are ignored too). The **installation script is rebuilt**: it writes `.env` with hidden secrets, checked IDs and connection URLs built for you (several Lavalink nodes, SQLite, PostgreSQL, HorizonDB or JSON instead of a MySQL option that no driver supported), checks the result with the bot's own parser before starting, can run the bot from the checkout or as the standalone binary below, and never leaves two copies of the bot running. It now installs `ffmpeg` (needed by sound-to-video) and no longer upgrades the whole system.

`bun run build:binary` builds iHorizon into **a single executable**: code, languages, SVG templates, fonts, emojis and video templates are inside, so it runs with just a `.env` next to it, without Bun, `node_modules` or the source code. The same file runs the shard manager and every shard, extracts its files once per build into `.ihorizon/resources/`, and error stack traces still point at the source files. Build it on the platform that runs the bot (`--target` for others).

---

## 📡 Status panel — rebuilt from scratch

`+status-embed` is now a **Components V2 panel** with custom emojis, in the server's language, coloured by the overall state. A new image shows uptime over 24 hours and 30 days, the average response, the Discord ping, the last 60 checks of every service and a response time chart. Existing panels convert by themselves at the next refresh.

**Self-hosting**: the panel can read an **Uptime Kuma** status page with `UPTIME_KUMA_URL`, `UPTIME_KUMA_API_KEY` (30 day uptime) and `UPTIME_KUMA_GROUPS`, and shows its incidents and a link to the page. Without it, or while it is unreachable, the panel uses the bot's own checks.

---

## 🕵️ Confessions — moderation tools

- **`/confession delete`** removes a confession and its thread with its code
- **`/confession ban`** and **`/confession unban`** block the author of a confession from the module without revealing who they are
- Authors get a private confirmation with the code of their confession
- The author of a confession is forgotten after 90 days, and only the latest 2000 confessions of a server are kept

---

## 💡 Suggestions — a real workflow

- Suggestions now have a status: pending, under review, accepted, planned, implemented or denied, with **`/suggest status`** to change it
- Accept, deny and reply straight from buttons on the suggestion
- One vote per member with live counters, and clicking your vote again removes it
- **`/setsuggest staff-role`** lets a role manage suggestions without being administrator
- The author is pinged in the thread when their suggestion changes or gets a reply
- **`/suggest list`** shows the most popular suggestions, filterable by status
- Replying no longer closes a suggestion: only denied and implemented ones are final

---

## 🖥️ Dashboard — run the bot's tools from the web

The bot now answers the dashboard's requests itself, with the **same checks as the matching commands**: your `/perm` rules and the command's own permission, its cooldown and `/commandlimit`, and the member and role hierarchy. From the dashboard you can now: control the **music player** (queue, pause, skip, loop, volume, search and add tracks, lyrics); manage **warnings, timeouts, bans and kicks**, unban everyone and undo it; open a **member card** (profile, previous names, voice channel, roles, invites, money, XP, locked nickname); **purge, lock, hide and sync** channels, post as the bot and start a poll; give or remove a role to everyone and audit who is an administrator; see who is in **voice** and move, gather, spread or disconnect members; run **giveaways**, review **suggestions**, browse the starboard and skullboard; handle **open tickets** and read their transcripts; check **webhooks, bots and invites**; download every emoji and sticker at once and add emojis; change the bot's **bio and banner** on the server; create, load and schedule **backups**; set the native **AutoMod** rules (bypass roles, alert channel, mention limit); turn **talk mode** on or off and create the **night-mode exception** role. Settings that had no page now have one too: command permissions and usage limits, ghost ping on arrival, fun commands on/off, nickname filter, role limits, roles moderators can give, leashes, word reactions, channel renewal, frozen voice channel and the suggestion staff role.

---

## 🇰🇷 iHorizon speaks Korean

iHorizon is now available in **Korean (한국어)**: every bot message, and every slash command's description, option and choice in Discord's Korean client. Pick it with `/setserverlang` (servers whose Discord language is Korean get it automatically when they add the bot), and it gets its own banner. TTS reads Korean messages with a Korean voice (they used to be read as Japanese), and `/tts` offers Korean. The dashboard is translated into Korean too.

---

## 🖥️ Dashboard — public card, activity log, colours and more

- **Command palette** (`Ctrl+K`, `⌘K` on macOS): jump to any page, server, module, member (`@`), channel (`#`) or bot command (`/`), run quick actions and change your preferences, from anywhere
- **Your iHorizon card** at `discord.wf/@username`, like a link-in-bio page: avatar, badges earned with iHorizon (staff, early access, servers you run with the bot, your member network, commands used, Last.fm, backups, veteran, popularity, birthday), a tagline, your `/profil` bio, your links, the music you are playing on Last.fm, your numbers and a unique visitors counter. Pick its colour and background (aurora, your banner, gradient, mesh, plain) and choose exactly what is shown; it stays off until you turn it on (Settings › Public profile)
- **Activity log**: each server now has a read-only journal of what its managers did on the dashboard, with the author and the time, kept 90 days: every setting changed with its old and new value (channels, roles and members by name), every action run through the bot, embeds, ticket panels and the vanity link, refused or failed attempts included. Search it by text, type, author, status and dates, and export it as CSV. It is written by iHorizon itself and nobody can edit or delete it
- **Accent colour**: Settings › Appearance lets everyone pick the dashboard's colour (14 palettes or any colour; contrast stays readable), the theme (system, light, dark) and the language
- **Report a bug** from anywhere (profile menu, `Ctrl+K`): a title, what happened and a screenshot (file, drag and drop, paste or a capture of your screen). Follow your reports and the team's answers in Settings › Bug reports
- **Bot owners**: every bug report in Settings (filter by status, search, answer, close), and the bot's blacklist with names, reasons, authors and dates
- **Player pill**: while the bot plays music on a server, a small player sits at the bottom right of that server's pages (previous, play/pause, next, link to the player) and carries the media keys
- **Role limits**: limits set on roles that were deleted from the server are removed automatically
- **Night mode**: its settings on the dashboard are reserved to the server owner, like the command
- **Music player** rebuilt as a full-screen player in the style of Spotify and TIDAL: the artwork blurred behind everything, a big cover, a side panel with the queue, the lyrics, your library and the search, and a play bar at the bottom (the mouse wheel over the volume changes it); on phones, a now-playing screen (your phone's own media controls take over the keyboard shortcuts). It says when the music server is restarting, and long links (Apple Music, Amazon, Spotify) and TIDAL playlists now work from it
- **Make your card yours**: it can have a **custom background image** (up to 5 MB), its links show the **logo of their site** (Telegram, Instagram, Facebook, YouTube, Spotify, Steam, TikTok, Twitch, GitHub and about 80 more), and a card shared on Discord or a social network gets **its own preview**: your name, tagline, colour and a picture made from your avatar and numbers. `discord.wf` also opens server invites (`discord.wf/your-server`)
- **Bot profile**: set the bot's avatar on your server, like `/custom avatar`
- **Previous names** (Tools): see your name history and erase it, like the button of `/utils prevnames`
- **Every language of the bot**: the dashboard is now also in German, Portuguese, Japanese, Arabic (right to left) and "vulgar French"
- **Phones**: a lighter search (`Ctrl+K`), tab bars on one scrolling line, no more zoom, and a loading screen with the iHorizon logo on public cards

---

## 🛠️ Fixes & improvements
- **Reaction roles**: a self-assign button or menu no longer wrongly says the role is "too high" when the bot can actually give it — the hierarchy check now uses Discord's real role order instead of the raw position
- **Website**: iHorizon's site and documentation now live at **[bot.ihorizon.org](https://bot.ihorizon.org)**; www.ihorizon.org becomes the site of the iHorizon Project collective. Every link the bot shows (help, terms, privacy, appeal, documentation, images, emails, the dashboard) points there directly, and every old www.ihorizon.org address still leads to the same page
- **Anti-spam**: the warning no longer glues its two sentences together in English, Arabic, Korean and Polish ("…may be punished.If you continue…")
- **Website**: the [Botillon page](https://bot.ihorizon.org/botillon) and the questions on the home page show the latest reviews of iHorizon on Botillon, and the footer says the bot is listed there
- **Website**: a link clicked at the bottom of a page (the footer's links) opens the next page at its top; in Firefox and Zen it could open halfway down and grey. A link to the page you're already on brings you back to its top
- **Dashboard**: the statistics pages (command logs, verification, server statistics) no longer let the page scroll into an empty space under the charts, which grew with the period (90 days)
- **Privacy**: the [privacy policy](https://bot.ihorizon.org/policy) now names Discord among the recipients, gives the safeguards of the transfers outside the EU (Data Privacy Framework, standard contractual clauses), explains who does what between iHorizon and a server's staff, and says the minimum age; the home page FAQ no longer claims that no message is stored, and says which modules can be turned off
- **Global blacklist**: when a listing is lifted, its bans are lifted on every server where iHorizon can ban, not only on servers of 500 members or fewer (bans a server placed for another reason stay)
- **Statistics**: message and voice statistics older than 30 days are now deleted every day, not only when the bot restarts
- **Backups**: the backup engine is rewritten from scratch (your existing backups still load). A backup keeps the last 20 messages of each channel (100 before), and a load rebuilds the whole server first, then reposts the messages, so channels no longer appear one by one behind the message replay. Animated emojis are saved animated (new backups), the temporary "MessagesBackup" webhooks are deleted once the messages are restored, a missing AFK channel no longer clears the server's AFK channel, a slow or stuck download no longer blocks a backup or a restore, and restoring permissions alone now finds forums an earlier restore turned into text channels
- **Supporter role** (`/support`, server tag): members who put on your server's tag now get the role right away, online or not, and lose it when they take the tag off or hide it. Before, iHorizon only looked at status changes, so the tag often went unnoticed. Turning the module on now covers offline members too, a daily check catches tags changed while iHorizon was offline, and `/support` and the dashboard now tell you when iHorizon's role is below the chosen role
- **Apple Music playlists**: each track is now searched with its own artist ("Inside Out Eve 6"); every track used to get the playlist's curator as its artist ("Inside Out Apple Music Classic Rock"), so iHorizon could play the wrong song
- **Giveaways**: when iHorizon can't read a giveaway's message (no Read Message History in its channel), the giveaway is kept and `/gw reroll` says which permission to give; it used to be deleted with all its entries, and the reroll still answered "Giveaway relaunched!"
- **Giveaways from the dashboard**: a giveaway started from the dashboard now has to last at least 3 minutes, the same floor as the `/gw go` panel. A shorter one ended almost at once, so by the time members pressed the Enter button the giveaway was already over and the button did nothing
- **Music**: `/music play` and the playlists refuse to start when iHorizon can't see, join or speak in your voice channel, and name the missing permission; the track used to be queued with nothing heard
- **`/mod lock` and `/mod unlock`** say which permission iHorizon lacks when the channel can't be changed (lock posted "channel locked" in the logs anyway, unlock crashed); **`/mod lock-all` and `/mod unlock-all`** show how many channels couldn't be changed instead of always reporting success
- **`/utils admin-users`** and **`/util allwebhooks`** no longer count a refused change as done, **`/util cooldown`** says when the channel refuses the slow mode instead of confirming it, and `/utils renew` and the end of a `/mod tempmute` no longer leave an error behind when a side message can't be sent
- **Missing permissions**: when iHorizon lacks a permission a command needs (Ban Members, Kick Members, Manage Roles, Manage Channels, Manage Messages…), it now says which one and asks you to give it to its role, instead of failing with "The command ran into a problem". `/mod banlist` without Ban Members crashed this way; about fifty commands now check first
- **`/music play`**: no more error when the channel where the music was started is gone (deleted, or an archived thread): the track was playing anyway, only the "added to the queue" notice failed
- **`/mod tempmute`, `/mod unmute`, `/mod unmuteall`** only need iHorizon to have Timeout Members, the permission a timeout really uses: tempmute used to demand Manage Messages, Mute Members, View Audit Log and Manage Server instead, and unmute Manage Roles
- **Prefix commands** (`+ban`, `+snipe`…) no longer crash when iHorizon can't reply in the channel: without Read Message History it answers in the channel without quoting your message, and when it can't write there at all it tells you in a private message which permissions it lacks there (once every 10 minutes per channel). The real error is no longer hidden behind a "Components V2" one
- **`/music play`** with a private or deleted Spotify playlist, or an unavailable episode, says it found nothing instead of crashing
- **`/mod rolepanel`**: picking roles while iHorizon can't manage roles, or pressing apply with no role picked, answered with an error instead of the warning; the warning now shows to you only
- **Errors**: when a slash command fails after showing its card, the error message comes as a new message only you see, instead of failing to replace the card
- **Transcripts on the web**: bots have the same **APP** badge as in Discord, with its check for the ones Discord verified, iHorizon included
- **`+transcript`** (the prefix form of `/ticket transcript`) no longer ends in an error: the transcript arrives in your DMs, and the bot says so in the channel if they are closed
- **`/fun random gay`, `stench` and `trans`** work in DMs, group DMs and as a user-installed app without picking anyone: the score is then yours
- **`/music play`** takes **Ava Music** links (`heyava.fr/s/…`): a shared track plays (exactly when Ava took it from Deezer), an album or an artist plays from its own service, and a public Ava playlist plays whole (from its share or profile link); private playlists, and the link copied from your own playlist, can't be read. The same links work in the dashboard player's Add tab and in the Library's Import
- **Dashboard after an update**: a page opened during a deployment no longer stays blank, and a tab left open before it keeps working, then moves to the new version at its next page change; a file that fails to load reloads the page by itself (up to 3 times)
- **`/mod clear-all-warns`**: confirming with **Yes** cleared the warnings but answered with an error instead of the result card
- **Right after a restart**: the logs, and everything showing iHorizon's emojis, no longer fail during the bot's first moments (a message edited just after a restart was not logged); a new version's emojis are ready before the bot connects
- **`/schedule`** works in DMs, group DMs and as a user-installed app. Creating asks for the delay in the same form as the name and description, deleting picks the reminder in a menu (no more 16-character code to type), deleting everything asks **Yes** / **No**: nothing is typed in the channel any more. The reminder limit is checked before the "created" card, which used to show even when the limit was reached
- **Latency**: a host that does not answer no longer turns the average into `NaN`; it shows as unreachable and the average is made of the others
- **Public profile editor on phones** (dashboard, Settings › Public profile): **Edit** and **Preview** tabs instead of a card preview two screens tall above the settings; the page opens at the top (it opened far down), no more sideways scrolling on small phones, and the **Save** bar only shows when there is something to save
- **Music player with several people** (dashboard, Discord Activity): everyone now sees a skip, a pause or a track added by someone else at once, wherever it was done (the player, a command, a button in Discord); it used to take up to 10 seconds
- **`/music skip`** names the track it skipped, not the one now playing
- **Welcome on busy servers**: when many members joined at once through a vanity link, iHorizon asked Discord for the vanity link once per member and waited for each answer before the welcome, so join roles, welcome messages and join DMs stopped coming. One lookup now serves the whole wave and the welcome never waits more than about a second for it; every member of the wave is credited (vanity link or invite), not only the first one
- **Music player (dashboard and Discord Activity)**: the heart of the track playing is reliable: it turns at once when clicked, shows the right state as soon as the track changes (skip, previous, a new track), is never put back by an older answer, and can no longer like a track that has just changed.
- **Music panel**: adding tracks from the dashboard or the Discord Activity no longer posts a new now playing panel each time: the session's panel in the channel is updated instead.
- **Suggestions**: accepting, denying, replying to or changing the status of a suggestion no longer leaves the bot's avatar as a separate file under the message: the footer keeps its icon (which also no longer disappears after a day). Suggestions already affected are repaired at their next action.
- **Confessions**: Discord's Discovery no longer flags `/confession`: the German description of `/confession unban` began with a word that its filter reads as an English slur, it is reworded. The module's description in `/help` no longer invites "sordid" confessions (nor "dirty", "vile"… depending on the language): it now presents anonymous confessions kept respectful by the moderation tools, in every language; the confession form's placeholder reads "Write your confession here..." instead of "Mmhh".
- **discord.wf**: a custom link saved with capital letters (`discord.wf/RecubeSerie`) now leads to its server, whatever the case typed; two links can no longer differ only by case.
- **Music**: a playlist or album link (Spotify, Apple Music, Deezer, SoundCloud…) now loads up to 10 000 tracks instead of 100, in `/music play` as in an import: a Spotify playlist comes whole from the audio node instead of its first 100 tracks.
- **Voice freeze**: `wlvc` without a member (`+wlvc`, `/util wlvc`) shows who may still talk in the frozen voice channel: the channel, who froze it and when, and the members allowed.
- **Help**: the help of a command made of subcommands (`help fun`, `help mod`…) lists each subcommand under its group (animals, image…), one per row with a line between them: its description, its prefix form with its arguments and who can use it, in pages (Previous / Next) when there are many. Prefix forms show their arguments in the categories too (`+ban [member] <reason>`).
- **Last.fm**: new `/lastfm status` (your linked account, scrobbling, scrobbles count and the song playing now with when it will be scrobbled) and `/lastfm overview` (a member's Last.fm profile at a glance: figures, now playing or recent tracks, top 5 artists, tracks and albums over a chosen period, album covers). `/lastfm config` and `/lastfm login` now answer with the same Components V2 card.
- **Status**: the audio node of the music commands is now shown as **Wavyzon** (with a link to wavyzon.ihorizon.org) instead of Lavalink.
- **Tickets in private threads**: a ticket panel can now open each ticket as a private thread instead of a new channel (`/ticket panel` › Ticket type, or the dashboard), in the panel's channel or one chosen per panel or option. The member and the staff (roles that can manage threads there, and the roles to ping) are added to it; closing removes the member and archives the thread, reopening brings it back. Add/remove member, rename, transcript and delete work the same way, and thread staff can use the staff commands with Manage Threads. `/ticket panel` warns when nobody would be added as staff, or when nobody but administrators can manage the threads. When the threads open in another channel than the panel's, that channel gets a **See the tickets** button that privately lists the tickets you can see there (author, open or closed, messages, last message, members).
- **Tickets**:
    - the member who opened a ticket can now close it (`/ticket close`), as well as rename it and add or remove members; `/ticket remind` and `/ticket unlink` are for the staff only
    - one staff rule everywhere (commands, buttons, dashboard): administrators, whoever has Manage Channels on the ticket's channel itself (Manage Channels on the ticket category is enough, a server-wide one denied there no longer counts), and Manage Threads in a thread ticket. A `/perm` rule on a ticket subcommand (such as `ticket close`) that a member matches makes them staff for it; the dashboard's **Open tickets** actions follow the same rule (closing a thread ticket from there no longer needs Manage Channels)
    - a closed ticket no longer stops its author from opening a new one: only an open ticket does, all of the member's tickets are checked, the "already opened" message links to the open one, and a ticket whose channel was deleted is forgotten
    - the member menu applies every change (some were lost when several members were picked at once), shows the members already let in as selected (re-opening it no longer removes them silently), and anyone else than the author is told privately that the menu is the author's instead of nothing happening
    - the author of a ticket deleted by someone else gets the transcript by private message even when no log channel is set
    - while the ticket module is off, the **Delete Ticket** and **Transcript Ticket** buttons and the member menu refuse like the commands
    - a published copy of a deleted panel answers "This ticket panel no longer exists" instead of nothing, and deleting a panel's message (or the panel, in the dashboard) forgets the link between them
    - 50 panels per server, counted the same way by `/ticket panel` (which now refuses a new panel past the limit) and the dashboard, where a panel posted several times no longer takes several places
    - the general **Ticket category** (`/ticket set-category`, the dashboard's Tickets module) is used for the channel tickets of a panel when neither the option nor the panel has a category
    - sending a panel from the dashboard posts the bot's own **Create Ticket** button (or menu), in the server's language, and the **See the tickets** button in a separate threads' channel, exactly like `/ticket panel`
    - the default welcome of an Advanced panel shows the option chosen under "Panel Name", no longer the menu's placeholder text
    - the private message of `/ticket transcript` no longer says you closed your ticket
    - `/ticket remind` says "No reply yet", with a link to the ticket, when the author never wrote in it (the link used to be broken)
    - dashboard: the panel editor's length hints (option name, description, question, placeholder) now say 1, the real minimum
- **Logs in a forum**: any log channel can now be a forum (with `/setlogs`, `/ticket log-channel` or the dashboard). iHorizon opens one post per log type in it, named in your server's language (Moderation Logs, AntiSpam Logs, Ticket Logs…), and writes each log in its post: one forum `#logs` can hold them all. **Setup all channels** with a forum opens every post at once; an archived post is reopened at the next log.
- **Ticket transcripts**: the HTML file uses the new version of its engine (sweety-html-transcripts 1.2): lighter for the bot, and the transcript of a channel reuses what the bot already knows about its members and channels instead of asking Discord again.
- **Images**: the images iHorizon shows from its website (banner, honeypot, polls…) are fetched again after each restart, so Discord no longer keeps showing an older version (the old, stretched banner).
- **Banner**: the image under `/help` and the temporary voice panels is the new iHorizon banner, in your server's language (the line, the dashboard and the `/mod ban` card shown on it are translated). Ukrainian and Polish servers get theirs too (their image was missing).
- **Dashboard sign-in**: a **Join the iHorizon support server** switch under the sign-in button, on by default. Turn it off and signing in no longer asks Discord for the permission to add you to a server, and you are not added (the choice is remembered on that browser).
- **Auto-renew**: a renewed channel goes back to its exact place, even in a long category.
- **Translations**: the last hard-coded texts are translated (help pages, temporary voice regions, wallet, error messages, the DM-only notice, `/status`, the top.gg button…), and a command used in DMs answers in your Discord language
- **Welcome**: when iHorizon joins a server, its message (and the private message to the owner and to whoever added it) is now a clear card: what the bot does, the language it speaks there and how to change it with `/setlang`, where to start (`/help`, the dashboard, the support server)
- **Tickets**: the ticket log channel gets cards instead of embeds (created, closed, reopened, deleted, members added or removed), each with its colour and icon, and they no longer ping the people they mention
- **Tickets**: on the official iHorizon, transcripts are no longer sent as HTML files (channel, logs, private messages): the transcript.ihorizon.org button replaces them
- **Music**: a paused track no longer counts as "nothing playing": skip, volume, stop and the other controls (panel buttons, `/music`, dashboard) work from pause, `/music nowplaying` shows the paused track, `/music play` adds to the queue without restarting the paused track from its start, and `/tts join` / `/h247 join` no longer take the voice channel over paused music
- **`/setlogs`**: works without the Administrator permission. It used to crash with "Missing Permissions": the `LOGS` category it created was hidden from iHorizon too, so the bot could not create or post in its own log channels. The category now lets iHorizon in, and the command names the missing permission (Manage Channels on the server, or View Channel, Send Messages and Embed Links in a log channel) instead of saving a channel the bot cannot post in. Running `Setup all channels` again replaces the saved channels it can no longer post in
- **`/unblacklist`**: only lifts the bans the blacklist placed. It used to lift every ban of the user on every server of 500 members or fewer, including bans a server had applied for another reason. A server owner unblacklisting someone from their own server no longer lifts a global blacklist ban there either, and the result counts the bans actually lifted
- **Night mode**: "Derank bots" now does what it says (bots keep Administrator when it is off, lose it when it is on), the allowed bots list works, and the owner only gets the night's private messages when "Notify" is on
- **Starboard & skullboard**: an announcement channel works as the board channel (posts were silently skipped)
- **Fun commands**: dice, heads or tails, number, rate, gay, stench, togif, trans, captions and bubbles now respect the server's fun switch like the others
- `/guildconfig bot prefix` accepts a 5-character prefix, like the dashboard
- **Music**: right after a skip, the dashboard and the player card show the new track's time instead of the previous track's for several seconds, and a paused track's time no longer keeps running
- **Music**: synced lyrics follow what you actually hear: they wait for the audio's way to your ears (the voice ping to Discord, Discord and your device), stay on the right track during a crossfade skip, and a − / + control nudges them by 0.1 s when a lyrics file is off
- **Music**: a YouTube or YouTube Music playlist link (`list=`, mixes included) plays the whole playlist (100 tracks at most) instead of only its first video, and YouTube titles are cleaned ("Artist - Title (Official Video)") before the search; YouTube links are read from YouTube's public pages, no YouTube library anymore
- **Music**: TIDAL playlists are converted 8 tracks at a time, so adding one from the dashboard no longer times out
- Economy shop: roles deleted from the server no longer stay as "unknown role" entries, they are removed automatically and free their slot in the 20-role limit.
- Support role: a status containing the word "null" or an empty configured text no longer grants the role.
- Tags: a tag with no text and no embed now answers with a clear message, and a mention no longer replaces the tag's text.
- **Giveaways**: two members joining at the same moment are both entered, a giveaway can no longer be announced twice, nobody can join once it has ended, leaving one giveaway no longer takes you out of the others in the channel, and a reroll with nobody left no longer announces an empty winner.
- **Reaction roles**: removing your reaction on a custom emoji takes the role back again.
- **Skullboard**: reactions on older messages (sent before a restart) count again, and a post below the threshold is removed with the same rule as the starboard.
- **Counter**: two numbers sent at the same time no longer reset a correct count.
- **Suggestions**: a suggestion is saved even when its thread cannot be created, so its buttons keep working.
- **`/mod tempmute`**: a mute that fails says so instead of claiming success, and the "unmuted" notice is sent when the mute ends.
- **`/mod tempban`**: the role error shows the member instead of `user_mention`.
- **Temporary voice channels**: a Discord outage or rate limit no longer deletes a channel with people inside.
- **`/economy deposit all` and `withdraw all`**: work again with a balance that has decimals.
- **GitHub lines**: a link to more than 50 lines shows the warning again, and a range going past the end of the file is shortened instead of ignored.
- **Tickets**: when a member leaves, every ticket they opened is closed and deleted, with its transcript and a log entry in the ticket log channel when one is set (without one, tickets used to stay open forever). The "no permission" answer of `/ticket delete`, `transcript` and `open` shows up again, and a role in both the panel and category ping lists no longer stops the ticket message.
- **`/guildconfig config restore`**: on a server with no protection, allowlist, blacklist or member data yet, those come from the backup instead of being lost.
- **Profile pictures, auto-renew**: no longer post a bot's avatar or renew a channel twice.

- **Self-hosting**: Chrome / Chromium is no longer needed at all, images are rendered with resvg. The install script no longer downloads Chrome, and `PUPPETEER_EXECUTABLE_PATH` can be removed from `.env`
- **Self-hosting**: `pm2 start pm2.config.cjs` now installs and upgrades its own Bun, pulls the latest code and installs new dependencies on every start; images can be rendered by HorizonGateway to save memory on every shard
- **Protection**: members picking or dropping their roles through Onboarding or Channels & Roles are no longer treated as a role update and sanctioned
- **Images**: styled nicknames and special characters (`𝓕𝓪𝓷𝓬𝔂`, `★`, `ᯓ𓂃`, `༄`, runes, Hebrew, Thai, Hindi and many more alphabets) now show up on every generated image instead of empty boxes
- **Self-hosting**: stopping or restarting the bot now also stops its shards, and `pm2 start pm2.config.cjs` stops any process left over from a previous run of the same folder, so old shards can no longer answer every command a second time
- **Schedulers**: night mode removes and gives back every role even when one role update fails, and a role it could not give back is retried at the next end of night; temporary bans and roles are no longer lost or made permanent when they change during a check, and one that cannot be lifted yet (missing permission) is retried without filling the logs; loading a backup waits for the server to be cleared before restoring; stream notifications keep a bounded history and checks never overlap
- **Security**: reminder DMs could contain other users' reminders, and the level-up message could ping `@everyone` or roles — both fixed; user text in generated images is always shown as text
- **Music**: some SoundCloud tracks failed with "not found at source"; they play now
- **Music**: a connection to the music provider that drops mid-track (after a long pause, for example) no longer stops the track: it resumes where it stopped
- **H24/7**: a voice connection that fails 3 times in a row is now reset on its own: the bot drops its stored connection and joins its channel again, the H24/7 setting stays on
- **Music**: the player is no longer destroyed when its text channel is missing
- **Music**: the **Lyrics** button of the player is disabled too once its panel has ended
- **`+helpall`**: paginated by category with a select menu, like `+h`
- **`/automod`**: the panel opens again when a bypass role or the log channel was deleted
- **Captcha**: members who fail it are now actually kicked
- **Server fixes**: the captcha no longer kicks bots added by an admin; leaving the talk voice channel only unmutes members the talk mode muted itself (also those muted when it was turned on, even after a bot restart or a disconnection), a moderator mute is left alone; anti-bot no longer bans a bot added by the owner when Discord is slow to write the audit log; the counter updates the channel topic at most every 5 minutes; anti-exe checks the real file extension (`screen.shot.png` is fine) and spares moderators; giveaways are checked once a minute with no duplicate entries or announcements; tickets open in servers whose name contains quotes, deleting a ticket keeps its author's other tickets, and only the author or staff can delete it or save its transcript
- **Role saver**: gives back only roles the bot can assign, merged with the join roles; a protection kick deranks first so roles cannot come back on rejoin
- **`/utils prevnames`**: no more `null` entries or names listed several times (old histories are repaired when viewed), and names are cleaned: no invisible characters or line breaks, and a name like `<@id>` is no longer shown as a mention. Histories are now stored as typed objects (`{ type, name, at }`, with `guild` for nicknames), converted when loaded: the `data` of the public prevnames API follows, and `tools/ClearNullPrevnames.ts --apply` converts a whole table
- **Dashboard**: the required account age of the new account policy takes durations in words (`2 weeks`, `1 month`); typing one used to save 0, which silently turned the policy off. The bot no longer kicks every new member when the policy is on with no age set
- **Dashboard**: a section holding a date (temporary bans and roles, tags, blacklist, a triggered honeypot) can be saved again; embed images and welcome backgrounds hosted on Discord no longer get refused; saving leveling, welcome or utility settings no longer turns off level-up messages, hey reactions, `autoFeur` or GitHub lines; changing a `/protect` rule's mode keeps its sanction
- **Anti-exe**: turned off really means off (it stayed active)
- **Role saver**: admin roles are only given back when asked for
- **Join roles**: no longer remove the roles the role saver gives back
- **`/schedule`**: reminders are sent even when the user isn't cached, instead of being dropped
- **`/confession config`, `/starboard threshold`, `/skullboard threshold`**: they now really apply
- **Dashboard**: the anti-spam mute and economy cooldowns were read in milliseconds while the fields said seconds (a 600 mute lasted 0.6 s, an 86400 cooldown 86 s): they now take durations like `15min` or `2h`. Number fields refuse what isn't a number instead of saving nothing or 0, unset economy values stay unset, and a config missing what it needs (captcha role, blog feed, notifier or voice channel, punishment type) is refused with a message
- **Performance**: fewer needless Discord requests and database reads on busy servers (support role, channel update logs, starboard and skullboard, picture-only channels, levels, TTS); a starboard or skullboard post is no longer created twice when two reactions arrive at the same time, and its count still ends up right, and two quick messages no longer give a double level-up
- **Anti-spam**: enabled with a missing threshold or interval, it detected nothing; it now uses the defaults of `/antispam`
- **Pictures only**: the warning threshold is applied (it was always 3)
- **Night mode**: UTC+8 is available, and the dashboard only offers offsets the bot knows
- **`/punishpub`**: the sanction comes at the chosen number of flags (one too early before, and never with 1)
- **Starboard / skullboard**: at least 2 reactions, even with an empty threshold
- **Self-hosting**: `tools/MigrateDashboardUnits.ts --apply` repairs the values saved in the wrong unit
- **Dashboard**: saving no longer undoes what happened since the page was read: only the saved sections are written, and only what you changed goes over them. "Delete module" on welcome and utilities no longer wipes the role saver, permissions, limits and other settings stored alongside. Long bot-kept lists (notifier, blogger, confessions) no longer block a save. The server tooltip shows the member total
- **Reaction roles**: the dashboard can save them again (every emoji or button key was refused), and its switch really turns a role on or off
- **Tickets**: when turned off, panels already posted stop opening tickets too
- **Dashboard**: removed settings that did nothing: the allowlist switch (the list always applies in allowlist mode) and the notifier timestamp
- **`/setlogschannel`**: the `boost` and `ticket` choices now work (they stored a key nothing reads)
- **Member count**: `{ChannelCount}` shows the channels (it showed the roles on refresh)
- **Tags**: a tag without an embed can be used and shown
- **Ticket panels**: removing a question no longer gives the next one a duplicate id, which broke the form; a simple panel can be published from the dashboard without an embed, like with `/ticket panel`
- **Dashboard blacklist**: adding a user bans them with the reason you give, and removing one unbans them, like the commands
- **Dashboard automod**: the spam, mass mention, links and Discord invites switches now turn the same native AutoMod rules on and off as `/automod`, keeping their roles and logs. A rule Discord refuses is reported and its switch goes back
- **`/schedule`**: the reminder DM shows its title and description in proper blocks (stray backticks showed at the end)
- **Temporary voice channels**: a bot no longer gets one. When the 24/7 channel was also the join-to-create hub, iHorizon created a new "Channel of <bot>" for itself every minute
- **`/tempvoice`**: the join-to-create channel can be removed (a button, or by emptying the menu), and the panel no longer breaks when that channel was deleted
- **Commands outside a server** (`/fun` in DMs or as a user app): no more "malformed key" error when the card signature was looked up
- **Honeypot**: bans a spammer who already left the server
- **Invites**: joins are counted again on servers that never configured anything (an error stopped them before the count), and leaves are now subtracted even without a goodbye channel (counts only went up)
- **Stats**: `/stats ustats` counted every message twice, `/gstats` titles are translated
- **Languages**: raw placeholders fixed in `/perm create-roles` (Japanese), `/daily`, `/schedule`, profile pictures and the blacklist summary; missing emojis now show in sticky messages, Last.fm errors, the welcomer leave message, the TempVoice panel and the empty-channel music notice; French texts fixed
- **Performance**: server settings are cached, so busy servers get faster answers
- Fewer error-log entries: Discord refusals for missing access or permissions are expected and no longer logged
- The `+fexini` partner command is removed
- **Self-hosting**: every remaining error and warning now goes through the bot logger (timestamp, shard, level), and errors are logged with their full stack instead of `{}`, once (on stderr) instead of twice
- **Self-hosting**: the `[DEP0169] url.parse()` deprecation warning no longer shows in the logs when a music link is checked
- **H24/7**: when its voice channel is deleted, the H24/7 setting is cleared instead of being retried forever (and warned about in the logs)
- **Self-hosting**: shards no longer scan the source folders at boot: commands, events, components, functions and SVG templates are loaded from the generated `src/exports/` files `bun run dev` keeps them up to date, `bun run gen:exports` regenerates them by hand, and the bot warns at startup when they are stale. On every start, the shard manager also compiles iHorizon's code once into `dist/shard/bot.js`, and every shard starts from that single file instead of ~700 source files (error stack traces still point at `src/`). `IHORIZON_NO_BUNDLE=1` runs the shards from `src` as before, and a failed build falls back to it on its own
- **Self-hosting**: the sqlite database runs in WAL mode with a busy timeout, so several shards no longer fail with "database is locked"; with Postgres, a failed read no longer overwrites a server's whole configuration
- **Self-hosting**: command logs are saved in the database (table `slash_logs`, kept 90 days) instead of `src/files/slash.log.json`, which every shard rewrote at once (logs were lost and the whole file was reread every few commands). They now record the full command name (`/music play`, not `/play`) and the user id, prefix commands included. The old file is moved into the database at the first start, then renamed `slash.log.json.migrated`
- **Self-hosting**: only the first shard publishes the slash commands and creates the missing application emojis at boot, instead of every shard doing it (the others only read the emojis, which also avoids duplicate emojis on a first install with several shards)
- **`/music play`**: a suggestion edited after being picked ("Title - Artist (2:58)") is searched without its duration, which made the search find nothing
- **Dashboard**: no more "Dashboard rate limited" errors while browsing: the read limit is higher, the server list and your profile are loaded once for the whole page, and a blocked moment no longer lasts longer when you keep clicking
- **Confessions**: a confession sent while another one is being posted no longer loses its staff log, non-anonymous confessions work for members without a custom avatar, and discussion threads are saved correctly
- **Confessions**: the cooldown now applies per server, also covers replies, and replies stop when the module is disabled
- **Confessions**: the **User Profile** button of the logs requires the Timeout Members permission and still works after the author has left the server
- **Suggestions**: a message under 5 words now gets an explanation and stays 10 seconds so it can be copied, and attachments are kept on the suggestion
- **`/suggest accept`**: the error message is displayed correctly when the suggestion cannot be updated
- **`/economy shop`**: if the role cannot be given, the member is told and no longer charged
- `+shardinfo` (bot owners) now replies with an image covering every shard: servers and members per shard, status, ping, memory, voice sessions and uptime. A shard that does not answer is shown as offline instead of failing the command.
- **`/mod lock-all` and `/mod unlock-all`**: no longer reset the channels' permissions for the role: private channels stayed private but became visible to everyone
- **`/unmute`**: says so when the timeout could not be removed, instead of reporting a success
- **`/unban`**: works on servers with more than 1000 bans, and no longer logs an unban that failed
- **Tickets**: closing or reopening works when the ticket's author is not in the bot's cache, a refused permission change now shows an error instead of a false success, and the ticket log is only written when the action worked
- **`/music pause`, `/music resume`, `/music skip`**: no error when the player is already paused or playing, or when the player's text channel was deleted
- **`/unban-all`, `/utils massiverole`**: a second run on the same server is refused while the first one is still going (two runs used to overlap, and an unban-all could forget who to ban again on `undo`)
- **`/util untalk`**: refused while talk mode is on in another voice channel, whose members stayed muted for good when it was replaced
- **Giveaways**: the entry count of a running giveaway now updates in French too (it stayed at 0), and the giveaway message is always rebuilt from its data rather than by editing its text
- **Dashboard — Hall of fame**: the starboard and skullboard pages load much faster (their messages are read 100 at a time instead of one by one)
- **Dashboard — Music player**: a **Previous** button plays the last track again, and the player answers the keyboard's media keys and your system's media controls (play/pause, next, previous) while its page is open, Linux (MPRIS) included
- **Dashboard — Open tickets**: messages show as on Discord: custom (Nitro) emojis, member, role and channel mentions with their names, bold/italic/underline/spoilers, replies with the message answered, images in place (spoilers blurred until clicked), stickers, embed colours, and a smaller BOT tag
- **Dashboard — Welcome / Leave**: a formatting bar above the messages (bold, italic, underline, strikethrough, spoiler, code, quote, Ctrl+B/I/U) and a **{channel}** button that picks a channel of the server and inserts its mention; embed menus show titles formatted as on Discord
- **Dashboard — Music player**: in a playlist or your liked tracks, hovering a track turns its number into an **Add to queue** button
- **Dashboard**: the formatting bar (and **{channel}**) is also on tags, embeds, sticky messages, the notifier, the level-up message, messages sent in a channel and suggestion replies
- **Self-hosting**: `SHARD_LOGS_CHANNEL_ID` (optional) posts each shard's life in a channel: ready, reconnecting, resumed, disconnected, died; the console also says when a reconnecting shard has resumed
- **Dashboard — Sticky messages**: each channel can now use an embed (alone or with the text), like `/sticky embed`
- **Discord Activity**: the iHorizon music player opens right inside Discord from a voice channel (rocket button): the queue, lyrics, your playlists and the controls, for everyone in the channel. Opened in a DM, or on a server iHorizon has not joined, it offers to add the bot instead
- **Liked tracks**: the heart of the track playing no longer disappears for up to a minute after a like or an unlike
- **Music — lyrics**: the synced lyrics stop when the music is paused, even right after a track starts, and follow a pause, a skip or a seek made elsewhere (a command, a panel button, another listener) within seconds instead of running on
- **Dashboard — playlists**: a playlist's cover is a mosaic of its first artworks (one, two halves, one big and two small, or a 2×2 grid), in the player, the "add to a playlist" menu and its public page
- **Polish**: iHorizon now speaks Polish (`/setlang` → **Polski**), and a server whose region is Poland starts in Polish. The dashboard is available in Polish too
- **Slash commands in more languages**: the descriptions and choices of every command now also show in German, Italian, Brazilian Portuguese and Polish in Discord's `/` menu (Discord has no Arabic or Rude French), and `/help` follows the server's language for German, Italian, Portuguese and Polish
- **Server logs**: every log (bans, kicks, boosts, channels, deleted and edited messages, roles, voice, confessions, `/setlogschannel` confirmations) is now a card: one colour per kind of event, the author's avatar, the date, and the deleted message's files shown in the card (its embeds follow just below). Edited messages show before and after
- **Economy, guild config, anti-spam, 24/7, schedules, member count, invites**: every reply and panel is now a card, like moderation. The economy leaderboard shows your own rank and only its author turns the pages; the schedule list is paged
- **Translations**: the last English texts are translated: automatic warn reasons (anti-spam, pic-only, anti-exe, advertising), the message shown when AutoMod blocks a message, the voice derogation role, the text on welcome images, HTML transcripts, playlist names, the `/updates` buttons and `/embed` errors. The welcome card counts the languages instead of saying 11
- **Giveaways**: `/giveaway get-data` no longer fails on a giveaway without a winner
- **Durations**: times shown by the bot (usage limits, cooldowns…) are spaced and readable, "42 minute(s) 10 second(s)" instead of "42minute(s)10second(s)583ms"
- **`/util talk` / `/util untalk`**: they did the opposite of their description since they were added: `/util talk` now turns talk mode on (mutes everyone in your voice channel but you) and `/util untalk` turns it off
- **`/owner`, `/unowner`, `/blacklist`, `/unblacklist`, `/bledit`, `/blinfo`**: a member who isn't allowed now gets an answer instead of "The application did not respond"
- **`/bledit`**: editing the reason of someone who isn't blacklisted no longer adds them to the blacklist by mistake
- **Permission rules**: the Discord server owner always passes `/perm` rules, even right after the bot restarts
- **Warnings**: the member's DM no longer says the automatic sanction was "not applied" when it was, and the expiry note shows as small text instead of a literal `-#`
- **Bot blocker**: members of the server's `/owner` list can add bots again without the bot being banned and themselves deranked (as with Protection)
- **Too-new accounts**: the account is now banned on the join that reaches `maximum-join`, as the command says (it used to take one more join)
- **PunishPub**: it now uses the bypass roles of the AutoMod "Links & advertising" rule, instead of those of whichever keyword rule came first (Telegram or Discord invites)
- **Night mode**: when iHorizon couldn't take Administrator away (or give it back in the morning), for example because its role wasn't the highest, it now tries again every minute until it works instead of waiting for the next night, and warns the owner only once
- **Night mode**: turning it off during the night (from `/nightmode` or the dashboard) now gives Administrator back to the roles it was taken from
- **`/nightmode`**: closing or letting the panel expire no longer puts back an old night state, which could leave roles without Administrator or skip a night
- **Owner list**: only the Discord server owner can now remove someone from the owner list (`/unowner`) or blacklist / edit the blacklist entry of an owner (`/blacklist`, `/bledit`); the other owners can still add owners and blacklist regular members
- **Permissions**: the owner list (and the Discord owner) still passes every `/perm` rule, but a command without a rule now asks them for its Discord permission like everyone else
- **Warnings**: a threshold timeout no longer shortens a longer timeout already running (a 2-day tempmute that reached "3 = timeout 1h" ended after 1 hour): the longer one is kept and the log says so
- **Warnings**: the warning log (with the staff note) and the unwarn log no longer go to a `mods` or `ihorizon-logs` channel that `@everyone` can see; the `/setlogs` moderation channel is still used as chosen
- **`/mod clearwarn`, `/mod clear-all-warns`**: clearing warnings (also from the dashboard) now posts a staff log with the moderator and how many warnings were removed
- **`/mod warn`**: the server owner can no longer be warned, even by a member with a higher role (also in the dashboard)
- **`/mod unwarn`**: a wrong warn ID now names the member instead of the moderator
- **`/guildconfig setup`**: the `ihorizon-logs` channel now lets iHorizon post in it even when the bot isn't an administrator, and a failed creation (missing Manage Channels) is reported instead of a false "Channel Setup"
- **`/setlogs`**: unbans (moderation logs) and channel changes (channel logs) are logged again when iHorizon isn't an administrator; like the ban, kick and role logs, they need View Audit Log and Manage Server
- **Welcomer, join roles**: one deleted role, or a role now above iHorizon's, no longer stops every join role from being given; the others are still given
- **Welcomer, welcome card**: the panel no longer shows the card as Enabled when it was never switched on (new members didn't get it)
- **Invite Manager**: when iHorizon hadn't yet noted a server's invite counts (no Manage Server or View Audit Log at startup), the first arrival was credited to whoever owned an old invite; that arrival is now credited to nobody and counting starts from there
- **`/utils embed`**: images uploaded as files are no longer saved into the embed (they only existed on the builder's message, so tags, sticky messages, tickets and the welcomer showed the embed without them); the save message now says so and suggests an image link
- **`/utils embed`**: an uploaded image and an uploaded thumbnail no longer overwrite each other
- **`/utils embed`**: **Replace embed** on a message iHorizon didn't send now explains that only its own messages can be edited, instead of Discord's raw error; a deleted message is reported as unreachable when copying or replacing
- **`/utils embed`**: **Copy an embed** now asks for the message link instead of "What message do you want to include in your Embed?"
- **`/authrestore force-join`**: servers with more than 500 verified members to bring back are now restored in batches (it used to do nothing at all), and a refused or empty force-join now says so instead of staying silent; the new key is always handed over, even if a batch fails midway
- **`/authrestore set`, `/authrestore force-join`**: the key DM no longer reports both "blocked DMs" and "I sent you the code"; a refused setup no longer shows `undefined` as the key; the force-join DM names the server the key belongs to; the `role` option is now required, as the verification needs it
- **`/authrestore delete`**: the confirmation no longer claims the key and verified members are erased after 48 hours: they are kept, and `/authrestore force-join` still works
- **`/util talk`, `/util freeze`**: the member who turned talk mode on is no longer muted by it when they rejoin the channel, and the member who froze a channel is no longer disconnected from it; talk mode leaves members already muted by a moderator as they were, so leaving the channel no longer lifts that mute
- **`/utils leash`**: a leashed member can no longer escape by moving out of the holder's channel; leashes now last the duration set in the dashboard (they always stopped after 30 minutes), expired leashes no longer count toward the limit, the limit message shows the configured maximum, and the "isn't in a voice channel" confirmation only appears when the member really isn't in voice
- **Backups**: an administrator refused on `/backup create` or `/backup load` is told the owner can open backups with `/backup manage`, instead of an "abuse attempt" warning
- **`/util vkick`**: no longer errors after saying the member isn't on the server
- **Welcome messages, ticket embeds**: when the inviter isn't found, `{inviterUsername}` and `{inviterMention}` show "Unknown" in the server's language and `{invitesCount}` shows 0, instead of `unknow_user` and 1337
- **`/ticket panel`**: an unknown code in **Change ticket channel embed** no longer errors ("already replied"): the editor says the embed does not exist
- **`/ticket panel`, `/guildconfig set welcomer`**: an invalid embed code (with a dot, like `CODE.embedSource`) is refused like an unknown one, instead of being saved and then sending nothing
- **Sticky messages**: if the embed of a sticky that also has a text is deleted, the text keeps being reposted alone (only a sticky with nothing left to post stops)
- **Blacklist**: a member blacklisted both globally and on the server gets one DM and one ban (the global one), not two of each
- **Dashboard › Embeds**: the ticket channel embed and the per-option embeds of ticket panels are listed with the server's embeds, in "Used by" and in the Tickets menus
- **`ihorizon-logs`**: the logs are now cards like the other log channels (bot name and date at the bottom, no pings), and are only posted in an `ihorizon-logs` channel `@everyone` can't see: a public one is skipped (the unwarn log then goes to a private `mods` channel or the moderation logs)
- **Honeypot**: the catch report in the honeypot logs channel is now a card like the other logs
- **Anti-spam logs**: the card names the punishment actually applied, translated ("New mute", "has muted…"), instead of "has **sanction**" and a raw `mute`/`kick`/`ban`
- **`/setlogs` › Delete all settings**: nothing is logged in `ihorizon-logs` when there were no log settings to delete
- **`/authrestore set`**: refused when the server already has a key, instead of silently replacing it (and locking out whoever held it); run `/authrestore delete` first to get a new key on purpose
- **`/authrestore delete`**: works when the button's message or channel was deleted, instead of never answering
- **`/authrestore get`**: the reply, which lists your verified members, is now only visible to you
- **Member arrival**: with the captcha on, the join roles, the role saver, the welcome message and card, the join DM and the ghost pings now wait until the member types the right code (nothing for a member who fails, runs out of time or leaves); the captcha's role to remove, if it's also a join role, is still given at once. The inviter is still credited on arrival, and named in the welcome posted after the captcha
- **Member arrival**: an account turned away by a gate (blacklists, bot blocker, too-new accounts, name filter, captcha) gets no welcome message, join DM, join roles, ghost ping or leave message, and its role saver note is kept; every welcome now waits about 1.5 s for the gates to decide
- **`/music play`**: searches by song name are remembered for 14 days, so the same search, or one with a small typo, plays at once without searching again (the suggestions while you type too); links are never remembered, and a remembered track that no longer plays is forgotten
- **Forms (modals)**: short answers are accepted again: `/gw go` takes a duration like `1h` or `5m`, a prize like "VIP", a ticket panel title like "Help" (a hidden 5-character minimum refused them)
- **Forms (modals)**: no more absurd minimums: a ticket option, question or placeholder ("Bug", "Age", "FAQ"), a role menu title or placeholder, a schedule name ("Gym") or description, a ticket reason ("Help me"), the welcome image text ("Hi {user}") and the birthday month or day ("5") are accepted; no hidden 20-character maximum either
- **Google Forms** (dashboard): link a Google Form to your server: each response is posted as a card in the channel you choose (answers, the member who answered, a "Test" mark for test responses, never a ping) and can give a role to the member named in one question (a Discord ID or username; only a role below the bot's, not managed); responses are erased when the bot leaves the server
- **Google Forms**: the member named in a response is matched only by their Discord ID, a mention or their exact username (upper and lower case ignored), no longer by display name: display names are not unique, so the role could go to someone else
- **`/custom bio reset`** (and the dashboard): the server bio is cleared, so Discord shows the bot's own description in full, links included, instead of a copy cut at 190 characters
- **Welcome messages**: no longer lost when the image renderer is briefly unavailable (gateway restarting): the render is retried, a stuck render is given up after 15 s, and the welcome goes out without its card after 12 s rather than never
- **H24/7**: after a restart, iHorizon takes its voice session back without leaving the channel again (the channel's streak is kept): the shards that host a 24/7 server start first, and the 24/7 is restored before anything else at startup — with many shards, a late one came back after Discord had already dropped the session
- **Slash commands**: new and changed commands are published to Discord again (since the Discord Activity was enabled, Discord refused every update, so `/guildconfig set boost-message` and other recent changes never appeared)
- **Night mode**: the time zone picker answers again (26 zones, now split into two menus: Discord allows 25 options, and the whole reply was refused)
- **Prefix commands**: a role typed by name is found even with other upper or lower case, spaces typed as `_` or `-`, decorations around it, or a small typo (when only one role is that close)
- **Message logs**: an edited message is shown as a coloured diff of what changed, with a little context around it, instead of the whole text twice
- **Notifier**: missing Twitch keys no longer stop the other platforms (YouTube kept silent too), and a post can no longer be announced again on every check
- **Blogger**: `/blogger config message` sets your own message for new articles, with the title, author, link and blog name where you want them — from the command or the dashboard's Blogger module
- **Startup**: the logo emojis are no longer re-uploaded on every start
- **Startup**: during a restart, a command can no longer be taken down by an icon that is still being created — a not-yet-ready icon shows a small placeholder instead of failing, and fixes itself as soon as the icon is available
- **Self-hosting**: `.env.example` has `KICK_CLIENT_ID` and `KICK_CLIENT_SECRET` for the Kick notifier (an app from Kick's developer settings); Bluesky and Mastodon need no key
- **Developers**: the whole codebase passes ESLint (real types instead of `any`, dead code removed, same behaviour), and a pre-commit hook regenerates `src/exports` on every commit (enabled by `bun test` or `bun run hooks`); a test fails if they are stale. `instanceof` is no longer used anywhere (an ESLint rule forbids it): hybrid commands read their arguments through the `options()` resolver and their author with `authorOf()`, and everything else uses shape checks (`core/functions/typeGuards.ts`), which also work with test doubles and a second copy of discord.js
- **Prefix commands**: `/gay`, `/trans` and `/stench` also accept the ID of a user iHorizon hasn't seen yet, and `/util bringall` also finds its category from a mention or a name
- **`/gw end`**: in French, the subcommand is now spelled `/gw finir` (it read “finnir”)
- **`/gw go`**: as a text command, the alias `+ggo` becomes `+giveaway`
- **Dashboard › Warnings**: the Save button is back (the settings could not be saved)
- **Dashboard › Embeds**: a **Variables** button (welcome, boosts, tickets, giveaways) that explains each one, and emojis and variables right inside the title, author, footer and fields
- **Dashboard › Permissions**: the page is rebuilt. A rule covers several commands at once, chosen in a window with a search (by name or by what they do) and whole groups; levels show their role, their members and how many commands they open; limits can be set on several commands too. A rule iHorizon ignores (a command that is gone, or a subgroup such as `/guildconfig set`) is pointed out, with a button to fix it
- **Dashboard**: the language has its own menu, with the flags, and lists can be used with the keyboard
- **Dashboard › Assistant** (phone): the panel fits the visible part of the screen while the keyboard is open, its header no longer slides away, the page behind stays still, and the keyboard only opens when the field is touched
- **Dashboard** (phone): a module you can't open (administrators or owner only) no longer scrolls for nothing, and has an arrow back to the server's modules at the top left, like every module; a page opened from far down a list starts at its top
- **ihorizon.org** (phone): the code page no longer scrolls sideways
- **Prefix commands** no longer answer twice: a command that shows a loading message and then its result — like `=derank` — now edits that first message instead of posting a second one (slash commands already did)
- **Captcha**: `/security captcha-mode` can give each new member their captcha in **their own private thread**, deleted once it is solved or failed, so people joining together no longer see each other's. The verification channel stays the default, and the mode is also settable from the dashboard's Security module. The code is now accepted in any letter case, and stray spaces are ignored. `/security captcha-timeout` now sets how long new members have to solve it, from 30 to 600 seconds (2 min 30 s by default), also from the dashboard's Security module
- **Welcomer / goodbye**: when a welcome or leave message uses both the banner image and an embed, the banner now appears inside the embed (as its image) instead of floating as a separate attachment below it — unless the embed already has its own image
- **Startup**: when Discord rate-limits the API (the "you are being blocked" 429 with a long retry-after), iHorizon no longer stalls silently before its first log — it says it is waiting for the limit to clear, retries on its own, and starts as soon as the limit lifts. A numeric `TOTAL_SHARDS` in `.env` now also skips that lookup entirely, so a rate-limited start can't hold up the shards
- **Honeypot**: cleaning up after a caught account no longer scans every channel's archived threads (`fetchArchived` with `fetchAll`), which fired one request per page per channel and could push Discord into a global rate limit that blocked the bot's IP for ~30 minutes. The cleanup still covers every active channel and thread, and a banned account's messages are still removed from archived threads by Discord's native deletion
- **Performance**: the "profile pictures" feature no longer re-fetches a server's entire member list every 45 seconds (one request per 1000 members — the bot's biggest Discord REST consumer). The member cache is now warmed once and refreshed at most every 10 minutes, only when incomplete, and the feature's settings are read from the cache
