// Guides publics (/guides/[slug]) : réponses aux questions que se posent les
// débutants (par où commencer, hiragana, JLPT), écrites à la main, avec des
// liens vers les cours et outils du site. Contenu relu par le correcteur
// orthographique (guides.test.ts).

type GuideSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
  // Liste numérotée (étapes) plutôt qu'à puces.
  ordered?: boolean;
};

export type Guide = {
  slug: string;
  title: string;
  // Titre de la page (onglet, Google) ; plus court que le titre affiché si besoin.
  seoTitle: string;
  description: string;
  intro: string;
  sections: GuideSection[];
  links: Array<{ href: string; label: string }>;
};

export const GUIDES: Guide[] = [
  {
    slug: "apprendre-hiragana",
    title: "Apprendre les hiragana : la méthode simple en 7 jours",
    seoTitle: "Apprendre les hiragana en 7 jours : méthode simple · MoriWords",
    description:
      "Comment apprendre les 46 hiragana de base en une semaine, puis les sons voisés et combinés : méthode, ordre conseillé, erreurs à éviter et exercices gratuits.",
    intro:
      "Les hiragana sont la première marche du japonais. Bonne nouvelle : il n'y en a que 46 de base, chacun correspond à un son fixe, et une semaine suffit pour tous les lire avec 15 à 20 minutes par jour.",
    sections: [
      {
        heading: "Pourquoi commencer par les hiragana",
        paragraphs: [
          "Le japonais s'écrit avec trois systèmes : les hiragana, les katakana et les kanji. Les hiragana servent à écrire les mots japonais, les terminaisons des verbes et les particules : on en trouve dans chaque phrase.",
          "C'est pour cela qu'on les apprend en premier, avant les katakana (réservés surtout aux mots étrangers) et les kanji, qui s'appuient sur eux pour leurs lectures.",
        ],
      },
      {
        heading: "Le tableau : des voyelles et des lignes",
        paragraphs: [
          "Les hiragana sont rangés en lignes. La première contient les cinq voyelles : あ (a), い (i), う (u), え (e), お (o). Chaque ligne suivante associe une consonne à ces cinq voyelles, toujours dans le même ordre : か (ka), き (ki), く (ku), け (ke), こ (ko).",
          "Apprends le tableau ligne par ligne plutôt qu'au hasard : la logique des voyelles fait la moitié du travail. Quelques sons font exception à la règle et méritent ton attention : し (shi), ち (chi), つ (tsu), ふ (fu), et ん (n), le seul kana qui soit une consonne seule.",
        ],
      },
      {
        heading: "Le programme en 7 jours",
        paragraphs: ["Deux lignes par jour, puis une journée de révision et une journée pour les sons dérivés :"],
        ordered: true,
        list: [
          "Jour 1 : あ い う え お, puis か き く け こ.",
          "Jour 2 : さ し す せ そ, puis た ち つ て と.",
          "Jour 3 : な に ぬ ね の, puis は ひ ふ へ ほ.",
          "Jour 4 : ま み む め も, puis や ゆ よ.",
          "Jour 5 : ら り る れ ろ, puis わ, を et ん.",
          "Jour 6 : révision de tout le tableau, en lisant des mots simples.",
          "Jour 7 : les 25 sons voisés (が, ざ, だ, ば, ぱ…) et les 33 sons combinés (きゃ, しゅ, ちょ…).",
        ],
      },
      {
        heading: "Les astuces qui marchent",
        paragraphs: [],
        list: [
          "Écris chaque kana à la main en respectant l'ordre des traits : le geste aide la mémoire, bien plus que de simplement regarder.",
          "Invente une petite image pour les kana qui te résistent : く ressemble à un bec ouvert, し à un hameçon.",
          "Révise un peu chaque jour plutôt que longtemps une fois : 15 minutes quotidiennes valent mieux qu'une heure le dimanche.",
          "Lis de vrais mots dès le deuxième jour : かお (visage), いえ (maison), あき (automne). Reconnaître un mot entier est très motivant.",
        ],
      },
      {
        heading: "Les erreurs fréquentes",
        paragraphs: [],
        list: [
          "Confondre les kana qui se ressemblent : さ et ち, ぬ et め, る et ろ, わ et ね. Compare-les côte à côte jusqu'à voir la différence au premier coup d'œil.",
          "Se reposer trop longtemps sur le romaji : il aide les tout premiers jours, mais l'objectif est de lire directement les kana.",
          "Apprendre hiragana et katakana en même temps : les deux tableaux se mélangent. Termine d'abord les hiragana.",
        ],
      },
      {
        heading: "Et après ?",
        paragraphs: [
          "Quand tu lis les hiragana sans hésiter, passe aux katakana : le même tableau, avec d'autres formes. Ensuite viennent tes premières phrases, comme わたしは がくせいです (je suis étudiant), et tes premiers kanji.",
          "Sur MoriWords, le parcours débutant suit exactement cet ordre, avec un exercice à chaque leçon.",
        ],
      },
    ],
    links: [
      { href: "/kana", label: "Le tableau des hiragana et katakana" },
      { href: "/exercices/kana", label: "S'entraîner à lire et écrire les kana" },
      { href: "/parcours", label: "Le parcours débutant gratuit" },
    ],
  },
  {
    slug: "par-ou-commencer-japonais",
    title: "Par où commencer le japonais ? Le guide pour débutants",
    seoTitle: "Par où commencer le japonais ? Le guide pour débutants · MoriWords",
    description:
      "Débuter le japonais seul : dans quel ordre apprendre les kana, le vocabulaire, la grammaire et les kanji, combien de temps y passer et comment rester motivé.",
    intro:
      "Le japonais a la réputation d'être difficile, surtout à cause de son écriture. En réalité, avec le bon ordre et un peu de régularité, les premières étapes sont accessibles à tout le monde, même en apprenant seul.",
    sections: [
      {
        heading: "L'ordre qui marche",
        paragraphs: ["Chaque étape s'appuie sur la précédente :"],
        ordered: true,
        list: [
          "Les hiragana, en une à deux semaines : ils sont dans chaque phrase.",
          "Les katakana, en une semaine environ : ils servent surtout aux mots étrangers (コーヒー, le café).",
          "Les bases de la grammaire : は et です, les particules を, に et で, les verbes en ます.",
          "Le vocabulaire courant du quotidien, quelques mots par jour.",
          "Les premiers kanji, toujours appris dans des mots : 人, 日, 本, 大…",
          "De vrais textes : répliques d'anime, mangas, paroles de chansons.",
        ],
      },
      {
        heading: "Combien de temps par jour ?",
        paragraphs: [
          "Quinze à trente minutes par jour suffisent pour progresser. La régularité compte bien plus que la durée : revoir un mot juste avant de l'oublier (la répétition espacée) permet de le retenir sans y passer des heures.",
          "En étudiant un peu chaque jour, on atteint souvent le niveau de l'examen JLPT N5 en quelques mois. Le rythme dépend de chacun : l'important est de ne pas s'arrêter.",
        ],
      },
      {
        heading: "Faut-il apprendre les kanji tout de suite ?",
        paragraphs: [
          "Pas dès le premier jour, mais pas trop tard non plus. Commence une fois les kana bien lus, avec les plus courants, et apprends-les toujours dans des mots plutôt que seuls : 日本 (le Japon) se retient mieux que 日 et 本 séparés.",
          "Chaque kanji a souvent plusieurs lectures. Pas de panique : le mot dans lequel tu le rencontres t'indique laquelle utiliser.",
        ],
      },
      {
        heading: "Le romaji : une aide ou un piège ?",
        paragraphs: [
          "Le romaji (le japonais écrit en lettres latines) aide les tout premiers jours, pour la prononciation. Mais il faut le quitter dès que possible : tous les textes japonais sont écrits en kana et en kanji, et lire le romaji ralentit l'apprentissage de la vraie écriture.",
        ],
      },
      {
        heading: "Comment rester motivé",
        paragraphs: [],
        list: [
          "Apprends avec ce que tu aimes : tes animes, tes mangas, tes jeux. Comprendre une réplique de ta série préférée est la meilleure récompense.",
          "Fixe-toi un objectif concret : lire un manga simple, regarder un épisode sans sous-titres, passer le JLPT N5.",
          "Garde une série de jours : réviser même cinq minutes un jour chargé vaut mieux que de rompre l'habitude.",
        ],
      },
      {
        heading: "Le JLPT, c'est quoi ?",
        paragraphs: [
          "Le JLPT (Japanese-Language Proficiency Test) est l'examen de référence pour les personnes dont le japonais n'est pas la langue maternelle. Il compte cinq niveaux, du N5 (débutant) au N1 (avancé), et se passe généralement deux fois par an, en juillet et en décembre, dans de nombreux pays dont la France.",
          "Les cours de MoriWords suivent ces niveaux, du N5 au N1. Les paliers du site sont des examens blancs pour t'entraîner : ce n'est pas une certification officielle.",
        ],
      },
    ],
    links: [
      { href: "/parcours", label: "Commencer le parcours débutant" },
      { href: "/lecons/n5", label: "Le cours N5 complet" },
      { href: "/guides/apprendre-hiragana", label: "Guide : apprendre les hiragana en 7 jours" },
    ],
  },
  {
    slug: "jlpt-n5-programme",
    title: "JLPT N5 : le programme complet et comment le préparer",
    seoTitle: "JLPT N5 : programme, kanji, vocabulaire et préparation · MoriWords",
    description:
      "Ce qu'il faut savoir pour réussir le JLPT N5 : kanji, vocabulaire, grammaire, déroulement de l'examen et plan de révision, avec des cours gratuits en français.",
    intro:
      "Le JLPT N5 est le premier niveau de l'examen officiel de japonais. Il valide les bases : lire des phrases simples écrites en kana et en kanji courants, et comprendre une conversation lente du quotidien.",
    sections: [
      {
        heading: "Le niveau N5 en bref",
        paragraphs: [
          "Au niveau N5, on sait se présenter, parler de son quotidien, demander un prix ou un chemin, et lire de courts textes simples. On estime généralement qu'il faut connaître environ 800 mots et une centaine de kanji.",
          "Le JLPT ne publie plus de liste officielle de vocabulaire ni de kanji depuis 2010 : ces chiffres viennent des listes de référence utilisées par les apprenants et les écoles.",
        ],
      },
      {
        heading: "Comment se déroule l'examen",
        paragraphs: [
          "L'examen se passe sur papier, en questions à choix multiples, en trois parties : le vocabulaire et l'écriture, la grammaire et la lecture, puis la compréhension orale.",
          "Le score est noté sur 180. Pour réussir, il faut au moins 80 points au total, avec aussi un minimum dans chaque partie : impossible de compenser une compréhension orale très faible par une excellente lecture.",
        ],
      },
      {
        heading: "Le programme à connaître",
        paragraphs: [],
        list: [
          "Les hiragana et les katakana, parfaitement lus.",
          "Les kanji du niveau : nombres, jours, personnes, lieux, verbes courants (食, 見, 行, 来…).",
          "Le vocabulaire du quotidien : famille, école, magasins, heures et dates, nourriture.",
          "La grammaire de base : は et が, les particules, です et ます, les formes en ない, た et て, ～たい, ～ている, les comparaisons.",
          "La conjugaison des verbes et des adjectifs au présent et au passé, affirmatif et négatif.",
        ],
      },
      {
        heading: "Un plan de révision réaliste",
        paragraphs: ["Si tu pars de zéro, voici un découpage possible, à adapter à ton rythme :"],
        ordered: true,
        list: [
          "Le premier mois : les kana et les premières phrases.",
          "Les deux ou trois mois suivants : le cours N5, une leçon tous les deux ou trois jours, en révisant le vocabulaire chaque jour.",
          "Le dernier mois : des examens blancs pour repérer tes points faibles, et de l'écoute tous les jours.",
        ],
      },
      {
        heading: "S'entraîner avec MoriWords",
        paragraphs: [
          "Le cours N5 de MoriWords couvre le programme en 16 leçons gratuites, expliquées en français, avec les kanji du niveau et des exercices corrigés. Le deck officiel N5 réunit le vocabulaire et les kanji à réviser en répétition espacée, et le palier N5 propose un examen blanc de 40 questions pour vérifier que tu es prêt.",
        ],
      },
    ],
    links: [
      { href: "/lecons/n5", label: "Le cours N5 en 16 leçons" },
      { href: "/kanji/niveau/n5", label: "La liste des kanji du N5" },
      { href: "/decks/officiels/jlpt-n5", label: "Le vocabulaire du N5 à réviser" },
    ],
  },
  {
    slug: "apprendre-japonais-avec-les-animes",
    title: "Apprendre le japonais avec les animes : la bonne méthode",
    seoTitle: "Apprendre le japonais avec les animes : méthode et pièges · MoriWords",
    description:
      "Peut-on apprendre le japonais en regardant des animes ? Oui, avec une méthode : les bases d'abord, les bons sous-titres, les mots qui reviennent, et les pièges à éviter.",
    intro:
      "Beaucoup de gens se mettent au japonais grâce aux animes, et c'est une excellente motivation. Mais regarder des épisodes en boucle ne suffit pas : avec quelques bases et une méthode simple, chaque épisode devient une vraie leçon d'écoute.",
    sections: [
      {
        heading: "Ce que les animes apportent",
        paragraphs: [
          "Les animes entraînent l'oreille : le rythme de la langue, l'intonation, les mots courants répétés d'un épisode à l'autre. On retient aussi beaucoup mieux une phrase entendue dans une scène qu'on aime qu'une phrase lue dans un manuel.",
          "Ils ont pourtant une limite : on ne peut pas apprendre à lire, ni comprendre la grammaire, seulement en écoutant. Les animes complètent un cours, ils ne le remplacent pas.",
        ],
      },
      {
        heading: "La méthode en cinq étapes",
        paragraphs: ["Pour que le visionnage serve vraiment :"],
        ordered: true,
        list: [
          "Apprends d'abord les kana et les bases de la grammaire : sans elles, tout reste un bruit agréable.",
          "Choisis des animes de la vie quotidienne (école, travail, famille) : leurs dialogues ressemblent à la vraie langue.",
          "Regarde un épisode avec les sous-titres français, puis revois une scène courte sans sous-titres ou avec des sous-titres japonais.",
          "Note les mots qui reviennent souvent et ajoute-les à tes révisions.",
          "Répète les répliques à voix haute, en imitant l'intonation : c'est le « shadowing ».",
        ],
      },
      {
        heading: "Les mots qu'on entend partout",
        paragraphs: ["Quelques mots reviennent dans presque tous les animes :"],
        list: [
          "やばい (yabai) : « c'est dingue » ou « on est mal », selon la situation.",
          "すごい (sugoi) : « incroyable ».",
          "大丈夫 (daijōbu) : « ça va », « pas de souci ».",
          "まじで (maji de) : « sérieux ? ».",
          "なに (nani) : « quoi ? ».",
          "ごめん (gomen) : « pardon », entre proches.",
        ],
      },
      {
        heading: "Le piège : parler comme un personnage",
        paragraphs: [
          "Les personnages parlent souvent de façon familière, voire brutale : 俺 (ore) pour dire « moi », お前 (omae) pour dire « toi », des fins de phrase comme ぜ ou ぞ. Dans un anime, c'est du caractère ; dans la vraie vie, c'est très impoli avec quelqu'un qu'on ne connaît pas.",
          "Avec un inconnu, un professeur ou au travail, on utilise la forme polie (です, ます). Apprends-la en premier, et garde le langage des animes pour reconnaître ce que tu entends.",
        ],
      },
      {
        heading: "Ce que MoriWords propose",
        paragraphs: [
          "Colle une réplique entendue dans un épisode : MoriWords la découpe mot à mot, avec la lecture et le sens en français, puis l'ajoute à tes révisions. Les répliques les plus célèbres sont déjà expliquées, et deux mini-jeux permettent de retrouver un anime à partir de son titre japonais ou d'une réplique culte.",
        ],
      },
    ],
    links: [
      { href: "/repliques-anime", label: "Les répliques cultes expliquées" },
      { href: "/jeux/repliques", label: "Jouer aux répliques cultes" },
      { href: "/jeux/anime", label: "Retrouver un anime par son titre japonais" },
    ],
  },
  {
    slug: "apprendre-katakana",
    title: "Apprendre les katakana : le guide pour débutants",
    seoTitle: "Apprendre les katakana facilement : guide pour débutants · MoriWords",
    description:
      "À quoi servent les katakana, comment les apprendre en une semaine, les pièges シ/ツ et ソ/ン, et comment écrire ton prénom en japonais.",
    intro:
      "Les katakana sont le deuxième alphabet du japonais. Ils notent les mêmes sons que les hiragana, avec d'autres formes. Une fois les hiragana connus, une semaine suffit pour les apprendre.",
    sections: [
      {
        heading: "À quoi servent les katakana ?",
        paragraphs: ["On les utilise surtout pour :"],
        list: [
          "les mots venus d'autres langues : コーヒー (le café), テレビ (la télévision), パン (le pain) ;",
          "les noms de pays et de personnes étrangers : フランス (la France), パリ (Paris) ;",
          "certaines onomatopées et les mots qu'on veut mettre en valeur, un peu comme l'italique en français.",
        ],
      },
      {
        heading: "Comment les apprendre",
        paragraphs: [
          "Il y a 46 katakana de base, qui correspondent un à un aux hiragana : か et カ se lisent tous les deux « ka ». Apprends-les dans le même ordre, par ligne de cinq (ア, イ, ウ, エ, オ, puis カ, キ, ク, ケ, コ…).",
          "Le plus efficace est de lire de vrais mots dès les premiers jours : menus de restaurant, noms de marques, titres d'animes. Beaucoup de mots en katakana viennent de l'anglais, ce qui aide à les deviner une fois qu'on sait les lire.",
        ],
      },
      {
        heading: "Les pièges classiques",
        paragraphs: ["Quelques katakana se ressemblent beaucoup :"],
        list: [
          "シ (shi) et ツ (tsu) : les petits traits de シ sont à gauche et le long trait monte vers la droite ; ceux de ツ sont en haut et le long trait descend.",
          "ン (n) et ソ (so) : même logique, le trait de ン monte, celui de ソ descend.",
          "Le trait ー allonge la voyelle : コーヒー se lit « kōhī ».",
          "Le petit ッ double la consonne qui suit : ベッド (beddo, le lit).",
        ],
      },
      {
        heading: "Écrire ton prénom en katakana",
        paragraphs: [
          "Les prénoms français s'écrivent en katakana, en suivant la prononciation et non l'orthographe : Thomas devient トマ (Toma), Marie devient マリー (Marī). Les sons absents du japonais sont adaptés, et des combinaisons comme ファ (fa) ou ティ (ti) servent aux sons étrangers.",
        ],
      },
      {
        heading: "S'entraîner avec MoriWords",
        paragraphs: [
          "Le tableau des kana de MoriWords montre chaque katakana avec son écoute et son ordre des traits. Les exercices de kana te font lire et écrire les katakana, et le jeu « Quel anime ? » te fait lire de vrais titres en katakana, comme ワンピース ou ドラゴンボール.",
        ],
      },
    ],
    links: [
      { href: "/kana", label: "Le tableau des katakana" },
      { href: "/exercices/kana", label: "S'entraîner à lire les kana" },
      { href: "/jeux/anime", label: "Lire des titres d'animes" },
    ],
  },
];

export function findGuide(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}
