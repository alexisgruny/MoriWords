import Link from "next/link";

import { ExerciseStatsPanel } from "@/components/exercise-stats";
import { ScreenPager } from "@/components/paged-list";

const EXERCISE_TYPES = [
  {
    href: "/exercices/kana",
    glyph: "あ",
    title: "Hiragana et katakana",
    description: "Lis-les (au clavier ou en QCM) et apprends à les écrire. Idéal pour débuter.",
  },
  {
    href: "/exercices/grammaire",
    glyph: "文",
    title: "Grammaire",
    description: "Des phrases simples de ton niveau JLPT, en QCM ou à traduire toi-même.",
  },
  {
    href: "/exercices/conjugaison",
    glyph: "活",
    title: "Conjugaison",
    description: "Retrouve la bonne forme d'un verbe (ます, ない, て…), en QCM ou à écrire.",
  },
  {
    href: "/exercices/kanji",
    glyph: "字",
    title: "Kanji",
    description: "Son sens, sa lecture, et comment l'écrire trait par trait.",
  },
  {
    href: "/exercices/vocabulaire",
    glyph: "語",
    title: "Mon vocabulaire",
    description: "Des phrases avec les mots de tes decks, pour les réutiliser.",
  },
];

// Autres façons de s'entraîner, regroupées ici plutôt que dispersées.
const MORE_PRACTICE = [
  {
    href: "/exercices/revision",
    icon: "🎯",
    title: "Mes points faibles",
    description: "Ce que tu rates le plus, en priorité.",
  },
  { href: "/jeux", icon: "🎮", title: "Mini-jeux", description: "Memory, shiritori, répliques d'animes…" },
  { href: "/paliers", icon: "🏅", title: "Examen blanc", description: "40 questions pour valider un niveau." },
];

// Page d'accueil des exercices : un choix de type d'exercice, chacun sur sa
// propre sous-page (composant TranslationExercise avec un source fixe).
export default function ExercisesPage() {
  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <header className="fade-in-up mb-3 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
          <div>
            <p className="eyebrow mb-1 max-md:hidden">S&apos;entraîner</p>
            <h1 className="text-[var(--ink)]">Exercices</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)] max-md:hidden sm:mt-3">
              Choisis un exercice. Pour commencer en douceur, prends le mode QCM&#8239;; ensuite, écris tes réponses
              toi-même.
            </p>
          </div>
        </header>

        <ScreenPager
          label="Écrans des exercices"
          desktopClassName="flex flex-col gap-8"
          screens={[
            {
              key: "exercices",
              title: "Exercices",
              content: (
                // Téléphone : les cinq sur un écran, en cartes plus serrées (tourner
                // une page pour voir les deux derniers cachait Kanji et Vocabulaire).
                <div className="grid gap-2 sm:grid-cols-2 sm:gap-3">
                  {EXERCISE_TYPES.map((type, index) => (
                    <Link
                      key={type.href}
                      href={type.href}
                      className="token-card group fade-in-up mb-0! flex items-center gap-4 max-md:gap-3 max-md:py-2!"
                      style={{ animationDelay: `${index * 60}ms` }}
                    >
                      <span
                        className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)] text-2xl font-bold text-[var(--accent-dark)] max-md:h-11 max-md:w-11 max-md:text-xl"
                        lang="ja"
                        aria-hidden="true"
                      >
                        {type.glyph}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-lg font-semibold text-[var(--ink)] max-md:text-base">
                          {type.title}
                        </span>
                        <span className="mt-1 block text-sm leading-6 text-[var(--muted)] max-md:mt-0 max-md:text-xs max-md:leading-5">
                          {type.description}
                        </span>
                      </span>
                      <span
                        className="shrink-0 text-xl text-[var(--muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent-dark)]"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </Link>
                  ))}
                </div>
              ),
            },
            {
              key: "varier",
              title: "Pour varier",
              content: (
                <section aria-labelledby="varier-title">
                  <h2 id="varier-title" className="mb-3 text-lg font-bold text-[var(--ink)]">
                    Pour varier
                  </h2>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {MORE_PRACTICE.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="token-card mb-0! flex items-center gap-3 transition hover:border-[var(--accent)] max-md:py-2.5!"
                      >
                        <span className="text-2xl" aria-hidden="true">
                          {item.icon}
                        </span>
                        <span className="min-w-0">
                          <span className="block font-semibold text-[var(--ink)]">{item.title}</span>
                          <span className="block text-sm text-[var(--muted)]">{item.description}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              ),
            },
            { key: "stats", title: "Mes statistiques", content: <ExerciseStatsPanel /> },
          ]}
        />
      </div>
    </main>
  );
}
