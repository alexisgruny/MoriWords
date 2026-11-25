// Regroupement des écrans d'un module de leçon sur téléphone : chaque écran
// « joignable » peut rejoindre l'écran d'avant si l'ensemble tient. On cherche
// le moins d'écrans possible, puis les plus équilibrés. Remplir greedily du
// dernier au premier laissait un exemple ou un piège seul au milieu, sur un
// écran presque vide.
//
// heights[i] : hauteur de l'écran i (Infinity si inconnue) ; joinable[i] :
// l'écran i peut rejoindre l'écran i - 1 ; room(start) : place d'un groupe qui
// commence à l'écran start. Renvoie les écrans rattachés à l'écran d'avant.
export function packScreens(
  heights: number[],
  joinable: boolean[],
  room: (start: number) => number,
  gap: number,
): Set<number> {
  const joined = new Set<number>();
  let runStart = 0;
  for (let index = 1; index <= heights.length; index += 1) {
    // Fin d'une suite d'écrans reliés : on la découpe au mieux.
    if (index === heights.length || !joinable[index]) {
      for (const member of packRun(heights, runStart, index, room, gap)) joined.add(member);
      runStart = index;
    }
  }
  return joined;
}

// Découpage optimal de heights[start..end) en groupes consécutifs.
function packRun(
  heights: number[],
  start: number,
  end: number,
  room: (start: number) => number,
  gap: number,
): number[] {
  const size = end - start;
  // best[k] : meilleur découpage des k premiers écrans de la suite.
  const best: { groups: number; slack: number; cut: number }[] = [{ groups: 0, slack: 0, cut: 0 }];
  for (let k = 1; k <= size; k += 1) {
    best[k] = { groups: Infinity, slack: Infinity, cut: k - 1 };
    let height = -gap;
    for (let first = k - 1; first >= 0; first -= 1) {
      height += heights[start + first] + gap;
      const limit = room(start + first);
      // Un écran seul trop haut reste seul ; un groupe doit tenir.
      if (height > limit && first < k - 1) break;
      const previous = best[first];
      const empty = Math.max(0, limit - height);
      const candidate = { groups: previous.groups + 1, slack: previous.slack + empty * empty, cut: first };
      if (candidate.groups < best[k].groups || (candidate.groups === best[k].groups && candidate.slack < best[k].slack))
        best[k] = candidate;
    }
  }
  const joined: number[] = [];
  for (let k = size; k > 0; k = best[k].cut) {
    for (let member = best[k].cut + 1; member < k; member += 1) joined.push(start + member);
  }
  return joined;
}
