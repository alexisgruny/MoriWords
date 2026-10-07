// Jeu « Quel anime ? » : le titre japonais d'un anime connu, à retrouver parmi
// quatre titres français. Données écrites à la main (titres officiels au
// Japon) ; la décomposition sert de petite leçon de vocabulaire après chaque
// réponse.
export type AnimeTitle = {
  ja: string;
  kana: string;
  romaji: string;
  // Titre sous lequel l'anime est connu en France.
  fr: string;
  // Traduction mot à mot du titre japonais (deuxième indice).
  literal: string;
  parts: Array<{ ja: string; fr: string }>;
};

export const ANIME_TITLES: AnimeTitle[] = [
  {
    ja: "ワンピース",
    kana: "わんぴーす",
    romaji: "wan pīsu",
    fr: "One Piece",
    literal: "Une pièce, un seul morceau",
    parts: [
      { ja: "ワン", fr: "un (de l'anglais « one »)" },
      { ja: "ピース", fr: "morceau, pièce (« piece »)" },
    ],
  },
  {
    ja: "ナルト",
    kana: "なると",
    romaji: "naruto",
    fr: "Naruto",
    literal: "Le prénom du héros, qui est aussi la rondelle de poisson des ramen",
    parts: [{ ja: "なると", fr: "rondelle de poisson en spirale, posée sur les ramen" }],
  },
  {
    ja: "進撃の巨人",
    kana: "しんげきのきょじん",
    romaji: "shingeki no kyojin",
    fr: "L'Attaque des Titans",
    literal: "Les géants à l'assaut",
    parts: [
      { ja: "進撃", fr: "assaut, avancée" },
      { ja: "の", fr: "de" },
      { ja: "巨人", fr: "géant (巨 = énorme, 人 = personne)" },
    ],
  },
  {
    ja: "鬼滅の刃",
    kana: "きめつのやいば",
    romaji: "kimetsu no yaiba",
    fr: "Demon Slayer",
    literal: "La lame qui anéantit les démons",
    parts: [
      { ja: "鬼", fr: "démon, ogre" },
      { ja: "滅", fr: "anéantir" },
      { ja: "刃", fr: "lame" },
    ],
  },
  {
    ja: "呪術廻戦",
    kana: "じゅじゅつかいせん",
    romaji: "jujutsu kaisen",
    fr: "Jujutsu Kaisen",
    literal: "Le combat des sorts",
    parts: [
      { ja: "呪術", fr: "sorcellerie, malédiction" },
      { ja: "廻戦", fr: "combat (戦 = bataille)" },
    ],
  },
  {
    ja: "ドラゴンボール",
    kana: "どらごんぼーる",
    romaji: "doragon bōru",
    fr: "Dragon Ball",
    literal: "La boule du dragon",
    parts: [
      { ja: "ドラゴン", fr: "dragon" },
      { ja: "ボール", fr: "boule, ballon" },
    ],
  },
  {
    ja: "千と千尋の神隠し",
    kana: "せんとちひろのかみかくし",
    romaji: "sen to chihiro no kamikakushi",
    fr: "Le Voyage de Chihiro",
    literal: "Sen, Chihiro et la disparition mystérieuse",
    parts: [
      { ja: "千", fr: "Sen, le nom que l'héroïne reçoit" },
      { ja: "と", fr: "et" },
      { ja: "千尋", fr: "Chihiro, son vrai prénom" },
      { ja: "神隠し", fr: "disparition causée par les esprits (神 = dieu, 隠す = cacher)" },
    ],
  },
  {
    ja: "となりのトトロ",
    kana: "となりのととろ",
    romaji: "tonari no totoro",
    fr: "Mon voisin Totoro",
    literal: "Totoro d'à côté",
    parts: [
      { ja: "となり", fr: "à côté, voisin" },
      { ja: "の", fr: "de" },
      { ja: "トトロ", fr: "Totoro" },
    ],
  },
  {
    ja: "名探偵コナン",
    kana: "めいたんていこなん",
    romaji: "meitantei konan",
    fr: "Détective Conan",
    literal: "Conan, le grand détective",
    parts: [
      { ja: "名", fr: "célèbre, grand" },
      { ja: "探偵", fr: "détective" },
    ],
  },
  {
    ja: "僕のヒーローアカデミア",
    kana: "ぼくのひーろーあかでみあ",
    romaji: "boku no hīrō akademia",
    fr: "My Hero Academia",
    literal: "Mon académie des héros",
    parts: [
      { ja: "僕", fr: "moi (dit plutôt par un garçon)" },
      { ja: "ヒーロー", fr: "héros" },
      { ja: "アカデミア", fr: "académie" },
    ],
  },
  {
    ja: "鋼の錬金術師",
    kana: "はがねのれんきんじゅつし",
    romaji: "hagane no renkinjutsushi",
    fr: "Fullmetal Alchemist",
    literal: "L'alchimiste d'acier",
    parts: [
      { ja: "鋼", fr: "acier" },
      { ja: "錬金術", fr: "alchimie" },
      { ja: "師", fr: "maître, spécialiste" },
    ],
  },
  {
    ja: "デスノート",
    kana: "ですのーと",
    romaji: "desu nōto",
    fr: "Death Note",
    literal: "Le cahier de la mort",
    parts: [
      { ja: "デス", fr: "mort (de l'anglais « death »)" },
      { ja: "ノート", fr: "cahier (« note »)" },
    ],
  },
  {
    ja: "美少女戦士セーラームーン",
    kana: "びしょうじょせんしせーらーむーん",
    romaji: "bishōjo senshi sērā mūn",
    fr: "Sailor Moon",
    literal: "La jolie guerrière en costume de marin, Lune",
    parts: [
      { ja: "美少女", fr: "jolie jeune fille" },
      { ja: "戦士", fr: "guerrière, guerrier" },
      { ja: "セーラー", fr: "marin (l'uniforme d'écolière japonais)" },
      { ja: "ムーン", fr: "lune" },
    ],
  },
  {
    ja: "聖闘士星矢",
    kana: "せいんとせいや",
    romaji: "seinto seiya",
    fr: "Les Chevaliers du Zodiaque",
    literal: "Seiya, le saint guerrier",
    parts: [
      { ja: "聖闘士", fr: "saint guerrier, lu à l'anglaise « seinto » (聖 = sacré, 闘士 = combattant)" },
      { ja: "星矢", fr: "Seiya, le héros (星 = étoile, 矢 = flèche)" },
    ],
  },
  {
    ja: "キャプテン翼",
    kana: "きゃぷてんつばさ",
    romaji: "kyaputen tsubasa",
    fr: "Olive et Tom",
    literal: "Capitaine Tsubasa",
    parts: [
      { ja: "キャプテン", fr: "capitaine" },
      { ja: "翼", fr: "aile, et le prénom du héros (Olive en France)" },
    ],
  },
  {
    ja: "ポケットモンスター",
    kana: "ぽけっともんすたー",
    romaji: "poketto monsutā",
    fr: "Pokémon",
    literal: "Les monstres de poche",
    parts: [
      { ja: "ポケット", fr: "poche" },
      { ja: "モンスター", fr: "monstre" },
    ],
  },
  {
    ja: "新世紀エヴァンゲリオン",
    kana: "しんせいきえゔぁんげりおん",
    romaji: "shin seiki evangerion",
    fr: "Neon Genesis Evangelion",
    literal: "L'Évangile du nouveau siècle",
    parts: [
      { ja: "新", fr: "nouveau" },
      { ja: "世紀", fr: "siècle" },
      { ja: "エヴァンゲリオン", fr: "évangile (du grec)" },
    ],
  },
  {
    ja: "もののけ姫",
    kana: "もののけひめ",
    romaji: "mononoke hime",
    fr: "Princesse Mononoké",
    literal: "La princesse des esprits",
    parts: [
      { ja: "もののけ", fr: "esprit, spectre" },
      { ja: "姫", fr: "princesse" },
    ],
  },
  {
    ja: "魔女の宅急便",
    kana: "まじょのたっきゅうびん",
    romaji: "majo no takkyūbin",
    fr: "Kiki la petite sorcière",
    literal: "Le service de livraison de la sorcière",
    parts: [
      { ja: "魔女", fr: "sorcière" },
      { ja: "宅急便", fr: "livraison à domicile" },
    ],
  },
  {
    ja: "ハウルの動く城",
    kana: "はうるのうごくしろ",
    romaji: "hauru no ugoku shiro",
    fr: "Le Château ambulant",
    literal: "Le château qui bouge de Hauru",
    parts: [
      { ja: "ハウル", fr: "Hauru, le magicien" },
      { ja: "動く", fr: "bouger" },
      { ja: "城", fr: "château" },
    ],
  },
  {
    ja: "天空の城ラピュタ",
    kana: "てんくうのしろらぴゅた",
    romaji: "tenkū no shiro rapyuta",
    fr: "Le Château dans le ciel",
    literal: "Laputa, le château du ciel",
    parts: [
      { ja: "天空", fr: "ciel" },
      { ja: "城", fr: "château" },
      { ja: "ラピュタ", fr: "Laputa, l'île volante" },
    ],
  },
  {
    ja: "君の名は。",
    kana: "きみのなは",
    romaji: "kimi no na wa",
    fr: "Your Name",
    literal: "Ton nom, c'est… ?",
    parts: [
      { ja: "君", fr: "toi" },
      { ja: "名", fr: "nom" },
      { ja: "は", fr: "particule du thème (la phrase reste en suspens)" },
    ],
  },
  {
    ja: "風の谷のナウシカ",
    kana: "かぜのたにのなうしか",
    romaji: "kaze no tani no naushika",
    fr: "Nausicaä de la vallée du vent",
    literal: "Nausicaä de la vallée du vent",
    parts: [
      { ja: "風", fr: "vent" },
      { ja: "谷", fr: "vallée" },
      { ja: "ナウシカ", fr: "Nausicaä, l'héroïne" },
    ],
  },
  {
    ja: "北斗の拳",
    kana: "ほくとのけん",
    romaji: "hokuto no ken",
    fr: "Ken le Survivant",
    literal: "Le poing de la Grande Ourse",
    parts: [
      { ja: "北斗", fr: "la Grande Ourse (北 = nord)" },
      { ja: "拳", fr: "poing" },
    ],
  },
  {
    ja: "銀魂",
    kana: "ぎんたま",
    romaji: "gintama",
    fr: "Gintama",
    literal: "Âme d'argent",
    parts: [
      { ja: "銀", fr: "argent (le métal)" },
      { ja: "魂", fr: "âme" },
    ],
  },
  {
    ja: "東京喰種",
    kana: "とうきょうぐーる",
    romaji: "tōkyō gūru",
    fr: "Tokyo Ghoul",
    literal: "Les goules de Tokyo",
    parts: [
      { ja: "東京", fr: "Tokyo (東 = est, 京 = capitale)" },
      { ja: "喰種", fr: "goule, lu « gūru » (喰 = dévorer, 種 = espèce)" },
    ],
  },
  {
    ja: "約束のネバーランド",
    kana: "やくそくのねばーらんど",
    romaji: "yakusoku no nebārando",
    fr: "The Promised Neverland",
    literal: "Le Pays imaginaire promis",
    parts: [
      { ja: "約束", fr: "promesse" },
      { ja: "ネバーランド", fr: "le Pays imaginaire de Peter Pan" },
    ],
  },
  {
    ja: "推しの子",
    kana: "おしのこ",
    romaji: "oshi no ko",
    fr: "Oshi no Ko",
    literal: "L'enfant de mon idole",
    parts: [
      { ja: "推し", fr: "son idole préférée" },
      { ja: "子", fr: "enfant" },
    ],
  },
  {
    ja: "葬送のフリーレン",
    kana: "そうそうのふりーれん",
    romaji: "sōsō no furīren",
    fr: "Frieren",
    literal: "Frieren, celle qui accompagne les défunts",
    parts: [
      { ja: "葬送", fr: "cortège funèbre, funérailles" },
      { ja: "フリーレン", fr: "Frieren, la magicienne" },
    ],
  },
  {
    ja: "薬屋のひとりごと",
    kana: "くすりやのひとりごと",
    romaji: "kusuriya no hitorigoto",
    fr: "Les Carnets de l'apothicaire",
    literal: "Le monologue de l'apothicaire",
    parts: [
      { ja: "薬屋", fr: "apothicaire (薬 = médicament, 屋 = boutique)" },
      { ja: "ひとりごと", fr: "parler tout seul, monologue" },
    ],
  },
  {
    ja: "ハイキュー!!",
    kana: "はいきゅー",
    romaji: "haikyū",
    fr: "Haikyu!!",
    literal: "Volley-ball",
    parts: [{ ja: "ハイキュー", fr: "volley-ball, de l'ancien mot 排球" }],
  },
  {
    ja: "犬夜叉",
    kana: "いぬやしゃ",
    romaji: "inuyasha",
    fr: "Inuyasha",
    literal: "Le démon chien",
    parts: [
      { ja: "犬", fr: "chien" },
      { ja: "夜叉", fr: "démon (夜 = nuit)" },
    ],
  },
  {
    ja: "遊☆戯☆王",
    kana: "ゆうぎおう",
    romaji: "yūgiō",
    fr: "Yu-Gi-Oh!",
    literal: "Le roi des jeux",
    parts: [
      { ja: "遊戯", fr: "jeu" },
      { ja: "王", fr: "roi" },
    ],
  },
  {
    ja: "怪獣8号",
    kana: "かいじゅうはちごう",
    romaji: "kaijū hachi-gō",
    fr: "Kaiju n° 8",
    literal: "Monstre numéro 8",
    parts: [
      { ja: "怪獣", fr: "monstre géant" },
      { ja: "8号", fr: "numéro 8" },
    ],
  },
  {
    ja: "チェンソーマン",
    kana: "ちぇんそーまん",
    romaji: "chensō man",
    fr: "Chainsaw Man",
    literal: "L'homme tronçonneuse",
    parts: [
      { ja: "チェンソー", fr: "tronçonneuse" },
      { ja: "マン", fr: "homme" },
    ],
  },
  {
    ja: "火垂るの墓",
    kana: "ほたるのはか",
    romaji: "hotaru no haka",
    fr: "Le Tombeau des lucioles",
    literal: "La tombe des lucioles",
    parts: [
      { ja: "火垂る", fr: "luciole, écriture poétique (d'habitude 蛍 ; 火 = feu)" },
      { ja: "墓", fr: "tombe" },
    ],
  },
  {
    ja: "シティーハンター",
    kana: "してぃーはんたー",
    romaji: "shitī hantā",
    fr: "Nicky Larson",
    literal: "Le chasseur de la ville",
    parts: [
      { ja: "シティー", fr: "ville" },
      { ja: "ハンター", fr: "chasseur" },
    ],
  },
  {
    ja: "頭文字D",
    kana: "いにしゃるでぃー",
    romaji: "inisharu dī",
    fr: "Initial D",
    literal: "L'initiale D",
    parts: [{ ja: "頭文字", fr: "initiale, lue ici à l'anglaise (頭 = tête, 文字 = lettre)" }],
  },
  {
    ja: "ジョジョの奇妙な冒険",
    kana: "じょじょのきみょうなぼうけん",
    romaji: "jojo no kimyō na bōken",
    fr: "JoJo's Bizarre Adventure",
    literal: "L'étrange aventure de JoJo",
    parts: [
      { ja: "奇妙な", fr: "étrange, bizarre" },
      { ja: "冒険", fr: "aventure" },
    ],
  },
  {
    ja: "転生したらスライムだった件",
    kana: "てんせいしたらすらいむだったけん",
    romaji: "tensei shitara suraimu datta ken",
    fr: "Moi, quand je me réincarne en Slime",
    literal: "L'histoire où, réincarné, j'étais un slime",
    parts: [
      { ja: "転生", fr: "réincarnation" },
      { ja: "したら", fr: "quand on l'a fait (forme en たら)" },
      { ja: "だった", fr: "était (passé de だ)" },
      { ja: "件", fr: "affaire, histoire" },
    ],
  },
  {
    ja: "ハンター×ハンター",
    kana: "はんたーはんたー",
    romaji: "hantā hantā",
    fr: "Hunter × Hunter",
    literal: "Chasseur × chasseur",
    parts: [{ ja: "ハンター", fr: "chasseur" }],
  },
  {
    ja: "スラムダンク",
    kana: "すらむだんく",
    romaji: "suramu danku",
    fr: "Slam Dunk",
    literal: "Le panier marqué en force, smashé",
    parts: [
      { ja: "スラム", fr: "frapper fort (de l'anglais « slam »)" },
      { ja: "ダンク", fr: "smash au basket (« dunk »)" },
    ],
  },
  {
    ja: "ソードアート・オンライン",
    kana: "そーどあーと・おんらいん",
    romaji: "sōdo āto onrain",
    fr: "Sword Art Online",
    literal: "L'art de l'épée en ligne",
    parts: [
      { ja: "ソード", fr: "épée" },
      { ja: "アート", fr: "art" },
      { ja: "オンライン", fr: "en ligne" },
    ],
  },
];

// Points d'une manche : 3 sans indice, 2 avec la lecture, 1 avec le sens.
export const ANIME_MAX_POINTS = 3;

export function animePoints(hintsUsed: number, isRight: boolean): number {
  return isRight ? Math.max(1, ANIME_MAX_POINTS - hintsUsed) : 0;
}
