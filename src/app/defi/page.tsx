import type { Metadata } from "next";

import { DailyChallenge } from "@/components/daily-challenge";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Défi du jour\u00A0: 10 questions de japonais · MoriWords",
  description: "Chaque jour, 10 questions de japonais en français, les mêmes pour tout le monde, du débutant au N3. Partage ton score\u202F!",
  path: "/defi",
});

export default function ChallengePage() {
  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto flex max-w-2xl flex-col gap-3 sm:gap-6">
        <header className="fade-in-up">
          <p className="eyebrow mb-1 max-md:hidden">Pour s&apos;amuser</p>
          <h1 className="text-[var(--ink)]">Défi du jour</h1>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)] sm:mt-3">
            10 questions, du débutant au N3, les mêmes pour tout le monde aujourd&apos;hui. Une seule tentative, puis partage ton
            score. Un nouveau défi arrive chaque jour à minuit.
          </p>
        </header>
        <DailyChallenge />
      </div>
    </main>
  );
}
