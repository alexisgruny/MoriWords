import { describe, expect, it } from "vitest";

import { pickJapaneseVoice } from "./speech";

const voice = (name: string, lang = "ja-JP", localService = true) => ({ name, lang, localService });

describe("pickJapaneseVoice", () => {
  it("prefers a natural voice over a basic local one", () => {
    const voices = [
      voice("Microsoft Haruka"),
      voice("Microsoft Nanami Online (Natural)", "ja-JP", false),
      voice("Thomas", "fr-FR"),
    ];
    expect(pickJapaneseVoice(voices)?.name).toBe("Microsoft Nanami Online (Natural)");
  });

  it("falls back to a local Japanese voice, never to another language", () => {
    expect(pickJapaneseVoice([voice("Remote", "ja_JP", false), voice("Haruka")])?.name).toBe("Haruka");
    expect(pickJapaneseVoice([voice("Thomas", "fr-FR")])).toBeUndefined();
  });
});
