# Plan de refactorisation

Une étape = un commit. L'application reste fonctionnelle après chaque étape.
Avant chaque commit : `npm run lint`, `npm test`, `npx next build`.

1. Ajouter Prettier (config + script `format:check`), sans reformater.
2. Reformater tout le code dans un commit isolé, sans aucune autre modification.
3. Supprimer le code mort : `isExamLevel` (`src/lib/exams/attempts.ts`), les champs `sourceLanguage`/`targetLanguage` envoyés à `/api/vocabulary` (ignorés par le serveur). Déplacer `src/lib/auth/test-user.ts` dans `src/test/`.
4. Créer `src/lib/japanese/script.ts` (`hasKanji` avec `\p{Script=Han}`, `toHiragana` via wanakana) et remplacer les 7 regex kanji et les 2 `toHiragana`. Tests sur les caractères limites (々, 〆).
5. Mutualiser `seededRandom`, `rememberedDeck`/`rememberDeck` (`src/lib/decks/remembered-deck.ts`) et la lecture de `OWNER_EMAIL` (`isOwner()`).
6. Créer un client API commun (`apiJson(url, init, schema)` : validation Zod, extraction du message d'erreur), avec tests unitaires. Aucun écran migré.
7. Migrer les écrans vers ce client, un par commit (decks → réviser → [deckId] → mots → kanji → compte…).
8. Extraire les hooks `useDecks`, `useDeckCards`, `useUndoReview` ; supprimer les `eslint-disable react-hooks/exhaustive-deps` et les doublons `handleUndoReview` / `handleDeleteDeck`.
9. Faire passer la traduction (`src/lib/translation/translate.ts`) par `generateJsonFromClaude` (option pour garder le repli « sens général du mot »), puis supprimer le second client Anthropic.
10. Rendre le contexte Claude automatique (`requireUser(request, { claudeAction })` ou wrapper `withUser`), retirer les appels manuels à `setClaudeContext`.
11. Ajouter `POST /api/analyser` (découpage + enregistrement des tokens + vocabulaire en transaction), avec test d'intégration. Anciennes routes inchangées.
12. Brancher la page d'accueil sur `/api/analyser`, supprimer l'ancien enchaînement côté client.
13. Découper `src/app/page.tsx` (DeckPicker, SourcePicker, TokenList, TranslationPanel, hook `useAnalysis`), en 2 ou 3 commits.
14. Découper `src/app/decks/[deckId]/page.tsx` et `src/app/decks/[deckId]/mots/page.tsx`.
15. Uniformiser la validation des routes : `parseJsonBody(request, schema)` en Zod, famille de routes par famille.
16. Passer à `src/features/`, une feature par commit avec `git mv` (jeux → kanji → grammaire → decks → analyse…).
17. Mettre à jour le README (arborescence, conventions côté client) et `PLAN-MVP.txt`.

## À voir plus tard

- `npm install` signale des vulnérabilités (`npm audit`) dans les dépendances existantes, sans lien avec Prettier. Non examinées.
- Sous Git Bash (`/d/...`, lecteur en minuscule), `npm test` échoue sur les 108 fichiers (« Cannot read properties of undefined (reading 'config') ») : Vitest est chargé deux fois à cause de la casse du lecteur. Depuis PowerShell (`D:\`), tout passe. Lancer les tests depuis PowerShell, ou documenter ce piège.
- ~~`npx next build` s'arrête : vulnérabilité connue de Next.js 16.4.2~~ → corrigé à l'étape 2b (16.4.6).
- ~~better-auth (critique), zod (haute), effect via @prisma/config (haute)~~ → corrigés à l'étape 2c (better-auth 1.7.20, zod 4.6.7, override `effect` 3.22.4).
  - Retirer l'override `@prisma/config > effect` de `package.json` quand une version de Prisma 7.x embarquera effect >= 3.22.1.
- ~~fast-xml-parser, fast-uri~~ → corrigés à l'étape 2d (5.12.0, 3.1.9).
- **minimatch** (GHSA-g3hv-75wg-m249, 7 avis moyens, via `@typescript-eslint/typescript-estree`) : outillage de lint uniquement, rien en production. Le correctif passe par typescript-eslint >= 8.73.0 (publié le 16/11/2026), qui tire minimatch 11 et brace-expansion 5.1.0 (publié le 23/11/2026). Reporté pour ne pas installer d'outillage publié il y a moins de deux semaines. **À faire à partir du 07/12/2026** : `npm audit fix` (sans `--force`), puis vérifier que les versions installées ont au moins deux semaines.
- AGENTS.md (« Avant de terminer ») liste encore lint et test séparément : on pourrait y mentionner `npm run check`.
