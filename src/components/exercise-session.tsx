"use client";

import { createContext, type ReactNode, useContext, useEffect, useMemo, useState } from "react";

// Pages d'exercices en deux temps : d'abord les options (mode, niveau,
// format…), puis, une fois la série lancée, l'exercice seul à l'écran. Les
// exercices signalent ici qu'une série est en cours ; la page masque alors
// ses propres options (ExerciseOptions). Sans fournisseur (exercice d'une
// leçon), chaque exercice masque seulement les siennes.
type ExerciseSession = { running: boolean; setRunning: (running: boolean) => void };

const ExerciseSessionContext = createContext<ExerciseSession | null>(null);

export function ExerciseSessionProvider({ children }: { children: ReactNode }) {
  const [running, setRunning] = useState(false);
  const value = useMemo(() => ({ running, setRunning }), [running]);
  return <ExerciseSessionContext.Provider value={value}>{children}</ExerciseSessionContext.Provider>;
}

// Contenu de la page à cacher pendant une série (choix du mode, texte d'intro).
export function ExerciseOptions({ children }: { children: ReactNode }) {
  const session = useContext(ExerciseSessionContext);
  return session?.running ? null : <>{children}</>;
}

// À appeler dans un exercice : signale si sa série est en cours.
export function useReportRunning(running: boolean) {
  const setRunning = useContext(ExerciseSessionContext)?.setRunning;
  useEffect(() => {
    setRunning?.(running);
  }, [setRunning, running]);
  // Changer de mode démonte l'exercice : la page retrouve ses options.
  useEffect(() => () => setRunning?.(false), [setRunning]);
}

// Ligne affichée pendant une série à la place des options : les réglages
// choisis, et un bouton pour revenir à l'écran des options.
export function SessionSummary({ summary, onChangeOptions }: { summary: string; onChangeOptions: () => void }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm text-[var(--muted)]">
      <span>{summary}</span>
      <button type="button" onClick={onChangeOptions} className="link-button text-sm!">
        ⚙ Changer les options
      </button>
    </div>
  );
}
