// Certaines entrées des listes JLPT regroupent plusieurs écritures
// (« キロ; キログラム », « 嘘[うそ] », « 叩[たた]く », « 回る、回す »,
// « スーパー (マーケット) ») : on les découpe en mots réels, ceux que
// l'analyse rencontre. Sans import : utilisé aussi par
// scripts/generate-jlpt-meanings.mjs.
export function jlptWordVariants(entry: string): string[] {
  const variants = new Set<string>();
  for (const part of entry.split(/\s*[;、]\s*/)) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    // 叩[たた]く : écriture en kanji (叩く) et en kana (たたく).
    if (/\[[^\]]+\]/.test(trimmed)) {
      variants.add(trimmed.replace(/\[[^\]]+\]/g, ""));
      variants.add(trimmed.replace(/[一-鿿々]+\[([^\]]+)\]/g, "$1"));
      continue;
    }
    // スーパー (マーケット) : forme courte et forme longue.
    const optional = trimmed.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
    if (optional) {
      variants.add(optional[1]);
      variants.add(`${optional[1]}${optional[2]}`);
      continue;
    }
    variants.add(trimmed);
  }
  return [...variants].filter(Boolean);
}
