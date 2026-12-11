// Référentiel de grammaire japonaise classé par niveau JLPT. Jeu de données
// curé à la main (statique : gratuit, instantané, testable) ; pour l'étendre,
// ajouter simplement une entrée avec un id unique.

export type GrammarLevel = "N5" | "N4" | "N3" | "N2" | "N1";

import { LESSON_GRAMMAR_POINTS } from "./lesson-points";

export const GRAMMAR_LEVELS: GrammarLevel[] = ["N5", "N4", "N3", "N2", "N1"];

export type GrammarExample = {
  ja: string;
  fr: string;
};

export type GrammarPoint = {
  id: string;
  level: GrammarLevel;
  pattern: string;
  meaning: string;
  formation: string;
  explanation: string;
  examples: GrammarExample[];
};

const HAND_WRITTEN_POINTS: GrammarPoint[] = [
  // ---------------------------------------------------------------- N5
  {
    id: "n5-wa-desu",
    level: "N5",
    pattern: "AはBです",
    meaning: "A est B",
    formation: "Nom + は + Nom + です",
    explanation:
      "Sert à présenter ou définir quelque chose : は (qui se lit « wa », pas « ha ») introduit le sujet dont on parle, et です joue le rôle de « est/suis/es » en français, en version polie.",
    examples: [
      { ja: "私は学生です。", fr: "Je suis étudiant(e)." },
      { ja: "これは私の本です。", fr: "Ceci est mon livre." },
    ],
  },
  {
    id: "n5-wo",
    level: "N5",
    pattern: "～を",
    meaning: "particule de l'objet direct",
    formation: "Nom + を + Verbe",
    explanation: "を marque l'objet direct de l'action exprimée par le verbe.",
    examples: [
      { ja: "水を飲みます。", fr: "Je bois de l'eau." },
      { ja: "毎朝、パンを食べます。", fr: "Je mange du pain tous les matins." },
    ],
  },
  {
    id: "n5-ni-he",
    level: "N5",
    pattern: "～に／へ",
    meaning: "vers, à (direction, destination)",
    formation: "Lieu + に／へ + Verbe de déplacement",
    explanation:
      "に et へ (lu « e ») indiquent la destination d'un déplacement. に peut aussi marquer un moment précis ou un point d'arrivée.",
    examples: [
      { ja: "学校に行きます。", fr: "Je vais à l'école." },
      { ja: "七時に起きます。", fr: "Je me lève à sept heures." },
    ],
  },
  {
    id: "n5-de",
    level: "N5",
    pattern: "～で",
    meaning: "à (lieu de l'action), avec / en (moyen)",
    formation: "Nom + で + Verbe",
    explanation: "で indique le lieu où se déroule une action, ou le moyen / l'outil utilisé pour la réaliser.",
    examples: [
      { ja: "図書館で勉強します。", fr: "J'étudie à la bibliothèque." },
      { ja: "バスで行きます。", fr: "J'y vais en bus." },
    ],
  },
  {
    id: "n5-ga-suki",
    level: "N5",
    pattern: "～が好きです",
    meaning: "aimer ～",
    formation: "Nom + が + 好きです",
    explanation:
      "Pour exprimer un goût, l'objet aimé est marqué par が (et non を). Même construction avec 嫌いです (ne pas aimer) ou 上手です (être doué).",
    examples: [
      { ja: "猫が好きです。", fr: "J'aime les chats." },
      { ja: "私は日本の料理が好きです。", fr: "J'aime la cuisine japonaise." },
    ],
  },
  {
    id: "n5-tai",
    level: "N5",
    pattern: "～たいです",
    meaning: "vouloir ～",
    formation: "Verbe (base en ます sans ます) + たいです",
    explanation:
      "Exprime le désir de celui qui parle de faire une action. Se conjugue comme un adjectif en い (たくないです = ne pas vouloir).",
    examples: [
      { ja: "日本に行きたいです。", fr: "Je veux aller au Japon." },
      { ja: "何を食べたいですか。", fr: "Qu'est-ce que tu veux manger ?" },
    ],
  },
  {
    id: "n5-te-kudasai",
    level: "N5",
    pattern: "～てください",
    meaning: "s'il vous plaît, faites ～",
    formation: "Verbe (forme て) + ください",
    explanation: "Demande polie ou instruction adressée à quelqu'un.",
    examples: [
      { ja: "ここに名前を書いてください。", fr: "Veuillez écrire votre nom ici." },
      { ja: "ゆっくり話してください。", fr: "Parlez lentement, s'il vous plaît." },
    ],
  },
  {
    id: "n5-te-iru",
    level: "N5",
    pattern: "～ている",
    meaning: "être en train de ～ / état résultant",
    formation: "Verbe (forme て) + いる",
    explanation: "Exprime une action en cours ou un état qui dure (habitude, résultat d'une action, situation).",
    examples: [
      { ja: "今、本を読んでいます。", fr: "Je suis en train de lire un livre." },
      { ja: "東京に住んでいます。", fr: "J'habite à Tokyo." },
    ],
  },
  {
    id: "n5-kara",
    level: "N5",
    pattern: "～から",
    meaning: "parce que ～ / depuis ～",
    formation: "Proposition + から",
    explanation:
      "Après une phrase, から donne la cause : « parce que ». Après un nom de temps ou de lieu, il veut dire « à partir de ».",
    examples: [
      { ja: "忙しいですから、行きません。", fr: "Comme je suis occupé, je n'y vais pas." },
      { ja: "九時から仕事です。", fr: "Le travail commence à neuf heures." },
    ],
  },
  {
    id: "n5-mashou",
    level: "N5",
    pattern: "～ましょう",
    meaning: "faisons ～ !",
    formation: "Verbe (base en ます) + ましょう",
    explanation: "Proposition ou invitation à faire quelque chose ensemble.",
    examples: [
      { ja: "一緒に食べましょう。", fr: "Mangeons ensemble." },
      { ja: "そろそろ帰りましょう。", fr: "Rentrons, il se fait tard." },
    ],
  },
  {
    id: "n5-te-mo-ii",
    level: "N5",
    pattern: "～てもいいです",
    meaning: "on peut ～, il est permis de ～",
    formation: "Verbe (forme て) + もいいです",
    explanation: "Demande ou donne une permission. À la forme interrogative (いいですか), on demande l'autorisation.",
    examples: [
      { ja: "ここで写真を撮ってもいいですか。", fr: "Puis-je prendre des photos ici ?" },
      { ja: "もう帰ってもいいです。", fr: "Vous pouvez rentrer maintenant." },
    ],
  },
  {
    id: "n5-naide-kudasai",
    level: "N5",
    pattern: "～ないでください",
    meaning: "ne ～ pas, s'il vous plaît",
    formation: "Verbe (forme ない) + でください",
    explanation: "Demande polie de ne pas faire quelque chose.",
    examples: [
      { ja: "ここで走らないでください。", fr: "Ne courez pas ici, s'il vous plaît." },
      { ja: "心配しないでください。", fr: "Ne vous inquiétez pas." },
    ],
  },
  {
    id: "n5-aru-iru",
    level: "N5",
    pattern: "～があります／います",
    meaning: "il y a ～ (existence)",
    formation: "Lieu + に + Nom + が + あります (inanimé) / います (animé)",
    explanation:
      "あります s'utilise pour les choses (et plantes), います pour les êtres vivants qui se déplacent (personnes, animaux).",
    examples: [
      { ja: "机の上に本があります。", fr: "Il y a un livre sur le bureau." },
      { ja: "公園に子どもがいます。", fr: "Il y a des enfants dans le parc." },
    ],
  },
  {
    id: "n5-yori-hou-ga",
    level: "N5",
    pattern: "AよりBのほうが～",
    meaning: "B est plus ～ que A",
    formation: "A + より + B + のほうが + Adjectif",
    explanation: "Comparaison entre deux éléments. Le point de comparaison est marqué par より.",
    examples: [
      { ja: "電車よりバスのほうが安いです。", fr: "Le bus est moins cher que le train." },
      { ja: "夏より冬のほうが好きです。", fr: "Je préfère l'hiver à l'été." },
    ],
  },

  {
    id: "n5-mo",
    level: "N5",
    pattern: "～も",
    meaning: "aussi, non plus",
    formation: "Nom + も",
    explanation: "も remplace は, が ou を pour dire « aussi ». Avec un verbe négatif, il signifie « non plus ».",
    examples: [
      { ja: "私も学生です。", fr: "Moi aussi, je suis étudiant(e)." },
      { ja: "肉も魚も食べません。", fr: "Je ne mange ni viande ni poisson." },
    ],
  },
  {
    id: "n5-no",
    level: "N5",
    pattern: "AのB",
    meaning: "B de A (appartenance, précision)",
    formation: "Nom + の + Nom",
    explanation:
      "の relie deux noms : le premier précise le second (possession, origine, matière). L'ordre est l'inverse du français.",
    examples: [
      { ja: "これは母の車です。", fr: "C'est la voiture de ma mère." },
      { ja: "日本の映画が好きです。", fr: "J'aime les films japonais." },
    ],
  },
  {
    id: "n5-ka",
    level: "N5",
    pattern: "～か",
    meaning: "particule de question",
    formation: "Phrase polie + か",
    explanation:
      "Placé en fin de phrase, か transforme une affirmation en question. À l'écrit, on termine souvent par « 。 » plutôt que par un point d'interrogation.",
    examples: [
      { ja: "学生ですか。", fr: "Êtes-vous étudiant(e) ?" },
      { ja: "何を食べますか。", fr: "Qu'est-ce que vous mangez ?" },
    ],
  },
  {
    id: "n5-masen-ka",
    level: "N5",
    pattern: "～ませんか",
    meaning: "et si on… ? (invitation)",
    formation: "Verbe en ます sans ます + ませんか",
    explanation:
      "Forme négative interrogative qui sert à inviter poliment : plus délicate que ～ましょう, car elle laisse à l'autre la liberté de refuser.",
    examples: [
      { ja: "一緒に映画を見ませんか。", fr: "Ça vous dirait de voir un film ensemble ?" },
      { ja: "お茶を飲みませんか。", fr: "Et si on buvait un thé ?" },
    ],
  },
  {
    id: "n5-mashita",
    level: "N5",
    pattern: "～ました／～ませんでした",
    meaning: "passé poli (affirmatif et négatif)",
    formation: "Verbe en ます : ます → ました, ません → ませんでした",
    explanation:
      "Pour parler d'une action passée en restant poli, ます devient ました ; au négatif, ません devient ませんでした.",
    examples: [
      { ja: "昨日、すしを食べました。", fr: "Hier, j'ai mangé des sushis." },
      { ja: "今朝はコーヒーを飲みませんでした。", fr: "Ce matin, je n'ai pas bu de café." },
    ],
  },
  {
    id: "n5-hoshii",
    level: "N5",
    pattern: "～がほしい",
    meaning: "vouloir (un objet)",
    formation: "Nom + が + ほしい（です）",
    explanation:
      "ほしい exprime l'envie d'avoir une chose. Pour vouloir faire une action, on utilise ～たい à la place.",
    examples: [
      { ja: "新しいパソコンがほしいです。", fr: "Je voudrais un nouvel ordinateur." },
      { ja: "猫がほしいです。", fr: "J'aimerais avoir un chat." },
    ],
  },
  {
    id: "n5-te-kara",
    level: "N5",
    pattern: "～てから",
    meaning: "après avoir…",
    formation: "Verbe en forme て + から",
    explanation: "Indique qu'une action se fait une fois la première terminée, en insistant sur l'ordre.",
    examples: [
      { ja: "手を洗ってから食べます。", fr: "Je mange après m'être lavé les mains." },
      { ja: "宿題をしてから遊びます。", fr: "Je joue après avoir fait mes devoirs." },
    ],
  },
  {
    id: "n5-mae-ni",
    level: "N5",
    pattern: "～前に",
    meaning: "avant (de)",
    formation: "Verbe forme du dictionnaire + 前に / Nom + の + 前に",
    explanation:
      "Situe une action avant une autre. Le verbe devant 前に reste à la forme du dictionnaire, même si l'action est passée.",
    examples: [
      { ja: "寝る前に本を読みます。", fr: "Je lis un livre avant de dormir." },
      { ja: "食事の前に手を洗います。", fr: "Je me lave les mains avant le repas." },
    ],
  },
  {
    id: "n5-to",
    level: "N5",
    pattern: "AとB",
    meaning: "A et B, avec",
    formation: "Nom + と + Nom / Personne + と + Verbe",
    explanation: "と relie des noms dans une liste complète (« A et B ») ou indique avec qui l'on fait quelque chose.",
    examples: [
      { ja: "パンと牛乳を買いました。", fr: "J'ai acheté du pain et du lait." },
      { ja: "友達と映画を見ます。", fr: "Je regarde un film avec un ami." },
    ],
  },
  {
    id: "n5-ya",
    level: "N5",
    pattern: "～や～など",
    meaning: "A, B, etc. (liste incomplète)",
    formation: "Nom + や + Nom (+ など)",
    explanation:
      "や relie des noms comme と, mais la liste n'est pas complète : on cite quelques exemples parmi d'autres. など (« etc. ») vient souvent à la fin.",
    examples: [
      { ja: "机の上に本やノートがあります。", fr: "Sur le bureau, il y a des livres, des cahiers, etc." },
      { ja: "りんごやバナナなどを買いました。", fr: "J'ai acheté des pommes, des bananes, etc." },
    ],
  },
  {
    id: "n5-dake",
    level: "N5",
    pattern: "～だけ",
    meaning: "seulement, ne… que",
    formation: "Nom / quantité + だけ",
    explanation:
      "だけ limite ce qui précède : rien d'autre que cela. Le verbe reste à la forme affirmative, contrairement à しか qui demande une négation.",
    examples: [
      { ja: "水だけ飲みます。", fr: "Je ne bois que de l'eau." },
      { ja: "日本語は少しだけ分かります。", fr: "Je comprends juste un peu le japonais." },
    ],
  },
  {
    id: "n5-ni-iku",
    level: "N5",
    pattern: "～に行く／来る",
    meaning: "aller / venir (pour) faire",
    formation: "Verbe sans ます + に + 行く／来る／帰る",
    explanation:
      "Pour dire le but d'un déplacement, on met le verbe sans ます devant に, puis le verbe de déplacement : 見に行きます (aller voir).",
    examples: [
      { ja: "映画を見に行きます。", fr: "Je vais voir un film." },
      { ja: "図書館へ本を借りに行きました。", fr: "Je suis allé·e emprunter des livres à la bibliothèque." },
    ],
  },
  {
    id: "n5-deshou",
    level: "N5",
    pattern: "～でしょう",
    meaning: "sans doute, probablement",
    formation: "Verbe / adjectif / nom + でしょう",
    explanation:
      "でしょう exprime une supposition : on pense que c'est vrai sans en être sûr. On l'entend beaucoup dans la météo. たぶん (« peut-être ») l'accompagne souvent.",
    examples: [
      { ja: "明日は雨でしょう。", fr: "Demain, il pleuvra sans doute." },
      { ja: "たぶん、彼は来ないでしょう。", fr: "Il ne viendra sans doute pas." },
    ],
  },
  {
    id: "n5-kute",
    level: "N5",
    pattern: "～くて／～で",
    meaning: "et (relier des adjectifs)",
    formation: "Adjectif en い sans い + くて　／　adjectif en な ou nom + で",
    explanation:
      "Pour enchaîner deux qualités, le premier adjectif prend la forme en て : 広い devient 広くて. Seul le dernier adjectif porte です.",
    examples: [
      { ja: "この部屋は広くて明るいです。", fr: "Cette pièce est grande et lumineuse." },
      { ja: "このケーキは安くておいしいです。", fr: "Ce gâteau est bon marché et délicieux." },
    ],
  },
  {
    id: "n5-naru",
    level: "N5",
    pattern: "～くなる／～になる",
    meaning: "devenir",
    formation: "Adjectif en い sans い + くなる　／　adjectif en な ou nom + になる",
    explanation:
      "なる décrit un changement d'état. Un adjectif en い remplace い par く (寒い devient 寒くなる) ; un adjectif en な ou un nom prend に.",
    examples: [
      { ja: "寒くなりました。", fr: "Il s'est mis à faire froid." },
      { ja: "姉は先生になりました。", fr: "Ma grande sœur est devenue professeure." },
    ],
  },
  {
    id: "n5-ga-mais",
    level: "N5",
    pattern: "～が、～",
    meaning: "mais",
    formation: "Phrase + が、 + phrase",
    explanation:
      "Placé à la fin d'une phrase, が relie deux idées qui s'opposent, comme « mais ». La première phrase garde sa forme polie (ですが、ますが).",
    examples: [
      { ja: "日本語は難しいですが、おもしろいです。", fr: "Le japonais est difficile, mais intéressant." },
      { ja: "肉は食べますが、魚は食べません。", fr: "Je mange de la viande, mais pas de poisson." },
    ],
  },
  {
    id: "n5-ja-arimasen",
    level: "N5",
    pattern: "～じゃありません",
    meaning: "ne pas être",
    formation: "Nom / adjectif en な + じゃありません（ではありません）",
    explanation: "C'est la forme négative de です après un nom ou un adjectif en な. じゃ est la contraction de では.",
    examples: [
      { ja: "私は先生じゃありません。", fr: "Je ne suis pas professeur." },
      { ja: "今日は休みではありません。", fr: "Aujourd'hui, ce n'est pas un jour de congé." },
    ],
  },
  {
    id: "n5-mashou-ka",
    level: "N5",
    pattern: "～ましょうか",
    meaning: "voulez-vous que je… ?",
    formation: "Verbe sans ます + ましょうか",
    explanation:
      "ましょうか propose de faire quelque chose pour l'autre : « voulez-vous que je… ? ». Il sert aussi à demander l'avis de l'autre : 何時に会いましょうか.",
    examples: [
      { ja: "窓を開けましょうか。", fr: "Voulez-vous que j'ouvre la fenêtre ?" },
      { ja: "荷物を持ちましょうか。", fr: "Voulez-vous que je porte vos bagages ?" },
    ],
  },
  {
    id: "n5-ichiban",
    level: "N5",
    pattern: "～で一番",
    meaning: "le plus (superlatif)",
    formation: "Groupe + で／の中で + 一番 + adjectif",
    explanation:
      "一番 (« numéro un ») devant un adjectif forme le superlatif. Le groupe de comparaison se marque avec で ou の中で.",
    examples: [
      { ja: "家族の中で父が一番背が高いです。", fr: "Dans ma famille, c'est mon père le plus grand." },
      { ja: "富士山は日本で一番高い山です。", fr: "Le mont Fuji est la plus haute montagne du Japon." },
    ],
  },
  {
    id: "n5-ato-de",
    level: "N5",
    pattern: "～たあとで",
    meaning: "après (avoir fait)",
    formation: "Verbe en た + あとで　／　nom + の + あとで",
    explanation:
      "あとで place une action après une autre. Le verbe se met à la forme en た, même quand on parle du futur. Après un nom, on ajoute の.",
    examples: [
      { ja: "宿題をしたあとで、テレビを見ます。", fr: "Après avoir fait mes devoirs, je regarde la télé." },
      { ja: "食事のあとで、散歩します。", fr: "Après le repas, je me promène." },
    ],
  },
  {
    id: "n5-mada-te-imasen",
    level: "N5",
    pattern: "まだ～ていません",
    meaning: "pas encore",
    formation: "まだ + Verbe en て + いません",
    explanation:
      "Pour une action qui n'a pas encore eu lieu mais qui est prévue, on emploie まだ avec la forme ていません.",
    examples: [
      { ja: "まだ手紙を書いていません。", fr: "Je n'ai pas encore écrit la lettre." },
      { ja: "宿題はまだ終わっていません。", fr: "Mes devoirs ne sont pas encore finis." },
    ],
  },
  // ---------------------------------------------------------------- N4
  {
    id: "n4-koto-ga-aru",
    level: "N4",
    pattern: "～たことがある",
    meaning: "avoir déjà fait ～ (expérience)",
    formation: "Verbe (forme た) + ことがある",
    explanation: "Exprime une expérience vécue au moins une fois dans le passé.",
    examples: [
      { ja: "富士山に登ったことがあります。", fr: "J'ai déjà escaladé le mont Fuji." },
      { ja: "寿司を食べたことがありません。", fr: "Je n'ai jamais mangé de sushi." },
    ],
  },
  {
    id: "n4-nagara",
    level: "N4",
    pattern: "～ながら",
    meaning: "tout en ～ (deux actions simultanées)",
    formation: "Verbe (base en ます) + ながら",
    explanation:
      "Deux actions faites en même temps par la même personne. L'action principale est celle du verbe final.",
    examples: [
      { ja: "音楽を聞きながら勉強します。", fr: "J'étudie en écoutant de la musique." },
      { ja: "歩きながら話しましょう。", fr: "Parlons en marchant." },
    ],
  },
  {
    id: "n4-to-omou",
    level: "N4",
    pattern: "～と思う",
    meaning: "je pense que ～",
    formation: "Forme neutre + と思う",
    explanation:
      "Sert à donner son avis ou une supposition. Ce qui vient avant と思う se met à la forme neutre (dictionnaire, ない, た…), même dans une phrase par ailleurs polie.",
    examples: [
      { ja: "明日は雨が降ると思います。", fr: "Je pense qu'il pleuvra demain." },
      { ja: "彼は来ないと思います。", fr: "Je pense qu'il ne viendra pas." },
    ],
  },
  {
    id: "n4-you-ni-suru",
    level: "N4",
    pattern: "～ようにする",
    meaning: "faire en sorte de ～ / s'efforcer de ～",
    formation: "Verbe (forme dictionnaire / ない) + ようにする",
    explanation: "Indique un effort conscient et régulier pour faire (ou ne pas faire) quelque chose.",
    examples: [
      { ja: "毎日運動するようにしています。", fr: "Je m'efforce de faire de l'exercice tous les jours." },
      { ja: "夜は甘いものを食べないようにしている。", fr: "J'évite de manger sucré le soir." },
    ],
  },
  {
    id: "n4-nakereba-naranai",
    level: "N4",
    pattern: "～なければならない",
    meaning: "devoir ～ (obligation)",
    formation: "Verbe (forme ない sans ない) + なければならない",
    explanation:
      "Exprime une obligation. Variante courante à l'oral : ～なきゃ. Avec なくてもいい, on dit qu'il n'est pas nécessaire.",
    examples: [
      { ja: "明日までに宿題をしなければなりません。", fr: "Je dois faire mes devoirs d'ici demain." },
      { ja: "薬を飲まなければならない。", fr: "Il faut que je prenne mon médicament." },
    ],
  },
  {
    id: "n4-temo",
    level: "N4",
    pattern: "～ても",
    meaning: "même si ～, bien que ～",
    formation: "Verbe (forme て) + も / Adjectif い : ～くても",
    explanation:
      "Le résultat ne change pas, même si la condition est remplie : proche de « même si » ou « bien que » en français.",
    examples: [
      { ja: "雨が降っても、行きます。", fr: "J'irai même s'il pleut." },
      { ja: "高くても、買いたいです。", fr: "Même si c'est cher, je veux l'acheter." },
    ],
  },
  {
    id: "n4-sou-da",
    level: "N4",
    pattern: "～そうだ (apparence)",
    meaning: "avoir l'air ～, sembler ～",
    formation: "Adjectif (sans い / な) ou verbe (base ます) + そうだ",
    explanation:
      "Jugement basé sur ce qu'on voit, avant même d'essayer ou de vérifier. Attention, il existe un ～そうだ qui se construit différemment (après la forme simple) et qui veut dire autre chose : « on m'a dit que ～ ».",
    examples: [
      { ja: "このケーキはおいしそうです。", fr: "Ce gâteau a l'air délicieux." },
      { ja: "今にも雨が降りそうです。", fr: "On dirait qu'il va pleuvoir d'un instant à l'autre." },
    ],
  },
  {
    id: "n4-sugiru",
    level: "N4",
    pattern: "～すぎる",
    meaning: "trop ～, excessivement ～",
    formation: "Verbe (base ます) / Adjectif (sans い / な) + すぎる",
    explanation: "Indique qu'on dépasse la mesure raisonnable ; souvent négatif.",
    examples: [
      { ja: "昨日は食べすぎました。", fr: "J'ai trop mangé hier." },
      { ja: "この問題は難しすぎる。", fr: "Ce problème est trop difficile." },
    ],
  },
  {
    id: "n4-ba",
    level: "N4",
    pattern: "～ば",
    meaning: "si ～ (condition)",
    formation: "Verbe : terminaison en え + ば / Adjectif い : ～ければ",
    explanation:
      "Condition dont le résultat est naturel ou prévisible. La forme ば est souvent utilisée pour des conseils ou des conditions générales.",
    examples: [
      { ja: "安ければ、買います。", fr: "Si c'est bon marché, j'achète." },
      { ja: "急げば、間に合います。", fr: "Si tu te dépêches, tu seras à l'heure." },
    ],
  },
  {
    id: "n4-tara",
    level: "N4",
    pattern: "～たら",
    meaning: "quand ～ / si ～",
    formation: "Verbe (forme た) + ら",
    explanation:
      "Condition ou moment futur : une fois que la première action est accomplie, la suite a lieu. Très polyvalent à l'oral.",
    examples: [
      { ja: "家に着いたら、電話します。", fr: "Je téléphonerai quand je serai arrivé à la maison." },
      { ja: "時間があったら、遊びに来てください。", fr: "Si vous avez le temps, venez nous voir." },
    ],
  },
  {
    id: "n4-koto-ga-dekiru",
    level: "N4",
    pattern: "～ことができる",
    meaning: "pouvoir ～, être capable de ～",
    formation: "Verbe (forme dictionnaire) + ことができる",
    explanation: "Exprime la capacité ou la possibilité. Équivalent de la forme potentielle du verbe (食べられる).",
    examples: [
      { ja: "日本語を話すことができます。", fr: "Je sais parler japonais." },
      { ja: "ここでは泳ぐことができません。", fr: "On ne peut pas nager ici." },
    ],
  },
  {
    id: "n4-te-oku",
    level: "N4",
    pattern: "～ておく",
    meaning: "faire ～ à l'avance / laisser en l'état",
    formation: "Verbe (forme て) + おく",
    explanation: "Action faite en préparation de quelque chose, ou résultat volontairement laissé tel quel.",
    examples: [
      { ja: "旅行の前にホテルを予約しておきます。", fr: "Je réserve l'hôtel avant le voyage." },
      { ja: "窓を開けておいてください。", fr: "Laissez la fenêtre ouverte, s'il vous plaît." },
    ],
  },
  {
    id: "n4-noni",
    level: "N4",
    pattern: "～のに",
    meaning: "bien que ～, alors que ～",
    formation: "Forme neutre (な-adj / nom : ～なのに) + のに",
    explanation: "Exprime un résultat contraire à l'attente, souvent avec une nuance de regret ou de surprise.",
    examples: [
      { ja: "勉強したのに、テストが難しかったです。", fr: "J'ai étudié, et pourtant l'examen était difficile." },
      { ja: "春なのに、まだ寒いです。", fr: "C'est le printemps, mais il fait encore froid." },
    ],
  },

  {
    id: "n4-tsumori",
    level: "N4",
    pattern: "～つもりだ",
    meaning: "avoir l'intention de",
    formation: "Verbe forme du dictionnaire / forme en ない + つもりだ",
    explanation:
      "Exprime une intention ferme, un projet déjà décidé. Pour ce qu'on ne compte pas faire, le verbe passe à la forme en ない.",
    examples: [
      { ja: "来年、日本に行くつもりです。", fr: "J'ai l'intention d'aller au Japon l'année prochaine." },
      { ja: "今日は出かけないつもりだ。", fr: "Je n'ai pas l'intention de sortir aujourd'hui." },
    ],
  },
  {
    id: "n4-te-shimau",
    level: "N4",
    pattern: "～てしまう",
    meaning: "finir complètement, faire par mégarde",
    formation: "Verbe en forme て + しまう",
    explanation:
      "Indique qu'une action est complètement terminée, ou qu'elle s'est produite malgré soi, souvent avec une nuance de regret.",
    examples: [
      { ja: "財布をなくしてしまいました。", fr: "J'ai perdu mon portefeuille (hélas)." },
      { ja: "ケーキを全部食べてしまった。", fr: "J'ai mangé tout le gâteau." },
    ],
  },
  {
    id: "n4-te-miru",
    level: "N4",
    pattern: "～てみる",
    meaning: "essayer de faire (pour voir)",
    formation: "Verbe en forme て + みる",
    explanation: "Exprime l'idée de faire quelque chose pour voir ce que cela donne, comme une expérience.",
    examples: [
      { ja: "この服を着てみてもいいですか。", fr: "Je peux essayer ce vêtement ?" },
      { ja: "納豆を食べてみました。", fr: "J'ai goûté les haricots de soja fermentés, pour voir." },
    ],
  },
  {
    id: "n4-you-ni-naru",
    level: "N4",
    pattern: "～ようになる",
    meaning: "en arriver à, devenir capable de",
    formation: "Verbe forme du dictionnaire / potentielle + ようになる",
    explanation:
      "Décrit un changement progressif d'habitude ou de capacité : on n'en était pas capable avant, et maintenant si.",
    examples: [
      { ja: "日本語が話せるようになりました。", fr: "Je suis devenu capable de parler japonais." },
      { ja: "毎朝走るようになった。", fr: "Je me suis mis à courir tous les matins." },
    ],
  },
  {
    id: "n4-shi",
    level: "N4",
    pattern: "～し",
    meaning: "et en plus (énumération de raisons)",
    formation: "Forme neutre + し",
    explanation: "Sert à énumérer plusieurs raisons ou qualités, en sous-entendant qu'il y en a d'autres.",
    examples: [
      { ja: "この店は安いし、おいしいです。", fr: "Ce restaurant est bon marché, et en plus c'est bon." },
      { ja: "雨だし、寒いし、出かけたくない。", fr: "Il pleut, il fait froid : je n'ai pas envie de sortir." },
    ],
  },
  {
    id: "n4-tari",
    level: "N4",
    pattern: "～たり～たりする",
    meaning: "faire des choses comme… et…",
    formation: "Verbe au passé neutre + り, … + り + する",
    explanation: "Donne quelques exemples d'actions parmi d'autres, sans ordre précis.",
    examples: [
      {
        ja: "週末は本を読んだり、映画を見たりします。",
        fr: "Le week-end, je lis, je regarde des films, ce genre de choses.",
      },
      {
        ja: "昨日は掃除をしたり、洗濯をしたりした。",
        fr: "Hier, j'ai fait le ménage, la lessive, ce genre de choses.",
      },
    ],
  },
  {
    id: "n4-te-kureru",
    level: "N4",
    pattern: "～てくれる",
    meaning: "faire quelque chose pour moi",
    formation: "Verbe en forme て + くれる",
    explanation:
      "Quelqu'un fait une action au profit de celui qui parle (ou de ses proches). La tournure exprime aussi la reconnaissance.",
    examples: [
      { ja: "友達が駅まで送ってくれました。", fr: "Mon ami m'a raccompagné jusqu'à la gare." },
      { ja: "母が弁当を作ってくれた。", fr: "Ma mère m'a préparé mon déjeuner." },
    ],
  },
  {
    id: "n4-kamoshirenai",
    level: "N4",
    pattern: "～かもしれない",
    meaning: "peut-être, il se peut que",
    formation: "Forme neutre (sans だ) + かもしれない",
    explanation: "Exprime une possibilité dont on est assez peu sûr. Forme polie : かもしれません.",
    examples: [
      { ja: "明日は雨かもしれない。", fr: "Il pleuvra peut-être demain." },
      { ja: "彼はもう帰ったかもしれません。", fr: "Il est peut-être déjà rentré." },
    ],
  },
  {
    id: "n4-yasui-nikui",
    level: "N4",
    pattern: "～やすい／～にくい",
    meaning: "facile à, difficile à",
    formation: "Verbe en ます sans ます + やすい／にくい",
    explanation: "Indique qu'une action est facile ou difficile à faire. Le tout se conjugue comme un adjectif en い.",
    examples: [
      { ja: "このペンは書きやすいです。", fr: "Ce stylo est agréable pour écrire." },
      { ja: "この漢字は覚えにくい。", fr: "Ce kanji est difficile à retenir." },
    ],
  },
  {
    id: "n4-to-conditional",
    level: "N4",
    pattern: "～と",
    meaning: "quand ～, à chaque fois que ～",
    formation: "Verbe (forme dictionnaire / ない) + と",
    explanation:
      "Conséquence naturelle ou automatique : chaque fois que A arrive, B suit. Sert aussi à décrire un mode d'emploi ou un chemin.",
    examples: [
      { ja: "春になると、桜が咲きます。", fr: "Quand vient le printemps, les cerisiers fleurissent." },
      { ja: "このボタンを押すと、水が出ます。", fr: "Quand on appuie sur ce bouton, l'eau coule." },
    ],
  },
  {
    id: "n4-toki",
    level: "N4",
    pattern: "～とき",
    meaning: "quand ～, au moment où ～",
    formation: "Verbe (forme neutre) / い-adjectif / な-adjectif + な / Nom + の + とき",
    explanation:
      "Situe une action dans le temps. Le temps du verbe devant とき compte : 行くとき (en y allant), 行ったとき (une fois arrivé).",
    examples: [
      { ja: "子どものとき、犬を飼っていました。", fr: "Quand j'étais enfant, j'avais un chien." },
      {
        ja: "日本に行ったとき、富士山に登りました。",
        fr: "Quand je suis allé au Japon, j'ai fait l'ascension du mont Fuji.",
      },
    ],
  },
  {
    id: "n4-node",
    level: "N4",
    pattern: "～ので",
    meaning: "comme ～, parce que ～ (en douceur)",
    formation: "Forme neutre (な-adjectif / nom + な) + ので",
    explanation:
      "Donne une raison de façon plus douce et plus polie que から : idéal pour s'excuser ou expliquer un refus.",
    examples: [
      { ja: "熱があるので、今日は休みます。", fr: "Comme j'ai de la fièvre, je ne viens pas aujourd'hui." },
      { ja: "明日は日曜日なので、学校はありません。", fr: "Demain, c'est dimanche, donc il n'y a pas d'école." },
    ],
  },
  {
    id: "n4-ta-hou-ga-ii",
    level: "N4",
    pattern: "～たほうがいい",
    meaning: "tu ferais mieux de ～",
    formation: "Verbe (forme た) + ほうがいい / Verbe (forme ない) + ほうがいい",
    explanation:
      "Conseil assez direct. Au négatif, on garde la forme ない : 行かないほうがいい (mieux vaut ne pas y aller).",
    examples: [
      { ja: "早く寝たほうがいいですよ。", fr: "Tu ferais mieux de te coucher tôt." },
      { ja: "夜は一人で出かけないほうがいい。", fr: "Mieux vaut ne pas sortir seul le soir." },
    ],
  },
  {
    id: "n4-nakute-mo-ii",
    level: "N4",
    pattern: "～なくてもいい",
    meaning: "pas besoin de ～",
    formation: "Verbe (forme ない sans い) + くてもいい",
    explanation:
      "Absence d'obligation : on peut ne pas le faire. C'est la réponse naturelle à « est-ce que je dois… ? ».",
    examples: [
      { ja: "明日は来なくてもいいです。", fr: "Tu n'as pas besoin de venir demain." },
      { ja: "靴を脱がなくてもいいですよ。", fr: "Pas besoin d'enlever vos chaussures." },
    ],
  },
  {
    id: "n4-te-aru",
    level: "N4",
    pattern: "～てある",
    meaning: "c'est fait (exprès, et ça reste)",
    formation: "Verbe transitif (forme て) + ある",
    explanation:
      "État qui résulte d'une action faite volontairement par quelqu'un, souvent pour préparer quelque chose. L'objet prend alors が.",
    examples: [
      { ja: "窓が開けてあります。", fr: "La fenêtre a été laissée ouverte exprès." },
      { ja: "机の上にメモが置いてある。", fr: "Quelqu'un a laissé une note sur le bureau." },
    ],
  },
  {
    id: "n4-te-morau",
    level: "N4",
    pattern: "～てもらう",
    meaning: "se faire aider par quelqu'un pour ～",
    formation: "Personne + に + Verbe (forme て) + もらう",
    explanation:
      "On reçoit un service : le sujet est celui qui en profite, et la personne qui rend le service prend に.",
    examples: [
      { ja: "友達に日本語を教えてもらいました。", fr: "Un ami m'a appris le japonais." },
      { ja: "母に駅まで送ってもらった。", fr: "Ma mère m'a déposé à la gare." },
    ],
  },
  {
    id: "n4-n-desu",
    level: "N4",
    pattern: "～んです",
    meaning: "c'est que ～ (explication)",
    formation: "Forme neutre (な-adjectif / nom + な) + んです",
    explanation:
      "Donne ou demande une explication, avec une nuance d'implication personnelle. Entre amis, on dit ～んだ ou ～の.",
    examples: [
      { ja: "頭が痛いんです。", fr: "C'est que j'ai mal à la tête." },
      { ja: "どうして遅れたんですか。", fr: "Pourquoi est-ce que tu es en retard ?" },
    ],
  },
  {
    id: "n4-kata",
    level: "N4",
    pattern: "～方",
    meaning: "la façon de ～",
    formation: "Verbe (radical en ます) + 方",
    explanation:
      "Transforme un verbe en nom : 書く devient 書き方 (la façon d'écrire). L'objet prend alors の au lieu de を.",
    examples: [
      { ja: "この漢字の読み方を教えてください。", fr: "Dites-moi comment se lit ce kanji." },
      { ja: "駅への行き方が分かりません。", fr: "Je ne sais pas comment aller à la gare." },
    ],
  },
  {
    id: "n4-you-to-omou",
    level: "N4",
    pattern: "～ようと思う",
    meaning: "je pense faire ～",
    formation: "Verbe (forme volitive) + と思う",
    explanation:
      "Intention qu'on vient de prendre ou qu'on envisage. ～ようと思っています : intention qui dure depuis un moment.",
    examples: [
      { ja: "夏休みに日本へ行こうと思います。", fr: "Je pense aller au Japon pendant les vacances d'été." },
      { ja: "今日は早く寝ようと思う。", fr: "Aujourd'hui, je compte me coucher tôt." },
    ],
  },

  {
    id: "n4-shika-nai",
    level: "N4",
    pattern: "～しか～ない",
    meaning: "ne… que (moins que prévu)",
    formation: "Nom / quantité + しか + Verbe négatif",
    explanation:
      "しか, toujours suivi d'une négation, veut dire « ne… que ». Il insiste sur le peu : c'est moins que ce qu'on voudrait ou attendait.",
    examples: [
      { ja: "財布に百円しかありません。", fr: "Je n'ai que cent yens dans mon porte-monnaie." },
      { ja: "朝はコーヒーしか飲みません。", fr: "Le matin, je ne bois que du café." },
    ],
  },
  {
    id: "n4-te-ageru",
    level: "N4",
    pattern: "～てあげる",
    meaning: "faire pour quelqu'un",
    formation: "Verbe en て + あげる",
    explanation:
      "てあげる indique qu'on rend un service à quelqu'un d'autre. La personne qui en profite est marquée par に. C'est l'inverse de てもらう (recevoir un service).",
    examples: [
      { ja: "妹に本を読んであげました。", fr: "J'ai lu un livre à ma petite sœur." },
      { ja: "友達に駅までの道を教えてあげました。", fr: "J'ai montré le chemin de la gare à un ami." },
    ],
  },
  {
    id: "n4-ukemi",
    level: "N4",
    pattern: "～られる (passif)",
    meaning: "être + participe passé (forme passive)",
    formation: "Verbe en る : る → られる　／　autres verbes : terminaison en a + れる (書く → 書かれる)",
    explanation:
      "Le passif met en avant celui qui subit l'action ; l'auteur de l'action est marqué par に. En japonais, il sert aussi à dire qu'on a subi quelque chose de désagréable.",
    examples: [
      { ja: "先生にほめられました。", fr: "J'ai été félicité·e par le professeur." },
      { ja: "弟にケーキを食べられました。", fr: "Mon petit frère a mangé mon gâteau (à mon grand regret)." },
    ],
  },
  {
    id: "n4-kanou",
    level: "N4",
    pattern: "～える／～られる (potentiel)",
    meaning: "pouvoir, savoir faire",
    formation: "Terminaison en u → e + る (読む → 読める)　／　verbe en る : る → られる",
    explanation:
      "La forme potentielle dit qu'on est capable de faire quelque chose. Elle se conjugue comme un verbe en る : 読めます, 読めません.",
    examples: [
      { ja: "日本語の新聞が読めます。", fr: "Je sais lire le journal en japonais." },
      { ja: "漢字が少し書けます。", fr: "Je sais écrire quelques kanji." },
    ],
  },
  {
    id: "n4-ka-dou-ka",
    level: "N4",
    pattern: "～かどうか",
    meaning: "si… ou non",
    formation: "Forme neutre + かどうか (nom, adjectif en な : sans だ)",
    explanation:
      "かどうか insère une question fermée dans une phrase : « je ne sais pas si… ». Les verbes 分かる, 聞く, 確かめる ou 考える suivent souvent.",
    examples: [
      { ja: "明日来られるかどうか分かりません。", fr: "Je ne sais pas si je pourrai venir demain." },
      { ja: "この答えが正しいかどうか確かめてください。", fr: "Vérifie si cette réponse est juste ou non." },
    ],
  },
  {
    id: "n4-hajimeru-owaru",
    level: "N4",
    pattern: "～始める／～終わる",
    meaning: "commencer à / finir de",
    formation: "Verbe sans ます + 始める／終わる",
    explanation:
      "Collés au verbe sans ます, 始める marque le début d'une action et 終わる sa fin : 読み始める (commencer à lire), 読み終わる (finir de lire).",
    examples: [
      { ja: "雨が降り始めました。", fr: "Il a commencé à pleuvoir." },
      { ja: "この本はもう読み終わりました。", fr: "J'ai déjà fini de lire ce livre." },
    ],
  },
  {
    id: "n4-te-kuru-iku",
    level: "N4",
    pattern: "～てくる／～ていく",
    meaning: "changement progressif (jusqu'à maintenant / à partir de maintenant)",
    formation: "Verbe en て + くる／いく",
    explanation:
      "てくる décrit un changement qui s'est fait peu à peu jusqu'à maintenant ; ていく, un changement ou une action qui va continuer à partir de maintenant.",
    examples: [
      { ja: "寒くなってきました。", fr: "Il commence à faire froid." },
      { ja: "これからも日本語を勉強していきます。", fr: "Je vais continuer à étudier le japonais." },
    ],
  },
  {
    id: "n4-ni-suru",
    level: "N4",
    pattern: "～にする",
    meaning: "choisir, se décider pour",
    formation: "Nom + にする",
    explanation:
      "にする annonce un choix : au restaurant, pour une date, pour un cadeau. Au passé (にしました), la décision est prise.",
    examples: [
      { ja: "飲み物はコーヒーにします。", fr: "Comme boisson, je prends un café." },
      { ja: "旅行は来月にしました。", fr: "Nous avons fixé le voyage au mois prochain." },
    ],
  },
  // ---------------------------------------------------------------- N3
  {
    id: "n3-bakari",
    level: "N3",
    pattern: "～ばかり",
    meaning: "ne faire que ～ / venir de ～",
    formation: "Verbe (forme て) + ばかりいる / Verbe (forme た) + ばかりだ",
    explanation:
      "Avec la forme て : action répétée excessivement (nuance de reproche). Avec la forme た : action tout juste terminée.",
    examples: [
      { ja: "彼は遊んでばかりいます。", fr: "Il ne fait que jouer." },
      { ja: "日本に来たばかりです。", fr: "Je viens d'arriver au Japon." },
    ],
  },
  {
    id: "n3-koto-ni-suru",
    level: "N3",
    pattern: "～ことにする",
    meaning: "décider de ～",
    formation: "Verbe (forme dictionnaire / ない) + ことにする",
    explanation: "Décision prise par le locuteur lui-même.",
    examples: [
      {
        ja: "来月から日本語学校に通うことにしました。",
        fr: "J'ai décidé de suivre des cours de japonais dès le mois prochain.",
      },
      { ja: "お酒は飲まないことにした。", fr: "J'ai décidé de ne plus boire d'alcool." },
    ],
  },
  {
    id: "n3-koto-ni-naru",
    level: "N3",
    pattern: "～ことになる",
    meaning: "il est décidé que ～ / cela finit par ～",
    formation: "Verbe (forme dictionnaire / ない) + ことになる",
    explanation:
      "Résultat ou décision qui ne dépend pas (ou pas entièrement) du locuteur : règle, décision de l'entreprise, concours de circonstances.",
    examples: [
      { ja: "来年、大阪に転勤することになりました。", fr: "Il a été décidé que je serai muté à Osaka l'an prochain." },
      { ja: "この部屋では食事しないことになっている。", fr: "Il est de règle de ne pas manger dans cette pièce." },
    ],
  },
  {
    id: "n3-rashii",
    level: "N3",
    pattern: "～らしい",
    meaning: "il paraît que ～ / typique de ～",
    formation: "Forme neutre + らしい / Nom + らしい",
    explanation:
      "Supposition fondée sur des informations entendues. Collé à un nom, il signifie « digne de, typique de ».",
    examples: [
      { ja: "彼は病気らしいです。", fr: "Il paraît qu'il est malade." },
      { ja: "今日は春らしい天気ですね。", fr: "Il fait un temps bien printanier aujourd'hui." },
    ],
  },
  {
    id: "n3-you-da",
    level: "N3",
    pattern: "～ようだ／みたいだ",
    meaning: "il semble que ～, on dirait que ～",
    formation: "Forme neutre (な-adj : ～な / nom : ～の) + ようだ",
    explanation: "Jugement du locuteur basé sur ce qu'il perçoit directement. みたいだ est la version plus familière.",
    examples: [
      { ja: "誰かいるようです。", fr: "Il semble y avoir quelqu'un." },
      { ja: "彼は疲れているみたいだ。", fr: "Il a l'air fatigué." },
    ],
  },
  {
    id: "n3-hazu-da",
    level: "N3",
    pattern: "～はずだ",
    meaning: "il est censé ～, cela doit être ～",
    formation: "Forme neutre (な-adj : ～な / nom : ～の) + はずだ",
    explanation: "Forte conviction fondée sur un raisonnement ou une information. Négation : ～はずがない.",
    examples: [
      { ja: "彼はもう着いているはずです。", fr: "Il devrait déjà être arrivé." },
      { ja: "そんなはずはありません。", fr: "Ça ne peut pas être vrai." },
    ],
  },
  {
    id: "n3-wake-dewa-nai",
    level: "N3",
    pattern: "～わけではない",
    meaning: "ce n'est pas que ～",
    formation: "Forme neutre + わけではない",
    explanation: "Nie une conclusion qu'on pourrait tirer trop vite : nuance « pas forcément ».",
    examples: [
      { ja: "嫌いなわけではありません。", fr: "Ce n'est pas que je n'aime pas ça." },
      {
        ja: "お金がないわけじゃないけど、買わない。",
        fr: "Ce n'est pas que je manque d'argent, mais je n'achète pas.",
      },
    ],
  },
  {
    id: "n3-tame-ni",
    level: "N3",
    pattern: "～ために",
    meaning: "afin de ～ / à cause de ～",
    formation: "Verbe (forme dictionnaire) / Nom + の + ために",
    explanation:
      "Deux sens possibles : « pour, dans le but de » quand on fait volontairement quelque chose (la même personne agit dans les deux parties de la phrase), ou « à cause de » pour expliquer un fait, souvent gênant.",
    examples: [
      { ja: "試験に合格するために、毎日勉強します。", fr: "J'étudie tous les jours pour réussir l'examen." },
      { ja: "事故のために、電車が遅れました。", fr: "Le train a eu du retard à cause d'un accident." },
    ],
  },
  {
    id: "n3-ni-yoru-to",
    level: "N3",
    pattern: "～によると",
    meaning: "d'après ～, selon ～",
    formation: "Nom + によると + ～そうだ／らしい",
    explanation: "Cite la source d'une information, généralement avec une forme de ouï-dire en fin de phrase.",
    examples: [
      { ja: "天気予報によると、明日は雪だそうです。", fr: "D'après la météo, il neigera demain." },
      { ja: "新聞によると、物価が上がるらしい。", fr: "Selon le journal, les prix vont augmenter." },
    ],
  },
  {
    id: "n3-tokoro-da",
    level: "N3",
    pattern: "～ところだ",
    meaning: "être sur le point de / en train de / venir de ～",
    formation: "Verbe (forme du dictionnaire) / ている / た + ところだ",
    explanation:
      "Précise le moment exact par rapport à l'action : juste avant qu'elle commence (forme du dictionnaire), pendant qu'elle se déroule (ている), ou juste après qu'elle s'est terminée (た).",
    examples: [
      { ja: "今、家を出るところです。", fr: "Je suis sur le point de quitter la maison." },
      { ja: "ちょうど食べ終わったところです。", fr: "Je viens juste de finir de manger." },
    ],
  },
  {
    id: "n3-saseru",
    level: "N3",
    pattern: "～させる",
    meaning: "faire faire ～ / laisser faire ～ (causatif)",
    formation: "Verbe (forme ない sans ない) + せる／させる",
    explanation:
      "Le sujet fait faire l'action à quelqu'un (ordre) ou lui permet de la faire. La personne qui agit est marquée par に ou を.",
    examples: [
      { ja: "母は子どもに野菜を食べさせます。", fr: "La mère fait manger des légumes à son enfant." },
      { ja: "先生は学生を帰らせました。", fr: "Le professeur a laissé partir les étudiants." },
    ],
  },
  {
    id: "n3-ni-yotte",
    level: "N3",
    pattern: "～によって",
    meaning: "selon ～, par ～, à cause de ～",
    formation: "Nom + によって",
    explanation:
      "Un mot à plusieurs sens selon la phrase : « ça dépend de » (人によって = selon les personnes), « par » (qui a fait l'action, avec un verbe passif), ou « à cause de ». Le contexte permet de savoir lequel.",
    examples: [
      { ja: "人によって考え方が違います。", fr: "La façon de penser varie selon les personnes." },
      { ja: "この本は夏目漱石によって書かれた。", fr: "Ce livre a été écrit par Natsume Sōseki." },
    ],
  },
  {
    id: "n3-okage-de",
    level: "N3",
    pattern: "～おかげで",
    meaning: "grâce à ～",
    formation: "Nom + のおかげで / Verbe (forme た) + おかげで",
    explanation:
      "Cause d'un résultat positif, avec une nuance de reconnaissance envers la personne ou la chose qui l'a permis.",
    examples: [
      { ja: "先生のおかげで、試験に合格しました。", fr: "Grâce à mon professeur, j'ai réussi l'examen." },
      { ja: "薬を飲んだおかげで、熱が下がった。", fr: "Grâce au médicament, ma fièvre a baissé." },
    ],
  },
  {
    id: "n3-sei-de",
    level: "N3",
    pattern: "～せいで",
    meaning: "à cause de ～ (reproche)",
    formation: "Nom + のせいで / Verbe (forme neutre) + せいで",
    explanation: "Cause d'un résultat négatif, sur laquelle on rejette la faute. C'est le contraire de おかげで.",
    examples: [
      { ja: "雨のせいで、試合が中止になった。", fr: "À cause de la pluie, le match a été annulé." },
      { ja: "寝坊したせいで、バスに遅れました。", fr: "Je me suis levé trop tard, du coup j'ai raté le bus." },
    ],
  },
  {
    id: "n3-you-ni",
    level: "N3",
    pattern: "～ように",
    meaning: "pour que ～, afin de ～",
    formation: "Verbe (forme dictionnaire / ない / potentielle) + ように",
    explanation:
      "But qu'on ne contrôle pas directement : un état à atteindre (comprendre, ne pas oublier, pouvoir faire). Pour une action volontaire, on emploie ために.",
    examples: [
      { ja: "忘れないように、メモを書きます。", fr: "J'écris une note pour ne pas oublier." },
      {
        ja: "子どもにも分かるように、ゆっくり話してください。",
        fr: "Parlez lentement pour que même les enfants comprennent.",
      },
    ],
  },
  {
    id: "n3-masu-you-ni",
    level: "N3",
    pattern: "～ますように",
    meaning: "pourvu que ～ (vœu)",
    formation: "Verbe (forme en ます) + ように",
    explanation:
      "Formule de vœu, comme sur les plaquettes de prière des temples (絵馬) ou dans une carte. Elle se suffit à elle-même, sans verbe après.",
    examples: [
      { ja: "試験に合格できますように。", fr: "Pourvu que je réussisse l'examen." },
      { ja: "明日、晴れますように。", fr: "Pourvu qu'il fasse beau demain." },
    ],
  },
  {
    id: "n3-wake-da",
    level: "N3",
    pattern: "～わけだ",
    meaning: "c'est pour ça que ～, pas étonnant que ～",
    formation: "Forme neutre (な-adjectif + な) + わけだ",
    explanation: "Conclusion logique tirée d'une information : on comprend enfin pourquoi les choses sont ainsi.",
    examples: [
      {
        ja: "毎日練習しているから、上手なわけだ。",
        fr: "Il s'entraîne tous les jours : pas étonnant qu'il soit doué.",
      },
      { ja: "窓が開いているから、寒いわけです。", fr: "La fenêtre est ouverte, c'est pour ça qu'il fait froid." },
    ],
  },
  {
    id: "n3-ppoi",
    level: "N3",
    pattern: "～っぽい",
    meaning: "qui fait ～, qui a tendance à ～",
    formation: "Nom / Verbe (radical) + っぽい",
    explanation:
      "Familier. Avec un nom, une impression (« qui fait enfant ») ; avec le radical d'un verbe, une tendance (« qui oublie facilement »). Se conjugue comme un adjectif en い.",
    examples: [
      { ja: "この服は子どもっぽいです。", fr: "Ces vêtements font un peu enfantins." },
      { ja: "最近、忘れっぽくなった。", fr: "Ces derniers temps, j'oublie tout." },
    ],
  },
  {
    id: "n3-to-iu",
    level: "N3",
    pattern: "～という",
    meaning: "appelé ～, un certain ～",
    formation: "Nom + という + Nom",
    explanation: "Présente un nom que l'interlocuteur ne connaît peut-être pas : une personne, un lieu, un mot.",
    examples: [
      { ja: "田中という人から電話がありました。", fr: "Un certain Tanaka a téléphoné." },
      { ja: "これはおにぎりという食べ物です。", fr: "C'est un plat qu'on appelle onigiri." },
    ],
  },
  {
    id: "n3-tte",
    level: "N3",
    pattern: "～って",
    meaning: "il paraît que ～, il a dit que ～ (oral)",
    formation: "Forme neutre + って",
    explanation: "Version orale et familière de と言った ou と聞いた : on rapporte ce qu'on a entendu.",
    examples: [
      { ja: "田中さんは来ないって。", fr: "Tanaka a dit qu'il ne viendrait pas." },
      { ja: "明日は休みだって聞いた。", fr: "On m'a dit que demain, c'est un jour de repos." },
    ],
  },
  {
    id: "n3-to-wa-kagiranai",
    level: "N3",
    pattern: "～とは限らない",
    meaning: "pas forcément ～",
    formation: "Forme neutre + とは限らない",
    explanation: "Nuance une idée reçue : ce qui est vrai en général ne l'est pas toujours.",
    examples: [
      { ja: "高い物がいい物だとは限らない。", fr: "Ce qui est cher n'est pas forcément bon." },
      { ja: "日本人がみんな寿司が好きだとは限りません。", fr: "Les Japonais n'aiment pas forcément tous les sushis." },
    ],
  },
  {
    id: "n3-kuse-ni",
    level: "N3",
    pattern: "～くせに",
    meaning: "alors que ～ (reproche)",
    formation: "Forme neutre (nom + の, な-adjectif + な) + くせに",
    explanation:
      "Opposition chargée de reproche ou de mépris envers quelqu'un d'autre : « alors qu'il sait, il ne dit rien ».",
    examples: [
      { ja: "知っているくせに、教えてくれない。", fr: "Il le sait, et pourtant il ne veut pas me le dire." },
      { ja: "子どものくせに、生意気だ。", fr: "Ce n'est qu'un enfant, et il se montre insolent." },
    ],
  },
  {
    id: "n3-tatoe-temo",
    level: "N3",
    pattern: "たとえ～ても",
    meaning: "même si ～ (vraiment)",
    formation: "たとえ + Verbe (forme て) + も",
    explanation: "たとえ renforce ても : quelle que soit la situation, la suite reste vraie.",
    examples: [
      { ja: "たとえ雨が降っても、行きます。", fr: "Même s'il pleut, j'irai." },
      { ja: "たとえ失敗しても、あきらめない。", fr: "Même si j'échoue, je n'abandonnerai pas." },
    ],
  },
  {
    id: "n3-ba-yokatta",
    level: "N3",
    pattern: "～ばよかった",
    meaning: "j'aurais dû ～ (regret)",
    formation: "Verbe (forme en ば) + よかった",
    explanation: "Regret sur ce qu'on n'a pas fait : « si j'avais fait…, ça aurait été bien ».",
    examples: [
      { ja: "もっと早く起きればよかった。", fr: "J'aurais dû me lever plus tôt." },
      { ja: "あの時、彼に謝ればよかった。", fr: "J'aurais dû m'excuser auprès de lui à ce moment-là." },
    ],
  },

  // ---------------------------------------------------------------- N2
  {
    id: "n2-ni-chigainai",
    level: "N2",
    pattern: "～に違いない",
    meaning: "à coup sûr ～, ça ne fait aucun doute que ～",
    formation: "Forme neutre (nom / な-adj sans だ) + に違いない",
    explanation: "Forte certitude du locuteur, fondée sur un raisonnement ou des indices.",
    examples: [
      { ja: "この足跡は彼のものに違いない。", fr: "Ces empreintes sont sûrement les siennes." },
      { ja: "あの店は人気があるに違いない。", fr: "Ce magasin doit être très populaire." },
    ],
  },
  {
    id: "n2-wake-ni-wa-ikanai",
    level: "N2",
    pattern: "～わけにはいかない",
    meaning: "on ne peut pas ～ (pour des raisons morales ou pratiques)",
    formation: "Verbe (forme dictionnaire) + わけにはいかない",
    explanation:
      "Impossibilité liée aux circonstances ou aux convenances. Avec ない : ～ないわけにはいかない (on ne peut pas ne pas ～).",
    examples: [
      {
        ja: "明日は試験だから、遊ぶわけにはいきません。",
        fr: "J'ai un examen demain, je ne peux pas me permettre de m'amuser.",
      },
      { ja: "約束したので、行かないわけにはいかない。", fr: "J'ai promis, je ne peux pas ne pas y aller." },
    ],
  },
  {
    id: "n2-zaru-o-enai",
    level: "N2",
    pattern: "～ざるを得ない",
    meaning: "ne pas pouvoir faire autrement que ～",
    formation: "Verbe (forme ない sans ない) + ざるを得ない (する → せざるを得ない)",
    explanation:
      "On est obligé de faire quelque chose malgré soi, sans autre choix. Plutôt utilisé à l'écrit ou dans un discours formel.",
    examples: [
      { ja: "上司の命令なので、従わざるを得ない。", fr: "C'est un ordre de mon supérieur, je suis obligé d'obéir." },
      { ja: "雨のため、中止せざるを得なかった。", fr: "À cause de la pluie, nous avons été contraints d'annuler." },
    ],
  },
  {
    id: "n2-ni-taishite",
    level: "N2",
    pattern: "～に対して",
    meaning: "envers ～, à l'égard de ～ / en contraste avec ～",
    formation: "Nom + に対して",
    explanation: "Marque la cible d'une attitude ou d'une action, ou un contraste entre deux éléments.",
    examples: [
      { ja: "客に対して、丁寧に話してください。", fr: "Parlez poliment aux clients." },
      { ja: "兄は明るいのに対して、弟は静かだ。", fr: "Mon grand frère est enjoué, alors que le petit est calme." },
    ],
  },
  {
    id: "n2-ni-oite",
    level: "N2",
    pattern: "～において",
    meaning: "à ～, dans ～ (lieu, moment, domaine)",
    formation: "Nom + において",
    explanation: "Version formelle de で pour situer un événement dans un lieu, un moment ou un domaine.",
    examples: [
      { ja: "会議は東京において開かれた。", fr: "La conférence s'est tenue à Tokyo." },
      { ja: "教育においては、基礎が大切だ。", fr: "En éducation, les bases sont essentielles." },
    ],
  },
  {
    id: "n2-o-hajime",
    level: "N2",
    pattern: "～をはじめ",
    meaning: "à commencer par ～, ～ et tous les autres",
    formation: "Nom + をはじめ(として)",
    explanation: "Cite le premier ou le plus représentatif d'un ensemble, les autres suivant.",
    examples: [
      {
        ja: "社長をはじめ、社員全員が参加した。",
        fr: "Tous les employés, à commencer par le président, ont participé.",
      },
      { ja: "京都をはじめ、多くの都市を訪れた。", fr: "J'ai visité de nombreuses villes, Kyoto en tête." },
    ],
  },
  {
    id: "n2-monono",
    level: "N2",
    pattern: "～ものの",
    meaning: "bien que ～, certes ～ mais",
    formation: "Forme neutre + ものの",
    explanation:
      "On admet un fait, mais ce qui suit ne va pas dans le sens attendu (proche de « certes ～, mais » en français). Plutôt utilisé à l'écrit.",
    examples: [
      { ja: "買ったものの、一度も使っていない。", fr: "Je l'ai acheté, mais je ne m'en suis jamais servi." },
      {
        ja: "頭ではわかっているものの、行動に移せない。",
        fr: "Je comprends bien, mais je n'arrive pas à passer à l'action.",
      },
    ],
  },
  {
    id: "n2-kanenai",
    level: "N2",
    pattern: "～かねない",
    meaning: "risquer de ～ (issue négative)",
    formation: "Verbe (base ます) + かねない",
    explanation:
      "Possibilité d'un résultat négatif. À ne pas confondre avec ～かねる (ne pas pouvoir), sens presque opposé.",
    examples: [
      { ja: "無理をすると、病気になりかねない。", fr: "En se forçant, on risque de tomber malade." },
      { ja: "彼ならそんなことも言いかねない。", fr: "Lui, il serait capable de dire ça." },
    ],
  },
  {
    id: "n2-shidai",
    level: "N2",
    pattern: "～次第",
    meaning: "dès que ～ / cela dépend de ～",
    formation: "Verbe (base ます) + 次第 / Nom + 次第だ",
    explanation:
      "Après un verbe : dès que l'action est faite, on enchaîne (sans passé). Après un nom : « tout dépend de ».",
    examples: [
      { ja: "結果が分かり次第、連絡します。", fr: "Je vous contacterai dès que j'aurai les résultats." },
      { ja: "成功するかどうかはあなた次第だ。", fr: "Réussir ou non ne dépend que de toi." },
    ],
  },
  {
    id: "n2-ni-kagiru",
    level: "N2",
    pattern: "～に限る",
    meaning: "il n'y a rien de mieux que ～",
    formation: "Nom / Verbe (forme du dictionnaire) + に限る",
    explanation: "Sert à dire, avec conviction, que ～ est ce qu'il y a de mieux dans la situation.",
    examples: [
      { ja: "夏はビールに限る。", fr: "En été, rien ne vaut une bière." },
      { ja: "風邪のときは寝るに限る。", fr: "Quand on est enrhumé, le mieux est de dormir." },
    ],
  },

  // ---------------------------------------------------------------- N1
  {
    id: "n1-o-yoso-ni",
    level: "N1",
    pattern: "～をよそに",
    meaning: "sans tenir compte de ～, au mépris de ～",
    formation: "Nom + をよそに",
    explanation: "Indique qu'on ignore délibérément l'inquiétude, l'opinion ou l'attente de quelqu'un.",
    examples: [
      {
        ja: "親の心配をよそに、彼は仕事を辞めた。",
        fr: "Sans se soucier de l'inquiétude de ses parents, il a quitté son travail.",
      },
      { ja: "周囲の反対をよそに、計画は進められた。", fr: "Le projet a avancé malgré l'opposition de l'entourage." },
    ],
  },
  {
    id: "n1-zu-ni-wa-irarenai",
    level: "N1",
    pattern: "～ずにはいられない",
    meaning: "ne pas pouvoir s'empêcher de ～",
    formation: "Verbe (forme ない sans ない) + ずにはいられない (する → せずにはいられない)",
    explanation: "Une émotion ou une envie irrépressible pousse à agir, involontairement.",
    examples: [
      {
        ja: "その映画を見て、泣かずにはいられなかった。",
        fr: "En voyant ce film, je n'ai pas pu m'empêcher de pleurer.",
      },
      {
        ja: "あのケーキを見ると、食べずにはいられない。",
        fr: "Devant ce gâteau, je ne peux pas m'empêcher d'en manger.",
      },
    ],
  },
  {
    id: "n1-ni-itaru-made",
    level: "N1",
    pattern: "～に至るまで",
    meaning: "jusqu'à ～, y compris ～",
    formation: "Nom + に至るまで",
    explanation: "Souligne l'étendue, jusqu'à un point extrême ou un détail minime.",
    examples: [
      {
        ja: "細部に至るまで、丁寧に作られている。",
        fr: "Tout est fabriqué avec soin, jusque dans les moindres détails.",
      },
      {
        ja: "子どもから大人に至るまで、この歌を知っている。",
        fr: "Des enfants aux adultes, tout le monde connaît cette chanson.",
      },
    ],
  },
  {
    id: "n1-o-yogi-naku-sareru",
    level: "N1",
    pattern: "～を余儀なくされる",
    meaning: "être contraint de ～",
    formation: "Nom (action) + を余儀なくされる",
    explanation: "On est forcé par les circonstances, sans autre choix possible. Plutôt utilisé à l'écrit.",
    examples: [
      { ja: "台風のため、試合は中止を余儀なくされた。", fr: "À cause du typhon, le match a dû être annulé." },
      {
        ja: "不況で、会社は縮小を余儀なくされた。",
        fr: "En raison de la récession, l'entreprise a dû réduire son activité.",
      },
    ],
  },
  {
    id: "n1-katawara",
    level: "N1",
    pattern: "～かたわら",
    meaning: "tout en ～ (activité menée en parallèle)",
    formation: "Verbe (forme du dictionnaire) / Nom + の + かたわら",
    explanation:
      "Décrit deux activités menées en parallèle sur une longue période : une activité principale, et une autre à côté.",
    examples: [
      {
        ja: "彼は会社で働くかたわら、小説を書いている。",
        fr: "Tout en travaillant en entreprise, il écrit des romans.",
      },
      {
        ja: "仕事のかたわら、大学院に通っている。",
        fr: "En parallèle de son travail, elle suit des études supérieures.",
      },
    ],
  },
  {
    id: "n1-te-yamanai",
    level: "N1",
    pattern: "～てやまない",
    meaning: "～ sans cesse, du fond du cœur",
    formation: "Verbe (forme て) + やまない",
    explanation: "Sentiment profond et durable (souhait, respect, amour). S'emploie surtout avec des verbes d'émotion.",
    examples: [
      { ja: "彼の成功を願ってやまない。", fr: "Je lui souhaite sincèrement de réussir." },
      { ja: "この作家を尊敬してやまない。", fr: "J'ai une admiration sans bornes pour cet écrivain." },
    ],
  },
  {
    id: "n1-nara-dewa",
    level: "N1",
    pattern: "～ならでは",
    meaning: "propre à ～, que seul ～ peut offrir",
    formation: "Nom + ならでは",
    explanation: "Éloge d'une qualité unique, que l'on ne trouve que chez ce sujet.",
    examples: [
      { ja: "京都ならではの風景を楽しんだ。", fr: "J'ai profité de paysages que seule Kyoto peut offrir." },
      { ja: "これは職人ならではの技だ。", fr: "C'est un savoir-faire que seuls les artisans possèdent." },
    ],
  },
  {
    id: "n1-o-kinjienai",
    level: "N1",
    pattern: "～を禁じ得ない",
    meaning: "ne pas pouvoir retenir ～ (émotion)",
    formation: "Nom (émotion) + を禁じ得ない",
    explanation: "Très formel : une émotion (larmes, colère, surprise) qu'on ne peut contenir.",
    examples: [
      { ja: "その光景に、涙を禁じ得なかった。", fr: "Devant cette scène, je n'ai pu retenir mes larmes." },
      { ja: "彼の態度には怒りを禁じ得ない。", fr: "Son attitude me met dans une colère que je ne peux réprimer." },
    ],
  },
  {
    id: "n1-ni-sokushite",
    level: "N1",
    pattern: "～に即して",
    meaning: "conformément à ～, en accord avec ～",
    formation: "Nom + に即して",
    explanation: "Agir en s'appuyant sur une règle, une réalité ou des faits concrets.",
    examples: [
      { ja: "現状に即して、計画を見直す。", fr: "Nous révisons le plan en fonction de la situation actuelle." },
      { ja: "事実に即して報告してください。", fr: "Faites votre rapport en vous en tenant aux faits." },
    ],
  },
  {
    id: "n1-tarimo",
    level: "N1",
    pattern: "～たりとも～ない",
    meaning: "pas même ～",
    formation: "Quantité minimale (一) + たりとも + négation",
    explanation: "Insiste sur le fait que même la plus petite quantité n'est pas permise.",
    examples: [
      { ja: "一円たりとも無駄にできない。", fr: "On ne peut gaspiller un seul yen." },
      { ja: "一瞬たりとも気を抜けない。", fr: "On ne peut relâcher son attention même un instant." },
    ],
  },
  {
    id: "n1-to-iedomo",
    level: "N1",
    pattern: "～といえども",
    meaning: "même si ～, aussi ～ soit-il",
    formation: "Nom / Forme neutre + といえども",
    explanation: "Un « même si » très formel, presque littéraire : même dans le cas de ～, ce qui suit reste vrai.",
    examples: [
      { ja: "専門家といえども、間違えることはある。", fr: "Même un expert peut se tromper." },
      {
        ja: "子どもといえども、責任は取らなければならない。",
        fr: "Tout enfant qu'il soit, il doit assumer ses responsabilités.",
      },
    ],
  },
  {
    id: "n1-to-mo-naru-to",
    level: "N1",
    pattern: "～ともなると",
    meaning: "une fois devenu ～, quand il s'agit de ～",
    formation: "Nom (statut, moment) + ともなると",
    explanation: "Quand on atteint un certain statut ou stade, il est naturel que la conséquence suive.",
    examples: [
      {
        ja: "大学生ともなると、責任も重くなる。",
        fr: "Une fois à l'université, on a des responsabilités plus lourdes.",
      },
      { ja: "年末ともなると、街は賑やかになる。", fr: "À la fin de l'année, la ville s'anime." },
    ],
  },
];

// Écrits à la main d'abord, puis ceux tirés des parties de leçon N3 à N1.
export const grammarPoints: GrammarPoint[] = [...HAND_WRITTEN_POINTS, ...LESSON_GRAMMAR_POINTS];

// Filtre les points de grammaire par niveau JLPT (ou tous) et par texte
// libre, cherché dans le motif, le sens et l'explication (sans accents ni casse).
export function filterGrammarPoints(
  points: GrammarPoint[],
  level: GrammarLevel | "all",
  query: string,
): GrammarPoint[] {
  const normalize = (value: string) => value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const normalizedQuery = normalize(query.trim());

  return points.filter((point) => {
    if (level !== "all" && point.level !== level) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return [point.pattern, point.meaning, point.explanation, point.formation].some((field) =>
      normalize(field).includes(normalizedQuery),
    );
  });
}
