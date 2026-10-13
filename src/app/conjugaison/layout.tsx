import type { ReactNode } from "react";

import { conjugationForms } from "@/lib/conjugation/forms";
import { pageMetadata } from "@/lib/seo";

// Page « Conjugaison » (composant client) : ses métadonnées passent par ce layout.
export const metadata = pageMetadata({
  title: "Conjugaison japonaise\u00A0: toutes les formes des verbes · MoriWords",
  description: `Les ${conjugationForms.length} formes des verbes japonais (ます, て, ない, た, potentiel, passif, causatif…) avec leur formation, des exemples et des exercices, en français.`,
  path: "/conjugaison",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
