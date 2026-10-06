"use client";

import { type ReactNode, useRef, useState } from "react";

import { PagerBar, useFillScreen, useIsPhone } from "@/components/paged-list";

// Un module = une partie de la leçon, découpée en écrans (règle, exemples,
// piège, exercice…). Sur téléphone, un écran à la fois pour que tout tienne
// sans défiler ; sur ordinateur, tous les écrans du module ensemble.
export type LessonModule = { id: string; title: string; screens: ReactNode[] };

export function LessonPager({ modules, intro }: { modules: LessonModule[]; intro?: ReactNode }) {
  const isPhone = useIsPhone();
  const [position, setPosition] = useState({ module: 0, screen: 0 });
  const topRef = useRef<HTMLElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  const current = modules[position.module];
  const screenCount = isPhone ? current.screens.length : 1;
  const screen = Math.min(position.screen, screenCount - 1);
  const isLastModule = position.module === modules.length - 1;
  const isLastScreen = screen === screenCount - 1;
  const isFirst = position.module === 0 && screen === 0;
  useFillScreen(fillRef, isPhone, `${position.module}|${screen}`);

  function go(next: { module: number; screen: number }) {
    setPosition(next);
    if (isPhone) window.scrollTo({ top: 0 });
    else topRef.current?.scrollIntoView({ block: "start" });
  }

  function forward() {
    if (!isLastScreen) go({ module: position.module, screen: screen + 1 });
    else if (!isLastModule) go({ module: position.module + 1, screen: 0 });
  }

  function back() {
    if (screen > 0) go({ module: position.module, screen: screen - 1 });
    else if (position.module > 0) {
      const previous = modules[position.module - 1];
      go({ module: position.module - 1, screen: isPhone ? previous.screens.length - 1 : 0 });
    }
  }

  // Le libellé du bouton ne change pas (sa place non plus) : la suite est
  // annoncée au milieu de la barre.
  const upcoming = !isLastScreen ? "" : isLastModule ? "fin de la leçon" : position.module + 1 === modules.length - 1 ? "exercices" : modules[position.module + 1].title;

  return (
    <div className="flex flex-col gap-3 sm:gap-5">
      {/* Sur téléphone, l'en-tête de la leçon n'occupe que le premier écran. */}
      {intro && (!isPhone || isFirst) ? intro : null}

      <nav ref={topRef} className="scroll-mt-4" aria-label="Modules de la leçon">
        <p className="text-sm text-[var(--muted)]">
          Module {position.module + 1} / {modules.length} · <strong className="text-[var(--ink)]">{current.title}</strong>
          {screenCount > 1 ? (
            <span className="ml-1 text-xs">
              ({screen + 1}/{screenCount})
            </span>
          ) : null}
        </p>
        <ol className="mt-1 flex gap-1.5">
          {modules.map((module, index) => (
            <li key={module.id} className="flex-1">
              <button
                type="button"
                onClick={() => go({ module: index, screen: 0 })}
                aria-label={`Module ${index + 1} : ${module.title}`}
                aria-current={index === position.module ? "step" : undefined}
                className="block w-full cursor-pointer py-2"
              >
                <span
                  className={`block h-2 rounded-full transition ${
                    index === position.module ? "bg-[var(--accent)]" : index < position.module ? "bg-[var(--success)]" : "bg-[var(--tint)]"
                  }`}
                />
              </button>
            </li>
          ))}
        </ol>
      </nav>

      {/* Tous les modules restent dans la page (masqués) : l'exercice garde son
          état si l'on revient en arrière. Sur téléphone, cette zone va jusqu'à
          la barre du bas et l'écran courant y est centré. */}
      <div ref={fillRef} className="flex flex-col">
        {modules.map((module, moduleIndex) => (
          <div key={module.id} hidden={moduleIndex !== position.module} className={moduleIndex === position.module ? "my-auto flex min-w-0 flex-col gap-3 sm:gap-5" : "hidden"}>
            {module.screens.map((content, screenIndex) => {
              const visible = moduleIndex === position.module && (!isPhone || screenIndex === screen);
              return (
                <div key={screenIndex} hidden={!visible} className={visible ? "flex flex-col gap-3 sm:gap-5" : "hidden"}>
                  {content}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <PagerBar
        label="Écrans de la leçon"
        status={upcoming ? `ensuite : ${upcoming}` : `${screen + 1}/${screenCount}`}
        canPrevious={!isFirst}
        canNext={!(isLastModule && isLastScreen)}
        onPrevious={back}
        onNext={forward}
        nextLabel={isPhone ? "Suivant →" : isLastModule ? "Suivant →" : position.module + 1 === modules.length - 1 ? "Passer aux exercices →" : "Module suivant →"}
        fixed={isPhone}
      />
    </div>
  );
}
