import { toRomaji } from "wanakana";

import type { KanaGroup } from "@/lib/kana/kana";

// Parcours débutant : 10 leçons courtes (5 à 10 minutes), gratuites, pour
// passer de zéro à la lecture d'une première réplique. Le contenu est écrit
// ici une fois pour toutes (aucun appel à Claude) ; les exercices réutilisent
// ceux du site. À faire relire par une personne de niveau N3 ou plus.

// romaji : écrit à la main pour les phrases (espaces entre les mots,
// particules は → wa, を → o) ; pour un mot seul, calculé par romajiOf.
export type LessonExample = { ja: string; reading?: string; romaji?: string; fr: string };

// Mise en forme légère dans les textes des leçons (cours N5…) :
// [は] = partie grammaticale en couleur, **mot** = mot clé en gras.
// formula : la règle en une ligne (encadré), tip : piège à éviter.
export type LessonSection = {
  title: string;
  paragraphs: string[];
  examples?: LessonExample[];
  formula?: string;
  tip?: string;
};

// Exercice écrit : la phrase française, à taper en japonais (kana ou kanji).
// answers : formes acceptées (au moins une en kana, tapable au clavier).
export type LessonWriteQuestion = { fr: string; answers: string[] };

// Question d'une leçon : phrase française, bonne réponse en japonais et
// pièges (erreurs typiques d'un débutant : mauvaise particule, mauvaise forme).
export type LessonQuestion = { fr: string; answer: string; wrong: string[] };

export type LessonExercise =
  | { kind: "kana"; script: "hiragana" | "katakana"; groups: KanaGroup[] }
  // QCM écrit pour la leçon, avec seulement le vocabulaire de la leçon (les
  // phrases générées pour les exercices du site étaient parfois trop dures).
  | { kind: "lesson-qcm"; questions: LessonQuestion[] }
  | { kind: "grammar"; patterns: string[] }
  | { kind: "conjugation"; forms: string[] }
  | { kind: "kanji"; kanji: string[] }
  // questions : compréhension du texte, en français (question et réponses).
  | { kind: "reading"; text: string; translation: string; questions?: LessonQuestion[] };

export type Lesson = {
  id: string;
  number: number;
  title: string;
  minutes: number;
  summary: string;
  sections: LessonSection[];
  exercise: LessonExercise;
  // Bonnes réponses pour valider la leçon (0 : un bouton « J'ai lu »).
  goal: number;
  // Vocabulaire de débutant de la leçon, présenté avant l'exercice.
  vocabulary?: LessonExample[];
  // Exercice du site sur le même sujet, pour aller plus loin.
  morePractice?: { href: string; label: string };
  // « À retenir » : 2 ou 3 points clés, en fin de leçon.
  keyPoints?: string[];
  // Kanji à apprendre dans la leçon (fenêtre : sens, lectures, tracé).
  kanji?: string[];
  // Deuxième étape après le QCM : la leçon est validée quand les deux le sont.
  writing?: { questions: LessonWriteQuestion[]; goal: number };
};

// Retire la mise en forme ([…], **…**) : pour l'écoute, les tests, la comparaison.
export function stripMarks(text: string): string {
  return text.replace(/\[([^\]]*)\]/g, "$1").replace(/\*\*([^*]*)\*\*/g, "$1");
}

export const LESSONS: Lesson[] = [
  {
    id: "hiragana-base",
    number: 1,
    title: "Les hiragana (1/2) : les 46 de base",
    minutes: 10,
    summary: "L'alphabet de base du japonais : chaque signe se lit toujours de la même façon.",
    sections: [
      {
        title: "Trois écritures",
        tip: "Les kanji ne remplacent pas les hiragana : une phrase japonaise mélange presque toujours les deux (日本に行きます).",
        paragraphs: [
          "Le japonais mélange trois écritures : les hiragana (pour les mots japonais et la grammaire), les katakana (pour les mots étrangers) et les kanji (des caractères venus de Chine, qui portent le sens).",
          "On commence par les hiragana : avec eux, tu peux déjà écrire n'importe quel mot japonais, même ceux qu'on écrit d'habitude en kanji.",
        ],
      },
      {
        title: "Un signe, une syllabe",
        tip: "Certains signes se ressemblent : さ (sa) et ち (chi), ぬ (nu) et め (me), る (ru) et ろ (ro). Regarde le sens du trait et la petite boucle.",
        paragraphs: [
          "Chaque hiragana note une syllabe : une voyelle seule (あ a, い i, う u, え e, お o) ou une consonne suivie d'une voyelle (か ka, き ki, く ku…). Il y en a 46.",
          "Bonne nouvelle : un hiragana se prononce toujours pareil. Pas de lettres muettes, pas d'exceptions comme en français.",
          "Quelques signes ne suivent pas tout à fait le son de leur ligne. Dans la ligne さ (sa, **shi**, su, se, so), し se lit « shi » et pas « si ». Dans la ligne た (ta, **chi**, **tsu**, te, to), ち se lit « chi » et つ « tsu ». Dans la ligne は (ha, hi, **fu**, he, ho), ふ se lit « fu ». ん, le seul signe sans voyelle, se lit « n ». Tu les retrouveras dans le tableau juste après.",
        ],
        examples: [
          { ja: "あい", fr: "l'amour (a-i)" },
          { ja: "すし", fr: "sushi (su-shi)" },
          { ja: "ねこ", fr: "chat (ne-ko)" },
          { ja: "さかな", fr: "poisson (sa-ka-na)" },
        ],
      },
      {
        title: "Comment les apprendre",
        paragraphs: [
          "Une ligne du tableau à la fois, soit 5 signes : あいうえお (a i u e o), puis かきくけこ (ka ki ku ke ko), puis さしすせそ… Lis-les à voix haute, puis écris-les dans le bon ordre des traits : dans le tableau qui suit, touche un signe pour voir son tracé animé.",
          "Pas besoin de tout savoir aujourd'hui : fais l'exercice ci-dessous, puis refais-le demain.",
        ],
      },
    ],
    exercise: { kind: "kana", script: "hiragana", groups: ["base"] },
    keyPoints: [
      "46 hiragana de base, chacun se lit toujours de la même façon.",
      "Pièges : し = shi, ち = chi, つ = tsu, ふ = fu, ん = n.",
      "Apprends-les une ligne à la fois (あいうえお, puis かきくけこ…), pas tous d'un coup.",
    ],
    goal: 15,
  },
  {
    id: "hiragana-avances",
    number: 2,
    title: "Les hiragana (2/2) : sons voisés et combinés",
    minutes: 8,
    summary: "Deux petits traits ou un rond changent le son ; un petit や, ゆ, よ se combine.",
    sections: [
      {
        title: "Les sons voisés (ten-ten et maru)",
        tip: "Seule la ligne は prend le petit rond : ぱ, ぴ, ぷ, ぺ, ぽ. Les autres lignes n'ont que les deux petits traits.",
        paragraphs: [
          "Deux petits traits en haut à droite (appelés ten-ten, ゛) rendent la consonne plus « sonore » : か ka devient が ga, さ sa devient ざ za, た ta devient だ da, は ha devient ば ba.",
          "Un petit rond (maru, ゜) transforme la ligne h en p : は ha devient ぱ pa, ひ hi devient ぴ pi.",
        ],
        examples: [
          { ja: "がっこう", fr: "école (ga-k-kō)" },
          { ja: "ぱん", fr: "pain (pa-n)" },
          { ja: "でんわ", fr: "téléphone (de-n-wa)" },
        ],
      },
      {
        title: "Les combinaisons avec ゃ, ゅ, ょ",
        tip: "La taille compte : きゃく (kyaku, client) avec un petit ゃ n'est pas きやく (kiyaku, règlement) avec un grand や.",
        paragraphs: [
          "Écrits en petit après un signe en « i », や, ゆ et よ forment une seule syllabe : き + ゃ = きゃ (kya), し + ょ = しょ (sho), ち + ゅ = ちゅ (chu).",
          "Un petit っ double la consonne suivante : on marque une courte pause avant elle, comme dans きって (kitte, timbre).",
        ],
        examples: [
          { ja: "きょう", fr: "aujourd'hui (kyō)" },
          { ja: "しゃしん", fr: "photo (sha-shin)" },
          { ja: "きって", fr: "timbre (ki-t-te)" },
        ],
      },
    ],
    exercise: { kind: "kana", script: "hiragana", groups: ["dakuten", "combo"] },
    keyPoints: [
      "Deux petits traits (゛) rendent le son voisé : か → が, さ → ざ.",
      "Un petit rond (゜) donne les sons en p : は → ぱ.",
      "Un petit ゃ, ゅ ou ょ se colle au kana d'avant (きゃ = kya), un petit っ double la consonne suivante (きって = kitte).",
    ],
    goal: 15,
  },
  {
    id: "katakana",
    number: 3,
    title: "Les katakana et les mots étrangers",
    minutes: 10,
    summary: "La même liste de sons, dessinée autrement : pour les mots venus d'ailleurs.",
    sections: [
      {
        title: "À quoi servent les katakana",
        tip: "Le trait ー change le mot : ビル (biru, immeuble) et ビール (bīru, bière) sont deux mots différents.",
        paragraphs: [
          "Les katakana notent les mêmes sons que les hiragana, avec des traits plus droits. On les utilise surtout pour les mots empruntés à d'autres langues, les noms étrangers et parfois pour faire ressortir un mot, comme on mettrait des italiques.",
          "Dans les katakana, un trait horizontal ー allonge la voyelle d'avant : コーヒー se lit « kōhī ».",
        ],
        examples: [
          { ja: "コーヒー", fr: "café (de l'anglais coffee)" },
          { ja: "テレビ", fr: "télévision" },
          { ja: "フランス", fr: "France" },
          { ja: "アニメ", fr: "anime, dessin animé" },
        ],
      },
      {
        title: "Les signes qui se ressemblent",
        tip: "シ a ses deux petits traits à gauche, l'un sous l'autre ; ツ les a en haut, côte à côte.",
        paragraphs: [
          "Attention aux paires faciles à confondre : シ (shi) et ツ (tsu), ソ (so) et ン (n). Regarde le sens du dernier trait : il monte de bas en haut pour シ et ン, et descend de haut en bas pour ツ et ソ. Touche-les dans le tableau qui suit, l'animation le montre bien.",
        ],
      },
    ],
    exercise: { kind: "kana", script: "katakana", groups: ["base"] },
    keyPoints: [
      "Les katakana servent surtout aux mots étrangers : コーヒー, テレビ.",
      "Le trait ー allonge la voyelle d'avant : コー = kō.",
      "Mêmes sons que les hiragana, seule l'écriture change.",
    ],
    goal: 15,
  },
  {
    id: "se-presenter",
    // Deuxième étape : écrire soi-même des phrases proches de celles du QCM.
    writing: {
      goal: 4,
      questions: [
        { fr: "Je suis japonais(e).", answers: ["わたしは日本人です。", "わたしはにほんじんです。"] },
        { fr: "Mon ami est professeur.", answers: ["ともだちはせんせいです。"] },
        { fr: "C'est un chat ?", answers: ["これはねこですか。"] },
        { fr: "Ça, c'est un livre.", answers: ["それはほんです。"] },
        { fr: "Tu es étudiant(e) ?", answers: ["あなたはがくせいですか。"] },
        {
          fr: "Oui, c'est un chien.",
          answers: ["はい、いぬです。", "はい、これはいぬです。", "はい、それはいぬです。"],
        },
      ],
    },
    number: 4,
    title: "Se présenter : AはBです",
    minutes: 8,
    summary: "La phrase la plus utile du japonais : « A est B ».",
    sections: [
      {
        title: "La structure",
        tip: "は se prononce « wa » quand c'est une particule, mais reste « ha » dans un mot : はな (hana, fleur).",
        paragraphs: [
          "AはBです veut dire « A est B ». は se prononce « wa » quand il sert de particule : il annonce le sujet dont on parle. です termine la phrase de façon polie.",
          "Le japonais n'a ni article (le, un) ni pluriel à marquer : 学生 veut dire « étudiant », « un étudiant » ou « des étudiants » selon le contexte.",
        ],
        examples: [
          {
            ja: "わたしは学生です。",
            reading: "わたしはがくせいです。",
            romaji: "watashi wa gakusei desu.",
            fr: "Je suis étudiant(e).",
          },
          {
            ja: "わたしはフランス人です。",
            reading: "わたしはフランスじんです。",
            romaji: "watashi wa furansujin desu.",
            fr: "Je suis français(e).",
          },
        ],
      },
      {
        title: "Les phrases de présentation",
        tip: "On évite あなた avec quelqu'un qu'on connaît : on l'appelle par son nom suivi de さん (田中さん).",
        paragraphs: [
          "はじめまして (« enchanté ») ouvre une première rencontre, et よろしくおねがいします la conclut : quelque chose comme « je compte sur vous, ravi de faire votre connaissance ».",
          "Pour poser une question, il suffit d'ajouter か à la fin : 学生ですか。 « Êtes-vous étudiant ? ».",
        ],
        examples: [
          { ja: "はじめまして。レアです。", romaji: "hajimemashite. Rea desu.", fr: "Enchantée. Je suis Léa." },
          { ja: "よろしくおねがいします。", romaji: "yoroshiku onegaishimasu.", fr: "Ravie de faire ta connaissance." },
          { ja: "学生ですか。", reading: "がくせいですか。", romaji: "gakusei desu ka.", fr: "Tu es étudiant(e) ?" },
        ],
      },
    ],
    vocabulary: [
      { ja: "わたし", fr: "je, moi" },
      { ja: "あなた", fr: "tu, toi (à éviter avec un inconnu)" },
      { ja: "がくせい", fr: "étudiant(e)" },
      { ja: "せんせい", fr: "professeur" },
      { ja: "ともだち", fr: "ami(e)" },
      { ja: "日本人", reading: "にほんじん", fr: "Japonais(e)" },
      { ja: "フランス人", reading: "フランスじん", fr: "Français(e)" },
      { ja: "これ", fr: "ceci, ça (près de moi)" },
      { ja: "それ", fr: "cela, ça (près de toi)" },
      { ja: "ほん", fr: "livre" },
      { ja: "ねこ", fr: "chat" },
      { ja: "いぬ", fr: "chien" },
      { ja: "はい", fr: "oui" },
      { ja: "いいえ", fr: "non" },
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Je suis étudiant(e).",
          answer: "わたしはがくせいです。",
          wrong: ["わたしはせんせいです。", "わたしをがくせいです。", "わたしはがくせいですか。"],
        },
        {
          fr: "Je suis professeur.",
          answer: "わたしはせんせいです。",
          wrong: ["わたしはがくせいです。", "あなたはせんせいです。", "わたしをせんせいです。"],
        },
        {
          fr: "Je suis français(e).",
          answer: "わたしはフランス人です。",
          wrong: ["わたしは日本人です。", "わたしがフランス人ですか。", "わたしはフランス人ですか。"],
        },
        {
          fr: "Tu es japonais(e) ?",
          answer: "あなたは日本人ですか。",
          wrong: ["あなたは日本人です。", "わたしは日本人ですか。", "あなたを日本人ですか。"],
        },
        {
          fr: "C'est un livre.",
          answer: "これはほんです。",
          wrong: ["これはねこです。", "それはほんですか。", "これをほんです。"],
        },
        {
          fr: "Ça, c'est un chat.",
          answer: "それはねこです。",
          wrong: ["それはいぬです。", "これはねこですか。", "それをねこです。"],
        },
        {
          fr: "C'est un chien ?",
          answer: "これはいぬですか。",
          wrong: ["これはいぬです。", "これはねこですか。", "これをいぬですか。"],
        },
        {
          fr: "Le professeur est japonais.",
          answer: "せんせいは日本人です。",
          wrong: ["せんせいはフランス人です。", "がくせいは日本人です。", "せんせいを日本人です。"],
        },
        {
          fr: "Mon ami est étudiant.",
          answer: "ともだちはがくせいです。",
          wrong: ["ともだちはせんせいです。", "わたしはがくせいです。", "ともだちはがくせいですか。"],
        },
        {
          fr: "Oui, je suis étudiant(e).",
          answer: "はい、がくせいです。",
          wrong: ["いいえ、がくせいです。", "はい、せんせいです。", "はい、がくせいですか。"],
        },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n5-wa-desu", label: "Plus de phrases sur AはBです" },
    keyPoints: [
      "A は B です = « A est B » (は se prononce « wa »).",
      "か à la fin transforme la phrase en question.",
      "はじめまして pour se présenter, よろしくおねがいします pour finir.",
    ],
    goal: 8,
  },
  {
    id: "gouts-envies",
    // Deuxième étape : écrire soi-même des phrases proches de celles du QCM.
    writing: {
      goal: 4,
      questions: [
        { fr: "J'aime les sushis.", answers: ["すしがすきです。"] },
        { fr: "J'aime les films.", answers: ["えいががすきです。"] },
        { fr: "Je veux boire du thé.", answers: ["おちゃをのみたいです。"] },
        { fr: "Je veux regarder un anime.", answers: ["アニメをみたいです。"] },
        { fr: "Tu aimes le Japon ?", answers: ["日本がすきですか。", "にほんがすきですか。"] },
        { fr: "Tu veux boire de l'eau ?", answers: ["みずをのみたいですか。"] },
      ],
    },
    number: 5,
    title: "Ce que tu aimes, ce que tu veux faire",
    minutes: 8,
    summary: "～が好きです (j'aime…) et ～たいです (je veux faire…).",
    sections: [
      {
        title: "J'aime : ～が好きです",
        tip: "好き n'est pas un verbe mais un adjectif en な : au négatif, on dit 好きじゃないです.",
        paragraphs: [
          "Pour dire que tu aimes quelque chose, on met la chose aimée devant が, puis 好きです (suki desu). Attention, c'est bien が et pas を.",
          "Pour dire que tu n'aimes pas, 好きです devient 好きじゃないです. Pour poser la question : いぬがすきですか (tu aimes les chiens ?).",
        ],
        examples: [
          {
            ja: "アニメが好きです。",
            reading: "アニメがすきです。",
            romaji: "anime ga suki desu.",
            fr: "J'aime les anime.",
          },
          {
            ja: "ねこが好きです。",
            reading: "ねこがすきです。",
            romaji: "neko ga suki desu.",
            fr: "J'aime les chats.",
          },
        ],
      },
      {
        title: "Je veux faire : ～たいです",
        tip: "たいです se conjugue comme un adjectif en い : 食べたくないです (je ne veux pas manger).",
        paragraphs: [
          "On prend le verbe à la forme en ます, on enlève ます et on ajoute たいです : 食べます (manger) devient 食べたいです (je veux manger).",
          "たい parle de ta propre envie. Au négatif, たい devient たくない : いきたくないです (je ne veux pas y aller).",
        ],
        examples: [
          {
            ja: "日本に行きたいです。",
            reading: "にほんにいきたいです。",
            romaji: "nihon ni ikitai desu.",
            fr: "Je veux aller au Japon.",
          },
          {
            ja: "すしを食べたいです。",
            reading: "すしをたべたいです。",
            romaji: "sushi o tabetai desu.",
            fr: "Je veux manger des sushis.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "すき", fr: "aimer (すきです : j'aime)" },
      { ja: "たべます", fr: "manger" },
      { ja: "のみます", fr: "boire" },
      { ja: "いきます", fr: "aller" },
      { ja: "みます", fr: "regarder, voir" },
      { ja: "アニメ", fr: "anime" },
      { ja: "えいが", fr: "film" },
      { ja: "すし", fr: "sushi" },
      { ja: "コーヒー", fr: "café" },
      { ja: "おちゃ", fr: "thé" },
      { ja: "みず", fr: "eau" },
      { ja: "日本", reading: "にほん", fr: "le Japon" },
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "J'aime les chats.",
          answer: "ねこがすきです。",
          wrong: ["ねこをすきです。", "いぬがすきです。", "ねこがすきですか。"],
        },
        {
          fr: "J'aime les anime.",
          answer: "アニメがすきです。",
          wrong: ["アニメをすきです。", "アニメがみたいです。", "アニメがすきですか。"],
        },
        {
          fr: "J'aime le café.",
          answer: "コーヒーがすきです。",
          wrong: ["コーヒーをのみたいです。", "おちゃがすきです。", "コーヒーをすきです。"],
        },
        {
          fr: "Tu aimes les chiens ?",
          answer: "いぬがすきですか。",
          wrong: ["いぬがすきです。", "いぬをみたいですか。", "いぬをすきですか。"],
        },
        {
          fr: "Je veux manger des sushis.",
          answer: "すしをたべたいです。",
          wrong: ["すしがすきです。", "すしをのみたいです。", "すしをたべます。"],
        },
        {
          fr: "Je veux boire un café.",
          answer: "コーヒーをのみたいです。",
          wrong: ["コーヒーをたべたいです。", "コーヒーがすきです。", "コーヒーをのみます。"],
        },
        {
          fr: "Je veux boire de l'eau.",
          answer: "みずをのみたいです。",
          wrong: ["みずをのみます。", "みずがすきです。", "みずをたべたいです。"],
        },
        {
          fr: "Je veux voir un film.",
          answer: "えいがをみたいです。",
          wrong: ["えいがをたべたいです。", "えいがをみます。", "えいががすきです。"],
        },
        {
          fr: "Je veux aller au Japon.",
          answer: "日本にいきたいです。",
          wrong: ["日本をいきたいです。", "日本がすきです。", "日本にいきます。"],
        },
        {
          fr: "J'aime le thé.",
          answer: "おちゃがすきです。",
          wrong: ["おちゃをすきです。", "おちゃをのみたいです。", "おちゃがすきですか。"],
        },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n5-ga-suki", label: "Plus de phrases sur ～が好きです" },
    keyPoints: [
      "Ce qu'on aime : A が好きです.",
      "Ce qu'on veut faire : forme en ます sans ます + たいです (食べます → 食べたいです).",
    ],
    goal: 8,
  },
  {
    id: "particules",
    // Deuxième étape : écrire soi-même des phrases proches de celles du QCM.
    writing: {
      goal: 4,
      questions: [
        { fr: "Je bois de l'eau.", answers: ["みずをのみます。"] },
        { fr: "Je vais à la bibliothèque.", answers: ["としょかんにいきます。", "としょかんへいきます。"] },
        {
          fr: "Je rentre à la maison en bus.",
          answers: ["バスでいえにかえります。", "バスでいえへかえります。", "いえにバスでかえります。"],
        },
        { fr: "Je mange du pain au parc.", answers: ["こうえんでパンをたべます。", "パンをこうえんでたべます。"] },
        { fr: "Je lis un livre à la maison.", answers: ["いえでほんをよみます。", "ほんをいえでよみます。"] },
        {
          fr: "Je vais au restaurant en train.",
          answers: [
            "でんしゃでレストランにいきます。",
            "でんしゃでレストランへいきます。",
            "レストランにでんしゃでいきます。",
          ],
        },
      ],
    },
    number: 6,
    title: "Les particules essentielles : を, に, へ, で",
    minutes: 10,
    summary: "De petits mots placés après un nom pour dire son rôle dans la phrase.",
    sections: [
      {
        title: "Le principe",
        tip: "La particule vient toujours après le mot qu'elle marque : がっこうに (à l'école), jamais に がっこう.",
        paragraphs: [
          "En japonais, le verbe arrive à la fin, et chaque nom est suivi d'une particule qui dit son rôle : ce qu'on fait, où on va, où on le fait. Grâce à elles, l'ordre des mots est assez libre.",
        ],
      },
      {
        title: "を, に et へ, で",
        tip: "Le lieu où l'on mange prend [で] (レストランで食べます), le lieu où l'on va prend [に] (レストランに行きます) : ne confonds pas les deux.",
        paragraphs: [
          "を (prononcé « o ») marque ce sur quoi porte l'action : l'objet. に et へ (prononcé « e ») marquent la destination. で marque le lieu où l'action se passe, ou le moyen utilisé.",
        ],
        examples: [
          { ja: "パンを食べます。", reading: "パンをたべます。", romaji: "pan o tabemasu.", fr: "Je mange du pain." },
          {
            ja: "学校に行きます。",
            reading: "がっこうにいきます。",
            romaji: "gakkou ni ikimasu.",
            fr: "Je vais à l'école.",
          },
          {
            ja: "家で本を読みます。",
            reading: "いえでほんをよみます。",
            romaji: "ie de hon o yomimasu.",
            fr: "Je lis un livre à la maison.",
          },
          { ja: "バスで行きます。", reading: "バスでいきます。", romaji: "basu de ikimasu.", fr: "J'y vais en bus." },
        ],
      },
    ],
    vocabulary: [
      { ja: "たべます", fr: "manger" },
      { ja: "のみます", fr: "boire" },
      { ja: "よみます", fr: "lire" },
      { ja: "いきます", fr: "aller" },
      { ja: "かえります", fr: "rentrer (chez soi)" },
      { ja: "パン", fr: "pain" },
      { ja: "ほん", fr: "livre" },
      { ja: "みず", fr: "eau" },
      { ja: "がっこう", fr: "école" },
      { ja: "いえ", fr: "maison" },
      { ja: "こうえん", fr: "parc" },
      { ja: "としょかん", fr: "bibliothèque" },
      { ja: "レストラン", fr: "restaurant" },
      { ja: "バス", fr: "bus" },
      { ja: "でんしゃ", fr: "train" },
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Je mange du pain.",
          answer: "パンをたべます。",
          wrong: ["パンでたべます。", "パンにたべます。", "パンへたべます。"],
        },
        {
          fr: "Je lis un livre.",
          answer: "ほんをよみます。",
          wrong: ["ほんによみます。", "ほんでよみます。", "ほんへよみます。"],
        },
        {
          fr: "Je vais à l'école.",
          answer: "がっこうにいきます。",
          wrong: ["がっこうをいきます。", "がっこうでいきます。", "がっこうがいきます。"],
        },
        {
          fr: "Je rentre à la maison.",
          answer: "いえにかえります。",
          wrong: ["いえをかえります。", "いえでかえります。", "いえがかえります。"],
        },
        {
          fr: "Je vais au parc.",
          answer: "こうえんへいきます。",
          wrong: ["こうえんをいきます。", "こうえんでいきます。", "こうえんがいきます。"],
        },
        {
          fr: "Je mange au restaurant.",
          answer: "レストランでたべます。",
          wrong: ["レストランをたべます。", "レストランにたべます。", "レストランへたべます。"],
        },
        {
          fr: "J'y vais en bus.",
          answer: "バスでいきます。",
          wrong: ["バスをいきます。", "バスはいきます。", "バスにいきます。"],
        },
        {
          fr: "Je lis un livre à la bibliothèque.",
          answer: "としょかんでほんをよみます。",
          wrong: ["としょかんにほんをよみます。", "としょかんでほんによみます。", "としょかんをほんでよみます。"],
        },
        {
          fr: "Je bois de l'eau à l'école.",
          answer: "がっこうでみずをのみます。",
          wrong: ["がっこうにみずをのみます。", "がっこうでみずにのみます。", "がっこうをみずでのみます。"],
        },
        {
          fr: "Je vais à l'école en train.",
          answer: "でんしゃでがっこうにいきます。",
          wrong: ["でんしゃをがっこうにいきます。", "でんしゃでがっこうをいきます。", "でんしゃにがっこうでいきます。"],
        },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n5-wo", label: "Plus de phrases sur les particules" },
    keyPoints: [
      "を marque l'objet (パンを食べます), に et へ la destination (学校に行きます).",
      "で marque le lieu de l'action ou le moyen (バスで行きます).",
      "La particule se place juste après le mot qu'elle concerne.",
    ],
    goal: 8,
  },
  {
    id: "verbes-masu",
    // Deuxième étape : écrire soi-même des phrases proches de celles du QCM.
    writing: {
      goal: 4,
      questions: [
        { fr: "Je lis.", answers: ["よみます。"] },
        { fr: "Je n'écris pas.", answers: ["かきません。"] },
        { fr: "Je me suis levé(e).", answers: ["おきました。"] },
        { fr: "Je n'ai pas dormi.", answers: ["ねませんでした。"] },
        { fr: "Hier, j'ai lu un livre.", answers: ["きのうほんをよみました。", "きのう、ほんをよみました。"] },
        {
          fr: "Demain, je ne vais pas à l'école.",
          answers: ["あしたはがっこうにいきません。", "あしたがっこうにいきません。", "あした、がっこうにいきません。"],
        },
      ],
    },
    number: 7,
    title: "Les verbes en ます : présent, négatif, passé",
    minutes: 10,
    summary: "La forme polie des verbes, celle qu'on utilise avec des inconnus.",
    sections: [
      {
        title: "Quatre terminaisons à connaître",
        tip: "Au passé négatif, on ajoute でした à ません : 食べませんでした, et non 食べましたません.",
        paragraphs: [
          "À la forme polie, un verbe se termine par ます au présent (et au futur : le japonais ne les distingue pas), ません au négatif, ました au passé et ませんでした au passé négatif.",
        ],
        examples: [
          { ja: "食べます", reading: "たべます", fr: "je mange / je mangerai" },
          { ja: "食べません", reading: "たべません", fr: "je ne mange pas" },
          { ja: "食べました", reading: "たべました", fr: "j'ai mangé" },
          { ja: "食べませんでした", reading: "たべませんでした", fr: "je n'ai pas mangé" },
        ],
      },
      {
        title: "Pas de sujet obligatoire",
        tip: "Répéter わたしは à chaque phrase sonne peu naturel : une fois le sujet connu, on le laisse tomber.",
        paragraphs: [
          "Quand on comprend de qui on parle, on ne dit pas le sujet : 行きます peut vouloir dire « je vais », « il va » ou « nous allons ». C'est le contexte qui décide.",
        ],
      },
    ],
    vocabulary: [
      { ja: "たべます", fr: "manger" },
      { ja: "のみます", fr: "boire" },
      { ja: "いきます", fr: "aller" },
      { ja: "みます", fr: "regarder" },
      { ja: "よみます", fr: "lire" },
      { ja: "かきます", fr: "écrire" },
      { ja: "ねます", fr: "dormir, se coucher" },
      { ja: "おきます", fr: "se lever" },
      { ja: "きのう", fr: "hier" },
      { ja: "きょう", fr: "aujourd'hui" },
      { ja: "あした", fr: "demain" },
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        { fr: "Je mange.", answer: "たべます。", wrong: ["たべません。", "たべました。", "たべませんでした。"] },
        { fr: "Je ne bois pas.", answer: "のみません。", wrong: ["のみます。", "のみませんでした。", "のみました。"] },
        { fr: "Je suis allé(e).", answer: "いきました。", wrong: ["いきます。", "いきませんでした。", "いきません。"] },
        { fr: "Je n'ai pas regardé.", answer: "みませんでした。", wrong: ["みません。", "みました。", "みます。"] },
        { fr: "J'écris.", answer: "かきます。", wrong: ["かきません。", "かきました。", "かきませんでした。"] },
        { fr: "Je n'ai pas lu.", answer: "よみませんでした。", wrong: ["よみました。", "よみません。", "よみます。"] },
        { fr: "Je me couche.", answer: "ねます。", wrong: ["おきます。", "ねません。", "ねました。"] },
        {
          fr: "Hier, j'ai mangé du pain.",
          answer: "きのうパンをたべました。",
          wrong: ["きのうパンをたべます。", "きのうパンをたべませんでした。", "きのうパンをたべません。"],
        },
        {
          fr: "Demain, je vais à l'école.",
          answer: "あしたがっこうにいきます。",
          wrong: ["あしたがっこうにいきました。", "あしたがっこうにいきません。", "あしたがっこうにいきませんでした。"],
        },
        {
          fr: "Aujourd'hui, je ne bois pas de café.",
          answer: "きょうはコーヒーをのみません。",
          wrong: [
            "きょうはコーヒーをのみます。",
            "きょうはコーヒーをのみませんでした。",
            "きょうはコーヒーをのみました。",
          ],
        },
      ],
    },
    morePractice: { href: "/exercices/conjugaison?forme=n5-masu", label: "Plus d'exercices sur la forme en ます" },
    keyPoints: [
      "ます présent, ません négatif, ました passé, ませんでした passé négatif.",
      "Le verbe se place toujours à la fin de la phrase.",
    ],
    goal: 8,
  },
  {
    id: "adjectifs",
    // Deuxième étape : écrire soi-même des phrases proches de celles du QCM.
    writing: {
      goal: 4,
      questions: [
        { fr: "C'est bon marché.", answers: ["やすいです。"] },
        { fr: "Ce n'est pas petit.", answers: ["ちいさくないです。"] },
        { fr: "C'était cher.", answers: ["たかかったです。"] },
        { fr: "Ce n'est pas bien.", answers: ["よくないです。"] },
        { fr: "C'était calme.", answers: ["しずかでした。"] },
        { fr: "Ce livre est joli.", answers: ["このほんはきれいです。"] },
      ],
    },
    number: 8,
    title: "Les adjectifs en い et en な",
    minutes: 8,
    summary: "Deux familles d'adjectifs, qui ne se conjuguent pas de la même façon.",
    sections: [
      {
        title: "Les adjectifs en い",
        tip: "Pas de でした après un adjectif en い : 高かったです, jamais 高いでした.",
        paragraphs: [
          "Ils finissent par い (高い, cher ; おいしい, bon) et se conjuguent eux-mêmes : on remplace le い final par くない pour le négatif et par かった pour le passé.",
          "Exception à retenir : いい (bien) devient よくない et よかった.",
        ],
        examples: [
          { ja: "高いです", reading: "たかいです", romaji: "takai desu", fr: "c'est cher" },
          { ja: "高くないです", reading: "たかくないです", romaji: "takakunai desu", fr: "ce n'est pas cher" },
          { ja: "高かったです", reading: "たかかったです", romaji: "takakatta desu", fr: "c'était cher" },
        ],
      },
      {
        title: "Les adjectifs en な",
        tip: "きれい finit par い mais c'est un adjectif en な : きれいじゃないです, jamais きれくないです.",
        paragraphs: [
          "Ils prennent な devant un nom (静かな町, une ville calme) et se conjuguent comme un nom, avec です : じゃないです au négatif, でした au passé.",
          "Pour relier deux adjectifs en な, on emploie で : しずかできれいです (c'est calme et joli).",
        ],
        examples: [
          { ja: "静かです", reading: "しずかです", romaji: "shizuka desu", fr: "c'est calme" },
          {
            ja: "静かじゃないです",
            reading: "しずかじゃないです",
            romaji: "shizuka ja nai desu",
            fr: "ce n'est pas calme",
          },
          { ja: "静かでした", reading: "しずかでした", romaji: "shizuka deshita", fr: "c'était calme" },
        ],
      },
    ],
    vocabulary: [
      { ja: "たかい", fr: "cher, haut" },
      { ja: "やすい", fr: "bon marché" },
      { ja: "おいしい", fr: "bon (au goût)" },
      { ja: "おおきい", fr: "grand" },
      { ja: "ちいさい", fr: "petit" },
      { ja: "いい", fr: "bien, bon (よくない, よかった)" },
      { ja: "しずか", fr: "calme (adjectif en な)" },
      { ja: "きれい", fr: "joli, propre (adjectif en な, malgré son い)" },
      { ja: "げんき", fr: "en forme (adjectif en な)" },
      { ja: "この", fr: "ce, cette (+ nom)" },
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "C'est cher.",
          answer: "たかいです。",
          wrong: ["たかくないです。", "たかかったです。", "たかいでした。"],
        },
        {
          fr: "Ce n'est pas cher.",
          answer: "たかくないです。",
          wrong: ["たかいじゃないです。", "たかかったです。", "たかくなかったです。"],
        },
        {
          fr: "C'était bon (délicieux).",
          answer: "おいしかったです。",
          wrong: ["おいしいでした。", "おいしくないです。", "おいしいです。"],
        },
        {
          fr: "Ce n'était pas grand.",
          answer: "おおきくなかったです。",
          wrong: ["おおきくないです。", "おおきいじゃなかったです。", "おおきかったです。"],
        },
        { fr: "C'était bien.", answer: "よかったです。", wrong: ["いかったです。", "いいでした。", "いいです。"] },
        { fr: "C'est calme.", answer: "しずかです。", wrong: ["しずかいです。", "しずかでした。", "しずかなです。"] },
        {
          fr: "Ce n'est pas calme.",
          answer: "しずかじゃないです。",
          wrong: ["しずかくないです。", "しずかです。", "しずかじゃなかったです。"],
        },
        {
          fr: "C'était joli.",
          answer: "きれいでした。",
          wrong: ["きれかったです。", "きれいです。", "きれいかったです。"],
        },
        {
          fr: "Je suis en forme.",
          answer: "げんきです。",
          wrong: ["げんきいです。", "げんきでした。", "げんきじゃないです。"],
        },
        {
          fr: "Ce chat est petit.",
          answer: "このねこはちいさいです。",
          wrong: ["このねこはおおきいです。", "このねこはちいさかったです。", "このねこはちいさいでした。"],
        },
      ],
    },
    morePractice: { href: "/exercices/conjugaison?forme=n5-i-adjective", label: "Plus d'exercices sur les adjectifs" },
    keyPoints: [
      "Adjectif en い : 高い → 高くない (négatif), 高かった (passé).",
      "Adjectif en な : 静か → 静かじゃない, 静かでした.",
      "Piège : いい devient よくない et よかった.",
    ],
    goal: 8,
  },
  {
    id: "premiers-kanji",
    number: 9,
    title: "Les 20 premiers kanji",
    minutes: 10,
    summary: "Les chiffres, les jours de la semaine et « personne » : les kanji les plus fréquents.",
    sections: [
      {
        title: "Un kanji, un sens",
        tip: "Un même kanji change de lecture selon le mot : 日 se lit に dans 日本 et ひ quand il est seul (le jour, le soleil).",
        paragraphs: [
          "Un kanji porte un sens, et souvent plusieurs lectures : une lecture d'origine chinoise (on'yomi, notée en katakana dans les dictionnaires) et une lecture japonaise (kun'yomi, en hiragana). Pas de panique : on les apprend mot par mot, pas en liste.",
        ],
      },
      {
        title: "Les chiffres",
        tip: "Pas de « un » devant cent et mille : 百 (hyaku), 千 (sen). Mais dix mille se dit 一万 (ichiman).",
        paragraphs: [
          "Les chiffres de un à dix, puis cent et mille, se combinent comme des briques : 二十 = deux-dix = vingt.",
          "Au-delà de dix, on combine : 十一 = dix-un = onze, 三十五 = trois-dix-cinq = trente-cinq. Quatre se dit souvent よん et sept なな, plus faciles à distinguer à l'oral.",
        ],
        examples: [
          { ja: "一 二 三 四 五", reading: "いち に さん よん ご", fr: "1 2 3 4 5" },
          { ja: "六 七 八 九 十", reading: "ろく なな はち きゅう じゅう", fr: "6 7 8 9 10" },
          { ja: "百 千", reading: "ひゃく せん", fr: "100, 1 000" },
        ],
      },
      {
        title: "Les jours de la semaine",
        tip: "曜日 est indispensable : 月 seul veut dire « lune » ou « mois », 月曜日 veut dire « lundi ».",
        paragraphs: [
          "Chaque jour porte le nom d'un élément : 月 lune (lundi), 火 feu (mardi), 水 eau (mercredi), 木 arbre (jeudi), 金 or (vendredi), 土 terre (samedi), 日 soleil (dimanche). On ajoute 曜日 : 月曜日 = lundi.",
          "Et 人 veut dire « personne » : フランス人, un(e) Français(e).",
        ],
        examples: [
          { ja: "月曜日", reading: "げつようび", fr: "lundi" },
          { ja: "日曜日", reading: "にちようび", fr: "dimanche" },
        ],
      },
    ],
    // Les 20 kanji de la leçon (fenêtre : sens, lectures, tracé, mots d'exemple).
    kanji: [
      "一",
      "二",
      "三",
      "四",
      "五",
      "六",
      "七",
      "八",
      "九",
      "十",
      "百",
      "千",
      "日",
      "月",
      "火",
      "水",
      "木",
      "金",
      "土",
      "人",
    ],
    // QCM écrit à la main (comme les autres leçons) : sans compte et sans
    // Claude, la leçon reste jouable dans le parcours gratuit.
    exercise: {
      kind: "lesson-qcm",
      questions: [
        { fr: "trois", answer: "三", wrong: ["二", "四", "川"] },
        { fr: "huit", answer: "八", wrong: ["人", "六", "入"] },
        { fr: "dix", answer: "十", wrong: ["千", "七", "土"] },
        { fr: "vingt", answer: "二十", wrong: ["十二", "二千", "二百"] },
        { fr: "onze", answer: "十一", wrong: ["一十", "十二", "千一"] },
        { fr: "trente-cinq", answer: "三十五", wrong: ["五十三", "三五", "三百五"] },
        { fr: "cent", answer: "百", wrong: ["一百", "千", "白"] },
        { fr: "mille", answer: "千", wrong: ["一千", "百", "十"] },
        { fr: "lundi", answer: "月曜日", wrong: ["日曜日", "月", "火曜日"] },
        { fr: "mardi", answer: "火曜日", wrong: ["水曜日", "火", "木曜日"] },
        { fr: "mercredi", answer: "水曜日", wrong: ["木曜日", "水", "火曜日"] },
        { fr: "vendredi", answer: "金曜日", wrong: ["土曜日", "金", "木曜日"] },
        { fr: "dimanche", answer: "日曜日", wrong: ["月曜日", "日本", "日曜"] },
        {
          fr: "Je suis français(e).",
          answer: "わたしはフランス人です。",
          wrong: ["わたしはフランス入です。", "わたしはフランス日です。", "わたしは人フランスです。"],
        },
      ],
    },
    writing: {
      goal: 4,
      questions: [
        { fr: "lundi", answers: ["月曜日", "げつようび"] },
        { fr: "dimanche", answers: ["日曜日", "にちようび"] },
        { fr: "dix", answers: ["十", "じゅう"] },
        { fr: "cent", answers: ["百", "ひゃく"] },
        { fr: "sept", answers: ["七", "なな", "しち"] },
        {
          fr: "Je suis japonais(e).",
          answers: ["わたしは日本人です。", "わたしはにほんじんです。", "日本人です。", "にほんじんです。"],
        },
      ],
    },
    keyPoints: [
      "Un kanji a un sens et souvent plusieurs lectures.",
      "Les jours de la semaine : élément + 曜日 (月曜日 = lundi).",
      "人 après un pays donne la nationalité : フランス人.",
    ],
    goal: 10,
  },
  {
    id: "bilan",
    number: 10,
    title: "Bilan : ton premier texte",
    minutes: 8,
    summary: "Un petit texte qui réutilise tout le parcours, avec la lecture au-dessus des kanji.",
    sections: [
      {
        title: "Tu sais déjà lire ça",
        paragraphs: [
          "Voici un court texte écrit uniquement avec ce que tu as vu : AはBです, les particules, les verbes en ます, un adjectif et des kanji du parcours. Touche un mot pour voir son sens, écoute la phrase, puis essaie de tout comprendre avant de regarder la traduction.",
        ],
      },
    ],
    exercise: {
      kind: "reading",
      text: "はじめまして。わたしはレアです。フランス人です。アニメが好きです。日曜日にともだちとえいがを見ました。とてもおもしろかったです。らいねん、日本に行きたいです。",
      translation:
        "Enchantée. Je suis Léa. Je suis française. J'aime les anime. Dimanche, j'ai vu un film avec des amis. C'était très intéressant. L'année prochaine, je veux aller au Japon.",
      questions: [
        { fr: "Comment s'appelle la personne qui écrit ?", answer: "Léa", wrong: ["Yuki", "Emma", "Sakura"] },
        { fr: "Quelle est sa nationalité ?", answer: "Française", wrong: ["Japonaise", "Anglaise", "Chinoise"] },
        {
          fr: "Qu'a-t-elle fait dimanche ?",
          answer: "Elle a vu un film avec des amis.",
          wrong: [
            "Elle a mangé des sushis avec des amis.",
            "Elle a lu un livre à la maison.",
            "Elle est allée au Japon.",
          ],
        },
        {
          fr: "Comment était le film ?",
          answer: "Très intéressant",
          wrong: ["Un peu ennuyeux", "Trop long", "Très triste"],
        },
        {
          fr: "Que veut-elle faire l'année prochaine ?",
          answer: "Aller au Japon",
          wrong: ["Apprendre le chinois", "Voir un film", "Aller en France"],
        },
      ],
    },
    keyPoints: [
      "Tu sais lire une présentation, des goûts, un souvenir et une envie.",
      "La suite : colle de vraies répliques dans l'analyse et révise tes mots chaque jour.",
    ],
    goal: 4,
  },
];

export function findLesson(id: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === id);
}

export const LESSON_IDS = new Set(LESSONS.map((lesson) => lesson.id));

// Romaji d'un exemple ou d'un mot : celui écrit à la main, sinon converti
// depuis la lecture en kana (suffisant pour un mot seul).
export function romajiOf(example: LessonExample): string {
  return example.romaji ?? toRomaji(example.reading ?? example.ja);
}
