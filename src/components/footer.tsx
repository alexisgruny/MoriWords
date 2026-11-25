import Link from "next/link";

import { FeedbackButton } from "@/components/feedback-button";

// Pied de page affiché en bas de toutes les pages, en miroir de la barre
// de navigation (voir src/components/nav.tsx).
// inMenu : version affichée au bas du menu sur téléphone, où le pied de page
// est masqué (chaque page doit tenir sur un écran).
export default function Footer({ inMenu = false }: { inMenu?: boolean }) {
  return (
    <footer
      className={
        inMenu
          ? "border-t border-[var(--line)]"
          : "mt-16 hidden border-t border-[var(--line)] px-5 sm:px-8 md:block lg:px-12"
      }
    >
      <div
        className={
          inMenu
            ? "flex flex-row-reverse flex-wrap items-start justify-between gap-x-3 gap-y-1 pt-2 text-xs text-[var(--muted)]"
            : "mx-auto flex max-w-6xl flex-col gap-2 py-6 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between"
        }
      >
        <div>
          {inMenu ? null : <p>MoriWords · Analyse et mémorisation du japonais, mot par mot.</p>}
          {/* Crédits repliés : exigés par les licences, mais très longs sur téléphone. */}
          <details className={inMenu ? "text-xs" : "mt-1 text-xs"}>
            <summary className="cursor-pointer transition hover:text-[var(--ink)]">Sources et licences</summary>
            <p className="mt-1 text-xs">
              Niveaux JLPT&nbsp;: listes de{" "}
              <a
                href="https://www.tanos.co.uk/jlpt/"
                target="_blank"
                rel="noreferrer"
                className="underline transition hover:text-[var(--ink)]"
              >
                Jonathan Waller (CC BY)
              </a>{" "}
              et «&nbsp;egg rolls JLPT 10k&nbsp;».
            </p>
            <p className="mt-1 text-xs">
              Kanji&nbsp;: lectures et sens dérivés de KANJIDIC (
              <a
                href="https://www.edrdg.org/edrdg/licence.html"
                target="_blank"
                rel="noreferrer"
                className="underline transition hover:text-[var(--ink)]"
              >
                EDRDG
              </a>
              ) via le paquet{" "}
              <a
                href="https://www.npmjs.com/package/kanji-data"
                target="_blank"
                rel="noreferrer"
                className="underline transition hover:text-[var(--ink)]"
              >
                kanji-data
              </a>{" "}
              (MIT), sens traduits en français par Claude.
            </p>
            <p className="mt-1 text-xs">
              Tracés d&apos;écriture&nbsp;:{" "}
              <a href="/strokes/README.txt" className="underline transition hover:text-[var(--ink)]">
                animCJK (LGPL) et Make Me a Hanzi (Arphic PL)
              </a>
              , animés avec{" "}
              <a
                href="https://github.com/chanind/hanzi-writer"
                target="_blank"
                rel="noreferrer"
                className="underline transition hover:text-[var(--ink)]"
              >
                Hanzi Writer
              </a>{" "}
              (MIT).
            </p>
          </details>
        </div>
        <div className="flex flex-col gap-1 sm:items-end">
          {inMenu ? null : <FeedbackButton className="link-button self-start text-sm! sm:self-end" />}
          <div className="flex gap-3 text-xs">
            <Link href="/confidentialite" className="transition hover:text-[var(--ink)]">
              Confidentialité
            </Link>
            <Link href="/mentions-legales" className="transition hover:text-[var(--ink)]">
              Mentions légales
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
