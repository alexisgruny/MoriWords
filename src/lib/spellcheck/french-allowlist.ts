// Mots absents du dictionnaire français (dictionary-fr) mais légitimes dans
// le contenu du site : termes de linguistique japonaise, niveaux JLPT, noms
// propres et romanisations. Complété au fur et à mesure des faux positifs
// trouvés par check-french.test.ts (jamais pour cacher une vraie faute).
export const FRENCH_ALLOWLIST: string[] = [
  // Emprunts courants (dessin animé japonais, paquet de fiches de révision)
  "deck",
  "decks",
  "anime",
  "animes",
  "mini-jeux",
  // Méthode d'écoute (répéter en imitant)
  "shadowing",
  // Romanisations citées dans les guides
  "yabai",
  "sugoi",
  "daijōbu",
  "maji",
  "nani",
  "gomen",
  "ore",
  "omae",
  "beddo",
  "Marī",
  "ti",
  // Niveaux JLPT
  "JLPT",
  // Nom officiel (anglais) de l'examen
  "Japanese-Language",
  "Proficiency",
  "N5",
  "N4",
  "N3",
  "N2",
  "N1",

  // Linguistique japonaise (romanisation Hepburn)
  "godan",
  "ichidan",
  "okurigana",
  "furigana",
  "kanji",
  "kana",
  "hiragana",
  "katakana",
  "kun'yomi",
  "on'yomi",
  // Lecture on / lecture kun, dans les guides.
  "kun",
  // Parcours débutant (src/lib/course/lessons.ts) : syllabes et mots en
  // rōmaji donnés comme prononciation, noms des signes diacritiques.
  "ten",
  "maru",
  "ka", "ki", "ku", "ke", "ko", "ga", "sa", "shi", "su", "so", "sho", "sha", "shin",
  "za", "da", "de", "t", "te", "tsu", "na", "ne", "n", "wa", "fu", "pa", "k",
  "kō", "kya", "kyō", "kitte", "kōhī", "suki", "desu", "koo",
  "ro", "nu", "me", "chi", "to", "he", "kyaku", "kiyaku", "biru", "bīru", "hana", "hyaku", "sen", "ichiman",
  // Prénoms japonais des questions de compréhension du bilan.
  "yuki", "sakura",
  // Mots japonais passés en français (cours N4).
  "ryokan", "ramen", "onigiri", "tanaka", "yukata", "mori", "yamada",
  // Mot anglais cité comme origine d'un emprunt (コーヒー < coffee).
  "coffee",
  "keigo",
  "sonkeigo",
  "kenjougo",
  "teineigo",
  "kyouiku",
  "kokuji",
  "daimyo",
  "satori",
  "shogi",
  "zelkova",
  "fuki",
  "hagi",
  "sake",
  "ayu",
  "monme",
  "rin",
  "cryptomère",

  // Marques, organisations, personnes, lieux
  "MoriWords",
  "Claude",
  "Anthropic",
  "Vercel",
  "Neon",
  "Tanos",
  "KANJIDIC",
  "EDRDG",
  "Waller",
  "Fuji",
  "Nara",
  "Yamato",
  "Natsume",
  "Sōseki",

  // Tournures françaises correctes que le dictionnaire ne reconnaît pas
  // (contractions/inversions avec trait d'union ou apostrophe, tournures
  // hyphénées de linguistique) — vérifiées, pas des fautes.
  "wa",
  "Qu'est-ce",
  "Puis-je",
  "soit-il",
  "causative-passive",
  "petit-enfant",
];
