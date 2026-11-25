"use client";

import { type RefObject, useEffect, useRef } from "react";

// QCM au clavier : touches 1 à 4 pour choisir, Entrée pour passer à la suite.
// Seulement si le quiz est visible (les modules cachés d'une leçon restent
// montés) et hors champ de saisie, sans touche de modification.
export function useChoiceKeys({
  ref,
  choices,
  answered,
  onChoose,
  onNext,
}: {
  ref: RefObject<HTMLElement | null>;
  choices: string[];
  answered: boolean;
  onChoose: (choice: string) => void;
  onNext?: () => void;
}) {
  // Dernières valeurs, lues au moment de la touche (pas de réabonnement à chaque rendu).
  const latest = useRef({ choices, answered, onChoose, onNext });
  useEffect(() => {
    latest.current = { choices, answered, onChoose, onNext };
  });

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      const element = ref.current;
      if (!element || element.offsetParent === null || event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement
      )
        return;
      const { choices: current, answered: isAnswered, onChoose: choose, onNext: next } = latest.current;
      if (!isAnswered) {
        const index = Number(event.key) - 1;
        if (Number.isInteger(index) && index >= 0 && index < current.length) {
          event.preventDefault();
          choose(current[index]);
        }
      } else if (
        event.key === "Enter" &&
        next &&
        !(target instanceof HTMLButtonElement || target instanceof HTMLAnchorElement)
      ) {
        event.preventDefault();
        next();
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [ref]);
}
