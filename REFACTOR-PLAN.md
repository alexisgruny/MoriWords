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
- `npm audit` signale encore 1 faille critique et 4 hautes, hors Next.js :
  - **better-auth** 1.7.6 (critique, dépendance directe) : avis sur le flux OAuth et sur `@better-auth/drizzle-adapter` (dépassement de limite de débit). `npm audit` indique un correctif sans changement majeur. À traiter en priorité : c'est la bibliothèque d'authentification.
  - **zod** (haute, directe) : épuisement mémoire sur des collections contraintes surdimensionnées. Correctif sans changement majeur disponible.
  - **prisma / @prisma/config / effect** (hautes, transitives via `effect`) : ReDoS dans `Schema.TemplateLiteral`. `npm audit` propose un retour à prisma 6 (incohérent avec Prisma 7) : attendre un correctif 7.x. C'est un outil de CLI et de build, pas du code exécuté en production.
- AGENTS.md (« Avant de terminer ») liste encore lint et test séparément : on pourrait y mentionner `npm run check`.
