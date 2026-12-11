// Score de fin de partie, en grand : le chiffre d'abord (c'est ce qu'on
// regarde), le contexte en petit au-dessus, et le record bien visible.
export function ScoreHeadline({
  label,
  value,
  unit,
  isRecord = false,
}: {
  label: string;
  value: string;
  unit: string;
  isRecord?: boolean;
}) {
  return (
    <div className="fade-in-up flex flex-col items-center gap-1 py-1 text-center">
      <p className="eyebrow">{label}</p>
      <p className="mono text-5xl leading-none font-bold text-[var(--ink)]">{value}</p>
      <p className="text-sm text-[var(--muted)]">{unit}</p>
      {isRecord ? (
        <span className="mt-1 rounded-full bg-[var(--warning-soft)] px-3 py-1 text-sm font-bold text-[var(--warning-dark)]">
          🎉 Nouveau record
        </span>
      ) : null}
    </div>
  );
}
