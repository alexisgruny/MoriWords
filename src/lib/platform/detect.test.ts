import { describe, expect, it } from "vitest";

import { classifyPlatform } from "./detect";

const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1";
const ANDROID = "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Chrome/130.0 Mobile Safari/537.36";
const MAC = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.0 Safari/605.1.15";
const WINDOWS = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0 Safari/537.36";

describe("classifyPlatform", () => {
  it("reconnaît l'appli installée, même sur ordinateur", () => {
    expect(classifyPlatform({ standalone: true, userAgent: IPHONE, coarsePointer: true })).toBe("app");
    expect(classifyPlatform({ standalone: true, userAgent: WINDOWS, coarsePointer: false })).toBe("app");
  });

  it("distingue le navigateur mobile de l'ordinateur", () => {
    expect(classifyPlatform({ standalone: false, userAgent: IPHONE, coarsePointer: true })).toBe("mobile");
    expect(classifyPlatform({ standalone: false, userAgent: ANDROID, coarsePointer: true })).toBe("mobile");
    expect(classifyPlatform({ standalone: false, userAgent: WINDOWS, coarsePointer: false })).toBe("desktop");
    expect(classifyPlatform({ standalone: false, userAgent: MAC, coarsePointer: false })).toBe("desktop");
  });

  it("classe un iPad récent (user agent de Mac, écran tactile) en mobile", () => {
    expect(classifyPlatform({ standalone: false, userAgent: MAC, coarsePointer: true })).toBe("mobile");
  });
});
