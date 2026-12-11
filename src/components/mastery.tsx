"use client";

import { useEffect, useState } from "react";

import { useToast } from "@/components/toast-provider";
import { authClient } from "@/lib/auth/auth-client";
import type { KanjiMarkValue, MasteryKind, MasteryStat } from "@/lib/grammar/mastery";

// Seuils de couleur : acquis dès 80 % de bonnes réponses, fragile dès 50 %.
const GOOD_RATE = 0.8;
const MID_RATE = 0.5;

type Level = "good" | "mid" | "weak";

function levelOf(stat: MasteryStat): Level {
  if (stat.mark) return stat.mark === "known" ? "good" : "weak";
  const rate = stat.correct / stat.total;
  return rate >= GOOD_RATE ? "good" : rate >= MID_RATE ? "mid" : "weak";
}

const LEVEL_LABELS: Record<Level, string> = { good: "acquis", mid: "fragile", weak: "à revoir" };

// Réussite par élément pour une page de référence ; vide sans compte
// connecté (les pages de référence sont publiques).
export function useMastery(kind: MasteryKind): Record<string, MasteryStat> {
  return useMasteryItems(kind).items;
}

function useMasteryItems(kind: MasteryKind) {
  const { data: session } = authClient.useSession();
  const [items, setItems] = useState<Record<string, MasteryStat>>({});
  const userId = session?.user.id;

  useEffect(() => {
    if (!userId) {
      return;
    }

    let cancelled = false;

    async function load() {
      try {
        const response = await fetch(`/api/exercise-mastery?kind=${kind}`);
        const data = (await response.json()) as { items?: Record<string, MasteryStat> };

        if (!cancelled && response.ok && data.items) {
          setItems(data.items);
        }
      } catch {
        // Sans couleurs, la page de référence reste utilisable.
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [kind, userId]);

  return { items: userId ? items : {}, setItems, signedIn: Boolean(userId) };
}

// Réussite des kanji, avec le choix « Je connais » / « À revoir » de l'élève.
// La couleur change tout de suite et revient en arrière si l'envoi échoue.
export function useKanjiMastery() {
  const { items, setItems, signedIn } = useMasteryItems("kanji");
  const { showToast } = useToast();

  async function setMark(kanji: string, mark: KanjiMarkValue | null) {
    const previous = items;
    setItems((current) => {
      const { [kanji]: stat, ...others } = current;
      const next: MasteryStat = { total: stat?.total ?? 0, correct: stat?.correct ?? 0, ...(mark ? { mark } : {}) };
      return next.total > 0 || mark ? { ...others, [kanji]: next } : others;
    });

    try {
      const response = await fetch("/api/kanji-marks", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kanji, mark }),
      });
      if (!response.ok) throw new Error("mark failed");
    } catch {
      setItems(previous);
      showToast("Ton choix n'a pas été enregistré.", "error");
    }
  }

  return { items, signedIn, setMark };
}

// Classe de la carte d'un élément : rien s'il n'a jamais été essayé.
export function masteryClass(stat: MasteryStat | undefined): string {
  return stat ? `mastery-${levelOf(stat)}` : "";
}

// Texte du résultat, en infobulle et pour les lecteurs d'écran.
export function masteryLabel(stat: MasteryStat | undefined): string | undefined {
  if (stat?.mark) return `${LEVEL_LABELS[levelOf(stat)]} : ton choix`;
  return stat
    ? `${LEVEL_LABELS[levelOf(stat)]} : ${stat.correct} bonne${stat.correct > 1 ? "s" : ""} réponse${stat.correct > 1 ? "s" : ""} sur ${stat.total}`
    : undefined;
}

export function MasteryNote({ stat }: { stat: MasteryStat | undefined }) {
  return stat ? <span className="sr-only">{`, ${masteryLabel(stat)}`}</span> : null;
}

// « Je connais » (vert) et « À revoir » (rouge). Toucher le choix actif le
// retire : la couleur revient aux résultats des exercices. compact : les seuls
// symboles, sur les cartes de la liste. Un <span> : posé aussi dans du texte.
export function KanjiMarkButtons({
  kanji,
  stat,
  onChange,
  compact = false,
}: {
  kanji: string;
  stat: MasteryStat | undefined;
  onChange: (kanji: string, mark: KanjiMarkValue | null) => void;
  compact?: boolean;
}) {
  const options: { mark: KanjiMarkValue; symbol: string; label: string; active: string }[] = [
    { mark: "known", symbol: "✓", label: "Je connais", active: "mastery-good" },
    { mark: "unknown", symbol: "✗", label: "À revoir", active: "mastery-weak" },
  ];

  return (
    <span className="inline-flex gap-1.5" role="group" aria-label={`Où tu en es avec ${kanji}`}>
      {options.map(({ mark, symbol, label, active }) => (
        <button
          key={mark}
          type="button"
          aria-pressed={stat?.mark === mark}
          aria-label={compact ? `${kanji}\u00A0: ${label}` : undefined}
          title={label}
          onClick={() => onChange(kanji, stat?.mark === mark ? null : mark)}
          className={`chip text-xs! ${compact ? "min-h-8! min-w-8! justify-center px-1.5! py-0.5!" : "px-3! py-1!"} ${stat?.mark === mark ? `${active} font-semibold` : ""}`}
        >
          {symbol}
          {compact ? null : ` ${label}`}
        </button>
      ))}
    </span>
  );
}

// Les mêmes boutons, autonomes (fiche d'un kanji, fenêtre d'une leçon) : rien
// sans compte.
export function KanjiMarkPanel({ kanji }: { kanji: string }) {
  const { items, signedIn, setMark } = useKanjiMastery();
  return signedIn ? (
    <KanjiMarkButtons kanji={kanji} stat={items[kanji]} onChange={(target, mark) => void setMark(target, mark)} />
  ) : null;
}

// Légende, affichée seulement quand au moins un élément a été essayé.
export function MasteryLegend({ items }: { items: Record<string, MasteryStat> }) {
  if (Object.keys(items).length === 0) {
    return null;
  }

  return (
    <p className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[var(--muted)] max-md:justify-center">
      <span>Ta progression&nbsp;:</span>
      {(["good", "mid", "weak"] as const).map((level) => (
        <span key={level} className="flex items-center gap-1.5">
          <span className={`mastery-${level} inline-block h-3 w-3 rounded-full border`} aria-hidden="true" />
          {LEVEL_LABELS[level]}
        </span>
      ))}
      <span className="flex items-center gap-1.5">
        <span className="inline-block h-3 w-3 rounded-full border border-[var(--line)]" aria-hidden="true" />
        pas encore essayé
      </span>
    </p>
  );
}
