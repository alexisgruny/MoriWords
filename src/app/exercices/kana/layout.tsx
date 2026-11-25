import type { ReactNode } from "react";

import { pageMetadata } from "@/lib/seo";

// Exercice de kana (composant client, page publique) : métadonnées par ce layout.
export const metadata = pageMetadata({
  title: "Exercice hiragana et katakana\u00A0: quiz et écriture · MoriWords",
  description:
    "Entraîne-toi à lire et à écrire les hiragana et les katakana\u00A0: quiz, saisie en romaji et tracé trait par trait, corrigés tout de suite. Sans inscription.",
  path: "/exercices/kana",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
