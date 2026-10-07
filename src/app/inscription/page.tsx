import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { AuthForm } from "@/components/auth-form";
import { auth, isGoogleConfigured } from "@/lib/auth/auth";
import { safeRedirectPath } from "@/lib/auth/redirect";

export default async function SignUpPage({ searchParams }: PageProps<"/inscription">) {
  const redirectTo = safeRedirectPath((await searchParams).suivant);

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
        <header className="fade-in-up mb-3 text-center sm:mb-6">
          <h1 className="text-[var(--ink)]">Créer un compte</h1>
          <p className="mt-2 text-sm text-[var(--muted)] max-md:hidden">
            Tes decks, ta série de jours et tes statistiques, sur tous tes appareils.
          </p>
        </header>
        <AuthForm mode="signup" googleEnabled={isGoogleConfigured} redirectTo={redirectTo} />
      </div>
    </main>
  );
}
