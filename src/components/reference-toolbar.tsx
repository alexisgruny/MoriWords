"use client";

import type { ReactNode } from "react";

import { GRAMMAR_LEVELS, type GrammarLevel } from "@/lib/grammar/points";

// Barre de filtres commune aux pages de référence (grammaire, conjugaison,
// kanji), qui dupliquaient chacune le même code : niveaux JLPT en pastilles
// avec leur nombre d'éléments, puis une recherche. Collée en haut de l'écran
// pendant le défilement (à partir de la largeur tablette), pour pouvoir
// changer de niveau ou de recherche au milieu d'une longue liste (~2 200
// kanji) sans remonter.
export function ReferenceToolbar({
  level,
  onLevelChange,
  counts,
  total,
  query,
  onQueryChange,
  placeholder,
  searchLabel,
  searchLang,
  extra,
}: {
  level: GrammarLevel | "all";
  onLevelChange: (level: GrammarLevel | "all") => void;
  counts: Record<GrammarLevel, number>;
  total: number;
  query: string;
  onQueryChange: (query: string) => void;
  placeholder: string;
  searchLabel: string;
  searchLang?: string;
  extra?: ReactNode;
}) {
  const options: Array<{ value: GrammarLevel | "all"; label: string; count: number }> = [
    { value: "all", label: "Tous", count: total },
    ...GRAMMAR_LEVELS.map((candidate) => ({ value: candidate, label: candidate, count: counts[candidate] })),
  ];

  return (
    // Une seule ligne : la recherche, puis le niveau (menu déroulant sur
    // téléphone, pastilles sur ordinateur). La place gagnée va à la liste.
    <div className="-mx-1 mb-2 bg-[var(--paper)] px-1 pt-1 pb-2 sm:mb-4 sm:pb-3 md:sticky md:top-0 md:z-10">
      <div className="flex items-center gap-2 md:gap-3">
        <div className="min-w-0 flex-1">
          <SearchField
            value={query}
            onChange={onQueryChange}
            placeholder={placeholder}
            label={searchLabel}
            lang={searchLang}
          />
        </div>
        <div className="md:hidden">
          <CompactSelect options={options} value={level} onChange={onLevelChange} label="Niveau JLPT" />
        </div>
        <div className="shrink-0 max-md:hidden">
          <FilterChips options={options} value={level} onChange={onLevelChange} label="Niveau JLPT" />
        </div>
      </div>
      {extra ? <div className="mt-2 flex justify-end max-md:hidden">{extra}</div> : null}
    </div>
  );
}

// Pastilles sur ordinateur, menu déroulant sur téléphone : une seule ligne
// au lieu d'une ou deux de pastilles sur un petit écran.
export function ResponsiveChoice<T extends string>(props: {
  options: Array<{ value: T; label: string; count?: number }>;
  value: T;
  onChange: (value: T) => void;
  label: string;
}) {
  return (
    <>
      <div className="md:hidden">
        <CompactSelect {...props} />
      </div>
      <div className="max-md:hidden">
        <FilterChips {...props} />
      </div>
    </>
  );
}

// Choix unique en menu déroulant natif : une seule case au lieu d'une ou deux
// lignes de pastilles (le téléphone ouvre son propre sélecteur).
export function CompactSelect<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: Array<{ value: T; label: string; count?: number }>;
  value: T;
  onChange: (value: T) => void;
  label: string;
}) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value as T)}
      aria-label={label}
      className="min-h-11 max-w-36 cursor-pointer rounded-none border border-[var(--line-strong)] bg-[var(--paper)] px-2.5 py-2 text-sm font-semibold text-[var(--ink)]"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
          {option.count !== undefined ? ` (${option.count})` : ""}
        </option>
      ))}
    </select>
  );
}

// Groupe de pastilles à choix unique, chacune avec son nombre d'éléments
// (facultatif). Sur téléphone, les pastilles passent à la ligne, centrées.
export function FilterChips<T extends string>({
  options,
  value,
  onChange,
  label,
  scrollOnPhone = false,
}: {
  options: Array<{ value: T; label: string; count?: number }>;
  value: T;
  onChange: (value: T) => void;
  label: string;
  // Beaucoup de filtres : une seule ligne qui défile sur téléphone (sur
  // plusieurs lignes, ils repoussaient la liste sous la barre du bas).
  scrollOnPhone?: boolean;
}) {
  return (
    <div
      className={
        scrollOnPhone
          ? "flex gap-1.5 max-md:-mx-1 max-md:overflow-x-auto max-md:px-1 max-md:pb-1 md:flex-wrap"
          : "flex flex-wrap gap-1.5 max-md:justify-center"
      }
      role="group"
      aria-label={label}
    >
      {options.map((option) => {
        const isActive = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={isActive}
            className={`chip shrink-0 ${isActive ? "border-[var(--accent)]! bg-[var(--accent)]! text-white!" : ""}`}
          >
            {option.label}
            {option.count !== undefined ? (
              <span className={`mono text-xs ${isActive ? "" : "text-[var(--muted)]"}`}>{option.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

// Champ de recherche avec icône et bouton d'effacement.
export function SearchField({
  value,
  onChange,
  placeholder,
  label,
  lang,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
  lang?: string;
}) {
  return (
    <div className="relative">
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[var(--muted)]"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="6.5" />
        <path d="m20 20-4.2-4.2" />
      </svg>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={label}
        lang={lang}
        className="min-h-11 w-full border border-[var(--line-strong)] bg-[var(--paper)] py-2 pr-10 pl-10 text-[var(--ink)] outline-none"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Effacer la recherche"
          className="absolute top-1/2 right-2 grid h-7 w-7 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-[var(--muted)] hover:bg-[var(--tint)] hover:text-[var(--ink)]"
        >
          ✕
        </button>
      ) : null}
    </div>
  );
}

// Chevron d'une entrée <details> dépliable (pivote à l'ouverture, voir
// .details-chevron dans globals.css).
export function Chevron() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="details-chevron"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

// État vide commun : aucun résultat pour le niveau/la recherche en cours.
export function NoResults({ title, onReset }: { title: string; onReset: () => void }) {
  return (
    <div className="empty-state min-h-48">
      <span className="empty-state-icon" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <circle cx="11" cy="11" r="6.5" />
          <path d="m20 20-4.2-4.2" />
        </svg>
      </span>
      <p className="font-medium text-[var(--ink)]">{title}</p>
      <p className="mt-2 text-sm text-[var(--muted)]">
        Essaie un autre niveau ou un autre mot-clé, ou{" "}
        <button type="button" onClick={onReset} className="link-button text-sm!">
          réinitialise les filtres
        </button>
        .
      </p>
    </div>
  );
}
