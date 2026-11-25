import { afterEach, describe, expect, it, vi } from "vitest";

import { sendPasswordResetEmail } from "./send-email";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("sendPasswordResetEmail", () => {
  it("envoie le lien par l'API Resend, nom échappé dans le HTML", async () => {
    vi.stubEnv("RESEND_API_KEY", "test-key");
    vi.stubEnv("EMAIL_FROM", "MoriWords <test@example.com>");
    const fetchMock = vi.fn(async () => new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    await sendPasswordResetEmail("lea@example.com", "<Léa>", "https://moriwords.fr/reset?token=abc");

    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://api.resend.com/emails");
    expect((init.headers as Record<string, string>).Authorization).toBe("Bearer test-key");
    const body = JSON.parse(String(init.body)) as { to: string; html: string; text: string };
    expect(body.to).toBe("lea@example.com");
    expect(body.text).toContain("https://moriwords.fr/reset?token=abc");
    expect(body.html).toContain("&lt;Léa&gt;");
    expect(body.html).not.toContain("<Léa>");
  });

  it("échoue sans détail interne quand Resend refuse", async () => {
    vi.stubEnv("RESEND_API_KEY", "test-key");
    vi.stubEnv("EMAIL_FROM", "MoriWords <test@example.com>");
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("clé invalide", { status: 401 })),
    );
    vi.spyOn(console, "error").mockImplementation(() => {});

    await expect(sendPasswordResetEmail("lea@example.com", "Léa", "https://x")).rejects.toThrow(
      "L'email n'a pas pu être envoyé.",
    );
  });

  it("refuse d'envoyer sans configuration", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    await expect(sendPasswordResetEmail("lea@example.com", "Léa", "https://x")).rejects.toThrow("non configuré");
  });
});
