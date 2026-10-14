"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type TouchEvent, useEffect, useRef, useState } from "react";

import { useFocusTrap } from "@/components/use-focus-trap";

// Accueil du premier passage : 3 écrans pour comprendre l'appli en
// 20 secondes (glisser, toucher un mot, gagner des succès). Montré une seule
// fois par navigateur, et seulement sur les pages d'entrée : quelqu'un qui
// arrive par un lien vers un jeu ou le défi tombe directement dessus.
const STORAGE_KEY = "moriwords-accueil-vu";
const ENTRY_PAGES = ["/", "/bienvenue", "/parcours", "/lecons"];
const DELAY_MS = 900;

const SCREENS = [
  {
    icon: "🌱",
    title: "Bienvenue sur MoriWords",
    text: "Ici, tu apprends le japonais en français, sans passer par l'anglais. Il y a des leçons du tout débutant au N1, une analyse de phrases et des mini-jeux.",
    hint: "Le N1 est le niveau le plus avancé du JLPT, l'examen officiel de japonais, qui en compte cinq.",
  },
  {
    // Main qui glisse vers la gauche (animée en CSS, .swipe-hint) : 👆 faisait penser à un geste vertical.
    icon: "👈",
    animated: true,
    title: "Glisse et touche",
    text: "Sur téléphone, glisse vers la gauche pour passer à l'écran suivant d'une leçon. Les boutons restent là si tu préfères.",
    hint: "Dans un texte analysé, touche un mot japonais pour voir sa lecture et son sens.",
  },
  {
    icon: "🏆",
    title: "Joue et progresse",
    text: "Enchaîne les bonnes réponses pour faire monter ton combo 🔥, débloque des succès et relève le défi du jour.",
    hint: "Tu n'as besoin d'aucun compte pour jouer. Crée-le quand tu veux retrouver ta progression sur tous tes appareils.",
  },
];

function hasSeen(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== null;
  } catch {
    // Stockage bloqué : on ne montre rien plutôt que de le montrer à chaque page.
    return true;
  }
}

export function Onboarding() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const touchStart = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef, open);

  useEffect(() => {
    if (!ENTRY_PAGES.includes(pathname) || hasSeen()) return;
    const timer = setTimeout(() => setOpen(true), DELAY_MS);
    return () => clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    dialogRef.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") setIndex((value) => Math.min(SCREENS.length - 1, value + 1));
      if (event.key === "ArrowLeft") setIndex((value) => Math.max(0, value - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function close() {
    try {
      window.localStorage.setItem(STORAGE_KEY, new Date().toISOString());
    } catch {
      // Tant pis : il réapparaîtra peut-être au prochain passage.
    }
    setOpen(false);
  }

  function onTouchEnd(event: TouchEvent) {
    const start = touchStart.current;
    touchStart.current = null;
    if (start === null) return;
    const dx = event.changedTouches[0].clientX - start;
    if (dx < -50) setIndex((value) => Math.min(SCREENS.length - 1, value + 1));
    if (dx > 50) setIndex((value) => Math.max(0, value - 1));
  }

  if (!open) return null;
  const screen = SCREENS[index];
  const isLast = index === SCREENS.length - 1;

  return (
    <div className="confirm-overlay" onClick={close}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="onboarding-title"
        onClick={(event) => event.stopPropagation()}
        onTouchStart={(event) => (touchStart.current = event.touches[0].clientX)}
        onTouchEnd={onTouchEnd}
        className="confirm-panel text-center"
      >
        <div key={index} className="fade-in-up">
          <p className={`text-5xl ${"animated" in screen ? "swipe-hint" : ""}`} aria-hidden="true">
            {screen.icon}
          </p>
          <h2 id="onboarding-title" className="mt-3 text-xl font-bold text-[var(--ink)]">
            {screen.title}
          </h2>
          <p className="mt-2 text-[var(--ink)]">{screen.text}</p>
          <p className="mt-2 text-sm text-[var(--muted)]">{screen.hint}</p>
        </div>

        <div className="mt-3 flex justify-center" role="group" aria-label={`Écran ${index + 1} sur ${SCREENS.length}`}>
          {SCREENS.map((entry, dot) => (
            <button
              key={entry.title}
              type="button"
              onClick={() => setIndex(dot)}
              aria-label={`Écran ${dot + 1}`}
              aria-current={dot === index ? "step" : undefined}
              // Zone de toucher de 24 px (WCAG 2.5.8) autour du point de 8 px.
              className="grid h-6 min-w-6 cursor-pointer place-items-center px-0.5"
            >
              <span
                aria-hidden="true"
                className={`block h-2 rounded-full transition-all ${dot === index ? "w-6 bg-[var(--accent)]" : "w-2 bg-[var(--line-strong)]"}`}
              />
            </button>
          ))}
        </div>

        {isLast ? (
          <div className="mt-5 flex flex-col gap-2">
            <Link href="/defi" onClick={close} className="primary-button text-center">
              📅 Relever le défi du jour
            </Link>
            <Link href="/parcours" onClick={close} className="secondary-button text-center">
              🌱 Commencer la leçon 1
            </Link>
          </div>
        ) : (
          <div className="mt-5 flex items-center justify-between gap-3">
            <button type="button" onClick={close} className="link-button text-sm!">
              Passer
            </button>
            <button type="button" onClick={() => setIndex(index + 1)} className="primary-button">
              Suivant →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
