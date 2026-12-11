import { type VerbFormKey, verbForm } from "./conjugate";
import { conjugationForms } from "./forms";

// Pages publiques des formes de conjugaison (/conjugaison/[formId]) : la forme
// appliquée à des mots courants, calculée par le conjugueur local (sans IA).

const FORM_KEYS: Record<string, VerbFormKey> = {
  "n5-masu": "masu",
  "n5-masen": "masen",
  "n5-mashita": "mashita",
  "n5-te-form": "te",
  "n5-teiru": "teiru",
  "n5-nai-form": "nai",
  "n5-ta-form": "ta",
  "n5-nakatta": "nakatta",
  "n5-tai": "tai",
  "n5-mashou": "mashou",
  "n4-volitional-plain": "volitional",
  "n4-conditional-ba": "ba",
  "n4-conditional-tara": "tara",
  "n4-potential": "potential",
  "n4-passive": "passive",
  "n4-nakereba": "nakereba",
  "n3-causative": "causative",
  "n3-causative-passive": "causativePassive",
};

// Verbes de base des tableaux : godan (dont les て irréguliers), ichidan, する, 来る.
const TABLE_VERBS: Array<{ base: string; reading?: string; meaning: string; group: string }> = [
  { base: "書く", reading: "かく", meaning: "écrire", group: "godan" },
  { base: "読む", reading: "よむ", meaning: "lire", group: "godan" },
  { base: "話す", reading: "はなす", meaning: "parler", group: "godan" },
  { base: "待つ", reading: "まつ", meaning: "attendre", group: "godan" },
  { base: "買う", reading: "かう", meaning: "acheter", group: "godan" },
  { base: "遊ぶ", reading: "あそぶ", meaning: "jouer", group: "godan" },
  { base: "行く", reading: "いく", meaning: "aller", group: "godan (て irrégulier)" },
  { base: "帰る", reading: "かえる", meaning: "rentrer", group: "godan (en -eru)" },
  { base: "食べる", reading: "たべる", meaning: "manger", group: "ichidan" },
  { base: "見る", reading: "みる", meaning: "voir", group: "ichidan" },
  { base: "する", meaning: "faire", group: "irrégulier" },
  { base: "来る", reading: "くる", meaning: "venir", group: "irrégulier" },
];

// Adjectifs : colonnes fixes (formes affirmative, négative, passées, en て).
const ADJECTIVE_TABLES: Record<
  string,
  { headers: string[]; rows: Array<{ base: string; reading: string; meaning: string; forms: string[] }> }
> = {
  "n5-i-adjective": {
    headers: ["Négatif", "Passé", "Passé négatif", "En て"],
    rows: [
      {
        base: "高い",
        reading: "たかい",
        meaning: "cher, haut",
        forms: ["高くない", "高かった", "高くなかった", "高くて"],
      },
      {
        base: "楽しい",
        reading: "たのしい",
        meaning: "amusant",
        forms: ["楽しくない", "楽しかった", "楽しくなかった", "楽しくて"],
      },
      {
        base: "大きい",
        reading: "おおきい",
        meaning: "grand",
        forms: ["大きくない", "大きかった", "大きくなかった", "大きくて"],
      },
      {
        base: "いい",
        reading: "いい",
        meaning: "bien, bon",
        forms: ["よくない", "よかった", "よくなかった", "よくて"],
      },
    ],
  },
  "n5-na-adjective": {
    headers: ["Négatif", "Passé", "Passé négatif", "En で"],
    rows: [
      {
        base: "静か",
        reading: "しずか",
        meaning: "calme",
        forms: ["静かじゃない", "静かだった", "静かじゃなかった", "静かで"],
      },
      {
        base: "好き",
        reading: "すき",
        meaning: "aimé",
        forms: ["好きじゃない", "好きだった", "好きじゃなかった", "好きで"],
      },
      {
        base: "元気",
        reading: "げんき",
        meaning: "en forme",
        forms: ["元気じゃない", "元気だった", "元気じゃなかった", "元気で"],
      },
      {
        base: "有名",
        reading: "ゆうめい",
        meaning: "célèbre",
        forms: ["有名じゃない", "有名だった", "有名じゃなかった", "有名で"],
      },
    ],
  },
};

export type ConjugationTable =
  | { kind: "verbes"; rows: Array<{ base: string; reading?: string; meaning: string; group: string; form: string }> }
  | {
      kind: "adjectifs";
      headers: string[];
      rows: Array<{ base: string; reading: string; meaning: string; forms: string[] }>;
    };

export function conjugationTable(formId: string): ConjugationTable | null {
  const key = FORM_KEYS[formId];
  if (key) {
    return {
      kind: "verbes",
      rows: TABLE_VERBS.map((verb) => ({ ...verb, form: verbForm(verb.base, verb.reading, key) })),
    };
  }
  const adjectives = ADJECTIVE_TABLES[formId];
  return adjectives ? { kind: "adjectifs", ...adjectives } : null;
}

export function findConjugationForm(id: string) {
  return conjugationForms.find((form) => form.id === id);
}

export function conjugationFormPath(id: string): string {
  return `/conjugaison/${id}`;
}
