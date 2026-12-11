import { describe, expect, it } from "vitest";

import { isOwner, ownerEmail } from "./owner";

describe("ownerEmail", () => {
  it("renvoie l'adresse sans espaces, en minuscules", () => {
    expect(ownerEmail({ OWNER_EMAIL: " Moi@Example.com " })).toBe("moi@example.com");
  });

  it("renvoie null si la variable est absente ou vide", () => {
    expect(ownerEmail({})).toBeNull();
    expect(ownerEmail({ OWNER_EMAIL: "   " })).toBeNull();
  });
});

describe("isOwner", () => {
  it("compare sans tenir compte de la casse ni des espaces", () => {
    expect(isOwner("Moi@Example.com", { OWNER_EMAIL: " moi@example.com " })).toBe(true);
    expect(isOwner(" moi@example.com", { OWNER_EMAIL: "moi@example.com" })).toBe(true);
  });

  it("refuse une autre adresse, ou tout le monde sans OWNER_EMAIL", () => {
    expect(isOwner("autre@example.com", { OWNER_EMAIL: "moi@example.com" })).toBe(false);
    expect(isOwner("moi@example.com", {})).toBe(false);
    expect(isOwner("", { OWNER_EMAIL: "" })).toBe(false);
  });
});
