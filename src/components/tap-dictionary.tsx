"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { AddWordsToDeck } from "@/components/add-words-to-deck";
import { SpeakButton } from "@/components/speak-button";
import { useToast } from "@/components/toast-provider";
import { isJapaneseCharacter, isTapDictionaryPath, textWindow } from "@/lib/dictionary/tap";
import { hasKanji } from "@/lib/japanese/script";
import { jlptBadgeClass } from "@/lib/jlpt-badge";

type Word = {
  surface: string;
  reading: string | null;
  lemma: string;
  kind: string;
  level: string;
  meaning: string | null;
};
type Bubble = { x: number; y: number; word: Word | null; loading: boolean };

// Astuce montrée une fois par navigateur (sinon personne ne pense à toucher).
const HINT_KEY = "moriwords-astuce-dictionnaire";
// Ce qui se touche déjà pour autre chose : pas de bulle.
const INTERACTIVE = "a, button, input, textarea, select, label, canvas, svg, [contenteditable], [data-no-dictionary]";

// Texte d'un élément japonais sans ses furigana (<rt>), et position, dans ce
// texte, du caractère sous le doigt (cherché par son rectangle à l'écran : le
// point d'insertion du navigateur tombe entre deux caractères, parfois du
// mauvais côté).
function characterAt(root: Element, x: number, y: number): { text: string; offset: number } | null {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (candidate) =>
      candidate.parentElement?.closest("rt, rp") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
  });
  const range = document.createRange();
  let text = "";
  let offset: number | null = null;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const content = node.textContent ?? "";
    for (let index = 0; offset === null && index < content.length; index += 1) {
      range.setStart(node, index);
      range.setEnd(node, index + 1);
      const box = range.getBoundingClientRect();
      if (x >= box.left && x <= box.right && y >= box.top && y <= box.bottom) offset = text.length + index;
    }
    text += content;
  }
  return offset === null ? null : { text, offset };
}

// Dictionnaire au toucher : sur les pages de contenu, toucher un mot japonais
// montre sa lecture et son sens dans une bulle (sens déjà connus, sans IA).
export function TapDictionary() {
  const pathname = usePathname();
  const enabled = isTapDictionaryPath(pathname);
  const [bubble, setBubble] = useState<Bubble | null>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef(0);
  const { showToast } = useToast();

  useEffect(() => {
    if (!enabled) return;
    try {
      if (window.localStorage.getItem(HINT_KEY)) return;
    } catch {
      return;
    }
    const timer = window.setTimeout(() => {
      showToast("Astuce : touche un mot japonais pour voir sa lecture et son sens.");
      try {
        window.localStorage.setItem(HINT_KEY, "1");
      } catch {
        // Stockage indisponible : l'astuce reviendra.
      }
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [enabled, showToast]);

  useEffect(() => {
    if (!enabled) return;

    async function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      if (!target || bubbleRef.current?.contains(target)) return;
      const root = target.closest('[lang="ja"]');
      if (!root || target.closest(INTERACTIVE) || window.getSelection()?.toString()) {
        setBubble(null);
        return;
      }
      const located = characterAt(root, event.clientX, event.clientY);
      const offset = located?.offset ?? -1;
      if (!located || !isJapaneseCharacter(located.text[offset])) {
        setBubble(null);
        return;
      }
      const request = textWindow(located.text, offset);
      const id = ++requestRef.current;
      setBubble({ x: event.clientX, y: event.clientY, word: null, loading: true });
      try {
        const response = await fetch("/api/mot", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(request),
        });
        const data = (await response.json()) as { word?: Word | null };
        if (id === requestRef.current)
          setBubble((current) => current && { ...current, word: data.word ?? null, loading: false });
      } catch {
        if (id === requestRef.current) setBubble((current) => current && { ...current, loading: false });
      }
    }

    function close(event: KeyboardEvent | Event) {
      if (event instanceof KeyboardEvent && event.key !== "Escape") return;
      setBubble(null);
    }

    document.addEventListener("click", onClick);
    document.addEventListener("keydown", close);
    window.addEventListener("scroll", close, { passive: true });
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", close);
      window.removeEventListener("scroll", close);
    };
  }, [enabled]);

  if (!enabled || !bubble) return null;

  // Sous le doigt, ou au-dessus près du bas de l'écran ; jamais hors de l'écran.
  const width = 260;
  const left = Math.min(Math.max(8, bubble.x - width / 2), window.innerWidth - width - 8);
  const below = bubble.y < window.innerHeight - 200;
  const word = bubble.word;

  return (
    <div
      ref={bubbleRef}
      role="dialog"
      aria-label="Mot touché"
      className="fade-in-up fixed z-50 rounded-xl border border-[var(--line-strong)] bg-[var(--paper)] p-3 text-left shadow-lg"
      style={{ left, width, ...(below ? { top: bubble.y + 16 } : { bottom: window.innerHeight - bubble.y + 16 }) }}
    >
      {bubble.loading ? (
        <p className="text-sm text-[var(--muted)]">Recherche…</p>
      ) : !word ? (
        <p className="text-sm text-[var(--muted)]">Pas de mot reconnu ici.</p>
      ) : (
        <>
          <div className="flex items-start justify-between gap-2">
            <p className="text-2xl font-bold text-[var(--ink)]" lang="ja">
              {word.surface}
            </p>
            <div className="flex items-center gap-1">
              {/^N[1-5]$/.test(word.level) ? <span className={jlptBadgeClass(word.level)}>{word.level}</span> : null}
              <SpeakButton text={word.reading ?? word.surface} label="Écouter le mot" size="sm" />
            </div>
          </div>
          {word.reading && hasKanji(word.surface) ? (
            <p className="text-sm text-[var(--muted)]" lang="ja">
              {word.reading}
            </p>
          ) : null}
          {word.lemma !== word.surface ? (
            <p className="mt-1 text-xs text-[var(--muted)]">
              Forme de base&nbsp;: <span lang="ja">{word.lemma}</span>
            </p>
          ) : null}
          <p className="mt-1 text-sm text-[var(--ink)]">
            {word.meaning ?? <span className="text-[var(--muted)]">Sens pas encore connu.</span>}
          </p>
          <p className="mt-1 text-xs text-[var(--muted)]">{word.kind}</p>
          {/* Sens connu seulement : l'ajout reste gratuit (pas de traduction par Claude). */}
          {word.meaning ? (
            <div className="mt-2">
              <AddWordsToDeck
                key={word.lemma}
                words={[{ written: word.lemma, kana: word.reading ?? word.lemma, fr: word.meaning }]}
              />
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
