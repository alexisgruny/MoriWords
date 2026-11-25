"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";

import { trackEvent } from "@/lib/analytics/track";
import { authClient } from "@/lib/auth/auth-client";
import { jlptBadgeClass } from "@/lib/jlpt-badge";
import { MAX_TRIAL_TEXT_LENGTH } from "@/lib/security/input-limits";

type DemoToken = { surface: string; reading: string | null; meaning: string | null; note: string; level: string };

// Exemple affiché d'emblée (aucune requête), pour montrer le principe en un clic.
const EXAMPLE_TOKENS: DemoToken[] = [
  { surface: "明日", reading: "あした", meaning: "demain", note: "Nom", level: "N5" },
  {
    surface: "も",
    reading: "も",
    meaning: "aussi",
    note: "Particule qui ajoute «\u00A0aussi\u00A0», «\u00A0même\u00A0»",
    level: "N5",
  },
  { surface: "一緒に", reading: "いっしょに", meaning: "ensemble", note: "Adverbe", level: "N5" },
  {
    surface: "頑張ろう",
    reading: "がんばろう",
    meaning: "donnons-nous à fond\u202F!",
    note: "Verbe 頑張る (faire de son mieux) à la forme volitive\u00A0: «\u00A0faisons…\u202F!\u00A0»",
    level: "N4",
  },
  { surface: "！", reading: null, meaning: null, note: "", level: "" },
];

type TrialToken = {
  surface: string;
  reading: string | null;
  lemma: string;
  kind: string;
  level: string;
  meaning: string | null;
  grammatical: boolean;
};

// Démo de la page d'accueil : l'exemple ci-dessus, puis l'essai sur sa propre
// réplique, sans compte (POST /api/essai : découpage et sens déjà connus,
// jamais d'IA). Un mot sans sens connu invite à créer un compte.
export function LandingDemo() {
  const [tokens, setTokens] = useState<DemoToken[]>(EXAMPLE_TOKENS);
  const [isExample, setIsExample] = useState(true);
  const [selected, setSelected] = useState(3);
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const token = tokens[selected];
  // Déjà connecté : plutôt que « crée ton compte », ouvrir la phrase dans l'analyse complète.
  const { data: session } = authClient.useSession();
  const fullAnalysisHref = `/?texte=${encodeURIComponent(text)}`;

  async function analyze(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setIsLoading(true);
    try {
      const response = await fetch("/api/essai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = (await response.json()) as { tokens?: TrialToken[]; error?: string };
      if (!response.ok || !data.tokens) {
        setError(data.error ?? "L'analyse a échoué, réessaie.");
        return;
      }
      const next = data.tokens.map((entry) => ({
        surface: entry.surface,
        reading: entry.reading && entry.reading !== entry.surface ? entry.reading : null,
        meaning: entry.meaning,
        // Sans note, le mot s'affiche en texte simple (particules, terminaisons).
        note: entry.grammatical
          ? ""
          : entry.lemma !== entry.surface
            ? `${entry.kind} · forme de base\u00A0: ${entry.lemma}`
            : entry.kind,
        level: entry.level === "unknown" ? "" : entry.level,
      }));
      setTokens(next);
      setIsExample(false);
      trackEvent("essai_analyse");
      // Premier mot qui a un sens connu, sinon le premier mot.
      const firstWithMeaning = next.findIndex((entry) => entry.note && entry.meaning);
      setSelected(
        firstWithMeaning >= 0
          ? firstWithMeaning
          : Math.max(
              0,
              next.findIndex((entry) => entry.note),
            ),
      );
    } catch {
      setError("L'analyse a échoué\u00A0: vérifie ta connexion.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="panel">
      <p className="eyebrow mb-3">{isExample ? "Essaie\u00A0: touche un mot" : "Ta phrase\u00A0: touche un mot"}</p>
      {/* Téléphone : une longue phrase défile dans son cadre, l'écran reste fixe. */}
      <p className="flex flex-wrap items-end gap-1.5 max-md:max-h-[24dvh] max-md:overflow-y-auto" lang="ja">
        {tokens.map((entry, index) =>
          entry.note ? (
            <button
              key={`${entry.surface}-${index}`}
              type="button"
              onClick={() => setSelected(index)}
              aria-pressed={index === selected}
              className={`token-card mb-0! flex w-auto! cursor-pointer flex-col items-center px-2 py-1 sm:px-2.5 sm:py-1.5 ${
                index === selected ? "border-[var(--accent)] shadow-[0_0_0_1px_var(--accent)]" : ""
              }`}
            >
              <span className="min-h-4 text-xs text-[var(--muted)]">{entry.reading ?? ""}</span>
              <span className="text-xl text-[var(--ink)] sm:text-2xl">{entry.surface}</span>
            </button>
          ) : (
            <span key={`${entry.surface}-${index}`} className="pb-1.5 text-xl text-[var(--ink)] sm:pb-2 sm:text-2xl">
              {entry.surface}
            </span>
          ),
        )}
      </p>

      {token?.note ? (
        <div className="mt-3 rounded-xl bg-[var(--tint)] p-3 sm:mt-4 sm:p-4" aria-live="polite">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xl font-bold text-[var(--ink)]" lang="ja">
              {token.surface}
            </span>
            {token.level ? <span className={jlptBadgeClass(token.level)}>{token.level}</span> : null}
          </div>
          {token.meaning ? (
            <p className="mt-1 text-lg font-semibold text-[var(--ink)]">{token.meaning}</p>
          ) : (
            <p className="mt-1 text-sm text-[var(--ink)]">
              Pas encore de sens pour ce mot dans l&apos;essai.{" "}
              {session ? (
                <Link href={fullAnalysisHref} className="link-button text-sm!">
                  Ouvre la phrase dans l&apos;analyse complète
                </Link>
              ) : (
                <>
                  <Link href="/inscription" className="link-button text-sm!">
                    Crée ton compte
                  </Link>{" "}
                  pour aller plus loin.
                </>
              )}
            </p>
          )}
          <p className="mt-1 text-sm text-[var(--muted)]">{token.note}</p>
          {/* Après un essai : l'invitation tient dans l'encadré (place comptée sur téléphone). */}
          {isExample || !token.meaning ? null : (
            <p className="mt-2 text-sm text-[var(--muted)]">
              {session ? (
                <Link href={fullAnalysisHref} className="link-button text-sm!">
                  Ajoute ces mots à tes decks&nbsp;: analyse complète →
                </Link>
              ) : (
                <>
                  <Link href="/inscription" className="link-button text-sm!">
                    Crée ton compte
                  </Link>{" "}
                  pour garder ces mots en fiches.
                </>
              )}
            </p>
          )}
        </div>
      ) : null}

      {isExample ? (
        <p className="mt-3 text-sm text-[var(--muted)] sm:mt-4">
          Toute la phrase&nbsp;:{" "}
          <span className="font-semibold text-[var(--ink)]">
            «&nbsp;Demain aussi, on se donne à fond ensemble&#8239;!&nbsp;»
          </span>
        </p>
      ) : null}

      {/* Essai sur sa propre réplique, sans compte. */}
      <form onSubmit={analyze} className="mt-3 flex flex-col gap-2 border-t border-[var(--line)] pt-3 sm:mt-4 sm:pt-4">
        <label className="text-sm font-semibold text-[var(--ink)]" htmlFor="landing-trial">
          À toi&nbsp;: colle une réplique en japonais
        </label>
        <div className="flex gap-2">
          <input
            id="landing-trial"
            value={text}
            onChange={(event) => setText(event.target.value)}
            maxLength={MAX_TRIAL_TEXT_LENGTH}
            placeholder="例：今日は楽しかった！"
            lang="ja"
            className="min-h-11 min-w-0 flex-1 rounded-xl border border-[var(--line-strong)] bg-[var(--paper)] px-3 text-[var(--ink)]"
          />
          <button type="submit" disabled={isLoading || !text.trim()} className="primary-button shrink-0">
            {isLoading ? "…" : "Analyser"}
          </button>
        </div>
        {error ? <p className="error-banner">{error}</p> : null}
      </form>
    </div>
  );
}
