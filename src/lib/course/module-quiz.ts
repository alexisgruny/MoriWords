import { type Lesson, romajiOf, stripMarks } from "@/lib/course/lessons";

// Petits exercices de fin de module, tirés du contenu de la leçon (rien à
// écrire à la main) : après une partie, les exemples à trous (la partie en
// couleur est cachée, les autres parties en couleur de la leçon servent de
// pièges) ; après le vocabulaire, le sens de chaque mot.
export type ModuleQuizItem = {
  id: string;
  // Phrase ou mot affiché ; ＿＿＿ marque le trou.
  prompt: string;
  promptLang: "ja" | "fr";
  hint: string;
  answer: string;
  choices: string[];
  choicesLang: "ja" | "fr";
  // Montré après la réponse : la phrase complète, sa lecture et son romaji.
  solution?: { ja: string; reading?: string; romaji?: string };
  // Rappel montré après une erreur : la règle de la partie (formule, sinon piège).
  rule?: string;
};

const BLANK = "＿＿＿";
const FIRST_MARK = /\[([^\]]+)\]/;

function firstMark(text: string): string | undefined {
  return FIRST_MARK.exec(text)?.[1];
}

// Formes interchangeables enseignées ensemble : jamais l'une comme piège de
// l'autre (誰もいないようです et 誰もいないみたいです sont toutes deux justes).
const SYNONYMS = [
  ["よう", "みたい"],
  ["しかない", "ほかない"],
  ["たまらない", "しょうがない"],
  ["ずに", "ないで"],
  ["によると", "によれば"],
  ["としたら", "とすれば"],
  ["からでないと", "からでなければ"],
  ["かと思うと", "かと思ったら"],
  ["を通じて", "を通して"],
  ["すら", "さえ"],
  ["であれ", "であろうと"],
  ["ほうがいい", "ほうがいいです"],
];

function commonPrefix(a: string, b: string): number {
  let length = 0;
  while (length < a.length && a[length] === b[length]) length += 1;
  return length;
}

// Deux variantes d'une même forme (ともなると / ともなれば, ことができます /
// ことができません…) ou deux synonymes : la phrase française ne suffit pas
// toujours à les départager, donc pas de piège entre elles.
function areVariants(a: string, b: string): boolean {
  const prefix = commonPrefix(a, b);
  if (prefix >= 4 || (prefix >= 3 && Math.min(a.length, b.length) <= 5)) return true;
  return SYNONYMS.some((group) => group.some((x) => a.includes(x)) && group.some((y) => b.includes(y)));
}

// Pièges : d'abord les autres parties en couleur du même module (les formes
// voisines qu'on vient de voir), puis celles du reste de la leçon. Ordre
// fixe (même rendu côté serveur et navigateur).
function pickDistractors(answer: string, near: string[], far: string[], count: number): string[] {
  const picked: string[] = [];
  for (const candidate of [...near, ...far]) {
    if (picked.length === count) break;
    if (candidate !== answer && !picked.includes(candidate) && !areVariants(answer, candidate)) picked.push(candidate);
  }
  return picked;
}

export function sectionQuiz(lesson: Lesson, sectionIndex: number): ModuleQuizItem[] {
  const marksOf = (index: number) =>
    (lesson.sections[index]?.examples ?? [])
      .map((example) => firstMark(example.ja))
      .filter((mark): mark is string => Boolean(mark));
  const near = marksOf(sectionIndex);
  const far = lesson.sections.flatMap((_, index) => (index === sectionIndex ? [] : marksOf(index)));

  return (lesson.sections[sectionIndex]?.examples ?? []).flatMap((example, exampleIndex) => {
    const answer = firstMark(example.ja);
    if (!answer) return [];
    const distractors = pickDistractors(answer, near, far, 3);
    if (distractors.length === 0) return [];
    return [
      {
        id: `${lesson.id}-${sectionIndex}-${exampleIndex}`,
        prompt: stripMarks(example.ja.replace(FIRST_MARK, BLANK)),
        promptLang: "ja" as const,
        hint: example.fr,
        answer,
        choices: [answer, ...distractors].sort((a, b) => a.localeCompare(b, "ja")),
        choicesLang: "ja" as const,
        solution: {
          ja: stripMarks(example.ja),
          reading: example.reading ? stripMarks(example.reading) : undefined,
          romaji: stripMarks(romajiOf(example)),
        },
        rule: lesson.sections[sectionIndex]?.formula ?? lesson.sections[sectionIndex]?.tip,
      },
    ];
  });
}

export function vocabularyQuiz(lesson: Lesson): ModuleQuizItem[] {
  const words = lesson.vocabulary ?? [];
  if (words.length < 3) return [];
  return words.map((word, index) => {
    // Pièges : les mots suivants de la liste (ordre fixe).
    const distractors = [1, 2, 3]
      .map((offset) => words[(index + offset) % words.length].fr)
      .filter((fr) => fr !== word.fr);
    return {
      id: `${lesson.id}-vocabulaire-${index}`,
      prompt: word.ja,
      promptLang: "ja" as const,
      hint: word.reading && word.reading !== word.ja ? `${word.reading} · ${romajiOf(word)}` : romajiOf(word),
      answer: word.fr,
      choices: [...new Set([word.fr, ...distractors])].sort((a, b) => a.localeCompare(b, "fr")),
      choicesLang: "fr" as const,
    };
  });
}
