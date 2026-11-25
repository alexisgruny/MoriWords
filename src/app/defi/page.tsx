import type { Metadata } from "next";

import { DailyChallenge } from "@/components/daily-challenge";
import { pageMetadata } from "@/lib/seo";

const base = pageMetadata({
  title: "Défi du jour\u00A0: 10 questions de japonais · MoriWords",
  description:
    "Chaque jour, 10 questions de japonais en français, les mêmes pour tout le monde, du débutant au N3. Partage ton score\u202F!",
  path: "/defi",
});

// Image propre au défi (opengraph-image.tsx de ce dossier), à la place de celle du site.
const CHALLENGE_IMAGE = { url: "/defi/opengraph-image", width: 1200, height: 630, alt: "Défi du jour MoriWords" };

export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, images: [CHALLENGE_IMAGE] },
  twitter: { ...base.twitter, images: [CHALLENGE_IMAGE.url] },
};

export default function ChallengePage() {
  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto flex max-w-2xl flex-col gap-3 sm:gap-6">
        <header className="fade-in-up">
          <p className="eyebrow mb-1 max-md:hidden">Pour s&apos;amuser</p>
          <h1 className="text-[var(--ink)]">Défi du jour</h1>
          {/* Une ligne qui se lit d'un coup d'œil ; le détail dans le ⓘ, pour garder l'écran au quiz. */}
          <details className="mt-1 text-sm text-[var(--muted)] sm:mt-2">
            <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              10 questions, les mêmes pour tous.{" "}
              <span
                className="inline-grid h-5 w-5 place-items-center rounded-full border border-[var(--line-strong)] align-middle text-xs font-bold text-[var(--ink)]"
                aria-label="En savoir plus"
              >
                i
              </span>
            </summary>
            <p className="mt-2 leading-6">
              Les questions vont du tout débutant au N3 (le niveau intermédiaire de l&apos;examen officiel de japonais).
              Tu as une seule tentative par question. À la fin, tu vois les corrections expliquées et tu peux partager
              ton score. Un nouveau défi arrive chaque jour à minuit.
            </p>
          </details>
        </header>
        <DailyChallenge />
      </div>
    </main>
  );
}
