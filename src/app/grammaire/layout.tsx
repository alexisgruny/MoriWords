import type { ReactNode } from "react";

import { grammarPoints } from "@/lib/grammar/points";
import { pageMetadata } from "@/lib/seo";

// Page « Grammaire » (composant client) : ses métadonnées passent par ce layout.
// Les pages des points (/grammaire/[pointId]) remplacent titre et adresse canonique.
export const metadata = pageMetadata({
  title: "Grammaire japonaise du JLPT N5 à N1, expliquée en français · MoriWords",
  description: `${grammarPoints.length} points de grammaire japonaise classés par niveau JLPT, avec la règle, des exemples lus et traduits, les pièges à éviter et des exercices.`,
  path: "/grammaire",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
