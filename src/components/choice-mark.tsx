// Marque ✓ / ✗ sur un choix corrigé : la couleur seule ne suffit pas
// (daltonisme), le symbole et le texte lu à l'écran disent la même chose.
export function ChoiceMark({ right, wrong }: { right: boolean; wrong: boolean }) {
  if (!right && !wrong) {
    return null;
  }
  return (
    <span
      className={`ml-2 shrink-0 font-bold ${right ? "text-[var(--success-dark)]" : "text-[var(--accent-dark)]"}`}
      lang="fr"
    >
      <span aria-hidden="true">{right ? "✓" : "✗"}</span>
      <span className="sr-only">{right ? " (bonne réponse)" : " (ton choix, faux)"}</span>
    </span>
  );
}
