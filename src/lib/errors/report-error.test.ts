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

  it("ignore les scripts injectés par une appli Android, sans masquer les erreurs du site", () => {
    expect(
      shouldReport(
        "ReferenceError: onShow is not defined\nReferenceError: onShow is not defined\n    at <anonymous>:1:1",
      ),
    ).toBe(false);
    expect(
      shouldReport(
        "SyntaxError: Failed to execute 'appendChild' on 'Node': Identifier 'source' has already been declared\nSyntaxError: Identifier 'source' has already been declared\n    at <anonymous>:1:10144\n    at <anonymous>:1:10165",
      ),
    ).toBe(false);
    expect(
      shouldReport(
        "ReferenceError: onClose is not defined\n    at onClick (https://moriwords.com/_next/static/chunks/a.js:1:20)",
      ),
    ).toBe(true);
    // Une fonction native dans la pile ne suffit pas à disculper le site.
    expect(
      shouldReport(
        "TypeError: x is not a function\n    at Array.map (<anonymous>)\n    at https://moriwords.com/_next/static/chunks/a.js:1:20",
      ),
    ).toBe(true);
    expect(shouldReport("ReferenceError: onClose is not defined")).toBe(true);
  });
});
