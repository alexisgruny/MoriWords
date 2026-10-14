"use client";

import { useState, useSyncExternalStore } from "react";

import { type InstallMode, getInstallMode, promptInstall, subscribeInstall } from "@/lib/install-app";

export function useInstallMode(): InstallMode {
  return useSyncExternalStore(subscribeInstall, getInstallMode, () => "unavailable");
}

// Marche à suivre sur iPhone : Safari n'a pas de bouton d'installation.
function IosSteps() {
  return (
    <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-[var(--ink)]">
      <li>
        Touche le bouton <span className="font-semibold">Partager</span> de Safari (le carré avec une flèche vers le
        haut).
      </li>
      <li>
        Choisis <span className="font-semibold">«&nbsp;Sur l&apos;écran d&apos;accueil&nbsp;»</span>.
      </li>
    </ol>
  );
}

// Section « Installer l'app » (page Mon compte), seulement dans un navigateur
// mobile : bouton sur Android, marche à suivre sur iPhone. Rien sur
// ordinateur ni dans l'appli déjà installée.
export function InstallAppSection() {
  const mode = useInstallMode();

  if (mode !== "prompt" && mode !== "ios") {
    return null;
  }

  return (
    <section className="panel">
      <h2 className="text-[var(--ink)]">L&apos;app sur ton téléphone</h2>
      <p className="mt-2 text-sm text-[var(--muted)]">
        Ajoute MoriWords à ton écran d&apos;accueil&nbsp;: elle s&apos;ouvre en plein écran, comme une app, pour réviser en
        deux secondes.
      </p>
      {mode === "prompt" ? (
        <button type="button" onClick={() => void promptInstall()} className="primary-button mt-4">
          Installer l&apos;app
        </button>
      ) : (
        <IosSteps />
      )}
    </section>
  );
}

// Entrée du menu du compte (navigateur mobile seulement) : un bouton sur
// Android, la marche à suivre dépliable sur iPhone.
export function InstallAppMenuItem({ onDone }: { onDone: () => void }) {
  const mode = useInstallMode();
  const [showSteps, setShowSteps] = useState(false);

  if (mode !== "prompt" && mode !== "ios") {
    return null;
  }

  const itemClass =
    "flex w-full cursor-pointer items-center rounded-lg px-3 py-2 text-left text-sm font-semibold text-[var(--ink)] hover:bg-[var(--tint)]";

  return mode === "prompt" ? (
    <button
      type="button"
      role="menuitem"
      onClick={() => {
        onDone();
        void promptInstall();
      }}
      className={itemClass}
    >
      Installer l&apos;app
    </button>
  ) : (
    <div>
      <button type="button" role="menuitem" onClick={() => setShowSteps(!showSteps)} className={itemClass}>
        Installer l&apos;app
      </button>
      {showSteps ? (
        <div className="px-3 pb-2">
          <IosSteps />
        </div>
      ) : null}
    </div>
  );
}

const HINT_DISMISSED_KEY = "moriwords-installer-masque";

function isHintDismissed(): boolean {
  try {
    return window.localStorage.getItem(HINT_DISMISSED_KEY) !== null;
  } catch {
    return false;
  }
}

// Petit encart d'installation à un moment où l'envie de revenir est forte
// (fin du défi du jour) : navigateur mobile seulement, et plus jamais une fois
// fermé. Installée, l'appli s'ouvre sans les barres du navigateur.
export function InstallAppHint({ reason }: { reason: string }) {
  const mode = useInstallMode();
  // Lu au moment du rendu, côté navigateur seulement (mode « unavailable » côté serveur).
  const [dismissed, setDismissed] = useState(() => typeof window !== "undefined" && isHintDismissed());
  const [showSteps, setShowSteps] = useState(false);

  if ((mode !== "prompt" && mode !== "ios") || dismissed) {
    return null;
  }

  function dismiss() {
    try {
      window.localStorage.setItem(HINT_DISMISSED_KEY, new Date().toISOString());
    } catch {
      // Tant pis : l'encart reviendra à la prochaine visite.
    }
    setDismissed(true);
  }

  return (
    <div className="rounded-xl border border-[var(--accent)] bg-[var(--accent-soft)] p-3 text-left text-sm text-[var(--ink)]">
      <p>
        📲 {reason} Installée, MoriWords s&apos;ouvre en plein écran, sans les barres du navigateur.
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        {mode === "prompt" ? (
          <button type="button" onClick={() => void promptInstall()} className="primary-button text-sm!">
            Installer l&apos;app
          </button>
        ) : (
          <button type="button" onClick={() => setShowSteps(!showSteps)} className="secondary-button text-sm!">
            Comment faire&#8239;?
          </button>
        )}
        <button type="button" onClick={dismiss} className="link-button text-sm!">
          Plus tard
        </button>
      </div>
      {showSteps ? <IosSteps /> : null}
    </div>
  );
}
