import type { Metadata } from "next";
import Link from "next/link";

import { ScreenPager } from "@/components/paged-list";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Confidentialité · MoriWords",
  description: "Ce que MoriWords enregistre, pourquoi, qui y a accès et comment exercer tes droits (RGPD).",
  path: "/confidentialite",
});

// Politique de confidentialité (RGPD). À tenir à jour si une nouvelle donnée
// est collectée ou un nouveau prestataire ajouté.
const SECTIONS: Array<{ title: string; paragraphs: string[] }> = [
  {
    title: "Ce que MoriWords enregistre",
    paragraphs: [
      "Ton compte\u00A0: le nom ou pseudo choisi, ton adresse email et ton mot de passe, stocké uniquement sous forme chiffrée (haché). Si tu te connectes avec Google, MoriWords reçoit ton nom, ton email et ta photo de profil Google.",
      "Tes sessions de connexion\u00A0: un cookie de session, l'adresse IP et le navigateur utilisés, pour garder ta connexion active et pouvoir la sécuriser.",
      "Ce que tu crées\u00A0: les textes analysés, tes decks, cartes et historique de révision, ton vocabulaire et tes réponses aux exercices.",
      "Le suivi des coûts\u00A0: pour chaque génération par l'intelligence artificielle, le nombre de tokens consommés et le type d'action, rattachés à ton compte.",
      "La protection contre les abus\u00A0: des compteurs de requêtes par adresse IP, effacés automatiquement après 2 jours.",
      "Tes avis (bouton «\u00A0Donner mon avis\u00A0»)\u00A0: ton message, la page d'où tu l'envoies et, si tu la donnes, ton adresse email pour que je puisse te répondre.",
      "Les erreurs techniques\u00A0: si une page plante dans ton navigateur, le message d'erreur, la page concernée et le type de navigateur sont envoyés automatiquement, pour corriger le bug.",
      "La mesure d'audience\u00A0: le nombre de visites par page, le pays, le type d'appareil et le site d'où tu viens, sans cookie et sans pouvoir t'identifier (Vercel Web Analytics).",
    ],
  },
  {
    title: "Pourquoi",
    paragraphs: [
      "Uniquement pour faire fonctionner le service que tu utilises (base légale\u00A0: l'exécution du service) et le protéger contre les abus (intérêt légitime). Aucune publicité, aucune revente, aucun profilage.",
    ],
  },
  {
    title: "Qui y a accès",
    paragraphs: [
      "Vercel (hébergement du site) et Neon (base de données PostgreSQL), qui stockent les données pour le compte de MoriWords.",
      "Anthropic (Claude)\u00A0: les mots et phrases à traduire, et tes réponses aux exercices à corriger, lui sont envoyés, sans ton nom ni ton email. Anthropic n'utilise pas les données reçues par son API pour entraîner ses modèles.",
      "Google, seulement si tu choisis de te connecter avec Google.",
      "Resend (envoi d'emails), seulement si tu demandes un nouveau mot de passe\u00A0: ton adresse email et le lien de réinitialisation.",
      "Certains de ces prestataires sont situés aux États-Unis\u202F; les transferts s'appuient sur les clauses contractuelles types de la Commission européenne.",
    ],
  },
  {
    title: "Cookies",
    paragraphs: [
      "Uniquement les cookies nécessaires à la connexion (ta session). Ton choix de thème clair ou sombre reste dans le stockage local de ton navigateur, sans être envoyé au serveur. Aucun cookie publicitaire ni de mesure d'audience (la mesure d'audience fonctionne sans cookie), d'où l'absence de bandeau.",
    ],
  },
  {
    title: "Combien de temps",
    paragraphs: [
      "Tant que ton compte existe. Quand tu le supprimes, tout ce qui lui est rattaché est effacé immédiatement\u202F; seul le suivi des coûts garde des compteurs de tokens anonymes (détachés de tout compte). Un avis envoyé sans compte est gardé jusqu'à ce qu'il soit traité, puis effacé sur simple demande.",
    ],
  },
  {
    title: "Tes droits",
    paragraphs: [
      "Tu peux à tout moment télécharger toutes tes données ou supprimer ton compte depuis la page Mon compte. Pour toute autre demande (rectification, opposition, question), écris via la page de contact indiquée dans les mentions légales. Tu peux aussi saisir la CNIL (cnil.fr).",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto max-w-3xl">
        <header className="fade-in-up mb-3 sm:mb-6">
          <h1 className="text-[var(--ink)]">Politique de confidentialité</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">Dernière mise à jour&nbsp;: 28 septembre 2026.</p>
        </header>
        <article className="panel">
          <ScreenPager
            label="Sections de la politique"
            desktopClassName="flex flex-col gap-6"
            screens={SECTIONS.flatMap((section) =>
              // Trois paragraphes par écran au plus, pour tenir sur un téléphone.
              Array.from({ length: Math.ceil(section.paragraphs.length / 3) }, (_, chunk) => ({
                key: `${section.title}-${chunk}`,
                title: section.title,
                content: (
                  <section>
                    <h2 className={`text-[var(--ink)] ${chunk > 0 ? "md:hidden" : ""}`}>
                      {section.title}
                      {chunk > 0 ? " (suite)" : ""}
                    </h2>
                    {section.paragraphs.slice(chunk * 3, chunk * 3 + 3).map((paragraph) => (
                      <p key={paragraph} className="mt-2 text-[var(--ink)] max-md:text-sm">
                        {paragraph}
                      </p>
                    ))}
                  </section>
                ),
              })),
            )}
          />
        </article>
        <p className="mt-4 text-sm text-[var(--muted)]">
          Voir aussi les{" "}
          <Link href="/mentions-legales" className="underline hover:text-[var(--ink)]">
            mentions légales
          </Link>{" "}
          et la page{" "}
          <Link href="/compte" className="underline hover:text-[var(--ink)]">
            Mon compte
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
