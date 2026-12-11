import type { Metadata } from "next";

import { AchievementsPanel } from "@/components/achievements-panel";

// Page personnelle (succès gardés dans le navigateur) : rien à indexer.
export const metadata: Metadata = {
  title: "Mes succès · MoriWords",
  robots: { index: false },
};

export default function AchievementsPage() {
  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:gap-6">
        <header className="fade-in-up">
          <p className="eyebrow mb-1 max-md:hidden">Pour s&apos;amuser</p>
          <h1 className="text-[var(--ink)]">Mes succès</h1>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)] sm:mt-3">
            Des badges à débloquer en apprenant&nbsp;: bonnes réponses, combos, leçons validées, mini-jeux. Ils restent
            sur cet appareil, comme les records des jeux.
          </p>
        </header>
        <AchievementsPanel />
      </div>
    </main>
  );
}
