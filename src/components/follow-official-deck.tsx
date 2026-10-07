"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { readApiError } from "@/lib/api-error";
import { authClient } from "@/lib/auth/auth-client";

// Bouton « Réviser ce deck » d'un deck officiel : crée (ou met à jour) la
// copie liée du compte puis ouvre l'entraînement. Sans compte : inscription.
export function FollowOfficialDeck({
  officialId,
  className = "primary-button",
  label = "Réviser ce deck →",
}: {
  officialId: string;
  className?: string;
  label?: string;
}) {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isPending && !session) {
    return (
      <Link href={`/inscription?suivant=${encodeURIComponent(`/decks/officiels/${officialId}`)}`} className={className}>
        Créer un compte pour réviser →
      </Link>
    );
  }

  async function follow() {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/decks/officiels/${officialId}`, { method: "POST" });
      if (!response.ok) {
        setError(await readApiError(response, "Impossible d'ouvrir ce deck."));
        return;
      }
      const data = (await response.json()) as { deckId: string };
      router.push(`/decks/${data.deckId}`);
    } catch {
      setError("Impossible d'ouvrir ce deck.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <span className="inline-flex flex-col gap-1">
      <button type="button" onClick={() => void follow()} disabled={isLoading || isPending} className={className}>
        {isLoading ? "Ouverture..." : label}
      </button>
      {error ? (
        <span className="text-sm text-[var(--danger)]" role="alert">
          {error}
        </span>
      ) : null}
    </span>
  );
}
