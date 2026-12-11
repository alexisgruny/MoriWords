// Ce qui distingue une réponse fausse de la bonne : le début et la fin
// communs restent tels quels, seul le milieu est surligné. Les pièges des
// leçons ne diffèrent souvent que d'une particule ou d'une terminaison
// (降ります / 降っています) : le montrer vaut mieux qu'un simple « faux ».
export type DiffPart = { text: string; changed: boolean };

// Ponctuation finale ignorée : « 食べます » et « 食べます。 » ne diffèrent pas.
const TRAILING_PUNCTUATION = /[。．.！!？?]+$/;

export function diffAnswers(given: string, expected: string): { given: DiffPart[]; expected: DiffPart[] } {
  const a = [...given];
  const b = [...expected];
  let prefix = 0;
  while (prefix < a.length && prefix < b.length && a[prefix] === b[prefix]) prefix += 1;
  let suffix = 0;
  while (
    suffix < a.length - prefix &&
    suffix < b.length - prefix &&
    a[a.length - 1 - suffix] === b[b.length - 1 - suffix]
  )
    suffix += 1;

  const split = (chars: string[]): DiffPart[] =>
    [
      { text: chars.slice(0, prefix).join(""), changed: false },
      { text: chars.slice(prefix, chars.length - suffix).join(""), changed: true },
      { text: chars.slice(chars.length - suffix).join(""), changed: false },
    ].filter((part) => part.text.length > 0);

  return { given: split(a), expected: split(b) };
}

// Part commune (début + fin) : sert à choisir, parmi les réponses acceptées,
// celle qui ressemble le plus à ce que l'apprenant a écrit.
export function similarity(given: string, expected: string): number {
  const strip = (text: string) => text.replace(TRAILING_PUNCTUATION, "");
  const { given: parts } = diffAnswers(strip(given), strip(expected));
  return parts.filter((part) => !part.changed).reduce((total, part) => total + [...part.text].length, 0);
}
