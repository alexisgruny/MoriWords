import type { Metadata } from "next";
import Link from "next/link";

import { LandingDemo } from "@/components/landing-demo";
import { ScreenPager } from "@/components/paged-list";
import { JsonLd, pageMetadata, websiteJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "MoriWords · Apprendre le japonais en français avec tes animes",
  description: "Colle une réplique d'anime ou un passage de manga : MoriWords t'explique chaque mot en français et en fait des fiches de révision. Cours gratuits du débutant au N1.",
  path: "/bienvenue",
});

// Les trois temps du parcours, dans les mots de Léa (voir PERSONAS.txt).
const STEPS = [
  {
    title: "Colle",
    text: "Une réplique de ton anime, les sous-titres d'un épisode entier, une bulle de manga. Ou laisse MoriWords t'en proposer une.",
  },
  {
    title: "Comprends",
    text: "Chaque mot avec sa lecture en hiragana, son sens en français et son niveau JLPT. Fini les ressources en anglais.",
  },
  {
    title: "Retiens",
    text: "Un clic, et le mot devient une fiche, avec des phrases d'exemple. Tu la revois juste avant de l'oublier, 15 minutes par jour suffisent.",
  },
];

const SERIOUS_FEATURES = [
  "Tes traductions en japonais corrigées et expliquées",
  "Un entraînement ciblé sur tes points faibles",
  "Grammaire, conjugaison et plus de 2 000 kanji du JLPT",
  "Un examen blanc par niveau, du N5 au N1, pour mesurer tes progrès",
  "Des cours par niveau, du N5 au N1 : grammaire, exercices écrits et kanji",
  "Export Anki si tu veux garder tes habitudes",
];

// Page d'accueil publique (visiteurs sans compte, voir src/proxy.ts) : le
// premier contact, pensé mobile d'abord.
export default function WelcomePage() {
  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-12 lg:px-12">
      <JsonLd data={websiteJsonLd()} />
      <div className="mx-auto max-w-5xl">
        <ScreenPager
          label="Découvrir MoriWords"
          desktopClassName="flex flex-col gap-14"
          screens={[
            {
              key: "hero",
              title: "Accueil",
              content: (
                <section className="fade-in-up grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
                  <div>
                    <p className="eyebrow mb-2">Le japonais, expliqué en français</p>
                    <h1 className="text-[var(--ink)]">Tes animes deviennent tes cours de japonais.</h1>
                    <p className="mt-4 text-lg text-[var(--muted)] max-md:mt-2 max-md:text-base">
                      Colle une réplique, MoriWords t&apos;explique chaque mot en français et en fait des fiches de révision. Aucun réglage : ta première fiche
                      est prête en moins d&apos;une minute.
                    </p>
                    <div className="mt-4 flex flex-col gap-3 sm:mt-6 sm:flex-row">
                      <Link href="/inscription" className="primary-button text-center">
                        Créer mon compte
                      </Link>
                      <Link href="/connexion" className="secondary-button text-center">
                        J&apos;ai déjà un compte
                      </Link>
                    </div>
                  </div>
                  <div className="max-md:hidden md:grid">
                    <LandingDemo />
                  </div>
                </section>
              ),
            },
            { key: "demo", title: "Essaie", phoneOnly: true, content: <LandingDemo /> },
            {
              key: "steps",
              title: "Comment ça marche",
              content: (
                <section>
                  <h2 className="text-[var(--ink)]">Comment ça marche</h2>
                  <ol className="mt-3 grid gap-3 sm:mt-5 sm:grid-cols-3 sm:gap-4">
                    {STEPS.map((step, index) => (
                      <li key={step.title} className="panel max-md:py-3!">
                        <div className="flex items-center gap-3 sm:block">
                          <span className="step-number" aria-hidden="true">
                            {index + 1}
                          </span>
                          <h3 className="text-lg font-bold text-[var(--ink)] sm:mt-3">{step.title}</h3>
                        </div>
                        <p className="mt-1 text-[var(--muted)] max-md:text-sm">{step.text}</p>
                      </li>
                    ))}
                  </ol>
                </section>
              ),
            },
            {
              key: "jlpt",
              title: "Le JLPT",
              content: (
                <section className="grid gap-3 sm:gap-6 lg:grid-cols-2">
                  <div className="panel">
                    <h2 className="text-[var(--ink)]">Tu prépares le JLPT ?</h2>
                    <ul className="mt-3 flex flex-col gap-2">
                      {SERIOUS_FEATURES.map((feature) => (
                        <li key={feature} className="flex gap-2 text-[var(--ink)]">
                          <span className="text-[var(--accent)]" aria-hidden="true">
                            ✓
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="max-md:hidden md:grid">
                    <ZeroPanel />
                  </div>
                </section>
              ),
            },
            { key: "zero", title: "Tu pars de zéro ?", phoneOnly: true, content: <ZeroPanel /> },
            {
              key: "jeux",
              title: "Les mini-jeux",
              content: (
                <section className="panel flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-[var(--ink)]">Envie de jouer d&apos;abord ?</h2>
                    <p className="mt-1 text-[var(--muted)]">Memory, shiritori, mots croisés en kana… Des mini-jeux sur le vocabulaire N5, sans compte.</p>
                  </div>
                  <Link href="/jeux" className="secondary-button shrink-0">
                    🎮 Voir les mini-jeux
                  </Link>
                </section>
              ),
            },
            {
              key: "cta",
              title: "Essayer",
              content: (
                <section className="panel text-center">
                  <h2 className="text-[var(--ink)]">Prête ou prêt à essayer ?</h2>
                  <p className="mt-2 text-[var(--muted)] max-md:line-clamp-2 max-md:text-sm">Colle ta première réplique dans une minute.</p>
                  <Link href="/inscription" className="primary-button mt-5 inline-flex">
                    Créer mon compte
                  </Link>
                </section>
              ),
            },
          ]}
        />
      </div>
    </main>
  );
}

// Encadré « Tu pars de zéro ? » : à côté du JLPT sur ordinateur, sur son
// propre écran sur téléphone.
function ZeroPanel() {
  return (
    <div className="panel">
      <h2 className="text-[var(--ink)]">Tu pars de zéro ?</h2>
      <p className="mt-3 text-[var(--muted)]">
        Le parcours débutant gratuit t&apos;emmène des hiragana à ton premier texte en 10 leçons de 5 à 10 minutes. Les leçons se lisent sans compte.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link href="/parcours" className="primary-button">
          Voir le parcours débutant
        </Link>
        <Link href="/kana" className="secondary-button">
          Tableau des kana
        </Link>
      </div>
    </div>
  );
}
