// Numéro du jour (calendrier local de l'utilisateur) : ce qui change « chaque
// jour » change à minuit chez lui, pas à minuit UTC. Module à part, léger :
// le navigateur l'importe sans les données de grammaire.
export function dayNumber(date: Date): number {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000);
}
