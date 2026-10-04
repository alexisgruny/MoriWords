"use client";

import { type ReactNode, useRef, useState } from "react";

export type LessonModule = { id: string; title: string; content: ReactNode };

// Une leçon module par module (une partie = un écran de téléphone), avec un
// bouton vers le module suivant jusqu'aux exercices. Tous les modules restent
// dans la page (masqués) : l'exercice garde son état si l'on revient en arrière.
export function LessonPager({ modules }: { modules: LessonModule[] }) {
  const [current, setCurrent] = useState(0);
  const topRef = useRef<HTMLDivElement>(null);
  const isLast = current === modules.length - 1;

  function go(index: number) {
    setCurrent(index);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="flex flex-col gap-5">
      <nav ref={topRef} className="scroll-mt-4" aria-label="Modules de la leçon">
        <p className="text-sm text-[var(--muted)]">
          Module {current + 1} / {modules.length} · <strong className="text-[var(--ink)]">{modules[current].title}</strong>
        </p>
        <ol className="mt-2 flex gap-1.5">
          {modules.map((module, index) => (
            <li key={module.id} className="flex-1">
              <button
                type="button"
                onClick={() => go(index)}
                aria-label={`Module ${index + 1} : ${module.title}`}
                aria-current={index === current ? "step" : undefined}
                className="block w-full cursor-pointer py-2"
              >
                <span
                  className={`block h-2 rounded-full transition ${
                    index === current ? "bg-[var(--accent)]" : index < current ? "bg-[var(--success)]" : "bg-[var(--tint)]"
                  }`}
                />
              </button>
            </li>
          ))}
        </ol>
      </nav>

      {modules.map((module, index) => (
        <div key={module.id} hidden={index !== current} className={index === current ? "flex flex-col gap-5" : "hidden"}>
          {module.content}
        </div>
      ))}

      <div className="flex flex-wrap items-center gap-3">
        {current > 0 ? (
          <button type="button" onClick={() => go(current - 1)} className="secondary-button">
            ← Précédent
          </button>
        ) : null}
        {isLast ? null : (
          <button type="button" onClick={() => go(current + 1)} className="primary-button ml-auto">
            {current + 1 === modules.length - 1 ? "Passer aux exercices →" : "Module suivant →"}
          </button>
        )}
      </div>
    </div>
  );
}
