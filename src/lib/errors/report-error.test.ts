import { describe, expect, it } from "vitest";

import { describeError, shouldReport } from "./report-error";

describe("relevé des erreurs du navigateur", () => {
  it("décrit une erreur avec son message et le début de sa pile", () => {
    const error = new TypeError("x is undefined");
    const description = describeError(error);
    expect(description.startsWith("TypeError: x is undefined")).toBe(true);
    expect(description.length).toBeLessThanOrEqual(1800);
  });

  it("ignore le bruit sans rapport avec le site", () => {
    expect(shouldReport("ResizeObserver loop completed with undelivered notifications.")).toBe(false);
    expect(shouldReport("Script error.")).toBe(false);
    expect(shouldReport("TypeError: Failed to fetch")).toBe(false);
    // Navigateur intégré d'une appli (HelloTalk) qui appelle ses propres fonctions.
    expect(shouldReport("ReferenceError: Can't find variable: onHide")).toBe(false);
    expect(shouldReport("ReferenceError: Can't find variable: onUnload")).toBe(false);
    expect(shouldReport("ReferenceError: Can't find variable: lessonData")).toBe(true);
    expect(shouldReport("TypeError: Cannot read properties of undefined (reading 'map')")).toBe(true);
  });
});
