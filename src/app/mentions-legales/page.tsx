import type { Metadata } from "next";
import Link from "next/link";

import { FeedbackButton } from "@/components/feedback-button";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Mentions légales · MoriWords",
  description: "Éditeur, hébergeur et contact du site MoriWords.",
  path: "/mentions-legales",
});

// Mentions légales (LCEN). Quand le site deviendra payant, ajouter le statut
// (micro-entreprise), le SIRET et une adresse de contact professionnelle.
export default function LegalNoticePage() {
  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto max-w-3xl">
        <header className="fade-in-up mb-3 sm:mb-6">
          <h1 className="text-[var(--ink)]">Mentions légales</h1>
        </header>
        <article className="panel flex flex-col gap-3 text-[var(--ink)] max-md:text-sm sm:gap-6">
          <section>
            <h2>Éditeur</h2>
            <p className="mt-2">MoriWords est un projet personnel édité par Alexis Gruny.</p>
            <p className="mt-2">
              Contact&nbsp;: par le formulaire ci-dessous, en laissant ton adresse email pour recevoir une réponse.
            </p>
            <FeedbackButton className="secondary-button mt-3 text-sm!" />
          </section>
          <section>
            <h2>Hébergement</h2>
            <p className="mt-2">
              Site&nbsp;: Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (vercel.com).
            </p>
            <p className="mt-2">Base de données&nbsp;: Neon (neon.tech).</p>
          </section>
          <section>
            <h2>Contenus</h2>
            <p className="mt-2">
              {
                "Les traductions, explications, phrases d'exemple et corrections sont générées automatiquement par une intelligence artificielle (Claude, d'Anthropic) et peuvent contenir des erreurs. Les sources des listes JLPT et des kanji sont indiquées en bas de chaque page."
              }
            </p>
          </section>
          <p className="text-sm text-[var(--muted)]">
            Données personnelles&nbsp;: voir la{" "}
            <Link href="/confidentialite" className="underline hover:text-[var(--ink)]">
              politique de confidentialité
            </Link>
            .
          </p>
        </article>
      </div>
    </main>
  );
}
