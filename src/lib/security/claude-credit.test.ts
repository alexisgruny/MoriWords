import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { hitRateLimitMock, sendEmailMock } = vi.hoisted(() => ({
  hitRateLimitMock: vi.fn(),
  sendEmailMock: vi.fn(),
}));

// Ni base ni vrai e-mail : le compteur d'alertes et l'envoi sont simulés.
vi.mock("./rate-limit", () => ({ hitRateLimit: hitRateLimitMock }));
vi.mock("@/lib/email/send-email", () => ({ isEmailConfigured: true, sendEmail: sendEmailMock }));

import Anthropic from "@anthropic-ai/sdk";

import { alertOwnerCreditExhausted, isCreditExhaustedError } from "./claude-credit";

beforeEach(() => {
  hitRateLimitMock.mockReset();
  sendEmailMock.mockReset();
  process.env.OWNER_EMAIL = "owner@example.com";
});

afterEach(() => {
  delete process.env.OWNER_EMAIL;
});

describe("isCreditExhaustedError", () => {
  it("recognizes the low credit balance error and the billing error", () => {
    expect(
      isCreditExhaustedError(
        new Anthropic.APIError(
          400,
          undefined,
          "Your credit balance is too low to access the Anthropic API.",
          undefined,
        ),
      ),
    ).toBe(true);
    expect(
      isCreditExhaustedError(new Anthropic.APIError(402, undefined, "Payment required", undefined, "billing_error")),
    ).toBe(true);
  });

  it("ignores other errors", () => {
    expect(isCreditExhaustedError(new Anthropic.APIError(500, undefined, "Internal error", undefined))).toBe(false);
    expect(isCreditExhaustedError(new Error("credit balance"))).toBe(false);
  });
});

describe("alertOwnerCreditExhausted", () => {
  it("emails the owner once per window", async () => {
    hitRateLimitMock.mockResolvedValueOnce({ allowed: true }).mockResolvedValueOnce({ allowed: false });

    await alertOwnerCreditExhausted();
    await alertOwnerCreditExhausted();

    expect(sendEmailMock).toHaveBeenCalledTimes(1);
    expect(sendEmailMock.mock.calls[0][0].to).toBe("owner@example.com");
  });

  it("does nothing without OWNER_EMAIL", async () => {
    delete process.env.OWNER_EMAIL;

    await alertOwnerCreditExhausted();

    expect(hitRateLimitMock).not.toHaveBeenCalled();
    expect(sendEmailMock).not.toHaveBeenCalled();
  });

  it("never throws when the email fails", async () => {
    hitRateLimitMock.mockResolvedValue({ allowed: true });
    sendEmailMock.mockRejectedValue(new Error("Resend en panne"));
    vi.spyOn(console, "error").mockImplementation(() => {});

    await expect(alertOwnerCreditExhausted()).resolves.toBeUndefined();
  });
});
