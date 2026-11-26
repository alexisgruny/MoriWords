"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { z } from "zod";

import { AccessPanel } from "@/components/access-panel";
import { ScreenPager } from "@/components/paged-list";
import { InstallAppSection, useInstallMode } from "@/components/install-app";
import { LoadError } from "@/components/load-error";
import { useToast } from "@/components/toast-provider";
import { forgetCourseStatus } from "@/lib/course/course-status";
import { NEW_CARDS_CHOICES } from "@/lib/srs/new-cards";
import { DELETE_ACCOUNT_CONFIRMATION } from "@/lib/auth/account";
import { authClient } from "@/lib/auth/auth-client";
import { apiJson, errorMessageOf, logLoadError } from "@/shared/api/client";

// GET /api/account/preferences et GET /api/course.
const preferencesSchema = z.looseObject({
  newCardsPerDay: z.number().optional(),
  dailyReminder: z.boolean().optional(),
});
const courseSchema = z.looseObject({ hideCourse: z.boolean().optional() });
const SAVE_FAILED = "Impossible d'enregistrer ta préférence.";

// Page du compte : informations, export des données (portabilité) et
// suppression définitive (droit à l'effacement).
export default function AccountPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const installMode = useInstallMode();
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsDeleting(true);

    try {
      await apiJson("/api/account", { method: "DELETE" }, z.unknown(), {
        json: { confirmation },
        errorMessage: "Impossible de supprimer le compte.",
      });

      // La session a disparu avec le compte : on nettoie aussi le cookie.
      await authClient.signOut().catch(() => undefined);
      router.push("/inscription");
      router.refresh();
    } catch (requestError) {
      setError(errorMessageOf(requestError, "Impossible de supprimer le compte pour le moment."));
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto flex max-w-2xl flex-col gap-3 sm:gap-6">
        <header className="fade-in-up">
          <h1 className="text-[var(--ink)]">Mon compte</h1>
        </header>

        <ScreenPager
          label="Sections du compte"
          desktopClassName="flex flex-col gap-6"
          screens={[
            {
              key: "infos",
              title: "Informations",
              content: (
                <>
                  <section className="panel">
                    <h2 className="text-[var(--ink)]">Informations</h2>
                    {isPending ? (
                      // Hauteur du nom et de l'e-mail empilés : sinon l'écran saute au chargement.
                      <div className="skeleton mt-4 h-[6.5rem] w-64 sm:h-12" aria-hidden="true" />
                    ) : session ? (
                      <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-[8rem_1fr]">
                        <dt className="text-[var(--muted)]">Nom</dt>
                        <dd className="font-semibold text-[var(--ink)]">{session.user.name}</dd>
                        <dt className="text-[var(--muted)]">Email</dt>
                        <dd className="font-semibold break-all text-[var(--ink)]">{session.user.email}</dd>
                      </dl>
                    ) : null}
                  </section>

                  <CoursePreference />
                </>
              ),
            },
            {
              key: "reviews",
              title: "Révisions",
              content: <NewCardsPreference />,
            },
            {
              key: "access",
              title: "Accès à l'IA",
              content: <AccessPanel />,
            },
            // Seulement dans un navigateur mobile (sinon l'écran serait vide).
            ...(installMode === "prompt" || installMode === "ios"
              ? [{ key: "install", title: "Installer l'app", content: <InstallAppSection /> }]
              : []),
            {
              key: "data",
              title: "Mes données",
              content: (
                <section className="panel">
                  <h2 className="text-[var(--ink)]">Mes données</h2>
                  <p className="mt-2 text-sm text-[var(--muted)]">
                    Télécharge tout ce que MoriWords garde pour ton compte (decks, cartes et révisions, textes,
                    vocabulaire, exercices) dans un fichier JSON. Pour un deck seul au format Anki, passe par la page du
                    deck.
                  </p>
                  <a href="/api/account" download className="secondary-button mt-4 inline-flex">
                    Télécharger mes données
                  </a>
                  <p className="mt-4 text-xs text-[var(--muted)]">
                    Détails dans la{" "}
                    <Link href="/confidentialite" className="underline hover:text-[var(--ink)]">
                      politique de confidentialité
                    </Link>
                    .
                  </p>
                </section>
              ),
            },
            {
              key: "delete",
              title: "Supprimer mon compte",
              content: (
                <section className="panel border-[color-mix(in_srgb,var(--danger)_45%,var(--line))]">
                  <h2 className="text-[var(--ink)]">Supprimer mon compte</h2>
                  <p className="mt-2 text-sm text-[var(--muted)]">
                    Supprime définitivement ton compte et toutes ses données&nbsp;: decks, cartes, historique de
                    révision, textes, vocabulaire et exercices. Impossible à annuler.
                  </p>
                  <form onSubmit={(event) => void handleDelete(event)} className="mt-4 flex flex-col gap-3">
                    <label className="flex flex-col gap-1.5 text-sm font-semibold text-[var(--ink)]">
                      Tape {DELETE_ACCOUNT_CONFIRMATION} pour confirmer
                      <input
                        value={confirmation}
                        onChange={(event) => setConfirmation(event.target.value)}
                        autoComplete="off"
                        spellCheck={false}
                        className="min-h-11 w-full max-w-xs border border-[var(--line-strong)] bg-[var(--paper)] px-3 py-2 text-[var(--ink)] outline-none"
                      />
                    </label>

                    {error ? (
                      <p className="error-banner" role="alert">
                        {error}
                      </p>
                    ) : null}

                    <button
                      type="submit"
                      disabled={confirmation !== DELETE_ACCOUNT_CONFIRMATION || isDeleting}
                      className="danger-button self-start"
                    >
                      {isDeleting ? "Suppression..." : "Supprimer définitivement"}
                    </button>
                  </form>
                </section>
              ),
            },
          ]}
        />
      </div>
    </main>
  );
}

// Nouveaux mots par jour dans les decks : 10 par défaut, au choix.
function NewCardsPreference() {
  const [limit, setLimit] = useState<number | null>(null);
  // Rappel quotidien par e-mail (null : pas encore chargé).
  const [reminder, setReminder] = useState<boolean | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  // Relancé par « Réessayer ».
  const [attempt, setAttempt] = useState(0);
  const { showToast } = useToast();

  useEffect(() => {
    let isCancelled = false;
    async function load() {
      try {
        const data = await apiJson("/api/account/preferences", undefined, preferencesSchema, {
          errorMessage: "Impossible de charger tes préférences.",
        });
        if (isCancelled) return;
        if (data.newCardsPerDay !== undefined) setLimit(data.newCardsPerDay);
        setReminder(data.dailyReminder === true);
        setLoadError(null);
      } catch (requestError) {
        if (isCancelled) return;
        logLoadError("Chargement des préférences", requestError);
        setLoadError(errorMessageOf(requestError, "Impossible de charger tes préférences."));
      }
    }
    void load();
    return () => {
      isCancelled = true;
    };
  }, [attempt]);

  async function choose(next: number) {
    const previous = limit;
    setLimit(next);
    setIsSaving(true);
    setError(null);
    try {
      await apiJson("/api/account/preferences", { method: "PATCH" }, z.unknown(), {
        json: { newCardsPerDay: next },
        errorMessage: SAVE_FAILED,
      });
      showToast(`C'est noté\u00A0: ${next} nouveaux mots par jour.`);
    } catch (requestError) {
      setLimit(previous);
      setError(errorMessageOf(requestError, "Impossible d'enregistrer ta préférence pour le moment."));
    } finally {
      setIsSaving(false);
    }
  }

  async function toggleReminder(next: boolean) {
    setReminder(next);
    setIsSaving(true);
    setError(null);
    try {
      await apiJson("/api/account/preferences", { method: "PATCH" }, z.unknown(), {
        json: { dailyReminder: next },
        errorMessage: SAVE_FAILED,
      });
      showToast(
        next
          ? "C'est noté\u00A0: un rappel par e-mail quand des cartes t'attendent."
          : "C'est noté\u00A0: plus de rappel par e-mail.",
      );
    } catch (requestError) {
      setReminder(!next);
      setError(errorMessageOf(requestError, "Impossible d'enregistrer ta préférence pour le moment."));
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="panel">
      <h2 className="text-[var(--ink)]">Révisions</h2>
      <p className="mt-2 text-sm text-[var(--muted)]">
        Nombre de nouveaux mots qui entrent en révision chaque jour, tous decks confondus. Les mots déjà vus reviennent
        toujours à leur date.
      </p>
      {loadError ? (
        <div className="mt-3">
          <LoadError message={loadError} onRetry={() => setAttempt((count) => count + 1)} />
        </div>
      ) : null}
      <div className="mt-3 grid max-w-sm grid-cols-5 gap-2" role="radiogroup" aria-label="Nouveaux mots par jour">
        {NEW_CARDS_CHOICES.map((choice) => (
          <button
            key={choice}
            type="button"
            role="radio"
            aria-checked={limit === choice}
            disabled={limit === null || isSaving}
            onClick={() => void choose(choice)}
            className={limit === choice ? "primary-button px-0" : "secondary-button px-0"}
          >
            {choice}
          </button>
        ))}
      </div>
      <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm text-[var(--ink)]">
        <input
          type="checkbox"
          checked={reminder === true}
          disabled={reminder === null || isSaving}
          onChange={(event) => void toggleReminder(event.target.checked)}
          className="mt-0.5 h-4 w-4 accent-[var(--accent)]"
        />
        <span>
          <span className="font-semibold">Rappel par e-mail</span>
          <span className="block text-[var(--muted)]">
            Un e-mail vers 18 h quand des cartes t&apos;attendent et que tu n&apos;as pas encore révisé dans la journée.
            Adresse confirmée nécessaire.
          </span>
        </span>
      </label>
      {error ? (
        <p className="error-banner mt-3" role="alert">
          {error}
        </p>
      ) : null}
    </section>
  );
}

// « J'ai déjà les bases » : masque le parcours débutant dans le menu (même
// choix qu'à l'inscription, modifiable ici).
function CoursePreference() {
  const [hideCourse, setHideCourse] = useState<boolean | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Confirmation affichée sous la case après un enregistrement réussi.
  const [saved, setSaved] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  // Relancé par « Réessayer ».
  const [attempt, setAttempt] = useState(0);
  const { showToast } = useToast();

  useEffect(() => {
    let isCancelled = false;
    async function load() {
      try {
        const data = await apiJson("/api/course", undefined, courseSchema, {
          errorMessage: "Impossible de charger ton niveau.",
        });
        if (isCancelled) return;
        setHideCourse(data.hideCourse === true);
        setLoadError(null);
      } catch (requestError) {
        if (isCancelled) return;
        logLoadError("Chargement du niveau (parcours débutant)", requestError);
        setLoadError(errorMessageOf(requestError, "Impossible de charger ton niveau."));
      }
    }
    void load();
    return () => {
      isCancelled = true;
    };
  }, [attempt]);

  async function toggle(next: boolean) {
    // Coché tout de suite ; remis comme avant si l'enregistrement échoue.
    setHideCourse(next);
    setIsSaving(true);
    setError(null);
    setSaved(null);
    try {
      await apiJson("/api/course", { method: "PATCH" }, z.unknown(), {
        json: { hideCourse: next },
        errorMessage: SAVE_FAILED,
      });
      forgetCourseStatus();
      const message = next
        ? "C'est noté\u00A0: le parcours débutant n'apparaît plus dans le menu."
        : "C'est noté\u00A0: le parcours débutant est de retour dans le menu.";
      setSaved(message);
      showToast(message);
    } catch (requestError) {
      setHideCourse(!next);
      setError(errorMessageOf(requestError, "Impossible d'enregistrer ta préférence pour le moment."));
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="panel">
      <h2 className="text-[var(--ink)]">Mon niveau</h2>
      {loadError ? (
        <div className="mt-3">
          <LoadError message={loadError} onRetry={() => setAttempt((count) => count + 1)} />
        </div>
      ) : null}
      <label className="mt-3 flex cursor-pointer items-start gap-3 text-sm text-[var(--ink)]">
        <input
          type="checkbox"
          checked={hideCourse === true}
          disabled={hideCourse === null || isSaving}
          onChange={(event) => void toggle(event.target.checked)}
          className="mt-0.5 h-4 w-4 accent-[var(--accent)]"
        />
        <span>
          <span className="font-semibold">J&apos;ai déjà les bases</span>
          <span className="block text-[var(--muted)]">
            Le parcours débutant n&apos;apparaît plus dans le menu (il reste accessible sur{" "}
            <Link href="/parcours" className="underline hover:text-[var(--ink)]">
              /parcours
            </Link>
            ). Il disparaît aussi tout seul une fois terminé ou le palier N5 réussi.
          </span>
        </span>
      </label>
      {saved ? (
        <p className="fade-in-up mt-3 text-sm font-semibold text-[var(--success-dark)]" role="status">
          ✓ {saved}
        </p>
      ) : null}
      {error ? (
        <p className="error-banner mt-3" role="alert">
          {error}
        </p>
      ) : null}
    </section>
  );
}
