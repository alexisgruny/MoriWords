// Envoi d'emails par l'API de Resend (simple requête HTTP, sans dépendance).
// Variables d'environnement :
// - RESEND_API_KEY : clé de l'API Resend (resend.com, offre gratuite).
// - EMAIL_FROM : expéditeur vérifié chez Resend, ex. "MoriWords <bonjour@ton-domaine.fr>".
// Sans elles, les fonctions qui envoient des emails (mot de passe oublié,
// confirmation de l'adresse) sont masquées : rien ne casse.

export const isEmailConfigured = Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM);

// headers : en-têtes en plus (List-Unsubscribe des rappels).
export async function sendEmail({
  to,
  subject,
  text,
  html,
  headers,
}: {
  to: string;
  subject: string;
  text: string;
  html: string;
  headers?: Record<string, string>;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!apiKey || !from) {
    throw new Error("Envoi d'emails non configuré (RESEND_API_KEY, EMAIL_FROM).");
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, subject, text, html, ...(headers ? { headers } : {}) }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    // Pas de détail de Resend vers le client : seulement dans les journaux.
    console.error("Resend refused the email:", response.status, await response.text().catch(() => ""));
    throw new Error("L'email n'a pas pu être envoyé.");
  }
}

// Échappe un texte pour l'insérer dans le HTML d'un email.
export function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character] ?? character,
  );
}

export async function sendPasswordResetEmail(to: string, name: string, url: string) {
  const greeting = name ? `Bonjour ${name},` : "Bonjour,";
  await sendEmail({
    to,
    subject: "Ton nouveau mot de passe MoriWords",
    text: `${greeting}\n\nPour choisir un nouveau mot de passe, ouvre ce lien (valable une heure) :\n${url}\n\nSi tu n'as rien demandé, ignore cet email : ton mot de passe ne change pas.\n\nMoriWords`,
    html: `<p>${escapeHtml(greeting)}</p>
<p>Pour choisir un nouveau mot de passe, clique sur ce lien (valable une heure) :</p>
<p><a href="${escapeHtml(url)}">Choisir un nouveau mot de passe</a></p>
<p>Si tu n'as rien demandé, ignore cet email : ton mot de passe ne change pas.</p>
<p>MoriWords</p>`,
  });
}

export async function sendVerificationEmail(to: string, name: string, url: string) {
  const greeting = name ? `Bonjour ${name},` : "Bonjour,";
  await sendEmail({
    to,
    subject: "Confirme ton adresse e-mail MoriWords",
    text: `${greeting}\n\nBienvenue sur MoriWords ! Pour confirmer ton adresse e-mail, ouvre ce lien (valable 24 heures) :\n${url}\n\nTu as un code testeur ? L'accès à l'IA s'active dès que ton adresse est confirmée.\n\nSi tu n'as pas créé de compte, ignore cet email.\n\nMoriWords`,
    html: `<p>${escapeHtml(greeting)}</p>
<p>Bienvenue sur MoriWords ! Pour confirmer ton adresse e-mail, clique sur ce lien (valable 24 heures) :</p>
<p><a href="${escapeHtml(url)}">Confirmer mon adresse</a></p>
<p>Tu as un code testeur ? L'accès à l'IA s'active dès que ton adresse est confirmée.</p>
<p>Si tu n'as pas créé de compte, ignore cet email.</p>
<p>MoriWords</p>`,
  });
}
