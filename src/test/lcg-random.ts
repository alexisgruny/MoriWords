// Générateur à graine des tests des jeux (congruentiel linéaire) : des grilles
// reproductibles sans dépendre de Math.random.
export function lcgRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648;
    return state / 2147483648;
  };
}
