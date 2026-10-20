// Erreurs survenues dans le navigateur des visiteurs : envoyées à /admin
// (Feedback de type "erreur") pour être prévenu des bugs de la démo sans
// service externe. Chaque erreur n'est envoyée qu'une fois par onglet.

const MAX_REPORTS_PER_TAB = 5;
const reported = new Set<string>();

// Bruit sans rapport avec le site : extensions, avertissements bénins,
// fonctions appelées par le navigateur intégré d'une appli (HelloTalk :
// « Can't find variable: onHide »).
const IGNORED = [/Can't find variable: on[A-Z]\w*/, /ResizeObserver loop/i, /extension:\/\//i, /^Script error\.?$/i, /Non-Error promise rejection/i, /AbortError/i, /Load failed|Failed to fetch|NetworkError/i];

export function describeError(error: unknown): string {
  if (error instanceof Error) {
    // Message et premières lignes de la pile : de quoi retrouver l'endroit.
    const stack = (error.stack ?? "").split("\n").slice(0, 6).join("\n");
    return `${error.name}: ${error.message}${stack ? `\n${stack}` : ""}`.slice(0, 1800);
  }
  return String(error).slice(0, 1800);
}

export function shouldReport(description: string): boolean {
  return description.trim().length >= 3 && !IGNORED.some((pattern) => pattern.test(description));
}

export function reportClientError(error: unknown, source: "page" | "global") {
  if (typeof window === "undefined" || !navigator.onLine) return;
  const description = describeError(error);
  if (!shouldReport(description) || reported.has(description) || reported.size >= MAX_REPORTS_PER_TAB) return;
  reported.add(description);

  void fetch("/api/feedback", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      kind: "erreur",
      message: `[${source}] ${description}\n\nNavigateur : ${navigator.userAgent.slice(0, 160)}`,
      page: window.location.pathname,
    }),
    keepalive: true,
  }).catch(() => undefined);
}
