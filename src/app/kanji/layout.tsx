import type { ReactNode } from "react";

import { JLPT_KANJI } from "@/lib/kanji/kanji";
import { pageMetadata } from "@/lib/seo";

// Page « Kanji » (composant client) : ses métadonnées passent par ce layout.
export const metadata = pageMetadata({
  title: "Kanji du JLPT N5 à N1\u00A0: sens en français et lectures · MoriWords",
  description: `Les ${JLPT_KANJI.length.toLocaleString("fr-FR")} kanji du JLPT, du N5 au N1, avec leur sens en français, leurs lectures on'yomi et kun'yomi et l'ordre des traits. Recherche par kanji, lecture ou sens.`,
  path: "/kanji",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
