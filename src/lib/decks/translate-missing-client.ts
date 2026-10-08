// Enchaîne les appels à une route translate-missing (un deck ou tous les
// decks) jusqu'à ce qu'il ne reste plus de mot à traduire. Les mots dont la
// traduction échoue sont mis de côté pour ne pas boucler dessus.
export async function runTranslateMissing(
  url: string,
  onProgress: (handled: number) => void,
): Promise<{ translated: number; failed: number }> {
  const failedIds = new Set<string>();
  let translated = 0;
  let remaining = 1;

  while (remaining > 0) {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ excludeIds: [...failedIds] }),
    });
    const data = (await response.json()) as {
      translated?: number;
      failedIds?: string[];
      remaining?: number;
    };

    if (!response.ok || typeof data.translated !== "number" || typeof data.remaining !== "number") {
      throw new Error("translate-missing failed");
    }

    translated += data.translated;
    (data.failedIds ?? []).forEach((id) => failedIds.add(id));
    remaining = data.remaining;
    onProgress(translated + failedIds.size);

    if (data.translated === 0 && (data.failedIds ?? []).length === 0) {
      break;
    }
  }

  return { translated, failed: failedIds.size };
}
