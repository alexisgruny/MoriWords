import { SpeakButton } from "@/components/speak-button";
import { type DiffPart, diffAnswers } from "@/lib/course/answer-diff";

function Parts({ parts, tone }: { parts: DiffPart[]; tone: "wrong" | "right" }) {
  return (
    <>
      {parts.map((part, index) =>
        part.changed ? (
          <mark
            key={index}
            className={`rounded px-0.5 font-bold text-[var(--ink)] ${tone === "wrong" ? "bg-[var(--accent-soft)] line-through decoration-[var(--accent)]" : "bg-[var(--success-soft)]"}`}
          >
            {part.text}
          </mark>
        ) : (
          <span key={index}>{part.text}</span>
        ),
      )}
    </>
  );
}

// Après une erreur : la réponse donnée et la bonne, la différence surlignée.
export function AnswerDiff({ given, expected, speakText }: { given: string; expected: string; speakText?: string }) {
  const diff = diffAnswers(given, expected);
  return (
    <dl className="mt-2 grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-1 text-sm">
      <dt className="text-[var(--muted)]">Ta réponse</dt>
      <dd className="text-lg text-[var(--ink)]" lang="ja">
        <Parts parts={diff.given} tone="wrong" />
      </dd>
      <dt className="text-[var(--muted)]">Bonne réponse</dt>
      <dd className="flex items-center gap-2 text-lg text-[var(--ink)]" lang="ja">
        <span>
          <Parts parts={diff.expected} tone="right" />
        </span>
        <SpeakButton text={speakText ?? expected} label="Écouter la bonne réponse" size="sm" />
      </dd>
    </dl>
  );
}
