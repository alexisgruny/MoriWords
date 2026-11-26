// Générateur pseudo-aléatoire à graine (mulberry32) : même graine, même suite.
// Les examens blancs (corrigés côté serveur sans stocker les questions) et le
// défi du jour en dépendent : ne pas changer l'algorithme.
export function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Mélange de Fisher-Yates avec un générateur à graine, sans modifier
// l'original : même graine, même ordre.
export function seededShuffle<T>(items: T[], random: () => number): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const other = Math.floor(random() * (index + 1));
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}
