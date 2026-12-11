"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { trackEvent } from "@/lib/analytics/track";
import { authClient } from "@/lib/auth/auth-client";

// Invitation à créer un compte, juste après une réussite (défi, leçon, partie) :
// c'est là qu'on a envie de garder sa progression. Invisible avec un compte
// (et tant que la session se charge, pour ne pas clignoter). Retour à la même
// page après l'inscription.
// compact : une phrase et un lien (pages de référence, où l'écran est déjà plein).
export function SignupInvite({ reason, place, compact = false }: { reason: string; place: string; compact?: boolean }) {
  const { data: session, isPending } = authClient.useSession();
  const pathname = usePathname();
  if (isPending || session) return null;

  const next = encodeURIComponent(pathname);
  const signupHref = `/inscription?suivant=${next}`;
  if (compact) {
    return (
      <p className="rounded-lg bg-[var(--accent-soft)] px-3 py-2 text-sm text-[var(--ink)]">
        {reason}{" "}
        <Link
          href={signupHref}
          onClick={() => trackEvent("invitation_compte_clic", { lieu: place })}
          className="link-button text-sm!"
        >
          Créer un compte gratuit
        </Link>
      </p>
    );
  }
  return (
    <div className="rounded-xl border border-[var(--accent)] bg-[var(--accent-soft)] p-3 text-left">
      <p className="text-sm text-[var(--ink)]">{reason}</p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <Link
          href={signupHref}
          onClick={() => trackEvent("invitation_compte_clic", { lieu: place })}
          className="secondary-button text-sm!"
        >
          Créer un compte gratuit
        </Link>
        <Link href={`/connexion?suivant=${next}`} className="link-button text-sm!">
          Déjà inscrit&#8239;? Se connecter
        </Link>
      </div>
    </div>
  );
}
