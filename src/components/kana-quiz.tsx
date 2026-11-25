"use client";

import { FormEvent, useRef, useState } from "react";

import { SessionSummary, useReportRunning } from "@/components/exercise-session";

import { ChoiceMark } from "@/components/choice-mark";
import { ComboBadge, useCombo } from "@/components/combo";
import { ProgressBar } from "@/components/progress-bar";
import { SpeakButton } from "@/components/speak-button";
import { authClient } from "@/lib/auth/auth-client";
import { KANA, KANA_GROUP_LABELS, type KanaEntry, type KanaGroup, isCorrectKanaAnswer } from "@/lib/kana/kana";
import { shuffle } from "@/lib/shuffle";

type ScriptChoice = "hiragana" | "katakana" | "both";

const SCRIPT_CHOICES: Array<{ value: ScriptChoice; label: string }> = [
  { value: "hiragana", label: "Hiragana" },
  { value: "katakana", label: "Katakana" },
  { value: "both", label: "Les deux" },
];
const GROUPS: KanaGroup[] = ["base", "dakuten", "combo"];

// Exercice de lecture des kana : un kana s'affiche, l'élève tape son romaji.
// Corrigé localement (une seule lecture possible par kana, variantes comme
// "si"/"shi" acceptées) : ni appel à Claude ni requête serveur.
// QCM : 3 leurres de la même écriture et du même groupe (sons proches).
function buildChoices(entry: KanaEntry): string[] {
  const others = [
    ...new Set(
      KANA.filter(
        (other) => other.script === entry.script && other.group === entry.group && other.romaji !== entry.romaji,
      ).map((other) => other.romaji),
    ),
  ];
  return shuffle([entry.romaji, ...shuffle(others).slice(0, 3)]);
}

// format "choice" : 4 romaji au choix au lieu de les taper (plus facile).
// preset : écriture et groupes imposés (leçon du parcours), sans sélecteurs.
// onAnswered : appelé à chaque réponse (le parcours compte les bonnes).
export function KanaQuiz({
  format = "type",
  preset,
  onAnswered,
}: {
  format?: "type" | "choice";
  preset?: { script: "hiragana" | "katakana"; groups: KanaGroup[] };
  onAnswered?: (correct: boolean) => void;
}) {
  const { data: session } = authClient.useSession();
  const [scriptChoice, setScriptChoice] = useState<ScriptChoice>(preset?.script ?? "hiragana");
  const [groups, setGroups] = useState<Set<KanaGroup>>(new Set(preset?.groups ?? ["base"]));
  const [queue, setQueue] = useState<KanaEntry[]>([]);
  const [position, setPosition] = useState(0);
  const [answer, setAnswer] = useState("");
  const [lastResult, setLastResult] = useState<{ correct: boolean; entry: KanaEntry } | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [missed, setMissed] = useState<KanaEntry[]>([]);
  // Choix du QCM, tirés au lancement de la série (un jeu par kana).
  const [choices, setChoices] = useState<string[][]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const { combo, register } = useCombo();

  const pool = KANA.filter(
    (entry) => (scriptChoice === "both" || entry.script === scriptChoice) && groups.has(entry.group),
  );
  const current = queue[position];
  const isFinished = queue.length > 0 && position >= queue.length;
  // Série lancée : les réglages laissent la place au quiz.
  const running = queue.length > 0;
  useReportRunning(running);
  const summary = [
    SCRIPT_CHOICES.find((choice) => choice.value === scriptChoice)?.label,
    GROUPS.filter((group) => groups.has(group))
      .map((group) => KANA_GROUP_LABELS[group])
      .join(", "),
  ].join(" · ");

  function start(entries: KanaEntry[]) {
    const shuffled = shuffle(entries);
    setQueue(shuffled);
    setChoices(shuffled.map(buildChoices));
    setPosition(0);
    setAnswer("");
    setLastResult(null);
    setCorrectCount(0);
    setMissed([]);
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  // Changer un réglage arrête la série en cours (elle ne correspondrait plus).
  function resetSession() {
    setQueue([]);
    setPosition(0);
    setLastResult(null);
  }

  function toggleGroup(group: KanaGroup) {
    setGroups((current) => {
      const next = new Set(current);
      if (next.has(group) && next.size > 1) {
        next.delete(group);
      } else {
        next.add(group);
      }
      return next;
    });
    resetSession();
  }

  function goNext() {
    setLastResult(null);
    setAnswer("");
    setPosition((value) => value + 1);
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  // Entrée valide la réponse, puis une seconde fois passe au kana suivant.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!current) {
      return;
    }

    if (lastResult) {
      goNext();
      return;
    }

    if (answer.trim()) {
      evaluate(answer);
    }
  }

  function evaluate(value: string) {
    if (!current || lastResult) {
      return;
    }

    const correct = isCorrectKanaAnswer(current, value);
    onAnswered?.(correct);
    register(correct);
    setLastResult({ correct, entry: current });

    // Trace pour les statistiques et les couleurs de la page Kana, seulement
    // avec un compte (le quiz reste ouvert à tous). Un échec n'a pas d'effet.
    if (session) {
      void fetch("/api/exercise-attempts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: "kana", focus: current.kana, correct }),
      }).catch(() => undefined);
    }

    if (correct) {
      setCorrectCount((value) => value + 1);
    } else {
      setMissed((list) => (list.some((entry) => entry.kana === current.kana) ? list : [...list, current]));
    }
  }

  const chipClass = (isActive: boolean) =>
    `chip ${isActive ? "border-[var(--accent)]! bg-[var(--accent)]! text-white!" : ""}`;

  return (
    <section className="panel">
      {/* Pendant une série, la consigne laisse la place au quiz sur téléphone. */}
      <p className={`mb-4 text-sm text-[var(--muted)] ${running && !preset ? "max-md:hidden" : ""}`}>
        {format === "choice"
          ? "Regarde le kana et choisis sa prononciation parmi 4."
          : "Regarde le kana et tape sa prononciation en romaji."}
      </p>

      {preset ? null : running ? (
        <SessionSummary summary={summary} onChangeOptions={resetSession} />
      ) : (
        <>
          <div className="mr-3 mb-2 inline-flex flex-wrap gap-1.5 align-top" role="group" aria-label="Écriture">
            {SCRIPT_CHOICES.map((choice) => (
              <button
                key={choice.value}
                type="button"
                aria-pressed={scriptChoice === choice.value}
                onClick={() => {
                  setScriptChoice(choice.value);
                  resetSession();
                }}
                className={chipClass(scriptChoice === choice.value)}
              >
                {choice.label}
              </button>
            ))}
          </div>
          <div className="mb-4 inline-flex flex-wrap gap-1.5 align-top" role="group" aria-label="Groupes de kana">
            {GROUPS.map((group) => (
              <button
                key={group}
                type="button"
                aria-pressed={groups.has(group)}
                onClick={() => toggleGroup(group)}
                className={chipClass(groups.has(group))}
              >
                {KANA_GROUP_LABELS[group]}
              </button>
            ))}
          </div>
        </>
      )}

      {queue.length === 0 ? (
        <button type="button" onClick={() => start(pool)} className="primary-button">
          Commencer ({pool.length} kana) →
        </button>
      ) : isFinished ? (
        <div className="fade-in-up rounded-2xl border border-[var(--line)] bg-[var(--tint)] p-5 text-center">
          <p className="text-lg font-semibold text-[var(--ink)]">Série terminée&#8239;!</p>
          <p className="mono mt-1 text-3xl font-bold text-[var(--ink)]">
            {correctCount} / {queue.length}
          </p>
          <div className="mx-auto mt-3 max-w-xs">
            <ProgressBar rate={correctCount / queue.length} />
          </div>

          {missed.length > 0 ? (
            <div className="mt-4">
              <p className="eyebrow">À revoir</p>
              <p className="mt-2 flex flex-wrap justify-center gap-2">
                {missed.map((entry) => (
                  <span key={entry.kana} className="rounded-lg bg-[var(--paper)] px-2.5 py-1 text-sm">
                    <span lang="ja" className="text-lg font-bold">
                      {entry.kana}
                    </span>{" "}
                    <span className="text-[var(--accent-dark)]">{entry.romaji}</span>
                  </span>
                ))}
              </p>
            </div>
          ) : null}

          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {missed.length > 0 ? (
              <button type="button" onClick={() => start(missed)} className="primary-button">
                Revoir mes {missed.length} erreur{missed.length > 1 ? "s" : ""}
              </button>
            ) : null}
            <button type="button" onClick={() => start(pool)} className="secondary-button">
              Recommencer
            </button>
          </div>
        </div>
      ) : current ? (
        <div>
          {/* Hauteur fixe : le badge de série, en apparaissant, faisait bouger la carte. */}
          <div className="mb-3 flex h-6 items-center justify-between text-xs text-[var(--muted)]">
            <span>
              {position + 1} / {queue.length}
            </span>
            <ComboBadge combo={combo} />
            <span className="mono">
              {correctCount} bonne{correctCount > 1 ? "s" : ""} réponse{correctCount > 1 ? "s" : ""}
            </span>
          </div>
          <div className="mb-3">
            <ProgressBar rate={position / queue.length} />
          </div>

          <div
            key={current.kana + position}
            className="fade-in-up rounded-2xl border border-[var(--line)] bg-[var(--tint)] py-[1.5dvh] text-center sm:py-8"
          >
            {/* Taille liée à la hauteur de l'écran : la carte, les 4 choix et la
                barre du bas tiennent ensemble même sur un petit téléphone. */}
            <span className="text-[clamp(2.75rem,8dvh,4.5rem)] leading-tight font-bold text-[var(--ink)]" lang="ja">
              {current.kana}
            </span>
          </div>

          {format === "choice" ? (
            <div className="mt-4">
              <div className="grid grid-cols-2 gap-2">
                {(choices[position] ?? []).map((choice) => {
                  const isRight = lastResult !== null && choice === current.romaji;
                  const isWrongPick = lastResult !== null && !lastResult.correct && choice === answer;
                  return (
                    <button
                      key={choice}
                      type="button"
                      disabled={lastResult !== null}
                      onClick={() => {
                        setAnswer(choice);
                        evaluate(choice);
                      }}
                      className={`min-h-12 cursor-pointer rounded-xl border px-4 py-2.5 text-lg font-semibold text-[var(--ink)] transition disabled:cursor-default ${
                        isRight
                          ? "border-[var(--success)] bg-[var(--success-soft)]"
                          : isWrongPick
                            ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                            : "border-[var(--line-strong)] bg-[var(--paper)] hover:border-[var(--ink)]"
                      }`}
                    >
                      {choice}
                      <ChoiceMark right={isRight} wrong={isWrongPick} />
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-4 flex flex-wrap gap-3">
              <input
                ref={inputRef}
                value={answer}
                onChange={(event) => {
                  if (!lastResult) setAnswer(event.target.value);
                }}
                placeholder="romaji (ex. ka)"
                aria-label="Prononciation en romaji"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                className="min-h-11 min-w-0 flex-1 border border-[var(--line-strong)] bg-[var(--paper)] px-3 py-2 text-lg text-[var(--ink)] outline-none"
              />
              <button type="submit" disabled={!lastResult && !answer.trim()} className="primary-button">
                {lastResult ? "Suivant →" : "Vérifier"}
              </button>
            </form>
          )}

          {/* Zone de hauteur fixe : la correction prend la place de la consigne.
              Sans elle, la page changeait de hauteur à chaque réponse et sautait
              (surtout clavier ouvert, quand le contenu dépasse l'écran). */}
          <div className={`mt-2 ${format === "choice" ? "min-h-[3.75rem]" : "min-h-[5.5rem]"}`} aria-live="polite">
            {lastResult ? (
              <div
                role="status"
                className={`fade-in-up flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold ${
                  lastResult.correct
                    ? "border-[var(--success)] bg-[var(--success-soft)] text-[var(--success-dark)]"
                    : "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-dark)]"
                }`}
              >
                <p>
                  {/* QCM : une seule ligne avec le bouton (la couleur dit déjà juste ou faux). */}
                  {format === "choice"
                    ? lastResult.correct
                      ? "✓ "
                      : "✗ "
                    : lastResult.correct
                      ? "✓ Bonne réponse\u00A0: "
                      : "✗ C'était\u00A0: "}
                  <span lang="ja">{lastResult.entry.kana}</span> = {lastResult.entry.romaji}
                  <span className={`ml-2 font-normal opacity-80 ${format === "choice" ? "hidden" : ""}`}>
                    (<span lang="ja">{lastResult.entry.counterpart}</span> en{" "}
                    {lastResult.entry.script === "hiragana" ? "katakana" : "hiragana"})
                  </span>
                  <SpeakButton text={lastResult.entry.kana} label="Écouter" size="sm" className="ml-2 align-middle" />
                </p>
                {format === "choice" ? (
                  <button type="button" onClick={goNext} className="primary-button shrink-0 px-4! py-2!">
                    Suivant →
                  </button>
                ) : null}
              </div>
            ) : format === "type" ? (
              <p className="text-xs text-[var(--muted)]">
                <span className="kbd">Entrée</span> pour vérifier, puis encore pour passer au suivant.
              </p>
            ) : (
              <p className="text-xs text-[var(--muted)]">Choisis la bonne prononciation.</p>
            )}
          </div>
        </div>
      ) : null}
    </section>
  );
}
