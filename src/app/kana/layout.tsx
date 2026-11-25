import type { ReactNode } from "react";

import { pageMetadata } from "@/lib/seo";

// Page « Kana » (composant client) : ses métadonnées passent par ce layout.
export const metadata = pageMetadata({
  title: "Hiragana et katakana\u00A0: tableau complet avec romaji · MoriWords",
  description:
    "Les 46 hiragana et katakana de base, les sons voisés et combinés, avec leur prononciation en romaji et l'ordre des traits animé. Gratuit et en français.",
  path: "/kana",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
