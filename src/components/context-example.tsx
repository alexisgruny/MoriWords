import type { CardContext } from "@/types/shared";

// Phrase de contexte d'une carte, le mot surligné, avec sa traduction (montrée
// avec la réponse ; showTranslation=false pour la question du mode contexte).
export function ContextExample({
  context,
  showTranslation = true,
  label = "Exemple",
}: {
  context: CardContext;
  showTranslation?: boolean;
  label?: string;
}) {
  const index = context.surface ? context.ja.indexOf(context.surface) : -1;
  return (
    <div className="mt-3 text-center">
      {label ? <p className="text-xs text-[var(--muted)]">{label}</p> : null}
      <p className="mt-1 text-lg leading-8 text-[var(--ink)]" lang="ja">
        {index < 0 ? (
          context.ja
        ) : (
          <>
            {context.ja.slice(0, index)}
            <strong className="text-[var(--accent-dark)]">{context.surface}</strong>
            {context.ja.slice(index + context.surface.length)}
          </>
        )}
      </p>
      {showTranslation ? <p className="text-sm text-[var(--muted)]">{context.fr}</p> : null}
    </div>
  );
}
