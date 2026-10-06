import { describe, expect, it } from "vitest";

import { FEEDBACK_MAX_LENGTH, parseFeedback } from "./feedback";

describe("parseFeedback", () => {
  it("garde le message, la page et un email valide", () => {
    expect(parseFeedback({ message: "  Super appli !  ", page: "/lecons/n5", contact: "lea@example.com" })).toEqual({
      message: "Super appli !",
      page: "/lecons/n5",
      contact: "lea@example.com",
      kind: "avis",
    });
  });

  it("reconnaît une demande d'accès testeur et refuse un type inconnu", () => {
    expect(parseFeedback({ message: "Je veux tester", kind: "testeur" })?.kind).toBe("testeur");
    expect(parseFeedback({ message: "Je veux tester", kind: "admin" })).toBeNull();
  });

  it("ignore un contact qui n'est pas un email", () => {
    expect(parseFeedback({ message: "Un bug ici", contact: "pas un email" })?.contact).toBeNull();
  });

  it("refuse un message vide, trop court ou trop long", () => {
    expect(parseFeedback({ message: "  " })).toBeNull();
    expect(parseFeedback({ message: "ok" })).toBeNull();
    expect(parseFeedback({ message: "a".repeat(FEEDBACK_MAX_LENGTH + 1) })).toBeNull();
  });

  it("refuse une page qui n'est pas un chemin du site", () => {
    expect(parseFeedback({ message: "Un bug ici", page: "https://exemple.com" })).toBeNull();
  });

  it("refuse un corps qui n'est pas un objet", () => {
    expect(parseFeedback(null)).toBeNull();
    expect(parseFeedback("Un bug ici")).toBeNull();
  });
});
