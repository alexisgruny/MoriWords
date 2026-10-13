"use client";

import { type ReactNode, type TouchEvent, useLayoutEffect, useMemo, useRef, useState } from "react";

import { PagerBar, spaceBelow, useFillScreen, useIsPhone } from "@/components/paged-list";

// Un module = une partie de la leçon, découpée en écrans (règle, exemples,
// piège, exercice…). Sur téléphone, un écran à la fois pour que tout tienne
// sans défiler ; sur ordinateur, tous les écrans du module ensemble.
// joinable : écrans courts (le piège) qui rejoignent l'écran précédent quand
// les deux tiennent ensemble sur le téléphone.
// phoneOnly : écrans affichés seulement sur téléphone (morceaux d'une règle
// que l'ordinateur montre entière dans le premier écran).
export type LessonModule = { id: string; title: string; screens: ReactNode[]; joinable?: number[]; phoneOnly?: number[] };

// Écart entre deux blocs d'un écran (gap-3).
const SCREEN_GAP = 12;

// Les écrans affichés : chacun regroupe un ou plusieurs écrans d'origine.
function groupScreens(module: LessonModule, moduleIndex: number, joined: Set<string>): number[][] {
  const groups: number[][] = [];
  module.screens.forEach((_, index) => {
    if (groups.length > 0 && joined.has(`${moduleIndex}-${index}`)) groups[groups.length - 1].push(index);
    else groups.push([index]);
  });
  return groups;
}

export function LessonPager({ modules, intro }: { modules: LessonModule[]; intro?: ReactNode }) {
  const isPhone = useIsPhone();
  const [position, setPosition] = useState({ module: 0, screen: 0 });
  const [joined, setJoined] = useState<Set<string>>(() => new Set());
  const [measured, setMeasured] = useState(false);
  const topRef = useRef<HTMLElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);

  const groups = useMemo(
    () => modules.map((module, index) => groupScreens(module, index, joined)),
    [modules, joined],
  );

  const current = modules[position.module];
  const screenCount = groups[position.module].length;
  const screen = Math.min(position.screen, screenCount - 1);
  const isLastModule = position.module === modules.length - 1;
  const isLastScreen = screen === screenCount - 1;
  const isFirst = position.module === 0 && screen === 0;
  useFillScreen(fillRef, isPhone, `${position.module}|${screen}|${measured}`);

  // Une fois sur téléphone : mesure les écrans regroupables (copies
  // invisibles), puis, du dernier au premier, rattache chacun à l'écran
  // d'avant tant que l'ensemble tient au-dessus de la barre.
  useLayoutEffect(() => {
    if (!isPhone || measured || !measureRef.current || !fillRef.current) return;
    const fill = fillRef.current;
    const introHeight = introRef.current ? introRef.current.offsetHeight + SCREEN_GAP : 0;
    const top = fill.getBoundingClientRect().top + window.scrollY;
    // Place d'un écran ordinaire (l'en-tête de la leçon n'est que sur le premier).
    const available = window.innerHeight - (top - introHeight) - spaceBelow(fill);
    const heights = new Map<string, number>();
    for (const copy of Array.from(measureRef.current.children)) {
      if (copy instanceof HTMLElement) heights.set(copy.dataset.screen ?? "", copy.offsetHeight);
    }
    const next = new Set<string>();
    modules.forEach((module, moduleIndex) => {
      // Hauteur de chaque groupe, repérée par son premier écran.
      const groupHeight = new Map<number, number>();
      const startOf = (index: number) => {
        let start = index;
        while (start > 0 && next.has(`${moduleIndex}-${start}`)) start -= 1;
        return start;
      };
      for (const index of [...(module.joinable ?? [])].filter((i) => i > 0).sort((a, b) => b - a)) {
        const height = groupHeight.get(index) ?? heights.get(`${moduleIndex}-${index}`) ?? Infinity;
        const previousStart = startOf(index - 1);
        const previous = groupHeight.get(previousStart) ?? heights.get(`${moduleIndex}-${previousStart}`) ?? Infinity;
        const room = moduleIndex === 0 && previousStart === 0 ? available - introHeight : available;
        if (previous + SCREEN_GAP + height <= room) {
          next.add(`${moduleIndex}-${index}`);
          groupHeight.set(previousStart, previous + SCREEN_GAP + height);
        }
      }
    });
    setJoined(next);
    setMeasured(true);
  }, [isPhone, measured, modules]);

  // Filet de sécurité : un écran regroupé qui déborde malgré la mesure (contenu
  // qui grandit après coup) rend son piège à un écran à part, avant l'affichage.
  const shownGroup = groups[position.module][screen];
  useLayoutEffect(() => {
    const fill = fillRef.current;
    if (!isPhone || !measured || !fill || shownGroup.length < 2) return;
    if (fill.ownerDocument.documentElement.scrollHeight <= window.innerHeight + 1) return;
    const key = `${position.module}-${shownGroup[shownGroup.length - 1]}`;
    setJoined((previous) => {
      const next = new Set(previous);
      next.delete(key);
      return next;
    });
  }, [isPhone, measured, shownGroup, position.module]);

  function go(next: { module: number; screen: number }) {
    setPosition(next);
    if (isPhone) window.scrollTo({ top: 0 });
    else topRef.current?.scrollIntoView({ block: "start" });
  }

  // Téléphone : écran par écran.
  function forward() {
    if (!isLastScreen) go({ module: position.module, screen: screen + 1 });
    else if (!isLastModule) go({ module: position.module + 1, screen: 0 });
  }

  function back() {
    if (screen > 0) go({ module: position.module, screen: screen - 1 });
    else if (position.module > 0) go({ module: position.module - 1, screen: groups[position.module - 1].length - 1 });
  }

  // Glisser le doigt vers la gauche ou la droite change d'écran (les boutons
  // restent). Ignoré sur le tracé des kana, les champs et les listes qui
  // défilent, et quand le geste est surtout vertical.
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  function onTouchStart(event: TouchEvent) {
    const target = event.target as HTMLElement;
    if (event.touches.length !== 1 || target.closest("canvas, input, textarea, [data-no-swipe], [data-scroll-list]")) {
      touchStart.current = null;
      return;
    }
    touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  }
  function onTouchEnd(event: TouchEvent) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || !isPhone) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (dx < 0 && !(isLastModule && isLastScreen)) forward();
    else if (dx > 0 && !isFirst) back();
  }

  // Sur ordinateur, la suite est annoncée au milieu de la barre. Sur
  // téléphone, la barre ne garde que les boutons : l'avancée est déjà en haut.
  const nextModuleName = isLastModule ? "fin de la leçon" : position.module + 1 === modules.length - 1 ? "exercices" : modules[position.module + 1].title;

  return (
    <div className="relative flex flex-col gap-3 sm:gap-5">
      {/* Sur téléphone, l'en-tête de la leçon n'occupe que le premier écran. */}
      {intro ? (
        <div ref={introRef} className={isFirst ? undefined : "max-md:hidden"}>
          {intro}
        </div>
      ) : null}

      <nav ref={topRef} className="scroll-mt-4" aria-label="Modules de la leçon">
        {/* Une seule ligne : le haut de l'écran garde la même hauteur d'un module à l'autre. */}
        <p className="truncate text-sm text-[var(--muted)]">
          Module {position.module + 1} / {modules.length} · <strong className="text-[var(--ink)]">{current.title}</strong>
          {screenCount > 1 ? (
            <span className="ml-1 text-xs md:hidden">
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
          état si l'on revient en arrière. Sur ordinateur, tous les écrans du
          module s'affichent ; sur téléphone, un seul (CSS, dès le rendu
          serveur), centré dans une zone qui va jusqu'à la barre du bas. */}
      <div ref={fillRef} className="flex flex-col" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {modules.map((module, moduleIndex) => (
          <div
            key={module.id}
            hidden={moduleIndex !== position.module}
            className={moduleIndex === position.module ? "my-auto flex min-w-0 flex-col gap-3 sm:gap-5" : "hidden"}
          >
            {groups[moduleIndex].map((group, groupIndex) => (
              <div key={group[0]} className={`flex flex-col gap-3 sm:gap-5 ${groupIndex === screen ? "" : "max-md:hidden"}`}>
                {group.map((index) => (
                  <div key={index} className={`flex flex-col gap-3 sm:gap-5 ${module.phoneOnly?.includes(index) ? "md:hidden" : ""}`}>
                    {module.screens[index]}
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Copies invisibles pour la mesure, retirées aussitôt. */}
      {isPhone && !measured ? (
        <div ref={measureRef} aria-hidden="true" inert className="pointer-events-none invisible absolute inset-x-0 top-0">
          {modules.flatMap((module, moduleIndex) =>
            [...new Set((module.joinable ?? []).filter((index) => index > 0).flatMap((index) => [index - 1, index]))].map((index) => (
              <div key={`${moduleIndex}-${index}`} data-screen={`${moduleIndex}-${index}`} className="flex flex-col gap-3">
                {module.screens[index]}
              </div>
            )),
          )}
        </div>
      ) : null}

      {/* Téléphone : barre fixe, écran par écran. */}
      <PagerBar
        label="Écrans de la leçon"
        status=""
        canPrevious={!isFirst}
        canNext={!(isLastModule && isLastScreen)}
        onPrevious={back}
        onNext={forward}
        fixed
      />
      {/* Ordinateur : sous le module, module par module. */}
      <div className="max-md:hidden">
        <PagerBar
          label="Modules de la leçon"
          status={`ensuite\u00A0: ${nextModuleName}`}
          canPrevious={position.module > 0}
          canNext={!isLastModule}
          onPrevious={() => go({ module: position.module - 1, screen: 0 })}
          onNext={() => go({ module: position.module + 1, screen: 0 })}
          nextLabel={isLastModule ? "Suivant →" : position.module + 1 === modules.length - 1 ? "Passer aux exercices →" : "Module suivant →"}
          fixed={false}
        />
      </div>
    </div>
  );
}
