# MoriWords

**Comprends chaque mot de japonais, en français.**

MoriWords est une application d'apprentissage du japonais pensée pour les francophones. On colle une phrase japonaise : chaque mot est analysé et expliqué en français, puis devient une fiche de révision à répétition espacée.

🌐 **En ligne : [moriwords.com](https://moriwords.com)**

---

## Pourquoi

Presque toutes les bonnes ressources pour apprendre le japonais (dictionnaires, grammaire, outils de révision) sont en anglais. Pour un francophone débutant, cela revient à apprendre une langue à travers une autre. MoriWords fait tout le parcours en français : du texte réel jusqu'à la mémorisation.

## Fonctionnalités

**Analyser un texte**
- Découpage de la phrase en mots (kuromoji), avec lecture en hiragana, forme de base, catégorie grammaticale et niveau JLPT en couleur
- Sens de chaque mot dans son contexte et traduction de la phrase entière
- Import de sous-titres (`.srt`, `.vtt`, `.ass`) et textes proposés (dialogues, actualités simplifiées, extraits littéraires)

**Réviser**
- Decks personnels et decks officiels JLPT N5 à N1
- Répétition espacée (algorithme SM-2), série de jours, courbe des mots bien ancrés
- Phrases d'exemple par mot, traduction automatique des mots sans sens
- Export Anki

**Apprendre et s'entraîner**
- Parcours débutant (hiragana, katakana, premières phrases) et cours par niveau
- 79 points de grammaire, 27 formes de conjugaison avec conjugueur, plus de 2 000 fiches kanji avec ordre des traits
- Exercices de traduction corrigés et expliqués, entraînement ciblé sur les points faibles
- Examen blanc par niveau (paliers N5 à N1)
- Mini-jeux : shiritori, mots croisés, « Quel anime ? », répliques cultes

## Comment ça marche

```
texte japonais
   │
   ▼
tokenisation (kuromoji)  ──►  lecture, forme de base, niveau JLPT
   │
   ▼
sens en français  ──►  1. dictionnaire local (écrit à la main + sens JLPT pré-générés)
   │                   2. cache partagé (TranslationCache)
   │                   3. Claude, seulement si rien n'existe encore
   ▼
fiche de révision  ──►  SM-2  ──►  révision le jour où on allait l'oublier
```

**Coûts maîtrisés.** Chaque appel à Claude coûte de l'argent, donc tout ce qui est généré est mis en cache et réutilisé par tous les comptes : traductions, phrases d'exemple, corrections d'exercices. Les sens du vocabulaire JLPT N5 à N3 (environ 3 300 mots) ont été générés une seule fois et sont livrés avec l'appli. Les quiz et les mini-jeux ne font aucun appel. Des quotas par compte et un budget global protègent contre les abus.

## Stack technique

| Domaine | Outils |
|---|---|
| Application | Next.js 16 (App Router), React 19, TypeScript strict |
| Interface | Tailwind CSS 4, pensée mobile d'abord, installable (PWA) |
| Données | PostgreSQL (Neon en production), Prisma 7 |
| Authentification | Better Auth (e-mail et Google) |
| IA | Claude Haiku (Anthropic), réponses validées par des schémas Zod |
| Japonais | kuromoji (tokenisation), wanakana (kana ↔ romaji), hanzi-writer (tracé des kanji) |
| Tests | Vitest : tests unitaires et tests d'intégration sur une vraie base Postgres |
| Hébergement | Vercel (déploiement continu depuis `master`, cron quotidien, Analytics, Speed Insights) |

## Démarrer en local

**Prérequis :** Node.js 20 ou plus récent, et une base PostgreSQL (locale, Docker, ou un service comme Neon).

```bash
npm install
cp .env.example .env      # puis remplir les variables (voir ci-dessous)
npm run db:migrate        # crée les tables
npm run dev               # http://localhost:3000
```

### Variables d'environnement

| Variable | Rôle | Obligatoire |
|---|---|---|
| `DATABASE_URL` | Connexion PostgreSQL | oui |
| `BETTER_AUTH_SECRET` | Secret de signature des sessions | oui |
| `BETTER_AUTH_URL` | URL publique de l'appli (ex. `http://localhost:3000`) | oui |
| `ANTHROPIC_API_KEY` | Clé API Claude. Sans elle, l'appli tourne avec le dictionnaire local et les caches | non |
| `OWNER_EMAIL` | E-mail du compte propriétaire (accès à l'administration) | non |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Connexion avec Google | non |
| `RESEND_API_KEY`, `EMAIL_FROM` | Envoi d'e-mails (vérification, mot de passe oublié) | non |
| `TESTER_INVITE_CODES` | Codes d'invitation pour les testeurs | non |
| `CLAUDE_MAX_CALLS_PER_TESTER_PER_DAY` | Quota quotidien d'appels à Claude par testeur | non |
| `CRON_SECRET` | Protège la route du cron quotidien | non |
| `NEXT_PUBLIC_SITE_URL` | URL canonique (sitemap, partage). Par défaut : `https://moriwords.com` | non |

Les fichiers `.env*` sont ignorés par Git : aucun secret ne doit se trouver dans le code.

## Scripts

| Commande | Effet |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Génère le client Prisma, applique les migrations, puis construit l'appli |
| `npm run lint` | ESLint |
| `npm test` | Tous les tests. Ceux d'intégration ont besoin de `DATABASE_URL` |
| `npm run test:e2e` | Tests end-to-end Playwright (`e2e/`), hors de `npm run check` |
| `npm run db:migrate` | Crée et applique une migration à partir de `prisma/schema.prisma` |
| `npm run db:studio` | Explorateur de la base (Prisma Studio) |

Les tests n'appellent jamais l'API Claude : `vitest.config.mts` ne transmet que `DATABASE_URL`, qui pointe sur une base locale dédiée (`<base de .env>_test`, ou `TEST_DATABASE_URL`), créée et migrée avant les tests. Elle est refusée si elle n'est pas locale ou ne finit pas par `_test` : les tests n'écrivent jamais dans la base de dev.

Tests end-to-end : `npm run test:e2e` recrée une base locale dédiée (`<base de .env>_e2e`, ou `E2E_DATABASE_URL`, refusée si elle n'est pas locale ou ne finit pas par `_e2e`), applique les migrations, construit l'appli et la sert sur le port 3100 sans aucune clé (Claude, Resend, Google, ElevenLabs). Le seed (`e2e/seed.setup.ts`) crée les comptes, dont le propriétaire, et quelques decks. `E2E_SKIP_BUILD=1` réutilise le dernier build. Le port 3100 doit être libre. Première fois : `npx playwright install chromium`. Après un passage, relancer `npx next build` si besoin, car le build e2e remplace `.next`.

## Organisation du code

```
src/
  app/                pages et routes API (App Router)
    api/              routes serveur, chacune vérifie la session (requireUser)
  components/         composants React partagés
  lib/
    tokenizer/        tokenisation par langue (interface ouverte à d'autres langues)
    translation/      traduction avec cache, dictionnaire local, sens JLPT pré-générés
    feeds/            point d'entrée commun des appels à Claude (generateJsonFromClaude)
    srs/              SM-2, série de jours, progression hebdomadaire
    decks/            cartes, exemples, traduction des mots sans sens
    grammar/          points de grammaire, exercices et corrections
    course/           parcours débutant et cours par niveau
    exams/            examens blancs par palier
    games/            mini-jeux
    kanji/            fiches kanji
    conjugation/      conjugueur local
    auth/, security/  sessions, limites de requêtes, quotas et budget Claude
  proxy.ts            redirection des visiteurs sans session (pages publiques)
  types/shared.ts     types partagés client / serveur
prisma/
  schema.prisma       schéma de la base
  migrations/         historique des migrations (ne jamais modifier une migration existante)
```

## Conventions

- Interface, messages d'erreur et commentaires en français.
- Imports via l'alias `@/`, pas de `any`.
- Tests à côté du code : `*.test.ts` pour l'unitaire, `*.integration.test.ts` pour la vraie base.
- Chaque corps de requête est validé (Zod) et sa longueur limitée. Chaque route vérifie que la ressource appartient à l'utilisateur connecté.
- Messages de commit en français, à l'infinitif (« Ajouter… », « Corriger… »).

L'historique du projet et les priorités se trouvent dans [`PLAN-MVP.txt`](PLAN-MVP.txt).
