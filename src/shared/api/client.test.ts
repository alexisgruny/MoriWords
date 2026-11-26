import { afterEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";

import {
  ApiError,
  DEFAULT_ERROR_MESSAGE,
  NETWORK_ERROR_MESSAGE,
  apiJson,
  apiResponse,
  errorMessageOf,
  logLoadError,
} from "./client";

const deckSchema = z.object({ deck: z.object({ id: z.string(), name: z.string() }) });

function stubFetch(response: Response | Promise<Response> | (() => never)) {
  const fetchMock = vi.fn(typeof response === "function" ? response : () => response);
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

function json(body: unknown, init: ResponseInit = {}) {
  return Response.json(body, init);
}

async function apiErrorOf(promise: Promise<unknown>): Promise<ApiError> {
  const error = await promise.then(
    () => null,
    (reason: unknown) => reason,
  );
  expect(error).toBeInstanceOf(ApiError);
  return error as ApiError;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("apiJson : succès", () => {
  it("renvoie le corps validé par le schéma", async () => {
    stubFetch(json({ deck: { id: "d1", name: "N5" } }));
    await expect(apiJson("/api/decks/d1", undefined, deckSchema)).resolves.toEqual({ deck: { id: "d1", name: "N5" } });
  });

  it("transmet l'adresse et les options telles quelles à fetch", async () => {
    const fetchMock = stubFetch(json({ deck: { id: "d1", name: "N5" } }, { status: 201 }));
    const init = { method: "POST", headers: { "Content-Type": "application/json" }, body: '{"name":"N5"}' };
    await apiJson("/api/decks", init, deckSchema);
    expect(fetchMock).toHaveBeenCalledWith("/api/decks", init);
  });

  it("retire les champs inconnus selon le schéma (comportement de Zod)", async () => {
    stubFetch(json({ deck: { id: "d1", name: "N5", extra: true }, other: 1 }));
    await expect(apiJson("/api/decks/d1", undefined, deckSchema)).resolves.toEqual({ deck: { id: "d1", name: "N5" } });
  });

  it("accepte une réponse 204 sans corps quand le schéma l'autorise", async () => {
    stubFetch(new Response(null, { status: 204 }));
    await expect(apiJson("/api/platform", { method: "POST" }, z.undefined())).resolves.toBeUndefined();
  });

  // Corps vide = undefined : z.undefined(), z.void(), z.unknown() ou un
  // schéma .optional() conviennent ; un objet attendu (même vide) non.
  it.each([
    ["z.undefined()", z.undefined()],
    ["z.void()", z.void()],
    ["z.unknown()", z.unknown()],
    ["z.object({}).optional()", z.object({}).optional()],
  ])("accepte un 204 avec %s", async (_, schema) => {
    stubFetch(new Response(null, { status: 204 }));
    await expect(apiJson("/api/platform", undefined, schema)).resolves.toBeUndefined();
  });

  it("traite un 200 au corps vide comme un 204", async () => {
    stubFetch(new Response("", { status: 200 }));
    await expect(apiJson("/api/x", undefined, z.undefined())).resolves.toBeUndefined();
  });

  it("refuse un 204 quand le schéma attend un objet, même vide", async () => {
    stubFetch(new Response(null, { status: 204 }));
    const error = await apiErrorOf(apiJson("/api/platform", undefined, z.object({})));
    expect([error.kind, error.status]).toEqual(["invalid-response", 204]);
  });
});

describe("apiJson : option json", () => {
  it("sérialise le corps et pose le Content-Type", async () => {
    const fetchMock = stubFetch(json({ deck: { id: "d1", name: "N5" } }, { status: 201 }));
    await apiJson("/api/decks", { method: "POST" }, deckSchema, { json: { name: "N5", tags: ["a"] } });
    const [, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(init.method).toBe("POST");
    expect(init.body).toBe('{"name":"N5","tags":["a"]}');
    expect(new Headers(init.headers).get("Content-Type")).toBe("application/json");
  });

  it("garde les autres en-têtes et un Content-Type déjà posé", async () => {
    const fetchMock = stubFetch(json({ deck: { id: "d1", name: "N5" } }));
    await apiJson(
      "/api/decks",
      { method: "PATCH", headers: { "X-Test": "1", "Content-Type": "application/json; charset=utf-8" } },
      deckSchema,
      { json: { name: "N5" } },
    );
    const [, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    const headers = new Headers(init.headers);
    expect(headers.get("X-Test")).toBe("1");
    expect(headers.get("Content-Type")).toBe("application/json; charset=utf-8");
  });

  it("sérialise aussi null, false et 0", async () => {
    const fetchMock = vi.fn<typeof fetch>(() => Promise.resolve(json({ deck: { id: "d1", name: "N5" } })));
    vi.stubGlobal("fetch", fetchMock);
    for (const value of [null, false, 0]) {
      await apiJson("/api/x", { method: "POST" }, deckSchema, { json: value });
    }
    expect(fetchMock.mock.calls.map(([, init]) => init?.body)).toEqual(["null", "false", "0"]);
  });

  it("refuse un appel qui passe à la fois body et json", async () => {
    const fetchMock = stubFetch(json({}));
    await expect(apiJson("/api/x", { method: "POST", body: "x" }, deckSchema, { json: {} })).rejects.toBeInstanceOf(
      TypeError,
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("apiJson : erreur HTTP", () => {
  it("reprend le message { error } renvoyé par la route, avec le statut", async () => {
    stubFetch(json({ error: "Connecte-toi pour continuer." }, { status: 401 }));
    const error = await apiErrorOf(apiJson("/api/decks", undefined, deckSchema));
    expect(error.kind).toBe("http");
    expect(error.status).toBe(401);
    expect(error.message).toBe("Connecte-toi pour continuer.");
  });

  it.each([400, 403, 404, 409, 413, 500, 502])("gère le statut %i", async (status) => {
    stubFetch(json({ error: `Erreur ${status}` }, { status }));
    const error = await apiErrorOf(apiJson("/api/x", undefined, deckSchema));
    expect([error.kind, error.status, error.message]).toEqual(["http", status, `Erreur ${status}`]);
  });

  it("garde le corps pour les champs en plus (retryAt) et lit Retry-After", async () => {
    stubFetch(
      json(
        { error: "Tu pourras repasser ce palier un peu plus tard.", retryAt: "2026-11-27T10:00:00.000Z" },
        { status: 429, headers: { "Retry-After": "120" } },
      ),
    );
    const error = await apiErrorOf(apiJson("/api/exams", { method: "POST" }, deckSchema));
    expect(error.status).toBe(429);
    expect(error.body).toEqual({
      error: "Tu pourras repasser ce palier un peu plus tard.",
      retryAt: "2026-11-27T10:00:00.000Z",
    });
    expect(error.retryAfterSeconds).toBe(120);
  });

  it("n'invente pas de délai sans Retry-After valide", async () => {
    stubFetch(json({ error: "x" }, { status: 429, headers: { "Retry-After": "bientôt" } }));
    expect((await apiErrorOf(apiJson("/api/x", undefined, deckSchema))).retryAfterSeconds).toBeNull();
  });

  it("prend le message de repli quand le corps n'est pas du JSON (page d'erreur HTML)", async () => {
    stubFetch(
      new Response("<html>504 Gateway Timeout</html>", { status: 504, headers: { "Content-Type": "text/html" } }),
    );
    const error = await apiErrorOf(apiJson("/api/x", undefined, deckSchema));
    expect([error.kind, error.status, error.message, error.body]).toEqual(["http", 504, DEFAULT_ERROR_MESSAGE, null]);
  });

  it("prend le message de repli quand error est absent, vide ou n'est pas un texte", async () => {
    for (const body of [{}, { error: "" }, { error: "   " }, { error: 42 }, ["error"], null]) {
      stubFetch(json(body, { status: 500 }));
      expect((await apiErrorOf(apiJson("/api/x", undefined, deckSchema))).message).toBe(DEFAULT_ERROR_MESSAGE);
    }
  });

  it("utilise le message de repli propre à l'écran s'il est fourni", async () => {
    stubFetch(new Response("", { status: 500 }));
    const error = await apiErrorOf(
      apiJson("/api/x", undefined, deckSchema, { errorMessage: "L'analyse a échoué, réessaie." }),
    );
    expect(error.message).toBe("L'analyse a échoué, réessaie.");
  });

  it("préfère le message de la route au repli de l'écran", async () => {
    stubFetch(json({ error: "Deck introuvable." }, { status: 404 }));
    const error = await apiErrorOf(apiJson("/api/x", undefined, deckSchema, { errorMessage: "Repli" }));
    expect(error.message).toBe("Deck introuvable.");
  });
});

describe("apiJson : erreur réseau", () => {
  it("distingue l'échec de fetch (hors ligne, DNS…)", async () => {
    const cause = new TypeError("Failed to fetch");
    stubFetch(() => {
      throw cause;
    });
    const error = await apiErrorOf(apiJson("/api/x", undefined, deckSchema));
    expect([error.kind, error.status, error.message]).toEqual(["network", null, NETWORK_ERROR_MESSAGE]);
    expect(error.cause).toBe(cause);
  });

  it("laisse passer une annulation (AbortError) sans la transformer", async () => {
    const abort = new DOMException("The operation was aborted.", "AbortError");
    stubFetch(Promise.reject(abort));
    await expect(apiJson("/api/x", undefined, deckSchema)).rejects.toBe(abort);
  });

  it("classe aussi en erreur réseau un corps coupé pendant la lecture", async () => {
    const broken = new Response(
      new ReadableStream({
        start(controller) {
          controller.error(new TypeError("network error"));
        },
      }),
      { status: 200 },
    );
    stubFetch(broken);
    const error = await apiErrorOf(apiJson("/api/x", undefined, deckSchema));
    expect(error.kind).toBe("network");
  });
});

describe("apiJson : réponse hors schéma", () => {
  it("signale une réponse 200 qui ne respecte pas le schéma", async () => {
    stubFetch(json({ deck: { id: 1 } }));
    const error = await apiErrorOf(apiJson("/api/decks/d1", undefined, deckSchema));
    expect([error.kind, error.status, error.message]).toEqual(["invalid-response", 200, DEFAULT_ERROR_MESSAGE]);
    expect(error.body).toEqual({ deck: { id: 1 } });
    expect(error.cause).toBeInstanceOf(z.ZodError);
  });

  it("signale une réponse 200 qui n'est pas du JSON", async () => {
    stubFetch(new Response("<html>ok</html>", { status: 200 }));
    const error = await apiErrorOf(apiJson("/api/x", undefined, deckSchema));
    expect([error.kind, error.status, error.body]).toEqual(["invalid-response", 200, null]);
  });

  it("signale un corps vide quand le schéma attend des données", async () => {
    stubFetch(new Response(null, { status: 204 }));
    expect((await apiErrorOf(apiJson("/api/x", undefined, deckSchema))).kind).toBe("invalid-response");
  });

  it("utilise aussi le message de repli de l'écran", async () => {
    stubFetch(json({}));
    const error = await apiErrorOf(apiJson("/api/x", undefined, deckSchema, { errorMessage: "Repli" }));
    expect(error.message).toBe("Repli");
  });
});

describe("errorMessageOf et logLoadError", () => {
  it("prend le message d'une ApiError, sinon le repli", () => {
    expect(errorMessageOf(new ApiError("http", "Deck introuvable.", { status: 404 }), "Repli")).toBe(
      "Deck introuvable.",
    );
    expect(errorMessageOf(new Error("détail technique"), "Repli")).toBe("Repli");
    expect(errorMessageOf("texte", "Repli")).toBe("Repli");
  });

  it("écrit le détail dans la console", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    logLoadError("Chargement des decks", new ApiError("invalid-response", "x", { status: 200, body: { a: 1 } }));
    expect(spy).toHaveBeenCalledWith("Chargement des decks : invalid-response", {
      status: 200,
      body: { a: 1 },
      cause: undefined,
    });
    logLoadError("Chargement", new TypeError("boom"));
    expect(spy).toHaveBeenLastCalledWith("Chargement", expect.any(TypeError));
    spy.mockRestore();
  });
});

describe("apiResponse (fichier à télécharger)", () => {
  it("renvoie la réponse brute en cas de succès", async () => {
    stubFetch(new Response("mot\tsens", { status: 200, headers: { "Content-Type": "text/plain" } }));
    const response = await apiResponse("/api/decks/d1/export/anki");
    expect(await response.text()).toBe("mot\tsens");
  });

  it("reprend le message de la route, sinon le repli", async () => {
    stubFetch(json({ error: "Deck introuvable." }, { status: 404 }));
    const error = await apiErrorOf(apiResponse("/api/x", undefined, { errorMessage: "Repli" }));
    expect([error.kind, error.status, error.message]).toEqual(["http", 404, "Deck introuvable."]);

    stubFetch(new Response("<html>500</html>", { status: 500 }));
    expect((await apiErrorOf(apiResponse("/api/x", undefined, { errorMessage: "Repli" }))).message).toBe("Repli");
  });

  it("distingue l'erreur réseau et laisse passer une annulation", async () => {
    stubFetch(() => {
      throw new TypeError("Failed to fetch");
    });
    expect((await apiErrorOf(apiResponse("/api/x"))).kind).toBe("network");

    const abort = new DOMException("aborted", "AbortError");
    stubFetch(Promise.reject(abort));
    await expect(apiResponse("/api/x")).rejects.toBe(abort);
  });
});
