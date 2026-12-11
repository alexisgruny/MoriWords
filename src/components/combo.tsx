"use client";

import { useCallback, useRef, useState } from "react";

import { comboMessage } from "@/lib/achievements/achievements";
import { reportAchievement } from "@/lib/achievements/achievement-store";

// Bonnes réponses d'affilée dans un exercice. register() s'appelle à chaque
// réponse : il fait monter ou retomber le combo et nourrit les succès.
export function useCombo() {
  const [combo, setCombo] = useState(0);
  const comboRef = useRef(0);

  const register = useCallback((correct: boolean) => {
    comboRef.current = correct ? comboRef.current + 1 : 0;
    setCombo(comboRef.current);
    reportAchievement({ type: "answer", correct, combo: comboRef.current });
  }, []);

  return { combo, register };
}

// Pastille 🔥 dès 2 bonnes réponses d'affilée ; elle rebondit à chaque point
// (key) et dit un mot d'encouragement aux paliers (3, 5, 10…).
export function ComboBadge({ combo }: { combo: number }) {
  if (combo < 2) {
    return null;
  }
  const message = comboMessage(combo);
  return (
    <span
      key={combo}
      className="combo-pop inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-bold text-[var(--accent-dark)]"
      aria-live="polite"
    >
      <span aria-hidden="true">🔥</span>
      {combo} d&apos;affilée
      {message ? <span className="font-semibold">· {message}</span> : null}
    </span>
  );
}
