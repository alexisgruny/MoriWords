"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { readApiError } from "@/lib/api-error";

// Bouton de /admin : marque un avis comme traité (ou le remet à traiter),
// puis recharge la liste pour le ranger au bon endroit.
export function AdminFeedbackHandled({ id, handled }: { id: string; handled: boolean }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function toggle() {
    setSaving(true);
    setError(null);
    try {
      const response = await fetch("/api/admin/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, handled: !handled }),
      });
      if (!response.ok) {
        setError(await readApiError(response, "Échec."));
        return;
      }
      router.refresh();
    } catch {
      setError("Échec.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <span className="flex items-center gap-2">
      <button type="button" onClick={() => void toggle()} disabled={saving} className="link-button text-xs!">
        {handled ? "Remettre à traiter" : "✓ Marquer comme traité"}
      </button>
      {error ? <span className="text-xs text-[var(--danger)]">{error}</span> : null}
    </span>
  );
}
