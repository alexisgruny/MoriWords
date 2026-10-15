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
  {
    slug: "particules-japonaises",
    title: "Les particules japonaises : は, が, を, に, で expliquées simplement",
    seoTitle: "Particules japonaises は, が, を, に, で : le guide · MoriWords",
    description:
      "Les particules japonaises expliquées en français : は et が, を, に et へ, で, の, も, と. Le rôle de chacune, des exemples et les pièges des débutants.",
    intro:
      "Les particules sont de petits mots placés juste après un nom pour indiquer son rôle dans la phrase. Le français s'appuie sur l'ordre des mots et les prépositions. Le japonais colle une particule derrière chaque élément. C'est elle qui dit qui fait quoi, où et avec quoi.",
    sections: [
      {
        heading: "Le principe : la particule suit le mot",
        paragraphs: [
          "Une particule se place toujours après le mot qu'elle accompagne, jamais avant. Dans 私は学生です (je suis étudiant), は suit 私 (je) et en fait le thème de la phrase.",
          "Comme chaque élément porte sa particule, l'ordre des mots reste assez libre. Seul le verbe garde toujours sa place, à la fin de la phrase.",
        ],
      },
      {
        heading: "は : le thème de la phrase",
        paragraphs: [
          "は se prononce « wa » quand c'est une particule. Il annonce ce dont on parle : 私は日本人です veut dire « moi, je suis japonais ». La suite de la phrase dit quelque chose de ce thème.",
          "Il sert aussi à marquer un contraste. 肉は食べません sous-entend « la viande, je n'en mange pas, mais le reste oui ».",
        ],
      },
      {
        heading: "が : celui qui fait l'action",
        paragraphs: [
          "が désigne le sujet, souvent une information nouvelle. À la question 誰が来ましたか (qui est venu ?), on répond 田中さんが来ました. La particule が met en avant la réponse.",
          "Certains mots demandent toujours が : 好き (aimer), 上手 (doué), わかる (comprendre), ある et いる (il y a). On dit 寿司が好きです, jamais 寿司を好きです.",
        ],
      },
      {
        heading: "を : l'objet de l'action",
        paragraphs: [
          "を se prononce « o ». Il marque ce sur quoi porte l'action : 水を飲みます (je bois de l'eau), 本を読みます (je lis un livre).",
          "Avec un verbe de déplacement, を indique aussi le lieu qu'on traverse ou qu'on parcourt : 公園を歩きます (je me promène dans le parc).",
        ],
      },
      {
        heading: "に et へ : la destination et le moment",
        paragraphs: [
          "に indique l'endroit où l'on va (学校に行きます, je vais à l'école), le moment précis (七時に起きます, je me lève à sept heures) ou le lieu où se trouve quelque chose (部屋に猫がいます, il y a un chat dans la chambre).",
          "へ se prononce « e » et n'indique que la direction. Pour aller quelque part, に et へ sont presque interchangeables : 日本へ行きます.",
        ],
      },
      {
        heading: "で : le lieu de l'action et le moyen",
        paragraphs: [
          "で indique l'endroit où l'action se passe (図書館で勉強します, j'étudie à la bibliothèque) ou le moyen utilisé (バスで行きます, j'y vais en bus).",
          "Le piège classique oppose に et で pour un lieu. On emploie に pour l'endroit où l'on est ou où l'on va, で pour celui où l'on fait quelque chose.",
        ],
      },
      {
        heading: "の, も, と : relier les mots",
        paragraphs: [],
        list: [
          "の relie deux noms, un peu comme « de » : 私の本 (mon livre), 日本の車 (une voiture japonaise).",
          "も veut dire « aussi » et prend la place de は, が ou を : 私も学生です (moi aussi, je suis étudiant).",
          "と veut dire « et » entre deux noms (パンと牛乳, du pain et du lait) ou « avec » quelqu'un (友達と行きます, j'y vais avec un ami).",
        ],
      },
      {
        heading: "Comment les retenir",
        paragraphs: [],
        list: [
          "Apprends chaque particule avec une phrase complète plutôt qu'avec une traduction isolée.",
          "En lisant, repère les particules de chaque phrase et demande-toi quel rôle elles donnent au mot d'avant.",
          "Ne cherche pas à tout maîtriser d'un coup. La différence entre は et が s'affine pendant des années, même chez les apprenants avancés.",
        ],
      },
    ],
    links: [
      { href: "/parcours/particules", label: "La leçon débutant sur les particules" },
      { href: "/lecons/n5/n5-particules", label: "Les particules du JLPT N5" },
      { href: "/jeux/particules", label: "Le jeu des particules" },
    ],
  },
  {
    slug: "politesse-japonaise-keigo",
    title: "La politesse en japonais : です, ます et keigo expliqués",
    seoTitle: "Politesse japonaise et keigo : です, ます, respect · MoriWords",
    description:
      "Être poli en japonais : la forme en です et ます, puis le keigo (respect et modestie) et ses verbes spéciaux. Le guide clair pour les francophones.",
    intro:
      "Le japonais change de forme selon la personne à qui l'on parle. Le vocabulaire n'est pas seul en jeu : les verbes eux-mêmes se conjuguent autrement avec un ami, un collègue ou un client.",
    sections: [
      {
        heading: "Trois niveaux de langue",
        paragraphs: [
          "On distingue en gros trois registres. La forme familière s'utilise entre amis et en famille. La forme polie, avec です et ます, convient à presque toutes les autres situations. Le keigo, la langue honorifique, sert au travail, avec les clients et dans les situations formelles.",
        ],
      },
      {
        heading: "La forme polie avec です et ます",
        paragraphs: [
          "On l'apprend en premier, à raison : un débutant poli ne vexe personne. Les verbes prennent ます (食べます, je mange) et les phrases avec un nom se terminent par です (学生です, je suis étudiant).",
          "Au négatif, ます devient ません. Au passé, il devient ました, puis ませんでした au passé négatif.",
        ],
      },
      {
        heading: "Le respect : élever l'autre",
        paragraphs: [
          "Pour parler de ce que fait une personne qu'on respecte, on utilise le langage de respect (尊敬語). Un verbe régulier prend la forme お, radical, puis になる : 読む devient お読みになる.",
          "Les verbes très courants ont une forme spéciale. 行く, 来る et いる deviennent いらっしゃる, 食べる devient 召し上がる, 言う devient おっしゃる.",
        ],
      },
      {
        heading: "La modestie : s'abaisser soi-même",
        paragraphs: [
          "Pour parler de ses propres actions face à quelqu'un de plus haut placé, on utilise le langage de modestie (謙譲語). Un verbe régulier prend la forme お, radical, puis する : 持つ devient お持ちする (je vous le porte).",
          "Là aussi, les verbes courants ont leur forme spéciale. 行く et 来る deviennent 参る, 言う devient 申す, 見る devient 拝見する.",
        ],
      },
      {
        heading: "Les pièges à éviter",
        paragraphs: [],
        list: [
          "On n'emploie jamais le langage de respect pour soi-même. Dire 私がいらっしゃいます serait une faute, car on se mettrait en valeur. Pour soi, on dit 参ります.",
          "On ne parle pas de sa propre famille avec respect devant quelqu'un d'extérieur. On dit 父 pour « mon père ». On réserve お父さん au père de son interlocuteur.",
        ],
      },
      {
        heading: "Par où commencer",
        paragraphs: [],
        ordered: true,
        list: [
          "Maîtrise d'abord la forme polie en です et ます. Elle suffit pour voyager et pour tes premières conversations.",
          "Apprends ensuite les verbes spéciaux les plus fréquents : いらっしゃる, 召し上がる, おっしゃる, 参る, 申す.",
          "Écoute comment on te parle dans les magasins au Japon. Ce keigo du quotidien est le meilleur exemple vivant.",
        ],
      },
    ],
    links: [
      { href: "/conjugaison/n5-masu", label: "La forme en ます" },
      { href: "/conjugaison/n2-sonkeigo-irregular", label: "Les verbes de respect" },
      { href: "/conjugaison/n2-kenjougo-irregular", label: "Les verbes de modestie" },
      { href: "/lecons/n4/n4-politesse", label: "La leçon N4 sur la politesse" },
    ],
  },
  {
    slug: "apprendre-les-kanji",
    title: "Apprendre les kanji : la méthode pour les retenir vraiment",
    seoTitle: "Apprendre les kanji : la méthode pour débutants · MoriWords",
    description:
      "Combien de kanji apprendre, dans quel ordre et comment les retenir : lectures on et kun, ordre des traits, mots de vocabulaire et révisions espacées.",
    intro:
      "Les kanji impressionnent. Pourtant, on les apprend comme le reste, un peu chaque jour et dans le bon ordre. Le JLPT N5 en demande une centaine, le N1 environ deux mille.",
    sections: [
      {
        heading: "Un kanji, un sens et plusieurs lectures",
        paragraphs: [
          "Chaque kanji porte un sens : 山 veut dire « montagne », 日 « soleil » ou « jour ». Il se lit de plusieurs façons selon le mot où il apparaît.",
          "La lecture on, venue du chinois, apparaît surtout dans les mots composés : 富士山 (ふじさん, le mont Fuji). La lecture kun, japonaise, sert quand le kanji est seul : 山 (やま, la montagne).",
        ],
      },
      {
        heading: "Dans quel ordre les apprendre",
        paragraphs: [
          "Suis l'ordre du JLPT, du N5 au N1. Il commence par les kanji les plus utiles (nombres, jours, personnes) puis monte progressivement.",
          "Commence seulement quand tu lis bien les hiragana, car les lectures des kanji s'écrivent avec eux.",
        ],
      },
      {
        heading: "Apprendre des mots plutôt que des kanji isolés",
        paragraphs: [
          "Retenir 食 seul est difficile. Retenir 食べる (manger) et 食事 (repas) est plus facile et bien plus utile. Ces deux mots te donnent le sens et deux lectures en même temps.",
        ],
      },
      {
        heading: "Les astuces qui marchent",
        paragraphs: [],
        list: [
          "Écris chaque kanji à la main en respectant l'ordre des traits. Le geste aide la mémoire. L'ordre devient vite logique, de haut en bas puis de gauche à droite.",
          "Repère les morceaux qui reviennent : 休 (se reposer) montre une personne (亻) adossée à un arbre (木).",
          "Révise juste avant d'oublier, avec des fiches en répétition espacée. Quelques minutes par jour suffisent.",
          "Lis de vraies phrases dès que possible pour voir chaque kanji en contexte.",
        ],
      },
      {
        heading: "Combien de temps faut-il ?",
        paragraphs: [
          "À raison de cinq nouveaux kanji par jour, la centaine du N5 prend environ trois semaines. Les deux mille du N1 demandent plutôt un à deux ans de travail régulier.",
        ],
      },
    ],
    links: [
      { href: "/parcours/premiers-kanji", label: "Les 20 premiers kanji du parcours débutant" },
      { href: "/kanji/niveau/n5", label: "Les kanji du JLPT N5" },
      { href: "/kanji", label: "Tous les kanji, avec lectures et traits" },
      { href: "/decks/officiels/jlpt-n5", label: "Le vocabulaire du JLPT N5 en fiches" },
    ],
  },
  {
    slug: "conjugaison-japonaise",
    title: "La conjugaison japonaise : les verbes expliqués simplement",
    seoTitle: "Conjugaison japonaise : verbes, groupes et formes · MoriWords",
    description:
      "Comment se conjuguent les verbes japonais : les trois groupes, la forme en ます, les formes en ない, た et て, puis les formes avancées, avec des exemples.",
    intro:
      "Bonne nouvelle : la conjugaison japonaise est très régulière. Les verbes ne changent ni selon la personne ni selon le nombre. 食べます veut dire « je mange », « tu manges » ou « ils mangent » selon le contexte.",
    sections: [
      {
        heading: "Trois groupes de verbes",
        paragraphs: [
          "Le groupe 1 réunit les verbes dont la dernière syllabe change de voyelle en se conjuguant : 書く (écrire), 飲む (boire), 話す (parler). Le groupe 2 réunit la plupart des verbes en える ou いる, qui perdent simplement leur る : 食べる (manger), 見る (voir).",
          "Le groupe 3 ne compte que deux verbes irréguliers, する (faire) et 来る (venir). Attention, quelques verbes en る appartiennent au groupe 1, comme 帰る (rentrer) ou 入る (entrer).",
        ],
      },
      {
        heading: "La forme polie en ます",
        paragraphs: [
          "C'est la première qu'on apprend. Au groupe 1, le dernier son passe en « i » avant ます : 書く devient 書きます. Au groupe 2, ます remplace る : 食べる devient 食べます. Les irréguliers donnent します et 来ます (きます).",
          "Au négatif, ます devient ません. Au passé, il devient ました, puis ませんでした au passé négatif.",
        ],
      },
      {
        heading: "Les formes simples : dictionnaire, ない et た",
        paragraphs: [
          "Entre amis, on utilise les formes simples. La forme du dictionnaire (書く) sert au présent affirmatif. La forme en ない donne le négatif : 書かない, 食べない.",
          "La forme en た donne le passé. Elle se construit exactement comme la forme en て : 書いた, 食べた, 行った.",
        ],
      },
      {
        heading: "La forme en て, la plus utile",
        paragraphs: [
          "Elle relie plusieurs actions (起きて、食べて、出かけます), sert à demander poliment avec ～てください et entre dans de nombreuses tournures comme ～ている ou ～てもいい.",
          "Au groupe 2, て remplace る : 食べて. Au groupe 1, la terminaison dépend de la dernière syllabe : 書く donne 書いて, 飲む donne 飲んで, 待つ donne 待って. Le verbe 行く fait exception avec 行って.",
        ],
      },
      {
        heading: "Les formes avancées",
        paragraphs: [],
        list: [
          "La forme potentielle dit qu'on peut faire : 書ける, 食べられる.",
          "La forme volitive sert à proposer ou à annoncer une intention : 書こう, 食べよう.",
          "Le conditionnel exprime « si » : 書けば, 書いたら.",
          "Le passif et le causatif se forment sur les mêmes bases : 書かれる (être écrit), 書かせる (faire écrire).",
        ],
      },
      {
        heading: "Comment s'entraîner",
        paragraphs: [
          "Apprends chaque forme sur les trois groupes à la fois, avec quelques verbes courants. Conjugue ensuite à voix haute des verbes tirés au hasard, jusqu'à ce que la forme vienne sans réfléchir.",
        ],
      },
    ],
    links: [
      { href: "/conjugaison", label: "Toutes les formes de conjugaison" },
      { href: "/conjugaison/n5-masu", label: "La forme en ます" },
      { href: "/conjugaison/n5-te-form", label: "La forme en て" },
      { href: "/lecons/n5/n5-formes-simples", label: "La leçon sur les formes simples" },
    ],
  },
  {
    slug: "jlpt-n4-programme",
    title: "JLPT N4 : le programme complet et comment le préparer",
    seoTitle: "JLPT N4 : programme, kanji, grammaire et préparation · MoriWords",
    description:
      "Ce qu'il faut savoir pour réussir le JLPT N4 : kanji, vocabulaire, grammaire, ce qui change depuis le N5 et un plan de révision, avec des cours gratuits en français.",
    intro:
      "Le JLPT N4 est le deuxième niveau de l'examen officiel de japonais. Il valide un japonais de base solide. On y comprend des conversations du quotidien et on lit des textes simples sur des sujets familiers.",
    sections: [
      {
        heading: "Le niveau N4 en bref",
        paragraphs: [
          "On estime généralement qu'il faut connaître environ 1 500 mots et 300 kanji, ceux du N5 compris. C'est à peu près le double du N5.",
          "Le N4 est aussi demandé pour certains visas de travail au Japon. Il prouve qu'on se débrouille dans les situations simples de la vie quotidienne.",
        ],
      },
      {
        heading: "Comment se déroule l'examen",
        paragraphs: [
          "Comme au N5, l'examen comporte trois parties : le vocabulaire et l'écriture, la grammaire et la lecture, puis la compréhension orale. Toutes les questions sont à choix multiples.",
          "Le score est noté sur 180. Pour réussir, il faut au moins 90 points au total, avec un minimum dans chaque partie.",
        ],
      },
      {
        heading: "Ce qui change par rapport au N5",
        paragraphs: [],
        list: [
          "Les formes simples (dictionnaire, ない, た) deviennent indispensables, car la grammaire du N4 s'appuie dessus.",
          "Les formes potentielle, volitive, passive et causative font leur apparition.",
          "Tu apprends les conditions avec ば, たら et と, les conseils avec ～たほうがいい et les obligations avec ～なければならない.",
          "Tu découvres comment donner et recevoir avec あげる, くれる et もらう, puis les premières formes de politesse.",
          "Les textes de lecture s'allongent et l'oral va plus vite.",
        ],
      },
      {
        heading: "Un plan de révision réaliste",
        paragraphs: ["Si le N5 est acquis, voici un découpage possible, à adapter à ton rythme :"],
        ordered: true,
        list: [
          "Pendant trois mois, suis le cours N4 au rythme d'une leçon tous les trois ou quatre jours, en révisant le vocabulaire chaque jour.",
          "En parallèle, apprends cinq nouveaux kanji par jour. Ceux du niveau sont couverts en un peu plus d'un mois.",
          "Le dernier mois, passe des examens blancs pour repérer tes points faibles et écoute du japonais tous les jours.",
        ],
      },
      {
        heading: "S'entraîner avec MoriWords",
        paragraphs: [
          "Le cours N4 de MoriWords couvre le programme en 19 leçons gratuites, expliquées en français, avec des exercices corrigés. Le deck officiel N4 réunit le vocabulaire et les kanji à réviser en répétition espacée. Le palier N4 propose un examen blanc pour vérifier que tu es prêt.",
        ],
      },
    ],
    links: [
      { href: "/lecons/n4", label: "Le cours N4 en 19 leçons" },
      { href: "/kanji/niveau/n4", label: "La liste des kanji du N4" },
      { href: "/decks/officiels/jlpt-n4", label: "Le vocabulaire du N4 à réviser" },
      { href: "/guides/jlpt-n5-programme", label: "Le guide du JLPT N5" },
    ],
  },
  {
    slug: "niveaux-jlpt",
    title: "Les niveaux du JLPT : du N5 au N1, lequel viser ?",
    seoTitle: "Niveaux du JLPT, du N5 au N1 : lequel viser ? · MoriWords",
    description:
      "Les cinq niveaux du JLPT expliqués : ce que chacun valide, le vocabulaire et les kanji attendus, la note pour réussir et le niveau à viser selon ton projet.",
    intro:
      "Le JLPT est l'examen officiel de japonais pour les personnes dont ce n'est pas la langue maternelle. Il compte cinq niveaux, du N5 (le plus simple) au N1 (le plus difficile). Selon les pays, il a lieu en juillet, en décembre ou aux deux sessions.",
    sections: [
      {
        heading: "Les niveaux de base : N5 et N4",
        paragraphs: [],
        list: [
          "Le N5 valide les bases : environ 800 mots et une centaine de kanji. Il faut 80 points sur 180 pour réussir.",
          "Le N4 valide un japonais de base solide : environ 1 500 mots et 300 kanji. Il faut 90 points.",
        ],
      },
      {
        heading: "Les niveaux avancés : du N3 au N1",
        paragraphs: [],
        list: [
          "Le N3 fait le pont vers le japonais courant : environ 3 700 mots et 650 kanji. Il faut 95 points.",
          "Le N2 permet de suivre la plupart des conversations et des articles : environ 6 000 mots et 1 000 kanji. Il faut 90 points.",
          "Le N1 correspond à un japonais avancé, celui des journaux et des textes spécialisés : environ 10 000 mots et 2 000 kanji. Il faut 100 points.",
        ],
      },
      {
        heading: "Des chiffres à prendre comme des repères",
        paragraphs: [
          "Le JLPT ne publie plus de liste officielle de vocabulaire ni de kanji depuis 2010. Les chiffres ci-dessus viennent des listes de référence utilisées par les apprenants et les écoles.",
        ],
      },
      {
        heading: "Comment se déroule l'examen",
        paragraphs: [
          "Toutes les questions sont à choix multiples, sur papier. On n'écrit pas de texte et on ne parle pas : le JLPT évalue la lecture, le vocabulaire, la grammaire et la compréhension orale.",
          "Chaque niveau exige aussi un minimum dans chaque partie. Une très bonne lecture ne compense donc pas une écoute trop faible.",
        ],
      },
      {
        heading: "Quel niveau viser ?",
        paragraphs: [],
        list: [
          "Pour voyager et te débrouiller au quotidien, le N4 suffit largement.",
          "Pour travailler au Japon, beaucoup d'employeurs demandent au moins le N2.",
          "Le N1 sert surtout aux métiers où le japonais est central, comme la traduction ou l'enseignement.",
          "Rien n'oblige à passer chaque niveau. Beaucoup d'apprenants commencent directement par le N4 ou le N3.",
        ],
      },
      {
        heading: "Combien de temps faut-il ?",
        paragraphs: [
          "Tout dépend de ton rythme et de ton point de départ. Avec 30 minutes à une heure par jour, on compte en général quelques mois pour le N5, environ un an pour le N4 et plusieurs années pour le N1.",
        ],
      },
      {
        heading: "Préparer chaque niveau avec MoriWords",
        paragraphs: [
          "MoriWords propose un cours gratuit pour chaque niveau, du N5 au N1, avec la grammaire expliquée en français, des exemples lus et traduits et des exercices. Chaque niveau a aussi un palier, un examen blanc pour vérifier que tu es prêt.",
        ],
      },
    ],
    links: [
      { href: "/lecons", label: "Les cours du N5 au N1" },
      { href: "/grammaire", label: "La grammaire de chaque niveau" },
      { href: "/guides/jlpt-n5-programme", label: "Le guide du JLPT N5" },
      { href: "/guides/jlpt-n4-programme", label: "Le guide du JLPT N4" },
    ],
  },
];

export function findGuide(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}
