export const PLATFORMS = ["desktop", "mobile", "app"] as const;
export type Platform = (typeof PLATFORMS)[number];

export function isPlatform(value: unknown): value is Platform {
  return typeof value === "string" && (PLATFORMS as readonly string[]).includes(value);
}

type Signals = { standalone: boolean; userAgent: string; coarsePointer: boolean };

// « app » = lancée depuis l'écran d'accueil (plein écran, sans barre
// d'adresse), quel que soit l'appareil. Sinon téléphone ou tablette d'après
// le user agent (iPad récent : se dit Macintosh, mais avec un écran tactile).
export function classifyPlatform({ standalone, userAgent, coarsePointer }: Signals): Platform {
  if (standalone) {
    return "app";
  }
  if (/Android|iPhone|iPad|iPod|Mobile/i.test(userAgent) || (/Macintosh/.test(userAgent) && coarsePointer)) {
    return "mobile";
  }
  return "desktop";
}

export function detectPlatform(): Platform {
  const navigatorWithStandalone = navigator as Navigator & { standalone?: boolean };
  return classifyPlatform({
    standalone: window.matchMedia("(display-mode: standalone)").matches || navigatorWithStandalone.standalone === true,
    userAgent: navigator.userAgent,
    coarsePointer: window.matchMedia("(pointer: coarse)").matches,
  });
}
