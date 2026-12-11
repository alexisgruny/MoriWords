import type { Metadata } from "next";
import Link from "next/link";

import { AccountCtas } from "@/components/account-ctas";
import { LandingDemo } from "@/components/landing-demo";
import { ScreenPager } from "@/components/paged-list";
import { JsonLd, pageMetadata, organizationJsonLd, websiteJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "MoriWords · Apprendre le japonais en français, mot par mot",
  description:
    "Colle une phrase en japonais\u00A0: MoriWords t'explique chaque mot en français et en fait des fiches de révision. Cours gratuits du débutant au N1.",
  // Servie aussi à la racine pour les visiteurs (src/proxy.ts) : une seule
  // adresse de référence pour Google.
  path: "/",
});

// Les trois temps du parcours, dans les mots de Léa (voir PERSONAS.txt).
const STEPS = [
  {
    title: "Colle",
    text: "Une phrase de ton manuel, un article, une bulle de manga, des sous-titres. Ou laisse MoriWords t'en proposer une.",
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
  "Des cours par niveau, du N5 au N1\u00A0: grammaire, exercices écrits et kanji",
  "Export Anki si tu veux garder tes habitudes",
];

// Aperçu de la démo sous l'accroche, sur téléphone seulement (la vraie démo
// est à l'écran suivant ; sans lui, le premier écran restait presque vide).
function HeroPreview() {
  const words = [
    { surface: "明日", reading: "あした" },
    { surface: "も", reading: "も" },
    { surface: "一緒に", reading: "いっしょに" },
    { surface: "頑張ろう", reading: "がんばろう", selected: true },
  ];
  return (
    <figure
      className="panel mt-5 md:hidden"
      aria-label="Exemple : chaque mot d'une phrase japonaise expliqué en français"
    >
      <p className="flex flex-wrap items-end gap-1.5" lang="ja">
        {words.map((word) => (
          <span
            key={word.surface}
            className={`token-card mb-0! flex w-auto! flex-col items-center px-2 py-1 ${word.selected ? "border-[var(--accent)]!" : ""}`}
          >
            <span className="text-xs text-[var(--muted)]">{word.reading}</span>
            <span className="text-xl text-[var(--ink)]">{word.surface}</span>
          </span>
        ))}
        <span className="pb-1.5 text-xl text-[var(--ink)]">！</span>
      </p>
      <figcaption className="mt-3 rounded-xl bg-[var(--tint)] p-3">
        <span className="font-bold text-[var(--ink)]" lang="ja">
          頑張ろう
        </span>
        <span className="text-[var(--ink)]">{" : donnons-nous à fond !"}</span>
        <span className="mt-0.5 block text-xs text-[var(--muted)]">Verbe 頑張る à la forme volitive, niveau N4</span>
      </figcaption>
    </figure>
  );
}

// Page d'accueil publique (visiteurs sans compte, voir src/proxy.ts) : le
// premier contact, pensé mobile d'abord.
export default function WelcomePage() {
  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-12 lg:px-12">
      <JsonLd data={[websiteJsonLd(), organizationJsonLd()]} />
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
                    <p className="eyebrow mb-2">Du débutant au JLPT N1</p>
                    <h1 className="text-[var(--ink)]">Comprends chaque mot de japonais, en français.</h1>
                    <p className="mt-4 text-lg text-[var(--muted)] max-md:mt-2 max-md:text-base">
                      Colle une phrase, MoriWords t&apos;explique chaque mot en français et en fait des fiches de
                      révision. Aucun réglage&nbsp;: ta première fiche est prête en moins d&apos;une minute.
                    </p>
                    <AccountCtas variant="hero" />
                    <HeroPreview />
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
                    <h2 className="text-[var(--ink)]">Tu prépares le JLPT&#8239;?</h2>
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
            { key: "zero", title: "Tu pars de zéro\u202F?", phoneOnly: true, content: <ZeroPanel /> },
            {
              key: "jeux",
              title: "Les mini-jeux",
              content: (
                <section className="panel flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-[var(--ink)]">Envie de jouer d&apos;abord&#8239;?</h2>
                    <p className="mt-1 text-[var(--muted)]">
                      Memory, shiritori, mots croisés en kana… Des mini-jeux sur le vocabulaire N5, sans compte.
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <Link href="/defi" className="primary-button">
                      📅 Défi du jour
                    </Link>
                    <Link href="/jeux" className="secondary-button">
                      🎮 Mini-jeux
                    </Link>
                  </div>
                </section>
              ),
            },
            {
              key: "cta",
              title: "Essayer",
              content: (
                <section className="panel text-center">
                  <h2 className="text-[var(--ink)]">Prête ou prêt à essayer&#8239;?</h2>
                  <p className="mt-2 text-[var(--muted)] max-md:text-sm">Colle ta première réplique dans une minute.</p>
                  <AccountCtas variant="cta" />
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
      <h2 className="text-[var(--ink)]">Tu pars de zéro&#8239;?</h2>
      <p className="mt-3 text-[var(--muted)]">
        Le parcours débutant gratuit t&apos;emmène des hiragana à ton premier texte en 10 leçons de 5 à 10 minutes. Les
        leçons se lisent sans compte.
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
