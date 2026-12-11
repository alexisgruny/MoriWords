import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AdminAccessToggle } from "@/components/admin-access-toggle";
import { AdminFeedbackHandled } from "@/components/admin-feedback-handled";
import { type AccountRow, listAccounts } from "@/lib/access/access";
import { getSignupStats, type Rate, type SignupStats } from "@/lib/admin/signup-stats";
import { getUsageStats, type UsageTotals } from "@/lib/admin/usage-stats";
import { auth } from "@/lib/auth/auth";
import { isOwner } from "@/lib/auth/owner";
import { type FeedbackEntry, listRecentFeedback } from "@/lib/feedback/feedback";
import { PLATFORMS, type Platform } from "@/lib/platform/detect";
import { getPlatformStats, type PlatformStats } from "@/lib/platform/visits";

export const metadata: Metadata = { title: "Admin · MoriWords" };

const ACTION_LABELS: Record<string, string> = {
  translate: "Traduction (analyse)",
  "card-add": "Ajout au deck",
  "card-examples": "Exemples d'une carte",
  "translate-missing": "Traduction des mots sans sens",
  exercise: "Génération d'exercices",
  correction: "Correction d'exercice",
  "anime-quote": "Réplique d'anime",
  "daily-dialogue": "Dialogue du quotidien",
  "literary-excerpt": "Extrait littéraire",
  "news-summary": "Actu simplifiée",
};

const formatUsd = (value: number) => `${value.toFixed(value < 1 ? 3 : 2)} $`;
const formatTokens = (value: number) => value.toLocaleString("fr-FR");

function TotalsCard({ label, totals }: { label: string; totals: UsageTotals }) {
  return (
    <div className="panel">
      <p className="text-sm text-[var(--muted)]">{label}</p>
      <p className="mt-1 text-2xl font-bold text-[var(--ink)]">{formatUsd(totals.costUsd)}</p>
      <p className="mt-1 text-xs text-[var(--muted)]">
        {totals.calls} appel(s) · {formatTokens(totals.inputTokens)} tokens entrée · {formatTokens(totals.outputTokens)}{" "}
        sortie
      </p>
    </div>
  );
}

function UsageTable({ title, rows }: { title: string; rows: Array<UsageTotals & { label: string }> }) {
  return (
    <section className="panel">
      <h2 className="text-[var(--ink)]">{title}</h2>
      {rows.length === 0 ? (
        <p className="mt-3 text-sm text-[var(--muted)]">Aucun appel sur la période.</p>
      ) : (
        <table className="mt-3 w-full text-sm">
          <thead>
            <tr className="text-left text-[var(--muted)]">
              <th className="py-1.5 font-semibold">Nom</th>
              <th className="py-1.5 text-right font-semibold">Appels</th>
              <th className="py-1.5 text-right font-semibold">Coût</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-t border-[var(--line)] text-[var(--ink)]">
                <td className="py-1.5 break-all">{row.label}</td>
                <td className="py-1.5 text-right">{row.calls}</td>
                <td className="py-1.5 text-right font-semibold">{formatUsd(row.costUsd)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

// Un avis des testeurs (bouton « Donner mon avis »).
function FeedbackItem({ entry, levels }: { entry: FeedbackEntry; levels: Map<string, AccountRow["level"]> }) {
  return (
    <li className={`rounded-xl border border-[var(--line)] p-3 ${entry.handled ? "opacity-70" : ""}`}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <p className="text-xs text-[var(--muted)]">
          {entry.kind === "testeur" ? (
            <span className="mr-2 rounded-full bg-[var(--accent-soft)] px-2 py-0.5 font-semibold text-[var(--accent-dark)]">
              Demande testeur
            </span>
          ) : null}
          {new Date(entry.createdAt).toLocaleString("fr-FR", { timeZone: "Europe/Paris" })} ·{" "}
          {entry.page ?? "page inconnue"} · {entry.email ?? entry.contact ?? "anonyme"}
        </p>
        <AdminFeedbackHandled id={entry.id} handled={entry.handled} />
      </div>
      <p
        className={`mt-1 whitespace-pre-wrap text-[var(--ink)] ${entry.kind === "erreur" ? "font-mono text-xs break-all" : ""}`}
      >
        {entry.message}
      </p>
      {entry.kind === "testeur" && entry.userId && levels.has(entry.userId) ? (
        <div className="mt-2">
          <AdminAccessToggle userId={entry.userId} initialLevel={levels.get(entry.userId) ?? "demo"} />
        </div>
      ) : null}
    </li>
  );
}

// Avis des testeurs : ceux à traiter en premier, les traités repliés dessous.
// title : « Avis » ou « Erreurs relevées » (erreurs du navigateur des visiteurs).
function FeedbackList({
  entries,
  accounts,
  title,
}: {
  entries: FeedbackEntry[];
  accounts: AccountRow[];
  title: string;
}) {
  const levels = new Map(accounts.map((account) => [account.id, account.level]));
  const pending = entries.filter((entry) => !entry.handled);
  const handled = entries.filter((entry) => entry.handled);
  return (
    <section className="panel">
      <h2 className="text-[var(--ink)]">
        {title} à traiter ({pending.length})
      </h2>
      {pending.length === 0 ? (
        <p className="mt-3 text-sm text-[var(--muted)]">Rien à traiter pour l&apos;instant.</p>
      ) : (
        <ul className="mt-4 flex flex-col gap-3">
          {pending.map((entry) => (
            <FeedbackItem key={entry.id} entry={entry} levels={levels} />
          ))}
        </ul>
      )}
      {handled.length > 0 ? (
        <details className="mt-4">
          <summary className="cursor-pointer text-sm font-semibold text-[var(--muted)]">
            {title} traités ({handled.length})
          </summary>
          <ul className="mt-3 flex flex-col gap-3">
            {handled.map((entry) => (
              <FeedbackItem key={entry.id} entry={entry} levels={levels} />
            ))}
          </ul>
        </details>
      ) : null}
    </section>
  );
}

// Comptes récents et leur accès à l'IA (démo / testeur), modifiable d'un clic.
function AccountList({ accounts, usage }: { accounts: AccountRow[]; usage: Record<string, UsageTotals> }) {
  return (
    <section className="panel">
      <h2 className="text-[var(--ink)]">
        Comptes ({accounts.length}, dont {accounts.filter((account) => account.level === "tester").length} testeur(s))
      </h2>
      <ul className="mt-4 flex flex-col">
        {accounts.map((account) => (
          <li
            key={account.id}
            className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] py-2 text-sm"
          >
            <span className="min-w-0">
              <span className="font-semibold break-all text-[var(--ink)]">{account.email}</span>
              {account.emailVerified ? null : (
                <span className="ml-2 text-xs text-[var(--muted)]">(e-mail non confirmé)</span>
              )}
              <span className="ml-2 text-xs text-[var(--muted)]">
                {account.name} · {new Date(account.createdAt).toLocaleDateString("fr-FR")}
              </span>
              <span className="block text-xs text-[var(--muted)]">
                Aujourd&apos;hui&nbsp;: {account.callsToday} / {account.dailyLimit} appel(s) · 30 jours&nbsp;:{" "}
                {formatUsd(usage[account.id]?.costUsd ?? 0)}, {usage[account.id]?.calls ?? 0} appel(s)
              </span>
            </span>
            <AdminAccessToggle userId={account.id} initialLevel={account.level} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function RateCard({ label, hint, rate }: { label: string; hint: string; rate: Rate }) {
  return (
    <div className="border border-[var(--line)] p-3">
      <p className="text-sm text-[var(--muted)]">{label}</p>
      <p className="mt-1 text-2xl font-bold text-[var(--ink)]">
        {rate.eligible > 0 ? `${Math.round((rate.count / rate.eligible) * 100)} %` : "–"}
      </p>
      <p className="text-xs text-[var(--muted)]">
        {rate.count} sur {rate.eligible} · {hint}
      </p>
    </div>
  );
}

// Effet des posts : inscriptions par jour, puis qui agit et qui revient.
function SignupPanel({ stats }: { stats: SignupStats }) {
  const maxSignups = Math.max(...stats.daily.map((day) => day.signups), 0);
  return (
    <section className="panel">
      <h2 className="text-[var(--ink)]">Inscriptions et retours (30 jours)</h2>
      <p className="mt-1 text-xs text-[var(--muted)]">
        {stats.total} inscrit(s), sans ton compte. Les visites ne sont notées que depuis le 8 octobre 2026.
      </p>
      <ol className="mt-4 flex h-24 items-end gap-1" aria-label="Inscriptions par jour">
        {stats.daily.map((day) => (
          <li
            key={day.day}
            className="flex h-full flex-1 items-end"
            title={`${day.day} : ${day.signups} inscription(s)`}
          >
            <span className="sr-only">{`${day.day} : ${day.signups} inscription(s)`}</span>
            <span
              aria-hidden="true"
              className="w-full rounded-t bg-[var(--accent)]"
              style={{ height: maxSignups > 0 ? `${(day.signups / maxSignups) * 100}%` : 0 }}
            />
          </li>
        ))}
      </ol>
      <div className="mt-2 flex justify-between text-xs text-[var(--muted)]">
        <span>{stats.daily[0]?.day}</span>
        <span>{stats.daily.at(-1)?.day}</span>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <RateCard label="Actifs le 1er jour" hint="carte, leçon ou exercice dans les 24 h" rate={stats.activated} />
        <RateCard label="Revenus un autre jour" hint="inscrits avant aujourd'hui" rate={stats.returnedLaterDay} />
        <RateCard
          label="Revenus après 7 jours"
          hint="inscrits depuis 7 jours ou plus"
          rate={stats.returnedAfter7Days}
        />
      </div>
    </section>
  );
}

const PLATFORM_LABELS: Record<Platform, string> = {
  desktop: "🖥️ Ordinateur",
  mobile: "📱 Navigateur mobile",
  app: "📲 Appli installée",
};

// Comptes actifs par type d'appareil (un compte peut apparaître dans plusieurs).
function PlatformCards({ stats }: { stats: PlatformStats }) {
  return (
    <section className="panel">
      <h2 className="text-[var(--ink)]">Appareils des comptes actifs</h2>
      <p className="mt-1 text-xs text-[var(--muted)]">
        Comptes connectés au moins une fois depuis chaque type d&apos;appareil. Un même compte peut compter dans
        plusieurs colonnes.
      </p>
      <dl className="mt-4 grid gap-3 sm:grid-cols-3">
        {PLATFORMS.map((platform) => (
          <div key={platform} className="border border-[var(--line)] p-3">
            <dt className="text-sm text-[var(--muted)]">{PLATFORM_LABELS[platform]}</dt>
            <dd className="mt-1 text-2xl font-bold text-[var(--ink)]">{stats[platform].last7Days}</dd>
            <dd className="text-xs text-[var(--muted)]">sur 7 jours · {stats[platform].last30Days} sur 30 jours</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

// Tableau de bord du propriétaire : coût réel de Claude (appels hors cache)
// par jour, par action et par compte. Invisible (404) pour les autres comptes.
export default async function AdminPage() {
  const session = await auth.api.getSession({ headers: await headers() }).catch(() => null);

  if (!session || !isOwner(session.user.email)) {
    notFound();
  }

  const [stats, feedback, accounts, platformStats, signupStats] = await Promise.all([
    getUsageStats(),
    listRecentFeedback(),
    listAccounts(),
    getPlatformStats(),
    getSignupStats(),
  ]);
  const maxDailyCost = Math.max(...stats.daily.map((day) => day.costUsd), 0);

  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <header className="fade-in-up">
          <h1 className="text-[var(--ink)]">Admin</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Coût estimé des appels réels à Claude (hors cache), tarif Haiku 4.5. {stats.accounts.total} compte(s), dont{" "}
            {stats.accounts.newLast7Days} nouveau(x) sur 7 jours.
          </p>
          <p className="mt-2 text-sm">
            <Link href="/admin/relecture" className="link-button text-sm!">
              Contenu des cours à faire relire (imprimable) →
            </Link>
          </p>
        </header>

        <SignupPanel stats={signupStats} />
        <FeedbackList title="Avis" entries={feedback.filter((entry) => entry.kind !== "erreur")} accounts={accounts} />
        <FeedbackList
          title="Erreurs relevées"
          entries={feedback.filter((entry) => entry.kind === "erreur")}
          accounts={accounts}
        />
        <AccountList accounts={accounts} usage={stats.byUserId} />
        <PlatformCards stats={platformStats} />

        <div className="grid gap-4 sm:grid-cols-3">
          <TotalsCard label="Aujourd'hui (UTC)" totals={stats.today} />
          <TotalsCard label="7 derniers jours" totals={stats.last7Days} />
          <TotalsCard label="30 derniers jours" totals={stats.last30Days} />
        </div>

        <section className="panel">
          <h2 className="text-[var(--ink)]">Coût par jour (30 jours)</h2>
          <ol className="mt-4 flex h-40 items-end gap-1" aria-label="Coût par jour">
            {stats.daily.map((day) => (
              <li
                key={day.day}
                className="flex h-full flex-1 items-end"
                title={`${day.day} : ${formatUsd(day.costUsd)}, ${day.calls} appel(s)`}
              >
                <span className="sr-only">{`${day.day} : ${formatUsd(day.costUsd)}, ${day.calls} appel(s)`}</span>
                <span
                  aria-hidden="true"
                  className="w-full rounded-t bg-[var(--accent)]"
                  style={{
                    height:
                      maxDailyCost > 0 ? `${Math.max((day.costUsd / maxDailyCost) * 100, day.calls > 0 ? 2 : 0)}%` : 0,
                  }}
                />
              </li>
            ))}
          </ol>
          <div className="mt-2 flex justify-between text-xs text-[var(--muted)]">
            <span>{stats.daily[0]?.day}</span>
            <span>{stats.daily.at(-1)?.day}</span>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          <UsageTable
            title="Par action (30 jours)"
            rows={stats.byAction.map((row) => ({ ...row, label: ACTION_LABELS[row.action] ?? row.action }))}
          />
          <UsageTable
            title="Par compte (30 jours, 20 premiers)"
            rows={stats.byAccount.map((row, index) => ({ ...row, label: row.email ?? `Compte supprimé ${index + 1}` }))}
          />
        </div>
      </div>
    </main>
  );
}
