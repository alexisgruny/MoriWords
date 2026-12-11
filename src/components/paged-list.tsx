"use client";

import {
  createContext,
  type ReactNode,
  type RefObject,
  type TouchEvent,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";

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

// Glisser le doigt vers la gauche ou la droite tourne la page, comme les
// boutons (sur téléphone). Ignoré sur le tracé des kana, les champs et les
// listes qui défilent, et quand le geste est surtout vertical.
// null : pas de page dans ce sens.
export function useSwipe(onNext: (() => void) | null, onPrevious: (() => void) | null) {
  const start = useRef<{ x: number; y: number } | null>(null);
  function onTouchStart(event: TouchEvent) {
    const target = event.target as HTMLElement;
    if (event.touches.length !== 1 || target.closest("canvas, input, textarea, [data-no-swipe], [data-scroll-list]")) {
      start.current = null;
      return;
    }
    start.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  }
  function onTouchEnd(event: TouchEvent) {
    const from = start.current;
    start.current = null;
    if (!from || !window.matchMedia("(max-width: 767px)").matches) return;
    const dx = event.changedTouches[0].clientX - from.x;
    const dy = event.changedTouches[0].clientY - from.y;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (dx < 0) onNext?.();
    else onPrevious?.();
  }
  return { onTouchStart, onTouchEnd };
}

// Une liste paginée dans un écran de ScreenPager n'a pas sa propre barre : elle
// confie ses pages à la barre de l'écran (une seule barre, toujours au même
// endroit ; « Suivant » tourne d'abord les pages de la liste).
// active : la liste est dans l'écran affiché (celles des autres écrans, cachés
// sur téléphone, ne s'enregistrent pas).
type InnerPages = { current: number; count: number; label: string; go: (page: number) => void };
type NestedPager = { active: boolean; register: (pages: InnerPages | null) => void };
const NestedPagerContext = createContext<NestedPager | null>(null);

// Vrai une fois dans le navigateur (faux au rendu serveur et à l'hydratation).
const subscribeNothing = () => () => {};
function useMounted(): boolean {
  return useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false,
  );
}

// Hauteur occupée sous l'élément jusqu'en bas de la page : la suite de <main>
// (frères, marges, padding qui réserve la barre fixe) puis ce qui suit <main>
// dans le flux (espace réservé à la barre d'onglets). <main> est étiré
// (flex-1), on mesure donc le bas réel de son contenu.
export function spaceBelow(element: HTMLElement): number {
  const main = element.closest("main");
  if (!main) return 0;
  const bottom = element.getBoundingClientRect().bottom;
  let contentEnd = bottom;
  for (const child of Array.from(main.children)) {
    if (!(child instanceof HTMLElement)) continue;
    const style = getComputedStyle(child);
    if (style.position === "fixed" || style.position === "absolute" || style.display === "none") continue;
    contentEnd = Math.max(contentEnd, child.getBoundingClientRect().bottom + parseFloat(style.marginBottom));
  }
  let below = contentEnd - bottom + parseFloat(getComputedStyle(main).paddingBottom);
  for (let sibling = main.nextElementSibling; sibling; sibling = sibling.nextElementSibling) {
    if (!(sibling instanceof HTMLElement)) continue;
    const style = getComputedStyle(sibling);
    if (style.position === "fixed" || style.position === "absolute" || style.display === "none") continue;
    below += sibling.offsetHeight + parseFloat(style.marginTop) + parseFloat(style.marginBottom);
  }
  return below;
}

// Sur téléphone, étire la zone des écrans jusqu'à la barre Précédent / Suivant :
// le contenu (marge auto) y est centré, quelle que soit sa hauteur.
// exact : hauteur imposée (liste qui défile à l'intérieur de sa carte).
function useFillScreen(ref: RefObject<HTMLElement | null>, enabled: boolean, key: unknown, exact = false) {
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const property = exact ? "height" : "minHeight";
    if (!enabled) {
      element.style[property] = "";
      return;
    }
    const update = () => {
      const top = element.getBoundingClientRect().top + window.scrollY;
      if (exact) {
        // Sa propre hauteur n'entre pas dans le calcul : pas besoin de la remettre à zéro.
        element.style.height = `${Math.max(MIN_SCROLL_HEIGHT, Math.floor(window.innerHeight - top - spaceBelow(element)))}px`;
        return;
      }
      element.style.minHeight = "";
      const target = window.innerHeight - top - spaceBelow(element);
      if (target > element.offsetHeight) element.style.minHeight = `${Math.floor(target)}px`;
    };
    update();
    // La page bouge sans redimensionnement (barre d'onglets chargée, en-tête qui change).
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
      element.style[property] = "";
    };
  }, [ref, enabled, key, exact]);
}

// Une liste qui défile dans sa carte garde au moins quelques lignes visibles.
const MIN_SCROLL_HEIGHT = 240;

// La barre Précédent / Suivant, la même partout. Sur téléphone (fixed), elle
// est fixée juste au-dessus de la barre d'onglets : les boutons ne bougent
// jamais, et restent en place (grisés) au premier et au dernier écran. La
// barre fixe n'existe que sur téléphone (md:hidden) et une fois la page chargée.
export function PagerBar({
  label,
  status,
  canPrevious,
  canNext,
  onPrevious,
  onNext,
  nextLabel = "Suivant →",
  fixed,
}: {
  label: string;
  status: ReactNode;
  canPrevious: boolean;
  canNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
  nextLabel?: string;
  fixed: boolean;
}) {
  const mounted = useMounted();
  useBodyPagerClass(fixed && mounted);
  const bar = (
    <nav className={fixed ? "pager-bar pager-bar-fixed md:hidden" : "pager-bar"} aria-label={label}>
      <button type="button" onClick={onPrevious} disabled={!canPrevious} className="secondary-button pager-button">
        ← Précédent
      </button>
      <span className="min-w-0 flex-1 truncate text-center text-xs text-[var(--muted)]">{status}</span>
      <button type="button" onClick={onNext} disabled={!canNext} className="primary-button pager-button">
        {nextLabel}
      </button>
    </nav>
  );
  if (!fixed) return bar;
  // Rendue dans <body> : un parent animé (transform de fade-in-up) ferait
  // sinon bouger la barre et la passerait sous le contenu.
  return mounted ? createPortal(bar, document.body) : null;
}

// Signale à la page (classe sur <body>) qu'une barre fixe est affichée, pour
// lui réserver sa place en bas de l'écran.
function useBodyPagerClass(active: boolean) {
  useEffect(() => {
    if (!active) return;
    document.body.classList.add("with-pager-bar");
    return () => document.body.classList.remove("with-pager-bar");
  }, [active]);
}

// Le découpage en pages et en écrans se fait en CSS (max-md:hidden) : le
// serveur envoie la même page à tous, déjà juste sur téléphone comme sur
// ordinateur. Basculer la mise en page en JavaScript après le chargement
// retardait l'affichage principal de ~3 s sur un téléphone (Lighthouse).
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
  const nested = useContext(NestedPagerContext);
  const [page, setPage] = useState(0);
  const topRef = useRef<HTMLDivElement>(null);
  const [lastKey, setLastKey] = useState(resetKey);

  // Filtre ou recherche changés : retour à la première page.
  if (resetKey !== lastKey) {
    setLastKey(resetKey);
    setPage(0);
  }

  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  const current = Math.min(page, pageCount - 1);
  const paged = pageCount > 1;
  // Dans un écran de ScreenPager, c'est la barre de l'écran qui tourne les pages.
  const ownBar = paged && !nested;
  useFillScreen(topRef, ownBar && isPhone, `${current}|${items.length}`);

  function go(next: number) {
    setPage(next);
    topRef.current?.scrollIntoView({ block: "nearest" });
  }
  const swipe = useSwipe(
    ownBar && current < pageCount - 1 ? () => go(current + 1) : null,
    ownBar && current > 0 ? () => go(current - 1) : null,
  );

  useEffect(() => {
    if (!nested?.active) return;
    nested.register(paged ? { current, count: pageCount, label, go: setPage } : null);
    return () => nested.register(null);
  }, [nested, paged, current, pageCount, label]);

  return (
    // data-paged-list : repère pour ScreenPager (un écran avec une liste paginée reste seul).
    <div ref={topRef} className="flex flex-col gap-3" data-paged-list={paged ? "" : undefined} {...swipe}>
      <div className={ownBar ? "min-w-0 max-md:my-auto" : "min-w-0"}>
        <div className={className}>
          {items.map((item, index) => (
            // display: contents : l'élément garde sa place dans la grille.
            <div
              key={index}
              className={Math.floor(index / pageSize) === current ? "contents" : "contents max-md:hidden"}
            >
              {render(item, index)}
            </div>
          ))}
        </div>
      </div>
      {ownBar ? (
        <PagerBar
          label={`Pages des ${label}`}
          status={`${current + 1} / ${pageCount}`}
          canPrevious={current > 0}
          canNext={current < pageCount - 1}
          onPrevious={() => go(current - 1)}
          onNext={() => go(current + 1)}
          fixed
        />
      ) : null}
    </div>
  );
}

// Pages de référence : sur téléphone, toute la liste dans la carte, qui défile
// à l'intérieur et occupe exactement l'espace restant (pas de pages à tourner).
// Sur ordinateur, la liste s'affiche en entier. resetKey : retour en haut.
// Hauteur de départ en CSS (avant le chargement), ajustée ensuite au pixel près.
export function ScrollList<T>({
  items,
  resetKey,
  render,
  className,
  label,
}: {
  items: T[];
  resetKey?: string;
  render: (item: T, index: number) => ReactNode;
  className?: string;
  label: string;
}) {
  const isPhone = useIsPhone();
  const scrollRef = useRef<HTMLDivElement>(null);
  useFillScreen(scrollRef, isPhone, items.length, true);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [resetKey]);

  return (
    <div
      ref={scrollRef}
      // Occupe tout l'espace restant : ScreenPager ne regroupe pas son écran.
      data-scroll-list=""
      // Focusable : la liste défile aussi au clavier.
      tabIndex={isPhone ? 0 : undefined}
      aria-label={isPhone ? `Liste des ${label}` : undefined}
      className="max-md:-mx-1 max-md:h-[45dvh] max-md:overflow-y-auto max-md:overscroll-contain max-md:px-1 max-md:pb-1"
    >
      <div className={className}>{items.map((item, index) => render(item, index))}</div>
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
  // title : nom de l'écran lui-même (annoncé « ensuite : … » depuis l'écran d'avant).
  // phoneOnly : écran ajouté seulement sur téléphone (un bloc que l'ordinateur
  // affiche déjà ailleurs, côte à côte avec un autre).
  // desktopOnly : l'inverse, un bloc que le téléphone découpe en écrans phoneOnly
  // (une liste d'exemples en un cadre sur ordinateur, un exemple par écran).
  screens: { key: string; title: string; content: ReactNode; phoneOnly?: boolean; desktopOnly?: boolean }[];
  label: string;
  desktopClassName?: string;
}) {
  const isPhone = useIsPhone();
  const [index, setIndex] = useState(0);
  const fillRef = useRef<HTMLDivElement>(null);
  // Sur téléphone, les écrans courts voisins sont regroupés quand ils tiennent
  // ensemble (une page ne fait plus « vide ») ; null : un écran par groupe.
  const [measuredGroups, setGroups] = useState<number[][] | null>(null);
  // Une lettre par écran (p : téléphone, d : ordinateur seulement) : clé stable
  // pour les effets, le tableau screens étant recréé à chaque rendu.
  const screenKinds = screens.map((screen) => (screen.desktopOnly ? "d" : "p")).join("");
  const phoneScreens = useMemo(
    () => [...screenKinds].flatMap((kind, screenIndex) => (kind === "p" ? [screenIndex] : [])),
    [screenKinds],
  );
  const groups = useMemo(
    () => measuredGroups ?? phoneScreens.map((screenIndex) => [screenIndex]),
    [measuredGroups, phoneScreens],
  );
  const current = Math.min(index, groups.length - 1);
  const shown = groups[current];
  const paged = groups.length > 1;
  const [inner, setInner] = useState<InnerPages | null>(null);
  const activeScreen = useMemo(() => ({ active: true, register: setInner }), []);
  const hiddenScreen = useMemo(() => ({ active: false, register: setInner }), []);

  // Mesure de chaque écran (affiché un instant, avant que le navigateur ne
  // peigne), puis regroupement des voisins tant que l'ensemble tient
  // au-dessus de la barre. Un écran avec une liste paginée ou défilante reste
  // seul : sa liste occupe déjà la place, et une seule liste par barre.
  useLayoutEffect(() => {
    const fill = fillRef.current;
    if (!isPhone || !fill || phoneScreens.length < 2) return;
    const elements = Array.from(fill.children).filter(
      (child): child is HTMLElement => child instanceof HTMLElement && child.dataset.screen !== undefined,
    );
    const heights = elements.map((element) => {
      const previous = element.style.display;
      element.style.display = "flex";
      const height = element.offsetHeight;
      element.style.display = previous;
      return height;
    });
    const alone = elements.map((element) => element.querySelector("[data-paged-list], [data-scroll-list]") !== null);
    const top = fill.getBoundingClientRect().top + window.scrollY;
    const available = window.innerHeight - top - spaceBelow(fill) - pagerBarReserve(fill);
    const next: number[][] = [];
    let height = 0;
    // Les éléments mesurés sont les écrans du téléphone, dans l'ordre : position
    // k dans la mesure = écran phoneScreens[k].
    heights.forEach((screenHeight, position) => {
      const screenIndex = phoneScreens[position];
      const last = next[next.length - 1];
      const canJoin =
        last && !alone[position] && !alone[position - 1] && height + SCREENS_GAP + screenHeight <= available;
      if (canJoin) {
        last.push(screenIndex);
        height += SCREENS_GAP + screenHeight;
      } else {
        next.push([screenIndex]);
        height = screenHeight;
      }
    });
    setGroups(next);
    setIndex(0);
  }, [isPhone, phoneScreens]);

  // Filet de sécurité : un groupe qui déborde (contenu chargé après la mesure)
  // rend son dernier écran au groupe suivant.
  useLayoutEffect(() => {
    const fill = fillRef.current;
    if (!isPhone || !fill || !measuredGroups) return;
    const check = () => {
      const group = measuredGroups[current];
      if (!group || group.length < 2 || document.documentElement.scrollHeight <= window.innerHeight + 1) return;
      setGroups((previous) => {
        if (!previous || previous[current] !== group) return previous;
        const split = [...previous];
        split.splice(current, 1, group.slice(0, -1), [group[group.length - 1]]);
        return split;
      });
    };
    check();
    const observer = new ResizeObserver(check);
    observer.observe(fill);
    return () => observer.disconnect();
  }, [isPhone, measuredGroups, current]);

  function go(next: number) {
    setIndex(next);
    window.scrollTo({ top: 0 });
  }

  const innerNext = inner !== null && inner.current < inner.count - 1;
  const innerPrevious = inner !== null && inner.current > 0;
  const canNext = current < groups.length - 1 || innerNext;
  const canPrevious = current > 0 || innerPrevious;
  const next = () => (innerNext ? inner.go(inner.current + 1) : go(current + 1));
  const previous = () => (innerPrevious ? inner.go(inner.current - 1) : go(current - 1));
  const swipe = useSwipe(paged && canNext ? next : null, paged && canPrevious ? previous : null);
  // Juste le compteur entre les boutons : « ensuite : … » ne tenait pas sur
  // un téléphone et n'apportait rien d'essentiel.
  const status = inner
    ? `${current + 1}/${groups.length} · ${inner.label} ${inner.current + 1}/${inner.count}`
    : `${current + 1}/${groups.length}`;

  return (
    // data-fill : la zone s'étire jusqu'à la barre du bas (CSS, globals.css).
    <div
      ref={fillRef}
      data-fill={paged ? "" : undefined}
      className={`max-md:flex max-md:flex-col max-md:gap-3 ${desktopClassName}`}
      {...swipe}
    >
      {screens.map((screen, screenIndex) => {
        const isShown = shown.includes(screenIndex);
        // Le groupe affiché est centré : marge auto avant le premier écran et après le dernier.
        const margins = isShown
          ? `${screenIndex === shown[0] ? "max-md:mt-auto" : ""} ${screenIndex === shown[shown.length - 1] ? "max-md:mb-auto" : ""}`
          : "max-md:hidden";
        return (
          <div
            key={screen.key}
            data-screen={screen.desktopOnly ? undefined : ""}
            className={`flex min-w-0 flex-col gap-3 ${screen.phoneOnly ? "md:hidden" : ""} ${screen.desktopOnly ? "max-md:hidden" : margins}`}
          >
            <NestedPagerContext.Provider value={isShown ? activeScreen : hiddenScreen}>
              {screen.content}
            </NestedPagerContext.Provider>
          </div>
        );
      })}
      {paged ? (
        <PagerBar
          label={label}
          status={status}
          canPrevious={canPrevious}
          canNext={canNext}
          onPrevious={previous}
          onNext={next}
          fixed
        />
      ) : null}
    </div>
  );
}

// Écart entre deux écrans regroupés (gap-3).
const SCREENS_GAP = 12;

// Place que la barre fixe réservera sous <main> (padding de 3,5rem, voir
// globals.css) si elle ne l'a pas encore fait au moment de la mesure.
function pagerBarReserve(element: HTMLElement): number {
  const main = element.closest("main");
  if (!main || document.body.classList.contains("with-pager-bar")) return 0;
  const reserved = 3.5 * parseFloat(getComputedStyle(document.documentElement).fontSize);
  return Math.max(0, reserved - parseFloat(getComputedStyle(main).paddingBottom));
}

// Variante pour les pages serveur : les éléments arrivent déjà rendus.
export function PagedBlocks({
  blocks,
  pageSize,
  className,
  label,
}: {
  blocks: ReactNode[];
  pageSize: number;
  className?: string;
  label?: string;
}) {
  return <PagedList items={blocks} pageSize={pageSize} className={className} label={label} render={(block) => block} />;
}
