// Compte du propriétaire du site (OWNER_EMAIL) : administration, accès complet
// à Claude, reprise des données d'avant les comptes, import RSS automatique.

type Env = Record<string, string | undefined>;

export function ownerEmail(env: Env = process.env): string | null {
  return env.OWNER_EMAIL?.trim().toLowerCase() || null;
}

export function isOwner(email: string, env: Env = process.env): boolean {
  const owner = ownerEmail(env);
  return owner !== null && email.trim().toLowerCase() === owner;
}
