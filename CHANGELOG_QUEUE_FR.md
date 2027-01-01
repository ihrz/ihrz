# File d'attente du changelog (prochaine version)

Changements intégrés depuis la dernière version, en attente d'être repris dans `CHANGELOG_FR.md` au prochain bump de version.

---

## 🔌 Endpoints Discord configurables (self-hébergement)

- Les self-hosters peuvent désormais pointer le bot vers une autre API / passerelle / CDN Discord via l'environnement : `DISCORD_BASE_URL`, `DISCORD_CDN_URL`, `DISCORD_INVITE_URL`, `DISCORD_GIFT_URL` et `DISCORD_MEDIA_PROXY_URL` (vide = la valeur par défaut de package.json)
- Le bot route ses requêtes REST et sa passerelle via ces endpoints, pour qu'un proxy ou un miroir fonctionne de bout en bout
- Toutes les URL Discord en dur (`discord.com`, `cdn.discordapp.com`, `discord.gg`, `discord.gift`, `media.discordapp.net`) lisent désormais cette source unique (`client.version.discord`)

---

## 🧠 Journal de l'assistant — export, et liens de sources au propre

- Les owners du bot peuvent désormais **exporter toutes les questions posées à l'assistant IA** (avec leur réponse) depuis *Réglages › IA* en **CSV ou JSON** — les filtres affichés sont appliqués (refus seuls, une surface, un seul compte…)
- Les **liens de doc** de l'assistant pointent maintenant directement vers **`bot.ihorizon.org/docs`** (la doc canonique), au lieu de l'adresse `www` qui ne faisait que rediriger

---

## 🎨 Un look net et cohérent — un jeu d'icônes maison partout

- Toute l'interface d'iHorizon partage désormais **un pack d'icônes maison** : un jeu cohérent de **badges aux couleurs de la marque** (dégradé violet→magenta) sur chaque panneau, menu, bouton, réponse de commande et les **catégories de `/help`** — 100 icônes, jeux de modération et de sauvegarde compris, toutes dans le même style
- **`/antispam`** est aussi devenu un **panneau Components V2 unique** (comme `/automod` et `/protect`), avec les rôles de contournement et les salons ignorés regroupés dedans
- Les badges Discord, pastilles de statut, Nitro/Boost, logos de marque (Last.fm…) et emojis de réaction restent tels quels, pour garder leur sens

---

## 🔑 Jetons d'API — laissez un agent IA piloter votre dashboard, en sûreté

- Créez des **jetons d'accès personnels** depuis le dashboard web (*Réglages › Jetons d'API*) pour qu'un **agent IA ou un client MCP** agisse sur l'API du dashboard à votre place — sans mot de passe, sans cookie de session
- Chaque jeton est **limité** : choisissez **lecture seule** ou **lecture et écriture**, et restreignez-le à **tous les serveurs que vous gérez** ou **seulement ceux que vous choisissez** — un jeton ne peut jamais atteindre un serveur hors de sa portée, même un que vous gérerez plus tard
- Le jeton n'est affiché **qu'une seule fois** à la création (traitez-le comme un mot de passe) ; révoquez n'importe quel jeton à tout moment, jusqu'à 20 par compte
- Pensé comme la fondation du futur MCP d'iHorizon, pour que vos propres outils IA lisent et modifient vos réglages dans les limites que vous fixez

---

## 🤖 MCP iHorizon — pilotez votre dashboard depuis votre agent IA

- Le **MCP iHorizon** est publié : `npx -y @ihrz/mcp` branche iHorizon dans votre agent IA (**Claude Code**, **opencode**)
- Il **lit** votre dashboard et, avec un jeton **lecture & écriture**, **modifie** votre config et lance des actions du bot — toujours dans la portée du jeton, avec une confirmation avant chaque écriture
- Authentifié par un **jeton d'accès personnel** créé dans *Réglages › Jetons d'API* ; sources sur [gitlab.com/ihrz/mcp](https://gitlab.com/ihrz/mcp)

---

## 🎧 Rôle DJ — partagez le contrôle de la musique, action par action

- **`/music dj`** (Administrateur) met en place un **rôle DJ** : choisissez un rôle, puis cochez, **action par action**, ce que ses membres peuvent contrôler sur la musique — **passer, précédent, pause/reprise, stop, mélanger, boucle, volume, aller à un titre, vider la file, retirer les titres des autres**
- Les membres avec le rôle DJ utilisent alors exactement ces contrôles **même quand ce n'est pas eux qui ont lancé le titre** — pratique pour les events et les radios, sans distribuer *Gérer le serveur*
- Les gestionnaires (propriétaire, Administrateur, Gérer le serveur) gardent toujours le contrôle total, et chacun gère toujours ses propres titres
- Réglable depuis un **panneau Components V2** moderne (`/music dj`) ou depuis le **dashboard web** (*Vocal › Rôle DJ*, admins) — un sélecteur de rôle et un interrupteur par action ; les droits du DJ s'appliquent ensuite partout où la musique se pilote : commandes slash, panneaux du lecteur, lecteur du dashboard et Activité Discord

---

## 📣 Publication automatique — publiez vos annonces toutes seules

- Activez la **publication automatique** avec `/utilss autopublish` (un menu choisit les salons d'annonces, un bouton l'allume ou l'éteint, et **Enregistrer** garde le réglage) ou le dashboard
- Dès lors, chaque nouveau message posté dans un des **salons d'annonces** choisis est **publié automatiquement** vers les serveurs qui les suivent — fini d'appuyer sur *Publier* à la main
- Ne marche que dans les salons d'annonces, ignore ce qui est déjà publié, et reste tranquille quand il manque à iHorizon la permission **Gérer les messages**
- **Désactivé par défaut** : laissez-le éteint et rien n'est publié

---

## ✨ Petits ajouts

- **Couper l'assistant IA par serveur** — `/guildconfig ai-assistant disable` (Administrateur) empêche iHorizon de répondre aux mentions `@iHorizon` sur votre serveur ; `enable` le réactive. Activé par défaut
- **Nouveaux alias de commandes** — `+roleadd` et `+roledel` lancent désormais `/utils addrole` et `/utils delrole`, en plus des `+addrole` / `+delrole` existants
- **`/antispam`** est maintenant **une seule commande** — un panneau **Components V2** unique avec tout : les réglages anti-spam et les presets **plus les rôles de contournement et les salons ignorés**, au lieu des anciennes sous-commandes `manage` / `bypass-roles` / `ignore-channels`
- **AuthRestore** — le bouton **Vérifier** passe désormais par une page d'iHorizon avant Discord : l'écran d'autorisation de Discord est **toujours affiché**, et une vérification ne compte que dans le navigateur qui l'a lancée. Un lien copié ou fabriqué ne peut plus faire rejoindre un serveur à quelqu'un sans qu'il voie ce qu'il accepte. Les boutons déjà publiés continuent de marcher et passent au nouveau lien
- **`/invites inviter [membre]`** — une carte montrant **qui a invité ce membre** (avec le code d'invitation) et **toutes les personnes qu'il a invitées** (le total et les premiers noms de la liste) ; sans membre, vous vous regardez vous-même
- **`/custom avatar` et `/custom banner`** refusent désormais une image de plus de **10 Mo** avec un message clair, au lieu de laisser Discord rejeter l'envoi
- **Google Forms** — les réponses des **membres blacklistés** sont désormais rangées à part (une section repliée sous les dernières réponses sur le dashboard), au lieu d'être mélangées aux autres
- **`/utils emojis`** ne plante plus en clonant des emojis : la commande accuse désormais réception de l'interaction tout de suite, Discord ne répond plus *Unknown interaction* pendant l'ajout des emojis
- Le même correctif couvre les autres commandes lentes concernées — **`/utils vc`**, **`/utils nickrole`**, **`/utils vanity-generator`** et **`/utils renew`** accusent réception de l'interaction avant leur travail lent, supprimant le même risque d'erreur *Unknown interaction*
- **La musique reprend après un redémarrage du bot** — quand iHorizon lui-même redémarre (une mise à jour ou un plantage), il remet désormais la musique tout seul pour **chaque** session active, et plus seulement en 24/7 : le titre en cours à sa position, toute la file, le salon vocal, le volume et le mode de boucle reviennent
- **Le volume de la musique est mémorisé** — quand un gestionnaire règle `/music volume`, cela devient aussi le **volume par défaut** du serveur : chaque titre suivant démarre dessus au lieu de repartir de zéro. Un gestionnaire peut régler le défaut avec `/music volume` même quand rien ne joue (le niveau exact est gardé d'un redémarrage à l'autre). L'échelle de volume est désormais **perceptuelle** : `50 %` sonne environ deux fois moins fort au lieu de rester presque aussi fort, et les petits pourcentages sont vraiment bas (le nombre que tu règles et vois ne change pas)
- **Message de bienvenue des arrivées via le dashboard** — quand un membre est ajouté à un serveur via le login du dashboard d'iHorizon (l'option *rejoindre le serveur support*, OAuth2), le message de bienvenue indique qu'il **a rejoint via iHorizon (le dashboard)** au lieu d'*invité par Unknown*. Ces arrivées sont désormais **comptées** sous un inviteur virtuel **Dashboard** dans l'invite logger (visible dans `/invites`), et décomptées quand le membre part — comme un vrai inviteur
- **Trouver la bonne fonction** — demande à l'assistant iHorizon avec tes mots et il te pointe désormais la commande ou la page du dashboard exacte (*« quelle commande pour un message de règlement qui donne un rôle quand on accepte ? »* → `/rolebutton`). Une nouvelle page d'aide **Trouver la bonne fonction** liste ce que tu voudrais faire dans chaque module et la commande ou la page du dashboard qui le fait
- **Panneaux de tickets du dashboard — corrigés et plus clairs** — **Nouveau panneau** enregistre tout de suite un brouillon (il ne disparaît plus au rechargement), **Enregistrer** et **Envoyer** sont deux étapes bien distinctes (Envoyer reste bloqué tant que le panneau n'est pas enregistré, impossible de publier un panneau vide ou périmé), les questions ou placeholders vides sont signalés par un message précis au lieu d'un « Échec de l'enregistrement » générique, et créer/modifier/envoyer un panneau est clairement réservé aux administrateurs (les gestionnaires peuvent quand même les consulter)
- **La musique se met en pause quand iHorizon reste seul** — quand la dernière personne quitte son salon vocal, la musique se met en pause toute seule, et reprend dès que quelqu'un revient (une session 24/7 reste connectée, elle se contente de mettre en pause). Le dashboard web, l'Activité Discord et le bouton du panneau « en cours » reflètent désormais la pause/reprise en direct, y compris sur téléphone
- **`/help` complète les commandes** — en tapant dans `/help`, les commandes correspondantes sont suggérées au fil de la frappe, avec `/` pour les commandes slash et le préfixe de ton serveur pour les commandes préfixe
- **`/profil`** — en consultant votre propre profil, si vous n'avez pas encore de carte publique, une petite carte vous invite désormais à réclamer votre **carte de profil publique** à partager sur `discord.wf/@votrepseudo` (votre bio, vos liens et vos stats), à configurer sur le dashboard
- **État du déploiement (auto-hébergeurs)** — une nouvelle page **Réglages › Déploiement** (owners du bot) suit en direct le déploiement progressif d'iHorizon sur la branche production : l'état actuel, le commit de départ et d'arrivée, le nombre de shards redémarrés, la durée et les déploiements récents. Pour les auto-hébergeurs qui utilisent le watcher de déploiement optionnel
- **Déploiements à chaud sans redémarrage (auto-hébergeurs)** — quand le watcher de déploiement tourne depuis les sources (`IHORIZON_NO_BUNDLE=1`) et qu'un déploiement ne touche que du code « feuille » rechargeable (commandes, événements, fonctions, boutons et menus, langues), il est désormais appliqué **sur place, sans redémarrer les shards** — le code est remplacé à chaud et les commandes Discord sont resynchronisées si leur forme a changé. Tout le reste (code cœur/à état, une instance en bundle, un diff inconnu) passe toujours par le redémarrage progressif, et un shard qui ne peut pas appliquer l'échange y retombe. Les développeurs ont le même rechargement en direct en lançant `bun run dev` avec `IHORIZON_HOT=1`

---

## 🛡️ Vérification — repérez les comptes secondaires et les contournements de ban

- **`/verify`** : les membres appuient sur **Vérifier** dans un panneau, se connectent avec Discord sur la page de vérification d'iHorizon (verify.ihorizon.org) et reçoivent leur rôle. Un compte qui se vérifie depuis la même connexion qu'un autre compte du serveur est signalé comme **alt probable** ; depuis la même connexion qu'un compte **banni**, comme **contournement de ban**
- Vous choisissez la suite : le laisser entrer en le notant dans les logs, **le retenir pour le staff** (par défaut pour un alt : la carte de log a les boutons **Approuver**, **Expulser** et **Bannir**), l'expulser ou le bannir (par défaut pour un contournement de ban). Tout se règle sur une seule carte avec `/verify panel` (un menu choisit le réglage, chaque changement est enregistré tout de suite) ; ensuite `/verify pending`, `/verify approve`, `/verify info`, `/verify forget`, ou le module **Vérification** du dashboard
- **La vie privée d'abord** : votre adresse IP n'est **jamais enregistrée**. Seule une empreinte illisible de votre connexion est gardée, liée à un seul serveur (elle ne peut pas vous suivre d'un serveur à l'autre), un an au plus, puis effacée toute seule (vous pouvez choisir moins, à partir de 30 jours). Aucune empreinte de navigateur, aucune IP envoyée à un tiers. Tout est aussi effacé quand iHorizon quitte le serveur, et le staff peut effacer un membre avec `/verify forget`
- **Liée à l'AuthRestore** si vous le voulez : chaque membre qui se vérifie est aussi enregistré pour l'AuthRestore, et la page le prévient avant sa connexion. `/verify panel` et le dashboard préviennent quand l'AuthRestore n'est pas encore installée, et le dashboard montre combien de membres sont enregistrés
- **Si le rôle ne peut pas être donné** (il est au-dessus de celui d'iHorizon, il a des permissions de modération que chaque membre recevrait, ou Gérer les rôles manque), le log l'indique et explique comment corriger, avec un bouton **Approuver** pour le donner ensuite. `/verify panel` et le dashboard préviennent dès que vous choisissez un tel rôle
- **Un MP après la décision du staff** : un membre retenu est prévenu en MP quand le staff l'approuve, l'expulse ou le bannit (activé par défaut)
- **Un captcha contre les bots** : la page de vérification demande un hCaptcha avant de partir sur Discord, pour qu'aucun script ne puisse vérifier des comptes à la chaîne. iHorizon n'en garde rien et n'enregistre toujours pas ton adresse IP ; le captcha est servi par hCaptcha, sous sa propre politique de confidentialité, en lien sur la page
- **VPN, Tor et proxys** : une vérification à travers un VPN, Tor, un hébergeur ou iCloud Private Relay est refusée par défaut (la page demande de le couper), retenue pour le staff ou acceptée, au choix. Détection avec les serveurs de 23 VPN et 4 248 réseaux de VPN, d'hébergeurs (VPS, serveurs dédiés, clouds) et de passerelles d'entreprise, mis à jour chaque jour et consultés sur le serveur d'iHorizon : l'adresse n'est envoyée à aucun service. Ces connexions sont partagées par beaucoup de monde : elles ne servent jamais à signaler un alt
- **Tous les membres en attente de décision, au même endroit** : `/verify pending` liste les membres retenus (alts probables, contournements de ban, VPN, rôle qu'iHorizon n'a pas pu donner), du plus récent au plus ancien, et ouvre la carte de chacun avec **Approuver**, **Expulser** et **Bannir**. Le module **Vérification** du dashboard montre la même liste avec les chiffres des 30 derniers jours, et permet d'approuver, d'expulser ou de bannir depuis le web. Il retrouve aussi n'importe quel membre (résultat, comptes sur la même connexion, qui l'a approuvé, **Oublier**) et republie le message de vérification. Avant, un membre retenu n'était qu'une carte dans le salon de logs, et nulle part sans salon de logs
- **Retenu à cause d'un VPN ? Vous pouvez maintenant l'approuver** : un membre retenu pour un réseau partagé est gardé comme les autres, donc `/verify approve`, `/verify info` et `/verify forget` le trouvent
- **La page de vérification** : quand trop de monde se vérifie en même temps depuis la même connexion, elle demande d'attendre une minute au lieu d'afficher une erreur ; quand iHorizon tarde à répondre, elle dit que la vérification est envoyée et que le résultat arrive sur Discord, au lieu d'« indisponible ». Un autre site ne peut plus lancer une vérification à votre place, et les membres enregistrés pour l'AuthRestore au même moment sont tous gardés
- **Avertissements** : `/verify panel` prévient quand aucun salon de logs n'est réglé (personne n'est alerté quand quelqu'un est retenu) ou quand iHorizon ne peut pas y publier
- **Corrigé** : une décision vérifie tout avant le MP (un ban ou une expulsion qu'iHorizon ne peut pas faire n'est plus annoncé au membre) ; approuver quelqu'un qui est parti le dit au lieu de lui écrire « vous avez maintenant accès » ; `/verify approve` respecte la hiérarchie des rôles comme les boutons (rôle retiré compris), et les boutons suivent vos règles `/perm` comme les commandes ; une fois la décision prise, toutes les cartes du membre perdent leurs boutons et gardent leurs détails (réseau, comptes bannis, AuthRestore) ; la raison de l'expulsion ou du ban dit pourquoi (double compte, contournement de ban, VPN) ; un membre retenu qui part ou est banni n'est plus listé ; `/verify forget` ne laisse plus rien derrière lui ; le dashboard ne déplace le message de vérification que dans un salon où vous pouvez écrire

---

## 🚪 Serveur d'appel — laissez les membres bannis faire appel

- Choisissez un **serveur d'appel** depuis le dashboard (**Modération › Serveur d'appel**) : activez-le et choisissez un de vos serveurs où iHorizon est présent
- Dès lors, chaque membre qu'iHorizon bannit reçoit d'abord un **MP avec une invitation** vers ce serveur, envoyé juste avant le ban, pour qu'il puisse faire appel au lieu d'être exclu sans retour possible
- Ça marche pour **chaque ban qu'iHorizon pose sur votre serveur** — un `/ban`, un ban temporaire, une sanction d'avertissement, l'anti-spam, la protection, le honeypot, la vérification anti-alt, un compte trop récent, ou un ban depuis le dashboard
- **Désactivé par défaut** : laissez-le éteint et rien ne change — aucune invitation n'est envoyée

---

## 📊 Compteurs de membres — un panneau pour tous les compteurs

- **`/membercount`** ouvre un panneau au lieu de demander trois options : choisissez un compteur (membres, membres en ligne, bots, membres en vocal, boosts, rôles, salons), puis son salon vocal, ou appuyez sur **Créer le salon** et iHorizon crée un salon vocal verrouillé en haut du serveur. **Changer le nom** garde votre texte autour du nombre, **Désactiver** met un compteur en pause, **Retirer** l'oublie ; chaque changement est enregistré et affiché tout de suite, et la carte montre ce qu'affiche chaque salon en ce moment
- Un salon déjà utilisé par un autre compteur, ou qu'iHorizon ne peut pas renommer, est refusé avec les permissions à lui donner
- Les compteurs ne sont renommés que quand leur nombre change : Discord n'autorise que deux renommages par salon toutes les 10 minutes, et la mise à jour toutes les 5 minutes les utilisait tous, si bien qu'un changement de votre part pouvait attendre 10 minutes

---

## 🤖 Demandez à iHorizon — mentionnez le bot avec votre question

Mentionnez iHorizon au début d'un message suivi d'une question (`@iHorizon comment configurer le message de bienvenue ?`) et son assistant IA vous répond directement sous votre message, avec jusqu'à 3 liens vers ses sources et une note rappelant que la réponse vient d'une IA et peut contenir des erreurs. Ça marche sur les serveurs en anglais ou en français, et l'assistant répond dans la langue de la question. Chaque compte peut poser 200 questions par jour (partagées avec le dashboard) et 10 toutes les 30 minutes au maximum, une à la fois ; quand une limite est atteinte, le bot dit quand vous pourrez en reposer une. La mention reste un préfixe : `@iHorizon help` lance `help` comme avant, et une mention seule affiche toujours les infos du bot. Sur un serveur qui a son propre préfixe, tout ce qui est écrit après la mention est une question. Pour poser une autre question, répondez simplement à l'une de ses réponses, sans le mentionner à nouveau (chaque question est traitée seule : l'assistant ne se souvient pas de la précédente). Quand iHorizon rejoint un serveur en anglais ou en français, il explique comment lui poser une question juste après sa carte d'arrivée. Les questions et leurs réponses sont conservées 90 jours, lisibles par l'équipe d'iHorizon seulement, pour vérifier et améliorer l'assistant (demandez sur le serveur support pour faire supprimer les vôtres) ; les owners du bot les consultent dans le dashboard (Réglages › IA). La note sous chaque réponse et la carte d'arrivée le disent, avec un lien vers la politique de confidentialité.

Le même assistant est dans le **dashboard** (quand il est en anglais ou en français) : une bulle dans le coin en bas sur ordinateur, un onglet **Assistant** dans la barre du bas sur téléphone, ou `Ctrl+K` › *Demander à l'assistant IA*. La réponse s'écrit mot à mot, avec ses sources, et la bulle indique combien de questions il vous reste aujourd'hui. Sur **www.ihorizon.org** et dans la **documentation**, un bouton *Demander à l'assistant* fait la même chose sans compte : 50 questions par jour et par visiteur. Il connaît chaque page du dashboard, ses réglages et qui peut l'ouvrir : posez votre question depuis le dashboard, il vous dit d'abord quelle page ouvrir et quoi y régler, puis la commande. Il répond aussi sur [Wavyzon](https://wavyzon.ihorizon.org/docs/), le serveur audio d'iHorizon, et [HorizonDB](https://horizondb.ihorizon.org/docs/), sa base de données. Une nouvelle page de documentation vous guide aussi sans lui, [Où se règle chaque chose](https://bot.ihorizon.org/docs/fr/dashboard-guide/modules/) : chaque module, ce qu'on y règle, qui peut l'ouvrir et la commande équivalente. Il lit la documentation dans la langue de votre question : une question en français reçoit les pages françaises, avec les noms des boutons en français.

---

## 📚 Documentation — refaite, avec une recherche faite pour les commandes

La [documentation](https://bot.ihorizon.org/docs/fr/) a maintenant le design du site d'iHorizon, sur ordinateur comme sur téléphone, en clair ou en sombre. Chaque commande s'affiche comme dans Discord : son nom, puis ses options dans l'ordre où on les tape, pleines si elles sont obligatoires, en pointillé si elles sont facultatives. La recherche (touche `/` ou `Ctrl+K`) trouve une commande par son nom, sa forme préfixe ou un alias (`/ban`, `+gstart`…), et le bouton EN/FR vous laisse sur la même page. Un lien de la documentation collé dans Discord montre une image avec le titre de la page et ses commandes. Les adresses des pages n'ont pas changé, et une vingtaine de liens morts ont été réparés. Les exemples de réponses du bot, dans la documentation et sur l'accueil, sont exactement ce qu'iHorizon envoie aujourd'hui : des cartes au lieu des anciens embeds, le panneau de musique avec son bouton J'aime, `/help`, `/perm list`, les sauvegardes, les logs…

---

## 🫶 Dons — soutenir iHorizon

iHorizon est gratuit, sans palier payant, et tenu par des bénévoles. Une nouvelle page, [bot.ihorizon.org/donate](https://bot.ihorizon.org/donate), permet d'aider à payer ses serveurs et ses domaines par **PayPal**, **Revolut** ou en **crypto** (USDC sur Solana, Ethereum, Solana, Litecoin) : chaque monnaie a son QR code à scanner et un bouton pour copier l'adresse. Un don ne débloque rien : tout reste gratuit pour tout le monde. La page est dans le menu et le pied de page du site, avec les autres façons d'aider : voter sur Top.gg ou Botillon, la communauté, signaler un bug, le code. L'assistant d'iHorizon connaît aussi la page : demandez-lui comment donner de l'argent à iHorizon, il vous y envoie (et non vers `/economy pay`, qui donne des pièces à un membre).

---

## 🌐 Réseaux — tous les comptes d'iHorizon sur une page

iHorizon est sur **TikTok** : suivez [@iHorizonBot](https://www.tiktok.com/@ihorizonbot). Une nouvelle page, [bot.ihorizon.org/socials](https://bot.ihorizon.org/socials), réunit tous les comptes officiels : TikTok, YouTube et X, le serveur Discord support et celui de secours, le code sur GitLab et GitHub (avec leurs étoiles en direct), et les listes où voter pour le bot (Top.gg, Botillon, le répertoire d'applications de Discord). Elle est dans le pied de page du site et dans le menu *Plus* sur téléphone.

## 📥 Mes données — téléchargez tout ce qu'iHorizon garde sur vous

La nouvelle page **Paramètres › Mes données** du dashboard donne, une fois tous les 30 jours, un seul fichier (JSON) avec tout ce qu'iHorizon garde sur votre compte Discord : profil, anciens pseudos, carte publique, XP, économie, invitations, avertissements et statistiques sur chacun de vos serveurs, vérification, AuthRestore, playlists, rappels, liste des sauvegardes, vos commandes des 90 derniers jours, vos questions à l'assistant IA et vos signalements de bugs. Elle dit aussi ce qui n'y est pas et comment corriger ou effacer. Vos jetons Discord et les données des autres n'y sont jamais. La page reste ouverte à tous, quel que soit le mode d'accès du dashboard. Les owners du bot peuvent exporter n'importe quel compte pour répondre à une demande envoyée à appeal@ihorizon.org.

---

## 🎉 Giveaways — choisissez leur apparence, envoyez votre image

Avec **`/gw config`** (administrateurs) ou le dashboard (**Communauté › Apparence des giveaways**, avec un aperçu en direct), choisissez comment s'affichent les giveaways de votre serveur : l'**embed d'iHorizon** (comme avant, par défaut), **vos propres embeds**, un pendant le giveaway et un une fois terminé, avec des variables (`{prize}`, `{winners}`, `{entryCount}`, `{endsIn}`, `{hostMention}`…), ou la nouvelle **carte d'iHorizon**, avec l'image en grand et les boutons à l'intérieur. Un changement s'applique aux giveaways lancés ensuite.

Dans le panneau `/gw go` (aussi `+giveaway`), l'image du giveaway se donne par son lien **ou en envoyant un fichier** (PNG, JPEG, GIF ou WebP, 8 Mo maximum), et se retire depuis le menu. Elle reste affichée jusqu'à la fin du giveaway et après. Et si un réglage manque ou n'est pas valide au lancement, un bouton **Revenir à l'édition**, valable 10 minutes, rouvre le panneau avec tout ce que vous aviez réglé.

---

## ℹ️ `/about` et `/shards` — le bot en une carte, chaque shard sur sa page

`/botinfo`, `/status`, `/ping`, `/invite` et `+updates` ne font plus qu'une commande, **`/about`** : une carte à quatre onglets. **Aperçu** : les serveurs, membres et salons de tous les shards, le nombre de shards et celui de votre serveur, quand et par qui le bot a été créé. **Système** : qui héberge le bot et où, en lien Google Maps (en auto-hébergement, avec `HOSTER_NAME`, `HOSTER_LOCATION`, `HOSTER_URL` et `HOSTER_LOCATION_URL` dans le `.env`), puis processeur, mémoire, système d'exploitation avec son noyau, démarrage de la machine et du bot, version. **Latence** : la passerelle Discord, puis Discord, Cloudflare, Google et le site d'iHorizon, tous mesurés en même temps à la première ouverture de l'onglet puis gardés pendant que vous parcourez les autres, avec la moyenne de tous (passerelle comprise) et un bouton **Mesurer à nouveau**. **Mises à jour** : version, commit et branche, les liens GitLab, releases et commit, le bouton de la newsletter, et le changelog en PDF, envoyé seulement à qui le demande. Les boutons d'invitation, du dashboard, de la documentation et du support restent sur chaque onglet. Les anciens noms en commande textuelle marchent toujours et ouvrent l'onglet correspondant : `+ping` ou `+speed` la latence, `+status` le système, `+updates` ou `+changes` les mises à jour, `+botinfo` ou `+invite` l'aperçu.

**`/shards`** (aussi `+shard`) est nouvelle et ouverte à tous : une première page avec l'image de tous les shards et les totaux, puis une page par shard avec son état, son ping, ses serveurs et leur part du total, ses membres, ses salons, ses connexions vocales, sa mémoire et son uptime ; le shard de votre serveur est signalé. Elle remplace `+shardinfo`, réservée à l'équipe d'iHorizon (qui y retrouve ses diagnostics).

---

## 📖 `/help` — une nouvelle carte d'aide

`/help` est refait avec les nouveaux composants de Discord. L'accueil montre la bannière d'iHorizon dans la langue de votre serveur, le nombre de catégories et de commandes, qui a créé le bot, comment changer sa langue, les menus des catégories, et des boutons pour chercher une commande sur le site, ouvrir le dashboard, la documentation et le serveur support. Une catégorie liste ses commandes 6 par page, toutes de la même façon : la commande (un clic remplit la commande slash), ce qu'elle fait, puis sa forme préfixe et son cadenas ; **Détails** affiche la description, l'usage (avec ce que signifient `[...]` et `<...>`), la permission et les alias d'une commande, à vous seul. `/help command-name` utilise la même carte. Les commandes qui ne font que regrouper des sous-commandes (comme `/honeypot`) ne sont plus listées seules.

---

## 🤝 Rôle de soutien — le statut, le tag du serveur, les deux, ou l'un des deux

Le rôle de soutien (`/support`, ou le module **Rôle de soutien** du dashboard) demandait le statut personnalisé **ou** le tag du serveur, un seul à la fois. Deux nouveaux choix : **les deux** (le mot-clé dans le statut **et** le tag du serveur) et **l'un des deux** (un seul suffit). Le statut personnalisé est aussi lu où qu'il soit : un membre qui joue à un jeu ne perd plus le rôle parce que le jeu passait en premier. Le régler donne maintenant le rôle tout de suite aux membres en ligne qui remplissent déjà la condition (avant, il fallait attendre leur prochain changement de statut), et un correctif le fait enfin marcher : le bot croyait presque chaque rôle au-dessus du sien et ne donnait rien. `/support` répond avec une carte claire : la condition, le mot-clé cherché (ou votre code d'invitation personnalisé), le rôle, et un avertissement quand rien ne peut correspondre (mode statut sans mot-clé ni invitation personnalisée).

---

## 🍯 Honeypot — nouveau message piège, avec le nombre de prises

Le message du salon piège est refait avec les nouveaux composants de Discord : une carte d'avertissement claire avec l'image du pot de miel et, dessous, un bouton qui affiche **le nombre de comptes sanctionnés par le piège** (expulsions et bannissements réussis : un membre qu'iHorizon ne peut pas sanctionner, comme votre staff, n'est jamais compté). Cliquez dessus pour voir quand a eu lieu la dernière prise. Le compteur se met à jour tout seul après chaque prise ; un piège posté avant cette mise à jour prend le nouveau style à sa prochaine prise, ou quand vous le renvoyez avec `/honeypot config`. Le fonctionnement du piège ne change pas.

---

## ✉️ E-mails au propriétaire — un design HTML propre

Les e-mails qu'iHorizon envoie à son propriétaire (bot en ligne, ajouté à un serveur, retiré d'un serveur) sont refaits : une carte soignée avec l'icône du serveur, ses infos en lignes claires (ID, membres, propriétaire, langue, URL personnalisée, date, shard), un bouton vers l'invitation quand il y en a une, un mode clair et sombre, et une version texte pour les messageries qui n'affichent pas le HTML. Le nom d'un serveur est toujours affiché comme du texte, jamais comme du HTML.

---

## 📝 Google Forms — candidatures : accepter ou refuser

Un formulaire Google lié peut maintenant servir de **candidatures** : à activer pour chaque formulaire dans le dashboard. Chaque réponse arrive en carte avec les boutons **Accepter** et **Refuser**, pour le **rôle examinateurs** du formulaire, les administrateurs et l'owner. Le rôle n'est donné **qu'à l'acceptation** ; un refus peut donner un **rôle « refusé »** à la place, ou rien. Le candidat reçoit un **message privé** avec la décision et, en cas de refus, la raison écrite (facultative, et le message peut être désactivé). La carte affiche ensuite qui a décidé et quand, à la place des boutons. Dans le dashboard, les dernières réponses montrent l'état de chaque candidature (en attente, acceptée ou refusée, par qui, avec la raison), et on peut aussi les accepter ou les refuser de là. Les formulaires sans candidatures marchent comme avant : le rôle est donné tout de suite.

**Liste noire** : chaque formulaire a aussi sa propre liste noire (des membres, ou l'ID d'utilisateur de quelqu'un qui n'est pas sur le serveur, 200 au plus), et la blacklist du serveur et la blacklist globale d'iHorizon comptent aussi. La candidature d'une personne de l'une de ces listes est **refusée tout de suite** : la carte arrive déjà décidée et indique au staff quelle liste correspond, les rôles « refusé » sont donnés et le message de refus habituel part sans aucune raison (le candidat n'apprend jamais l'existence de la liste noire). Sans candidatures, la carte est quand même publiée mais aucun rôle n'est donné. Les réponses de test ne sont jamais refusées.

---

## 💎 Messages de boost — remerciez vos boosters

Un nouveau **message de boost**, réglé avec **`/guildconfig set boost-message`** (administrateurs) ou le nouveau module **Messages de boost** du dashboard : quand un membre **booste** le serveur, ou **arrête de le booster**, iHorizon poste un message dans le salon choisi, l'envoie en message privé, ou les deux. Écrivez votre texte (markdown, emojis du serveur, variables du membre plus `{boostCount}` et `{boostTier}`) ou gardez le texte par défaut traduit, ajoutez un **embed enregistré avec `/embed`**, ou envoyez l'embed seul. Le boost et la fin de boost ont chacun leurs réglages, un bouton **Envoyer un test** permet de les essayer, et le dashboard montre un aperçu Discord en direct. Seul le membre est mentionné.

---

## 📣 Notifier — Kick, Bluesky, Mastodon, et un salon par compte

Le notifier suit trois nouvelles plateformes : **Kick** (un message quand le streamer lance son live, comme Twitch), **Bluesky** et **Mastodon** (un message à chaque nouveau post — pas les réponses, reposts ni partages). Ajoutez-les avec `/notifier add` ou depuis le dashboard : collez un lien, un `@pseudo` ou un ID, et iHorizon enregistre le bon compte (un compte Bluesky est gardé par son identifiant permanent : il reste suivi s'il change de pseudo).

Chaque compte suivi peut maintenant publier dans **son propre salon** : choisissez-le dans le dashboard, à côté du compte, ou avec la nouvelle option `channel` de `/notifier add`. Les comptes sans salon publient dans le salon par défaut, comme avant.

---

## 📜 Transcripts — messages supprimés, et tous les transcripts dans le dashboard

Les messages supprimés avec **`/clear`** (ou les outils de salon du dashboard) sont désormais gardés en transcript eux aussi : l'entrée du clear dans `ihorizon-logs` reçoit un bouton **📜 Transcript** qui les ouvre sur **transcript.ihorizon.org**, comme le transcript d'un ticket. Seuls le modérateur qui a fait le clear, les gestionnaires du serveur et l'équipe d'iHorizon peuvent le lire, jamais les auteurs des messages supprimés.

Le dashboard a un nouveau module **Transcripts** (Tickets & support) : tous les transcripts du serveur, tickets et clears, du plus récent au plus ancien, avec qui l'a ouvert ou a fait le clear, quand, et un bouton **Ouvrir**.

---

## 💜 Musique — bouton Love et `/music playlist`

Le panneau du titre en cours a un cœur **Love** : un clic ajoute le titre à vos titres likés (s'il l'est déjà, un bouton **Retirer** est proposé pendant une minute). **`/music playlist`** ouvre votre bibliothèque dans Discord : vos titres likés et vos playlists, un menu pour en ouvrir une, 10 titres par page, et **Lire** — la même bibliothèque que le lecteur du dashboard. Le cœur, le cœur brisé et l'icône de playlist sont des icônes propres à iHorizon, dans le style des boutons du lecteur.

---

## 🖥️ Dashboard — un seul éditeur de message partout, et plus

- **Cartes publiques** (`discord.wf/@pseudo`) : un écran de chargement sobre sur le fond sombre de la carte, avec le logo d'iHorizon (sans le cadre gris qu'il avait) et une fine barre, au lieu d'un logo qui tournait et pulsait sur une page claire
- Chaque long champ de message (messages de bienvenue, de départ et en MP, messages de boost, passage de niveau, tags, messages épinglés, embeds, notifier, suggestions, messages envoyés dans un salon…) a maintenant les mêmes outils : la barre de mise en forme, les variables, un lien de salon et un **sélecteur d'emojis** à deux onglets, les **emojis du serveur** et **ceux de Discord** (1 898, cherchables par nom)
- **Les rôles qu'iHorizon ne peut pas donner sont grisés**, avec la raison (au-dessus du sien, géré par une intégration, Gérer les rôles manquante), partout où il en donne un : rôles d'arrivée, vérification, niveaux, boutique, rôles à réaction, menus de rôles, Google Forms, rôle de soutien, rôles temporaires. Un rôle avec des permissions sensibles (Administrateur, Bannir des membres…) est signalé, avec ce que chacun recevrait, et refusé pour la vérification. Les rôles enregistrés avant sont vérifiés aussi
- Le **mode nuit** a son propre module (groupe Protection)
- **Notes de version** (owners du bot, auto-hébergement compris) : **Réglages › Notes de version** suit en direct les MP que le bot envoie à chaque propriétaire de serveur après une mise à jour : avancement, temps restant, MP envoyés, fermés ou à réessayer, propriétaires désabonnés, derniers MP et envois précédents
- **Profil du bot** : changez le nom du bot sur votre serveur depuis la même page que sa bio, sa bannière et son avatar
- **Confessions** : l'apparence du panneau (texte du bouton, emoji, couleur, embed) se règle avec un aperçu en direct, et les administrateurs voient qui a écrit chaque confession
- **Message de passage de niveau** : ses variables s'affichent en pastilles cliquables
- **Infos serveur** : un bot sans avatar affiche l'avatar par défaut de Discord au lieu d'un vide
- **Lecteur musical** : le son silencieux qui donne à la page ses touches multimédia ne joue que quand le bot joue, plus à chaque clic sur la page
- Les paroles du lecteur ne sautent plus un instant à la ligne précédente, et la page d'une playlist partagée affiche de nouveau l'avatar de son propriétaire

---

## 🛡️ AuthRestore — des cartes à la place des embeds

- **`/authrestore get`** tient en une carte à trois onglets : **Aperçu** (rôle, membres vérifiés et combien sont sur le serveur, utilisations de la clé, création, dernière vérification), **Membres** (8 par page, avec leur langue et la date de leur vérification) et **Statistiques**, une nouvelle image faite pour elle : quatre chiffres avec leur contexte (dernière vérification, évolution par rapport aux 30 jours d'avant, part des membres présents sur le serveur), les vérifications des 30 derniers jours sur une courbe lisse qui ne passe jamais sous zéro, les langues avec leur part et les dernières vérifications, datées dans la langue du serveur (un chiffre apparaissait deux fois)
- **`/authrestore force-join`**, **`/authrestore roles`** et la confirmation de **`/authrestore set`** deviennent aussi des cartes, avec leurs propres emojis ; la clé s'affiche en spoiler
- **Corrigé** : le bouton **Vérifier** n'efface plus le message sur lequel il est posé : une carte Components V2 ne gardait que le bouton, et les autres boutons étaient retirés. `/authrestore delete` et le dashboard ne retirent ou ne remettent que ce bouton

---

## 🤫 Confessions — un seul panneau pour tout

`/confession channel`, `/confession config`, `/confession thread` et `/confession cooldown` sont remplacées par **`/confession panel`** (administrateurs) : une seule carte pour publier le panneau dans un salon, activer ou couper les confessions et les fils, régler le délai, et **personnaliser le panneau** : texte, emoji (unicode ou du serveur) et couleur du bouton (bleu, gris, vert, rouge), et un **embed enregistré avec `/embed`** affiché à la place de la carte d'iHorizon, grâce à son code. Chaque changement (bouton, embed, délai, fils, activation) met à jour le panneau publié tout de suite, et la carte montre un aperçu du bouton. `/confession delete`, `ban` et `unban` ne changent pas.

- **Un nouveau look** : le panneau, chaque confession et chaque réponse anonyme sont maintenant des cartes Components V2, avec leurs propres emojis. Le panneau explique à quel point les confessions sont anonymes (et que l'équipe voit l'auteur si les logs de confessions sont activés), affiche le délai et les fils, et grise son bouton quand les confessions sont coupées. Le bouton prend une enveloppe si aucun emoji n'est choisi
- **Les confessions telles qu'écrites** : le texte s'affiche dans une citation, sans mise en forme, et une mention reste écrite telle quelle au lieu de devenir un nom. Une confession signée montre la mention et l'avatar de son auteur
- **Corrigé** : sur un serveur dont la liste des confessions était enregistrée sous une ancienne forme, une nouvelle confession était publiée mais jamais enregistrée : le panneau ne revenait plus en dessous, et **Répondre anonymement**, `/confession delete` et `/confession ban` ne marchaient pas. La liste est réparée à la confession suivante, et répondre à une confession inconnue le dit au lieu de ne rien faire

---

## 🇺🇦 iHorizon parle ukrainien

L'ukrainien devient une langue à part entière d'iHorizon : choisissez **Українська** avec `/setlang`. Chaque réponse, carte, menu et log est traduit, les commandes slash ont leurs descriptions en ukrainien dans une application Discord en ukrainien, et le dashboard a lui aussi sa version ukrainienne. Un serveur dont la région Discord est ukrainienne démarre en ukrainien. Le menu des langues affiche désormais chaque langue dans son propre nom (Français, Deutsch, 日本語…).

---

## ⚠️ Modération — un vrai système d'avertissements

Les avertissements fonctionnent enfin comme dans les grands bots de modération. **`/mod warnconfig`** (administrateurs) règle des **sanctions automatiques** : 3 avertissements et c'est une exclusion d'une heure, 5 une expulsion, 7 un bannissement — les seuils que vous voulez, jusqu'à 10. Les avertissements peuvent **expirer** après un nombre de jours : ils restent dans l'historique mais ne comptent plus. Chaque avertissement peut porter une **note privée du staff**, visible dans `/mod warnlist`, les logs et le dashboard, jamais par le membre. Le membre averti reçoit une carte claire en message privé avec la raison et son nombre d'avertissements actifs. On ne peut plus s'avertir soi-même, avertir un bot ou quelqu'un au-dessus de soi. Tous les avertissements comptent, y compris les automatiques (anti-spam, exclusions…).

Les mêmes réglages sont dans le dashboard, dans un nouveau module **Avertissements**, et le module **Sanctions** montre les notes, les avertissements expirés et la sanction déclenchée par un avertissement.

Toutes les commandes `/mod` répondent désormais par une **carte Components V2** : warn, warnlist, warnconfig, clearwarn, clear-all-warns, tempmute, unmute, unmuteall, unban, tempban, temprole, clear, lock, unlock, lock-all et unlock-all rejoignent ban, kick, baninfo, banlist et mutelist.

---

## 🎫 Tickets — les transcripts sur le web

Quand un ticket est fermé ou supprimé, son transcript est désormais aussi conservé sur **transcript.ihorizon.org** : un bouton (📜 Transcript) accompagne le message de fermeture, le log du ticket, le MP à son auteur et `/ticket transcript` (qui enregistre aussi le ticket tel quel). La page montre toute la conversation comme dans Discord — messages, réponses, embeds, images et fichiers, badges staff et auteur — avec les personnes du ticket, une recherche et un bouton impression/PDF. Elle s'ouvre après connexion avec Discord sur le dashboard, et seulement pour les personnes du ticket, son staff et les gestionnaires du serveur. Le fichier HTML reste joint comme avant, et le transcript envoyé en message privé devient une carte (serveur, ticket, date, fichier et bouton). Les transcripts sont effacés quand iHorizon quitte le serveur.

---

## 💾 Backups — entièrement refaites

`/backup` passe en **panneaux Components V2** avec un jeu d'emojis dédié. **Choisissez ce qui entre dans une backup, et ce qui en ressort** : paramètres du serveur, rôles, salons, permissions des salons, emojis, autocollants, bannissements, règles AutoMod, événements, messages et membres. Une restauration n'efface que ce que vous avez sélectionné.

**`/backup schedule`** (propriétaire du serveur) sauvegarde un serveur automatiquement, de tous les jours à tous les ans. Les 5 dernières backups automatiques de chaque serveur sont conservées. Chaque utilisateur peut détenir **20 backups** au maximum.

Les backups enregistrent aussi les autocollants, les règles AutoMod, les événements, l'ordre, les icônes et les dégradés des rôles, les forums et leurs tags, les permissions par membre, les salons communautaires, l'écran d'accueil et plus encore. Les restaurations ne perdent plus les permissions des salons, ne transforment plus les forums en salons texte, ne peuvent plus rester bloquées et se terminent par un rapport par catégorie.

L'option `save-message` de `/backup create` est remplacée par le panneau.

---

## 🎶 Musique — un lecteur en direct

`/music play` et `/music nowplaying` répondent désormais avec le même **lecteur en direct en Components V2** : une carte de lecteur compacte (pochette floutée en fond, pochette, titre, artiste et barre de progression avec le temps écoulé et la durée, en JetBrains Mono), le salon vocal, qui a demandé le morceau, ce qui vient ensuite, le volume, le mode de boucle et la taille de la file, la plateforme d'où vient le morceau et un bouton **Ouvrir**. **Pause/Reprendre**, **Passer**, **Boucle**, **Paroles** et **Arrêter** fonctionnent directement depuis le panneau pour les auditeurs du salon vocal du bot, et chaque action est annoncée dans le salon.

Le panneau suit la file tout seul (nouvelle pochette, nouvelles couleurs et nouvelle carte à chaque changement de morceau) : le message « en cours de lecture » séparé disparaît, et `/music play` ajoute une note quand votre morceau a été mis en file derrière un autre. Un seul panneau en direct par serveur : en ouvrir un nouveau fige le précédent. Les boutons du lecteur ont de nouveaux emojis.

---

## 🎶 Musique — des transitions fluides, pour de vrai

Le fondu annoncé avec le nouveau backend musical a maintenant vraiment lieu : le morceau suivant de la file monte pendant les 3 dernières secondes du morceau en cours, sans silence entre les deux. Les morceaux très courts et les diffusions en direct s'enchaînent sans blanc.

---

## 🎶 Musique — un nouveau `/music queue`

`/music queue` est redessiné en panneau moderne : le morceau en cours avec sa pochette et sa position, puis les morceaux à venir, dix par page, avec leur artiste, leur durée et qui les a demandés, ainsi que le nombre de morceaux, le temps restant et le mode de boucle. Tout le monde peut le parcourir ; les auditeurs du salon vocal du bot peuvent aussi **mélanger** la file ou **passer directement** à n'importe quel morceau depuis un menu.

---

## 🎤 Musique — des paroles qui marchent, et des suggestions de morceaux

- Les paroles s'affichent de nouveau partout (`/music lyrics`, le bouton **Paroles** du lecteur, `/music trackinfo`) : elles viennent maintenant de lyrics.ovh via le backend musical, et sont mémorisées par chanson pour s'afficher instantanément la fois suivante.
- **Paroles synchronisées** dans le lecteur du dashboard : quand le serveur musical a des paroles minutées (LRCLIB), la ligne chantée se remplit et brille au rythme du titre, les autres s'estompent autour, et les paroles défilent toutes seules ; sur ordinateur, elles prennent tout le lecteur (dans l'esprit de Radiant Lyrics de meowarex).
- `/music play` et `/music lyrics` **proposent des morceaux pendant la saisie** (« Titre - Artiste (3:20) », depuis Deezer, puis SoundCloud) ; en choisir un lance, ou affiche les paroles de, cette chanson précise. Un lien collé est gardé tel quel.
- `/music trackinfo` fonctionne de nouveau : il accepte un titre facultatif (vide : le morceau en cours) et affiche une carte avec la pochette, la durée, la source et les paroles.

---

## 🎚️ Musique — les skips passent en fondu

`/music skip`, le bouton skip du panneau de lecture et les sauts depuis le panneau de file font maintenant un fondu de 3 s vers le morceau suivant sur un nœud Wavyzon, au lieu de couper. Le nouveau morceau démarre tout de suite ; il est annoncé à la fin du fondu. Les autres nœuds, un lecteur en pause et les dernières secondes d'un morceau gardent le skip classique.

---

## 🎛️ Musique — des configs Equalizer APO par serveur

`/music apo` ouvre un panneau où les administrateurs et propriétaires du serveur gardent jusqu'à **5 configurations Equalizer APO** (fichiers `.txt` de 15 Kio et 50 lignes de commandes maximum : profils AutoEQ de casques, exports REW, EQ paramétrique ou graphique, convolution et reverb). Chaque config peut être ajoutée, renommée, remplacée, supprimée et **gelée** : une config gelée reste applicable mais ne peut plus être modifiée ni supprimée, jusqu'à ce que la personne qui l'a gelée, un propriétaire du serveur ou du bot la dégèle. Une config est **appliquée par défaut** à tout ce que joue le serveur, tout de suite et pour chaque morceau suivant, et le module entier peut être désactivé. Le nœud musical vérifie chaque fichier avant l'enregistrement et les lignes ignorées sont listées. Un fichier joint à `/music apo` est ajouté comme nouvelle config. Les mêmes configs, avec les mêmes règles, se gèrent aussi depuis le dashboard (module **Equalizer APO**, administrateurs). Nécessite Wavyzon avec son plugin `apo`.

---

## 📜 Musique — un nouvel historique musical

`/music history` est refait en carte **Components V2**, aux couleurs de la dernière pochette : ce que le serveur a écouté ces 30 derniers jours, le nombre de morceaux et le temps d'écoute, l'artiste le plus écouté et qui a fait le plus de demandes, une mosaïque des dernières pochettes, puis cinq morceaux par page avec leur pochette, leur lien, leur durée, leur source, qui l'a demandé et quand (dans le fuseau horaire de chacun). **Exporter** envoie l'historique complet en fichier texte, visible par toi seul. **Vider** demande maintenant la permission Gérer le serveur et une confirmation ; les autres personnes qui cliquent sur les boutons savent pourquoi rien ne se passe.

---

## 💜 Musique — vos playlists et titres likés

Chacun a désormais sa **bibliothèque musicale** dans le lecteur du dashboard : **likez** un titre avec le cœur (jusqu'à 5 000 titres likés) et gardez jusqu'à **20 playlists** de **10 000 titres** chacune. Créez une playlist vide ou avec le titre en cours et la file, ajoutez-y n'importe quel titre de la file ou de vos titres likés, renommez-la, réordonnez-la, retirez des titres, et **lancez ou mélangez** une playlist ou vos titres likés dans votre salon vocal en un clic. Les titres sont gardés prêts à jouer : même une playlist de 10 000 titres démarre aussitôt, et une longue playlist s'ouvre page par page (dans le lecteur, `/music playlist` et sa page publique) au lieu de tout charger. Votre bibliothèque n'appartient qu'à vous et vous suit sur tous les serveurs ; la modifier n'apparaît jamais dans le journal d'activité d'un serveur.

**Importez** une playlist ou un album TIDAL, Spotify, Apple Music, Deezer, YouTube ou SoundCloud depuis son lien dans une nouvelle playlist (10 000 titres au plus), et **partagez** n'importe laquelle de vos playlists avec un lien public sur `music.ihorizon.org/playlist/…` : une page avec sa pochette, son propriétaire et ses titres, son propre aperçu sur Discord, et un bouton **Ajouter à ma bibliothèque** qui la copie dans la bibliothèque du visiteur. Le partage est désactivé tant que vous ne l'activez pas pour une playlist, et le lien cesse de marcher dès que vous le retirez. `/music play` accepte aussi ces liens : collez-en un et toute la playlist partagée se lance aussitôt.

---

## 🔄 Musique — le serveur musical peut redémarrer

Quand le serveur musical (Wavyzon / Lavalink) redémarre ou perd la connexion, la musique **reprend toute seule là où elle en était** : le bot reprend sa session, ou à défaut remet chaque lecteur en place (titre, position, volume, pause, filtres, Equalizer APO). Pendant ce temps, les commandes de musique, le panneau du lecteur et le dashboard disent que le serveur musical redémarre au lieu de « nothing is playing » ou d'une erreur ; arrêter, mélanger, répéter et vider la file restent possibles. Le bot retente la connexion toutes les 5 secondes au lieu de 50.

---

## 🎧 Musique — qui contrôle le lecteur

Fini le salon vocal où n'importe qui coupe la musique des autres : chacun contrôle **ses** morceaux, et les gestionnaires gardent la main sur tout.

| Action | Tout le monde dans le salon vocal | La personne qui a demandé le morceau en cours | Gestionnaires* |
| --- | :---: | :---: | :---: |
| Ajouter un morceau | ✅ | ✅ | ✅ |
| Retirer ses propres morceaux de la file | ✅ | ✅ | ✅ |
| `/music clear-queue` | ses morceaux seulement | ses morceaux seulement | toute la file |
| Pause, reprise, passer, volume | ❌ | ✅ | ✅ |
| Précédent, mélanger, répéter, arrêter | ❌ | ❌ | ✅ |
| Passer directement à un morceau, retirer celui d'un autre | ❌ | ❌ | ✅ |

\* Propriétaire du serveur, permission **Administrateur** ou **Gérer le serveur**, ou owner d'iHorizon.

Seul avec iHorizon dans le salon, vous contrôlez tout ; si la personne qui a demandé le morceau en cours a quitté le salon, n'importe quel auditeur peut le mettre en pause, le passer ou régler le volume. Les mêmes règles valent pour les commandes `/music`, les boutons des panneaux de lecture et de file, le lecteur du dashboard et l'Activité Discord, qui grisent ce que vous ne pouvez pas faire.

---

## 🧰 Utilitaires — de nouvelles cartes partout

Toutes les commandes utilitaires répondent avec une carte **Components V2** au lieu d'un embed : un titre clair avec un emoji du pack du bot, une information par ligne, des dates affichées dans le fuseau horaire de chacun, le nom du bot du serveur en signature discrète, et des couleurs qui disent ce qui s'est passé (vert quand c'est fait, rouge pour une action destructive, orange quand quelque chose a échoué). `/userinfo`, `/serverinfo`, `/avatar`, `/banner`, `/inviteinfo` (une seule carte maintenant, avec l'auteur de l'invitation et son expiration), `/serverpic`, `/where`, `/vc` et `/snipe` ont des cartes plus riches ; les listes (`/allbots`, `/admin-users`, `/admin-roles`, `/allwebhooks`, `/role-members`, `/prevnames`, `/leashlist`, `/locknamelist`) se feuillettent avec Précédent / Suivant, réservés à l'auteur ; les actions de masse (`/massiverole`, `/nickrole`, `/massmove`, `/bringall`, `/derank`, `/unbanall`) montrent ce qu'elles ont fait et ce qui a échoué ; les panneaux media-only, nick-kicker et rôles autorisés gardent leurs menus dans la carte. Corrigé au passage : `/vc` comptait les membres en sourdine comme muets, `/locknamelist` affichait de mauvaises dates, `/util move` tentait de déplacer des membres absents des salons vocaux, `/admin-users` peut vraiment masquer les bots, et `/prevnames` ne propose plus que d'effacer votre propre historique.

Les mêmes cartes arrivent dans la **modération**, le **fun** et le **gestionnaire d'invitations**. `/ban` et `/kick` disent qui a été sanctionné, par qui et pourquoi ; `/baninfo` affiche la vraie date du ban (ou indique qu'elle est inconnue) ; `/banlist`, `/mutelist` et `/warnlist` se feuillettent, avec les exclusions temporaires et les avertissements datés dans ton fuseau horaire ; `/unwarn` et `/rolepanel` montrent ce qui a changé. Les photos d'animaux partagent une même carte, les résultats aléatoires (`/dice`, `/heads-tails`, `/number`, `/gay`, `/rate`…) affichent une barre de score, `/love`, `/tweet`, `/youtube` et `/catsay` gardent leurs images dans la carte, et `/poll` récolte toujours ses réactions. `/invites` détaille les invitations normales, les départs, le bonus et qui a invité le membre ; `/leaderboard` se feuillette et affiche ton propre rang. Corrigé au passage : `/kick` n'annonce plus une expulsion qui a échoué.

---

## 📊 Stats — entièrement refaites

`/stats` répond avec une carte **Components V2** : quelques phrases sur ce qui ressort (quand tu es le plus actif, cette semaine par rapport à la précédente, ton salon favori, ta série de jours, qui mène), une nouvelle image, et un menu pour changer de vue sans relancer la commande. Les images sont redessinées de zéro : de grands chiffres avec leur tendance par rapport à la semaine passée, un graphique quotidien (les messages en barres, le vocal en courbe) et une **carte de chaleur jour × heure** qui montre quand le serveur, un membre ou un salon est vraiment actif, avec le pic entouré. Les messages sont toujours en bleu et le vocal toujours en corail. Les heures suivent le fuseau du serveur (déduit de sa langue), et les dates et jours sont écrits dans la langue du serveur.

- `/stats ustats` : messages, temps en vocal, jours actifs et série en cours, classement sur le serveur, salons texte et vocaux favoris ; la vue **Rythme** ajoute la longueur moyenne des messages, les sessions vocales, la plus longue session et la meilleure série.
- `/stats gstats` : messages, vocal, membres actifs et heure de pointe, meilleurs membres en messages et en vocal ; vues **Rythme** et **Salons**.
- `/stats channel-stats` : un salon texte ou vocal, avec ses membres et son rythme.
- `/stats compare` : deux membres face à face sur six critères, avec leurs deux courbes quotidiennes.
- `/stats top-messages` / `/stats top-voice` : un classement avec avatars sur 24 heures, 7 ou 30 jours (jusqu'à 15 membres).

Corrigé au passage : les chiffres sur 30 jours étaient étiquetés « 14d », et le graphique d'activité pouvait être coupé par le pied de page.

---

## 🖥️ Dashboard — les changements s'appliquent tout de suite

Les réglages enregistrés sur le dashboard sont maintenant appliqués immédiatement par le bot, avec les mêmes vérifications que les commandes correspondantes : H24/7, la bio de langue du serveur, le nom et l'avatar du bot, les compteurs de membres, les messages épinglés (sticky), les rôles-réactions (boutons et menus déroulants), le piège honeypot, le panneau de confessions, les bans et rôles temporaires, l'arrivée et le départ du TTS et le bouton de vérification AuthRestore. Un changement refusé par le bot est annulé et signalé. L'historique musical garde désormais la pochette de chaque morceau pour le dashboard.

---

## 🎟️ Tickets — des panneaux simples ou avancés

`/ticket panel` a désormais un mode. **Simple** : un bouton ouvre un ticket, sans options ni questions ; l'embed est facultatif et un texte par défaut traduit est utilisé. **Avancé** : le menu déroulant avec options et formulaires, comme avant. Les nouveaux panneaux démarrent en mode simple, les existants restent avancés, et les réglages propres au mode avancé sont masqués en mode simple. `/ticket set-here` est supprimé (le mode simple le remplace) ; les panneaux déjà publiés continuent de fonctionner.

---

## 🔐 Protection — un moteur en temps réel

La protection réagit maintenant aux événements du journal d'audit de Discord au moment où ils arrivent, au lieu de relire le journal à chaque changement : sanctions et restaurations s'exécutent en parallèle et sont bien plus rapides pendant un raid.

- Les modifications sont annulées à partir de leurs anciennes valeurs en une seule requête (salons, permissions, rôles, paramètres du serveur icône et bannière comprises, webhooks, rôles des membres)
- Les salons et rôles supprimés sont recréés avec leurs catégories, leurs permissions et leurs **membres** (le rôle revient à ses membres, pas à l'attaquant)
- Nouveaux cas couverts : permissions des salons, élagage des membres, modification et suppression de webhooks
- L'**Administrateur** donné en modifiant un rôle (@everyone compris) ou en créant un rôle avec est maintenant détecté
- Un attaquant ne peut plus récupérer ses rôles retirés, et une suppression massive de rôles ne ralentit plus le bot sur les autres serveurs
- Le panneau `/protect` propose un choix **Toutes les règles** : il indique combien de règles sont activées, règle d'un coup le contournement et la sanction de toutes les règles actives, et allume ou éteint toutes les règles avec **Tout activer** / **Tout désactiver**


---

## 📋 Logs — le même moteur en temps réel

Les logs de modération, de rôles et de salons viennent maintenant directement des événements du journal d'audit de Discord, comme la protection, au lieu de relire le journal à chaque fois que quelque chose se passait (une fois par membre qui quitte le serveur, deux fois par salon déplacé). Ils arrivent dès que l'action est faite, ne confondent plus deux actions faites au même moment, et ne coûtent presque plus aucune requête à Discord.

- Expulsions, bannissements, débannissements et changements de rôles sont logués comme avant ; le bot n'a besoin que de **Voir les logs du serveur** (Gérer le serveur n'est plus requis)
- **Logs des salons** : tout ce qu'une personne change d'un coup sur un salon (son nom, plusieurs permissions) arrive en **une seule carte** au lieu d'une par changement, et les **permissions ajoutées pour un rôle ou un membre** sont maintenant loguées aussi (elles passaient souvent à la trappe)
- **Blocage des bots** (`/guildconfig block bot`) : qui a ajouté un bot est connu dès que Discord le signale, sans attente supplémentaire

---

## 🛡️ Anti-spam & anti-pub — réécrits

- Le spam est sanctionné **immédiatement** : un raid prolongé depuis plusieurs comptes échappait jusqu'ici complètement à la sanction
- La détection repose sur une fenêtre glissante et sur les messages en double, ce qui attrape aussi le spam lent sur plusieurs salons, et les membres qui discutent vite ne sont plus rendus muets par des signalements accumulés pendant des heures
- Seule la rafale de spam est supprimée (pas des heures d'historique du membre), et les mutes progressifs se calment après 24 h
- L'anti-pub reconnaît les sites autorisés à leur domaine exact (les domaines imitateurs et les liens qui cachent un nom autorisé ne passent plus), détecte `discord.com/invite` sans `https://` et couvre les fils et les discussions des salons vocaux
- Les liens ne sont plus ouverts pour être vérifiés

---

## 🖼️ Images — un nouveau moteur de rendu

Toutes les images générées (cartes de rang, cartes de bienvenue, captcha, memes, cartes `/tweet` et `/youtube`, pages de statistiques, podiums, suivi de latence, carte du lecteur musical) passent à un nouveau moteur de rendu : bien plus rapide, avec les emojis, le texte en **arabe, japonais et coréen** et les noms longs coupés proprement. Le captcha dessine un nouveau bruit à chaque rendu, et le podium de l'économie affiche enfin sa pièce.

---

## 🔒 Sécurité — mettez votre instance à jour

Cette version corrige plusieurs problèmes de sécurité. **Si vous hébergez votre propre instance d'iHorizon, mettez-la à jour au plus vite.**

- Les réglages enregistrés refusent les noms de clé réservés, et les noms de tag et mots de réaction automatique ne peuvent plus contenir de point (les lettres de toutes les langues restent acceptées)
- Les commandes média, les URL d'images du welcomer et des giveaways, les flux RSS Blogger et les aperçus de lignes GitHub/GitLab ne joignent que des hôtes http(s) publics (vérifiés à chaque redirection, adresses internes refusées même via des astuces DNS), avec des limites de taille et de temps ; les images de plus de 16,7 millions de pixels environ sont ignorées
- `/util unzip-emojis` importe au plus 50 emojis, un par un, ignore les fichiers trop lourds et arrête de lire un fichier qui ment sur sa taille
- `/guildconfig config restore` ne restaure qu'une sauvegarde faite sur le même serveur et ne change jamais les owners du bot sur ce serveur ; les sauvegardes faites avant cette version ne peuvent plus être restaurées. Elle est désormais réservée aux propriétaires du serveur et conserve la protection, l'allowlist, la blacklist et les données des membres (économie) actuelles
- Les commandes réservées aux owners du bot vérifient toujours l'owner
- Économie : un retrait sur une banque vide est refusé, `/economy shop` débite chaque achat sur votre solde actuel, et les commandes d'argent et de cooldown ne peuvent plus être lancées plusieurs fois en même temps (une deuxième envoyée trop vite reçoit un court message). `/economy rob` et `/economy pay` verrouillent aussi l'autre membre, et `/economy deposit` / `/economy withdraw` n'acceptent que des montants entiers positifs
- Les commandes de giveaway n'agissent que sur les giveaways du serveur actuel
- `/mod tempban`, `/mod ban` et `/mod kick` refusent d'agir sur un membre dont le rôle le plus haut est égal ou supérieur au vôtre
- `/utils addrole`, `/utils delrole`, `/economy role add`, `/mod temprole`, `/utils massiverole`, `/utils nickrole`, `/utils addrolereact`, les récompenses de niveau et les panneaux de rôles (boutons, réactions, menus) refusent un rôle au-dessus de votre rôle le plus haut ou ayant des permissions que vous n'avez pas ; le retrait de `massiverole`/`nickrole` ignore les membres de rang égal ou supérieur au vôtre, et les panneaux en libre-service ne donnent jamais un rôle Administrateur, seulement les rôles de leur propre menu
- `/tag edit` est réservé à l'auteur du tag et aux administrateurs, et refuse les noms invalides ou déjà utilisés
- `/ticket delete`, `/ticket transcript` et `/ticket open` exigent l'auteur du ticket ou le staff aussi depuis la commande, plus seulement depuis les boutons
- Les messages du bot ne mentionnent plus `@everyone`, `@here` ou des rôles depuis du texte d'utilisateur (tags, options renvoyées, messages sticky) ; les notifications de stream et les pings du staff des tickets gardent leurs mentions configurées
- Les commandes du menu contextuel vérifient leur permission requise, et une permission de commande inconnue refuse au lieu d'autoriser
- `/perm set-user` niveau 0 ne peut plus retirer le niveau de quelqu'un de rang égal ou supérieur
- Le choix du fuseau du mode nuit et le choix du rôle de role-select n'acceptent que la personne qui les a ouverts
- Les codes de sécurité AuthRestore ne sont plus enregistrés dans les logs de commandes
- « Convertir en MP4 » refuse tout de suite les fichiers de plus de 25 Mo ou l'audio de plus de 10 minutes
- `/mod unmute`, `/mod unmuteall`, `/utils lockname` et `/utils unlockname` n'agissent plus sur le propriétaire du serveur ni sur un membre de rang égal ou supérieur
- Les boutons des salons vocaux temporaires (nom, limite, région) ne modifient que le salon dont vous êtes propriétaire, même si vous changez de salon avant de valider
- `/utils embed` ne copie, n'envoie et ne remplace que dans les salons où vous avez les permissions correspondantes
- Seuls les développeurs d'iHorizon peuvent ajouter ou retirer des owners du bot et blacklister un owner du bot (un co-owner pouvait ajouter d'autres co-owners ou bannir un autre co-owner de tout le réseau)
- Les durées tapées par les membres (`/schedule`, tempban, giveaways...) sont refusées au-delà de 64 caractères : une durée très longue pouvait figer un shard plusieurs secondes. `/schedule` refuse une heure invalide et garde au plus 25 rappels par membre, jusqu'à 10 ans à l'avance
- Les pages de `/guildconfig show` ne tournent que pour l'admin qui l'a lancée ; `/authrestore roles` n'accepte que la clé du serveur actuel ; `/status` n'affiche plus la version du noyau de l'hôte
- L'anti-exe bloque aussi `.scr`, `.com`, `.pif`, `.cpl`, `.jar`, `.lnk`, `.hta`, `.js`, `.jse`, `.vbe`, `.wsf`, `.reg`, `.iso`, `.img`, `.msix` et `.appx`
- Auto-hébergement : la génération de médias utilise un dossier privé (`.ihorizon/media-manipulation`) au lieu d'un dossier partagé dans `/tmp`, et l'historique des noms garde les 200 dernières entrées
- Auto-hébergement : nodemailer passe en 10.4.0 et undici est corrigé ; les noms de serveur sont échappés dans les e-mails de notification de l'owner

---

## ⚙️ Auto-hébergement — configuration en `.env` et binaire autonome

Le bot se configure avec des variables d'environnement, lues depuis un fichier `.env` (`cp .env.example .env`), au lieu de `src/files/config.ts`. Chaque connexion tient en une URL : `LAVALINK_URL=ws://motdepasse@hote:2333` (plusieurs nodes séparés par des virgules, `wss://` pour le TLS) et `DATABASE_URL` (`sqlite`, `json`, `memory`, `postgres://...` ou `ws://...` pour HorizonDB). Les listes sont séparées par des virgules (`OWNERS=id1,id2`), et une faute de frappe dans une valeur arrête le bot au démarrage avec un message clair au lieu d'être devinée. Plus rien n'est compilé dans le code : le même build fait tourner n'importe quel bot.

Un `config.ts` existant fonctionne encore pour l'instant (avec un avertissement) : `bun run config:env` le déplace dans `.env`, garde ce que `.env` contenait déjà, vérifie le résultat et déplace l'ancien fichier dans `config.ts.migrated` à la racine du projet, ignoré par Git puisqu'il contient encore vos secrets (les sauvegardes de l'installeur comme `.env.bak.*` sont ignorées aussi). Le **script d'installation est reconstruit** : il écrit `.env` avec des secrets saisis masqués, des identifiants vérifiés et des URL de connexion construites pour vous (plusieurs nodes Lavalink, SQLite, PostgreSQL, HorizonDB ou JSON au lieu d'une option MySQL qu'aucun driver ne gérait), vérifie le résultat avec l'analyseur du bot avant de démarrer, peut lancer le bot depuis le clone ou en binaire autonome (voir ci-dessous), et ne laisse jamais deux copies du bot tourner. Il installe maintenant `ffmpeg` (nécessaire au son en vidéo) et ne met plus à jour tout le système.

`bun run build:binary` compile iHorizon en **un seul exécutable** : code, langues, modèles SVG, polices, emojis et modèles vidéo sont dedans, il tourne donc avec juste un `.env` à côté, sans Bun, sans `node_modules` et sans le code source. Le même fichier fait tourner le gestionnaire de shards et chaque shard, extrait ses fichiers une fois par build dans `.ihorizon/resources/`, et les traces d'erreur pointent toujours vers les fichiers sources. Compilez-le sur la plateforme qui fait tourner le bot (`--target` pour les autres).

---

## 📡 Panneau de statut — refait de zéro

`+status-embed` devient un **panneau Components V2** avec des emojis personnalisés, dans la langue du serveur et coloré selon l'état global. Une nouvelle image affiche la disponibilité sur 24 heures et 30 jours, la réponse moyenne, le ping Discord, les 60 derniers contrôles de chaque service et un graphique du temps de réponse. Les panneaux existants se convertissent seuls à la prochaine actualisation.

**Auto-hébergement** : le panneau peut lire une page de statut **Uptime Kuma** avec `UPTIME_KUMA_URL`, `UPTIME_KUMA_API_KEY` (disponibilité sur 30 jours) et `UPTIME_KUMA_GROUPS`, et affiche ses incidents ainsi qu'un lien vers la page. Sans elle, ou tant qu'elle est injoignable, le panneau utilise les vérifications du bot.

---

## 🕵️ Confessions — des outils de modération

- **`/confession delete`** supprime une confession et son fil à partir de son code
- **`/confession ban`** et **`/confession unban`** bloquent l'auteur d'une confession dans le module sans révéler son identité
- Les auteurs reçoivent une confirmation privée avec le code de leur confession
- L'auteur d'une confession est oublié après 90 jours, et seules les 2000 dernières confessions d'un serveur sont conservées

---

## 💡 Suggestions — un vrai suivi

- Les suggestions ont désormais un statut : en attente, à l'étude, acceptée, planifiée, implémentée ou refusée, avec **`/suggest status`** pour le changer
- Acceptez, refusez et répondez directement avec les boutons de la suggestion
- Un seul vote par membre avec compteurs en direct, et recliquer sur son vote l'annule
- **`/setsuggest staff-role`** permet à un rôle de gérer les suggestions sans être administrateur
- L'auteur est mentionné dans le fil quand sa suggestion change ou reçoit une réponse
- **`/suggest list`** affiche les suggestions les plus populaires, filtrables par statut
- Répondre ne ferme plus une suggestion : seules celles refusées ou implémentées sont définitives

---

## 🖥️ Dashboard — les outils du bot depuis le web

Le bot répond désormais lui-même aux demandes du dashboard, avec **les mêmes vérifications que les commandes équivalentes** : vos règles `/perm` et la permission propre à la commande, son cooldown et `/commandlimit`, et la hiérarchie des membres et des rôles. Depuis le dashboard, vous pouvez maintenant : piloter le **lecteur musical** (file, pause, passer, boucle, volume, rechercher et ajouter des morceaux, paroles) ; gérer les **avertissements, exclusions temporaires, bannissements et expulsions**, tout débannir et l'annuler ; ouvrir une **fiche membre** (profil, anciens pseudos, salon vocal, rôles, invitations, argent, XP, pseudo verrouillé) ; **purger, verrouiller, masquer et synchroniser** des salons, écrire au nom du bot et lancer un sondage ; donner ou retirer un rôle à tout le monde et voir qui est administrateur ; voir qui est en **vocal** et déplacer, rassembler, répartir ou déconnecter des membres ; gérer les **giveaways**, modérer les **suggestions**, parcourir le starboard et le skullboard ; traiter les **tickets ouverts** et lire leurs transcriptions ; vérifier les **webhooks, bots et invitations** ; télécharger tous les emojis et autocollants d'un coup et ajouter des emojis ; changer la **bio et la bannière** du bot sur le serveur ; créer, charger et planifier des **backups** ; régler les règles **AutoMod** natives (rôles exemptés, salon d'alerte, limite de mentions) ; activer ou couper le **mode talk** et créer le rôle d'**exception du mode nuit**. Les réglages qui n'avaient pas de page en ont une : permissions et limites d'utilisation des commandes, ghost ping à l'arrivée, commandes fun on/off, filtre de pseudos, limites de rôles, rôles que les modérateurs peuvent donner, laisses, réactions aux mots, renouvellement des salons, salon vocal gelé et rôle de l'équipe des suggestions.

---

## 🇰🇷 iHorizon parle coréen

iHorizon est maintenant disponible en **coréen (한국어)** : tous les messages du bot, et la description, les options et les choix de chaque commande slash dans le client Discord coréen. Choisissez-le avec `/setserverlang` (les serveurs dont la langue Discord est le coréen l'obtiennent automatiquement à l'ajout du bot), avec sa propre bannière. Le TTS lit les messages en coréen avec une voix coréenne (ils étaient lus comme du japonais), et `/tts` propose le coréen. Le dashboard est lui aussi traduit en coréen.

---

## 🖥️ Dashboard — carte publique, journal d'activité, couleurs et plus

- **Palette de commandes** (`Ctrl+K`, `⌘K` sur macOS) : aller à n'importe quelle page, serveur, module, membre (`@`), salon (`#`) ou commande du bot (`/`), lancer des actions rapides et changer vos préférences, de partout
- **Votre carte iHorizon** sur `discord.wf/@pseudo`, façon page de liens : avatar, badges gagnés avec iHorizon (staff, accès anticipé, serveurs gérés avec le bot, votre réseau de membres, commandes utilisées, Last.fm, sauvegardes, vétéran, popularité, anniversaire), une accroche, la bio de votre `/profil`, vos liens, la musique que vous écoutez sur Last.fm, vos chiffres et un compteur de visiteurs uniques. Choisissez sa couleur et son fond (aurora, votre bannière, dégradé, mesh, uni) et exactement ce qui s'affiche ; elle reste désactivée tant que vous ne l'activez pas (Paramètres › Profil public)
- **Journal d'activité** : chaque serveur a désormais un journal en lecture seule de ce que ses gestionnaires ont fait sur le dashboard, avec l'auteur et l'heure, gardé 90 jours : chaque réglage modifié avec son ancienne et sa nouvelle valeur (salons, rôles et membres par leur nom), chaque action lancée via le bot, les embeds, panels de tickets et le lien vanity, refus et échecs compris. Recherche par texte, type, auteur, statut et dates, export CSV. Il est écrit par iHorizon lui-même et personne ne peut le modifier ni le supprimer
- **Couleur d'accent** : Paramètres › Apparence permet à chacun de choisir la couleur du dashboard (14 palettes ou n'importe quelle couleur, contraste toujours lisible), le thème (système, clair, sombre) et la langue
- **Signaler un bug** depuis n'importe où (menu du profil, `Ctrl+K`) : un titre, ce qui s'est passé et une capture (fichier, glisser-déposer, coller ou capture de l'écran). Suivez vos signalements et les réponses de l'équipe dans Paramètres › Signalements
- **Owners du bot** : tous les signalements dans les paramètres (filtre par statut, recherche, réponse, clôture), et la blacklist du bot avec noms, raisons, auteurs et dates
- **Pilule du lecteur** : tant que le bot joue de la musique sur un serveur, un petit lecteur reste en bas à droite des pages de ce serveur (précédent, lecture/pause, suivant, lien vers le lecteur) et porte les touches multimédia
- **Limites de rôles** : les limites posées sur des rôles supprimés du serveur sont retirées automatiquement
- **Mode nuit** : ses réglages sur le dashboard sont réservés au propriétaire du serveur, comme la commande
- **Lecteur musical** refait en lecteur plein écran façon Spotify et TIDAL : la pochette floutée derrière tout, une grande pochette, un panneau avec la file, les paroles, votre bibliothèque et la recherche, et une barre de lecture en bas (la molette sur le volume le change) ; sur téléphone, un écran « en cours » (les commandes multimédia du téléphone remplacent les raccourcis clavier). Il prévient quand le serveur musical redémarre, et les liens longs (Apple Music, Amazon, Spotify) et les playlists TIDAL y fonctionnent désormais
- **Une carte à votre image** : elle accepte une **image de fond personnalisée** (jusqu'à 5 Mo), ses liens affichent le **logo de leur site** (Telegram, Instagram, Facebook, YouTube, Spotify, Steam, TikTok, Twitch, GitHub et environ 80 autres), et une carte partagée sur Discord ou un réseau social a **son propre aperçu** : votre nom, votre phrase, votre couleur et une image faite de votre avatar et de vos chiffres. `discord.wf` ouvre aussi les invitations de serveur (`discord.wf/votre-serveur`)
- **Profil du bot** : changer l'avatar du bot sur votre serveur, comme `/custom avatar`
- **Anciens pseudos** (Outils) : voir votre historique de noms et l'effacer, comme le bouton de `/utils prevnames`
- **Toutes les langues du bot** : le dashboard existe aussi en allemand, portugais, japonais, arabe (de droite à gauche) et « français vulgaire »
- **Téléphones** : une recherche plus légère (`Ctrl+K`), des onglets sur une seule ligne qui défile, plus de zoom, et un écran de chargement au logo d'iHorizon sur les cartes publiques

---

## 🛠️ Corrections & améliorations
- **Rôles par réaction** : un bouton ou menu d'auto-attribution ne dit plus à tort que le rôle est « trop haut » alors que le bot peut le donner — la comparaison de hiérarchie utilise maintenant le vrai ordre des rôles de Discord au lieu de la position brute
- **Site** : le site et la documentation d’iHorizon sont désormais sur **[bot.ihorizon.org](https://bot.ihorizon.org)** ; www.ihorizon.org devient le site du collectif iHorizon Project. Tous les liens du bot (aide, conditions, confidentialité, recours, documentation, images, e-mails, dashboard) y mènent directement, et chaque ancienne adresse www.ihorizon.org mène toujours à la même page
- **Anti-spam** : l'avertissement ne colle plus ses deux phrases en anglais, en arabe, en coréen et en polonais (« …may be punished.If you continue… »)
- **Site** : la [page Botillon](https://bot.ihorizon.org/botillon) et les questions de l'accueil montrent les derniers avis sur iHorizon laissés sur Botillon, et le pied de page indique que le bot y est référencé
- **Site** : un lien cliqué en bas d'une page (ceux du pied de page) ouvre la page suivante en haut ; dans Firefox et Zen, elle pouvait s'ouvrir à mi-hauteur et grisée. Un lien vers la page déjà ouverte ramène en haut
- **Dashboard** : les pages de statistiques (logs des commandes, vérification, statistiques du serveur) ne laissent plus défiler dans un vide sous les graphiques, qui grandissait avec la période (90 jours)
- **Confidentialité** : la [politique de confidentialité](https://bot.ihorizon.org/policy) nomme maintenant Discord parmi les destinataires, donne les garanties des transferts hors de l'UE (Data Privacy Framework, clauses contractuelles types), explique qui fait quoi entre iHorizon et l'équipe d'un serveur, et indique l'âge minimum ; la FAQ de l'accueil n'affirme plus qu'aucun message n'est stocké, et dit quels modules peuvent être coupés
- **Blacklist globale** : quand une inscription est levée, ses bannissements sont levés sur tous les serveurs où iHorizon peut bannir, et plus seulement sur ceux de 500 membres ou moins (un bannissement posé par un serveur pour une autre raison reste)
- **Statistiques** : les statistiques de messages et de vocal de plus de 30 jours sont maintenant supprimées chaque jour, et plus seulement au redémarrage du bot
- **Sauvegardes** : le moteur des sauvegardes est réécrit de zéro (vos sauvegardes existantes se chargent toujours). Une sauvegarde garde les 20 derniers messages de chaque salon (100 avant), et un chargement recrée d'abord tout le serveur, puis republie les messages : les salons n'apparaissent plus un par un derrière la republication. Les emojis animés sont sauvegardés animés (nouvelles sauvegardes), les webhooks temporaires « MessagesBackup » sont supprimés une fois les messages restaurés, un salon AFK introuvable ne vide plus celui du serveur, un téléchargement lent ou bloqué ne bloque plus une sauvegarde ni une restauration, et la restauration des seules permissions retrouve les forums qu'une restauration précédente avait changés en salons textuels
- **Rôle de soutien** (`/support`, tag du serveur) : les membres qui mettent le tag de votre serveur reçoivent maintenant le rôle tout de suite, en ligne ou non, et le perdent quand ils l'enlèvent ou le masquent. Avant, iHorizon ne regardait que les changements de statut, et le tag passait souvent inaperçu. L'activation couvre aussi les membres hors ligne, une vérification quotidienne rattrape les tags changés pendant qu'iHorizon était hors ligne, et `/support` comme le dashboard préviennent quand le rôle d'iHorizon est sous le rôle choisi
- **Playlists Apple Music** : chaque titre est maintenant cherché avec son propre artiste (« Inside Out Eve 6 ») ; tous les titres recevaient pour artiste le créateur de la playlist (« Inside Out Apple Music Classic Rock »), et iHorizon pouvait jouer un autre morceau
- **Giveaways** : quand iHorizon ne peut pas lire le message d'un giveaway (pas de Voir les anciens messages dans son salon), le giveaway est conservé et `/gw reroll` dit quelle permission donner ; il était supprimé avec toutes ses participations, et le reroll répondait quand même « Giveaway relancé ! »
- **Giveaways depuis le dashboard** : un giveaway lancé depuis le dashboard doit maintenant durer au moins 3 minutes, le même seuil que le panneau `/gw go`. Un plus court se terminait presque aussitôt : le temps que les membres cliquent sur Participer, le giveaway était déjà fini et le bouton ne faisait rien
- **Musique** : `/music play` et les playlists refusent de démarrer quand iHorizon ne peut pas voir votre salon vocal, s'y connecter ou y parler, et nomment la permission manquante ; le titre était ajouté sans que rien ne s'entende
- **`/mod lock` et `/mod unlock`** disent quelle permission manque à iHorizon quand le salon ne peut pas être modifié (lock publiait quand même « salon verrouillé » dans les logs, unlock plantait) ; **`/mod lock-all` et `/mod unlock-all`** indiquent combien de salons n'ont pas pu être modifiés au lieu d'annoncer toujours un succès
- **`/utils admin-users`** et **`/util allwebhooks`** ne comptent plus une modification refusée comme faite, **`/util cooldown`** dit quand le salon refuse le mode lent au lieu de le confirmer, et `/utils renew` et la fin d'un `/mod tempmute` ne laissent plus d'erreur quand un message annexe ne peut pas être envoyé
- **Permissions manquantes** : quand il manque à iHorizon une permission dont une commande a besoin (Bannir des membres, Expulser des membres, Gérer les rôles, Gérer les salons, Gérer les messages…), il dit laquelle et demande de la donner à son rôle, au lieu d'échouer avec « La commande a rencontré un problème ». `/mod banlist` sans Bannir des membres plantait ainsi ; une cinquantaine de commandes vérifient maintenant avant d'agir
- **`/music play`** : plus d'erreur quand le salon où la musique a démarré n'existe plus (supprimé, ou un fil archivé) : le titre jouait quand même, seule l'annonce « ajouté à la file » échouait
- **`/mod tempmute`, `/mod unmute`, `/mod unmuteall`** n'ont plus besoin que de la permission Exclure temporairement des membres pour iHorizon, celle qu'utilise vraiment un timeout : tempmute exigeait à la place Gérer les messages, Rendre les membres muets, Voir les logs du serveur et Gérer le serveur, et unmute Gérer les rôles
- **Commandes préfixe** (`+ban`, `+snipe`…) : elles ne plantent plus quand iHorizon ne peut pas répondre dans le salon. Sans Voir les anciens messages, il répond dans le salon sans citer votre message, et s'il ne peut pas y écrire du tout, il vous dit en message privé quelles permissions lui manquent dans ce salon (une fois toutes les 10 minutes par salon). La vraie erreur n'est plus masquée par une erreur « Components V2 »
- **`/music play`** avec une playlist Spotify privée ou supprimée, ou un épisode indisponible, dit n'avoir rien trouvé au lieu de planter
- **`/mod rolepanel`** : choisir des rôles quand iHorizon ne peut pas gérer les rôles, ou valider sans rôle choisi, répondait par une erreur au lieu de l'avertissement ; l'avertissement ne s'affiche plus que pour vous
- **Erreurs** : quand une commande slash échoue après avoir affiché sa carte, le message d'erreur arrive dans un nouveau message que vous seul voyez, au lieu d'échouer à remplacer la carte
- **Transcripts sur le web** : les bots ont le même badge **APP** que dans Discord, avec la coche pour ceux que Discord a vérifiés, iHorizon compris
- **`+transcript`** (la forme à préfixe de `/ticket transcript`) ne finit plus en erreur : le transcript arrive dans vos MP, et le bot le dit dans le salon s'ils sont fermés
- **`/fun random gay`, `stench` et `trans`** marchent en MP, en groupe et en application utilisateur sans choisir personne : le score est alors le vôtre
- **`/music play`** accepte les liens **Ava Music** (`heyava.fr/s/…`) : un titre partagé est joué (à l'identique quand Ava l'a pris sur Deezer), un album ou un artiste depuis son propre service, et une playlist Ava publique entière (depuis son lien de partage ou de profil) ; les playlists privées, et le lien copié depuis sa propre playlist, ne se lisent pas. Les mêmes liens marchent dans l'onglet Ajouter du lecteur du dashboard et dans Importer de la Bibliothèque
- **Dashboard après une mise à jour** : une page ouverte pendant un déploiement ne reste plus blanche, et un onglet ouvert avant continue de marcher, puis passe à la nouvelle version au changement de page suivant ; un fichier qui ne charge pas recharge la page tout seul (3 fois au plus)
- **`/mod clear-all-warns`** : confirmer avec **Oui** effaçait bien les avertissements mais répondait par une erreur au lieu de la carte du résultat
- **Juste après un redémarrage** : les logs, et tout ce qui affiche les emojis d'iHorizon, n'échouent plus pendant les premiers instants du bot (un message modifié juste après un redémarrage n'était pas journalisé) ; les emojis d'une nouvelle version sont prêts avant que le bot se connecte
- **`/schedule`** marche en MP, en groupes privés et en application installée sur votre compte. La création demande le délai dans le même formulaire que le nom et la description, la suppression choisit le rappel dans un menu (plus de code de 16 caractères à taper), tout supprimer demande **Oui** / **Non** : plus rien n'est tapé dans le salon. La limite de rappels est vérifiée avant la carte « créé », qui s'affichait même quand la limite était atteinte
- **Latence** : un hôte qui ne répond pas ne transforme plus la moyenne en `NaN` ; il est affiché injoignable et la moyenne se fait sur les autres
- **Éditeur du profil public sur téléphone** (dashboard, Réglages › Profil public) : onglets **Modifier** et **Aperçu** au lieu d'un aperçu de la carte haut de deux écrans au-dessus des réglages ; la page s'ouvre en haut (elle s'ouvrait bien plus bas), plus de défilement de côté sur les petits téléphones, et la barre **Enregistrer** n'apparaît que s'il y a quelque chose à enregistrer
- **Lecteur musical à plusieurs** (dashboard, Activité Discord) : chacun voit maintenant tout de suite un titre passé, une pause ou un titre ajouté par quelqu'un d'autre, où que ce soit fait (le lecteur, une commande, un bouton dans Discord) ; il fallait jusqu'à 10 secondes
- **`/music skip`** nomme la piste passée, et non celle qui joue maintenant
- **Accueil sur les serveurs très actifs** : quand beaucoup de membres arrivaient d'un coup par un lien vanity, iHorizon redemandait le lien vanity à Discord pour chaque membre et attendait chaque réponse avant l'accueil : rôles d'arrivée, messages de bienvenue et MP d'arrivée n'arrivaient plus. Une seule demande sert maintenant toute la vague, et l'accueil ne l'attend jamais plus d'une seconde environ ; chaque membre de la vague est crédité (lien vanity ou invitation), plus seulement le premier
- **Lecteur de musique (dashboard et Activité Discord)** : le cœur du titre en cours est fiable : il change dès le clic, affiche le bon état dès que le titre change (suivant, précédent, nouveau titre), n'est plus remis en arrière par une réponse plus ancienne, et ne peut plus aimer un titre qui vient de changer.
- **Panneau de musique** : ajouter des titres depuis le dashboard ou l'Activité Discord ne poste plus un nouveau panneau « en cours » à chaque fois : le panneau de la session dans le salon est mis à jour.
- **Suggestions** : accepter, refuser, répondre à une suggestion ou changer son statut ne laisse plus l'avatar du bot en fichier séparé sous le message : le pied de page garde son icône (qui ne disparaît plus non plus au bout d'un jour). Les suggestions déjà touchées sont réparées à leur prochaine action.
- **Confessions** : la Discovery de Discord ne signale plus `/confession` : la description allemande de `/confession unban` commençait par un mot que son filtre lit comme une insulte anglaise, elle est reformulée. La description du module dans `/help` n'invite plus aux confessions « sordides » (ni « sales », « répugnantes »… selon les langues) : elle présente des confessions anonymes qui restent respectueuses grâce aux outils de modération, dans toutes les langues ; le champ du formulaire de confession affiche « Écrivez votre confession ici... » au lieu de « Mmhh ».
- **discord.wf** : un lien personnalisé enregistré avec des majuscules (`discord.wf/RecubeSerie`) mène maintenant à son serveur, quelle que soit la casse tapée ; deux liens ne peuvent plus différer seulement par la casse.
- **Musique** : un lien de playlist ou d'album (Spotify, Apple Music, Deezer, SoundCloud…) charge maintenant jusqu'à 10 000 titres au lieu de 100, dans `/music play` comme à l'import : une playlist Spotify arrive entière depuis le nœud audio au lieu de ses 100 premiers titres.
- **Gel du vocal** : `wlvc` sans membre (`+wlvc`, `/util wlvc`) montre qui peut encore parler dans le salon vocal gelé : le salon, qui l'a gelé et quand, et les membres autorisés.
- **Aide** : l'aide d'une commande faite de sous-commandes (`help fun`, `help mod`…) liste chaque sous-commande sous son groupe (animals, image…), une par ligne avec un séparateur entre elles : sa description, sa forme préfixe avec ses arguments et qui peut l'utiliser, en pages (Précédent / Suivant) quand il y en a beaucoup. Les formes préfixes montrent aussi leurs arguments dans les catégories (`+ban [member] <reason>`).
- **Last.fm** : nouveaux `/lastfm status` (votre compte lié, le scrobbling, le nombre de scrobbles et le titre en cours avec le moment où il sera scrobblé) et `/lastfm overview` (le profil Last.fm d'un membre en un coup d'œil : chiffres, titre en cours ou derniers titres, top 5 artistes, titres et albums sur la période choisie, pochettes). `/lastfm config` et `/lastfm login` répondent avec la même carte Components V2.
- **Statut** : le nœud audio des commandes musique s'affiche maintenant **Wavyzon** (avec un lien vers wavyzon.ihorizon.org) au lieu de Lavalink.
- **Tickets en fils privés** : un panel de tickets peut maintenant ouvrir chaque ticket en fil privé au lieu d'un nouveau salon (`/ticket panel` › Type de ticket, ou le dashboard), dans le salon du panel ou un salon choisi par panel ou par option. Le membre et le staff (rôles qui peuvent gérer les fils là-bas, et rôles à pinger) y sont ajoutés ; fermer retire le membre et archive le fil, rouvrir le remet. Ajouter/retirer un membre, renommer, transcript et supprimer marchent pareil, et le staff des fils peut utiliser les commandes du staff avec « Gérer les fils ». `/ticket panel` prévient quand personne ne serait ajouté comme staff, ou quand seuls les administrateurs peuvent gérer les fils. Quand les fils s'ouvrent dans un autre salon que celui du panel, ce salon reçoit un bouton **Voir les tickets** qui liste en privé les tickets que vous pouvez y voir (auteur, ouvert ou fermé, messages, dernier message, membres).
- **Tickets** :
    - le membre qui a ouvert un ticket peut maintenant le fermer (`/ticket close`), le renommer et y ajouter ou en retirer des membres ; `/ticket remind` et `/ticket unlink` sont pour le staff seulement
    - une seule règle du staff partout (commandes, boutons, dashboard) : les administrateurs, ceux qui ont Gérer les salons sur le salon du ticket lui-même (Gérer les salons sur la catégorie des tickets suffit, une permission de serveur refusée là ne compte plus), et Gérer les fils dans un ticket en fil. Une règle `/perm` sur une sous-commande de ticket (comme `ticket close`) que le membre remplit en fait le staff pour elle ; les actions de la page **Tickets ouverts** du dashboard suivent la même règle (fermer un ticket en fil de là ne demande plus Gérer les salons)
    - un ticket fermé n'empêche plus son auteur d'en ouvrir un nouveau : seul un ticket ouvert le bloque, tous les tickets du membre sont vérifiés, le message « déjà un ticket ouvert » mène au ticket ouvert, et un ticket dont le salon a été supprimé est oublié
    - le menu des membres applique chaque changement (certains se perdaient quand on choisissait plusieurs membres d'un coup), montre déjà sélectionnés les membres ajoutés (le rouvrir ne les retire plus en silence), et quelqu'un d'autre que l'auteur est averti en privé que le menu est celui de l'auteur, au lieu de ne rien voir se passer
    - l'auteur d'un ticket supprimé par quelqu'un d'autre reçoit le transcript en message privé même sans salon de logs
    - quand le module de tickets est coupé, les boutons **Supprimer le ticket** et **Transcrire le ticket** et le menu des membres refusent comme les commandes
    - la copie publiée d'un panneau supprimé répond « Ce panel de tickets n'existe plus » au lieu de rien, et supprimer le message d'un panneau (ou le panneau, dans le dashboard) efface le lien entre eux
    - 50 panneaux par serveur, comptés pareil par `/ticket panel` (qui refuse maintenant un nouveau panneau au-delà) et par le dashboard, où un panneau publié plusieurs fois ne prend plus plusieurs places
    - la **Catégorie des tickets** générale (`/ticket set-category`, le module Tickets du dashboard) sert aux tickets en salon d'un panneau quand ni l'option ni le panneau n'ont de catégorie
    - publier un panneau depuis le dashboard poste le bouton **Créer un Ticket** (ou le menu) du bot, dans la langue du serveur, et le bouton **Voir les tickets** dans un salon des fils séparé, exactement comme `/ticket panel`
    - l'accueil par défaut d'un panneau Avancé montre l'option choisie sous « Nom du panneau », plus le texte indicatif du menu
    - le message privé de `/ticket transcript` ne dit plus que vous avez fermé votre ticket
    - `/ticket remind` dit « Pas encore de réponse », avec un lien vers le ticket, quand l'auteur n'y a jamais écrit (le lien était cassé)
    - dashboard : les indications de longueur de l'éditeur de panneaux (nom d'option, description, question, texte indicatif) disent maintenant 1, le vrai minimum
- **Logs dans un forum** : n'importe quel salon de logs peut maintenant être un forum (avec `/setlogs`, `/ticket log-channel` ou le dashboard). iHorizon y ouvre un post par type de log, nommé dans la langue de votre serveur (Logs de modération, Logs AntiSpam, Logs des Tickets…), et écrit chaque log dans son post : un seul forum `#logs` peut tous les accueillir. **Setup all channels** avec un forum ouvre tous les posts d'un coup ; un post archivé est rouvert au log suivant.
- **Transcripts de tickets** : le fichier HTML utilise la nouvelle version de son moteur (sweety-html-transcripts 1.2) : plus léger pour le bot, et le transcript d'un salon réutilise ce que le bot sait déjà de ses membres et de ses salons au lieu de redemander à Discord.
- **Images** : les images qu'iHorizon montre depuis son site (bannière, honeypot, sondages…) sont rechargées après chaque redémarrage, Discord ne garde donc plus une ancienne version (l'ancienne bannière étirée).
- **Bannière** : l'image sous `/help` et les panneaux du vocal temporaire est la nouvelle bannière d'iHorizon, dans la langue de votre serveur (le slogan, le dashboard et la carte `/mod ban` qu'elle montre sont traduits). Les serveurs en ukrainien et en polonais ont enfin la leur (leur image manquait).
- **Connexion au dashboard** : un interrupteur **Rejoindre le serveur support d'iHorizon** sous le bouton de connexion, activé par défaut. Désactivé, la connexion ne demande plus à Discord la permission de vous ajouter à un serveur, et vous n'y êtes pas ajouté (le choix est retenu sur ce navigateur).
- **Renouvellement automatique** : un salon renouvelé reprend sa place exacte, même dans une longue catégorie.
- **Traductions** : les derniers textes écrits en dur sont traduits (pages d'aide, régions des salons vocaux temporaires, portefeuille, messages d'erreur, l'avis « serveurs uniquement » en MP, `/status`, le bouton top.gg…), et une commande utilisée en MP répond dans votre langue Discord
- **Bienvenue** : quand iHorizon rejoint un serveur, son message (et le message privé à l'owner et à la personne qui l'a ajouté) devient une carte claire : ce que fait le bot, la langue qu'il parle et comment la changer avec `/setlang`, par où commencer (`/help`, le dashboard, le serveur support)
- **Tickets** : le salon de logs des tickets reçoit des cartes au lieu des embeds (créé, fermé, rouvert, supprimé, membres ajoutés ou retirés), chacune avec sa couleur et son icône, et elles ne mentionnent plus personne
- **Tickets** : sur l'iHorizon officiel, les transcripts ne sont plus envoyés en fichiers HTML (salon, logs, messages privés) : le bouton transcript.ihorizon.org les remplace
- **Musique** : un titre en pause ne compte plus comme « rien en lecture » : passer, volume, arrêt et les autres commandes (boutons du panneau, `/music`, dashboard) fonctionnent depuis la pause, `/music nowplaying` affiche le titre en pause, `/music play` ajoute à la file sans relancer le titre en pause depuis le début, et `/tts join` / `/h247 join` ne prennent plus le salon vocal à une musique en pause
- **`/setlogs`** : fonctionne sans la permission Administrateur. Avant, la commande plantait avec « Missing Permissions » : la catégorie `LOGS` qu'elle créait était aussi cachée à iHorizon, qui ne pouvait ni créer ses salons de logs ni y écrire. La catégorie laisse maintenant entrer iHorizon, et la commande indique la permission manquante (Gérer les salons sur le serveur, ou Voir les salons, Envoyer des messages et Intégrer des liens dans un salon de logs) au lieu d'enregistrer un salon où le bot ne peut pas écrire. Relancer `Configurer tous les canaux` remplace les salons enregistrés où il ne peut plus écrire
- **`/unblacklist`** : ne lève plus que les bannissements posés par la liste noire. Avant, la commande levait tous les bannissements de l'utilisateur sur chaque serveur de 500 membres ou moins, y compris ceux qu'un serveur avait posés pour une autre raison. Le propriétaire d'un serveur qui retire quelqu'un de la liste noire de son serveur ne lève plus non plus un bannissement de la liste noire globale, et le résultat compte les bannissements réellement levés
- **Mode nuit** : « Dérank les bots » fait enfin ce qu'il dit (les bots gardent Administrateur s'il est coupé, le perdent s'il est activé), la liste des bots autorisés fonctionne, et le propriétaire ne reçoit les messages privés de la nuit que si « Notifier » est activé
- **Starboard & skullboard** : un salon d'annonces fonctionne comme salon du tableau (les republications étaient ignorées sans rien dire)
- **Commandes fun** : dé, pile ou face, nombre, note, gay, stench, togif, trans, captions et bubbles respectent maintenant l'interrupteur fun du serveur comme les autres
- `/guildconfig bot prefix` accepte un préfixe de 5 caractères, comme le dashboard
- **Musique** : juste après un skip, le dashboard et la carte du lecteur affichent le temps du nouveau titre au lieu de celui du précédent pendant plusieurs secondes, et le temps d'un titre en pause ne défile plus
- **Musique** : les paroles synchronisées suivent ce que vous entendez vraiment : elles attendent le trajet du son jusqu'à vos oreilles (le ping vocal vers Discord, Discord et votre appareil), restent sur le bon titre pendant un skip en fondu, et un réglage − / + les décale de 0,1 s quand un fichier de paroles est décalé
- **Musique** : un lien de playlist YouTube ou YouTube Music (`list=`, mix compris) lance toute la playlist (100 titres au plus) au lieu de sa seule première vidéo, et les titres YouTube sont nettoyés (« Artiste - Titre (Clip officiel) ») avant la recherche ; les liens YouTube sont lus sur les pages publiques de YouTube, sans bibliothèque YouTube
- **Musique** : les playlists TIDAL sont converties 8 titres à la fois : les ajouter depuis le dashboard ne dépasse plus le délai
- Boutique de l'économie : les rôles supprimés du serveur ne restent plus en « rôle inconnu », ils sont retirés automatiquement et libèrent leur place dans la limite de 20 rôles.
- Rôle de soutien : un statut contenant le mot « null » ou un texte configuré vide ne donne plus le rôle.
- Tags : un tag sans texte ni embed répond désormais par un message clair, et une mention ne remplace plus le texte du tag.
- **Giveaways** : deux membres qui participent au même moment sont bien inscrits tous les deux, un giveaway ne peut plus être annoncé deux fois, on ne peut plus participer une fois qu'il est fini, quitter un giveaway ne vous retire plus des autres du salon, et un reroll sans plus personne n'annonce plus de gagnant vide.
- **Rôles-réactions** : retirer sa réaction sur un emoji personnalisé retire de nouveau le rôle.
- **Skullboard** : les réactions sur les anciens messages (envoyés avant un redémarrage) comptent de nouveau, et un post sous le seuil est retiré avec la même règle que le starboard.
- **Compteur** : deux nombres envoyés au même moment ne remettent plus un compte correct à zéro.
- **Suggestions** : une suggestion est enregistrée même quand son fil ne peut pas être créé, ses boutons continuent donc de marcher.
- **`/mod tempmute`** : un mute qui échoue le dit au lieu d'annoncer un succès, et l'avis « démuté » est envoyé à la fin du mute.
- **`/mod tempban`** : l'erreur de rôle affiche le membre au lieu de `user_mention`.
- **Salons vocaux temporaires** : une panne de Discord ou une limite de requêtes ne supprime plus un salon où il y a du monde.
- **`/economy deposit all` et `withdraw all`** : fonctionnent de nouveau avec un solde à virgule.
- **Lignes GitHub** : un lien vers plus de 50 lignes affiche de nouveau l'avertissement, et une plage qui dépasse la fin du fichier est raccourcie au lieu d'être ignorée.
- **Tickets** : quand un membre part, tous les tickets qu'il avait ouverts sont fermés et supprimés, avec leur transcription et un log dans le salon de logs des tickets s'il est configuré (sans lui, les tickets restaient ouverts pour toujours). La réponse « pas la permission » de `/ticket delete`, `transcript` et `open` s'affiche de nouveau, et un rôle présent à la fois dans les pings du panneau et de la catégorie ne bloque plus le message du ticket.
- **`/guildconfig config restore`** : sur un serveur qui n'a encore aucune donnée de protection, d'allowlist, de blacklist ou de membres, elles sont reprises de la sauvegarde au lieu d'être perdues.
- **Photos de profil, auto-renew** : ne publient plus l'avatar d'un bot et ne recréent plus un salon deux fois.

- **Auto-hébergement** : Chrome / Chromium n'est plus du tout nécessaire, les images sont rendues avec resvg. Le script d'installation ne télécharge plus Chrome, et `PUPPETEER_EXECUTABLE_PATH` peut être retiré du `.env`
- **Auto-hébergement** : `pm2 start pm2.config.cjs` installe et met à jour son propre Bun, récupère le dernier code et installe les nouvelles dépendances à chaque démarrage ; les images peuvent être rendues par HorizonGateway pour économiser la mémoire de chaque shard
- **Protection** : les membres qui choisissent ou retirent leurs rôles via l'Onboarding ou Salons et rôles ne sont plus traités comme une modification de rôle ni sanctionnés
- **Images** : les pseudos stylisés et les caractères spéciaux (`𝓕𝓪𝓷𝓬𝔂`, `★`, `ᯓ𓂃`, `༄`, runes, hébreu, thaï, hindi et bien d'autres alphabets) s'affichent maintenant sur toutes les images générées au lieu de cases vides
- **Auto-hébergement** : arrêter ou redémarrer le bot arrête maintenant aussi ses shards, et `pm2 start pm2.config.cjs` arrête tout processus resté d'une exécution précédente du même dossier : d'anciens shards ne peuvent plus répondre une seconde fois à chaque commande
- **Planificateurs** : le mode nuit retire et rend tous les rôles même si la mise à jour d'un rôle échoue, et un rôle qu'il n'a pas pu rendre est réessayé à la fin de nuit suivante ; les bans et rôles temporaires ne sont plus perdus ni rendus définitifs s'ils changent pendant une vérification, et un ban ou rôle qui ne peut pas encore être levé (permission manquante) est réessayé sans remplir les logs ; le chargement d'une backup attend que le serveur soit vidé avant de restaurer ; les notifications de streams gardent un historique limité et les vérifications ne se chevauchent plus
- **Sécurité** : les DM de rappel pouvaient contenir les rappels d'autres utilisateurs, et le message de passage de niveau pouvait mentionner `@everyone` ou des rôles — les deux sont corrigés ; le texte des utilisateurs dans les images générées est toujours affiché comme du texte
- **Musique** : certains morceaux SoundCloud échouaient avec « not found at source » ; ils se lancent maintenant
- **Musique** : une connexion au fournisseur musical qui coupe en plein morceau (après une longue pause, par exemple) n'arrête plus le morceau : il reprend là où il s'était arrêté
- **H24/7** : une connexion vocale qui échoue 3 fois de suite est maintenant réinitialisée toute seule : le bot oublie sa connexion enregistrée et revient dans son salon, le H24/7 reste activé
- **Musique** : le lecteur n'est plus détruit quand son salon textuel a disparu
- **Musique** : le bouton **Paroles** du lecteur est lui aussi désactivé une fois son panneau terminé
- **`+helpall`** : paginé par catégorie avec un menu déroulant, comme `+h`
- **`/automod`** : le panneau s'ouvre de nouveau quand un rôle exempté ou le salon de logs a été supprimé
- **Captcha** : les membres qui l'échouent sont maintenant réellement expulsés
- **Correctifs serveurs** : le captcha n'expulse plus les bots ajoutés par un admin ; quitter le salon vocal « talk » ne démute que les membres que le mode talk a lui-même rendus muets (y compris ceux rendus muets à son activation, même après un redémarrage du bot ou une déconnexion), un mute de modérateur n'est pas touché ; l'anti-bot ne bannit plus un bot ajouté par l'owner quand Discord tarde à écrire le journal d'audit ; le compteur met à jour le sujet du salon au plus toutes les 5 minutes ; l'anti-exe vérifie la vraie extension (`screen.shot.png` passe) et épargne les modérateurs ; les giveaways sont vérifiés une fois par minute, sans participations ni annonces en double ; les tickets s'ouvrent sur les serveurs dont le nom contient des guillemets, supprimer un ticket garde les autres tickets de son auteur, et seuls l'auteur ou le staff peuvent le supprimer ou en sauvegarder le transcript
- **Role saver** : ne rend que les rôles que le bot peut attribuer, fusionnés avec les rôles d'arrivée ; une expulsion par la protection retire d'abord les rôles pour qu'ils ne reviennent pas au retour du membre
- **`/utils prevnames`** : plus d'entrées `null` ni de noms listés plusieurs fois (les anciens historiques sont réparés à l'affichage), et les noms sont nettoyés : plus de caractères invisibles ni de retours à la ligne, et un nom comme `<@id>` ne s'affiche plus comme une mention. Les historiques sont maintenant stockés en objets typés (`{ type, name, at }`, avec `guild` pour les pseudos), convertis au chargement : le `data` de l'API publique prevnames suit, et `tools/ClearNullPrevnames.ts --apply` convertit toute une table
- **Dashboard** : l'âge de compte requis de la politique des nouveaux comptes accepte les durées en toutes lettres (`2 semaines`, `1 mois`) ; en taper une enregistrait 0, ce qui désactivait la politique sans prévenir. Le bot n'expulse plus tous les nouveaux membres quand la politique est activée sans âge défini
- **Dashboard** : une section contenant une date (bans et rôles temporaires, tags, blacklist, honeypot déclenché) peut de nouveau être enregistrée ; les images d'embed et les fonds de bienvenue hébergés sur Discord ne sont plus refusés ; enregistrer les niveaux, la bienvenue ou les utilitaires ne coupe plus les messages de niveau, les réactions « hey », `autoFeur` ni les liens GitHub ; changer le mode d'une règle de `/protect` garde sa sanction
- **Anti-exe** : désactivé veut vraiment dire désactivé (il restait actif)
- **Role saver** : les rôles admin ne sont rendus que si c'est demandé
- **Rôles d'arrivée** : ils ne retirent plus les rôles rendus par le role saver
- **`/schedule`** : les rappels sont envoyés même si l'utilisateur n'est pas en cache, au lieu d'être perdus
- **`/confession config`, `/starboard threshold`, `/skullboard threshold`** : s'appliquent maintenant vraiment
- **Dashboard** : le mute de l'anti-spam et les délais de l'économie étaient lus en millisecondes alors que les champs disaient secondes (un mute de 600 durait 0,6 s, un délai de 86400 durait 86 s) : ils acceptent maintenant des durées comme `15min` ou `2h`. Les champs numériques refusent ce qui n'est pas un nombre au lieu d'enregistrer rien ou 0, les valeurs d'économie non renseignées le restent, et une config à laquelle il manque l'essentiel (rôle du captcha, flux de blog, salon du notifier ou salon vocal, type de sanction) est refusée avec un message
- **Performances** : moins de requêtes Discord et de lectures en base inutiles sur les serveurs actifs (rôle de support, logs de mise à jour des salons, starboard et skullboard, salons images seulement, niveaux, TTS) ; un post du starboard ou du skullboard n'est plus créé deux fois quand deux réactions arrivent en même temps, et son compteur finit quand même juste, et deux messages rapprochés ne donnent plus un double passage de niveau
- **Anti-spam** : activé sans seuil ou sans intervalle, il ne détectait rien ; il utilise maintenant les valeurs par défaut de `/antispam`
- **Images uniquement** : le seuil d'avertissements est appliqué (il valait toujours 3)
- **Mode nuit** : UTC+8 est disponible, et le dashboard ne propose que les décalages connus du bot
- **`/punishpub`** : la sanction tombe au nombre de signalements choisi (un trop tôt avant, et jamais avec 1)
- **Starboard / skullboard** : au moins 2 réactions, même avec un seuil vide
- **Auto-hébergement** : `tools/MigrateDashboardUnits.ts --apply` répare les valeurs enregistrées dans la mauvaise unité
- **Dashboard** : enregistrer n'annule plus ce qui s'est passé depuis l'ouverture de la page : seules les sections enregistrées sont écrites, et seul ce que vous avez modifié les remplace. « Supprimer le module » sur la bienvenue et les utilitaires n'efface plus le role saver, les permissions, les limites et les autres réglages stockés au même endroit. Les longues listes tenues par le bot (notifier, blog, confessions) ne bloquent plus l'enregistrement. L'infobulle des serveurs affiche le total des membres
- **Rôles-réactions** : le dashboard peut de nouveau les enregistrer (toute clé d'émoji ou de bouton était refusée), et son interrupteur active ou coupe vraiment un rôle
- **Tickets** : une fois désactivés, les panneaux déjà publiés n'ouvrent plus de ticket non plus
- **Dashboard** : retrait des réglages sans effet : interrupteur de l'allowlist (la liste s'applique toujours en mode allowlist) et horodatage du notifier
- **`/setlogschannel`** : les choix `boost` et `ticket` fonctionnent (ils enregistraient une clé que rien ne lit)
- **Compteur de membres** : `{ChannelCount}` affiche les salons (il affichait les rôles à l'actualisation)
- **Tags** : un tag sans embed peut être utilisé et affiché
- **Panneaux de tickets** : retirer une question ne donne plus un id en double à la suivante, ce qui cassait le formulaire ; un panneau simple se publie depuis le dashboard sans embed, comme avec `/ticket panel`
- **Blacklist du dashboard** : ajouter un utilisateur le bannit avec la raison indiquée et le retirer le débannit, comme les commandes
- **Automod du dashboard** : les interrupteurs spam, mentions de masse, liens et invitations Discord activent et coupent les mêmes règles AutoMod natives que `/automod`, en gardant leurs rôles et leurs logs. Une règle refusée par Discord est signalée et son interrupteur revient en arrière
- **`/schedule`** : le rappel en MP affiche son titre et sa description dans des blocs corrects (des backticks traînaient à la fin)
- **Salons vocaux temporaires** : un bot n'en reçoit plus. Quand le salon 24/7 était aussi le salon de création, iHorizon se créait un nouveau « Salon de <bot> » chaque minute
- **`/tempvoice`** : le salon de création peut être retiré (un bouton, ou en vidant le menu), et le panneau ne casse plus quand ce salon a été supprimé
- **Commandes hors serveur** (`/fun` en MP ou en application utilisateur) : plus d'erreur « malformed key » en cherchant la signature de la carte
- **Honeypot** : bannit un spammeur déjà parti du serveur
- **Invitations** : les arrivées sont de nouveau comptées sur les serveurs qui n'ont rien configuré (une erreur les arrêtait avant le comptage), et les départs sont désormais déduits même sans salon d'au revoir (les compteurs ne faisaient que monter)
- **Statistiques** : `/stats ustats` comptait chaque message deux fois, les titres de `/gstats` sont traduits
- **Langues** : des variables brutes corrigées dans `/perm create-roles` (japonais), `/daily`, `/schedule`, les photos de profil et le résumé de la blacklist ; les emojis manquants s'affichent dans les messages épinglés, les erreurs Last.fm, le message de départ du welcomer, le panneau TempVoice et l'avis de salon vide de la musique ; textes français corrigés
- **Performances** : les réglages des serveurs sont mis en cache, les serveurs actifs obtiennent des réponses plus rapides
- Moins de bruit dans les logs d'erreurs : les refus de Discord pour accès ou permissions manquants sont attendus et ne sont plus enregistrés
- La commande partenaire `+fexini` est supprimée
- **Auto-hébergement** : toutes les erreurs et alertes restantes passent maintenant par le logger du bot (horodatage, shard, niveau), et les erreurs sont journalisées avec leur pile complète au lieu de `{}`, une seule fois (sur stderr) au lieu de deux
- **Auto-hébergement** : l'alerte de dépréciation `[DEP0169] url.parse()` n'apparaît plus dans les logs quand un lien musical est vérifié
- **H24/7** : quand son salon vocal est supprimé, le réglage H24/7 est effacé au lieu d'être retenté indéfiniment (avec une alerte dans les logs)
- **Auto-hébergement** : les shards ne parcourent plus les dossiers sources au démarrage : commandes, events, composants, fonctions et modèles SVG sont chargés depuis les fichiers générés `src/exports/` `bun run dev` les tient à jour, `bun run gen:exports` les régénère à la main, et le bot prévient au démarrage quand ils ne sont plus à jour. À chaque démarrage, le gestionnaire de shards compile aussi une seule fois le code d'iHorizon dans `dist/shard/bot.js`, et chaque shard démarre depuis ce seul fichier au lieu de ~700 fichiers sources (les traces d'erreur pointent toujours vers `src/`). `IHORIZON_NO_BUNDLE=1` fait tourner les shards depuis `src` comme avant, et une compilation ratée y revient toute seule
- **Auto-hébergement** : la base sqlite tourne en mode WAL avec un délai d'attente, plusieurs shards n'échouent plus avec « database is locked » ; avec Postgres, une lecture en échec n'écrase plus toute la configuration d'un serveur
- **Auto-hébergement** : les logs de commandes sont enregistrés en base de données (table `slash_logs`, gardés 90 jours) au lieu de `src/files/slash.log.json`, que chaque shard réécrivait en même temps (des logs se perdaient et tout le fichier était relu toutes les quelques commandes). Ils notent maintenant le nom complet de la commande (`/music play`, et non `/play`) et l'identifiant de l'utilisateur, commandes préfixées comprises. L'ancien fichier est déplacé en base au premier démarrage, puis renommé `slash.log.json.migrated`
- **Auto-hébergement** : seul le premier shard publie les commandes slash et crée les emojis d'application manquants au démarrage, au lieu que chaque shard le fasse (les autres ne font que lire les emojis, ce qui évite aussi des emojis en double à la première installation avec plusieurs shards)
- **`/music play`** : une suggestion modifiée après avoir été choisie (« Titre - Artiste (2:58) ») est cherchée sans sa durée, qui faisait échouer la recherche
- **Dashboard** : fini les erreurs « Dashboard rate limited » en naviguant : la limite de lectures est plus haute, la liste des serveurs et votre profil ne sont chargés qu'une fois pour toute la page, et un blocage ne se prolonge plus si vous continuez à cliquer
- **Confessions** : une confession envoyée pendant la publication d'une autre ne perd plus son log staff, les confessions non anonymes fonctionnent pour les membres sans avatar personnalisé, et les fils de discussion sont bien enregistrés
- **Confessions** : le cooldown s'applique désormais par serveur, couvre aussi les réponses, et les réponses s'arrêtent quand le module est désactivé
- **Confessions** : le bouton **Profil utilisateur** des logs exige la permission Exclure temporairement des membres et fonctionne même si l'auteur a quitté le serveur
- **Suggestions** : un message de moins de 5 mots reçoit désormais une explication et reste 10 secondes pour pouvoir être copié, et les pièces jointes sont conservées sur la suggestion
- **`/suggest accept`** : le message d'erreur s'affiche correctement quand la suggestion ne peut pas être mise à jour
- **`/economy shop`** : si le rôle ne peut pas être donné, le membre est prévenu et n'est plus débité
- `+shardinfo` (propriétaires du bot) répond désormais avec une image couvrant tous les shards : serveurs et membres par shard, état, ping, mémoire, sessions vocales et uptime. Un shard qui ne répond pas apparaît hors ligne au lieu de faire échouer la commande.
- **`/mod lock-all` et `/mod unlock-all`** : ne réinitialisent plus les permissions des salons pour le rôle : les salons privés devenaient visibles par tout le monde
- **`/unmute`** : le dit quand l'exclusion temporaire n'a pas pu être retirée, au lieu d'annoncer un succès
- **`/unban`** : fonctionne sur les serveurs de plus de 1000 bannissements, et ne journalise plus un débannissement qui a échoué
- **Tickets** : fermer ou rouvrir fonctionne quand l'auteur du ticket n'est pas dans le cache du bot, un changement de permission refusé affiche une erreur au lieu d'un faux succès, et le journal du ticket n'est écrit que si l'action a réussi
- **`/music pause`, `/music resume`, `/music skip`** : plus d'erreur quand le lecteur est déjà en pause ou en lecture, ni quand le salon texte du lecteur a été supprimé
- **`/unban-all`, `/utils massiverole`** : un second lancement sur le même serveur est refusé tant que le premier n'est pas fini (deux lancements se chevauchaient, et un unban-all pouvait oublier qui rebannir avec `undo`)
- **`/util untalk`** : refusé tant que le mode talk est actif dans un autre salon vocal, dont les membres restaient muets pour de bon quand il était remplacé
- **Giveaways** : le nombre de participations d'un giveaway en cours se met maintenant à jour en français aussi (il restait à 0), et le message du giveaway est toujours reconstruit depuis ses données plutôt qu'en modifiant son texte
- **Dashboard — Hall of fame** : les pages du starboard et du skullboard se chargent bien plus vite (leurs messages sont lus 100 par 100 au lieu d'un par un)
- **Dashboard — Lecteur musical** : un bouton **Précédent** rejoue le dernier morceau, et le lecteur répond aux touches multimédia du clavier et aux commandes média du système (lecture/pause, suivant, précédent) tant que sa page est ouverte, Linux (MPRIS) compris
- **Dashboard — Tickets ouverts** : les messages s'affichent comme sur Discord : émojis personnalisés (Nitro), mentions de membres, rôles et salons avec leur nom, gras/italique/souligné/spoilers, réponses avec le message cité, images en aperçu (spoilers floutés jusqu'au clic), stickers, couleur des embeds, et une étiquette BOT plus discrète
- **Dashboard — Bienvenue / Départ** : une barre de mise en forme au-dessus des messages (gras, italique, souligné, barré, spoiler, code, citation, Ctrl+B/I/U) et un bouton **{channel}** qui choisit un salon du serveur et insère sa mention ; les menus d'embed affichent les titres mis en forme comme sur Discord
- **Dashboard — Lecteur musical** : dans une playlist ou vos titres likés, survoler un titre change son numéro en bouton **Ajouter à la file**
- **Dashboard** : la barre de mise en forme (et **{channel}**) est aussi sur les tags, les embeds, les messages épinglés (sticky), le notifier, le message de niveau, les messages envoyés dans un salon et les réponses aux suggestions
- **Auto-hébergement** : `SHARD_LOGS_CHANNEL_ID` (facultatif) publie la vie de chaque shard dans un salon : prêt, reconnexion, reprise, déconnexion, mort ; la console dit aussi quand un shard qui se reconnectait a repris
- **Dashboard — Messages épinglés** : chaque salon peut maintenant utiliser un embed (seul ou avec le texte), comme `/sticky embed`
- **Activité Discord** : le lecteur musical d'iHorizon s'ouvre directement dans Discord depuis un salon vocal (bouton fusée) : la file, les paroles, vos playlists et les commandes, pour tout le monde dans le salon. Ouverte en MP, ou sur un serveur où iHorizon n'est pas, elle propose d'ajouter le bot
- **Titres likés** : le cœur du titre en cours ne disparaît plus pendant une minute après un like ou un unlike
- **Musique — paroles** : les paroles synchronisées s'arrêtent quand la musique est en pause, même juste après le début d'un morceau, et suivent en quelques secondes une pause, un passage ou un saut faits ailleurs (une commande, un bouton de panneau, un autre auditeur) au lieu de continuer
- **Dashboard — playlists** : la pochette d'une playlist est une mosaïque de ses premières pochettes (une seule, deux moitiés, une grande et deux petites, ou une grille 2×2), dans le lecteur, le menu « ajouter à une playlist » et sa page publique
- **Polonais** : iHorizon parle maintenant polonais (`/setlang` → **Polski**), et un serveur dont la région est la Pologne démarre en polonais. Le dashboard est aussi disponible en polonais
- **Commandes slash dans plus de langues** : les descriptions et les choix de chaque commande s'affichent aussi en allemand, italien, portugais brésilien et polonais dans le menu `/` de Discord (Discord n'a ni l'arabe ni le français vulgaire), et `/help` suit la langue du serveur en allemand, italien, portugais et polonais
- **Logs du serveur** : chaque log (bans, expulsions, boosts, salons, messages supprimés et modifiés, rôles, vocal, confessions, confirmations de `/setlogschannel`) est maintenant une carte : une couleur par type d'événement, l'avatar de l'auteur, la date, et les fichiers du message supprimé montrés dans la carte (ses embeds suivent juste en dessous). Un message modifié montre l'avant et l'après
- **Économie, config du serveur, anti-spam, 24/7, rappels, compteur de membres, invitations** : chaque réponse et chaque panneau est maintenant une carte, comme la modération. Le classement de l'économie montre votre rang et seul son auteur tourne les pages ; la liste des rappels est paginée
- **Traductions** : les derniers textes en anglais sont traduits : raisons des avertissements automatiques (anti-spam, images seulement, anti-exe, publicité), le message affiché quand AutoMod bloque un message, le rôle de dérogation vocale, le texte des images de bienvenue, les transcripts HTML, les noms de playlists, les boutons de `/updates` et les erreurs de `/embed`. La carte de bienvenue compte les langues au lieu d'en annoncer 11
- **Giveaways** : `/giveaway get-data` n'échoue plus sur un giveaway sans gagnant
- **Durées** : les temps affichés par le bot (limites d'utilisation, cooldowns…) sont espacés et lisibles, « 42 minute(s) 10 seconde(s) » au lieu de « 42minute(s)10seconde(s)583ms »
- **`/util talk` / `/util untalk`** : elles faisaient l'inverse de leur description depuis leur ajout : `/util talk` active maintenant le mode talk (rend muet tout le salon vocal sauf vous) et `/util untalk` le désactive
- **`/owner`, `/unowner`, `/blacklist`, `/unblacklist`, `/bledit`, `/blinfo`** : un membre qui n'y a pas accès reçoit maintenant une réponse au lieu de « L'application n'a pas répondu »
- **`/bledit`** : modifier la raison d'une personne qui n'est pas blacklistée ne l'ajoute plus à la blacklist par erreur
- **Règles de permission** : le propriétaire Discord du serveur passe toujours les règles de `/perm`, même juste après un redémarrage du bot
- **Avertissements** : le MP au membre n'indique plus que la sanction automatique n'a « pas été appliquée » alors qu'elle l'a été, et la note d'expiration s'affiche en petit au lieu d'un `-#` littéral
- **Blocage des bots** : les membres de la liste `/owner` du serveur peuvent de nouveau ajouter des bots sans que le bot soit banni et eux dégradés (comme pour la Protection)
- **Comptes trop récents** : le compte est désormais banni à l'arrivée qui atteint `maximum-join`, comme l'annonce la commande (il fallait une arrivée de plus)
- **PunishPub** : il utilise désormais les rôles de contournement de la règle AutoMod « Liens & publicités », au lieu de ceux de la première règle de mots-clés trouvée (Telegram ou invitations Discord)
- **Mode nuit** : quand iHorizon ne pouvait pas retirer Administrateur (ou le rendre le matin), par exemple parce que son rôle n'était pas le plus haut, il réessaie maintenant chaque minute jusqu'à y arriver au lieu d'attendre la nuit suivante, et ne prévient le propriétaire qu'une fois
- **Mode nuit** : le désactiver pendant la nuit (depuis `/nightmode` ou le dashboard) rend maintenant Administrateur aux rôles à qui il avait été retiré
- **`/nightmode`** : fermer le panel ou le laisser expirer ne remet plus un ancien état de la nuit, qui pouvait laisser des rôles sans Administrateur ou sauter une nuit
- **Liste des propriétaires** : seul le propriétaire du serveur Discord peut maintenant retirer quelqu'un de la liste (`/unowner`) ou blacklister / modifier l'entrée de blacklist d'un propriétaire (`/blacklist`, `/bledit`) ; les autres propriétaires peuvent toujours ajouter des propriétaires et blacklister les membres ordinaires
- **Permissions** : la liste des propriétaires (et le propriétaire Discord) passe toujours toutes les règles `/perm`, mais une commande sans règle leur demande maintenant sa permission Discord comme à tout le monde
- **Avertissements** : une exclusion de seuil ne raccourcit plus une exclusion plus longue déjà en cours (un tempmute de 2 jours qui atteignait « 3 = exclusion 1 h » se terminait au bout d'une heure) : la plus longue est conservée et le log le signale
- **Avertissements** : le log d'avertissement (avec la note du staff) et celui des retraits ne partent plus dans un salon `mods` ou `ihorizon-logs` visible par `@everyone` ; le salon de logs de modération de `/setlogs` reste utilisé tel que choisi
- **`/mod clearwarn`, `/mod clear-all-warns`** : effacer des avertissements (aussi depuis le dashboard) publie maintenant un log du staff avec le modérateur et le nombre d'avertissements retirés
- **`/mod warn`** : le propriétaire du serveur ne peut plus être averti, même par un membre au rôle plus haut (aussi dans le dashboard)
- **`/mod unwarn`** : un mauvais ID d'avertissement nomme maintenant le membre au lieu du modérateur
- **`/guildconfig setup`** : le salon `ihorizon-logs` laisse maintenant iHorizon y écrire même quand le bot n'est pas administrateur, et une création refusée (Gérer les salons manquant) est signalée au lieu d'un faux « Configuration du salon terminée »
- **`/setlogs`** : les débannissements (logs de modération) et les modifications de salons (logs des salons) sont de nouveau journalisés quand iHorizon n'est pas administrateur ; comme les logs de bannissement, d'expulsion et de rôles, ils demandent Voir les logs du serveur et Gérer le serveur
- **Bienvenue, rôles d'arrivée** : un rôle supprimé, ou passé au-dessus de celui d'iHorizon, n'empêche plus de donner tous les rôles d'arrivée ; les autres sont donnés
- **Bienvenue, carte de bienvenue** : le panel n'affiche plus la carte comme Activé alors qu'elle n'a jamais été activée (les nouveaux membres ne la recevaient pas)
- **Gestionnaire d'invitations** : quand iHorizon n'avait pas encore relevé les compteurs d'invitations d'un serveur (pas de Gérer le serveur ou de Voir les logs du serveur au démarrage), la première arrivée était créditée au propriétaire d'une ancienne invitation ; elle n'est maintenant créditée à personne et le décompte part de là
- **`/utils embed`** : les images envoyées en fichier ne sont plus enregistrées dans l'embed (elles n'existaient que sur le message du créateur, donc les tags, messages épinglés, tickets et le module de bienvenue affichaient l'embed sans elles) ; le message de sauvegarde le signale et conseille un lien d'image
- **`/utils embed`** : une image et une miniature envoyées en fichier ne s'écrasent plus l'une l'autre
- **`/utils embed`** : **Remplacer l'intégration** sur un message qu'iHorizon n'a pas envoyé explique maintenant que seuls ses propres messages peuvent être modifiés, au lieu de l'erreur brute de Discord ; un message supprimé est signalé comme inaccessible lors d'une copie ou d'un remplacement
- **`/utils embed`** : **Copier un embed** demande maintenant le lien du message au lieu de « Quel message voulez-vous inclure dans votre Embed ? »
- **`/authrestore force-join`** : les serveurs qui ont plus de 500 membres vérifiés à faire revenir sont maintenant restaurés par lots (la commande ne faisait rien du tout), et un ajout forcé refusé ou sans personne à ajouter le dit au lieu de rester muet ; la nouvelle clé est toujours remise, même si un lot échoue en route
- **`/authrestore set`, `/authrestore force-join`** : le MP de la clé n'annonce plus à la fois « MP bloqués » et « je vous ai envoyé le code » ; une configuration refusée n'affiche plus `undefined` comme clé ; le MP de l'ajout forcé nomme le serveur auquel la clé appartient ; l'option `role` est désormais obligatoire, la vérification en a besoin
- **`/authrestore delete`** : la confirmation n'affirme plus que la clé et les membres vérifiés sont effacés après 48 heures : ils sont conservés, et `/authrestore force-join` fonctionne toujours
- **`/util talk`, `/util freeze`** : le membre qui a activé le mode talk n'est plus rendu muet par celui-ci quand il revient dans le salon, et celui qui a gelé un salon n'en est plus déconnecté ; le mode talk laisse tels quels les membres déjà rendus muets par un modérateur, quitter le salon ne lève donc plus ce mute
- **`/utils leash`** : un membre en laisse ne peut plus s'échapper en quittant le salon de celui qui le tient ; les laisses durent maintenant la durée réglée dans le dashboard (elles s'arrêtaient toujours après 30 minutes), les laisses expirées ne comptent plus dans la limite, le message de limite affiche le maximum réglé, et la confirmation « n'est pas dans un canal vocal » n'apparaît que si le membre n'est vraiment pas en vocal
- **Sauvegardes** : un administrateur refusé sur `/backup create` ou `/backup load` apprend que le propriétaire peut ouvrir les sauvegardes avec `/backup manage`, au lieu d'un avertissement de « tentative d'abus »
- **`/util vkick`** : ne plante plus après avoir dit que le membre n'est pas sur le serveur
- **Messages de bienvenue, embeds de ticket** : quand l'invitant n'est pas trouvé, `{inviterUsername}` et `{inviterMention}` affichent « Inconnu » dans la langue du serveur et `{invitesCount}` affiche 0, au lieu de `unknow_user` et 1337
- **`/ticket panel`** : un code inconnu dans **Modifier le panneau d'intégration du canal de tickets** ne plante plus (« déjà répondu ») : l'éditeur dit que l'embed n'existe pas
- **`/ticket panel`, `/guildconfig set welcomer`** : un code d'embed invalide (avec un point, comme `CODE.embedSource`) est refusé comme un code inconnu, au lieu d'être enregistré puis de ne rien envoyer
- **Messages sticky** : si l'embed d'un sticky qui a aussi un texte est supprimé, le texte continue d'être republié seul (seul un sticky qui n'a plus rien à publier s'arrête)
- **Blacklist** : un membre blacklisté à la fois globalement et sur le serveur reçoit un seul MP et un seul ban (ceux de la blacklist globale), pas deux de chaque
- **Dashboard › Embeds** : l'embed du salon de ticket et les embeds par option des panneaux de tickets sont listés avec les embeds du serveur, dans « Utilisé par » et dans les menus des Tickets
- **`ihorizon-logs`** : les logs sont maintenant des cartes comme les autres salons de logs (nom du bot et date en bas, aucune notification), et ne sont publiés que dans un salon `ihorizon-logs` que `@everyone` ne voit pas : un salon public est ignoré (le log de retrait d'avertissement va alors dans un salon `mods` privé ou les logs de modération)
- **Honeypot** : le rapport de prise dans le salon de logs du honeypot est maintenant une carte comme les autres logs
- **Logs anti-spam** : la carte donne la sanction réellement appliquée, traduite (« Nouvelle sanction : mute », « a rendu muet… »), au lieu de « a **sanction** » et d'un `mute`/`kick`/`ban` brut
- **`/setlogs` › Supprimer tous les paramètres** : plus rien n'est consigné dans `ihorizon-logs` quand il n'y avait aucun réglage de logs à supprimer
- **`/authrestore set`** : refusée quand le serveur a déjà une clé, au lieu de la remplacer sans prévenir (et de bloquer qui la détenait) ; lancez d'abord `/authrestore delete` pour obtenir exprès une nouvelle clé
- **`/authrestore delete`** : fonctionne quand le message ou le salon du bouton a été supprimé, au lieu de ne jamais répondre
- **`/authrestore get`** : la réponse, qui liste vos membres vérifiés, n'est plus visible que par vous
- **Arrivée des membres** : avec le captcha, les rôles d'arrivée, la sauvegarde des rôles, le message et la carte d'accueil, le MP d'arrivée et les ghost-pings attendent maintenant que le membre tape le bon code (rien pour un membre qui échoue, laisse passer le temps ou part) ; le rôle à enlever du captcha, s'il est aussi un rôle d'arrivée, est toujours donné tout de suite. L'invitant est toujours crédité à l'arrivée, et nommé dans l'accueil publié après le captcha
- **Arrivée des membres** : un compte refusé par une porte (blacklists, blocage des bots, comptes trop récents, filtre de pseudos, captcha) n'a plus ni message d'accueil, ni MP d'arrivée, ni rôles d'arrivée, ni ghost-ping, ni message de départ, et sa note de sauvegarde des rôles est gardée ; chaque accueil attend maintenant environ 1,5 s que les portes décident
- **`/music play`** : les recherches par nom de chanson sont mémorisées 14 jours, si bien que la même recherche, ou une recherche avec une petite faute de frappe, est jouée tout de suite sans nouvelle recherche (les suggestions pendant la saisie aussi) ; les liens ne sont jamais mémorisés, et un morceau mémorisé qui ne se lit plus est oublié
- **Formulaires (modales)** : les réponses courtes sont de nouveau acceptées : `/gw go` prend une durée comme `1h` ou `5m`, un prix comme « VIP », un titre de panel de tickets comme « Aide » (un minimum caché de 5 caractères les refusait)
- **Formulaires (modales)** : fini les minimums absurdes : une option, une question ou un texte indicatif de ticket (« Bug », « Âge », « FAQ »), un titre ou un texte de menu de rôles, un nom (« Sport ») ou une description de rappel, une raison de ticket (« Aide »), le texte de l'image de bienvenue (« Salut {user} ») et le mois ou le jour d'anniversaire (« 5 ») sont acceptés ; plus de maximum caché de 20 caractères non plus
- **Google Forms** (dashboard) : reliez un formulaire Google à votre serveur : chaque réponse est postée sous forme de carte dans le salon choisi (les réponses, le membre qui a répondu, une mention « Test » pour les réponses de test, jamais de ping) et peut donner un rôle au membre indiqué dans une question (un ID Discord ou un pseudo ; seulement un rôle sous celui du bot, non géré) ; les réponses sont effacées quand le bot quitte le serveur
- **Google Forms** : le membre indiqué dans une réponse n'est plus reconnu que par son ID Discord, une mention ou son nom d'utilisateur exact (majuscules et minuscules ignorées), plus par son nom d'affichage : il n'est pas unique, le rôle pouvait aller à quelqu'un d'autre
- **`/custom bio reset`** (et le dashboard) : la bio du serveur est effacée, Discord affiche donc la description du bot en entier, liens compris, au lieu d'une copie coupée à 190 caractères
- **Messages de bienvenue** : plus perdus quand le rendu d'images est brièvement indisponible (gateway qui redémarre) : le rendu est retenté, un rendu bloqué est abandonné après 15 s, et la bienvenue part sans sa carte après 12 s au lieu de jamais
- **H24/7** : après un redémarrage, iHorizon reprend sa session vocale sans quitter le salon (la série du salon est gardée) : les shards qui hébergent un serveur en 24/7 démarrent en premier, et le 24/7 est restauré avant tout le reste au démarrage — avec beaucoup de shards, un shard tardif revenait après que Discord avait déjà lâché la session
- **Commandes slash** : les commandes nouvelles ou modifiées sont de nouveau publiées sur Discord (depuis l'activation de l'Activité Discord, Discord refusait toute mise à jour : `/guildconfig set boost-message` et d'autres changements récents n'apparaissaient jamais)
- **Mode nuit** : le choix du fuseau horaire répond de nouveau (26 fuseaux, désormais répartis sur deux menus : Discord autorise 25 options et refusait toute la réponse)
- **Commandes en préfixe** : un rôle donné par son nom est trouvé même avec d'autres majuscules ou minuscules, des espaces tapés `_` ou `-`, des décorations autour, ou une petite faute de frappe (quand un seul rôle est aussi proche)
- **Logs de messages** : un message modifié s'affiche en diff coloré de ce qui a changé, avec un peu de contexte, au lieu du texte entier deux fois
- **Notifier** : des clés Twitch absentes n'arrêtent plus les autres plateformes (YouTube se taisait aussi), et un post ne peut plus être annoncé de nouveau à chaque vérification
- **Blogger** : `/blogger config message` définit votre propre message pour les nouveaux articles, avec le titre, l'auteur, le lien et le nom du blog où vous voulez — depuis la commande ou le module Blogger du dashboard
- **Démarrage** : les emojis du logo ne sont plus renvoyés à chaque démarrage
- **Démarrage** : pendant un redémarrage, une commande ne peut plus être mise à terre par une icône encore en cours de création — une icône pas encore prête affiche un petit symbole de remplacement au lieu d'échouer, et se corrige d'elle-même dès que l'icône est disponible
- **Auto-hébergement** : `.env.example` contient `KICK_CLIENT_ID` et `KICK_CLIENT_SECRET` pour le notifier Kick (une application créée dans les paramètres développeur de Kick) ; Bluesky et Mastodon ne demandent aucune clé
- **Développeurs** : tout le code passe ESLint (de vrais types au lieu de `any`, code mort retiré, même comportement), et un hook pre-commit régénère `src/exports` à chaque commit (activé par `bun test` ou `bun run hooks`) ; un test échoue s'ils ne sont pas à jour. `instanceof` n'est plus utilisé nulle part (une règle ESLint l'interdit) : les commandes hybrides lisent leurs arguments par le résolveur `options()` et leur auteur avec `authorOf()`, et tout le reste passe par des tests de forme (`core/functions/typeGuards.ts`), qui marchent aussi avec des doublures de test et une deuxième copie de discord.js
- **Commandes en préfixe** : `/gay`, `/trans` et `/stench` acceptent aussi l'ID d'un utilisateur qu'iHorizon n'a pas encore vu, et `/util bringall` trouve aussi sa catégorie à partir d'une mention ou d'un nom
- **`/gw end`** : en français, la sous-commande s'appelle `/gw finir` (il était écrit « finnir »)
- **`/gw go`** : en commande textuelle, l'alias `+ggo` devient `+giveaway`
- **Dashboard › Avertissements** : le bouton Enregistrer est de retour (les réglages ne pouvaient pas être enregistrés)
- **Dashboard › Embeds** : un bouton **Variables** (bienvenue, boosts, tickets, giveaways) avec l'explication de chacune, et les emojis et variables directement dans le titre, l'auteur, le pied de page et les champs
- **Dashboard › Permissions** : page refaite. Une règle couvre plusieurs commandes d'un coup, choisies dans une fenêtre avec recherche (par nom ou par ce qu'elles font) et groupes entiers ; les niveaux montrent leur rôle, leurs membres et le nombre de commandes qu'ils ouvrent ; les limites se règlent aussi sur plusieurs commandes. Une règle ignorée par iHorizon (commande disparue, ou sous-groupe comme `/guildconfig set`) est signalée, avec un bouton pour la corriger
- **Dashboard** : le choix de la langue a son propre menu, avec les drapeaux, et les listes s'utilisent au clavier
- **Dashboard › Assistant** (téléphone) : le panneau tient dans la partie visible de l'écran quand le clavier est ouvert, son en-tête ne disparaît plus, la page derrière ne défile plus et le clavier ne s'ouvre qu'en touchant le champ
- **Dashboard** (téléphone) : un module qu'on ne peut pas ouvrir (réservé aux administrateurs ou au propriétaire) ne défile plus pour rien, et a une flèche pour revenir aux modules du serveur en haut à gauche, comme chaque module ; une page ouverte depuis le bas d'une liste s'ouvre en haut
- **ihorizon.org** (téléphone) : la page du code ne défile plus sur le côté
- **Les commandes en préfixe** ne répondent plus deux fois : une commande qui affiche un message de chargement puis son résultat — comme `=derank` — modifie désormais ce premier message au lieu d'en poster un second (les commandes slash le faisaient déjà)
- **Captcha** : `/security mode-captcha` peut donner à chaque nouveau membre son captcha dans **son propre fil privé**, supprimé une fois le captcha réussi ou raté : ceux qui arrivent en même temps ne voient plus ceux des autres. Le salon de vérification reste le mode par défaut, et le mode se règle aussi depuis le module Sécurité du dashboard. Le code est maintenant accepté quelle que soit la casse, et les espaces en trop sont ignorés. `/security délai-captcha` règle maintenant le temps laissé pour le résoudre, de 30 à 600 secondes (2 min 30 par défaut), aussi depuis le module Sécurité du dashboard
- **Bienvenue / au revoir** : quand un message de bienvenue ou de départ utilise à la fois l'image bannière et un embed, la bannière s'affiche maintenant dans l'embed (comme son image) au lieu de flotter en pièce jointe en dessous — sauf si l'embed a déjà sa propre image
- **Démarrage** : quand Discord limite l'API (le 429 « you are being blocked » avec un long retry-after), iHorizon ne reste plus bloqué sans le moindre log — il dit qu'il attend la fin de la limite, réessaie tout seul et démarre dès qu'elle est levée. Un `TOTAL_SHARDS` numérique dans le `.env` saute désormais aussi cette requête, pour qu'un démarrage limité ne puisse pas bloquer les shards
- **Honeypot** : le nettoyage après un compte attrapé ne parcourt plus les fils archivés de chaque salon (`fetchArchived` avec `fetchAll`), qui envoyait une requête par page et par salon et pouvait faire basculer Discord en limite globale de requêtes (l'IP du bot bloquée ~30 min). Le nettoyage couvre toujours tous les salons et fils actifs, et les messages d'un compte banni restent supprimés des fils archivés par la suppression native de Discord
- **Performance** : la fonction « photos de profil » ne re-fetch plus toute la liste des membres d'un serveur toutes les 45 secondes (une requête par tranche de 1000 membres — le plus gros consommateur de requêtes Discord du bot). Le cache de membres est maintenant rempli une fois puis rafraîchi au plus toutes les 10 minutes, seulement s'il est incomplet, et les réglages de la fonction sont lus depuis le cache
