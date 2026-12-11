"use client";

import { useState } from "react";

import { readApiError } from "@/lib/api-error";

// Bouton de /admin : passe un compte de démo à testeur (ou l'inverse).
export function AdminAccessToggle({
  userId,
  initialLevel,
}: {
  userId: string;
  initialLevel: "demo" | "tester" | "owner";
}) {
  const [level, setLevel] = useState(initialLevel);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  if (level === "owner") {
    return <span className="text-xs font-semibold text-[var(--muted)]">Propriétaire</span>;
  }

  async function toggle() {
    const next = level === "tester" ? "demo" : "tester";
    setSaving(true);
    setError(null);
    try {
      const response = await fetch("/api/admin/access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, access: next }),
      });
      if (!response.ok) {
        setError(await readApiError(response, "Échec."));
        return;
      }
      setLevel(next);
    } catch {
      setError("Échec.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <span className="flex items-center gap-2">
      <span
        className={`rounded-full px-2 py-0.5 text-xs font-semibold ${level === "tester" ? "bg-[var(--success-soft)] text-[var(--success-dark)]" : "bg-[var(--tint)]"}`}
      >
        {level === "tester" ? "Testeur" : "Démo"}
      </span>
      <button type="button" onClick={toggle} disabled={saving} className="link-button text-xs!">
        {level === "tester" ? "Repasser en démo" : "Passer testeur"}
      </button>
      {error ? <span className="text-xs text-[var(--danger)]">{error}</span> : null}
    </span>
  );
}
