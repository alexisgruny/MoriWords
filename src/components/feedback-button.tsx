"use client";

import { usePathname } from "next/navigation";
import { type FormEvent, useEffect, useId, useRef, useState } from "react";

import { useToast } from "@/components/toast-provider";
import { authClient } from "@/lib/auth/auth-client";

const MAX_LENGTH = 2000;

// Textes de la fenêtre selon le type d'envoi.
const COPY = {
  avis: {
    label: "💬 Donner mon avis",
    title: "Donner mon avis",
    intro:
      "Un bug, une idée, quelque chose de pas clair\u202F? Tout m'aide à améliorer MoriWords. La page où tu es est jointe automatiquement.",
    placeholder: "Ex.\u00A0: sur la leçon 3, le bouton Suivant ne répond pas…",
    thanks: "Merci\u202F! Ton avis est bien arrivé.",
  },
  testeur: {
    label: "🧪 Demander l'accès testeur",
    title: "Devenir testeur",
    intro:
      "Les testeurs ont accès aux fonctions qui utilisent l'IA (traduction de nouveaux mots, exemples, corrections) et m'aident à améliorer MoriWords. Dis-moi en deux mots ton niveau et ce que tu aimerais tester.",
    placeholder: "Ex.\u00A0: niveau N4, je regarde des animes en VO et j'aimerais analyser des répliques…",
    thanks: "Demande envoyée\u202F! Je te réponds vite.",
  },
} as const;

// « Donner mon avis » : un bug, une idée, un mot qui manque. Ouvert sans
// compte (démo partagée) ; la page courante est jointe pour retrouver le
// contexte. Les avis se lisent dans /admin. kind="testeur" : demande d'accès
// testeur, même fenêtre avec d'autres textes.
export function FeedbackButton({ className, kind = "avis" }: { className?: string; kind?: keyof typeof COPY }) {
  const copy = COPY[kind];
  const pathname = usePathname();
  const { data: session } = authClient.useSession();
  const { showToast } = useToast();
  const dialogRef = useRef<HTMLDialogElement>(null);
  // Plusieurs boutons par page (menu, pied de page) : un titre unique chacun.
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  // <dialog> natif : centrage, fond assombri, Échap et focus gérés par le navigateur.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setSending(true);
    setError(null);
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ message, page: pathname, contact: contact.trim() || undefined, kind }),
      });
      if (!response.ok) {
        const data: unknown = await response.json().catch(() => null);
        setError(
          data && typeof data === "object" && "error" in data && typeof data.error === "string"
            ? data.error
            : "Envoi impossible, réessaie.",
        );
        return;
      }
      setMessage("");
      setContact("");
      setOpen(false);
      showToast(copy.thanks, "success");
    } catch {
      setError("Envoi impossible\u00A0: vérifie ta connexion.");
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className ?? "link-button text-sm!"}>
        {copy.label}
      </button>
      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setOpen(false);
        }}
        aria-labelledby={titleId}
        className="m-auto w-[min(30rem,calc(100vw-2rem))] rounded-3xl border border-[var(--line)] bg-[var(--paper)] p-0 text-[var(--ink)] backdrop:bg-black/50"
      >
        <form onSubmit={submit} className="flex flex-col gap-3 p-5">
          <div className="flex items-start justify-between gap-3">
            <h2 id={titleId} className="text-xl! text-[var(--ink)]">
              {copy.title}
            </h2>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fermer"
              className="secondary-button px-3! py-1.5!"
            >
              ✕
            </button>
          </div>
          <p className="text-sm text-[var(--muted)]">{copy.intro}</p>
          <label className="flex flex-col gap-1 text-sm font-semibold">
            Ton message
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              maxLength={MAX_LENGTH}
              required
              minLength={3}
              rows={5}
              className="rounded-xl border border-[var(--line-strong)] bg-[var(--paper)] p-3 font-normal text-[var(--ink)]"
              placeholder={copy.placeholder}
            />
          </label>
          {session ? null : (
            <label className="flex flex-col gap-1 text-sm font-semibold">
              Ton email (facultatif, pour que je puisse te répondre)
              <input
                type="email"
                value={contact}
                onChange={(event) => setContact(event.target.value)}
                maxLength={200}
                className="min-h-11 rounded-xl border border-[var(--line-strong)] bg-[var(--paper)] px-3 font-normal text-[var(--ink)]"
              />
            </label>
          )}
          {error ? <p className="error-banner">{error}</p> : null}
          <button type="submit" disabled={sending || message.trim().length < 3} className="primary-button">
            {sending ? "Envoi…" : "Envoyer"}
          </button>
        </form>
      </dialog>
    </>
  );
}
