"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

// Sur téléphone, une page doit tenir sur un écran : les longues listes sont
// découpées en pages (Précédent / Suivant). Sur ordinateur, tout s'affiche.
// resetKey : quand il change (filtre, recherche), on revient à la page 1.
export function useIsPhone(): boolean {
  const [isPhone, setIsPhone] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setIsPhone(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return isPhone;
}

export function PagedList<T>({
  items,
  pageSize,
  resetKey,
  render,
  className,
  label = "éléments",
}: {
  items: T[];
  pageSize: number;
  resetKey?: string;
  render: (item: T, index: number) => ReactNode;
  className?: string;
  label?: string;
}) {
  const isPhone = useIsPhone();
  const [page, setPage] = useState(0);
  const topRef = useRef<HTMLDivElement>(null);
  const [lastKey, setLastKey] = useState(resetKey);

  // Filtre ou recherche changés : retour à la première page.
  if (resetKey !== lastKey) {
    setLastKey(resetKey);
    setPage(0);
  }

  const size = isPhone ? pageSize : items.length || 1;
  const pageCount = Math.max(1, Math.ceil(items.length / size));
  const current = Math.min(page, pageCount - 1);
  const visible = items.slice(current * size, current * size + size);

  function go(next: number) {
    setPage(next);
    topRef.current?.scrollIntoView({ block: "nearest" });
  }

  return (
    <div ref={topRef} className="flex flex-col gap-3">
      <div className={className}>{visible.map((item, index) => render(item, current * size + index))}</div>
      {pageCount > 1 ? (
        <nav className="flex items-center justify-between gap-2" aria-label={`Pages des ${label}`}>
          <button type="button" onClick={() => go(current - 1)} disabled={current === 0} className="secondary-button shrink-0 whitespace-nowrap px-3! py-2!">
            ← Précédent
          </button>
          <span className="text-sm text-[var(--muted)]">
            {current + 1} / {pageCount}
          </span>
          <button
            type="button"
            onClick={() => go(current + 1)}
            disabled={current >= pageCount - 1}
            className="secondary-button shrink-0 whitespace-nowrap px-3! py-2!"
          >
            Suivant →
          </button>
        </nav>
      ) : null}
    </div>
  );
}

// Une page faite de plusieurs blocs (« écrans ») : sur téléphone, un écran à
// la fois avec Précédent / Suivant ; sur ordinateur, tout à la suite.
export function ScreenPager({
  screens,
  label,
  desktopClassName = "flex flex-col gap-5",
}: {
  // phoneOnly : écran ajouté seulement sur téléphone (un bloc que l'ordinateur
  // affiche déjà ailleurs, côte à côte avec un autre).
  screens: { key: string; title: string; content: ReactNode; phoneOnly?: boolean }[];
  label: string;
  desktopClassName?: string;
}) {
  const isPhone = useIsPhone();
  const [index, setIndex] = useState(0);
  const topRef = useRef<HTMLDivElement>(null);
  const current = Math.min(index, screens.length - 1);

  if (!isPhone) {
    return (
      <div className={desktopClassName}>
        {screens
          .filter((screen) => !screen.phoneOnly)
          .map((screen) => (
            <div key={screen.key} className="flex flex-col gap-3">
              {screen.content}
            </div>
          ))}
      </div>
    );
  }

  function go(next: number) {
    setIndex(next);
    topRef.current?.scrollIntoView({ block: "start" });
  }

  return (
    <div ref={topRef} className="flex scroll-mt-4 flex-col gap-3">
      {screens[current].content}
      {screens.length > 1 ? (
        <nav className="flex items-center justify-between gap-2" aria-label={label}>
          <button type="button" onClick={() => go(current - 1)} disabled={current === 0} className="secondary-button shrink-0 whitespace-nowrap px-3! py-2!">
            ← Précédent
          </button>
          <span className="min-w-0 truncate text-center text-xs text-[var(--muted)]">
            {current + 1}/{screens.length}
            {current + 1 < screens.length ? ` · ensuite : ${screens[current + 1].title}` : ""}
          </span>
          <button
            type="button"
            onClick={() => go(current + 1)}
            disabled={current >= screens.length - 1}
            className="primary-button shrink-0 whitespace-nowrap px-3! py-2!"
          >
            Suivant →
          </button>
        </nav>
      ) : null}
    </div>
  );
}

// Variante pour les pages serveur : les éléments arrivent déjà rendus.
export function PagedBlocks({ blocks, pageSize, className, label }: { blocks: ReactNode[]; pageSize: number; className?: string; label?: string }) {
  return <PagedList items={blocks} pageSize={pageSize} className={className} label={label} render={(block) => block} />;
}
