import { describe, expect, it } from "vitest";

import { verbForm } from "./conjugate";

describe("verbForm", () => {
  it("conjugue un godan, y compris les formes en て irrégulières", () => {
    expect(verbForm("書く", "かく", "masu")).toBe("書きます");
    expect(verbForm("書く", "かく", "te")).toBe("書いて");
    expect(verbForm("行く", "いく", "te")).toBe("行って");
    expect(verbForm("読む", "よむ", "ta")).toBe("読んだ");
    expect(verbForm("買う", "かう", "nai")).toBe("買わない");
    expect(verbForm("話す", "はなす", "potential")).toBe("話せる");
    expect(verbForm("待つ", "まつ", "volitional")).toBe("待とう");
    expect(verbForm("書く", "かく", "causativePassive")).toBe("書かせられる");
    expect(verbForm("帰る", "かえる", "nai")).toBe("帰らない");
  });

  it("conjugue un ichidan", () => {
    expect(verbForm("食べる", "たべる", "nakatta")).toBe("食べなかった");
    expect(verbForm("見る", "みる", "potential")).toBe("見られる");
    expect(verbForm("起きる", "おきる", "ba")).toBe("起きれば");
    expect(verbForm("食べる", "たべる", "nakereba")).toBe("食べなければならない");
  });

  it("conjugue les irréguliers する et 来る", () => {
    expect(verbForm("する", undefined, "potential")).toBe("できる");
    expect(verbForm("勉強する", undefined, "masu")).toBe("勉強します");
    expect(verbForm("来る", "くる", "nai")).toBe("来ない");
    expect(verbForm("来る", "くる", "volitional")).toBe("来よう");
    expect(verbForm("来る", "くる", "teiru")).toBe("来ている");
  });
});
