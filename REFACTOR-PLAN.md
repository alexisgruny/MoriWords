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

- ~~**Étape 4, définitions de « kanji » non unifiées**~~ → tranché après l'étape 4 : la détection (« lecture inconnue », tap-dictionary, write-word) passe par `hasKanji` (々 et 〇 comptent) ; l'index des kanji et les leurres par `isStudyKanji` (idéogrammes Han seulement : ni 々, 〇, 〻, ni radicaux). Aucun caractère des données du site ne change de classement ; seul le contenu des utilisateurs peut être touché.
  - `src/lib/translation/jlpt-word-variants.ts:14` garde sa plage : le fichier doit rester sans import (utilisé par `scripts/generate-jlpt-meanings.mjs`).
  - `src/lib/exams/build-exam.ts:373` teste seulement le premier caractère (`/^\p{Script=Han}/u`) : même définition, laissé tel quel.
  - `src/lib/dictionary/tap.ts:30` et `src/lib/subtitles/parse-subtitles.ts:6` testent « contient du japonais » (kana + kanji), pas « kanji » : non touchés, plages différentes entre elles (`tap.ts` exclut l'Extension A et 〇 ; `parse-subtitles` exclut 々 et 〇).
- **Étape 4, `toHiragana` de wanakana conservé** : il est utilisé à 5 endroits (shiritori, writing-check, build-exam, my-words) avec un comportement différent de `katakanaToHiragana` (ー → voyelle, romaji converti). Les deux coexistent volontairement ; le plan prévoyait wanakana pour tout, ce qui aurait changé les lectures.
- ~~**Définitions « kana seulement » divergentes**~~ → unifiées par `isKanaOnly` (`lib/japanese/script.ts`, NFKC puis `/^[\p{Script=Hiragana}\p{Script=Katakana}ー・]+$/u`), copie alignée dans `scripts/generate-jlpt-vocabulary.mjs`. Aucune clé des tables consultées après le test ne change de résultat : sortie identique. Anciennes définitions :
  - `/^[぀-ゟ゠-ヿー]+$/` (`src/lib/difficulty/classify.ts:12`, `scripts/generate-jlpt-vocabulary.mjs:144`) : par bloc. Accepte ・, ゠, ゛゜ et les positions non attribuées ; refuse les katakana demi-chasse et les petits katakana ㇰ-ㇿ.
  - `/^[\p{Script=Hiragana}\p{Script=Katakana}ー]+$/u` (`src/lib/decks/official-decks.ts:49`, `src/lib/decks/written-form.ts:8`) : par écriture. Refuse ・, ゠, ゛゜ ; accepte ㇰ-ㇿ et les demi-chasses, mais pas ｰ ﾞ ﾟ (« ｺｰﾋｰ » est refusé, « ｶﾀｶﾅ » accepté).
  - Les autres tests ne disent pas « kana seulement » et ont chacun un rôle : hiragana seuls pour les grilles (`games/words.ts:319` refuse ー, `games/word-search.ts:34` l'accepte), un hiragana isolé (`translation/local-dictionary.ts:54`), katakana seuls (`grammar/choices.ts:32`), « contient du kana » (`vocabulaire/page.tsx:16`), conversion (`kana/kana.ts:135`). À garder, quitte à les nommer.

- `npm install` signale des vulnérabilités (`npm audit`) dans les dépendances existantes, sans lien avec Prettier. Non examinées.
- Sous Git Bash (`/d/...`, lecteur en minuscule), `npm test` échoue sur les 108 fichiers (« Cannot read properties of undefined (reading 'config') ») : Vitest est chargé deux fois à cause de la casse du lecteur. Depuis PowerShell (`D:\`), tout passe. Lancer les tests depuis PowerShell, ou documenter ce piège.
- ~~`npx next build` s'arrête : vulnérabilité connue de Next.js 16.4.2~~ → corrigé à l'étape 2b (16.4.6).
- ~~better-auth (critique), zod (haute), effect via @prisma/config (haute)~~ → corrigés à l'étape 2c (better-auth 1.7.20, zod 4.6.7, override `effect` 3.22.4).
  - Retirer l'override `@prisma/config > effect` de `package.json` quand une version de Prisma 7.x embarquera effect >= 3.22.1.
- ~~fast-xml-parser, fast-uri~~ → corrigés à l'étape 2d (5.12.0, 3.1.9).
- **minimatch** (GHSA-g3hv-75wg-m249, 7 avis moyens, via `@typescript-eslint/typescript-estree`) : outillage de lint uniquement, rien en production. Le correctif passe par typescript-eslint >= 8.73.0 (publié le 16/11/2026), qui tire minimatch 11 et brace-expansion 5.1.0 (publié le 23/11/2026). Reporté pour ne pas installer d'outillage publié il y a moins de deux semaines. **À faire à partir du 07/12/2026** : `npm audit fix` (sans `--force`), puis vérifier que les versions installées ont au moins deux semaines.
- AGENTS.md (« Avant de terminer ») liste encore lint et test séparément : on pourrait y mentionner `npm run check`.
- ~~**Étape 5, mélanges à graine en double**~~ → fusionnés à l'étape 5b (`seededShuffle` dans `src/lib/seeded-random.ts`) ; examens blancs et défis du jour identiques avant/après.
- **Étape 5, `OWNER_EMAIL` dans `src/lib/security/claude-credit.ts`** : lu sans passer en minuscules, car c'est l'adresse de destination de l'alerte de crédit. Laissé en place ; `ownerEmail()` le mettrait en minuscules (sans effet en pratique, mais différent).
- ~~**Étape 5, générateurs des tests**~~ → fusionnés à l'étape 5b (`src/test/lcg-random.ts`).
- ~~**write-word, kanji sans tracé**~~ → corrigé : `kanjiToDraw` (`src/lib/writing/writing.ts`) ne fait une case que pour un kanji présent dans `stroke-characters.ts`, liste générée par `scripts/generate-stroke-data.mjs` et vérifiée par un test contre `public/strokes`. Constat d'origine : les cases suivaient `isStudyKanji`, mais `public/strokes` ne contient que les kana et les kanji JLPT. Un kanji hors JLPT (rare du plan de base, Extension A, compatibilité) devient une case dont le tracé ne charge pas : message d'erreur, mot impossible à terminer. C'était déjà le cas avant le refacto pour les kanji hors JLPT du plan de base ; pour l'Extension A c'est nouveau (l'ancienne plage s'arrêtait à U+4E00). Correctif possible : générer avec `scripts/generate-stroke-data.mjs` la liste des caractères qui ont un tracé, et ne faire une case que pour ceux-là (ou passer un caractère sans tracé au lieu de bloquer).
- **Page Kanji, deck créé en double** : si la liste des decks ne se charge pas, ajouter un kanji crée un nouveau deck « Mes kanji » même si le compte en a déjà (`ensureDeck` dans `src/app/kanji/page.tsx`). Depuis l'étape 7, l'erreur de chargement est visible à la place du sélecteur, mais l'ajout reste possible. À décider : bloquer l'ajout tant que les decks n'ont pas été chargés.
- **分 absent des kanji JLPT** : `src/lib/kanji/jlpt-kanji-data.ts` (2 211 kanji) ne contient pas 分 (N5), alors qu'il est dans les listes JLPT. Pas de fiche, de carte ni de tracé pour lui. À vérifier dans `scripts/generate-jlpt-kanji.mjs` (filtre ou source).
