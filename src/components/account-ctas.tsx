"use client";

import Link from "next/link";

import { authClient } from "@/lib/auth/auth-client";

// Boutons de compte de la page d'accueil publique (/bienvenue). La page est
// statique (rapidité, référencement) : la session est lue dans le navigateur.
// Visiteur : créer un compte / se connecter ; déjà connecté : reprendre.
export function AccountCtas({ variant }: { variant: "hero" | "cta" }) {
  const { data: session } = authClient.useSession();

  if (session) {
    return variant === "hero" ? (
      <div className="mt-4 flex flex-col gap-3 sm:mt-6 sm:flex-row">
        <Link href="/decks" className="primary-button text-center">
          Reprendre mes révisions
        </Link>
        <Link href="/lecons" className="secondary-button text-center">
          Mes leçons
        </Link>
      </div>
    ) : (
      <Link href="/" className="primary-button mt-5 inline-flex">
        Analyser une réplique →
      </Link>
    );
  }

  return variant === "hero" ? (
    <div className="mt-4 flex flex-col gap-3 sm:mt-6 sm:flex-row">
      <Link href="/inscription" className="primary-button text-center">
        Créer mon compte
      </Link>
      <Link href="/connexion" className="secondary-button text-center">
        J&apos;ai déjà un compte
      </Link>
    </div>
  ) : (
    <Link href="/inscription" className="primary-button mt-5 inline-flex">
      Créer mon compte
    </Link>
  );
}
