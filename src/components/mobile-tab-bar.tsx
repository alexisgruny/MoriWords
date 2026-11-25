"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { authClient } from "@/lib/auth/auth-client";

type Tab = { href: string; label: string; icon: string };

// Barre d'onglets en bas de l'écran sur téléphone : les rubriques du quotidien
// à un pouce, sans ouvrir le menu (qui garde toutes les autres pages).
// Sans compte, seulement des pages publiques.
const MEMBER_TABS: Tab[] = [
  { href: "/lecons", label: "Leçons", icon: "📖" },
  { href: "/decks", label: "Réviser", icon: "🗂️" },
  { href: "/", label: "Analyser", icon: "🔍" },
  { href: "/exercices", label: "Exercices", icon: "✍️" },
  { href: "/jeux", label: "Jeux", icon: "🎮" },
];

const VISITOR_TABS: Tab[] = [
  { href: "/lecons", label: "Leçons", icon: "📖" },
  { href: "/kana", label: "Kana", icon: "あ" },
  { href: "/kanji", label: "Kanji", icon: "漢" },
  // Le défi du jour plutôt que la grammaire : la porte d'entrée la plus ludique
  // pour un visiteur (la grammaire reste dans le menu).
  { href: "/defi", label: "Défi", icon: "📅" },
  { href: "/jeux", label: "Jeux", icon: "🎮" },
];

function isActive(href: string, pathname: string): boolean {
  if (href === "/") return pathname === "/";
  // « Leçons » couvre aussi le parcours débutant.
  if (href === "/lecons") return pathname.startsWith("/lecons") || pathname.startsWith("/parcours");
  return pathname.startsWith(href);
}

export function MobileTabBar() {
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();

  // Pages de connexion et d'inscription : rien qui détourne du formulaire.
  if (pathname.startsWith("/connexion") || pathname.startsWith("/inscription")) {
    return null;
  }

  // Réserve la place de la barre, pour que le bas de page reste visible. Rendue
  // dès le départ, même avant la session : sinon la page rapetissait une fois
  // la barre affichée, et les écrans des leçons, mesurés trop grands, débordaient.
  const spacer = <div className="h-[calc(3.5rem+1px+env(safe-area-inset-bottom))] md:hidden" aria-hidden="true" />;
  if (isPending) {
    return spacer;
  }

  const tabs = session ? MEMBER_TABS : VISITOR_TABS;

  return (
    <>
      {spacer}
      <nav
        aria-label="Raccourcis"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--line)] bg-[var(--paper)] pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <ul className="mx-auto flex max-w-lg">
          {tabs.map((tab) => {
            const active = isActive(tab.href, pathname);
            return (
              <li key={tab.href} className="flex-1">
                <Link
                  href={tab.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-[0.7rem] font-semibold transition ${
                    active ? "text-[var(--accent-dark)]" : "text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  <span
                    className={`text-lg leading-none ${active ? "" : "opacity-80 grayscale-[40%]"}`}
                    aria-hidden="true"
                  >
                    {tab.icon}
                  </span>
                  {tab.label}
                  <span
                    className={`h-0.5 w-6 rounded-full ${active ? "bg-[var(--accent)]" : "bg-transparent"}`}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
