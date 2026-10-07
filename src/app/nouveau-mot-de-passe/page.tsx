"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { type FormEvent, Suspense, useState } from "react";

import { authClient } from "@/lib/auth/auth-client";

// Arrivée depuis le lien reçu par email (?token=…, ou ?error=… si le lien a
// expiré) : choix du nouveau mot de passe.
function NewPasswordForm() {
  const router = useRouter();
  const params = useSearchParams();
  const token = params.get("token");
  const linkError = params.get("error");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  if (!token || linkError) {
    return (
      <section className="panel text-center">
        <p className="text-[var(--ink)]">Ce lien n&apos;est plus valable (il expire au bout d&apos;une heure).</p>
        <Link href="/mot-de-passe-oublie" className="primary-button mt-4 inline-flex">
          Recevoir un nouveau lien
        </Link>
      </section>
    );
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (password !== confirmation) {
      setError("Les deux mots de passe ne sont pas identiques.");
      return;
    }
    setSaving(true);
    setError(null);
    const { error: resetError } = await authClient.resetPassword({ newPassword: password, token: token ?? undefined });
    setSaving(false);
    if (resetError) {
      setError("Ce lien n'est plus valable, ou le mot de passe est trop court (8 caractères au moins).");
      return;
    }
    router.push("/connexion?reinitialise=1");
  }

  return (
    <section className="panel">
      <form onSubmit={submit} className="flex flex-col gap-3">
        <label className="flex flex-col gap-1 text-sm font-semibold text-[var(--ink)]">
          Nouveau mot de passe (8 caractères au moins)
          <input
            type="password"
            required
            minLength={8}
            maxLength={128}
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="min-h-11 rounded-xl border border-[var(--line-strong)] bg-[var(--paper)] px-3 font-normal text-[var(--ink)]"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-semibold text-[var(--ink)]">
          Confirme-le
          <input
            type="password"
            required
            minLength={8}
            maxLength={128}
            autoComplete="new-password"
            value={confirmation}
            onChange={(event) => setConfirmation(event.target.value)}
            className="min-h-11 rounded-xl border border-[var(--line-strong)] bg-[var(--paper)] px-3 font-normal text-[var(--ink)]"
          />
        </label>
        {error ? <p className="error-banner">{error}</p> : null}
        <button type="submit" disabled={saving} className="primary-button">
          {saving ? "Enregistrement…" : "Enregistrer le mot de passe"}
        </button>
      </form>
    </section>
  );
}

export default function NewPasswordPage() {
  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto max-w-md">
        <header className="fade-in-up mb-6 text-center">
          <h1 className="text-[var(--ink)]">Nouveau mot de passe</h1>
        </header>
        {/* useSearchParams demande une frontière Suspense (rendu statique de Next). */}
        <Suspense fallback={<div className="skeleton h-48" aria-hidden="true" />}>
          <NewPasswordForm />
        </Suspense>
      </div>
    </main>
  );
}
