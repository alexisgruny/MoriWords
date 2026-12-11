// Jeu « Répliques cultes » : une réplique célèbre, à rattacher à son anime.
// Répliques courtes (quelques mots), écrites à la main ; anime = titre
// français tel qu'il figure dans ANIME_TITLES.
export type AnimeQuote = {
  ja: string;
  // Adresse de la page (/repliques-anime/slug) : romaji tel qu'on le tape
  // dans une recherche (« omae-wa-mou-shindeiru »).
  slug: string;
  // Une ou deux phrases : quand et pourquoi la réplique est dite.
  context: string;
  // Forme de conjugaison utilisée dans la réplique (lien vers sa page).
  grammar?: string;
  // Lecture : kanji remplacés par leur lecture, kana gardés tels quels.
  kana: string;
  romaji: string;
  anime: string;
  speaker: string;
  // Traduction (deuxième indice).
  fr: string;
  parts: Array<{ ja: string; fr: string }>;
};

export const ANIME_QUOTES: AnimeQuote[] = [
  {
    ja: "お前はもう死んでいる",
    slug: "omae-wa-mou-shindeiru",
    context:
      "Kenshiro le dit à un adversaire qu'il vient de frapper sur ses points vitaux : l'ennemi ne le sait pas encore, mais il est déjà condamné. La réplique est devenue un mème dans le monde entier, souvent suivie d'un « なに？! » (nani, « quoi ?! »).",
    grammar: "n5-teiru",
    kana: "おまえはもうしんでいる",
    romaji: "omae wa mō shinde iru",
    anime: "Ken le Survivant",
    speaker: "Kenshiro",
    fr: "Tu es déjà mort.",
    parts: [
      { ja: "お前", fr: "toi (familier, brusque)" },
      { ja: "もう", fr: "déjà" },
      { ja: "死んでいる", fr: "être mort (forme en ている : un état)" },
    ],
  },
  {
    ja: "ひでぶ！",
    slug: "hidebu",
    context:
      "Le cri que pousse un ennemi au moment où il explose sous les coups de Kenshiro. Le manga invente un cri différent pour presque chaque adversaire (あべし, たわば…).",
    kana: "ひでぶ",
    romaji: "hidebu",
    anime: "Ken le Survivant",
    speaker: "un ennemi de Kenshiro",
    fr: "Un cri d'agonie inventé, sans aucun sens.",
    parts: [{ ja: "ひでぶ", fr: "onomatopée inventée par le manga" }],
  },
  {
    ja: "戦え",
    slug: "tatakae",
    context:
      "Le mot qu'Eren répète tout au long de la série : continuer à se battre, quoi qu'il arrive. Il se le crie aussi à lui-même dans les moments de désespoir.",
    kana: "たたかえ",
    romaji: "tatakae",
    anime: "L'Attaque des Titans",
    speaker: "Eren",
    fr: "Bats-toi !",
    parts: [{ ja: "戦え", fr: "impératif de 戦う, se battre" }],
  },
  {
    ja: "心臓を捧げよ！",
    slug: "shinzou-wo-sasageyo",
    context:
      "Le cri de ralliement du bataillon d'exploration : poing droit sur le cœur, les soldats promettent de donner leur vie pour l'humanité.",
    kana: "しんぞうをささげよ",
    romaji: "shinzō wo sasageyo",
    anime: "L'Attaque des Titans",
    speaker: "Erwin et le bataillon d'exploration",
    fr: "Offrez vos cœurs !",
    parts: [
      { ja: "心臓", fr: "cœur (l'organe)" },
      { ja: "を", fr: "particule du complément d'objet" },
      { ja: "捧げよ", fr: "offrez, impératif littéraire de 捧げる" },
    ],
  },
  {
    ja: "海賊王に俺はなる！",
    slug: "kaizoku-ou-ni-ore-wa-naru",
    context:
      "La promesse que Luffy répète depuis le premier épisode : trouver le One Piece et devenir le roi des pirates. L'ordre des mots met le but en avant, et « moi » juste avant le verbe, pour insister.",
    kana: "かいぞくおうにおれはなる",
    romaji: "kaizoku-ō ni ore wa naru",
    anime: "One Piece",
    speaker: "Luffy",
    fr: "Le roi des pirates, c'est moi qui le deviendrai !",
    parts: [
      { ja: "海賊", fr: "pirate" },
      { ja: "王", fr: "roi" },
      { ja: "俺", fr: "moi (familier, masculin)" },
      { ja: "なる", fr: "devenir (avec に)" },
    ],
  },
  {
    ja: "影分身の術",
    slug: "kage-bunshin-no-jutsu",
    context:
      "La technique préférée de Naruto : il crée des dizaines de copies de lui-même. Le mot 術 (jutsu) se retrouve dans le nom de toutes les techniques ninja.",
    kana: "かげぶんしんのじゅつ",
    romaji: "kage bunshin no jutsu",
    anime: "Naruto",
    speaker: "Naruto",
    fr: "La technique des clones de l'ombre.",
    parts: [
      { ja: "影", fr: "ombre" },
      { ja: "分身", fr: "double, clone" },
      { ja: "術", fr: "technique" },
    ],
  },
  {
    ja: "だってばよ！",
    slug: "dattebayo",
    context:
      "Naruto termine ses phrases par ce tic pour insister, un peu comme « je te dis ! ». Il n'a pas de traduction fixe : chaque version l'adapte à sa façon, ou le laisse de côté.",
    kana: "だってばよ",
    romaji: "dattebayo",
    anime: "Naruto",
    speaker: "Naruto",
    fr: "Son tic de langage en fin de phrase, sans vraie traduction.",
    parts: [
      { ja: "だ", fr: "c'est" },
      { ja: "ってば", fr: "insistance (« je te dis »)" },
      { ja: "よ", fr: "affirmation" },
    ],
  },
  {
    ja: "領域展開",
    slug: "ryouiki-tenkai",
    context:
      "Le sort le plus puissant des exorcistes : ils enferment l'adversaire dans un espace créé par leur énergie, où leurs attaques touchent à coup sûr.",
    kana: "りょういきてんかい",
    romaji: "ryōiki tenkai",
    anime: "Jujutsu Kaisen",
    speaker: "les exorcistes",
    fr: "Extension du territoire.",
    parts: [
      { ja: "領域", fr: "territoire, domaine" },
      { ja: "展開", fr: "déploiement" },
    ],
  },
  {
    ja: "大丈夫、僕最強だから",
    slug: "daijoubu-boku-saikyou-dakara",
    context:
      "Gojo rassure les autres avant un combat, avec une confiance totale. Le mot 最強 (saikyō) se forme avec 最 (le plus) et 強 (fort).",
    kana: "だいじょうぶ、ぼくさいきょうだから",
    romaji: "daijōbu, boku saikyō dakara",
    anime: "Jujutsu Kaisen",
    speaker: "Gojo",
    fr: "T'inquiète, je suis le plus fort.",
    parts: [
      { ja: "大丈夫", fr: "ça va, pas de souci" },
      { ja: "僕", fr: "moi" },
      { ja: "最強", fr: "le plus fort" },
      { ja: "だから", fr: "parce que c'est" },
    ],
  },
  {
    ja: "全集中・水の呼吸",
    slug: "zenshuuchuu-mizu-no-kokyuu",
    context:
      "Tanjiro annonce la technique de respiration qu'il utilise, ici le style de l'eau, avant d'attaquer. Chaque pourfendeur a son propre souffle : feu, tonnerre, vent…",
    kana: "ぜんしゅうちゅう・みずのこきゅう",
    romaji: "zen shūchū, mizu no kokyū",
    anime: "Demon Slayer",
    speaker: "Tanjiro",
    fr: "Concentration totale : souffle de l'eau.",
    parts: [
      { ja: "全", fr: "total" },
      { ja: "集中", fr: "concentration" },
      { ja: "水", fr: "eau" },
      { ja: "呼吸", fr: "respiration, souffle" },
    ],
  },
  {
    ja: "生殺与奪の権を他人に握らせるな！",
    slug: "seisatsu-yodatsu-no-ken-wo-tanin-ni-nigiraseru-na",
    context:
      "Giyu le crie à Tanjiro dès le premier épisode, quand celui-ci le supplie d'épargner sa sœur : au lieu de supplier, il faut se battre pour décider soi-même de son sort.",
    grammar: "n3-causative",
    kana: "せいさつよだつのけんをたにんににぎらせるな",
    romaji: "seisatsu yodatsu no ken wo tanin ni nigiraseru na",
    anime: "Demon Slayer",
    speaker: "Giyu",
    fr: "Ne laisse jamais personne décider de ta vie ou de ta mort !",
    parts: [
      { ja: "生殺与奪", fr: "droit de vie ou de mort" },
      { ja: "他人", fr: "les autres" },
      { ja: "握らせるな", fr: "ne laisse pas saisir (causatif + interdiction)" },
    ],
  },
  {
    ja: "かめはめ波",
    slug: "kamehameha",
    context:
      "L'attaque la plus célèbre de Dragon Ball : Goku concentre son énergie entre ses mains, puis la projette. Le nom vient d'un roi d'Hawaï, et 波 (vague) se lit ici « ha ».",
    kana: "かめはめは",
    romaji: "kamehameha",
    anime: "Dragon Ball",
    speaker: "Goku",
    fr: "L'attaque Kamehameha.",
    parts: [
      { ja: "かめはめ", fr: "d'après le nom d'un roi d'Hawaï" },
      { ja: "波", fr: "vague, onde (lu « ha » ici)" },
    ],
  },
  {
    ja: "オッス、オラ悟空！",
    slug: "ossu-ora-goku",
    context:
      "La façon dont Goku se présente, notamment au début de l'annonce de l'épisode suivant. オラ est une façon campagnarde de dire « moi », qui montre qu'il a grandi loin des villes.",
    kana: "オッス、オラごくう",
    romaji: "ossu, ora gokū",
    anime: "Dragon Ball",
    speaker: "Goku",
    fr: "Salut, moi c'est Goku !",
    parts: [
      { ja: "オッス", fr: "salut (entre garçons)" },
      { ja: "オラ", fr: "moi, en parler de la campagne" },
      { ja: "悟空", fr: "Goku" },
    ],
  },
  {
    ja: "真実はいつもひとつ！",
    slug: "shinjitsu-wa-itsumo-hitotsu",
    context:
      "La phrase fétiche de Conan au moment de résoudre une enquête : malgré les fausses pistes, il n'existe qu'une seule vérité.",
    kana: "しんじつはいつもひとつ",
    romaji: "shinjitsu wa itsumo hitotsu",
    anime: "Détective Conan",
    speaker: "Conan",
    fr: "Il n'y a toujours qu'une seule vérité !",
    parts: [
      { ja: "真実", fr: "vérité" },
      { ja: "いつも", fr: "toujours" },
      { ja: "ひとつ", fr: "une seule" },
    ],
  },
  {
    ja: "月に代わっておしおきよ！",
    slug: "tsuki-ni-kawatte-oshioki-yo",
    context:
      "La formule que lance Sailor Moon, avec sa pose, avant d'affronter un ennemi. 代わって est la forme en て de 代わる (remplacer) : elle punit à la place de la Lune.",
    grammar: "n5-te-form",
    kana: "つきにかわっておしおきよ",
    romaji: "tsuki ni kawatte oshioki yo",
    anime: "Sailor Moon",
    speaker: "Bunny",
    fr: "Au nom de la Lune, je vais te punir !",
    parts: [
      { ja: "月", fr: "lune" },
      { ja: "代わって", fr: "à la place de" },
      { ja: "おしおき", fr: "punition" },
    ],
  },
  {
    ja: "計画通り",
    slug: "keikaku-doori",
    context:
      "Light le pense, avec un sourire inquiétant, quand son plan se déroule exactement comme prévu. Le moment est devenu un mème célèbre. Après un nom, 通り se lit どおり.",
    kana: "けいかくどおり",
    romaji: "keikaku dōri",
    anime: "Death Note",
    speaker: "Light",
    fr: "Tout se passe comme prévu.",
    parts: [
      { ja: "計画", fr: "plan" },
      { ja: "通り", fr: "conformément à (lu « dōri » ici)" },
    ],
  },
  {
    ja: "逃げちゃダメだ",
    slug: "nigecha-dame-da",
    context:
      "Shinji se le répète pour trouver le courage de piloter l'Eva. ちゃダメ est la forme orale de てはだめ : « il ne faut pas ».",
    grammar: "n5-te-form",
    kana: "にげちゃダメだ",
    romaji: "nigecha dame da",
    anime: "Neon Genesis Evangelion",
    speaker: "Shinji",
    fr: "Je ne dois pas fuir.",
    parts: [
      { ja: "逃げちゃ", fr: "si on fuit (逃げる + ちゃ, forme orale de ては)" },
      { ja: "ダメだ", fr: "ce n'est pas permis" },
    ],
  },
  {
    ja: "笑えばいいと思うよ",
    slug: "waraeba-ii-to-omou-yo",
    context:
      "Shinji le dit à Rei, qui ne sait pas quelle expression prendre : il lui suffit de sourire. La forme en ば (笑えば) veut dire « si tu souris ».",
    grammar: "n4-conditional-ba",
    kana: "わらえばいいとおもうよ",
    romaji: "waraeba ii to omou yo",
    anime: "Neon Genesis Evangelion",
    speaker: "Shinji",
    fr: "Je crois que tu n'as qu'à sourire.",
    parts: [
      { ja: "笑えば", fr: "si tu souris (forme en ば)" },
      { ja: "いい", fr: "c'est bien" },
      { ja: "と思う", fr: "je pense que" },
    ],
  },
  {
    ja: "等価交換",
    slug: "touka-koukan",
    context:
      "Le principe de l'alchimie dans Fullmetal Alchemist : pour obtenir quelque chose, il faut sacrifier quelque chose de même valeur.",
    kana: "とうかこうかん",
    romaji: "tōka kōkan",
    anime: "Fullmetal Alchemist",
    speaker: "les frères Elric",
    fr: "L'échange équivalent.",
    parts: [
      { ja: "等価", fr: "de même valeur" },
      { ja: "交換", fr: "échange" },
    ],
  },
  {
    ja: "バルス！",
    slug: "barusu",
    context:
      "Pazu et Sheeta prononcent ensemble cette formule de destruction pour faire tomber Laputa. Au Japon, à chaque passage du film à la télévision, des milliers de personnes l'écrivent sur les réseaux sociaux au même moment.",
    kana: "バルス",
    romaji: "barusu",
    anime: "Le Château dans le ciel",
    speaker: "Pazu et Sheeta",
    fr: "La formule magique qui détruit Laputa.",
    parts: [{ ja: "バルス", fr: "mot magique inventé pour le film" }],
  },
  {
    ja: "人がゴミのようだ！",
    slug: "hito-ga-gomi-no-you-da",
    context:
      "Muska, du haut de Laputa, contemple le pouvoir qu'il vient d'obtenir. のようだ sert à comparer : « on dirait… ».",
    kana: "ひとがゴミのようだ",
    romaji: "hito ga gomi no yō da",
    anime: "Le Château dans le ciel",
    speaker: "Muska",
    fr: "Les gens sont comme des déchets !",
    parts: [
      { ja: "人", fr: "personne, les gens" },
      { ja: "ゴミ", fr: "déchets" },
      { ja: "のようだ", fr: "comme, on dirait" },
    ],
  },
  {
    ja: "黙れ小僧！",
    slug: "damare-kozou",
    context:
      "Moro, la déesse louve, rembarre Ashitaka. 黙れ est l'impératif brusque de 黙る (se taire) : à ne pas dire à quelqu'un dans la vraie vie !",
    kana: "だまれこぞう",
    romaji: "damare kozō",
    anime: "Princesse Mononoké",
    speaker: "Moro, la louve",
    fr: "Tais-toi, gamin !",
    parts: [
      { ja: "黙れ", fr: "impératif de 黙る, se taire" },
      { ja: "小僧", fr: "gamin" },
    ],
  },
  {
    ja: "ピカチュウ、君に決めた！",
    slug: "pikachu-kimi-ni-kimeta",
    context:
      "Sacha choisit Pikachu au début d'un combat. 決めた est le passé de 決める (décider) : « c'est toi que j'ai choisi ».",
    grammar: "n5-ta-form",
    kana: "ピカチュウ、きみにきめた",
    romaji: "pikachū, kimi ni kimeta",
    anime: "Pokémon",
    speaker: "Sacha",
    fr: "Pikachu, je te choisis !",
    parts: [
      { ja: "君", fr: "toi" },
      { ja: "決めた", fr: "j'ai décidé (passé de 決める)" },
    ],
  },
  {
    ja: "やれやれだぜ",
    slug: "yare-yare-daze",
    context:
      "Jotaro soupire ainsi face aux situations absurdes. やれやれ s'emploie aussi dans la vie courante pour dire « pfff, quelle galère ».",
    kana: "やれやれだぜ",
    romaji: "yare yare da ze",
    anime: "JoJo's Bizarre Adventure",
    speaker: "Jotaro",
    fr: "Bon sang…",
    parts: [
      { ja: "やれやれ", fr: "soupir de lassitude" },
      { ja: "だぜ", fr: "fin de phrase très virile" },
    ],
  },
  {
    ja: "俺のターン！ドロー！",
    slug: "ore-no-turn-draw",
    context:
      "Ce que crient les duellistes au début de leur tour, en piochant une carte. Les mots anglais écrits en katakana sont partout dans le japonais d'aujourd'hui.",
    kana: "おれのターン！ドロー！",
    romaji: "ore no tān! dorō!",
    anime: "Yu-Gi-Oh!",
    speaker: "les duellistes",
    fr: "C'est mon tour ! Je pioche !",
    parts: [
      { ja: "俺", fr: "moi (familier, masculin)" },
      { ja: "ターン", fr: "tour (de l'anglais « turn »)" },
      { ja: "ドロー", fr: "piocher (« draw »)" },
    ],
  },
  {
    ja: "燃え上がれ、俺の小宇宙よ！",
    slug: "moeagare-ore-no-cosmo",
    context:
      "Seiya en appelle à son cosmos, l'énergie intérieure des chevaliers, pour se relever. 小宇宙 s'écrit « petit univers », mais se lit コスモ.",
    kana: "もえあがれ、おれのコスモよ",
    romaji: "moeagare, ore no kosumo yo",
    anime: "Les Chevaliers du Zodiaque",
    speaker: "Seiya",
    fr: "Brûle, ô mon cosmos !",
    parts: [
      { ja: "燃え上がれ", fr: "embrase-toi (impératif)" },
      { ja: "小宇宙", fr: "cosmos, lu « kosumo » (小 = petit, 宇宙 = univers)" },
      { ja: "よ", fr: "ô (appel)" },
    ],
  },
  {
    ja: "ボールは友達",
    slug: "ball-wa-tomodachi",
    context: "La devise d'Olive : il traite le ballon comme un ami et n'en a jamais peur.",
    kana: "ボールはともだち",
    romaji: "bōru wa tomodachi",
    anime: "Olive et Tom",
    speaker: "Olive",
    fr: "Le ballon est mon ami.",
    parts: [
      { ja: "ボール", fr: "ballon" },
      { ja: "友達", fr: "ami" },
    ],
  },
  {
    ja: "おすわり！",
    slug: "osuwari",
    context:
      "Kagome le dit pour plaquer Inuyasha au sol grâce à son collier magique. C'est l'ordre qu'on donne à un chien : « assis ! ».",
    kana: "おすわり",
    romaji: "osuwari",
    anime: "Inuyasha",
    speaker: "Kagome",
    fr: "Assis !",
    parts: [{ ja: "おすわり", fr: "« assis », l'ordre qu'on donne à un chien" }],
  },
  {
    ja: "諦めたらそこで試合終了ですよ",
    slug: "akirametara-soko-de-shiai-shuuryou-desu-yo",
    context:
      "Le conseil de l'entraîneur Anzai à un jeune joueur, devenu célèbre au Japon bien au-delà du sport. La forme en たら (諦めたら) veut dire « si tu abandonnes ».",
    grammar: "n4-conditional-tara",
    kana: "あきらめたらそこでしあいしゅうりょうですよ",
    romaji: "akirametara soko de shiai shūryō desu yo",
    anime: "Slam Dunk",
    speaker: "l'entraîneur Anzai",
    fr: "Si tu abandonnes, le match est fini.",
    parts: [
      { ja: "諦めたら", fr: "si on abandonne (forme en たら)" },
      { ja: "そこで", fr: "à ce moment-là" },
      { ja: "試合", fr: "match" },
      { ja: "終了", fr: "fin" },
    ],
  },
  {
    ja: "スターバースト・ストリーム",
    slug: "starburst-stream",
    context: "L'attaque de Kirito : une rafale de seize coups enchaînés avec deux épées.",
    kana: "スターバースト・ストリーム",
    romaji: "sutā bāsuto sutorīmu",
    anime: "Sword Art Online",
    speaker: "Kirito",
    fr: "Le jet d'étoiles en rafale, son attaque à deux épées.",
    parts: [
      { ja: "スター", fr: "étoile" },
      { ja: "バースト", fr: "explosion" },
      { ja: "ストリーム", fr: "flot" },
    ],
  },
];

export function findQuote(slug: string): AnimeQuote | undefined {
  return ANIME_QUOTES.find((quote) => quote.slug === slug);
}
