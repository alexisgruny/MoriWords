"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type AccessStatus = { level: "demo" | "tester" | "owner"; used: number; limit: number };

function isAccessStatus(value: unknown): value is AccessStatus {
  return typeof value === "object" && value !== null && "level" in value && "used" in value && "limit" in value;
}

// Générations IA utilisées aujourd'hui, près des boutons qui en consomment :
// un testeur voit sa limite avant de la toucher (sinon le blocage surprend).
// Rien pour un compte démo (il n'a pas d'appels) ; refreshKey change après
// chaque traduction pour relire le compteur.
export function AiQuota({ refreshKey }: { refreshKey: number }) {
  const [status, setStatus] = useState<AccessStatus | null>(null);

  useEffect(() => {
    let cancelled = false;
    void fetch("/api/access")
      .then((response) => (response.ok ? response.json() : null))
      .then((data: unknown) => {
        if (!cancelled && isAccessStatus(data)) setStatus(data);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [refreshKey]);

  if (!status || status.level === "demo" || status.limit === 0) {
    return null;
  }

  const left = Math.max(0, status.limit - status.used);
  return (
    <Link
      href="/compte"
      className={`text-xs ${left === 0 ? "font-semibold text-[var(--accent-dark)]" : "text-[var(--muted)]"}`}
      title="Traductions et générations par l'IA (ce qui est déjà en cache ne compte pas)"
    >
      🤖 IA&nbsp;: {status.used}/{status.limit} aujourd&apos;hui
    </Link>
  );
}
