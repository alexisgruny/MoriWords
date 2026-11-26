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

// Message à afficher pour une erreur quelconque (ApiError ou autre).
export function errorMessageOf(error: unknown, fallback: string): string {
  return error instanceof ApiError ? error.message : fallback;
}

// Détail d'un échec de chargement pour la console (statut, corps, cause).
export function logLoadError(context: string, error: unknown): void {
  if (error instanceof ApiError) {
    console.error(`${context} : ${error.kind}`, { status: error.status, body: error.body, cause: error.cause });
  } else {
    console.error(context, error);
  }
}

export type ApiJsonOptions = {
  // Message de l'écran quand la route n'en donne pas (page HTML, réponse hors schéma).
  errorMessage?: string;
  // Corps envoyé en JSON : sérialisé, avec Content-Type application/json
  // (sauf s'il est déjà posé). Ne pas passer init.body en même temps.
  json?: unknown;
};

function withJsonBody(init: RequestInit | undefined, json: unknown): RequestInit {
  if (init?.body !== undefined && init.body !== null) {
    throw new TypeError("apiJson : body et json ne peuvent pas être passés ensemble.");
  }
  const headers = new Headers(init?.headers);
  if (!headers.has("Content-Type")) headers.set("Content-Type", "application/json");
  return { ...init, headers, body: JSON.stringify(json) };
}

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

// Corps vide (204, ou 200 sans corps) → undefined : à valider avec z.undefined(),
// z.void() ou un schéma .optional(). JSON illisible → null avec parsed: false.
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
  if (options.json !== undefined) init = withJsonBody(init, options.json);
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

// Variante pour une réponse qui n'est pas du JSON (fichier à télécharger) :
// mêmes erreurs réseau et HTTP que apiJson, la réponse brute en cas de succès.
export async function apiResponse(
  url: string,
  init?: RequestInit,
  options: Pick<ApiJsonOptions, "errorMessage"> = {},
): Promise<Response> {
  let response: Response;
  try {
    response = await fetch(url, init);
  } catch (error) {
    if (isAbort(error)) throw error;
    throw new ApiError("network", NETWORK_ERROR_MESSAGE, { cause: error });
  }
  if (response.ok) return response;

  let read: { body: unknown; parsed: boolean } = { body: null, parsed: false };
  try {
    read = await readBody(response);
  } catch {
    // Corps illisible : le message de repli suffit.
  }
  const body = read.body ?? null;
  throw new ApiError("http", messageFrom(body) ?? options.errorMessage ?? DEFAULT_ERROR_MESSAGE, {
    status: response.status,
    body,
    retryAfterSeconds: retryAfterOf(response),
  });
}
