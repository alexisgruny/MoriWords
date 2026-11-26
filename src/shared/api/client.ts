import type { ZodType } from "zod";

// Client commun des routes /api, côté navigateur. Les routes renvoient
// { error: "message" } en cas d'échec (parfois avec des champs en plus, comme
// retryAt) ; la plateforme peut aussi renvoyer une page HTML (504, 404).
// Trois cas d'échec à distinguer :
// - network : la requête n'a pas abouti (hors ligne, connexion coupée) ;
// - http : la route a répondu avec un statut d'erreur ;
// - invalid-response : réponse 2xx qui ne respecte pas le schéma attendu.

export type ApiErrorKind = "network" | "http" | "invalid-response";

export const NETWORK_ERROR_MESSAGE = "Connexion impossible. Vérifie ta connexion et réessaie.";
export const DEFAULT_ERROR_MESSAGE = "Une erreur est survenue. Réessaie.";

export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  // null pour une erreur réseau (aucune réponse).
  readonly status: number | null;
  // Corps JSON reçu (null s'il est absent ou illisible), pour les champs en plus.
  readonly body: unknown;
  // En-tête Retry-After des 429, en secondes.
  readonly retryAfterSeconds: number | null;

  constructor(
    kind: ApiErrorKind,
    message: string,
    details: { status?: number | null; body?: unknown; retryAfterSeconds?: number | null; cause?: unknown } = {},
  ) {
    super(message, { cause: details.cause });
    this.name = "ApiError";
    this.kind = kind;
    this.status = details.status ?? null;
    this.body = details.body ?? null;
    this.retryAfterSeconds = details.retryAfterSeconds ?? null;
  }
}

export type ApiJsonOptions = {
  // Message de l'écran quand la route n'en donne pas (page HTML, réponse hors schéma).
  errorMessage?: string;
};

function isAbort(error: unknown): boolean {
  return error instanceof DOMException && error.name === "AbortError";
}

function messageFrom(body: unknown): string | null {
  if (typeof body !== "object" || body === null || !("error" in body)) return null;
  const { error } = body;
  return typeof error === "string" && error.trim() ? error : null;
}

function retryAfterOf(response: Response): number | null {
  const seconds = Number(response.headers.get("Retry-After"));
  return response.headers.has("Retry-After") && Number.isFinite(seconds) && seconds >= 0 ? seconds : null;
}

// Corps vide (204) → undefined ; JSON illisible → null avec parsed: false.
async function readBody(response: Response): Promise<{ body: unknown; parsed: boolean }> {
  const text = await response.text();
  if (!text) return { body: undefined, parsed: true };
  try {
    return { body: JSON.parse(text) as unknown, parsed: true };
  } catch {
    return { body: null, parsed: false };
  }
}

export async function apiJson<T>(
  url: string,
  init: RequestInit | undefined,
  schema: ZodType<T>,
  options: ApiJsonOptions = {},
): Promise<T> {
  const fallback = options.errorMessage ?? DEFAULT_ERROR_MESSAGE;
  let response: Response;
  let read: { body: unknown; parsed: boolean };

  try {
    response = await fetch(url, init);
    read = await readBody(response);
  } catch (error) {
    if (isAbort(error)) throw error;
    throw new ApiError("network", NETWORK_ERROR_MESSAGE, { cause: error });
  }

  const body = read.body ?? null;

  if (!response.ok) {
    throw new ApiError("http", messageFrom(body) ?? fallback, {
      status: response.status,
      body,
      retryAfterSeconds: retryAfterOf(response),
    });
  }

  const result = read.parsed ? schema.safeParse(read.body) : null;
  if (!result?.success) {
    throw new ApiError("invalid-response", fallback, { status: response.status, body, cause: result?.error });
  }
  return result.data;
}
