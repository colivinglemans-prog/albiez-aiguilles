# Albiez — site vitrine

Site vitrine de l'appartement de montagne d'Albiez-Montrond (Savoie).
Projet **distinct** de `coliving-barbusse` : autre bien, autre entité juridique (SCI),
autre domaine, autre déploiement Vercel.

## Stack

Next.js 16.4.5 · React 19.3 (App Router, Turbopack) · TypeScript · Tailwind CSS v4 · npm

```bash
npm run dev     # développement
npm run build   # build de production
npm run lint    # ESLint
npm run typecheck   # tsc --noEmit
npm test            # tests unitaires (vitest, sans réseau)
npm run test:deploy # contrôles post-déploiement contre la prod (voir « Tests et surveillance »)
```

## Domaine

`albiez-aiguilles.fr`, acheté le 2026-08-07.

Le site se sert de la forme **`www.`** — c'est la valeur de `SITE_URL` (`lib/property.ts`),
donc celle qui figure dans les canonical, les hreflang, le sitemap et l'Open Graph.
L'apex doit **rediriger vers `www`**, jamais l'inverse : servir les deux revient à publier
deux fois le même site.

Une seule ligne à changer si le domaine bouge un jour — `SITE_URL` — et tout suit.

Registrar **OVH** (serveurs de noms `dns106.ovh.net` / `ns106.ovh.net`). Les deux domaines
sont rattachés au projet Vercel, avec la redirection apex → www en 308 configurée côté
Vercel. Enregistrements DNS en place dans la zone OVH depuis le 2026-08-07 :

| Type | Sous-domaine | Cible |
|------|--------------|-------|
| `A` | `@` | `76.76.21.21` |
| `CNAME` | `www` | `cname.vercel-dns.com.` |
| `TXT` | `@` | `google-site-verification=rcZ_QCptLeTa0v9kL5IlYEyeN4m5ngjx1_469tXuhaY` |

**Chez OVH, la racine s'écrit `@`, et le champ Sous-domaine est obligatoire.** L'interface le
dit (« Utilisez @ pour la racine du domaine ») là où la documentation OVH en anglais écrit
« leave blank » : un champ vide garde le bouton de validation grisé. Deux heures perdues le
2026-08-31 à chercher un contournement pour une réponse écrite dans l'aide du champ.

Le `TXT` de vérification **cohabite** avec le `SPF` sur l'apex — c'est une entrée à *ajouter*,
jamais une valeur à remplacer. Écraser le `SPF` (`v=spf1 include:mx.ovh.com -all`, en rejet
strict) ferait rejeter tous les mails sortants du domaine. Le jeton n'est pas un secret : il
est public dans la zone DNS par nature.

`www` est en **CNAME** et non en `A` : Vercel sert ce nom depuis plusieurs adresses et les
fait évoluer (il renvoie aujourd'hui `76.76.21.142` et `66.33.60.66`, pas le `76.76.21.21`
de l'apex). Un `A` en dur sur `www` deviendrait un point de panne silencieux le jour où ces
adresses changent. L'apex n'a pas le choix — la norme DNS interdit un `CNAME` sur un nom qui
porte déjà `SOA`, `NS` et `MX`.

La mise en service a demandé de supprimer les vestiges du parking OVH : l'`A` de l'apex
pointait sur `213.186.33.5`, et deux `TXT` au format interne des redirections OVH traînaient
(`1|www.albiez-aiguilles.fr` sur l'apex, `3|welcome` sur `www`). Ce dernier bloquait la
création du `CNAME`, un `CNAME` ne pouvant coexister avec aucun autre enregistrement sur le
même nom. Les `MX` et le `SPF` d'OVH Mail sont à laisser intacts.

## Dépôt public : garde-fous git

- **`data/` est en liste blanche** dans le `.gitignore` : tout y est ignoré sauf les fichiers
  nommés (`reviews.json`, `guidebook-airbnb.md`). Les archives de revenus de la SCI
  (`historique-*`, `archive-albiez.*`) restent hors du dépôt. Versionner un nouveau fichier de
  `data/`, c'est l'ajouter à cette liste après avoir vérifié qu'il ne contient ni donnée
  voyageur ni chiffre de la SCI.
- **Hook avant commit** `.githooks/pre-commit` → `garde-commit` du socle (v3.32.0) : il refuse
  un fichier ignoré ajouté de force, un `.env*`, la valeur d'un secret de `.env.local` et un
  export de réservations. Il s'active par `git config core.hooksPath .githooks` (déjà posé dans
  le clone de ce poste, donc dans tous ses worktrees) et exige `node_modules` (`npm ci`).
  **Un agent ne passe jamais `--no-verify`** sans l'accord explicite de l'hôte.
- **En CI** (`ci.yml`, étape `garde-commit`, socle ≥ v3.35.0) : le même contrôle, commit par
  commit, sur chaque PR et chaque push (checkout en `fetch-depth: 0`). Il **détecte** seulement :
  le dépôt est public, un échec veut dire que le contenu est déjà en ligne → prévenir l'hôte
  (rotation du secret, ou réécriture de l'historique et purge GitHub).

## Déploiement

Projet Vercel **`albiez-aiguilles`** (équipe `colivinglemans-progs-projects`).

**Le déploiement passe par l'intégration Git de Vercel, active depuis le 2026-11-08**
(décision de l'utilisateur du 2026-11-07), comme Barbusse : **un push sur `main` est un
déploiement de production**, chaque autre branche poussée une preview. Albiez d'abord,
vérifier, puis Barbusse (ordre du socle). `post-deploy.yml` se déclenche sur chaque
`deployment_status` réussi. Avant de pousser `main`, vérifier qu'aucun commit en attente ne
partirait en prod sans le vouloir ; une branche de travail poussée en même temps que `main`
double les déploiements (preview + prod contrôlées en même temps, quota Beds24 partagé —
issues 21 et 22, voir « CI et workflows »).

La CLI ne sert plus qu'en secours, ou pour une preview à la demande :

```bash
npx vercel deploy --prod --scope colivinglemans-progs-projects   # secours seulement
npx vercel --scope colivinglemans-progs-projects                 # preview
```

⚠️ **Le `--scope` n'est pas décoratif.** Sans lui, `npx vercel --prod` répond
`{"status":"error","reason":"deploy_failed","message":"Not authorized"}` (constaté le
2026-09-01) alors que `vercel whoami`, `vercel teams ls` et `vercel project ls` passent tous
les trois : la lecture trouve l'équipe, l'écriture non. Le message ne dit rien de la portée,
d'où la fausse piste d'un token expiré.

⚠️ **Le preset de framework doit rester `nextjs`** sur le projet. Il était vide au départ,
parce que le projet a été créé par `vercel project add` et non par le flux interactif de la
CLI, qui est le seul à faire la détection. Sans lui, le build réussit, le déploiement passe
en `READY`… et **toutes les routes renvoient 404** : Vercel ne câble ni les fonctions ni le
routage Next.js. Symptôme trompeur, à connaître.

`ssoProtection` est **désactivé** : les URLs `*.vercel.app` sont publiques, ce qui permet de
tester depuis un téléphone sans se connecter à Vercel. À remettre sur
`all_except_custom_domains` une fois le domaine en service, pour éviter que Google indexe le
site deux fois (les canonical pointent déjà tous vers le domaine, le risque est faible mais
inutile).

## Tests et surveillance

Deux familles, deux configurations vitest (4.x, même majeure que le socle) :

| Commande | Config | Quoi |
|---|---|---|
| `npm test` | `vitest.config.ts` | Tests unitaires hors réseau, `tests/**/*.test.ts` **sauf** `tests/deploy/**`. |
| `npm run test:deploy` | `vitest.deploy.config.ts` | Contrôles d'un site **déployé** (production par défaut), en lecture seule. `TZ=Europe/Paris`. |

Le moteur des contrôles est celui du socle (`@sejour/socle/testing/deploy`, depuis v3.9.0) ;
ce dépôt ne fournit que ses **attendus**, dans `tests/deploy/site.ts` (`satisfies DeploySite`).
Règle : chaque valeur y est **importée** du code (`lib/property.ts`, `lib/legal.ts`,
`lib/seasons.ts`, `lib/reviews.ts`, `app/robots.ts`, `app/globals.css`, le dossier
`app/api/cron/`), jamais recopiée. Les contrôles propres à Albiez sont dans
`tests/deploy/albiez-checks.ts` : rotation du samedi publiée pendant les vacances d'hiver à
venir (sans jamais dire quels jours — Beds24 seul en décide), mentions légales (JUARISAL et son
SIREN présents, celui de l'entreprise du Mans absent), couleur primaire servie égale à
`--site-primary` de `app/globals.css`, et code de la boîte à clés absent des pages.

Variables lues par `test:deploy` : `DEPLOY_BASE_URL` (défaut : `SITE_URL`), `DEPLOY_LEVEL`
(`vital` ou `full`, défaut `full`), `DEPLOY_ONLY` (identifiants ou préfixes `calendar.`),
`DEPLOY_REPORT`. Secrets facultatifs : `BEDS24_MONITOR_TOKEN`, `DEPLOY_VIEWER_PASSWORD`. Un
secret absent donne `skip`, jamais un vert. **Rien n'imprime un corps de réponse** : les logs
Actions d'un dépôt public sont publics, un résultat ne porte que des compteurs.

- `vital` : calendrier complet sur 12 mois, Beds24 cote un séjour libre et refuse un séjour
  bloqué, `robots.txt`, accueil indexable avec `#reserver`, `llms.txt` servi, portes du
  dashboard, jeton forgé, fuites dans 40 pages publiques, API de disponibilité sans montant.
- `full` : tout `vital`, plus sitemap (150 URL), hreflang, négociation de `/`, apex → www,
  `llms.txt` (liens, chemins, faits, politique d'annulation), routes de cron en 401, mauvais
  mot de passe, chemins détournés, viewer de surveillance, et les contrôles Albiez.
  **Jamais de cron en `vital`** : un cron ouvert par erreur s'exécuterait à chaque appel. Les
  six crons de `app/api/cron/` (`beds24-backup`, `beds24-keepalive`, `events-watch`, `indexing`,
  `messages-voyageurs`, `price-grid`) appellent `verifyCronAuth` en première ligne, qui refuse
  si `CRON_SECRET` manque ; le contrôle les découvre seul en lisant le dossier.

`albiez.keyBoxCode` ne tourne **qu'en local** : le code ne va jamais dans GitHub, donc le
contrôle donne `skip` en CI. Pour le lancer, exporter `ALBIEZ_CODE_BOITE_A_CLES` le temps de
la commande, sans l'afficher, avec `DEPLOY_ONLY=albiez.keyBoxCode`.

**La politique d'annulation est une donnée** : `CANCELLATION_POLICY` dans `lib/property.ts`
(« Limitée », alignée sur Airbnb : 100 % à J-14, 50 % à J-7, décision du 2026-11-07).
`llms.policies` en cherche les nombres dans `llms.txt`. Les phrases restent dans
`llms.txt` et les dictionnaires, à réécrire ensemble.

**État au 2026-11-07** (premier passage réel) : `vital` 10 OK, 2 sautés. `full` 27 OK, 7
sautés, **3 KO connus**, tous des textes publiés à reprendre et non des pannes :
`llms.structure` (`llms.txt` cite la racine nue, qui répond 307 par conception),
`llms.coverage` (`/en`, `/de`, `/es`, `/it` absents de `llms.txt`), `llms.policies`
(`llms.txt` ne dit rien de l'annulation ; 14, 7 et 50 y figurent par hasard — 14 juillet,
7 h, 50 m — seul 100 manque).

### CI et workflows

| Fichier | Déclencheur | Rôle |
|---|---|---|
| `.github/workflows/ci.yml` | push, PR | lint, types, `npm test`, build. **Aucun secret.** |
| `.github/workflows/surveillance.yml` | :45 chaque heure (`vital`), 06:45 Paris (`full`), manuel | Appelle `deploy-checks.yml` du socle. |
| `.github/workflows/post-deploy.yml` | `deployment_status` réussi | `full` sur le domaine en production, sur l'URL du déploiement en preview ; alerte en production seulement. `BEDS24_MONITOR_TOKEN` transmis **en production seulement** depuis le 2026-12-11 (une preview contrôlée en même temps épuisait le quota Beds24 de 5 min : fausses alertes n° 21 et 22). |

Le workflow du socle est appelé **par SHA** : `634e913…` = v4.6.0 dans `surveillance.yml` depuis le 2026-12-20, avec
`confirm_run_status: true` (un premier échec non confirmé laisse le run vert, plus d'e-mail GitHub ; ntfy et issue
inchangés) ; `f5165f9…` = v4.2.0 dans `post-deploy.yml`, qui reste rouge dès le premier échec
(règle des deux relevés `DEPLOY_CONFIRM_AFTER: "2"`, entrée `environment`
branchée dans `post-deploy.yml` : hors production, `calendar.matchesBeds24` est sauté), jamais par tag : à changer en même temps que la ligne du socle dans
`package.json`. `permissions: {}` au niveau du
workflow, `contents: read`, `issues: write`, `actions: read` au niveau du job appelant. Le
cron GitHub est en UTC : le passage `full` a deux déclenchements candidats (04:45 et 05:45
UTC) et ne garde que celui qui tombe à 6 h 45 à Paris. Le `:45` décale les appels Beds24 du
`:15` de Barbusse.

Les alertes : issue `surveillance-ko` (identifiants des contrôles et lien du run, **rien
d'autre**) et notification ntfy (détail). Un passage `full` sans aucun run vert depuis 26 h
alerte aussi.

**Secrets GitHub** (*Settings → Secrets and variables → Actions*, secrets de dépôt).
`BEDS24_MONITOR_TOKEN`, `NTFY_TOPIC` et `VERCEL_AUTOMATION_BYPASS_SECRET` sont posés ;
`DEPLOY_VIEWER_PASSWORD` est attendu par `surveillance.yml` (absent, le contrôle viewer est en
`skip`). Les noms se relisent avec `gh secret list` (compte propriétaire du dépôt), jamais les
valeurs.

| Secret | Valeur |
|---|---|
| `BEDS24_MONITOR_TOKEN` | Refresh token `read:inventory` **du sous-compte Albiez** (celui de Barbusse répond 401 sur 346417). Dédié à la surveillance, distinct des trois jetons du site. |
| `DEPLOY_VIEWER_PASSWORD` | Mot de passe d'un compte viewer réservé à la surveillance (`DASHBOARD_PASSWORD_VIEWER_SURVEILLANCE` sur Vercel), révocable seul. |
| `NTFY_TOPIC` | URL complète du topic ntfy des alertes. |
| `VERCEL_AUTOMATION_BYPASS_SECRET` | Jeton de contournement de la protection Vercel des previews (sinon les contrôles lisent la page de connexion, 302). Resynchronisé avec Vercel le 2026-11-20. Transmis par `post-deploy.yml`. |

Pas d'environnement GitHub `surveillance` : un job qui appelle un workflow réutilisable
n'accepte pas la clé `environment`. Le post-déploiement ne reçoit pas le mot de passe viewer :
l'URL d'un déploiement (`*.vercel.app`) est hors de `allowedHosts`, et le moteur refuserait de
l'y envoyer.

**Battement de cœur des crons (depuis le 21/11/2026, socle v3.38.0)** : les 6 crons
(`beds24-backup`, `beds24-keepalive`, `events-watch`, `indexing`, `messages-voyageurs`, `price-grid`) appellent
`beat(nom, "ok" | "error")` (`lib/heartbeat.ts`) en fin de passage réel, jamais en `?dry=1`. Clés
Upstash `albiez:heartbeat:<nom>` et `…:ok` (expiration 30 j, `kvStore().setEx`). Retards
tolérés : messages 30 min, grille 90 min, indexation 26 h, keepalive et veille événements 8 jours.
`GET /api/health/heartbeat`, **publique** (hors `matcher` de `proxy.ts`), répond 200 ou 503 avec
un compte seulement, jamais un nom ; elle envoie l'alerte ntfy « Albiez — N cron(s) en retard »
une fois par changement d'état, au **2e appel de suite** qui voit le retard (`confirmAfter: 2`,
socle v4.2.0 : l'attente `pending` vit dans l'état `albiez:alert:heartbeat`, sans expiration ;
l'état confirmé n'est écrit **qu'après** un envoi réussi), puis
« rétablis » en priorité 1. Délai de grâce au démarrage : `overdueWithGrace` du socle
(`…:watched-since`, sans expiration). Appelée par la surveillance GitHub (check `heartbeat`,
`warning`) et par un job cron-job.org toutes les 15 min. Un cron ajouté doit entrer dans
`EXPECTED_CRONS` (test `tests/heartbeat-coverage.test.ts`).

## Beds24

Propriété **346417** (`BEDS24_PROPERTY_ID`), hébergée dans un **sub account** Beds24 dédié à
la SCI, distinct de celui de Barbusse. Un sub account est une frontière d'API : vérifié le
2026-08-07, le token de Barbusse ne retourne que sa propre propriété `303771` et répond
`401` sur `346417`. Il faut donc **un token propre à Albiez**, généré depuis le sub account
lui-même — celui de Barbusse ne sert à rien ici, quels que soient ses scopes.

| Script | Rôle |
|--------|------|
| `scripts/beds24-setup.mjs <INVITE_CODE>` | Échange un invite code contre un `refreshToken` (à faire une fois). L'invite code se génère **connecté au sub account Albiez** : *Settings → Apps & Integrations → API*, valable quelques minutes. |
| `scripts/beds24-test.mjs [propertyId]` | Test de connexion : liste les propriétés du compte, vérifie que `346417` en fait partie, puis affiche disponibilités et réservations à 90 jours. |
| `scripts/sync-reviews.mjs [--dry-run]` | Récupère les avis Airbnb via `GET /channels/airbnb/reviews` et ajoute les nouveaux à `data/reviews.json`. Voir *Avis*. |

Les scripts lisent `.env.local` (`process.loadEnvFile`) : `BEDS24_REFRESH_TOKEN` ou, à
défaut, `BEDS24_API_TOKEN`. Le **refresh token est la bonne forme** : un token longue durée
ne porte que des scopes de lecture, et celui de Barbusse a fini par être refusé en local
(`401 Token not valid`) alors que la valeur stockée sur Vercel, elle, fonctionne toujours —
un token qui traîne dans un `.env.local` dérive de celui qui est réellement en service.

La connexion est **en service depuis le 2026-08-28** : `BEDS24_REFRESH_TOKEN` est dans
`.env.local` et `scripts/beds24-test.mjs` passe. Le compte ne contient que la propriété
`346417`, avec **une seule room, `715147`** — c'est cet ID qu'attendra le calendrier, à
sortir en variable d'environnement au même titre que le property ID. L'endpoint
`/properties` renvoie `room types : aucune` alors que les disponibilités de `715147`
remontent bien : la liste des propriétés n'inclut pas les rooms par défaut, ne pas en
conclure que la propriété est vide.

Sur Vercel, le property ID et les jetons Beds24 sont posés depuis le 2026-09-11 (au
2026-08-28, le projet n'avait encore aucune variable) : voir « Variables d'environnement ».

Le property ID **n'est jamais écrit en dur** : il vient de `BEDS24_PROPERTY_ID`, pour que le
site puisse être redéployé pour un autre bien sans toucher au code.

### Rotation du samedi (hiver)

Pendant l'hiver, on ne loue qu'en semaine complète du samedi au samedi. La règle est posée
**uniquement dans Beds24**, à la main, par l'override quotidien `noCheckInOrCheckOut` du
CALENDAR sur tous les jours qui ne sont pas un samedi. De là elle part sur les trois canaux :
Booking.com (*closed to arrival / closed to departure*), Airbnb (CTA/CTD, envoyés quel que
soit le sync type) et le moteur de réservation direct.

⚠️ **Rien dans ce dépôt ne doit décrire quels jours sont fermés.** Ni une liste, ni un calcul
à partir des vacances scolaires, ni un test sur le jour de la semaine : Beds24 fait foi, et
une seconde définition divergerait dès la première exception — une semaine rouverte en
janvier, un samedi fermé pour travaux. Un script a existé une demi-journée qui calculait ces
dates depuis les vacances scolaires du socle et les écrivait par l'API : **supprimé le
2026-09-01**, le jour même où les dates réellement posées s'en sont écartées. Ne pas le
réintroduire.

**Pourquoi le calendrier et non les cases « Check-in / Check-out Allowed » d'un Fixed Price**,
qui font la même chose sur le papier : les prix d'Albiez viennent de Beyond Pricing, qui écrit
`price1` et `minStay` au calendrier. Un Fixed Price « vacances scolaires » ferait deux sources
de prix sur les mêmes dates. Par ailleurs le marquage des jours barrés sur la page de
réservation Beds24 (CSS `.datenci` / `.datenco`) ne fonctionne **que** pour des règles posées
au calendrier. Beyond ne touche jamais à `override` : les deux écritures cohabitent.

Où c'est : **CALENDAR → ligne Override → clic sur la case du premier jour**, puis la valeur et
une date de fin. Si la ligne n'apparaît pas, elle est masquée dans les réglages de lignes du
calendrier. La propagation aux canaux se fait « au prochain changement de prix ou de
disponibilité, ou au maximum sous 24 h » — pousser un *Update* dans CHANNEL MANAGER pour la
voir tout de suite. Doc :
[Dynamic Multi Calendar](https://wiki.beds24.com/index.php/Dynamic_Multi_Calendar#Override),
[aide du champ](https://wiki.beds24.com/index.php/Setting/calendar2override).

**État posé pour l'hiver 2026-27** (relevé le 2026-09-01, à titre de constat — Beds24 reste la
référence) : 20-25/12, 27/12-01/01, puis 17/01 → 12/03 en continu, samedis exceptés. Les
rotations libres tombent donc les 19/12, 26/12, 02/01, puis chaque samedi du 23/01 au 13/03.
La semaine du 02/01 n'est pas protégée : elle est déjà occupée par une réservation 05→11/01
hors rotation.

**Le site reflète ces règles, il ne les déduit pas** : `contraintes()` lit `includeOverride`
dans le même appel que le séjour minimum et renvoie `sansArrivee` / `sansDepart`, que
`/api/disponibilites` sert au calendrier de la vitrine. Aucun test sur le jour de la semaine
côté site.

Sans ça, le tunnel s'arrêtait sans expliquer pourquoi : la sélection passait, puis la page
Beds24 répondait « Pas de check-in 24 févr. » avec un prix nul. Le moteur de réservation, lui,
a toujours appliqué la règle — c'est vérifiable sans navigateur avec
`node scripts/devis-beds24.mjs 2027-02-24 2027-03-03`, qui renvoie ce `warn`.

## Frais fixes par canal

Deux emballages pour deux publics, et ce **n'est pas une incohérence à corriger**.

| | Ménage | Linge | Total fixe |
|---|---|---|---|
| **Direct / Airbnb** | 60 € | **optionnel**, 15 €/personne | 60 € + option |
| **Booking** | 40 € | **obligatoire**, 20 € serviettes + 20 € draps | 80 € |

Le raisonnement : les séjours Booking sont plus courts — **3,1 nuits de moyenne contre 4,8
tous canaux confondus** — et ce public est moins enclin à apporter son linge. D'où un forfait
tout compris, quitte à baisser la ligne ménage pour que le total reste tenable.

En direct et sur Airbnb, le séjour est plus long et le voyageur de montagne apporte souvent
ses draps : le linge y reste une option à 15 €/personne.

⚠️ Le mot « inclus » sur le site et dans les messages signifie **rien à payer en plus** de ce
qui a été réglé — pas « sans ligne au décompte ». Le ménage apparaît en ligne séparée chez
Booking et en direct, et il est fondu dans le prix à la nuit chez Airbnb. Dans les trois cas
il est déjà payé, et c'est la seule chose que le voyageur ait besoin de savoir.

**Ce tableau se lit aussi dans les messages de confirmation**, qui disent trois choses
différentes selon le canal : [docs/auto-actions-beds24.md](docs/auto-actions-beds24.md). Ces
messages sont des Auto Actions Beds24 — **l'API v2 ne les expose pas**, ni en lecture ni en
écriture, donc le fichier est leur seule copie versionnée et toute modification faite dans
l'interface Beds24 doit y être recopiée à la main. Le tri par canal s'y fait sur `[APISOURCE]`,
qui rend `0` en direct, `19` sur Booking.com et `46` sur Airbnb.

## Historique des canaux (statistiques antérieures)

Le lien Airbnb → Beds24 **ne rétro-importe pas l'historique** : il synchronise les séjours en
cours et à venir au moment du branchement, rien d'autre. Vérifié le 2026-08-28, le compte
Beds24 ne contient aucune réservation, toutes dates confondues. L'antériorité vient donc d'un
**export CSV** de l'espace hôte Airbnb (« historique des transactions »), converti par
`scripts/import-airbnb-history.mjs` en `data/historique-airbnb.json`.

Le choix de l'archive plutôt que d'un backfill dans Beds24 est délibéré : le token a bien
les scopes `write:bookings`, mais **Beyond Pricing lit ce même compte**. Y injecter des
séjours reconstitués fausserait ses analytics de revenu.

⚠️ **Les fichiers de sortie sont gitignorés, et doivent le rester** : ce repo est **public**
et l'archive contient le chiffre d'affaires de la SCI ligne par ligne. Le script, lui, est
versionné — il ne contient aucune donnée. Personne ne se souvient de la raison pour laquelle
le repo a été rendu public ; il n'y a aucune contrainte technique qui l'impose, Vercel
déployant aussi bien un repo privé. Le passage en privé reste donc une option à tout moment.

**La production lit l'archive depuis une variable d'environnement** (décision du 2026-08-28,
usage strictement interne, pas d'optimisation recherchée). Le script écrit à côté du JSON une
forme compacte prête à coller :

```
node scripts/import-airbnb-history.mjs <export.csv>
# -> data/historique-airbnb.json       (lisible, pour inspection)
# -> data/historique-airbnb.env.txt    (HISTORIQUE_AIRBNB=... sur une ligne)
npx vercel env add HISTORIQUE_AIRBNB production   # coller la valeur
```

Point à surveiller le jour où le dashboard se branchera : **16,5 Ko pour Airbnb seul**. Avec
Booking, Abritel et le direct, l'ensemble approchera le budget total de variables
d'environnement d'un déploiement Vercel — à vérifier à ce moment-là, avec le repo privé ou un
stockage externe comme repli.

**L'archive ne couvre qu'Airbnb.** Il y a aussi du Booking, de l'Abritel et des réservations
directes : tant qu'ils n'y sont pas, ces chiffres ne décrivent pas l'activité et **aucune
statistique ne doit être présentée comme telle**. Chaque canal aura son propre export et son
propre importeur (`data/historique-<canal>.json`, champ `canal` déjà présent dans chaque
entrée) ; le dashboard les fusionnera. À partir de maintenant, le direct et les canaux
connectés passent par Beds24, donc l'archive ne concerne que l'antérieur.

Trois pièges du format Airbnb, tous traités par le script :

| Piège | Détail |
|-------|--------|
| **Ordre inverse** | L'export est chronologique inverse : pour cinq séjours sur sept, la ligne « Versement de résolution » **précède** la « Réservation » du même code. Fusionner dans l'entrée existante, jamais l'écraser. |
| **Deux conventions décimales** | `Revenus bruts` utilise le point (`329.10`), `Frais de service` la virgule (`"61,21"`), dans le même fichier. |
| **Lignes `Payout`** | Ce sont des virements bancaires, pas du revenu : les compter revient à doubler le chiffre d'affaires. Elles servent uniquement de **contrôle de réconciliation** — la somme des nets doit retomber exactement sur le total versé, sinon le script sort en erreur. |

**Le changement de modèle de commission Airbnb rend les revenus bruts non comparables d'une
année sur l'autre.** Jusqu'au 2024-03-09, les frais de service sont à **3,6 %** (modèle
partagé : le voyageur paie sa propre commission, invisible dans l'export). À partir du
2024-03-22, ils passent à **18 %** (modèle *host-only* : tout est refacturé à l'hôte, donc
le brut inclut désormais ce que payait le voyageur). Sur les statistiques, **c'est le net
qui fait une série comparable**, pas le brut.

Enfin, **2023 n'est pas une année** : l'export commence au 2023-12-25 et ne contient qu'un
séjour. À ne pas afficher comme un exercice complet à côté de 2024 et 2025.

### Booking.com

Relevés « statements » exportés par année depuis l'extranet, convertis par
`scripts/import-booking-history.mjs` en `data/historique-booking.json`. **38 séjours de
novembre 2023 à août 2026** au 2026-08-28.

Le format diffère d'Airbnb sur quatre points qui comptent :

| Point | Détail |
|-------|--------|
| **Dates en anglais** | « Jan 26, 2026 ». Le script refuse un export dans une autre langue plutôt que de deviner. |
| **Pas de colonne « nuits »** | Calculées entre `Check-in` et `Checkout`. |
| **Plusieurs lignes par réservation** | Un ajustement de commission après coup ajoute une ligne au même numéro (vu une fois : `5755448864`). Il faut **cumuler**, jamais remplacer. |
| **Ni ménage ni taxe de séjour** | Booking n'isole aucun des deux dans ce relevé. Les champs restent **nuls**, ce qui ne veut pas dire zéro : la taxe de séjour d'Albiez n'est pas collectée par ce canal, contrairement à Airbnb. |

La commission est stable autour de **17 %** sur toute la période, frais de paiement compris —
donc comparable d'une année sur l'autre, contrairement au brut Airbnb.

⚠️ **Dédoublonnage obligatoire avec Beds24.** Depuis le branchement du 2026-08-28, Booking
alimente Beds24 en direct : deux séjours à venir y sont déjà (`6869539179` du 21 au 25 octobre,
`5880924522` du 2 au 4 septembre). Un séjour non terminé présent dans les deux sources se
compterait deux fois — le script marque ces entrées `aussiDansBeds24: true`, et le dashboard
doit dédoublonner sur le numéro de réservation. Les relevés fournis s'arrêtant au 2026-08-28,
aucun des deux n'y figure pour l'instant.

### Abritel

**Trois séjours en tout** (février 2024, mai 2025, février 2026), et le canal est **arrêté en
août 2026**. Abritel ne propose aucun export machine exploitable : l'espace propriétaire donne
un tableau à l'écran, sans colonne de dates d'arrivée ni de départ — seulement une « Date », un
nombre de nuits, un brut, des déductions et un paiement.

L'archive `data/historique-abritel.json` est donc **saisie à la main**, au même format que les
deux autres. Il n'y a délibérément **pas de script d'import** : trois lignes ne justifient pas
un parseur, et surtout un script versionné dans un repo public ne peut pas contenir ces
montants.

La colonne « Date » de l'espace propriétaire est **la date d'arrivée** — déduit, pas supposé :
voir le contrôle croisé ci-dessous. Les déductions représentent **9,6 à 9,8 %** du brut sur les
trois séjours, soit près de moitié moins que la commission Booking.

### Direct (Stripe)

Compte Stripe **propre à la SCI**, distinct de celui de Barbusse — pas de question
d'attribution. Export « Détail de l'évolution du solde selon l'activité » du Dashboard
(section *Évolution du solde selon l'activité* → **Télécharger** → **Détaillé**), converti par
`scripts/import-direct-history.mjs`. Une seule plage couvrant toute la période suffit : le
découpage mensuel se fait à l'import.

⚠️ **Ce compte n'est pas « le canal direct ».** Il porte deux natures de recettes, et les
confondre fait compter des nuits deux fois :

| `nature` | Ce que c'est | Nuits |
|----------|--------------|-------|
| `direct` | Vraie réservation directe. | À compter. |
| `supplement` | Kit drap/serviette facturé à part à un voyageur venu d'Airbnb ou de Booking — pratique confirmée par l'utilisateur, longtemps systématique côté Airbnb. Recette réelle et absente des relevés du canal. | **Aucune** : le séjour est déjà compté dans le canal d'origine. |
| `a_verifier` | Des nuits facturées à un nom déjà vu sur un autre canal. Prolongation du séjour OTA, ou second séjour en direct du même voyageur ? Indécidable sans la mémoire de l'utilisateur. | À trancher. |

Le tri se fait en rapprochant `customer_name` des noms de voyageurs des autres exports, passés
en argument (`--airbnb`, `--booking`, `--abritel`). Les noms ne servent qu'au rapprochement en
mémoire : **rien n'est écrit en sortie**. Quatre encaissements restent en `a_verifier`
(2024-03-29, 2024-06-03, 2024-08-01, 2025-11-22).

Deux pièges de plus :

- **La catégorie `fee`** de l'export n'est pas un frais par transaction mais l'abonnement
  Stripe Invoicing (−16,37 € sur trois ans). C'est un coût du canal, jamais une recette : elle
  est exclue du brut et sortie à part dans `fraisAbonnementInvoicing`.
- **La date est celle de l'encaissement, pas du séjour.** Les dates de séjour ne viennent que
  du libellé du produit quand il en porte (« Séjour du 30 avril au 16 mai 2026 »). L'année
  manque parfois : elle est déduite de l'année d'encaissement et l'entrée est marquée
  `anneeDeduite`.

**Les frais Stripe ressortent à 1,92 %** du brut. C'est de très loin le canal le moins cher :
Abritel 9,7 %, Booking 17 %, Airbnb 18 %.

### La location longue de 2026 n'était dans aucun autre canal

Quatre factures à un même client italien, du **20 avril au 14 juin 2026**, **3 135 € brut** pour
**~55 nuits** en continu, facturées par quinzaines. Rien de tout cela n'apparaît dans Airbnb,
Booking ou Abritel : **toute statistique bâtie sans Stripe rate ce bloc**, et avec lui la
moitié du printemps 2026.

Le contrôle croisé le valide de façon nette : le bloc s'emboîte exactement entre un séjour
Booking qui finit le 20 avril et un autre qui commence le 15 juin.

Une seule anomalie, interne aux libellés : « du 16 mai au 30 mai » puis « du 29 mai au 14 juin »
se chevauchent d'un jour. La somme des nuits facturées fait 56 pour un bloc réel de 55, et
mai 2026 sortait à **103,2 %** d'occupation. **Tranché le 2026-10-12** : la coquille est dans
la seconde facture, le séjour commence le **30 mai** (15 nuits). La correction vit dans
`CORRECTIONS_LIBELLE` de `scripts/import-direct-history.mjs`, pour survivre à un réimport.

### Contrôle croisé entre canaux

Un séjour ne peut pas chevaucher un autre dans un logement unique : c'est le contrôle le plus
efficace sur la cohérence de plusieurs archives. Passé sur les **101 séjours des quatre canaux**,
il ne remonte **aucun chevauchement**. Ça confirme au passage que les relevés Booking décrivent
bien Albiez — leur export ne contient aucune colonne de logement.

C'est aussi ce contrôle qui a **établi** que la « Date » d'Abritel est la date d'arrivée. Lu
comme tel, `HA-GL20F9` (21→28 février 2026) s'insère exactement entre un séjour Airbnb qui finit
le 21 et un autre qui commence le 28 : trois séjours bout à bout, sans un jour de trou ni de
recouvrement. `HA-BN8XHJ` enchaîne de la même façon derrière un Airbnb qui finit le 4 février
2024. Aucune autre lecture de cette colonne ne produirait cet emboîtement.

C'est ce contrôle qui a révélé une entrée fantôme côté Airbnb : `HMY3AKKDE2`, un paiement de
résolution de 30 € sans ligne « Réservation », dont les dates de repli (13→21 juillet 2026)
chevauchaient deux autres séjours. Une **annulation** dont seuls des frais ont été encaissés :
les dates ont été relouées. Le montant est conservé, les nuits ne sont plus comptées — sans
quoi 2026 affichait 8 nuits vendues qui n'existent pas.

## Sauvegarde Beds24 (depuis le 2026-12-12, socle v4.4.0)

Audit du 09/12/2026 (constat N1) : Barbusse sauvegardait son compte Beds24 chaque semaine depuis
le 2026-11-07, Albiez jamais. `/api/cron/beds24-backup` appelle `runBeds24Backup` du socle
(`lib/beds24-backup.ts`) :

- **Lecture** : `toutesLesReservations()` (`lib/beds24.ts`), voie `lecture`, toutes dates
  d'arrivée, lignes de facture et infoItems, tout le sous-compte (sans `propertyId` : une
  propriété inattendue se verrait dans la notification). **Sans l'identité des voyageurs** : la
  voie `lecture` n'a pas `read:bookings-personal`. Si `BEDS24_READ_REFRESH_TOKEN` manquait, le
  repli sur l'écriture donnerait une sauvegarde **sans montants**, sans erreur.
- **Stockage** : Vercel Blob `albiez-sauvegardes` (privé, cdg1, créé le 2026-12-12 par l'API
  Vercel, relié en **Production seulement**), `beds24-backup/AAAA-MM-JJ_N.json.gz` (N =
  réservations). Une par jour, 8 gardées. Une sauvegarde vide ou sous la moitié de la précédente
  n'est pas écrite et n'efface rien.
- **Planification** : **premier cron Vercel du projet** (`vercel.json`, dimanche 03:35 UTC, hors
  du passage de la messagerie à :30 ; Vercel envoie `Authorization: Bearer $CRON_SECRET`, les
  previews n'exécutent pas les crons). Battement `beds24-backup` (8 jours tolérés).
- **Notification** : succès en priorité 1 (des comptes seulement), échec en priorité 4.
  `?dry=1` lit Beds24 et le store et rend les comptes sans rien écrire.

## Beds24 — quatre tokens, et le piège de l'invite code

Un jeton par **chemin**, pas par verbe. Rotation complète le 2026-09-11 : l'ancien jeton
unique portait dix scopes, dont `write:bookings-personal`, `write:bookings-financial` et
`read:channels` que rien n'utilisait.

| Variable | `deviceName` | Scopes | Sert à |
|---|---|---|---|
| `BEDS24_PUBLIC_REFRESH_TOKEN` | `albiez-public-2026-09` | `read:inventory`, `read:properties` | `/api/disponibilites`, vitrine |
| `BEDS24_READ_REFRESH_TOKEN` | `albiez-lecture-2026-09` | + `read:bookings`, `read:bookings-financial` | dashboard |
| `BEDS24_REFRESH_TOKEN` | `albiez-ecriture-2026-09` | `read:bookings`, `write:bookings` | consignes de ménage, registre de la messagerie (`MSG_*`) |
| `BEDS24_MESSAGES_REFRESH_TOKEN` | `albiez-aiguilles-messagerie-2026-11` | `read:bookings`, `read:bookings-personal`, `write:bookings-personal` | messages voyageurs (`lib/messages/`) |

Les quatre sont des **refresh tokens**, aucun long life. Vérifié contre l'API, pas supposé : le
jeton public reçoit `401` sur `/bookings`, celui d'écriture ne voit ni `price`, ni
`commission`, ni `invoiceItems`.

**`read:bookings-personal` : sur la seule voie `messagerie`, depuis le 2026-11-08.** Décision de
l'hôte : la messagerie voyageur (voir « Messages voyageurs ») a besoin du prénom, de la langue
et, en direct, de l'adresse e-mail. Le quatrième jeton `BEDS24_MESSAGES_REFRESH_TOKEN`
(`albiez-aiguilles-messagerie-2026-11` : `read:bookings`, `read:bookings-personal`,
`write:bookings-personal`) ne sert **qu'à `lib/messages/`**, sans repli. Le dashboard, lui, ne
lit toujours aucun nom ni contact : les champs d'identité du `Booking` restent vides dans
`Sejour`, et aucun calcul du socle ne doit en dépendre. Mentions légales mises à jour le même
jour (5 langues).

Les deux scopes d'inventaire sur le jeton de lecture ne sont pas un oubli : ils font vivre le
repli du chemin public.

**Les replis, exactement comme le code les déclare** (`lib/beds24.ts`, `createBeds24Client`) :

| Voie | Variable | `whenMissing` (variable absente) | `whenRefused` (jeton refusé) |
|---|---|---|---|
| `public` | `BEDS24_PUBLIC_REFRESH_TOKEN` | → `lecture` | → `lecture` |
| `lecture` (voie par défaut) | `BEDS24_READ_REFRESH_TOKEN` | → `ecriture` | aucun |
| `ecriture` | `BEDS24_REFRESH_TOKEN` | aucun | aucun |
| `messagerie` | `BEDS24_MESSAGES_REFRESH_TOKEN` | aucun | aucun |

Le repli **déclaré** du chemin public désigne la lecture, jamais l'écriture. Mais les replis
s'enchaînent : le socle résout la voie de repli avec ses propres `whenMissing`. Si
`BEDS24_PUBLIC_REFRESH_TOKEN` **et** `BEDS24_READ_REFRESH_TOKEN` sont absents tous les deux, le
chemin public finit sur le jeton d'**écriture** (avec un avertissement dans les logs à chaque
étage) ; de même, si le jeton public est refusé alors que la lecture est absente. C'est le cas
d'un `.env.local` qui n'a que `BEDS24_REFRESH_TOKEN` ; en production les quatre variables sont
posées, et ce chemin ne doit pas s'y produire — le keepalive échange chaque jeton et dit lequel
a échoué. La messagerie et l'écriture n'ont aucun repli : sans leur variable, l'appel échoue.

**Cache partagé des access tokens (depuis le 2026-12-11)** : `lib/beds24.ts` passe un
`tokenStore` construit sur Upstash (`lib/kv.ts`) au client du socle (v3.31.0+), comme Barbusse.
Un access token vit 24 h ; sans magasin, chaque démarrage à froid refaisait
`/authentication/token`, d'où des 429 sur cet échange. Une clé **par jeton** :
`albiez:beds24:access:<empreinte SHA-256 tronquée du refresh token>` — jamais le refresh token
en clair ; le magasin n'ajoute aucun repli entre voies. Sans `KV_REST_API_URL` /
`KV_REST_API_TOKEN` (local, tests), pas de magasin : cache en mémoire comme avant. Une panne ou
une valeur illisible d'Upstash est avalée par le socle (1,5 s au plus), qui échange en direct.
Tests : `tests/beds24-token-store.test.ts`.

### Le transport vient du socle

`lib/beds24.ts` ne fait plus d'HTTP : l'échange des jetons, le cache d'access tokens, les
replis, l'écriture de note et la réexpansion des tranches de calendrier vivent dans
`createBeds24Client` (`@sejour/socle/lib/beds24-client`). Ne restent ici que les **noms des
variables d'environnement**, la traduction vers `Sejour`, et `contraintes()`, le seul calcul
qui n'appartienne encore qu'à ce bien — `surcollecteTaxe()` est parti au socle au Lot 4.

Les replis sont **deux champs distincts et non un drapeau**. `whenMissing` dit quoi faire
quand la variable n'est pas définie — une configuration incomplète, connue d'avance ;
`whenRefused` dit quoi faire quand le jeton est refusé. La voie de lecture a le premier
(repli sur l'écriture quand `BEDS24_READ_REFRESH_TOKEN` manque, en développement local ; il
vaut aussi pour le chemin public qui s'y replie, voir le tableau ci-dessus) mais **pas le
second** : reprendre un 401 avec le jeton d'écriture rendrait les séjours sans leurs montants,
et le dashboard afficherait des zéros au lieu d'une erreur.

Les tranches `[from, to]` de Beds24 se réexpansent par `expandSpans`, en **UTC**. Les quatre
copies qu'avaient les deux sites n'étaient pas d'accord entre elles : deux d'entre elles
faisaient `new Date(jour + "T00:00:00")` puis `toISOString()`, ce qui décale d'un jour vers le
passé pendant les huit mois d'heure d'été. Ce site ne l'avait pas, Barbusse si.

### Le cron de veille des événements

`/api/cron/events-watch`, en-tête `Authorization: Bearer $CRON_SECRET`, planifié
**hebdomadairement sur cron-job.org** (le lundi matin). Il rappelle d'aller vérifier les dates
d'événements qui ne sont pas encore officielles — six des sept entrées de `lib/events.ts` sont
des projections calées sur l'édition précédente, à reprendre auprès des organisateurs et de
l'office de tourisme quand les programmes sortent, au printemps.

Les règles sont dans `@sejour/socle/lib/events-watch` ; ce site n'en tient que les seuils,
`EVENTS_WATCH` à côté du catalogue : une projection à moins de **90 jours** est signalée (à
120, Le Charoc sonnerait dès février, avant que les programmes existent) ; le catalogue de
l'année en préparation doit compter au moins **5 entrées** — l'année suivante dès le
**1er septembre**, l'été passé et les éditions écoulées retirées, l'année en cours avant, donc
toute l'année ; de **mars à mai**, la fenêtre rappelle qui appeler.

**Sans état** : la même alerte revient chaque lundi tant que le catalogue n'est pas mis à jour,
et s'éteint seule ensuite. Pas de coupe-circuit — la façon d'arrêter une alerte est de faire ce
qu'elle demande. `?dry=1` rend les alertes sans rien envoyer, et `&today=YYYY-MM-DD` permet
alors de les lire à une autre date — la veille se tait des mois d'affilée, c'est le seul moyen
de la voir parler avant l'heure.

Envoi par **ntfy** (`NTFY_TOPIC`, URL complète du topic — le nom du topic est le secret),
priorité basse, titre « Veille événements — Albiez ». Un `NTFY_TOPIC` absent vaut un **500**
et non un envoi ignoré : une veille qui se tait ressemble exactement à une veille qui n'a rien
à dire, et c'est la notification d'échec de cron-job.org qui prévient.

### Le cron keepalive

`/api/cron/beds24-keepalive`, en-tête `Authorization: Bearer $CRON_SECRET`, planifié
**hebdomadairement sur cron-job.org**. Il force l'échange des quatre refresh tokens hors cache
(public, lecture, écriture, messagerie — `entretenirTokens()`).

Beds24 invalide un refresh token inutilisé depuis 30 jours, et aucun des trois ne s'entretient
seul : l'écriture ne sert qu'aux consignes de ménage, le dashboard n'est ouvert que par
intermittence, le trafic de la vitrine est encore faible. Le site a perdu ses disponibilités le
2026-09-11 pendant une rotation — symptôme : un calendrier qui affiche « aucune disponibilité »
sans que rien d'autre ne paraisse cassé.

Deux morts seraient **silencieuses** (public et lecture) : le repli prendrait le relais et le
tunnel continuerait de fonctionner en ayant reperdu la séparation des privilèges. Pas d'alerte
e-mail : le site a bien un envoi SMTP depuis la messagerie voyageur (`SMTP_*`, boîte
`contact@albiez-aiguilles.fr`), mais il ne sert qu'aux messages voyageurs. Sur un échec, la
route renvoie 500 et bat `error` ; le battement de cœur (`/api/health/heartbeat`) prévient par
ntfy quand aucun passage réussi n'a eu lieu depuis 8 jours, en plus de la notification d'échec
de cron-job.org.

⚠️ **Un invite code n'est pas un refresh token**, et la confusion coûte cher — elle a brûlé
trois codes le 2026-08-31. Présenté à `/authentication/token` avec l'en-tête `refreshToken:`,
Beds24 accepte un invite code **une seule fois** et renvoie un access token parfaitement
valide, scopes corrects et tout. Le vrai refresh token est créé silencieusement au passage,
et **sa valeur n'est jamais affichée** — elle est perdue. Le deuxième appel répond alors
`401 Token not valid`, et on conclut à tort que le token a été révoqué.

Seul **`/authentication/setup` avec l'en-tête `code:`** retourne le refresh token en clair.
C'est ce que fait `scripts/beds24-setup.mjs <INVITE_CODE> [deviceName]`, et c'est la seule
façon de le capturer.

Symptôme qui doit mettre la puce à l'oreille : la valeur qu'on manipule ne correspond pas au
préfixe affiché dans la liste des Refresh Tokens de Beds24.

**L'expiration glisse.** Un refresh token dure 30 jours, mais l'échéance est repoussée à
chaque usage — le token d'écriture, créé le 28/08 à 15:50, expirait le 30/09 à 19:58, l'heure
de son dernier appel. Un token que le site interroge en continu ne s'éteint donc jamais. C'est
ce qui l'emporte sur le long life token, dont les 90 jours sont fermes et imposeraient un
renouvellement manuel, potentiellement en pleine saison.

**Repli en cas de révocation** : sur 401 (ou échange refusé), les lectures publiques refont
l'appel sur la voie de **lecture**, en journalisant quoi régénérer — pas sur l'écriture, sauf si
`BEDS24_READ_REFRESH_TOKEN` manque lui aussi (tableau plus haut). On perd la séparation des
privilèges le temps de réagir, ce qui vaut mieux qu'un tunnel de réservation éteint sans
prévenir. Avec le cache partagé, un 401 sur un access token relu d'Upstash l'efface d'abord et
retente la même voie, avant tout repli.

## Réservation directe (vitrine)

> **Lot 5 — le calendrier public vient du socle.** Le composant est monté dans
> `@sejour/socle/components/ReservationCalendar` : il était à 80 % identique à celui du Mans,
> et l'en-tête de ce fichier le disait déjà — « porté de celui du Mans ». Huit états de case,
> table de styles, sélection arrivée/départ, séjour minimum, refetch au retour d'onglet,
> modale Beds24 : tout est là-bas. `components/public/CalendrierReservation.tsx` ne garde que
> l'identifiant Beds24, la capacité, la route `/api/disponibilites` et **la bande de saison de
> ski** (`dayOverlayClass` + `overlayLegend`, qui reçoit la fenêtre affichée pour étiqueter le
> bon hiver). La **rotation du samedi** n'est pas un paramètre : `sansArrivee` / `sansDepart`
> arrivent dans la réponse de l'API, et un site qui n'en envoie pas ne voit rien changer. Le
> moteur de sélection est en plus **sorti du composant** vers `@sejour/socle/lib/stay-selection`
> — il se teste désormais sans navigateur, sur une vraie réponse Beds24.

`components/public/BookingSection.tsx` rend `CalendrierReservation`, qui interroge Beds24 en
direct et ouvre son tunnel de paiement dans une modale. Le site **ne fait que choisir des
dates** : prix, remise directe et encaissement vivent sur la page Beds24. Aucun tarif n'est
écrit dans le code — la tarification bouge tous les jours sous Beyond Pricing, un prix recopié
serait faux le lendemain.

L'enjeu est la marge : **1,92 % de frais Stripe en direct contre 17 % chez Booking et 18 %
chez Airbnb**. Le bouton Airbnb reste sur la page mais en style secondaire — le laisser en
« primary » à côté du calendrier mettrait en concurrence visuelle un canal à 18 % avec un
canal à 2 %.

### Les séjours minimums viennent de Beyond Pricing

⚠️ Le `minStay` de la room vaut `1` et **ne veut rien dire**. La vraie contrainte est poussée
date par date au calendrier : relevé le 2026-08-29, **2 nuits en général et 6 nuits sur les
fêtes de fin d'année**. `sejourMinimum()` la lit via `includeMinStay`, et le calendrier la
respecte — sans quoi il laisserait composer des séjours que le tunnel refuserait ensuite.

### Un token de lecture seule pour le public

`BEDS24_PUBLIC_REFRESH_TOKEN` — **refresh token** (`read:inventory`, `read:properties`, device
`albiez-public-2026-09`), qui a remplacé l'ancien long life `BEDS24_PUBLIC_TOKEN` le 2026-09-11.
`BEDS24_REFRESH_TOKEN` porte `write:bookings` : le faire servir une route ouverte à tous
donnerait à du trafic anonyme un jeton capable d'écrire dans les réservations.

Tant que la variable n'existe pas, le code retombe sur la voie de **lecture** et le signale
dans les logs ; il ne retombe sur l'écriture que si `BEDS24_READ_REFRESH_TOKEN` manque aussi
(développement local). La production doit avoir les quatre.

### `/api/disponibilites` — publique

Hors du `matcher` du proxy, qui ne couvre que `/` et `/dashboard/:path*`. Elle ne renvoie que
des **dates, des booléens et des durées minimales** : aucun montant, aucun nom, aucune
référence de réservation. Plage plafonnée à 400 jours, garde-fou sur une route ouverte.

Depuis le 2026-11-20 : lecture **par mois civils entiers** (`monthlyAvailability` du socle,
comme `lib/agent.ts`), bornes ramenées dans `[aujourd'hui − 31 j, aujourd'hui + 400 j]` (un jour
hors horizon est absent : le calendrier le lit « non vendable »), et
`Cache-Control: public, s-maxage=60, stale-while-revalidate=60` sur les 200. Tests :
`tests/securite/routes.test.ts`.

### Langues de la booking page Beds24 (réglé)

Le sélecteur de langue de la booking page proposait English, Español, Français, Italiano,
Nederlands : l'allemand y manquait, le néerlandais y était pour rien — le site n'a pas de
version néerlandaise. `lang=de` retombait donc en anglais, et un visiteur allemand traversait
cinq pages dans sa langue avant d'atterrir sur un tunnel en anglais.

Correctif : *Settings → Properties → Booking Page → Languages*, **remplacer Nederlands par
Deutsch**. La page de Barbusse le fait déjà — ce n'est pas une limite de la plateforme.
Vérification : `lang=de` doit rendre « Nächte » et non « Nights ».

**Fait** : relevé le 2026-12-11, `booking2.php?propid=346417&lang=de` propose Deutsch, plus
Nederlands, et rend « Nächte ». (La consigne « ne pas déployer avant ce correctif » est caduque :
le site est en production.)

### Fermetures volontaires

Noël, le Jour de l'An et les vacances de février étaient fermés pour un usage personnel.
**Depuis le 2026-11-04 ils sont ouverts à la location** (décision du propriétaire), en
rotation du samedi. Si une période est barrée au calendrier, c'est qu'elle est réservée ou
fermée dans Beds24 : la rouvrir là-bas suffit, sans toucher au code.

## Domaine `albiez-aiguilles.vercel.app`

301 vers `https://www.albiez-aiguilles.fr` (`next.config.ts`, `redirects()` avec `has: host`) : les
moteurs des assistants IA indexent sinon l'hôte Vercel. Hôte exact (les previews ne sont pas
touchées), **`/api/*` exclu** (un cron ou un webhook peut viser cet hôte, et les crons Vercel ne
suivent pas les redirections).

## Bloc prix du calendrier (socle v3.29.0, 2026-11-20)

Une fois les dates et les voyageurs choisis, `CalendrierReservation` affiche « Disponible » et le
total Beds24 exact **avant** la modale de paiement (prop `quote` du socle, `lib/calendar-quote`).
Source : `/api/agent/quote?…&src=calendrier` — la route des IA, même calcul : prix Beds24 **sans cache** (`fetchRoomPrice` sans `revalidate` = `no-store`, socle v3.36.0 — le cache de données de Next servait un prix périmé au premier appel), garde de l'agent 5 min, CDN 2 min sans `stale-while-revalidate`. `pauseMs: 250` dans `stayAgentDeps()` : pause entre deux appels de prix d'une recherche ou entre un devis refusé et ses alternatives (403 en rafale ; 30/30 acceptés à 250 ms le 20/11).
- **Le linge n'est jamais dans ce total** : l'URL n'envoie pas `extras`. La phrase `COMPRIS` dit
  « linge en option (15 €/pers., `PROPERTY.linen.pricePerPerson`), à cocher sur la page de paiement »
  et précise le ménage « hors cuisine et vaisselle » (comme `lib/agent.ts`).
- Une panne, un 429 du pare-feu (« Limite API IA », 20/min/IP, le socle se tait alors 60 s) ou un
  prix bloqué affichent « Le prix exact s'affiche sur la page de paiement » : Réserver reste actif.
- Vérifié le 20/11 (Playwright, 360 px et bureau) : 4 pers. 23→30/01/2027 = 633,97 €, égal à l'API.

## Réservation par IA (`/api/agent/*`, `/[locale]/devis/[token]`, `/[locale]/sejour`)

`lib/agent.ts` déclare l'appartement à `@sejour/socle/lib/stay-agent` : une seule route publique
`app/api/agent/[tool]/route.ts` (`info`, `availability`, `quote`, `find`, `openapi`, en GET,
CORS ouvert), documentée dans `public/llms.txt`. Le prix vient de `getroomprice.php` (total
Beds24 tout compris) et passe un **garde-fou** : `breakdown` (le détail montré au voyageur) recalcule la grille (nuits
−7 %, taxe de séjour 5,5 % des nuitées remisées, ménage 60). Un écart de plus de 1 € bloque le
prix (`price-blocked`) et envoie un ntfy « Devis IA Albiez » : un réglage Beds24/Beyond a changé
la grille — corriger `breakdown`, pas le contourner. **Indexation automatique** (socle v3.24.0, `lib/indexing.ts`) : le cron `/api/cron/indexing` (cron-job.org, 1×/jour 06:30 Paris, `Authorization: Bearer $CRON_SECRET`) envoie les pages **nouvelles**, ou **modifiées selon le `lastmod`** du sitemap (une page sans `lastmod` n’est soumise qu’une fois et jamais re-signalée : seuls les articles et `/llms.txt` sont vraiment suivis ; ne jamais mettre `lastModified: new Date()` dans le sitemap), et `/llms.txt` quand son contenu change, à IndexNow et à l’API Bing (`SubmitUrlBatch`, ~100 URL/jour, `BING_WEBMASTER_API_KEY`), puis le reliquat jamais soumis à Bing dans le quota restant — jamais une page inchangée. État dans Upstash (`lib/kv.ts`, `KV_REST_API_URL` / `KV_REST_API_TOKEN`, clé `albiez:indexing:state`, alerte ntfy sous `…:alert`, deux passages KO de suite) ; **sans Upstash branché la route répond 503** (sauf `?dry=1`, qui rend le plan sans rien envoyer). Plus besoin de `npm run indexnow` après un déploiement : le script (clé publique dans `public/<clé>.txt`) reste pour un envoi manuel. Google n’en a pas besoin : il relit le sitemap seul.

- Le linge est un supplément facultatif (`extras=linge`, 15 €/pers./séjour) ajouté au total.
- Séjours pros refusés pendant l'ouverture du domaine et en juillet-août (`saisonsEntre`).
- Politiques servies aux IA = `CANCELLATION_POLICY` / `PAYMENT_POLICY` de `lib/property.ts`.
- Arrivée le jour même : le devis porte une consigne d'appeler l'hôte (`lastMinute`).
- La page de devis revérifie dispo et prix à chaque affichage ; non indexée.
- **Conditions de réservation** : `app/(site)/[locale]/conditions/page.tsx` (5 langues, indexée, au sitemap, liée depuis le pied de page et `llms.txt`). Nombres lus dans `PROPERTY` / `CANCELLATION_POLICY` / `PAYMENT_POLICY`, texte d'annulation généré par `cancellationText` du socle.
- **Contact public** : `PROPERTY.contact.email` = `contact@albiez-aiguilles.fr` (2026-11-08) — plus aucune adresse personnelle dans une page publique.
- **Connecteur MCP** : `app/api/mcp/route.ts` (`createMcpRoute`, socle v3.12.0), mêmes outils que `/api/agent/*` via `runTool`, sans état. Route publique ; à couvrir par la règle Vercel Firewall comme `/api/agent/*`.

### Page Séjour et voyageurs avant les dates (socle v3.30.0, 2026-11-20)

- **`/[locale]/sejour?checkin=&checkout=&adults=&children=`** (`app/(site)/[locale]/sejour/page.tsx`,
  socle `lib/stay-page`) : le séjour chiffré rendu côté serveur, lisible par une IA sans JavaScript.
  « Disponible » + total Beds24 au centime, ou refus traduit + séjours libres les plus proches.
  **Rendue à la demande**, comme `/devis/[token]` (exception à la règle « tout statique »).
  Cache CDN de 60 s et `X-Robots-Tag: noindex, nofollow` posés dans `next.config.ts` (qui fait foi),
  balise robots en plus, hors sitemap, sans canonical. Sans paramètre → 308 vers `/tarifs` ; alias
  `arrivee/depart/adultes/enfants` ou ordre différent → 308 vers la forme canonique.
- **Pas de prix par personne** sur le calendrier, le devis et `/sejour` (décision de l'hôte du 20/11 :
  même prix de 1 à 4 voyageurs, le chiffre doublait pour un couple), **ni dans l'API et le MCP** :
  `perPersonPrice: false` dans `lib/agent.ts` (socle v3.36.0).
- Textes sous le prix (`INCLUDED`, `included`, `PAYMENT_NOTE`) dans `lib/quote-notes.ts`, partagés par
  `/devis` et `/sejour`. `MobileBookBar` masquée sur `/sejour`.
- `stayPagePath` dans `lib/agent.ts` : l'API et le MCP renvoient `stayUrl` (sauf avec `extras=linge`,
  la page ne compte pas le linge). Séjours limités à 60 nuits (`invalid-request`, sans appel Beds24).
- Pare-feu Vercel : `^/[a-z]{2}/sejour$` ajouté à la règle « Limite API IA » (20/min/IP, compteur partagé avec l'API ; le plan Vercel n'autorise qu'une règle de limitation).
- **Liens « Réserver » (barre mobile, en-tête, pied de page, accroche)** : `onClick={(e) => goToAnchor(e, ancre)}`
  (socle v3.30.1). Un `<Link>` vers l'adresse déjà affichée, ancre comprise, ne fait rien : dans l'appli
  mobile, la barre du bas restait muette après « Voir le calendrier » (relevé par l'hôte le 20/11).
  Tout nouveau lien vers le calendrier de la page passe par `goToAnchor`.
- **Calendrier : les voyageurs avant les dates.** Compteurs en tête (« Combien de voyageurs ? »),
  adultes à 0 au départ (sauf `?adultes=`) : ni prix ni bouton Réserver avant au moins un adulte.

## Tarification du tunnel direct — ce que la page affiche vraiment

Vérifié le 2026-08-31, en comparant un devis direct à son équivalent Airbnb (7 nuits,
12→19 décembre 2026). Trois choses se sont révélées, dont une fuite de recette.

**Deux outils pour ne plus tester à l'aveugle.** La page mémorise ses réponses dans
`sessionStorage` sous une clé qui contient les dates *et* les voyageurs (`storeroomprice()`).
Le cache meurt avec l'onglet, donc **aucun voyageur n'est concerné** — mais il frappe celui
qui teste, puisque tester consiste à reposer la même question après avoir changé un réglage.
Les en-têtes HTTP sont propres (`no-store` sur `booking2.php` et `getroomprice.php`).

- `node scripts/devis-beds24.mjs <arrivée> <départ>` — le total réel de la page 1 pour six
  occupations, sans navigateur. Il interroge `api/ajax/getroomprice.php`, l'endpoint qu'appelle
  le JS de `booking2.php`.
- `node scripts/verifie-selecteur-enfants.mjs` — vérifie que la page rend un sélecteur
  d'enfants. Le devis ne suffit pas : l'endpoint honore `nc=2` même quand la page ne sait pas
  le saisir.

### `maxChildren` doit rester renseigné, sinon le tunnel ne facture pas les enfants

**Corrigé le 2026-08-31** — `maxChildren: 5` sur la chambre 715147, `maxPeople: 6` inchangé.
Consigné parce que le symptôme est silencieux et que le réglage est facile à perdre.

Tant que `maxChildren` valait `null`, la page de réservation ne rendait qu'un seul sélecteur,
« Personnes » (`id="inputnumadult"`), et **jetait le `numchild`** que `CalendrierReservation.tsx`
lui passe pourtant : son JS lit `$("#inputnumchild").val()` sur un élément qui n'existait pas.
Une famille de 4 adultes + 2 enfants était devisée au tarif 4 personnes — **68,68 € perdus**
sur 7 nuits de novembre (374,95 € au lieu de 443,63 €). Les autres canaux n'étaient pas
touchés : Airbnb facture bien son supplément.

Rien à faire côté code : `numchild` était déjà envoyé, c'est Beds24 qui l'ignorait. Et surtout
**ne pas** « contourner » en envoyant `numadult = adultes + enfants` depuis le site — le prix
serait identique (`extraPerson` et `extraChild` valent tous deux 5), mais Beds24 enregistrerait
6 adultes et on perdrait le nombre de mineurs, l'information même qui sert à corriger la taxe
de séjour et à déclarer à la 3CMA. Le dashboard lit `numAdult`/`numChild`.

`maxPeople` reste le plafond global : 3 adultes + 4 enfants sont refusés (« Capacité maximale
dépassée »), il n'y a donc pas de risque à ouvrir large sur `maxChildren`.

⚠️ `maxAdult` laissé à `null` fait apparaître **`0` dans le sélecteur adultes**, et un devis à
0 adulte + 4 enfants est accepté. Le prix reste juste, mais une réservation pourrait
s'enregistrer sans adulte, et la taxe de séjour serait prélevée sur un séjour dont tous les
occupants sont exonérés. Renseigner **Max Adults = 6** referme ça.

### La taxe de séjour n'exonère pas les mineurs

L'article 5 du barème 3CMA : sans classement, le tarif est **5 % du coût par personne et par
nuitée**, hors taxes, et les mineurs sont exonérés de plein droit. Le forfait de 2,20 € par
adulte qui traînait initialement était faux sur la méthode *et* absent du barème.

L'item est désormais `{type: "obligatoryPercentTax", amount: 5.5, per: "adult", period:
"daily"}` — 5 % plus 10 % de part départementale. La base est juste : hébergement **remisé**,
**hors ménage**. Mais **`per: "adult"` reste sans effet** : `4 adultes + 1 enfant` donne
exactement `5 adultes`, et `4 adultes + 2 enfants` exactement `6 adultes`, au centime.

**Confirmé par le support Beds24 le 2026-09-01** (ticket ouvert la veille) : les items en
pourcentage se calculent *par réservation ou par chambre uniquement*, `per: "adult"` n'est
honoré que par les items à montant fixe, et **aucune configuration ne permet d'exonérer les
mineurs d'une taxe en pourcentage**. Ce n'est donc pas un réglage à trouver : la correction
manuelle est une **routine permanente**, pas une mesure d'attente. Le support a transmis une
demande d'évolution, l'exonération étant une obligation légale française.

L'argument qui a fait passer le ticket de « demande de fonctionnalité » à « défaut » : le
même champ `per: "adult"` fonctionne avec le type forfaitaire — l'ancien réglage
`obligatoryTax` à 2,20 € facturait 61,60 € sur 7 nuits pour 4 adultes + 2 enfants, soit
`2,20 × 4 adultes × 7`, les mineurs bien ignorés.

**La surcollecte ne concerne que le canal direct.** Vérifié sur les réservations vivantes :
`tax` vaut `0` sur les séjours Airbnb et Booking, dont les factures ne portent aucune ligne de
taxe de séjour. Airbnb la collecte et la reverse lui-même, correctement (méthode
proportionnelle, mineurs exonérés). Pour Booking, elle n'apparaît nulle part — à clarifier.

La routine : corriger à la main la ligne de taxe sur les réservations **directes** avec
mineurs, et **reverser à la 3CMA l'intégralité du collecté**. Surcollecter et tout reverser est une irrégularité mineure ;
garder la différence serait autre chose. Surtout, ne pas abaisser le taux pour compenser en
moyenne — ce serait sous-déclarer sur tous les séjours d'adultes. Formule de l'écart :
`5,5 % × hébergement remisé × (enfants ÷ occupants)`.

### Deux réglages d'affichage, souvent confondus

Le total de la page 1 et les prix de la grille de dates sont pilotés séparément :

| Réglage | Ce qu'il gouverne | Valeur |
|---|---|---|
| `Total Price Style` | le **total** | `Total including obligatory` |
| `Style of Date Prices` | les prix **par nuit** de la grille | `Per Room`, tarifs bruts |

La grille continuera donc d'afficher les tarifs bruts — c'est normal, Airbnb fait pareil, et
c'est ce qui explique le 409 € qu'on croyait figé alors que le total annonçait déjà 461,29 €.
`scripts/devis-beds24.mjs` affiche les deux côte à côte pour cette raison.

## Dashboard privé (`/dashboard`)

Espace interne, **hors de `[locale]`** : en français seulement, jamais indexé. Deux pages —
calendrier et statistiques — protégées par un mot de passe unique et un JWT en cookie.

**L'accueil est le calendrier.** `/dashboard` est une redirection vers
`/dashboard/calendrier` ; les statistiques ont leur propre chemin,
`/dashboard/statistiques`. C'est l'écran qu'on ouvre tous les jours qui accueille, pas celui
qu'on montre à un banquier une fois par mois. La redirection plutôt que le calendrier rendu
sur `/dashboard` : les chemins ouverts au rôle restreint se lisent **par préfixe**, et
`/dashboard` dans cette liste ouvrirait tout ce qui le prolonge.
La mécanique vit désormais dans `@sejour/socle/lib/auth` (voir sa CLAUDE.md, section
« Lot 1 ») ; `lib/auth.ts` n'en garde que la configuration : les rôles, le repli et les
préfixes de mots de passe.

**`?retour=` de la page de connexion** (2026-11-20) : validé par `lib/retour-connexion.ts` —
`/dashboard` ou `/dashboard/…` (lettres, chiffres, tirets, barres), sinon `/dashboard`. Pris
tel quel, c'était une redirection ouverte. **En-têtes** (`next.config.ts`) : `nosniff`,
`Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(),
geolocation=()` partout — jamais `payment`, l'iframe de paiement Beds24 porte `allow="payment"` —,
et `X-Frame-Options: DENY` + `frame-ancestors 'none'` sur `/dashboard/*` seulement.

### La navigation vient du socle

`components/dashboard/DashboardNav.tsx` ne contient plus que **des données** : le nom du bien,
la liste des écrans et le lien de retour à la vitrine. La structure — liens filtrés par rôle,
tiroir mobile translaté hors écran, blocage du défilement du corps, déconnexion — vit dans
`@sejour/socle/components/DashboardNav`. Les deux sites en avaient chacun 213 lignes, de même
structure ligne pour ligne depuis que celui d'ici a convergé.

Le lien « Retour au site » porte son propre `adminOnly` : il reste **visible au rôle restreint
ici**, la personne du ménage y trouvant l'adresse et l'accès au logement, là où Barbusse le
réserve à l'administrateur.

### Deux layouts racines

`app/(site)/[locale]/layout.tsx` et `app/(dashboard)/layout.tsx` écrivent chacun leur
`<html lang>`. Next n'accepte plusieurs layouts racines que si **chacun vit dans un groupe de
routes** — c'est la raison du déplacement de `app/[locale]` vers `app/(site)/[locale]`. Les
parenthèses n'apparaissent pas dans les URLs, `/fr` et `/dashboard` sont inchangés.

### `Booking` du socle, et non `Beds24Booking`

Le type canonique est **`Booking` (`@sejour/socle/lib/booking`)** depuis le Lot 2 : les deux
sources s'y ramènent, l'archive comme le live. C'est le modèle d'ici qui est monté au socle —
Barbusse faisait l'inverse et donnait à son archive la forme `Beds24Booking` ; impossible ici,
nos séjours archivés n'ayant ni `id` numérique, ni `propertyId`, ni nom de voyageur. Les
inventer pour satisfaire un type serait fabriquer des données. Barbusse a migré.

`Sejour` (`lib/dashboard-types.ts`) n'est plus qu'un `Booking` **plus quatre champs** que ce
bien est seul à porter : `surcollecteTaxe`, `fraisMenage`, `taxeSejourCollecteeParLeCanal`,
`anneeDeduite`.

Les noms de champs sont ceux du socle — anglais technique : `arrival`, `departure`, `nights`,
`gross`, `net`, `commission`, `channel`, `bookedAt`, `guests`, `id`, `source`. Le `source`
vaut `"live"` ou `"archive"` (l'ancien `"beds24"` a disparu). Les champs d'identité du
voyageur (`firstName`, `email`, `phone`, `country`…) existent sur `Booking` mais **restent
vides ici** : seule la voie `messagerie` porte `read:bookings-personal`, et elle ne sert qu'à
`lib/messages/` — rien ne doit l'employer pour remplir le dashboard.

Le **fichier** d'archive, lui, garde ses clés françaises (`arrivee`, `depart`, `brut`,
`canal`…) : c'est un export figé, le renommer obligerait à régénérer l'archive et à repousser
`HISTORIQUE_ALBIEZ` sur Vercel pour un gain nul. `lib/archive.ts` traduit au chargement — la
même frontière que celle qui sépare `Beds24Booking` de `Booking`, décrite par le type
`SejourArchive`.

### La série de référence est le net, pas le brut

Les frais de service Airbnb passent de 3,6 % à 18 % entre le 9 et le 22 mars 2024. Le brut
change donc de définition au milieu de l'historique : une courbe de brut sur quatre ans
affiche une croissance qui n'existe pas. Le brut et les commissions restent visibles dans les
cartes, mais **ne servent jamais à comparer les années**.

La commission des séjours vivants vient du champ `commission` de `/bookings`, que l'API
renseigne bel et bien — 94,86 € sur 510 € chez Airbnb, 61,95 € sur 336,70 € chez Booking,
soit 18,4 à 18,6 %. Elle valait `0` jusqu'au 2026-09-01, sur la foi d'un commentaire affirmant
`invoiceItems` inexploitables : le net des réservations vivantes était donc surestimé
d'environ 18 %. `commissions` dans les statistiques se déduit de `brut − net` et s'est
corrigé tout seul.

Reliquat assumé : en direct, `commission` vaut 0 et les 1,92 % de Stripe n'y figurent pas. On
ne les modélise pas — ils sont connus exactement dans Stripe, et une constante dans le code
deviendrait fausse au premier changement de tarif.

### La surcollecte de taxe de séjour est calculée, pas à recalculer

**Le calcul vient du socle depuis le Lot 4** : `ecartDeCollecte`
(`@sejour/socle/lib/taxe-sejour`). Ce n'était pas un doublon du moteur de taxe de séjour de
l'autre site — c'était une règle que ce moteur n'avait pas, l'exonération des mineurs au
titre de l'article L.2333-31 du CGCT. Les deux ont fusionné dans le même module, et aucune
n'a disparu : `computeTaxeSejour` répond à *combien est dû* depuis un barème communal,
`ecartDeCollecte` à *combien a été collecté en trop* depuis la ligne de facture. La seconde
ne demande **aucune configuration**, ce qui est la raison pour laquelle ce site peut
l'utiliser sans être branché sur le reste du réglementaire — il n'a ni facture, ni
déclaration de taxe, ni module fiscal, et sa SCI est à l'IS avec une comptabilité chez Indy.

`Sejour.surcollecteTaxe` porte `{ collectee, due, ecart }` dès qu'un séjour comporte des
mineurs **et** qu'une ligne de taxe figure sur sa facture. Le calcul est un simple ratio :
les mineurs étant exonérés et le barème assis sur le coût *par personne*, le dû vaut le
collecté rapporté à la part des adultes. Vérifié : 24,50 € pour 4 adultes + 2 enfants donne
16,33 € dus et 8,17 € de trop — les mêmes chiffres que ceux dérivés du barème 3CMA par un
chemin indépendant, et les mêmes avant et après le passage au socle.

L'écart s'affiche dans la fiche d'un séjour, sur le calendrier du dashboard : c'est l'endroit
où l'on ouvre une réservation pour agir dessus. Jamais pour le rôle `viewer`.

Deux points de fragilité, assumés :

- **La ligne de taxe se reconnaît au libellé** (`/taxe de s[eé]jour/i`) et non au `subType` :
  Beds24 range la taxe parmi les extras, au même `subType: 11` que le ménage et le linge, seul
  l'hébergement ayant un code propre (`8`). Renommer l'upsell item 3 dans Beds24 fait
  disparaître la correction de l'affichage — un silence, pas un faux montant.
- **Le chemin complet attend une première réservation directe avec mineurs.** Aucune n'existe
  encore : les séjours Airbnb et Booking ne portent pas de ligne de taxe, donc le champ vaut
  `null` partout aujourd'hui, ce qui est le bon comportement mais ne teste que la branche
  négative.

**Socle v3.8.1 (2026-11-07) : toutes les lignes de taxe, pas la première.** `ecartDeCollecte`
somme désormais **toutes** les lignes « Taxe de séjour » (une prolongation en ajoute une),
lit `amount × qty` quand `lineTotal` manque, et écarte les lignes de type `payment`. Sur une
facture à plusieurs lignes de taxe, l'écart affiché peut donc apparaître ou augmenter : c'est
la correction, pas une régression. Relevé à la montée : 8 réservations dans Beds24, 3 avec
mineurs, **aucune** ligne de taxe — surcollecte nulle avant comme après, payloads du
protocole identiques octet pour octet. Les autres correctifs de la v3.8.1 (factures au jour de
Paris, `lib/fiscal/revenus.ts`) et la v3.8.0 (`lib/access-codes.ts`, serrure Nuki de l'autre
site) ne touchent pas ce site, qui n'importe aucun de ces modules.

### Les calculs viennent du socle (`@sejour/socle/lib/stats`)

`lib/stats.ts` n'existe plus ici : il est monté tel quel dans le socle au Lot 3, renommé en
anglais technique. Il avait été écrit portable dès l'origine et le disait — « cette fonction
ne connaît ni Albiez, ni Beds24 : elle prend des séjours et rend des lignes » ; ce qui le
retenait n'était pas sa forme mais son entrée, et le `Booking` canonique du Lot 2 l'a levée.

| Ancien nom (ici) | Nouveau nom (socle) |
|---|---|
| `ventiler` | `spreadRevenue` |
| `nuitsDuSejour` | `stayNights` |
| `mouvements` | `revenueMovements` |
| `construireGraphe` | `buildRevenueChart` |
| `canauxParAnnee` | `channelsByYear` |
| `comparerAnnees` | `compareYears` |
| `nuitsOccupees` | `occupiedNights` |
| `repartitionCanaux` | `channelBreakdown` |
| `ajouterJours` | `addDays` (`lib/dates`, déjà là) |
| `joursEntre` | `daysBetween` (`lib/dates`, ajouté) |
| `aujourdhui` | `todayParis` (`lib/time`, déjà là) |
| `ModeRevenu` `"reparti" \| "arrivee" \| "depart" \| "reservation"` | `RevenueMode` `"averagedPerNight" \| "byCheckIn" \| "byCheckOut" \| "byBookingDate"` |

Les trois derniers helpers **existaient déjà dans le socle sous un autre nom** : `ajouterJours`
et `addDays` rendent le même jour sur les 16 434 couples testés de 2023 à 2028, changements
d'heure compris — l'un compose en UTC, l'autre en heure locale, et pour une chaîne
« YYYY-MM-DD » les deux se rejoignent toujours.

**Les valeurs des libellés affichés n'ont pas bougé** : le sélecteur dit toujours « Réparti par
nuit », seule la valeur envoyée à l'API change. Les champs des types de sortie, eux, passent en
anglais (`cumulADate` → `toDate`, `parAnnee` → `byYear`, `canal` → `channel`…) : la charge utile
de `/api/dashboard/stats` change donc de **noms de clés**, jamais de **valeurs** — vérifié sur
les seize combinaisons période × mode.

Ce qui **reste ici** : `StatsDashboard`, dont les champs gardent leur français parce que c'est
la charge utile de ce site et rien d'autre ; `RecetteSansNuits`, qui étend le `RevenueExtra` du
socle avec ce que ce bien est seul à porter ; et la traduction des recettes du fichier
d'archive (`canal` → `channel`), au même endroit et pour la même raison que celle des séjours.

### Deux jeux de données dans `/api/dashboard/stats`

| Jeu | Sert à | Filtré par la période ? |
|-----|--------|--------------------------|
| `sejours` | Cartes d'indicateurs, tableaux de séjours | **Oui** |
| `comparables` | Revenus mensuels, comparaison annuelle, répartition par canal | **Non, jamais** |

Filtrer les blocs de comparaison par la période les viderait de leur sens : comparer les
années suppose de les avoir toutes, y compris quand on regarde « l'année en cours ».

La **première année est écartée quand elle est tronquée** — 2023 ne compte que cinq semaines,
sa barre ne dirait que « l'activité n'avait pas commencé » en écrasant l'échelle. La règle se
maintient seule : on garde à partir de la première année dont le premier séjour tombe en
janvier.

Les **années à venir** portent le drapeau `aVenir` et **jamais de pourcentage**. Une seule
réservation prise dix-huit mois à l'avance affichait « −96,6 % » sur 2027 : un carnet qui
s'ouvre confronté à une année complète. Leur montant reste affiché, mais libellé « à date »
— même convention que l'année en cours dans la répartition par canal.

### Recettes sans nuits

`archive.recettes` porte du revenu réel **sans nuits** : kits drap/serviette facturés à part,
frais encaissés sur une annulation, séjours directs facturés sans dates au libellé. Elles
comptent dans le revenu et **jamais dans l'occupation**.

Les oublier des blocs de comparaison faisait disparaître le canal Direct de 2024 et 2025 alors
qu'il y avait bien encaissé, et les totaux annuels ne retombaient pas sur les indicateurs.

⚠️ **Un supplément est rattaché au canal qui a apporté le client**, pas à Stripe. Un kit
facturé à un voyageur venu d'Airbnb est du revenu Airbnb ; le compter en direct gonflerait une
part que le direct n'a pas générée. Le champ `paiementVia` garde la trace de l'encaissement.
La réconciliation de `build-archive.mjs` porte donc sur le **total**, pas par canal.

### Chargement de l'archive

`HISTORIQUE_ALBIEZ` d'abord, repli sur `data/archive-albiez.json`, sinon rien **et le
dashboard le dit** : une archive absente ressemble sinon à une année creuse. Lecture à
l'exécution et non par `import` statique — le fichier est gitignoré, un import statique ferait
échouer le build sur Vercel.

Dédoublonnage live / archive sur la **référence de réservation** (`apiReference` côté Beds24),
le live gagnant. Aucune date de coupure en dur.

Le mécanisme — filtrer comme le fait l'API, dédoublonner en laissant gagner le live — vient de
`createArchive` (`@sejour/socle/lib/archive`). Ne restent ici que les trois choses qui sont
propres à ce bien : **d'où le fichier se charge** (la cascade ci-dessus, que Barbusse n'a pas
besoin d'avoir puisque son dépôt est privé), **quelle clé dédoublonne** (`ref` et non `id`) et
**comment ses lignes se traduisent**. Les recettes sans nuits sont une seconde archive sur le
même fichier, avec `date` pour borne.

### Calendrier (`/dashboard/calendrier`)

Rendu repris du calendrier du Mans : barres continues par-dessus la grille, réparties en
lignes à l'intérieur de chaque semaine. Le fond des cases porte la saison de la station (bleu
domaine ouvert, ambre saison du lac), une rangée de barres porte les vacances scolaires par
zone et les semaines de fêtes, une autre les séjours.

**Les filets de colonnes sont une couche hors flux, pas des bordures de cases.** Une case ne
couvre que la ligne des numéros : un `border-r` posé dessus s'arrête avant les barres, et on
ne peut plus aligner la fin d'un séjour sur son jour. Les filets vivent donc dans un
`absolute inset-0 grid grid-cols-7` qui traverse toute la hauteur de la semaine. Ils ne
peuvent pas être des éléments de grille étendus sur `grid-row: 1 / -1` : le placement
automatique refuse les cellules déjà occupées et repousserait les sept cases en deuxième
ligne. Placés *avant* les barres dans le DOM, ils passent au-dessus des fonds de saison et
en dessous des séjours, donc ne coupent aucune pilule. Hiérarchie des traits :
`slate-300` pour l'en-tête des jours, `slate-200` pour la grille.

**Trois couches de barres depuis le Lot 5**, du plus large au plus précis en descendant :
vacances scolaires et fêtes, puis **les événements du secteur**, puis les séjours. Les
événements sont placés en granularité `full-day` — une course occupe ses journées entières,
là où un séjour libère le logement le matin de son départ, et une fête d'un seul jour se
réduirait à rien si on lui retirait une demi-case de chaque côté. Leur couleur est l'ambre
`#d97706` : ni l'indigo des vacances, ni le rose des fêtes, ni aucune couleur de canal — et
surtout pas le vert `#0E9F6E` du Direct, dont un teal aurait été voisin. Le catalogue est
importé (`EVENTS`) et non reçu en prop, contrairement aux périodes et aux saisons : il est
statique, il ne vient pas de l'API.

**Le moteur de placement vient du socle** (`@sejour/socle/lib/calendar-lanes`) : `placeSegments`,
`Segment`, `laneCount`, `roundedEnds`, `periodTooltip` et `PERIOD_PALETTE`. La fonction
s'appelait `placer<T>` ici et était écrite **deux fois en ligne** chez Barbusse, avec les mêmes
noms de variables ; son paramètre délicat, `demiCellules`, est devenu une granularité nommée
(`"half-day"` / `"full-day"`) — une donnée plutôt qu'un booléen.

**Le squelette des semaines aussi (socle `v3.7.0`, 2026-10-02)** : `WEEK_GRID.row`,
`.columnRule` et `.barsBlock`. Chaque semaine a son cadre permanent, avec un vide de 6 px entre
deux cadres, parce qu'on rattachait une barre à la semaine suivante. Le premier essai, griser
les nuits occupées, a été écarté ici : il se mêlait aux fonds de domaine ouvert et de saison du
lac.

**L'enveloppe, elle, ne monte pas.** Les fonds de saison de la station, la popup avec net,
commission et surcollecte de taxe, le bloc de partage voyageur n'ont pas d'équivalent en face,
où l'enveloppe porte des barres d'événements de circuit et des rayures « non confirmé ». Deux
composants honnêtes valent mieux qu'un composant à slots que personne ne relit.

**Une période n'est pas un séjour, et ne se dessine pas comme lui.** Les séjours sont des
pilules pleines à texte blanc ; les vacances et les fêtes sont un **libellé coloré souligné
d'un filet de 3 px**, sans aplat (`PALETTE_PERIODE` dans `Calendrier.tsx`). Les deux familles
partageaient auparavant la même grammaire — pilule saturée, texte blanc, hauteurs voisines —
et jusqu'aux teintes : le `#e11d48` des fêtes était à un cheveu de l'Airbnb `#FF385C`, le
`#6366f1` des vacances de l'Abritel `#1668E3`. Trois différences cumulées (pas d'aplat, texte
coloré, filet fin) valent mieux qu'un simple écart de teinte : la lecture tient aussi en
niveaux de gris et pour un daltonien.

Le filet remplace l'arrondi comme signal de continuation : il **se retire de 3 px du côté où
la période s'arrête vraiment** et file jusqu'au bord de la semaine quand elle continue.
`arrondis()` ne sert donc plus qu'aux séjours. Ce retrait est aussi ce qui sépare deux
périodes qui s'enchaînent dans la même semaine — sans lui, deux filets bord à bord n'en
feraient qu'un.

**Les demi-cellules sont le point délicat.** Une barre qui se termine le jour J n'occupe que
la moitié gauche de sa case, une barre qui commence le jour J que la moitié droite. Deux
séjours qui s'enchaînent le même jour partagent donc une ligne au lieu de s'empiler — ce qui
est le cas courant en pleine saison.

**Une seule bande de vacances à la fois.** Peindre une barre par ligne de données donnait
quatre barres empilées la semaine de Noël — « Noël », « Noël A », « Noël B », « Noël C » —
pour une seule information : tout le monde est en vacances. `bandesPeriodes` (`@sejour/socle/lib/periodes`)
parcourt donc le mois jour par jour, fusionne les zones d'une même période dans le libellé, et
ne coupe que là où la composition change. C'est justement ce découpage qui porte l'information,
puisque le nombre de zones en vacances mesure la pression sur la demande :

```
déc. 2025   20→26 NOËL A+B+C          27→31 JOUR DE L'AN A+B+C
févr. 2027  06→12 HIVER C   13→19 HIVER A+C   20→21 HIVER A+B+C   22→28 HIVER A+B
```

**Le week-end de bascule ne produit pas de bande.** Les vacances nationales durent seize jours
du samedi au dimanche et les zones démarrent de sept en sept : deux zones qui se relaient se
chevauchent donc *toujours* exactement deux jours, le dernier week-end de l'une étant le
premier de l'autre. Ce chevauchement ne dit pas que trois zones partent ensemble, il dit que
l'une rentre quand l'autre part — et il fabriquait une bande de deux jours coincée entre les
deux vraies (« PRINTEMPS A+B+C » les 17-18 avril 2027, entre « A+C » et « A+B »).
`fusionnerBascules` la donne à la bande suivante, qui démarre au samedi de bascule ; avec les
demi-cellules, « A+C » s'arrête à la moitié du samedi et « A+B » repart de l'autre moitié.
Sur 2025-2028 cela retire cinq bandes, toutes samedi→dimanche.

Le test est **étroit à dessein** : au plus deux jours, deux voisines contiguës de même type, et
une composition sur-ensemble *strict* des deux. Un « ASCENSION A+B+C » ou un « ÉTÉ A+B+C »
d'un seul jour — le ministère ne publie que leur date de début, d'où `finNonPubliee` — n'a pas
de voisine contiguë et n'est pas un sur-ensemble : il survit, comme il le doit. Les périodes de
la bande absorbée restent dans `sources` : le libellé simplifie, l'infobulle continue de dire
toute la vérité, zone sortante comprise.

**Les bandes se relaient en demi-journées, comme les séjours.** Une composition prend effet à
la moitié de son premier jour et cesse à la moitié du jour où elle change — d'où `demiCellules`
à `true` pour les périodes aussi, et une fin portée au **lendemain** du dernier jour de la
composition. Les 3 px de retrait du filet s'ajoutent à la demi-cellule : sans eux les deux
filets se toucheraient pile au milieu du samedi et n'en feraient qu'un, ce que l'arrondi des
pilules évite pour les séjours. `bandesPeriodes` balaie donc **la veille** de la fenêtre, seul
moyen de distinguer une bande qui commence vraiment le 1er du mois d'une bande qui continue
depuis le mois précédent (`debutReel`) — un test sur les seules dates des périodes sources rate
le cas où la composition change parce qu'une zone *sort*. Pas d'équivalent pour la fin : le
jour de transition sort de la fenêtre exactement quand la bande touche son bord droit.

La semaine du Jour de l'An tombe en plein dans les vacances de Noël : elle en hérite les zones
— ce sont bien elles qui sont en congés — et garde sa couleur de fête (rose contre l'indigo des
vacances, tous deux en filet). Le libellé compact ne dit pas de quelles périodes il est fait, donc le détail (nom
complet, zone, dates réelles, une ligne par période) se lit dans l'infobulle au survol.

### Deux rôles : `admin` et `viewer`

**`menage` s'appelle `viewer` depuis le 2026-09-11.** Le rôle ne se réduit plus au ménage —
c'est un accès en lecture, et Barbusse lui fait aussi piloter le chauffage. Le renommage rend
le socle commun aux deux sites.

| | `admin` | `viewer` |
|---|---|---|
| Statistiques (`/dashboard/statistiques`) | oui | **403 — vérifié deux fois** (proxy + route) |
| Montants et canaux | oui | **absents de la réponse d'API**, pas seulement de l'écran |
| Consignes de ménage | écriture | **lecture** |

Les mots de passe : `DASHBOARD_PASSWORD` pour l'admin, et **toute** variable commençant par
`DASHBOARD_PASSWORD_MENAGE` — ou `DASHBOARD_PASSWORD_VIEWER` — pour le rôle restreint, ce qui
permet d'en donner un par personne (`DASHBOARD_PASSWORD_MENAGE_Sylvie`) et d'en révoquer un
sans changer celui des autres.

⚠️ **Les deux préfixes sont acceptés, et les variables Vercel n'ont pas été renommées.**
Leur valeur de production est un `Secret` illisible après coup : un renommage raté couperait
l'accès de la personne du ménage sans moyen de le rétablir. Le code est passé à `viewer` sans
attendre ; la bascule des noms pourra se faire à froid, les deux formes marchant en même temps.

⚠️ Le filtrage est fait **côté serveur** : le proxy bloque les pages, et
`/api/dashboard/calendrier` remet les montants à zéro avant d'envoyer. Masquer côté client
laisserait les chiffres dans le navigateur.

Trois détails de la projection `viewer`, chacun pour une raison précise :

- **`ref` est synthétique** (`sejour-<arrival>-<departure>-<i>`). Sur une réservation vivante,
  `ref` vaut `apiReference` : le code de confirmation du canal. Un `HM…` dit « Airbnb » à qui
  sait lire, alors que la projection force `channel: "Direct"` — la liste blanche masquait le
  canal et la référence le dénonçait. Il ne sert que de clé React.
- **`satisfies Sejour`** sur le littéral : la forme réduite n'était contrainte par rien, un
  champ ajouté à `Sejour` demain ne serait pas signalé.
- **`beds24Erreur` est générique** (« Beds24 momentanément injoignable »). Le message d'origine
  porte le chemin interne appelé et 200 caractères de la réponse Beds24 ; il reste dans les
  logs serveur, comme le fait déjà `/api/disponibilites`.

**`/api/dashboard/stats` se défend elle-même.** Elle n'avait aucun contrôle de rôle et sa seule
protection était `proxy.ts` — or ce même matcher a manqué `/api/dashboard/:path*` jusqu'au
2026-08-31, et cette route a répondu 200 à n'importe qui pendant tout ce temps. Le payload le
plus précieux du dashboard ne doit pas dépendre d'un seul point. Vérifié en retirant l'entrée
du matcher : 403 en `viewer`, 401 en anonyme.

### Nombre de voyageurs

Relevé depuis Beds24 (`numAdult + numChild`) et affiché dans les tableaux, sur les barres du
calendrier et dans la fiche d'un séjour. Il sert aussi au ménage : c'est le nombre de lits à
faire.

⚠️ **Vide sur tout l'antérieur, et c'est normal** : aucun export de canal ne porte le nombre
de voyageurs — ni Airbnb, ni Booking, ni Abritel. Seules les réservations passées par Beds24
depuis le 2026-08-28 en ont un. La colonne se remplit donc d'elle-même. `null` et non `0`
quand l'information manque : zéro voyageur serait un chiffre, l'absence d'information n'en est
pas un.

C'est cette colonne qui permettra un jour de trancher la **tarification par occupation** (5ᵉ
et 6ᵉ personne) sur des données réelles. Aujourd'hui elle est réglée au raisonnement, faute de
savoir à quelle fréquence le logement se remplit à 5 ou 6.

### Consignes de ménage

Stockées dans le champ `notes` de Beds24 — **et non `comments`**, qui porte la remarque du
voyageur et s'imprime sur les documents qui lui sont envoyés. Écriture par
`POST /api/dashboard/notes`, admin uniquement, via le scope `write:bookings` du refresh token.

Une consigne ne se devine pas : elle vit dans le popup, qu'il faut penser à ouvrir. La barre
du séjour porte donc un 📝, la légende explique ce que ce 📝 veut dire, et le sous-titre de la
page annonce que les séjours peuvent en porter une — kit draps et serviettes, heure d'arrivée…
Sans ces trois rappels, la personne du ménage n'a aucune raison de cliquer sur un séjour.

Seules les réservations **vivantes** sont annotables : un séjour archivé n'existe plus dans
Beds24. L'interface le dit au lieu d'afficher un champ qui échouerait.

Deux pièges de l'API, tous deux traités :
- Beds24 répond parfois **200 avec `success: false`** dans le tableau de retour. Sans lire le
  corps, l'interface affiche « enregistré » alors que rien ne l'a été.
- La lecture des réservations est mise en cache 60 s. Le calendrier passe donc en
  `cache: "no-store"` : sans ça, une consigne enregistrée restait invisible une minute, et la
  personne du ménage qui rafraîchissait voyait l'ancienne version.

### Le bandeau de navigation

`components/dashboard/DashboardNav.tsx` — un bandeau pleine largeur, hors du conteneur des
pages, avec le titre du site à gauche (cliquable vers `/dashboard`), les liens, et la
déconnexion à droite. Sous `md`, tout passe dans un tiroir latéral : le dashboard se consulte
au téléphone, souvent en mode application, et quatre liens alignés y débordaient.

Le tiroir **reste dans le DOM**, seulement translaté hors écran. Monté au clic, il n'aurait
pas d'état de départ à animer et apparaîtrait d'un coup. Il se referme au `onClick` de chaque
lien et **non par un effet sur `pathname`** : la fermeture est la conséquence directe du clic,
et la faire depuis un `useEffect` déclenche un rendu en cascade que le lint refuse.

Deux liens sortent du dashboard. **« Guide voyageur »** (`/fr/guide-arrivee`, nouvel onglet,
admin seulement) : c'est l'administrateur qui l'envoie aux voyageurs, et il doit pouvoir le
relire sans perdre le calendrier. **« Retour au site »** (`/`) n'a **pas** de condition de
rôle, contrairement à Barbusse : la vitrine est publique, et la personne du ménage y trouve
l'adresse et l'accès du logement.

### Vue admin / vue viewer

Un bouton sur le calendrier, visible du seul administrateur, bascule l'affichage dans celui
de la personne du ménage — pour vérifier ce qu'on lui montre, et surtout ce qu'on ne lui
montre pas, avant de lui laisser une consigne.

⚠️ **C'est un basculement d'affichage, jamais un contrôle de sécurité, et il ne faut pas s'en
servir comme tel.** Le cloisonnement réel est serveur : le rôle est porté par le JWT, le
proxy refuse les pages interdites, et `/api/dashboard/calendrier` projette sa réponse sur une
forme réduite pour le rôle `viewer` — les montants et le canal n'atteignent jamais le
navigateur. En « vue viewer », l'administrateur a bel et bien reçu les montants : les masquer
à l'écran ne les retire pas de la réponse déjà chargée.

### Partage voyageur

`components/dashboard/PartageVoyageur.tsx`, dans la fiche d'un séjour, **admin uniquement**.
Ce qu'on envoie avant une arrivée tient en deux choses — le lien du guide d'arrivée et le
code de la boîte à clés — et les deux se copient depuis l'écran où l'on regarde déjà le
séjour, plutôt qu'en rouvrant le site pour recomposer l'URL et en cherchant le code dans un
ancien message. Trois lignes : le lien du guide, le message complet prêt à coller, le code.

**Les cinq langues sont proposées à égalité, sans présélection.** Barbusse met en avant la
langue probable d'après le pays du voyageur ; ici le bloc reste sans présélection, parce que le
dashboard ne lit aucune donnée d'identité. Les messages **automatiques**, eux, sont nominatifs
et dans la langue du voyageur (voir « Messages voyageurs ») : ils passent par la voie
`messagerie`, seule à porter `read:bookings-personal`.

Les textes vivent dans `lib/partage-voyageur.ts`, `Record<Locale, …>` : élargir `Locale` rend
rouge la table, comme partout ailleurs. Ils **vouvoient dans les cinq langues**, comme
`guide.codeNote` des dictionnaires — un message tutoyant introduirait la page qu'il annonce
sur un autre ton. Le col du Mollard garde son nom français partout : c'est ce qui est écrit
sur les panneaux que le voyageur va chercher des yeux.

Le presse-papier peut être refusé (contexte non sécurisé, mode application) : le texte est
alors affiché sélectionné pour une copie à la main, plutôt que d'échouer en silence.

#### Le code de la boîte à clés

**Un code unique et statique** : Albiez a une boîte à clés mécanique, pas une serrure
connectée. Il n'y a donc rien à demander par réservation, et `/api/dashboard/code-acces` ne
prend aucun identifiant de séjour — contrairement à Barbusse, dont le PIN Nuki est propre à
chaque séjour et n'existe qu'à J-6. Le bloc s'affiche par conséquent aussi sur un séjour
archivé, où il ne sert à rien : l'y masquer demanderait un test qui laisserait croire qu'il
existe un code par réservation.

⚠️ **Le dépôt est public : la valeur ne doit apparaître nulle part dans le code**, ni dans un
commentaire, ni dans un test, ni dans un log — les journaux de production se lisent depuis
plus d'endroits que la réponse d'une route. Elle vit dans `ALBIEZ_CODE_BOITE_A_CLES` et n'est
servie que par une route **admin uniquement** (`guard.denyNonAdmin`, comme l'écriture des
consignes) : vérifié à l'exécution, 401 en anonyme, **403 en `viewer`**, 200 pour
l'administrateur. Variable absente ⇒ `code: null`, l'interface le dit et les liens du guide
continuent de servir.

C'est la même règle que la page `/{locale}/guide-arrivee`, qui n'écrit jamais le code : elle
annonce qu'il est envoyé par message. Ce bloc est l'outil qui envoie ce message.

### Le graphe est écrit portable

`components/dashboard/RevenueChart.tsx` ne connaît ni Albiez, ni Beds24, ni les canaux : il ne
lit que `RevenueChartData`, qui vient désormais du socle. **Barbusse doit le reprendre** quand
il aura assez d'années à comparer — il n'aura qu'à produire la même forme. Les barres sont côte
à côte parce qu'elles n'ont **pas de `stackId`** ; en ajouter un les empilerait.

Son habillage — grille pointillée sans verticales, ticks sans ligne ni axe, infobulle arrondie
à 12 px, légende à pastilles rondes — vient de `@sejour/socle/lib/chart-theme` (`CHART_GRID`,
`CHART_AXIS`, `CHART_TOOLTIP_STYLE`, `CHART_LEGEND`, `chartEuro`). Il était recopié dans chaque
graphe des deux sites, et divergeait déjà d'une rampe de gris : ce sont les valeurs d'ici qui
ont été retenues.

**La forme d'un graphe, elle, reste un choix par site.** Le camembert a été abandonné ici — il
ne répondait qu'à « quelle est ma dépendance aujourd'hui », la vraie question étant « comment
évolue-t-elle » — et Barbusse le garde. Le socle fournit les briques, pas la composition.

## Saisons de la station

`lib/seasons.ts` porte les dates d'ouverture du domaine (`HIVERS`, une entrée par hiver) et la
saison estivale (`SUMMER_MONTHS`, règle stable). Elles servent aux bandeaux du calendrier et
aux accroches des pages de saison.

Les quatre hivers depuis 2023-2024 y sont, aux dates réelles de la station. **Ajouter une
ligne dès qu'elle publie une nouvelle saison** — une saison manquante laisse le mois sans
teinte, ce qui se lit comme « hors saison » sur le calendrier.

Les accroches (`SeasonContent.tagline`) sont des **fonctions des dates**, formatées par `Intl`
dans la langue de la page. Elles étaient auparavant recopiées en toutes lettres dans les cinq
dictionnaires, à côté d'un `WINTER_OPENING` que personne ne lisait : changer une date
demandait six modifications, et rien ne signalait un oubli.

`t.seasons.skiPeriod(du, au)` porte la même règle pour les deux endroits où la période
s'affiche — l'encart des distances (`DistanceStrip`, hiver seulement : l'été n'a pas
d'ouverture négociée, seulement une règle de mois) et la légende du calendrier de réservation.
Les dictionnaires reçoivent des dates **déjà formatées** par `formatPeriode()`, extraite de
`periodeSaison()` qui ne connaissait que la prochaine ouverture — le calendrier doit étiqueter
la bande **visible**, sinon naviguer vers un autre hiver affiche les dates du mauvais.

Sur le calendrier public, les jours de saison sont teintés en `bg-sky-200`, et le teintage
parcourt tout `HIVERS` : un hiver publié mais absent du teintage se lirait comme « hors
saison ». Trois décisions qui ont demandé un aller-retour :

- **La teinte vit sur un conteneur, pas sur le bouton.** Les fonds d'état (`bg-primary` de la
  sélection, `bg-gray-100` de l'indisponibilité) l'écraseraient. En sous-couche elle cède la
  place à ce qui prime. Effet de bord assumé : au survol d'un jour libre, le
  `hover:bg-light-bg` du bouton la masque le temps du survol.
- **Un bleu fixe et non `--season-accent`**, qui bascule au vert en été : le calendrier vit sur
  l'accueil, dont l'accent suit la saison du moment, et une bande verte pour la saison de ski
  serait absurde.
- **`sky-50` puis `sky-100` étaient invisibles** — `#f0f9ff` est à 4 % du blanc. La règle était
  pourtant bien émise par Tailwind, vérifié dans la feuille servie : le premier réflexe est de
  soupçonner une classe non générée, ce n'était pas ça.

## Variables d'environnement

| Variable | Rôle |
|----------|------|
| `BEDS24_PUBLIC_REFRESH_TOKEN` | Chemin public (repli : lecture). Voir « Beds24 — quatre tokens ». |
| `BEDS24_READ_REFRESH_TOKEN` | Lectures du dashboard, voie par défaut (repli si absente : écriture). |
| `BEDS24_REFRESH_TOKEN` | Écriture des consignes de ménage et du registre `MSG_*` de la messagerie. Aucun repli. |
| `BEDS24_MESSAGES_REFRESH_TOKEN` | Messagerie voyageur (`lib/messages/`), seul jeton à porter `read/write:bookings-personal`. Aucun repli. |
| `BEDS24_WEBHOOK_SECRET` | Secret du webhook Beds24 (`/api/webhooks/beds24`), en en-tête `x-webhook-secret` ou en paramètre `key`. Absent : tout appel est refusé. |
| `BEDS24_PROPERTY_ID` | Propriété `346417`, jamais en dur. |
| `CRON_SECRET` | Porte des six crons de `app/api/cron/` (`beds24-backup`, `beds24-keepalive`, `events-watch`, `indexing`, `messages-voyageurs`, `price-grid`), en `Authorization: Bearer`. Leur seule protection : les routes ne sont pas couvertes par le matcher de `proxy.ts`. |
| `NTFY_TOPIC` | URL complète du topic ntfy (`https://ntfy.sh/<topic>`), **pour toutes les alertes** du site : veille des événements, battement de cœur des crons, indexation, grille des tarifs, messagerie voyageur, webhook Beds24, devis IA bloqués, tentatives de connexion au dashboard. Topic propre à Albiez depuis le 2026-11-15. Le nom du topic **est** le secret. Absent, le cron de veille rend 500 plutôt que de se taire. |
| `BLOB_READ_WRITE_TOKEN` | Store Vercel Blob **privé** `albiez-sauvegardes` (sauvegarde Beds24), posé par Vercel à la liaison du store, **Production seulement**. Absent (preview, local) : la sauvegarde répond 500. |
| `KV_REST_API_URL` / `KV_REST_API_TOKEN` | Upstash (intégration Vercel), lu par `lib/kv.ts` : état de l'indexation, grille des tarifs, battement de cœur, cache partagé des access tokens Beds24. Absents : indexation et grille répondent 503, jetons en mémoire seulement. |
| `BING_WEBMASTER_API_KEY` | API Bing Webmaster (`SubmitUrlBatch`) du cron d'indexation. |
| `PRIX_PUBLICS` | Interrupteur des prix de la page « Tarifs » : `off` (ou `0`, `false`) les coupe. |
| `MESSAGES_MODES` | Mode de chaque modèle de message voyageur (`avant-arrivee:test,code-boite:shadow,…`) ; **ombre par défaut**. |
| `MESSAGES_KILL_SWITCH` | `1` coupe tout envoi de la messagerie voyageur. |
| `MESSAGES_TEST_TO` | Destinataire des copies en mode `test` (à défaut `SMTP_FROM`, puis `SMTP_USER`). |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `SMTP_FROM_NAME`, `SMTP_BCC` | Envoi des e-mails de la messagerie voyageur (boîte `contact@albiez-aiguilles.fr`) ; `HOST`, `USER` et `PASS` obligatoires, port 465 par défaut. Incomplet : pas de canal e-mail. |
| `HISTORIQUE_ALBIEZ` | Archive des quatre canaux, forme compacte produite par `build-archive.mjs`. |
| `DASHBOARD_PASSWORD` | Mot de passe administrateur. |
| `DASHBOARD_PASSWORD_MENAGE_*` | Un mot de passe par personne, rôle `viewer`. Le suffixe est libre et n'est là que pour savoir à qui appartient la ligne. `DASHBOARD_PASSWORD_VIEWER_*` est accepté aussi : le code a changé de nom, pas les variables. |
| `DASHBOARD_PASSWORD_VIEWER_SURVEILLANCE` | Compte viewer réservé à la surveillance GitHub (même valeur que le secret `DEPLOY_VIEWER_PASSWORD`), révocable seul. |
| `DASHBOARD_SECRET` | Secret de signature du JWT (HS256). |
| `QUOTE_SIGNING_SECRET` | Signe les devis IA (`/devis/<jeton>`), 32 caractères au moins. Rotation : l'ancien passe dans `QUOTE_SIGNING_SECRET_PREVIOUS` pendant 7 jours. Absent : l'API chiffre quand même, sans lien de devis. |
| `ALBIEZ_CODE_BOITE_A_CLES` | Code de la boîte à clés, servi au seul administrateur par `/api/dashboard/code-acces`. **Jamais dans le code** : le dépôt est public. |
| `GOOGLE_SERVICE_ACCOUNT_JSON` / `GSC_SITE_URL` | Clé JSON du compte de service (invité « Restreint » sur la propriété) et `sc-domain:albiez-aiguilles.fr` (propriété Domaine, TXT DNS — jamais de balise de vérification). Servent `/api/dashboard/referencement` (page « Référencement », socle v3.16.0), admin seul. ~2,5 Ko à compter dans les 64 Ko avec `HISTORIQUE_ALBIEZ`. |

**Posées dans les trois environnements** depuis le 2026-09-11 : les quatre jetons Beds24,
`CRON_SECRET` et `ALBIEZ_CODE_BOITE_A_CLES` (relevé sur `vercel env ls`, pas supposé). Restent
**production seulement** `HISTORIQUE_ALBIEZ`, les deux mots de passe et `DASHBOARD_SECRET` :
ce sont des `Secret` chez Vercel, dont la valeur ne se relit pas — les reporter en preview
demanderait de les ressaisir à la main.

⚠️ **Conséquence : une preview ne permet pas de valider un écran qui dépend du dashboard.**
`DASHBOARD_SECRET` et les mots de passe manquant, la connexion y échoue. Les disponibilités
publiques, elles, fonctionnent en preview depuis le 2026-09-11.

⚠️ **`vercel env add --force` ne remplace pas toujours une variable `Secret` existante**, et
échoue en silence si l'on masque sa sortie. Pour une rotation, faire `vercel env rm` puis
`vercel env add`, et **relire les âges** avec `vercel env ls` — sachant que l'âge affiché est
la date de création, pas de mise à jour. La vérification qui tranche est le keepalive, qui
échange réellement chaque jeton et dit lequel a échoué.

⚠️ `HISTORIQUE_ALBIEZ` pèse **26,8 Ko à lui seul**. Vercel plafonne le total des variables
d'un déploiement à 64 Ko : il reste de la marge, mais **la regénérer après chaque nouvel
import** la fait grossir. Le jour où le plafond approche, le repli est un stockage externe ou
le passage du repo en privé — pas une archive tronquée.

**L'archive n'est pas synchronisée toute seule.** Elle est figée au moment où la variable a
été posée. Après un nouvel export de canal, il faut relancer `build-archive.mjs`, remplacer la
variable et redéployer, sinon la production reste sur l'ancienne photo.

## Les cinq langues

Le site est servi en **français, anglais, allemand, espagnol et italien**. La langue est
un segment d'URL, jamais un état client : il n'y a pas de `setLocale`, on change de langue
en changeant d'URL, ce qui garde une URL unique et indexable par langue.

Tout part de **`@sejour/socle/lib/locales`**, ré-exporté par `lib/i18n/locales.ts` — un
module **sans aucun import**, parce qu'il est chargé par le proxy (runtime edge), par les
composants serveur et par les composants client :

| Export | Rôle |
|--------|------|
| `Locale`, `LOCALES` | Le type et la liste, dans l'ordre du sélecteur, des `hreflang` et du sitemap |
| `DEFAULT_LOCALE` | Français — le `x-default`, le dictionnaire de repli, la destination de `/` quand rien ne correspond |
| `LOCALE_META` | Par langue : `short` (pastille), `native` (nom dans sa propre langue), `bcp47` (`Intl`), `og` (`og:locale`) |
| `isLocale`, `localeFromAcceptLanguage` | Le garde de route et la négociation d'`Accept-Language` |

`LOCALE_META` existe pour une raison précise : la correspondance langue → code BCP-47
était auparavant dupliquée dans quatre fichiers et écrite trois fois en
`locale === "fr" ? … : …`. Ces ternaires rendaient silencieusement de l'anglais dès
qu'une troisième langue apparaissait. **Aucun code ne doit à nouveau tester une langue
littéralement** : tout ce qui dépend de la langue sans être une traduction passe par
cette table.

Ajouter une sixième langue : une valeur dans `Locale`, une entrée dans `LOCALE_META`, et
la compilation liste elle-même tout ce qui reste à écrire (voir « Ce qui casse à la
compilation » plus bas).

### Structure des URLs

| URL | Contenu |
|-----|---------|
| `/` | Redirection 307 vers la langue du visiteur (`proxy.ts`, non indexée) |
| `/{locale}` | Accueil — présentation du logement, valable toute l'année |
| `/fr/ski`, `/en/ski`, `/de/ski`, `/es/esqui`, `/it/sci` | Page saison hiver |
| `/fr/ete`, `/en/summer`, `/de/sommer`, `/es/verano`, `/it/estate` | Page saison été |
| `/{locale}/guide` | Index du guide (blog éditorial) |
| `/{locale}/guide/<slug>` | Article du guide — 46 slugs, communs aux cinq langues |
| `/{locale}/mentions-legales` | Mentions légales (`noindex`) |
| `/{locale}/guide-arrivee` | Guide d'arrivée — **page cachée** (voir plus bas) |

Le build génère **255 pages indexables** (5 × [accueil + 2 saisons + index + 47 articles])
plus 10 pages en `noindex`.

Les slugs de saison sont **localisés** : le mot de l'URL pèse dans le référencement et les
requêtes sont dans la langue du visiteur. La correspondance vit dans `SEASON_SLUGS`
(`lib/seasons.ts`) ; les clés y restent `hiver`/`ete` dans toutes les langues, ce sont des
clés de données et non du texte affiché. Les slugs sont **sans accent** (`esqui`, pas
`esquí`) : un slug accentué se percent-encode dans les canonical, les hreflang et le
sitemap. Un slug de la mauvaise langue rend un 404 (`/de/summer` → 404), ce qui évite le
contenu dupliqué.

`guide`, les slugs d'articles, `mentions-legales` et `guide-arrivee` sont en revanche
**identiques dans les cinq langues** : maintenir une table de correspondance pour du
contenu sans équivalent « naturel » d'une langue à l'autre ne rapporterait rien.

### Négociation de la langue et `<html lang>`

`proxy.ts` à la racine (nom de Next 16, `middleware.ts` étant déprécié) configure
`createDashboardProxy` du socle. Pour la langue, il ne traite que `/` :
il lit `Accept-Language`, trie les tags par poids `q=`, retient le premier que le site
parle **sur la langue de base** (`de-AT` → `/de`) et retombe sur `DEFAULT_LOCALE`. Le reste
du site étant déjà préfixé et rendu statiquement (sauf `/devis/[token]` et `/sejour`, rendus
à la demande), le faire passer par le proxy coûterait
une invocation par requête pour rien — d'où `"/"` seul pour la langue dans le `matcher`, à côté
du dashboard et des trois motifs des chemins encodés (socle v4.2.0, `ENCODED_PATH_MATCHERS`
recopié littéralement, contrôlé par `tests/proxy-matcher.test.ts`) : un chemin comme
`/dashboard%2Fstatistiques` servait la page sans cookie, il reçoit désormais 400.

Conséquence importante : `app/` **ne contient plus de page à la racine**, seulement
`[locale]/`, `robots.ts` et `sitemap.ts` (les metadata routes n'ont pas besoin de layout).
`app/[locale]/layout.tsx` est donc le **layout racine** et rend `<html lang={locale}>`
directement, en gardant le rendu statique. C'est ce qui a permis de supprimer le
`lang="fr"` figé qu'un `useEffect` d'`I18nProvider` rattrapait après l'hydratation :
acceptable à deux langues, faux pour Google et les lecteurs d'écran sur trois langues de
plus.

### Ce qui casse à la compilation, et ce qui ne casse pas

Le contrat d'exhaustivité est ce qui rend l'ajout d'une langue tenable. `Dictionary`
(`lib/i18n/types.ts`) est une **interface écrite à la main**, et non un `typeof fr` : le
compilateur signale chaque clé manquante. Les tables sont typées `Record<Locale, …>`, donc
élargir `Locale` rend rouge tout ce qui doit être complété — `SEASON_SLUGS`,
`dictionaries`, les 46 entrées de `BLOG_POSTS`, la table `CONTENT` des articles.
`npx tsc --noEmit` sert de liste de tâches ; l'objectif est zéro erreur.

Quatre maps du dictionnaire étaient typées `Record<string, …>`, où une clé manquante ne
cassait rien et rendait `undefined` à l'écran. Elles sont désormais exhaustives sur les
clés réelles, et c'est délibéré :

| Champ du dictionnaire | Clés imposées par |
|---|---|
| `SeasonContent.distanceLabels` | `WinterDistanceKey` / `SummerDistanceKey` (`lib/property.ts`) |
| `guide.steps` | `ArrivalStepKey` (`lib/arrival.ts`) |
| `guide.panelMarkers` | `PanelMarkerKey` |
| `guide.emergencyLabels` | `EmergencyKey` |
| `spaces.list` | `SpaceKey` (`lib/spaces.ts`) — déjà exhaustif avant |

`SeasonContent` est **paramétré** par ses clés de distance, les deux saisons n'en portant
pas les mêmes : la page ski doit nommer les cinq points du front de neige, la page été ses
trois lieux distincts. `DistanceStrip` relit donc les libellés à plat
(`Record<string, string>`) — `season` y est une variable, et c'est la seule façon
d'indexer les deux saisons avec la même expression sans dupliquer le rendu.

### Le sélecteur de langue

`components/LocaleSwitcher.tsx`, un **menu déroulant** — à cinq langues, quatre pastilles
alignées mangeaient la barre desktop et débordaient sur mobile à côté du bouton de menu.
Un déroulant tient la même place quel que soit le nombre de langues. Les langues sont
nommées **dans leur propre langue** (« Deutsch », pas « Allemand ») : un visiteur qui
cherche sa langue n'a pas à savoir lire celle de la page.

La liste est **toujours dans le HTML** et seulement masquée par `hidden`, jamais démontée.
Rendue au clic seulement, elle privait chaque page de tout lien vers les autres langues, et
un robot ne clique pas. `display:none` retire aussi les liens du parcours au clavier quand
le menu est fermé, donc pas de piège à tabulation.

`translatePath()` y vit désormais (elle était dans `Header`) : elle échange le préfixe de
langue **et** convertit le slug de saison via `SEASON_SLUGS`. Sans cette conversion,
`/it/estate` vers l'allemand mènerait à `/de/estate`, un 404.

### Ce qui reste en français, volontairement

Les avis de `data/reviews.json` gardent leur langue d'origine — c'est ce qui les rend
crédibles. Les valeurs juridiques de `lib/legal.ts` (`legalForm`, `apeLabel`) sont des
mentions légales françaises ; seuls leurs libellés se traduisent. `x-default` pointe sur
le français.

### Typographie des nombres

Les chiffres viennent de `property.ts` et sont formatés par `Intl` avec
`LOCALE_META[locale].bcp47`. Attention : **l'espagnol et l'italien n'insèrent le séparateur
de milliers qu'à partir de cinq chiffres** (`minimumGroupingDigits=2` en CLDR, conforme à
la règle de la RAE). `1500` s'écrit donc « 1 500 » en français, « 1,500 » en anglais,
« 1.500 » en allemand et **« 1500 »** en espagnol et en italien. La prose des dictionnaires
et des articles suit cette règle, sans quoi le texte contredirait les chiffres calculés à
deux lignes d'écart.

## Les trois pages ont la même colonne vertébrale

L'accueil, `/ski` et `/ete` sont bâties sur le même squelette. Seul le bloc situé entre le
hero et la galerie change :

| | Accueil | `/ski` et `/ete` |
|---|---|---|
| Bloc variable | `SeasonCards` — « Deux saisons, deux séjours » | `SeasonBlock` — bascule de saison, distances, plan des pistes, bandeau, points forts, activités |
| Tout ce qui suit | `CommonSections` | `CommonSections`, à l'identique |

`CommonSections` (`components/public/CommonSections.tsx`) rend la galerie, l'appartement,
le kit linge, les distinctions, les avis, les infos pratiques, la situation, l'hôte,
HomeExchange et la réservation — et résout lui-même ses photos. Sa prop `season` est
**optionnelle** : absente = accueil (galerie ordonnée sur `currentSeason()`, avis non
filtrés) ; fournie = page de saison (galerie et filtre d'avis accordés à la page).

Ces sections vivaient auparavant sur la seule page d'accueil, en hub-and-spoke. Le
problème : on arrive sur `/fr/ski` depuis Google ou depuis un lien Airbnb, pas par
l'accueil, et on n'y apprenait ni le nombre de couchages, ni le kit linge, ni les 50
marches. Le contenu partagé se paie en duplication SEO — c'est assumé, et compensé par
des `<title>`, descriptions et H1 distincts, des canonical propres à chaque page, un haut
de page unique, et le **JSON-LD du logement déclaré sur la seule page d'accueil** (une
seule entité pour un seul logement — ne pas le dupliquer sur les pages de saison ; voir
« Avis » pour son double type).

Corollaire : les ancres de navigation visent la **page courante**. `anchorBase(pathname,
locale)` (`lib/anchors.ts`) rend `/fr/ski#appartement` depuis `/fr/ski`, et retombe sur
`/fr#appartement` depuis une page qui ne porte pas ces sections (guide, mentions légales).
Utilisé par le `Header` **et** par les deux boutons du `Hero` — sans quoi un clic sur
« L'appartement » éjecterait le visiteur de la saison qu'il consultait.

## Le mécanisme de saison

La saison n'est pas un état client mais une **donnée de route**. Trois pièces :

1. `currentSeason()` dans `lib/seasons.ts` — quelle saison mettre en avant sur
   l'accueil. Bascule très en avance sur la saison réelle (**août → avril = ski**)
   parce qu'on vend un séjour plusieurs mois avant qu'il ait lieu : dès août l'été
   est joué et ce sont les réservations de ski qui se décident.
   `FEATURED_SEASON_OVERRIDE` force la saison quand la réalité commerciale ne suit
   pas le calendrier (saison complète en avance, ouverture décalée).
2. L'attribut `data-season` posé sur le conteneur de page.
3. Trois variables CSS (`--site-accent*`) redéfinies par `[data-season]` dans
   `app/globals.css`. Toutes les utilitaires `*-accent` du sous-arbre suivent — c'est
   `@sejour/socle/ui/theme.css` qui les mappe, en `@theme inline` pour que la valeur
   reste un `var()` et non une couleur figée à la compilation.

Conséquence : changer la couleur d'une saison = éditer un bloc CSS, pas les composants.
Le header et le footer restent en bleu alpin (`primary`), volontairement hors saison.

## Contenu

| Fichier | Rôle |
|---------|------|
| `lib/property.ts` | **Faits** : adresse, altitude, surface, couchages, distances, accès, contact. Identiques dans toutes les langues, corrigés à un seul endroit. |
| `lib/i18n/dictionaries/{fr,en}.ts` | **Textes** : tout ce qui se traduit, y compris les métadonnées SEO par page. |
| `lib/seasons.ts` | Saisons, slugs, dates d'ouverture du domaine. |
| `lib/seo.ts` | Compose `@sejour/socle/lib/seo` (`alternatesFor`, `hreflangMap`, `openGraphLocales`, `articleJsonLd`) et déclare les chemins du site. `apartmentJsonLd` reste ici : il décrit **ce bien**. |
| `lib/og-image.ts` | `ogImage(locale, season?)` : image de partage par défaut (photo d'en-tête de la saison, repli sur la première de la visite, alt en 5 langues). Le layout n'en déclare pas : toute page qui pose son bloc `openGraph` sans image propre doit l'appeler (fusion en surface de Next). Figée à la saison du build. |
| `lib/legal.ts` | Identité de l'éditeur — **SCI JUARISAL**, distincte de l'entreprise individuelle de Barbusse. |
| `data/reviews.json` | Avis Airbnb + note de synthèse. |
| `data/guidebook-airbnb.md` | **Matière première du guide** — le guidebook Airbnb de l'hôte, aspiré et converti. Pas lu par le code. |

## Distances

L'hiver, tout est réuni au **front de neige à 250 m** : départ des pistes, commerces,
ESF et club Piou-Piou. C'est modélisé par une entrée unique avec un champ `includes`
(`DISTANCES.hiver`) plutôt que quatre entrées à 250 m, qui laisseraient croire à quatre
lieux distincts. L'été, les trois distances sont réellement différentes.

Le **plan des pistes** est collé au bandeau de distances : il montre ce que le chiffre
affirme. Il est **agrandissable** (`ZoomableFigure`), en deux paliers — ajusté à l'écran,
puis taille réelle dans un cadre qui défile. Dans sa colonne, un plan de 1920 px de large
rend les noms de pistes illisibles, et le premier palier n'y suffit pas sur un téléphone.
Composant distinct de la visionneuse de `PhotoGallery`, qui parcourt une série avec
compteur et flèches là où il n'y a ici qu'une image à regarder de près.

## La section « activités » des pages de saison

Cinq encarts l'hiver, quatre l'été, appariés à leurs photos par position (voir « Photos »).

L'hiver, le **premier prend toute la largeur** — c'est le domaine skiable, ce que vient
chercher le visiteur — avec sa photo à gauche et, sous le texte, les chiffres de la
station en pastilles. Ce qui déclenche cette mise en vedette est la présence de
`resortFacts` dans le dictionnaire de la saison : l'été, aucune activité ne l'emporte sur
les autres, les quatre restent à égalité.

Le compte n'est pas arbitraire : l'encart en vedette occupe une ligne entière, et les
suivants remplissent une grille à deux colonnes. Un nombre impair d'encarts derrière
la vedette laisse une case vide en bas de grille — d'où cinq activités l'hiver (1 + 4) et
quatre l'été (2 × 2).

Les chiffres viennent de `RESORT` (`property.ts`) et n'apparaissent **qu'une fois** sur la
page, dans ces pastilles. Le dictionnaire ne porte que les mots (`pistes`, `remontées`,
`enneigeurs`) ; les milliers sont formatés selon la langue (« 1 500 » / « 1,500 »).
Auparavant *40 km / 13 remontées / 1 500-2 060 m* était écrit trois fois — intro, points
forts, activités — et les encarts qui répétaient un chiffre déjà donné n'avaient plus rien
à dire.

Le titre de la section est `activitiesTitle`, et non `heading` : ce dernier est déjà le H1
du hero, quelques centaines de pixels plus haut.

Le lien d'un encart est soit un **prestataire** (URL dans `PROPERTY.links`, nouvel onglet),
soit un **article du guide** (`internal: true`, `<Link>` préchargé, href préfixé par la
langue comme dans le corps des articles). Les liens vers le guide sont ce qui permet à un
encart de rester court sans être creux.

La section se ferme sur un **renvoi au guide** (`activitiesMore` : `text` + `label`, lien
construit vers `/{locale}/guide` par le composant). Il existe parce que la liste s'arrête
volontairement à quatre ou cinq encarts : sans lui, la grille se terminait sur rien alors
que 17 articles détaillent les mêmes activités. Les activités citées dans le texte doivent
correspondre à des articles qui existent réellement dans `BLOG_POSTS`.

## Distinctions

Côté Airbnb, deux distinctions différentes affichées côte à côte par
`AirbnbDistinctions` : **Superhôte** récompense l'hôte, **Coup de cœur voyageurs**
récompense le logement. Elles restent deux cartes séparées — fondues en un seul
bandeau, la seconde passerait pour une reformulation de la première. Textes dans
`superhost` et `guestFavourite` des dictionnaires i18n.

`AWARDS` dans `lib/property.ts` — Traveller Review Awards Booking.com : 8,8/10 en 2026,
9,1/10 en 2025, décernés à « Appart - Chalet du Hameau des Aiguilles » (le nom de
l'annonce Booking diffère de celui du site).

Les certificats officiels sont de grands aplats bleus avec le texte incrusté. Le
composant `Awards` les **reconstruit** aux couleurs du site plutôt que de les afficher
tels quels : le texte devient traduisible et lisible par un lecteur d'écran, et net à
toute taille — le visuel 2025 fourni ne fait que 305 px de côté. Les fichiers d'origine
restent dans `public/images/awards/` pour un usage hors site.

Le kit de communication complet de Booking (stories Instagram, PDF, GIF de signature)
est dans `booking-2026-awards/` à la racine, **hors versionnement** : il n'a pas sa
place dans un dépôt web.

## HomeExchange

Présenté dans le bloc « Et hors saison ? » de l'accueil, là où la question se pose pour
le visiteur qui envisage avril ou octobre. Deux liens dans `PROPERTY.links` : la page du
logement et le lien de parrainage (`alexandre-07e4b`, 250 GuestPoints pour chaque
partie). La contrepartie du parrainage est **annoncée sous le bouton** — un lien de
parrainage qui ne dit pas son nom se retourne contre celui qui le pose.

Logo officiel dans `public/brand/homeexchange.svg`, servi en `unoptimized` : c'est un
SVG statique, l'optimiseur d'images de Next n'a rien à y gagner et le laisser passer
demanderait d'activer `dangerouslyAllowSVG`.

## Avis

`data/reviews.json` contient la note de synthèse (4,96 / 49 avis, Coup de cœur voyageurs)
et les 49 avis relevés le 2026-08-06. La note de synthèse alimente le `aggregateRating`
schema.org de la page d'accueil.

Ce `aggregateRating` impose le **double type** `["Apartment", "LodgingBusiness"]` sur le
bloc JSON-LD (`lib/seo.ts`). Google n'accepte la note que sur une liste fermée de types,
dont `LocalBusiness` — dont `LodgingBusiness` hérite ; `Apartment` n'en fait pas partie.
Avec `Apartment` seul, la Search Console rejetait l'élément entier (« type d'objet non
valide pour le champ `<parent_node>` », 2026-09-03) et il ne pouvait plus prétendre à
aucun résultat enrichi. Les deux vont donc de pair : retirer `LodgingBusiness` oblige à
retirer `aggregateRating`.

À savoir tout de même : Google ignore les avis *auto-hébergés* d'une entreprise sur
elle-même pour l'affichage des étoiles. Le balisage est désormais valide, mais les
étoiles ne sont pas garanties pour autant — la valeur du bloc est d'abord d'être lisible
par les autres moteurs et agrégateurs.

Le bloc porte aussi, depuis le 2026-12-06, `geo` (`PROPERTY.geo`, 5 décimales : le chemin
du Châtel n'a pas de numéro), `checkinTime` / `checkoutTime` (`PROPERTY.hours`, 16 h / 10 h)
et `petsAllowed: false`, ainsi que quatre équipements de plus : vue sur les Aiguilles d'Arves,
raclette et fondue, arrivée autonome (boîte à clés), kit bébé **sur demande**. Chacun doit
figurer dans `llms.txt` ; **jamais de Wi-Fi**. Le lien avec la fiche Google Business Profile
de l'hôte (« Chalet du Hameau des Aiguilles ») passe par `alternateName`
(`PROPERTY.businessProfileName`) et `hasMap` (`PROPERTY.links.googleMaps`) : on ne recopie pas
un nom dans l'autre, Google interdisant les mots-clés dans le nom d'une fiche. `sameAs` liste
les annonces Airbnb (`rooms/12328987`) et Booking.com (`PROPERTY.links`). `priceRange: "€€"`
(choisi par l'hôte le 2026-12-06 : un symbole plutôt qu'une fourchette, que la grille rendrait
vite fausse) et `knowsLanguage: ["fr", "en"]` (section « Votre hôte »). Pas de `makesOffer` : la
page Tarifs porte déjà l'`AggregateOffer` des prix réels. `@id` `${SITE_URL}/#lodging`, le même
sur les cinq langues (une seule entité, comme Barbusse). `occupancy` sans `minValue` : on accueille
dès une personne, `capacity.min` (4) n'est qu'un effectif conseillé. La note vient d'avis Airbnb :
les consignes Google déconseillent de baliser des avis repris d'autres sites (risque théorique
d'action manuelle sur les données structurées), **risque assumé par l'hôte le 2026-12-06**.

**`VacationRental` écarté (décision du 2026-12-06).** Une suggestion de l'IA de Google
proposait ce type. Le balisage `VacationRental` de Google est réservé aux sites reliés à un
responsable de compte technique Google et à Hotel Center : pour nous, il n'activerait rien.
Il ferait en revanche contrôler par la Search Console des champs obligatoires (8 photos
typées, `identifier`, avis datés du séjour en France), d'où des avertissements sans aucun
gain. Le double type `["Apartment", "LodgingBusiness"]` reste.

Chaque avis porte une **`period`** — `hiver` (déc-mars), `ete` (juil-août) ou
`hors-saison` — à ne pas confondre avec `Season`, qui ne connaît que deux valeurs parce
qu'il n'existe que deux pages de saison. Un séjour hors saison décrit une expérience
différente (remontées fermées, commerces au ralenti) et mérite d'être identifié plutôt
que rangé d'office dans l'une des deux saisons.

Le filtre à quatre entrées (Tous / Saison ski / Saison été / Hors saison), avec ses
compteurs, est affiché sur **toutes** les pages. La prop `season` de `<Reviews>` ne
filtre pas : elle fixe seulement la sélection de départ — `hiver` sur `/ski`, `ete` sur
`/ete`, `all` sur l'accueil. Le visiteur reste libre de consulter les autres périodes.

**Pour rafraîchir : la commande `/avis`** (`.claude/commands/avis.md`), qui enchaîne la
synchro, la relecture des avis nouveaux, le contrôle du diff et le déploiement. Le script seul
s'appelle `npm run sync-reviews` (`-- --dry-run` pour ne rien écrire).

Beds24 relaie l'API `listing_reviews` d'Airbnb sur `GET /channels/airbnb/reviews?roomId=…`
— endpoint marqué « Beta », scope `read:channels`, que le token d'écriture porte déjà. On y
trouve tout ce que le fichier affiche : note globale, texte public, les six notes de
catégorie, la réponse de l'hôte, et le code de réservation. **Sauf le prénom du voyageur**,
qu'Airbnb ne donne que sous forme de `reviewer_id` opaque. Le script le récupère en joignant
`reservation_confirmation_code` à la réservation Beds24 — ce qui ne marche que pour les
séjours passés par Beds24, donc à partir d'août 2026. Avant cela, il laisse `name` vide et
le signale : c'est le seul champ à compléter à la main.

Le script **ajoute, il ne réécrit pas**. Un avis déjà présent est laissé intact — ses fautes
de frappe ont été corrigées, sa date et sa période vérifiées, et l'API renvoie le texte brut.
Un avis qu'Airbnb ne renvoie plus est signalé mais jamais supprimé. Seul `summary` est
recalculé : il est entièrement dérivable, à la virgule près (vérifié sur les 49 avis
d'origine), sauf `guestFavourite` qui n'est pas dans la réponse et reste manuel.

L'appariement entre le fichier et l'API se fait par **similarité de texte** (trigrammes de
Jaccard) et non par identifiant : le fichier est antérieur à cette intégration et ne porte
pas les `id` Airbnb. Sur les 49 avis d'origine, l'appariement est complet et le pire score
vaut 0,86, pour un seuil à 0,35 — le seuil est bas exprès, un faux positif ferait rater un
avis nouveau en silence là où un faux négatif se voit dans le rapport.

Le flux SociableKit de Barbusse n'est **pas** utilisable ici — il est au niveau du compte
Airbnb et mélange les annonces sans champ permettant de les distinguer.

Règle : un chiffre ou une distance ne doit **jamais** être écrit dans un dictionnaire.
Il vit dans `property.ts` et le dictionnaire ne fournit que son libellé.

## Le guide (blog)

`/{locale}/guide` — 47 articles dans les cinq langues sur Albiez-Montrond et ses environs :
randonnées balisées, domaine skiable, loueurs, ESF, commerces, fromagerie coopérative, lac,
col du Mollard, refuge, activités d'été, plus les **articles d'événement** (Celti'Cimes, la
Marmotte, les grands cols) et une excursion à Turin. Soit 235 pages d'article.

**Liens vers les pages qui vendent** (2026-12-06, socle v4.1.0) : chaque article renvoie **au
moins une fois, au plus deux** dans son corps vers l'accueil (`/{l}`), la page de sa saison
(`/{l}/ski`, `/{l}/ete` et leurs slugs localisés) ou `#reserver` sur la page de sa saison —
jamais `#reserver` de l'accueil pour un article d'hiver ou d'été. **Le premier de ces liens va
dans le chapeau** (premier paragraphe), vers l'accueil `/{l}` ; le second dans la première
section (page de la saison ou son `#reserver`) : un lien vers l'accueil dès le début de
l'article, et pas seulement à la fin, aide le référencement (conseil de l'IA de Google relayé
par l'hôte, 2026-12-09 ; même règle à Barbusse). Les 38 articles antérieurs à la règle du
2026-12-06 n'ont pas été repris (le guide en compte 46, `lib/blog/posts.ts`). Le lien porte sur un groupe
nominal (« l'appartement », « notre appartement », « Loger au Mollard ») ou sur une courte
phrase de fin, avec des ancres **variées** : pas la même expression mot-clé sur 46 pages.
`tests/blog-links.test.ts` (`@sejour/socle/testing/blog-links`) l'impose et contrôle aussi
chaque `href` interne : article publié, page et ancre connues, préfixe de la langue du
fichier, jamais `/tarifs`, `/guide-arrivee`, `/sejour-longue-duree` ni `/residence`. Un nouvel article qui
oublie ce lien fait échouer `npm test`.

| Fichier | Rôle |
|---------|------|
| `lib/blog/posts.ts` | `BLOG_POSTS` — slug, date, `updated` (date du dernier changement réel du contenu, facultative), photo, saison, et les métadonnées par langue (titre, description, `metaDescription`, excerpt, keywords). `description` est le chapeau sous le H1 ; `metaDescription` (120–155 caractères, titre ≤ 65) sert à la balise meta, à l'Open Graph et aux JSON-LD `Article` et `Event` — `tests/blog-meta.test.ts` vérifie les longueurs. `updated` alimente le `lastmod` du sitemap (donc le renvoi à IndexNow/Bing) et `dateModified` : à poser à la main quand on modifie le contenu d'un article, jamais `new Date()`. Plus `relatedPosts()` et `splitImagePath()`. |
| `lib/blog/content/{fr,en,de,es,it}/<slug>.tsx` | Le corps de l'article, en JSX presque nu. Les `<Link>` internes sont préfixés en dur par la langue du fichier — y compris les liens de saison, qui prennent le slug localisé (`/de/sommer`, `/es/verano`, `/it/estate`). |
| `app/[locale]/guide/page.tsx` | Index — résout les photos côté serveur et passe les cartes au filtre. |
| `components/public/GuideFilter.tsx` | Filtre de saison + grille de cartes (composant **client**). |
| `app/[locale]/guide/[slug]/page.tsx` | Article + JSON-LD + encart d'événement + encart de réservation + « À lire aussi ». |
| `lib/events.ts` | `EVENTS` — **le catalogue seul** : le type et les fonctions sont montés dans `@sejour/socle/lib/events` au Lot 5. |
| `@sejour/socle/components/EventBanner` | L'encart « prochaine édition » en tête d'un article d'événement. Monté au socle au Lot 5 ; `components/public/EventBanner.tsx` n'existe plus. |
| `lib/blog/ArticleImage.tsx` | Photo au fil d'un article (`<ArticleImage src="dossier/fichier.jpg" alt caption />`). Même traitement que les couvertures : dimensions relevées au build, aucun recadrage, figure absente si le fichier manque. |
| `.prose-article` (`@sejour/socle/ui/theme.css`) | Toute la typographie du corps d'article, plus la classe `.facts` des encadrés pratiques. Les couleurs viennent des `--site-prose-*` posés dans `app/globals.css`. |

**Le slug est commun aux cinq langues**, contrairement aux slugs de saison : un article
n'existe qu'à une seule adresse par langue, et les cinq se déclarent mutuellement en
`hreflang`. Cela évite de maintenir une table de correspondance pour du contenu qui n'a pas
d'équivalent « naturel » dans les autres langues.

Les composants d'article sont **importés paresseusement** dans `CONTENT` (`[slug]/page.tsx`) :
cent cinq imports en tête de fichier pour n'en rendre qu'un seul alourdiraient
chaque page. Les chemins doivent rester des **littéraux** — une expression
`content/${locale}/${slug}` ferait perdre au bundler son analyse statique, et c'est la
raison de la longueur de cette table. Un fichier créé sans son entrée dans `CONTENT` donne
un 404 silencieux (`CONTENT[slug]?.[locale]` → `notFound()`).

Les **liens vers les prestataires** (ESF, location de ski Sport 2000, accompagnateur en
montagne) vivent dans `PROPERTY.links`, jamais en dur dans un article : un partenaire qui
change d'URL se corrige à un seul endroit, et les cinq langues suivent.

La photo de couverture est désignée par `dossier/fichier.jpg` sous `public/images/` et
chargée par `getPhoto()` : ses dimensions réelles sont relevées au build, donc **aucune
couverture n'est recadrée** — la vignette prend le format de l'image, comme le reste du site.
Un préfixe `_` est accepté (`getPhoto` le charge, contrairement à `listPhotos`).

Le champ `season` d'un article pose `data-season` sur la carte et sur la page : l'accent
suit la saison, sans code conditionnel. `null` = valable toute l'année.

**Le filtre de l'index** (refonte du 2026-11-08) : un seul filtre, la **saison** — *Tous*
(par défaut), *Hiver*, *Été*, rendu par `FilterChips` du socle (v3.17.0). Les compteurs ne
comptent que les articles **de** la saison (30 / 10 / 12). Un article `season: null` reste
visible sous chaque saison, mais **après** ceux de la saison, avec une pastille **grise**
« Toute l'année » (`bg-secondary`) au lieu de l'accent ; un encart donne les deux nombres.
Avant, le bouton par défaut s'appelait « Toute l'année » comme cette pastille et les compteurs
(30 / 18 / 20) ne s'additionnaient pas : le guide avait l'air bogué.

**Le parcours en sections** : chaque article porte **un seul** `stage` (`lib/blog/stages.ts`,
module sans données pour le paquet client) — `reserver` (choisir Albiez et sa semaine),
`preparer` (ce qui se réserve ou s'organise avant de venir), `sur-place`. Le guide en fait
trois sections à ancre **fixe, jamais renommée** : `#reserver`, `#preparer`, `#sur-place`
(la confirmation Beds24 renvoie vers `#preparer`). Une section vide sous un filtre est
masquée. Une liste de valeurs est interdite : elle recréerait les doublons.

`?saison=hiver|ete` présélectionne la saison (lien des pages de saison, `SeasonBlock`) ; il
est lu dans un effet, sans `Suspense`, pour que **les 30 cartes restent dans le HTML
initial** (le filtre part sur « Tous ») : le filtrage ne coûte rien au référencement.

« À lire aussi » (`relatedPosts`) : même saison, puis toute l'année, puis l'autre saison ; à
saison égale, l'étape suivante du parcours d'abord.

**Ajouter un article** : une entrée dans `BLOG_POSTS` (cinq blocs de métadonnées, `season` et **`stage`**), cinq
fichiers dans `content/{fr,en,de,es,it}/`, une entrée de cinq lignes dans `CONTENT`. Le
sitemap et l'index suivent tout seuls. Avancer **article par article, les cinq langues d'un
coup** : les articles sont indépendants, et une entrée de `CONTENT` oubliée ne se voit pas.
S'il couvre un événement daté, ajouter aussi son entrée dans `EVENTS` et le champ `event` ;
si sa photo est empruntée, remplir `imageCredit`. Voir les deux sections ci-dessous.

### Les articles d'événement

Un article peut porter `event: "<clé>"`, qui pointe vers une entrée de `EVENTS`
(`lib/events.ts`). Il gagne alors deux choses : l'encart **« prochaine édition »** en tête
de page, et le nœud **`Event`** des données structurées.

```ts
export interface LocalEvent {
  key: string;        // la clé de jointure, jamais affichée
  name: string;       // le nom de l'organisateur, non traduit
  start: string;      // YYYY-MM-DD, inclus
  end: string;        // inclus ; égal à start pour un événement d'un jour
  commune: string;    // pour le JSON-LD et l'encart
  confirmed: boolean; // les dates sont-elles officielles ?
  url?: string;
}
```

**`confirmed` est la pièce maîtresse, et c'est un fait, pas un drapeau.** À `false`, les
dates du catalogue sont une projection calée sur le jour de semaine de l'édition
précédente : l'encart n'affiche alors que le mois (« Dates non encore publiées — juillet
2027 »), et **le JSON-LD `Event` n'est pas émis du tout**. On ne déclare pas une date
supposée à Google, qui l'afficherait comme un fait dans un résultat enrichi.

**La fraîcheur vient du catalogue, pas d'une horloge.** `EventBanner` est un composant
serveur, et aucune page de ce site ne déclare `revalidate` : les 105 pages du guide sont
générées une fois par déploiement. Une édition passée se **retire à la main** de `EVENTS`,
exactement comme `WINTER_OPENING` se met à jour chaque année. Le filtrage par date de
`nextEdition()` n'est qu'un filet, qui fait disparaître l'encart au déploiement suivant si
le ménage a été oublié. L'alternative — calculer la date chez le visiteur — sortirait
l'encart du HTML initial sur une page dont l'événement est le sujet.

**Le module a été extrait au Lot 5**, comme il était écrit pour l'être : le type
`LocalEvent` et les fonctions (`nextEdition`, `stayWindow`, `findEventByKey`,
`findEventOnDay`, `findEventForStay`, `eventJsonLd`) vivent dans `@sejour/socle/lib/events`,
et **seul le catalogue reste ici**. Les trois divergences d'Albiez ont été retenues telles
quelles, et Barbusse a migré : `key` comme clé de jointure plutôt que le nom, `confirmed`
plutôt qu'un « (à confirmer) » collé dans le nom, `commune` (optionnelle dans le socle).

`eventJsonLd` a quitté `lib/seo.ts` en même temps, et il rend désormais **`null`** quand
l'événement n'est pas confirmé : le test n'est plus à la charge de l'appelant, qui insérait
avant un `{event?.confirmed && …}` qu'il pouvait oublier. La page d'article ne fait plus que
poser le nœud quand on lui en rend un.

**Socle v3.2.0 (2026-09-13) : les champs que Google recommande.** La Search Console de
Barbusse réclamait `organizer`, `performer`, `offers`, `description` et `image` sur le nœud
`Event` ; Albiez l'émet par la même fonction. La page passe désormais un troisième argument
`{ description: loc.metaDescription, imageUrl }` (depuis le 11/12/2026 ; avant, `loc.description`) — la description de l'article dans la langue de
la page, la couverture en URL absolue. Le catalogue peut porter `organizer`, `performer` et
`tickets`, optionnels : seule la Marmotte, unique entrée confirmée, a son `organizer`
(Top Club France, déclaré à la FFC). Pas de `tickets` pour elle — les dossards partent en une
journée, et le nœud affirmerait « disponible ». Les autres entrées recevront leur organisateur
quand leurs dates seront officielles : tant que `confirmed` est `false`, rien n'est émis.

⚠️ Les dates non confirmées sont à reprendre auprès des organisateurs et de l'office de
tourisme d'Albiez (04 79 59 30 48) dès que les programmes sortent, au printemps.

### Crédit photo

`BlogPostMeta.imageCredit` rend une légende sous la couverture, avec deux liens : la page
source et le texte de la licence. Il est **obligatoire dès que l'image est sous licence à
attribution** (CC BY, CC BY-SA) — sans lui, l'usage est une violation de licence, pas une
négligence de mise en page.

Il est absent de la quasi-totalité des articles, et c'est normal : la règle reste nos
propres photos. Il ne sert que quand nous n'avons rien de nous à montrer — aujourd'hui le
pic de l'Étendard, la piazza San Carlo à Turin et la croix du col de la Croix de Fer, en
CC BY-SA depuis Wikimedia Commons.

`license` et `licenseUrl` sont **optionnels**, pour un second cas : la photo d'un
organisateur reprise avec son accord, quand il s'agit de son propre événement et que nous
n'y étions pas. La légende ne nomme alors que l'auteur, avec le lien vers la publication
d'origine — il n'y a pas de texte de licence à citer. Exemple : le
cross triathlon des Aiguilles d'Arves, photo Albiez Animation (post Facebook de
l'organisateur). Un visuel d'organisateur reste l'exception, jamais la solution de
facilité : pas d'affiche, pas de visuel de presse, et l'accord de l'auteur avant de
publier.

**Exception décidée par l'hôte (2026-12-06)** : la couverture de « Venir à Albiez-Montrond »
est une photo de la nouvelle gare de Saint-Jean-de-Maurienne-Arvan prise sur le site
d'Altibus, créditée « Altibus » sans accord écrit préalable, parce que l'article promeut leur
ligne S33. Une photo de l'hôte la remplacera dès qu'il en aura une. Ce n'est pas un
précédent : la règle ci-dessus vaut toujours pour les autres visuels.

`react/no-unescaped-entities` est **désactivé sur `lib/blog/content/**`** (voir
`eslint.config.mjs`) : la règle vise les `>` et `}` tapés par accident, et sur de la prose
française, espagnole ou italienne elle ne signale que des apostrophes et des guillemets
légitimes.

## Séjour longue durée (page discrète, mais indexée)

`/{locale}/sejour-longue-duree` — une page d'atterrissage qui vise les **salariés du
chantier Lyon-Turin** et les déplacements professionnels longs, sur les périodes creuses.

Ne pas confondre avec le guide d'arrivée ci-dessous : celui-là est `noindex` et absent du
sitemap, celle-ci est **indexable et au sitemap**. Ce qui la rend discrète n'est pas une
balise, c'est l'absence de lien : ni dans le header, ni dans le footer, ni dans l'index du
guide. Un moteur la trouve par le sitemap, un visiteur en la cherchant — pas en se
promenant sur le site.

**C'est un arbitrage commercial, pas un détail technique.** Le propriétaire ne veut pas
qu'un vacancier venu chercher du ski tombe sur une page qui parle de chantier : ça
dévalorise le bien et contredit tout le reste du site. D'où l'absence de lien entrant, et
d'où l'abandon de l'article de guide compagnon qui figurait dans le plan initial — il
serait apparu en vignette dans la grille du guide, exactement devant le lecteur qu'on ne
veut pas refroidir. Le chantier est nommé dans le corps et la meta description parce que
c'est la requête, nulle part ailleurs.

**Liens à sens unique (décision de l'hôte, 12/12).** La page peut renvoyer vers des
articles du guide (`laundryText`/`laundryLink` → `laverie-albiez`), jamais l'inverse, et
aucun article ne reprend son public (ouvriers, chantier, « travail dans la vallée ») : la
phrase « on lance une machine en rentrant du chantier » vit dans le dictionnaire `longStay`,
pas dans l'article laverie, écrit pour les vacanciers été comme hiver.

Le slug est **commun aux cinq langues**, comme `/guide` : la requête visée est française,
le chantier et la plateforme de mise en relation le sont aussi, et traduire l'adresse ne
ferait gagner aucun mot-clé. Chemin dans `longStayPath()` (`lib/seo.ts`).

Le contenu vit dans le bloc `longStay` des cinq dictionnaires (`LongStayContent`), et
**aucune date ni aucun chiffre n'y est écrit** : les dates d'ouverture du domaine viennent
de `WINTER_OPENING` via `formatPeriode()`, le trajet vers la vallée de
`PROPERTY.valleyCommute`. Les périodes proposées se déduisent donc toutes seules quand la
saison change.

Le `<h1>` est écrit dans la page plutôt que délégué à `SectionTitle`, qui rend un `<h2>` :
c'est le titre de la page, et elle est indexable.

**Deux boutons, dans cet ordre : le calendrier, puis le devis.** Le direct d'abord parce
qu'il évite la commission ; le courriel ensuite parce que la majorité de ces réservations
viennent d'une agence ou d'un service voyages qui a besoin d'un devis puis d'une facture au
nom de l'entreprise — ce qu'un calendrier ne sait pas produire. D'où aussi le bloc
`servicesItems` : linge fourni, ménage et changement des draps tous les quinze jours,
facture, paiement par carte ou virement, logement non-fumeur. Ce ne sont pas les conditions
de la location saisonnière, où le linge est une option payante.

⚠️ **La page ne chiffre rien, et ne doit pas.** Deux raisons distinctes.

D'abord les prix : ils viennent de **Beyond Pricing**, en tarification dynamique par-dessus
un minimum. Écrire un prix dans une page le figerait, et il serait faux dès le premier pont
de mai. La page ne promet donc pas non plus « le tarif le plus bas » — mesuré sur un séjour
réel de 31 nuits en septembre 2026, le direct ne rapportait que 3 à 4 % de plus que
Booking, parce que la **majoration de canal** appliquée à Booking (environ +12 % sur le prix
d'hébergement) absorbe presque toute sa commission de 18,4 %. Cette majoration est un
réglage Beds24 fixe, indépendant de la tarification dynamique.

Ensuite le cadre : la forme du contrat d'un séjour de plusieurs semaines — bail mobilité ou
location meublée de courte durée —, la taxe de séjour et le régime LMNP côté SCI n'ont pas
été tranchés. Ne rien promettre de chiffré avant cet arbitrage.

⚠️ **Pas de remise de longue durée.** La grille est plate : une nuit d'un séjour d'un mois
coûte le même prix qu'une nuit d'une semaine. C'est un choix assumé du propriétaire — la
location longue n'est pas son métier — et non un oubli de configuration.

## La résidence (`/{locale}/residence`, page discrète, mais indexée)

Page « La résidence Le Hameau des Aiguilles », créée le 2026-12-07 sur le modèle de
`/sejour-longue-duree` : **hors navigation et hors index du guide, mais au sitemap et
indexable**. Elle répond à la requête « Hameau des Aiguilles » et corrige ce que d'anciens
annuaires (et l'aperçu IA de Google, constaté le 06/12) répètent encore : Mona Lisa et Maeva
comme gestionnaires, la piscine comme ouverte. Visiteurs et moteurs voient la même page (pas
de contenu réservé aux robots).

- **Seule page du site où VVF et Maeva sont nommés** (décision de l'hôte, 07/12). Partout
  ailleurs, y compris dans `llms.txt`, la règle « jamais VVF » tient : la ligne « La résidence
  aujourd'hui » de `llms.txt` renvoie vers la page sans nommer VVF.
- **Faits donnés par l'hôte, ne pas les « arrondir » autrement :** 24 chalets typiques, 165
  appartements **tous à des particuliers** ; environ 70 propriétaires en ont confié la gestion
  à VVF (nom commercial : « Résidence Albiez-Montrond Maurienne ») — VVF ne possède rien ; les
  autres louent sur Airbnb ou Booking, en direct, ou ne louent pas. Mona Lisa et Maeva ne gèrent
  plus rien, on ne peut plus réserver par eux. La piscine est **hors service** depuis plusieurs
  années (plus aux normes, aucuns travaux prévus) — jamais « en rénovation » (corrigé le même
  jour dans le guide d'arrivée). Commerces à 250 m, comme partout sur le site.
- La section « Notre appartement » liste ses atouts (vue, tout à pied, couchages, cuisine,
  casier à skis, kit bébé) : chacun figure dans `llms.txt`, jamais de Wi-Fi.
- Photo d'en-tête : `hiver/exterieur/02-residence-le-hameau-des-aiguilles.jpg` (choix de l'hôte).
- Contenu dans le bloc `residence` des cinq dictionnaires (`ResidenceContent`), chemin
  `residencePath()` (`lib/seo.ts`), entrée de sitemap, page contrôlée par `tests/deploy/site.ts`
  et exigée dans `llms.txt`. Les articles du guide n'y renvoient **pas** : elle est dans la
  liste `forbidden` de `tests/blog-links.test.ts`, comme `/sejour-longue-duree`.

## Tarifs (`/xx/tarifs`, page discrète, socle v3.27.0)

La page affiche le **prix exact des semaines à venir**, en HTML lisible sans JavaScript.

Origine : lors des tests du 19/11/2026, ChatGPT et Gemini trouvaient bien le site, mais répondaient « tarif non publié ». Ils ne lisent ni le calendrier (JavaScript), ni `llms.txt`, ni l'API de devis. Plan : `curried-mapping-stallman` (plan de la session) (lot 1).

- **Architecture : le calcul ne passe jamais par une page visitée.**
  - Le cron `app/api/cron/price-grid` tourne **toutes les 6 h via cron-job.org**, avec `Authorization: Bearer $CRON_SECRET` et `maxDuration = 60` (ancien plafond Hobby, gardé : équipe Vercel en Pro depuis le 02/12/2026, c'est cron-job.org qui coupe à 30 s ; voir la fiche ci-dessous).
  - Il calcule la grille (`computePriceGrid`, `lib/tarifs.ts`), puis la range dans Upstash sous `albiez:price-grid`, au format `{ grid, generatedAt, composition }`, via `@sejour/socle/lib/price-grid-job`.
  - Si le calcul échoue :
    - **la grille précédente reste** en place ;
    - les essais sont suspendus 15 min ;
    - une alerte ntfy part au 2e relevé KO, n'est jamais répétée, et le retour à la normale est signalé en priorité 1.
  - `?dry=1` rend la grille et le nombre d'appels, sans rien écrire.
- **La page se contente de lire Upstash** (`revalidate = 300`). C'est la seule page du site qui déclare un `revalidate`, et ce choix est assumé : une grille neuve paraît au plus 5 minutes après son calcul, et aucune lecture Beds24 n'est faite au build.
  - Rien de rangé, ou autre composition : la page renvoie au calendrier, sans jamais d'erreur.
  - Grille de plus de 24 h : les lignes passées sont retirées, et le JSON-LD n'est pas émis.
- **Fiche cron-job.org** : toutes les 6 h (:03 à 0, 6, 12 et 18 h, heure de Paris, depuis le 01/12/2026 ; toutes
  les 20 min du 21/11 au 30/11, ce qui a mené le quota de CPU actif Vercel des deux sites à 97 % : pas encore de
  réservation directe, la fraîcheur passe après la sobriété), en-tête `Authorization: Bearer <CRON_SECRET>`, **délai de
  30 s** (valeur par défaut de cron-job.org) — d'où `timeBudgetMs` ≈ 18 s (22 s jusqu'au 21/11/2026, passages de 24-26 s mesurés) : le calcul s'arrête avant,
  la grille de travail est rangée à chaque passage, la grille servie remplacée une fois complète (socle v3.37.0) ; elle se complète en 2 ou 3 passages
  (`incomplete`). Au 3e `incomplete` de suite, ou sans succès depuis 24 h, c'est un relevé KO
  (`stalled`, alerte au 2e). Un verrou (`…:lock`, 90 s) empêche deux calculs simultanés.
- **Après un déploiement** : appeler le cron à la main, **à répétition, jusqu'à `"outcome":"stored"`**
  (`curl -H "Authorization: Bearer $CRON_SECRET" https://…/api/cron/price-grid`).
- **Lecture** : `getPriceGrid` passe par `unstable_cache` (5 min, tag `price-grid`) — le client
  Upstash lit en `no-store`, ce qui rendrait la page dynamique ; ainsi elle reste en ISR. Elle vérifie
  aussi `PRIX_PUBLICS` à la lecture (couper agit tout de suite) et ignore une grille de plus de 7 jours.
- **Composition versionnée** (`PRICE_GRID_COMPOSITION`) : à changer dès que les semaines ou les groupes changent. Après un tel déploiement, **appeler le cron à la main**.
- **Semaines affichées** : saisons d'hiver (`HIVERS`) et étés (`eteDeLAnnee`), en **séjours enchaînés d'au moins 7 nuits** (`chainedStays`).
  - Chaque semaine part de la première arrivée que Beds24 autorise.
  - **Aucune règle de calendrier n'est écrite dans le code** (voir « Rotation du samedi ») : la grille suit Beds24.
  - **Les semaines prises sont affichées « Réservé »** (demande de l'hôte du 20/11/2026, socle v3.28.0) : `chainedStays` suit les règles Beds24 (arrivées, départs, minima) sans tenir compte de l'occupation, puis `buildPriceGrid` résout chaque semaine. Une semaine en partie prise donne le plus long séjour libre qui respecte les règles, sinon « Réservé ». Au-delà de la dernière nuit libre lue (vente pas encore ouverte), aucune ligne : la page le dit.
  - Composition `albiez-v2` : appeler le cron à la main après le déploiement.
- **Lecture des disponibilités** :
  - une plage par saison, lue en 2 appels (`disponibilites`, puis `contraintes`), jamais mois par mois en parallèle ;
  - prix demandés un par un, sans cache (`fetchRoomPrice` sans `revalidate`), espacés de 400 ms (403 en rafale ; 30/30 acceptés à 250 ms le 20/11), les plus vieux d'abord (voir ci-dessous).
  - ⚠️ **Grille renouvelée par âge (socle v3.37.0, depuis le 20/11/2026)** : plus aucun cache de Next pour les prix de la grille (`fetchRoomPrice(req)` sans `revalidate`). Chaque cellule porte `pricedAt` ; à chaque passage du cron (`incremental: true`), les cellules jamais demandées puis les plus vieilles sont redemandées (pause 400 ms, ~25 prix par passage de 18 s, ~66 cellules à Albiez, 3 passages à froid, cycle complet en 2 à 4 h). La grille de travail est rangée sous `…:price-grid:work` à chaque passage, même partielle ; la grille servie n'est remplacée que complète. La page affiche « Prix relevés entre le … et le … » (`readPriceGrid().priced`, prop `priced` de `PriceGrid`), et le cron appelle `revalidateTag("price-grid", { expire: 0 })` chaque fois que la grille **servie** est remplacée (jamais pour la seule grille de travail). Alerte : grille incomplète 6 fois de suite, ou plus vieux prix > 24 h. Pare-feu « Limite API IA » : réponse **429** (plus 403) depuis le 20/11, annoncée dans `llms.txt`.
- **Colonnes** : 4, 5 et 6 voyageurs, réunies quand le prix est le même (« Jusqu'à 4 personnes »).
  - Le linge n'entre **jamais** dans le total.
  - Formulation : « ménage et taxe de séjour compris, linge en option ». Jamais « tout compris », jamais de pourcentage.
- **Interrupteur** : `PRIX_PUBLICS=off` (ou `0`, `false`) sur Vercel coupe tous les prix au calcul suivant.
- **Liens** : page publique mais **discrète** (décision de l'hôte). Elle est liée depuis :
  - le pied de page ;
  - le bloc de réservation (accueil et pages de saison) ;
  - la page Conditions ;
  - `llms.txt` ;
  - le sitemap (`weekly`).

  Elle n'apparaît **pas dans le menu**. Chaque prix mène au calendrier pré-rempli (`rel="nofollow"`).
- **JSON-LD** : un `AggregateOffer`.
- **Textes** : `app/(site)/[locale]/tarifs/content.ts`, longueurs vérifiées par `tests/tarifs-content.test.ts`.

## Guide d'arrivée (page cachée)

`/{locale}/guide-arrivee` — l'itinéraire en photos, du col du Mollard à la boîte à clés.
Destiné aux voyageurs qui ont réservé ; son adresse leur est communiquée avec la réservation.

« Caché » veut dire trois choses, toutes nécessaires : `robots: { index: false, follow: false }`,
absence du sitemap, absence du header et du footer. La page n'est **pas** listée dans
`robots.txt` — un `Disallow` publierait justement l'adresse qu'on veut garder discrète.
Rien n'empêche qui que ce soit d'y accéder : il n'y a **aucun secret sur la page**, le code
de la boîte à clés est transmis par message et ne doit jamais y être écrit.

Conçue pour être lue sur un téléphone, à l'arrêt au bord de la route : une seule colonne,
photos pleine largeur au format d'origine, cibles tactiles d'au moins 48 px, et les numéros
d'urgence composables d'un doigt (ligne entière cliquable).

| Fichier | Rôle |
|---------|------|
| `lib/arrival.ts` | Étapes (clé + nom de fichier photo), repères du tableau électrique, numéros d'urgence. |
| `lib/i18n/dictionaries/{fr,en,es,it,de}.ts` | Bloc `guide` — tous les textes. |
| `public/images/guide-arrivee/` | Photos numérotées `01-` à `09-`. |

Les étapes sont appariées à leur photo **par nom de fichier**, pas par position : une photo
d'itinéraire doit montrer exactement l'endroit décrit, et insérer une étape ne doit pas
décaler silencieusement toutes les suivantes. Le numéro affiché, lui, est la position dans
`ARRIVAL_STEPS`.

Les couleurs de `PANEL_MARKERS` reprennent les cadres dessinés sur la photo du tableau
électrique : en changer une impose de refaire l'annotation de l'image.

Trois valeurs de la page viennent de `property.ts` et non des dictionnaires — le nombre de
marches (`access.steps`), le numéro de la porte (`unit`), qui est aussi celui du casier
à skis, et la distance du Sherpa (l'entrée `shops` de `DISTANCES`), reprise par la section
café. Les dictionnaires ne portent que les mots : `stairsNote`, `unitNote` et
`coffeeSupplies` sont des fonctions qui reçoivent le chiffre, ce qui laisse aussi chaque
langue tourner sa phrase autour.

Le manuel de la maison couvre le tableau électrique, l'interrupteur caché des radiateurs,
**le tiroir de la table où sont les couverts** — la question la plus posée du séjour — et
**le café** : Nespresso à capsules, cafetière filtre et moka italienne, avec quelques
capsules fournies pour l'arrivée et le renvoi vers l'article des commerces pour la suite.
Ce renvoi est un lien **sous** le paragraphe, pas dans la phrase : découper une phrase
autour d'un lien ne survit pas à cinq langues. C'est la même convention que le renvoi au
guide sous les activités (`activitiesMore`).

## Photos

Déposer les fichiers dans `public/images/` — les galeries se construisent seules
(`lib/photos.ts`, lecture du dossier au build).

### Saison × espace

Une photo de galerie porte **deux** coordonnées : la saison (dossier parent) et l'espace
(sous-dossier) — `hiver/balcon/`, `commun/chambre/`. Les deux axes se composent au lieu
de se disputer un seul dossier, ce qui permet au balcon d'avoir ses photos d'été *et*
d'hiver regroupées sous un seul titre dans la galerie.

| Fichier | Rôle |
|---------|------|
| `lib/spaces.ts` | `SPACES` — les espaces **dans l'ordre de la visite**, sans dépendance (importé aussi par le typage i18n). |
| `lib/photos.ts` | `listSpaces(dir, locale)` lit les sous-dossiers ; `gallerySpaces(season, locale)` fusionne les trois dossiers espace par espace. |
| `lib/photo-alts.ts` | `PHOTO_ALTS` : texte alternatif de chaque photo affichée, dans les 5 langues (le nom de fichier n'est plus qu'un repli). Une photo ajoutée à une galerie sans ses 5 textes fait échouer `tests/photo-alts.test.ts`. |
| `lib/gallery.ts` | Rapproche les photos (système de fichiers) des titres et équipements (dictionnaires). Côté serveur : la galerie reçoit des groupes déjà traduits. |
| `spaces.list` (dictionnaires) | Titre et équipements de chaque espace, exhaustif sur `SPACES` — un espace sans libellé ne compile pas. |

L'ordre des espaces est celui de la visite, pas l'ordre alphabétique : il est donc écrit
dans `SPACES` et non déduit du système de fichiers. Créer un espace demande le dossier,
sa clé et ses libellés FR/EN.

Le critère de répartition entre `hiver/`, `ete/` et `commun/` n'est pas intérieur/extérieur
mais **est-ce que la saison se voit sur la photo**. Dans chaque espace, l'ordre reste
`[saison en cours, commun, autre saison]` : les photos de `commun/` n'ont jamais besoin
d'être dupliquées.

### La galerie a deux états

Repliée, elle montre **une vignette par espace** avec son nom et son nombre de photos :
on voit ce que contient le logement, balcon et extérieur compris, là où « les 8 premières
photos » les laissait hors champ. Dépliée, c'est la visite complète, chaque espace suivi
de ses équipements. La visionneuse, elle, parcourt les photos à plat dans l'ordre de la
visite — ouvrir « Balcon » puis continuer à la flèche déroule la suite.

Le **hero est découplé de cet ordre** : il est désigné par `espace/nom-de-fichier` dans
`HERO_PHOTOS` (`lib/property.ts`), avec repli sur la première photo de la visite. Changer
la tête de galerie n'impose donc pas de changer le hero, et réciproquement. Même forme
pour `SLEEPING_PHOTOS`, `LINEN_PHOTOS` et `BABY_KIT_PHOTO`.

`activites-hiver/` et `activites-ete/` illustrent les encarts « activités » des pages de
saison, appariés **par position** avec la liste `seasons.<saison>.activities` du
dictionnaire. Changer l'ordre des activités impose de renuméroter les fichiers, et il
faut **autant de photos numérotées que d'activités** : une activité sans photo devient un
bloc de texte au milieu d'une grille d'images. La quatrième photo d'hiver
(`04-soiree-albiez-c-show-…`) est une copie de la couverture de l'article correspondant —
`public/images/blog/` sert les articles, `activites-*/` sert les pages de saison, et les
deux dossiers restent indépendants.

Un fichier préfixé par `_` reste dans le dossier mais n'est pas publié : c'est le moyen
d'écarter une photo sans la supprimer. `getPhoto(dir, fileName)` permet malgré tout de
charger un fichier précis — c'est ainsi que les mosaïques des cartes de saison
(`_mosaique-hiver.jpg`, `_mosaique-ete.jpg`) sont utilisées sans polluer les galeries.

Voir `public/images/README.md`.

### Aucune photo n'est recadrée

`listPhotos()` relève les dimensions de chaque fichier au build (lecture de l'en-tête
via `image-size`) et expose `width`, `height` et `ratio`. Les composants s'en servent
pour que **le conteneur prenne le format de l'image**, jamais l'inverse :

- **Encarts d'activités** — `style={{ aspectRatio: photo.ratio }}`. La moitié de ces
  photos sont en 1:1 ; un cadre 16:9 leur coupait 44 % de la hauteur.
- **Galeries** — disposition en colonnes (`columns-2/3/4` + `break-inside-avoid`), chaque
  vignette en `h-auto w-full`. Les portraits et les carrés cohabitent sans recadrage.
- **Cartes de saison** — cadre carré imposé, mais `object-contain` : ce sont des
  mosaïques, un recadrage couperait dans les vignettes qui les composent.
- **Hero** — la photo prend son propre format, plafonné à `70vh` pour qu'il reste
  quelque chose de visible sous la bannière. `object-cover` ne recadre donc que sur
  les écrans très larges.

Ajouter une photo d'un format inhabituel ne demande donc aucun ajustement.

### Le hero ne pose pas de texte sur la photo

Le titre vit dans une carte blanche opaque qui chevauche le bas de l'image. La première
version assombrissait toute la photo pour faire passer du texte blanc par-dessus : la
photo devenait terne alors que c'est elle qui vend le logement. La carte règle les deux
problèmes — la photo garde ses couleurs, le texte a son propre fond et reste lisible
quelle que soit l'image placée derrière.

Conséquence pratique : **aucune contrainte de luminosité ou de zone calme** sur les
photos de couverture. Une photo très claire ou très chargée convient.

## À faire

- [x] **Audit du 09/12/2026** (corrections du 06 au 11/12/2026) : article du forfait saison au
      plein tarif après la fin de la prévente à −50 % (5 langues) ; faits publiés corrigés
      (chiens de traîneau à La Toussuire, Sybelles par La Chal, séjour longue durée sans
      chiffre non sourcé, guidebook Airbnb) ; SEO (meta description distincte du chapeau
      pour les 235 entrées du guide, date de modification réelle, textes alternatifs des
      photos en 5 langues) ; post-deploy (jeton Beds24 transmis en production seulement, fin
      des fausses alertes de quota) ; puis le 11/12 : cache partagé des jetons Beds24 dans
      Upstash, taux du devis IA sortis dans `PROPERTY.services`, tests sur réponses Beds24
      figées (`contraintes()`, `kitLingePris()`, `STAY_QUOTE.breakdown`), et ce fichier remis
      d'équerre (déploiement, crons, secrets, jetons, variables).
- [ ] **`ssoProtection`** — à remettre sur `all_except_custom_domains` maintenant que le
      domaine est en service (voir la section « Déploiement »).
- [x] **Google Search Console** — propriété de type **Domaine** validée le 2026-08-31 par
      enregistrement `TXT` à la racine (voir « Domaine »). Elle couvre l'apex, le `www` et
      tous les sous-domaines d'un coup, ce qu'une propriété « préfixe d'URL » n'aurait pas
      fait. **Ne pas ajouter de balise `google-site-verification`** dans le layout : la
      validation par DNS la rend inutile, contrairement à Barbusse qui en porte deux. Reste à
      soumettre `sitemap.xml` dans Indexation → Sitemaps (105 URLs, HTTP 200 vérifié).
- [ ] **Guide** — 47 articles en ligne dans les cinq langues. Restent à vérifier avant la
      haute saison : les horaires des commerces et du centre équestre, les horaires d'hiver
      de la navette S33 (non publiés au 06/12/2026, article « Venir à Albiez-Montrond »), et l'horaire exact de
      l'Albiez C'Show, qui changent chaque année — **et dans les cinq langues à la fois**.
      Dix articles ont une couverture dédiée dans `public/images/blog/` ; les sept autres
      empruntent encore au dossier `activites-*` (randonnées, ESF, domaine skiable, famille,
      lac, Aiguilles d'Arves, équitation). Chaque article a bien une couverture distincte —
      à remplacer au fil de l'eau par des visuels propres.
- [ ] **Relecture native DE / ES / IT** — les traductions sont écrites depuis le français.
      Le corps des articles et l'interface tiennent la route ; ce sont les `seo.title`,
      `seo.description` et `keywords` qui méritent l'œil d'un locuteur du marché avant la
      haute saison. C'est là que se joue le retour, et c'est là qu'une traduction correcte
      mais non idiomatique ne se voit pas.
- [ ] **Poids du bundle client** — `lib/i18n/context.tsx` importe statiquement **tous** les
      dictionnaires : chaque visiteur télécharge les cinq. On ne peut pas simplement passer
      `getDictionary(locale)` en prop depuis le serveur, le dictionnaire contenant
      24 fonctions de formatage, et une fonction ne traverse pas la frontière RSC. Le
      correctif propre (sortir les formateurs dans un module par langue, ne passer que les
      chaînes) touche une trentaine d'appels : à mesurer sur un rapport de bundle avant de
      s'y engager.
- [ ] **Carte Leaflet** — la section situation utilise pour l'instant un lien Google Maps.
- [ ] **Tarif du ménage** — 60 € est enregistré dans `PROPERTY.services.cleaningFee` mais
      n'est affiché nulle part. Ce n'est plus une attente : le tunnel Beds24 facture ce montant
      et son total de première page l'inclut désormais (« Total including obligatory »). À
      trancher — l'annoncer sur la vitrine renseigne le visiteur, mais affiche un frais avant
      qu'il ait vu un prix.

## Messages voyageurs (depuis le 2026-11-08, socle v3.18.0)

Les messages automatiques ne sont plus écrits dans Beds24 mais **dans ce dépôt** :
`lib/messages/templates.ts` (avant l'arrivée à J-7 10h, code de la boîte à clés le jour d'arrivée
à 8h, lendemain de l'arrivée à 9h, veille du départ à 14h), en cinq langues, vouvoiement, **signés
« Alexandre »** (décision de l'hôte du 2026-11-08 : Isabelle ne gère rien). Le moteur est celui du
socle (`@sejour/socle/lib/guest-messaging`, section v3.18.0 de son CLAUDE.md).
**La confirmation de réservation reste dans Beds24** (617008 et 625162, facture et lien de
paiement) : décision de l'hôte, à rouvrir après une saison.

- **Faire évoluer un texte** : modifier le français, reporter dans les quatre langues, incrémenter
  `version`. `tests/messages.test.ts` bloque toute langue manquante, variable oubliée, reste de
  syntaxe Beds24, numéro ou code écrit en dur. L'hôte relit l'aperçu dans **Dashboard → Messages**.
- **Envoi** : messagerie de la plateforme (Airbnb, Booking.com) par `POST /bookings/messages`,
  e-mail SMTP OVH pour une réservation directe (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`,
  `SMTP_PASS`, `SMTP_FROM`, `SMTP_BCC` — non posées au 2026-11-08 : sans elles, une réservation
  directe est « bloquée », jamais envoyée ailleurs). Canal non identifié : rien.
- **Registre** : `infoItems` `MSG_<ID>_PENDING` puis `MSG_<ID>` sur la réservation (jeton
  d'écriture), plus les messages de l'hôte reconnus dans les fils — c'est ce qui reprend
  l'historique des envois faits à la main. ⚠️ Une empreinte trop large fait passer un message
  pour envoyé : « code de la boite a clef » seul reconnaissait « je vous transmettrai le code…
  plus tard ».
- **Tout en réel (décision du 2026-12-13, plan relu par Fable)** : tous les modèles d'Albiez passent en
  `live` ; les 4 messages programmés Airbnb et les confirmations Beds24 617008 / 625162 sont coupés.
  La confirmation d'une **directe** attend que le paiement soit inscrit (`awaiting-payment`, 2 h
  au plus) et porte un récapitulatif `montantTotal` / `montantPaye` / `montantReste` lu dans la
  facture (`factureReservation`, voie `lecture`). Le « Avant l'arrivée » Airbnb est reconnu dans le fil
  (empreinte « malgres que nous soyons superhote »).
- **Alerte « message non envoyé »** (`undeliveredFindings`, socle v4.5.0) : manqué (après le passage en
  live, `albiez:messages:live-since` dans Upstash), jamais livrable, bloqué, code pas prêt le jour
  de l'arrivée, échec définitif, orphelin — une seule fois jusqu'à la fin du séjour, un seul ntfy
  par passage, cron seulement. Les échecs rejoués gardent la règle des deux relevés.
- **Modes** : `MESSAGES_MODES=avant-arrivee:test,code-boite:test,bien-installe:test,depart:test`
  — **ombre par défaut** (l'écran montre ce qui partirait, rien ne part) ; `MESSAGES_KILL_SWITCH=1`
  coupe tout. **`test`** (étape voulue par l'hôte avant de remplacer quoi que ce soit) : au moment
  où le message partirait, une copie part à `MESSAGES_TEST_TO`, à défaut à `SMTP_FROM`
  (`contact@albiez-aiguilles.fr`, transférée vers le Gmail de l'hôte), avec un bandeau « COPIE DE
  TEST » ; rien au voyageur. Trace `MSG_<ID>_TEST`, jamais lue comme un envoi. Dans l'écran, le
  bouton devient « M'envoyer une copie de test ».
- **Dernière minute** : réservée moins de 48 h avant le jour d'arrivée (`LATE_BOOKING_HOURS`), pas
  d'avant-arrivée ; le message du code reprend l'essentiel (linge selon le canal, pneus) dans son
  bloc `tardif`. Lendemain de l'arrivée (3 nuits minimum) et départ sont des messages de confort
  (`quietHours: 12`) : ils sautent si un autre message vient de partir. Albiez n'accepte pas les
  séjours d'une nuit (hôte, 2026-11-21) : le départ ne saute donc jamais à cause du code du matin
  (contrairement à Barbusse, où `quietHours` a été retiré du départ).
- **Réservations lointaines** : la lecture principale ne voit que les arrivées à 120 jours ; les
  réservations **créées depuis 3 jours** sont lues en plus (`reservationsCreeesDepuis`, filtre
  `bookingTimeFrom`, isolée : un échec n'arrête pas le passage) pour la confirmation. Une
  réservation lointaine apparaît 3 jours à l'écran, puis disparaît jusqu'à J-120.
- **Confirmation** (`confirmation`, à la réservation) : **en mode test seulement** depuis le
  2026-11-08 — la vraie reste dans Beds24 (617008 / 625162 : facture, lien de paiement). Le
  webhook Beds24 du sous-compte ([app/api/webhooks/beds24/route.ts](app/api/webhooks/beds24/route.ts),
  en-tête `x-webhook-secret` = `BEDS24_WEBHOOK_SECRET`) lance un passage dans la minute ; sans lui,
  le cron de 10 min suffit.
- **Lendemain de l'arrivée** : c'était un **message programmé dans Airbnb**, invisible de Beds24
  (aucune trace dans les fils). Au passage en `live`, **le couper dans Airbnb**, sinon les
  voyageurs Airbnb le reçoivent deux fois.
- **Cron** : `/api/cron/messages-voyageurs`, cron-job.org **toutes les 10 minutes**, Bearer
  `CRON_SECRET`. Plafond de 5 envois par passage, alerte ntfy sur échec ou blocage. Il ne lit
  rien tant qu'aucun modèle n'est en `live` ou en `test`.
- **Pneus et ski** : `pneus` suit la période légale (1er novembre – 31 mars, `overlapsTyreSeason`), `ski` les
  ouvertures du domaine (`HIVERS`). Un test échoue quand la fenêtre de 120 jours dépasse le dernier
  hiver connu : ajouter l'hiver suivant dans `lib/seasons.ts`.
- **Écran** : `/dashboard/messages` (admin) et le panneau « Messages au voyageur » dans la fiche
  d'un séjour du calendrier. Aperçu : tout masqué sauf `previewVisible` (le code ne l'est jamais).
- **Bascule** : un modèle à la fois — départ, lendemain de l'arrivée (couper le message programmé
  Airbnb), puis avant-arrivée, puis code. Au même moment, l'hôte
  **arrête d'envoyer à la main** le code et les consignes de départ, sinon le voyageur les reçoit
  deux fois (les envois manuels sont reconnus dans le fil, mais seulement s'ils partent avant).
  Alertes (socle v4.2.0, `lib/messages/alerts.ts`, mémoire `albiez:alert:messages` dans Upstash) :
  plafond dépassé et échecs **rejoués** (`reload`, `ready`, `reserve`, `record`) au **2e passage
  du cron de suite**, jamais répétés, retour en priorité 1 ; échecs **après la trace** (jamais
  rejoués : `send`, `confirm`, `recheck`, `ledger-unreadable`, motif inconnu) tout de suite, une
  fois, avec l'orphelin qu'ils deviennent sous la même clé ; blocages et orphelins une fois, puis
  au plus toutes les 6 h. Le webhook ne compte pas comme un relevé et n'alerte pas sur un passage.
  **Verrou** `albiez:lock:messages` commun au cron et au webhook : le second répond 200
  `{ ok: true, locked: true }`. Sans Upstash : pas de verrou, ancien comportement (échecs à
  chaque passage, blocages et orphelins au premier passage de chaque heure). Le webhook n'envoie
  plus de témoin « accepté » (retiré le 2026-12-11) ; un refus venu de Beds24 alerte une fois par
  24 h. Tests : `tests/messages-alerts.test.ts`.
- **Avant de passer un modèle en `live`** : SMTP vérifié par un envoi à soi-même, une réservation
  directe test ayant pris le kit linge (branche « kit inclus » jamais prouvée), liens chez
  Booking.com constatés côté voyageur.
