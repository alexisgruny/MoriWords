"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";

import { authClient } from "@/lib/auth/auth-client";

// Mot de passe oublié : envoie un lien de réinitialisation par email. La
// réponse est la même que l'adresse existe ou non (on ne révèle pas qui a un
// compte).
export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setSending(true);
    setError(null);
    const { error: requestError } = await authClient.requestPasswordReset({
      email,
      redirectTo: "/nouveau-mot-de-passe",
    });
    setSending(false);
    if (requestError) {
      setError("L'envoi a échoué. Réessaie dans quelques minutes.");
      return;
    }
    setSent(true);
  }

  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto max-w-md">
        <header className="fade-in-up mb-6 text-center">
          <h1 className="text-[var(--ink)]">Mot de passe oublié</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Indique ton email&nbsp;: tu recevras un lien pour en choisir un nouveau.
          </p>
        </header>
        <section className="panel">
          {sent ? (
            <p className="text-[var(--ink)]" role="status">
              Si un compte existe avec cette adresse, un email vient de partir. Pense à regarder dans les indésirables.
              Le lien est valable une heure.
            </p>
          ) : (
            <form onSubmit={submit} className="flex flex-col gap-3">
              <label className="flex flex-col gap-1 text-sm font-semibold text-[var(--ink)]">
                Email
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="min-h-11 rounded-xl border border-[var(--line-strong)] bg-[var(--paper)] px-3 font-normal text-[var(--ink)]"
                />
              </label>
              {error ? <p className="error-banner">{error}</p> : null}
              <button type="submit" disabled={sending} className="primary-button">
                {sending ? "Envoi…" : "Recevoir le lien"}
              </button>
            </form>
          )}
          <p className="mt-4 text-center text-sm">
            <Link href="/connexion" className="link-button text-sm!">
              ← Retour à la connexion
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
