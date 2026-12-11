"use client";

import { type FormEvent, useEffect, useState } from "react";

import { FeedbackButton } from "@/components/feedback-button";
import { useToast } from "@/components/toast-provider";
import { readApiError } from "@/lib/api-error";
import { authClient } from "@/lib/auth/auth-client";

type AccessStatus = {
  level: "demo" | "tester" | "owner";
  used: number;
  limit: number;
  // Code testeur accepté, mais adresse e-mail pas encore confirmée.
  awaitingEmailVerification: boolean;
};

// Section « Accès à l'IA » de Mon compte : compte démo (contenu établi, sans
// appel payant), testeur (quota quotidien) ou propriétaire. Un compte démo
// peut saisir un code d'invitation ou demander l'accès.
export function AccessPanel() {
  const { showToast } = useToast();
  const [status, setStatus] = useState<AccessStatus | null>(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [resending, setResending] = useState(false);
  const { data: session } = authClient.useSession();

  useEffect(() => {
    let cancelled = false;
    fetch("/api/access")
      .then((response) => (response.ok ? response.json() : null))
      .then((data: AccessStatus | null) => {
        if (!cancelled && data) setStatus(data);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  async function redeem(event: FormEvent) {
    event.preventDefault();
    setSending(true);
    setError(null);
    try {
      const response = await fetch("/api/access/code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      if (!response.ok) {
        setError(await readApiError(response, "Impossible de vérifier ce code."));
        return;
      }
      const next = (await response.json()) as AccessStatus;
      setStatus(next);
      setCode("");
      showToast(
        next.awaitingEmailVerification
          ? "Code accepté\u202F! Confirme ton adresse e-mail pour activer l'IA."
          : "Bienvenue parmi les testeurs\u202F!",
        "success",
      );
    } catch {
      setError("Impossible de vérifier ce code pour le moment.");
    } finally {
      setSending(false);
    }
  }

  // Renvoie le lien de confirmation (mail perdu, arrivé dans les spams, expiré).
  async function resendVerification() {
    if (!session?.user.email) return;
    setResending(true);
    const { error: resendError } = await authClient.sendVerificationEmail({
      email: session.user.email,
      callbackURL: "/compte",
    });
    setResending(false);
    if (resendError) {
      showToast("Impossible de renvoyer l'e-mail pour le moment.", "error");
    } else {
      showToast(`E-mail envoyé à ${session.user.email}. Pense à regarder dans les spams.`, "success");
    }
  }

  return (
    <section className="panel flex flex-col gap-3" aria-labelledby="access-title">
      <h2 id="access-title" className="text-[var(--ink)]">
        Accès à l&apos;IA
      </h2>
      {status === null ? (
        // Hauteur du cas le plus courant (compte démo et son formulaire) : sinon
        // l'écran du compte saute quand le statut arrive.
        <div className="skeleton h-64 sm:h-40" aria-hidden="true" />
      ) : status.awaitingEmailVerification ? (
        <>
          <p className="text-sm text-[var(--ink)]">
            <span className="mr-2 rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-xs font-semibold text-[var(--accent-dark)]">
              Testeur · en attente
            </span>
            Ton code testeur est accepté. L&apos;accès à l&apos;IA s&apos;active dès que tu confirmes ton adresse e-mail
            {session?.user.email ? <> ({session.user.email})</> : null}, avec le lien que tu as reçu.
          </p>
          <button
            type="button"
            onClick={() => void resendVerification()}
            disabled={resending}
            className="secondary-button self-start text-sm!"
          >
            {resending ? "Envoi…" : "Renvoyer l'e-mail de confirmation"}
          </button>
        </>
      ) : status.level === "demo" ? (
        <>
          <p className="text-sm text-[var(--ink)]">
            <span className="mr-2 rounded-full bg-[var(--tint)] px-2 py-0.5 text-xs font-semibold">Compte démo</span>
            Tout le contenu est à toi&nbsp;: cours, références, jeux, paliers, révisions. Les fonctions qui génèrent
            avec l&apos;IA (traduire un mot jamais vu, exemples, corrections libres) sont réservées aux testeurs pendant
            la démo.
          </p>
          <form onSubmit={redeem} className="flex flex-wrap items-end gap-2">
            <label className="flex min-w-0 flex-1 flex-col gap-1 text-sm font-semibold">
              J&apos;ai un code testeur
              <input
                value={code}
                onChange={(event) => setCode(event.target.value)}
                maxLength={64}
                autoComplete="off"
                className="min-h-11 rounded-xl border border-[var(--line-strong)] bg-[var(--paper)] px-3 font-normal text-[var(--ink)]"
              />
            </label>
            <button type="submit" disabled={sending || code.trim().length === 0} className="primary-button">
              {sending ? "Vérification…" : "Valider"}
            </button>
          </form>
          {error ? <p className="error-banner">{error}</p> : null}
          <FeedbackButton kind="testeur" className="secondary-button self-start text-sm!" />
        </>
      ) : (
        <p className="text-sm text-[var(--ink)]">
          <span className="mr-2 rounded-full bg-[var(--success-soft)] px-2 py-0.5 text-xs font-semibold text-[var(--success-dark)]">
            {status.level === "owner" ? "Propriétaire" : "Testeur"}
          </span>
          {status.used} / {status.limit} générations IA utilisées aujourd&apos;hui. Ce qui est déjà en cache (mots déjà
          traduits, exemples déjà générés) ne compte pas.
          {status.level === "tester" ? " Merci de tester MoriWords\u202F!" : null}
        </p>
      )}
    </section>
  );
}
