import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";

import { AuthForm } from "@/components/auth-form";
import { auth, isGoogleConfigured } from "@/lib/auth/auth";
import { safeRedirectPath } from "@/lib/auth/redirect";
import { isEmailConfigured } from "@/lib/email/send-email";

export default async function SignInPage({ searchParams }: PageProps<"/connexion">) {
  const params = await searchParams;
  const redirectTo = safeRedirectPath(params.suivant);
  // Retour de « nouveau mot de passe » : le confirmer avant de se reconnecter.
  const justReset = params.reinitialise === "1";

  // Déjà connecté : inutile de montrer le formulaire. Vérifié ici avec la
  // vraie session, pas dans src/proxy.ts : un cookie périmé (compte supprimé,
  // session expirée) y renvoyait en boucle vers l'accueil.
  const session = await auth.api.getSession({ headers: await headers() }).catch(() => null);
  if (session) {
    redirect(redirectTo);
  }

  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto max-w-md">
        <header className="fade-in-up mb-6 text-center">
          <h1 className="text-[var(--ink)]">Connexion</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">Retrouve tes decks et ta progression.</p>
        </header>
        {justReset ? (
          <p
            className="mb-4 rounded-xl border border-[var(--success)] bg-[var(--success-soft)] p-3 text-center text-sm text-[var(--ink)]"
            role="status"
          >
            Mot de passe changé&nbsp;: connecte-toi avec le nouveau.
          </p>
        ) : null}
        <AuthForm mode="signin" googleEnabled={isGoogleConfigured} redirectTo={redirectTo} />
        {/* Seulement si l'envoi d'emails est configuré (RESEND_API_KEY, EMAIL_FROM). */}
        {isEmailConfigured ? (
          <p className="mt-4 text-center text-sm">
            <Link href="/mot-de-passe-oublie" className="link-button text-sm!">
              Mot de passe oublié&#8239;?
            </Link>
          </p>
        ) : null}
      </div>
    </main>
  );
}
