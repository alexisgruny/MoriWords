import type { Lesson } from "@/lib/course/lessons";

// Cours N3, partie 1 « Nuancer ses propos » : certitude (はず, わけ),
// apparences (ようだ, らしい, っぽい), citations (って, という), négations
// nuancées (わけではない, とは限らない). Kanji : voir n3-kanji.ts.
export const N3_NUANCER_LESSONS: Omit<Lesson, "number" | "kanji">[] = [
  {
    id: "n3-certitude",
    title: "Certitude et logique : はず, わけ, に違いない",
    minutes: 18,
    summary: "Dire ce qui devrait être vrai, tirer une conclusion logique, et exprimer une conviction forte.",
    sections: [
      {
        title: "Normalement : はずだ",
        formula: "Forme familière + [はずです]　（nom + [のはず]、な + [なはず]）",
        paragraphs: [
          "[はず] exprime ce qui **devrait** être vrai, d'après une raison logique (un horaire, une promesse) : 彼はもう着いた[はずです] (il devrait déjà être arrivé).",
          "Négatif fort : [はずがない] = « c'est impossible ». [はずなのに] : « ça devrait, et pourtant… ».",
        ],
        examples: [
          {
            ja: "会議は三時に始まる[はずです]。",
            reading: "かいぎはさんじにはじまる[はずです]。",
            romaji: "Kaigi wa sanji ni hajimaru [hazu desu].",
            fr: "La réunion doit normalement commencer à 15 h.",
          },
          {
            ja: "彼が嘘をつく[はずがない]。",
            reading: "かれがうそをつく[はずがない]。",
            romaji: "Kare ga uso o tsuku [hazu ga nai].",
            fr: "Il est impossible qu'il mente.",
          },
          {
            ja: "鍵はかばんの中にある[はずなのに]、見つからない。",
            reading: "かぎはかばんのなかにある[はずなのに]、みつからない。",
            romaji: "Kagi wa kaban no naka ni aru [hazu na noni], mitsukaranai.",
            fr: "Les clés devraient être dans le sac, et pourtant je ne les trouve pas.",
          },
        ],
        tip: "はず repose sur une **raison** (horaire, promesse…), pas sur une impression : pour une impression, on emploie ようだ.",
      },
      {
        title: "C'est donc pour ça : わけだ",
        formula: "Forme familière + [わけです]　／　[わけがない] (impossible)",
        paragraphs: [
          "[わけです] tire une **conclusion** logique de ce qu'on vient d'apprendre : « c'est donc pour ça que… ».",
          "[わけがない] = « il n'y a aucune raison que… », très proche de はずがない, mais plus subjectif.",
        ],
        examples: [
          {
            ja: "毎日練習しているから、上手な[わけです]。",
            reading: "まいにちれんしゅうしているから、じょうずな[わけです]。",
            romaji: "Mainichi renshuu shite iru kara, jouzu na [wake desu].",
            fr: "Il s'entraîne tous les jours : pas étonnant qu'il soit doué.",
          },
          {
            ja: "こんな難しい問題、わかる[わけがない]。",
            reading: "こんなむずかしいもんだい、わかる[わけがない]。",
            romaji: "Konna muzukashii mondai, wakaru [wake ga nai].",
            fr: "Un problème aussi difficile, impossible de le comprendre.",
          },
          {
            ja: "彼は毎日図書館にいるから、成績がいい[わけです]。",
            reading: "かれはまいにちとしょかんにいるから、せいせきがいい[わけです]。",
            romaji: "Kare wa mainichi toshokan ni iru kara, seiseki ga ii [wake desu].",
            fr: "Il est tous les jours à la bibliothèque : c'est pour ça qu'il a de bonnes notes.",
          },
        ],
        tip: "Avec un nom ou un adjectif en な : [なわけ] (上手なわけ, 休みなわけ).",
      },
      {
        title: "Sans aucun doute : に違いない",
        tip: "Avec un nom ou un adjectif en な, pas de だ : 先生[に違いない], jamais 先生だに違いない.",
        formula: "Forme familière + [に違いない]　（nom ou な : sans だ）",
        paragraphs: [
          "[に違いない] : une **conviction** forte, plus sûre que でしょう : あの人は先生[に違いない].",
          "C'est plutôt écrit ; à l'oral, on dit souvent きっと～と思う.",
          "はずだ s'appuie sur une logique ou une information ; に違いない exprime une intuition forte, presque une certitude.",
        ],
        examples: [
          {
            ja: "電気がついているから、家にいる[に違いない]。",
            reading: "でんきがついているから、いえにいる[にちがいない]。",
            romaji: "Denki ga tsuite iru kara, ie ni iru [ni chigainai].",
            fr: "La lumière est allumée : il est sûrement chez lui.",
          },
          {
            ja: "この絵は有名な画家の作品[に違いない]。",
            reading: "このえはゆうめいながかのさくひん[にちがいない]。",
            romaji: "Kono e wa yuumei na gaka no sakuhin [ni chigainai].",
            fr: "Ce tableau est sans aucun doute l'œuvre d'un peintre célèbre.",
          },
          {
            ja: "顔が赤いから、熱がある[に違いない]。",
            reading: "かおがあかいから、ねつがある[にちがいない]。",
            romaji: "Kao ga akai kara, netsu ga aru [ni chigainai].",
            fr: "Il a le visage rouge : il a sûrement de la fièvre.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "嘘", reading: "うそ", fr: "mensonge" },
      { ja: "鍵", reading: "かぎ", fr: "clé" },
      { ja: "理由", reading: "りゆう", fr: "raison" },
      { ja: "当然", reading: "とうぜん", fr: "évidemment, naturel" },
      { ja: "信じる", reading: "しんじる", fr: "croire" },
      { ja: "結果", reading: "けっか", fr: "résultat" },
      { ja: "確か", reading: "たしか", fr: "sûr, il me semble que" },
      { ja: "作品", reading: "さくひん", fr: "œuvre" },
    ],
    keyPoints: [
      "Normalement (raison logique) : [はず] ; impossible : [はずがない].",
      "C'est donc pour ça : [わけです] ; aucune raison que : [わけがない].",
      "Conviction forte : [に違いない] (sans だ).",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "La réunion doit normalement commencer à 15 h.",
          answer: "会議は三時に始まるはずです。",
          wrong: [
            "会議は三時に始まるわけがないです。",
            "会議は三時に始まるはずがないです。",
            "会議は三時に始まるはずでした。",
          ],
        },
        {
          fr: "Il est impossible qu'il mente.",
          answer: "彼が嘘をつくはずがない。",
          wrong: ["彼が嘘をつくはずだ。", "彼が嘘をつかないはずがある。", "彼が嘘をつくわけだ。"],
        },
        {
          fr: "Il a vécu dix ans au Japon : pas étonnant qu'il parle bien.",
          answer: "十年日本に住んでいたから、上手なわけです。",
          wrong: [
            "十年日本に住んでいたから、上手のわけです。",
            "十年日本に住んでいたから、上手なはずがない。",
            "十年日本に住んでいたから、上手なわけではないです。",
          ],
        },
        {
          fr: "La lumière est allumée : il est sûrement là.",
          answer: "電気がついているから、いるに違いない。",
          wrong: [
            "電気がついているから、いるわけがない。",
            "電気がついているから、いるだに違いない。",
            "電気がついているから、いるのに違いない。",
          ],
        },
        {
          fr: "Normalement, il n'est pas libre aujourd'hui.",
          answer: "今日は暇じゃないはずです。",
          wrong: ["今日は暇じゃないはずがない。", "今日は暇じゃないのはずです。", "今日は暇なはずです。"],
        },
        {
          fr: "Impossible que ce soit vrai.",
          answer: "本当のはずがない。",
          wrong: ["本当なはずがない。", "本当はずがない。", "本当のはずだ。"],
        },
        {
          fr: "Il devrait être chez lui.",
          answer: "彼は家にいるはずです。",
          wrong: ["彼は家にいたはずがないです。", "彼は家にいるわけがないです。", "彼は家にいるのはずです。"],
        },
        {
          fr: "Un tel problème, impossible de le comprendre.",
          answer: "こんな問題、わかるわけがない。",
          wrong: ["こんな問題、わかるわけだ。", "こんな問題、わかったわけがある。", "こんな問題、わかるはずだ。"],
        },
        {
          fr: "C'est sans aucun doute un professeur.",
          answer: "あの人は先生に違いない。",
          wrong: ["あの人は先生だに違いない。", "あの人は先生のに違いない。", "あの人は先生に違いがない。"],
        },
        {
          fr: "La fenêtre est ouverte : c'est donc pour ça qu'il fait froid.",
          answer: "窓が開いているから、寒いわけです。",
          wrong: [
            "窓が開いているから、寒いなわけです。",
            "窓が開いているから、寒いはずがないです。",
            "窓が開いているから、寒いのわけです。",
          ],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "Il devrait venir.", answers: ["来るはずです。", "くるはずです。"] },
        {
          fr: "C'est impossible.",
          answers: ["そんなはずがない。", "そんなはずはない。", "そんなわけがない。", "そんなわけはない。"],
        },
        {
          fr: "Pas étonnant qu'il soit doué.",
          answers: ["上手なわけです。", "じょうずなわけです。", "上手なわけだ。", "じょうずなわけだ。"],
        },
        { fr: "Il est sûrement chez lui.", answers: ["家にいるに違いない。", "いえにいるにちがいない。"] },
        { fr: "Normalement, c'est demain.", answers: ["明日のはずです。", "あしたのはずです。"] },
        { fr: "Impossible qu'il mente.", answers: ["嘘をつくはずがない。", "うそをつくはずがない。"] },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n3-hazu-da", label: "Plus de phrases avec ～はずだ" },
  },
  {
    id: "n3-apparence",
    title: "Les apparences : ようだ, みたいだ, らしい, っぽい",
    minutes: 18,
    summary: "Déduire de ce qu'on voit, comparer, rapporter ce qu'on a entendu, et dire « qui tire sur ».",
    sections: [
      {
        title: "Ce que je constate : ようだ et みたいだ",
        formula: "Forme familière + [ようだ] / [みたいだ]　（nom + [のようだ] / [みたいだ]）",
        paragraphs: [
          "[ようだ] (écrit, poli) et [みたいだ] (oral) : une **déduction** à partir de ce qu'on voit, entend ou ressent : 誰もいない[ようです].",
          "Ils servent aussi à **comparer** : 夢[のような]話 (une histoire comme un rêve), 子ども[みたいに]笑う (rire comme un enfant).",
        ],
        examples: [
          {
            ja: "外は雨が降っている[ようです]。",
            reading: "そとはあめがふっている[ようです]。",
            romaji: "Soto wa ame ga futte iru [you desu].",
            fr: "On dirait qu'il pleut dehors.",
          },
          {
            ja: "まるで夢[のような]話ですね。",
            reading: "まるでゆめ[のような]はなしですね。",
            romaji: "Marude yume [no you na] hanashi desu ne.",
            fr: "C'est une histoire comme dans un rêve.",
          },
          {
            ja: "彼は子ども[みたいに]笑った。",
            reading: "かれはこども[みたいに]わらった。",
            romaji: "Kare wa kodomo [mitai ni] waratta.",
            fr: "Il a ri comme un enfant.",
          },
        ],
        tip: "Devant un nom : [ような] / [みたいな] ; devant un verbe : [ように] / [みたいに].",
      },
      {
        title: "Il paraît, ou typique : らしい",
        tip: "らしい s'appuie sur ce qu'on a entendu dire ; pour ce qu'on constate soi-même, on emploie ようだ ou みたいだ.",
        formula: "Forme familière + [らしい] (il paraît)　／　nom + [らしい] (digne de, typique)",
        paragraphs: [
          "Après une phrase, [らしい] rapporte une **information indirecte** : あの店は来月閉まる[らしい] (il paraît que ce magasin ferme).",
          "Après un nom, [らしい] veut dire « **typique de**, digne de » : 春[らしい]天気 (un vrai temps de printemps), 彼[らしくない] (ça ne lui ressemble pas).",
        ],
        examples: [
          {
            ja: "あの店は来月閉まる[らしい]。",
            reading: "あのみせはらいげつしまる[らしい]。",
            romaji: "Ano mise wa raigetsu shimaru [rashii].",
            fr: "Il paraît que ce magasin ferme le mois prochain.",
          },
          {
            ja: "今日は春[らしい]暖かい日ですね。",
            reading: "きょうははる[らしい]あたたかいひですね。",
            romaji: "Kyou wa haru [rashii] atatakai hi desu ne.",
            fr: "Aujourd'hui, c'est une vraie journée douce de printemps.",
          },
          {
            ja: "遅刻するなんて、彼[らしくない]ね。",
            reading: "ちこくするなんて、かれ[らしくない]ね。",
            romaji: "Chikoku suru nante, kare [rashikunai] ne.",
            fr: "Être en retard, ça ne lui ressemble pas.",
          },
        ],
      },
      {
        title: "Qui tire sur… : っぽい",
        formula: "Nom / adjectif sans い / verbe sans ます + [っぽい]",
        paragraphs: [
          "[っぽい] (familier) : « qui tire sur, qui a l'air de » : 子ども[っぽい] (enfantin), 白[っぽい] (blanchâtre), 忘れ[っぽい] (qui oublie facilement).",
          "C'est souvent un peu **négatif** pour les personnes : 子どもっぽい = puéril.",
        ],
        examples: [
          {
            ja: "最近、忘れ[っぽく]なりました。",
            reading: "さいきん、わすれ[っぽく]なりました。",
            romaji: "Saikin, wasure[ppoku] narimashita.",
            fr: "Ces derniers temps, je suis devenu·e tête en l'air.",
          },
          {
            ja: "彼の考え方は子ども[っぽい]。",
            reading: "かれのかんがえかたはこども[っぽい]。",
            romaji: "Kare no kangaekata wa kodomo [ppoi].",
            fr: "Sa façon de penser est puérile.",
          },
          {
            ja: "この料理は少し油[っぽい]。",
            reading: "このりょうりはすこしあぶら[っぽい]。",
            romaji: "Kono ryouri wa sukoshi abura[ppoi].",
            fr: "Ce plat est un peu gras.",
          },
        ],
        tip: "大人らしい (vraiment adulte, un compliment) n'est pas 大人っぽい (qui fait plus adulte qu'il ne l'est).",
      },
    ],
    vocabulary: [
      { ja: "最近", reading: "さいきん", fr: "ces derniers temps" },
      { ja: "引っ越す", reading: "ひっこす", fr: "déménager" },
      { ja: "遅刻", reading: "ちこく", fr: "retard" },
      { ja: "まるで", reading: "まるで", fr: "exactement comme" },
      { ja: "夢", reading: "ゆめ", fr: "rêve" },
      { ja: "笑う", reading: "わらう", fr: "rire, sourire" },
      { ja: "様子", reading: "ようす", fr: "air, aspect, situation" },
      { ja: "大人", reading: "おとな", fr: "adulte" },
    ],
    keyPoints: [
      "Je constate : [ようだ] (poli) / [みたいだ] (oral) ; devant un nom : [ような] / [みたいな].",
      "Il paraît : phrase + [らしい] ; typique de : nom + [らしい].",
      "Qui tire sur (familier) : + [っぽい].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "On dirait qu'il n'y a personne.",
          answer: "誰もいないようです。",
          wrong: ["誰もいないのようです。", "誰もいないようだです。", "誰もいるようです。"],
        },
        {
          fr: "C'est comme un rêve.",
          answer: "夢のようです。",
          wrong: ["夢ようです。", "夢なようです。", "夢のらしいです。"],
        },
        {
          fr: "Il a ri comme un enfant.",
          answer: "子どもみたいに笑った。",
          wrong: ["子どものみたいに笑った。", "子どもみたいな笑った。", "子どもらしいに笑った。"],
        },
        {
          fr: "Il paraît qu'il déménage le mois prochain.",
          answer: "来月引っ越すらしいです。",
          wrong: ["来月引っ越すだらしいです。", "来月引っ越しらしいです。", "来月引っ越したらしいです。"],
        },
        {
          fr: "C'est un vrai temps de printemps.",
          answer: "春らしい天気です。",
          wrong: ["春っぽいな天気です。", "春のらしい天気です。", "春みたい天気です。"],
        },
        {
          fr: "Ça ne lui ressemble pas.",
          answer: "彼らしくないです。",
          wrong: ["彼のらしくないです。", "彼らしいないです。", "彼みたいくないです。"],
        },
        {
          fr: "Je suis devenu·e tête en l'air.",
          answer: "忘れっぽくなりました。",
          wrong: ["忘れるっぽくなりました。", "忘れらしくなりました。", "忘れっぽいなりました。"],
        },
        {
          fr: "Sa façon de penser est puérile.",
          answer: "考え方が子どもっぽい。",
          wrong: ["考え方が子どもっぽいだ。", "考え方が子どもらしいっぽい。", "考え方が子どもぽい。"],
        },
        {
          fr: "Une journée comme un rêve",
          answer: "夢のような一日",
          wrong: ["夢のように一日", "夢ような一日", "夢みたいの一日"],
        },
        {
          fr: "On dirait qu'il pleut dehors.",
          answer: "外は雨が降っているみたいです。",
          wrong: [
            "外は雨が降っているのみたいです。",
            "外は雨が降っているみたいだです。",
            "外は雨が降っているみたいなです。",
          ],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        {
          fr: "On dirait qu'il n'y a personne.",
          answers: [
            "誰もいないようです。",
            "だれもいないようです。",
            "誰もいないみたいです。",
            "だれもいないみたいです。",
          ],
        },
        {
          fr: "C'est comme un rêve.",
          answers: ["夢のようです。", "ゆめのようです。", "夢みたいです。", "ゆめみたいです。"],
        },
        { fr: "Il paraît qu'il déménage.", answers: ["引っ越すらしいです。", "ひっこすらしいです。"] },
        {
          fr: "Ça ne lui ressemble pas.",
          answers: ["彼らしくないです。", "かれらしくないです。", "彼らしくない。", "かれらしくない。"],
        },
        { fr: "Je suis tête en l'air.", answers: ["忘れっぽいです。", "わすれっぽいです。"] },
        { fr: "C'est un vrai temps de printemps.", answers: ["春らしい天気です。", "はるらしいてんきです。"] },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n3-you-da", label: "Plus de phrases avec ～ようだ" },
  },
  {
    id: "n3-citer",
    title: "Citer et nommer : って, という, によると",
    minutes: 15,
    summary: "Rapporter des paroles à l'oral, nommer et définir, et donner la source d'une information.",
    sections: [
      {
        title: "Citer à l'oral : って",
        formula: "Phrase + [って] (= と言う / という / そうだ)",
        paragraphs: [
          "À l'oral, [って] remplace と言う, という ou そうだ : 明日は雨だ[って] (il paraît qu'il pleut demain).",
          "Il sert aussi à reprendre un mot pour le questionner : 「ゆかた」[って]何ですか (c'est quoi, un « yukata » ?).",
        ],
        examples: [
          {
            ja: "明日は雨だ[って]。",
            reading: "あしたはあめだ[って]。",
            romaji: "Ashita wa ame da [tte].",
            fr: "Il paraît qu'il pleut demain (familier).",
          },
          {
            ja: "「ゆかた」[って]何ですか。",
            reading: "「ゆかた」[って]なんですか。",
            romaji: "« Yukata » [tte] nan desu ka.",
            fr: "C'est quoi, un « yukata » ?",
          },
          {
            ja: "彼、すぐ来る[って]言ってたよ。",
            reading: "かれ、すぐくる[って]いってたよ。",
            romaji: "Kare, sugu kuru [tte] itteta yo.",
            fr: "Il a dit qu'il arrivait tout de suite.",
          },
        ],
        tip: "って est **familier** : à l'écrit ou avec un supérieur, on revient à と言っていました ou そうです.",
      },
      {
        title: "Nommer et définir : という",
        formula: "Nom A + [という] + nom B (B appelé A)　／　phrase + [ということ]",
        paragraphs: [
          "[という] relie un nom propre à ce qu'il désigne : 「森」[という]店 (un magasin appelé « Mori »).",
          "[ということ] transforme une phrase entière en nom (« le fait que ») : 明日は休みだ[ということ]を忘れていた.",
        ],
        examples: [
          {
            ja: "「森」[という]名前の店を知っていますか。",
            reading: "「もり」[という]なまえのみせをしっていますか。",
            romaji: "« Mori » [to iu] namae no mise o shitte imasu ka.",
            fr: "Tu connais un magasin qui s'appelle « Mori » ?",
          },
          {
            ja: "明日は休みだ[ということ]を忘れていた。",
            reading: "あしたはやすみだ[ということ]をわすれていた。",
            romaji: "Ashita wa yasumi da [to iu koto] o wasurete ita.",
            fr: "J'avais oublié que demain était un jour de congé.",
          },
          {
            ja: "この言葉はどう[いう]意味ですか。",
            reading: "このことばはどう[いう]いみですか。",
            romaji: "Kono kotoba wa dou [iu] imi desu ka.",
            fr: "Que veut dire ce mot ?",
          },
        ],
        tip: "On écrit という en kana quand il ne s'agit pas de vraies paroles.",
      },
      {
        title: "Selon : によると, によれば",
        formula: "Source + [によると] / [によれば] … + そうです / らしいです",
        paragraphs: [
          "[によると] (ou [によれば]) donne la **source** d'une information ; la phrase finit par そうだ ou らしい : ニュース[によると]、台風が来るそうです.",
          "Pour donner sa propre opinion, on n'emploie pas によると : on dit 私の考えでは (à mon avis).",
        ],
        examples: [
          {
            ja: "ニュース[によると]、明日は雪になる[そうです]。",
            reading: "ニュース[によると]、あしたはゆきになる[そうです]。",
            romaji: "Nyuusu [ni yoru to], ashita wa yuki ni naru [sou desu].",
            fr: "D'après les informations, il va neiger demain.",
          },
          {
            ja: "友達の話[によれば]、あの店は安い[らしい]。",
            reading: "ともだちのはなし[によれば]、あのみせはやすい[らしい]。",
            romaji: "Tomodachi no hanashi [ni yoreba], ano mise wa yasui [rashii].",
            fr: "D'après un ami, ce magasin est bon marché.",
          },
          {
            ja: "天気予報[によると]、今週は暑い日が続く[そうです]。",
            reading: "てんきよほう[によると]、こんしゅうはあついひがつづく[そうです]。",
            romaji: "Tenki yohou [ni yoru to], konshuu wa atsui hi ga tsuzuku [sou desu].",
            fr: "D'après la météo, la chaleur va continuer cette semaine.",
          },
        ],
        tip: "On ne finit pas par と思います : l'information vient d'**ailleurs**, pas de toi.",
      },
    ],
    vocabulary: [
      { ja: "言葉", reading: "ことば", fr: "mot, langage" },
      { ja: "意味", reading: "いみ", fr: "sens" },
      { ja: "情報", reading: "じょうほう", fr: "information" },
      { ja: "内容", reading: "ないよう", fr: "contenu" },
      { ja: "伝える", reading: "つたえる", fr: "transmettre" },
      { ja: "説明", reading: "せつめい", fr: "explication" },
      { ja: "新聞", reading: "しんぶん", fr: "journal" },
      { ja: "表現", reading: "ひょうげん", fr: "expression" },
    ],
    keyPoints: [
      "Citer à l'oral : phrase + [って].",
      "Un nom appelé… : 「A」[という] + nom ; le fait que : [ということ].",
      "Selon : source + [によると] … そうだ / らしい.",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Il paraît qu'il pleut demain (familier).",
          answer: "明日は雨だって。",
          wrong: ["明日は雨だってです。", "明日は雨のって。", "明日は雨なって。"],
        },
        {
          fr: "C'est quoi, le « matcha » ?",
          answer: "「抹茶」って何ですか。",
          wrong: ["「抹茶」とって何ですか。", "「抹茶」って何だですか。", "「抹茶」ったって何ですか。"],
        },
        {
          fr: "Il a dit qu'il arrivait tout de suite (familier).",
          answer: "すぐ来るって言ってたよ。",
          wrong: ["すぐ来るってを言ってたよ。", "すぐ来てって言ってたよ。", "すぐ来るってが言ってたよ。"],
        },
        {
          fr: "Un magasin appelé « Mori »",
          answer: "「森」という店",
          wrong: ["「森」と言った店", "「森」の店という", "「森」っていった店"],
        },
        {
          fr: "J'avais oublié que demain était congé.",
          answer: "明日は休みだということを忘れていた。",
          wrong: [
            "明日は休みだということが忘れていた。",
            "明日は休みということだを忘れていた。",
            "明日は休みだとということを忘れていた。",
          ],
        },
        {
          fr: "Que veut dire ce mot ?",
          answer: "この言葉はどういう意味ですか。",
          wrong: [
            "この言葉はどうな意味ですか。",
            "この言葉は何という意味がですか。",
            "この言葉はどこという意味ですか。",
          ],
        },
        {
          fr: "D'après les informations, il va neiger.",
          answer: "ニュースによると、雪が降るそうです。",
          wrong: [
            "ニュースによると、雪が降ると思います。",
            "ニュースによって、雪が降るそうです。",
            "ニュースによると、雪が降りそうです。",
          ],
        },
        {
          fr: "D'après un ami, ce magasin est bon marché.",
          answer: "友達によれば、あの店は安いらしい。",
          wrong: [
            "友達によれば、あの店は安いと思う。",
            "友達がよれば、あの店は安いらしい。",
            "友達によれば、あの店は安いだらしい。",
          ],
        },
        {
          fr: "Tanaka dit qu'il ne vient pas aujourd'hui (familier).",
          answer: "田中さん、今日来ないって。",
          wrong: ["田中さん、今日来ないってだ。", "田中さん、今日来ないのって。", "田中さん、今日来ないっと。"],
        },
        {
          fr: "Tu connais quelqu'un qui s'appelle Yamada ?",
          answer: "山田という人を知っていますか。",
          wrong: ["山田と言った人を知っていますか。", "山田という人が知っていますか。", "山田という人を知りますか。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "Il paraît qu'il pleut demain (familier).", answers: ["明日は雨だって。", "あしたはあめだって。"] },
        { fr: "C'est quoi, ça ?", answers: ["これって何ですか。", "これってなんですか。"] },
        { fr: "Un magasin appelé Mori", answers: ["森という店", "もりというみせ"] },
        {
          fr: "Que veut dire ce mot ?",
          answers: ["この言葉はどういう意味ですか。", "このことばはどういういみですか。"],
        },
        {
          fr: "D'après les informations, il va pleuvoir.",
          answers: ["ニュースによると、雨が降るそうです。", "ニュースによると、あめがふるそうです。"],
        },
        {
          fr: "Il a dit qu'il venait (familier).",
          answers: ["来るって言ってた。", "くるっていってた。", "来るって言ってたよ。", "くるっていってたよ。"],
        },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n3-ni-yoru-to", label: "Plus de phrases avec ～によると" },
  },
  {
    id: "n3-nier",
    title: "Nier en nuances : わけではない, わけにはいかない, とは限らない",
    minutes: 15,
    summary: "Corriger une conclusion trop rapide, dire qu'on ne peut pas se le permettre, et « pas forcément ».",
    sections: [
      {
        title: "Ce n'est pas que… : わけではない",
        formula: "Forme familière + [わけではない]　（familier : [わけじゃない]）",
        paragraphs: [
          "[わけではない] est une négation **partielle** : on corrige une conclusion trop rapide. 肉が嫌いな[わけではありません] (ce n'est pas que je n'aime pas la viande).",
          "Avec 全部 ou みんな : 全部わかる[わけではない] (je ne comprends pas tout).",
        ],
        examples: [
          {
            ja: "肉が嫌いな[わけではありません]。",
            reading: "にくがきらいな[わけではありません]。",
            romaji: "Niku ga kirai na [wake de wa arimasen].",
            fr: "Ce n'est pas que je n'aime pas la viande.",
          },
          {
            ja: "日本人がみんな寿司が好きな[わけじゃない]。",
            reading: "にほんじんがみんなすしがすきな[わけじゃない]。",
            romaji: "Nihonjin ga minna sushi o suki na [wake ja nai].",
            fr: "Tous les Japonais n'aiment pas forcément les sushis.",
          },
          {
            ja: "忙しい[わけではない]が、今日は行きたくない。",
            reading: "いそがしい[わけではない]が、きょうはいきたくない。",
            romaji: "Isogashii [wake de wa nai] ga, kyou wa ikitakunai.",
            fr: "Ce n'est pas que je sois occupé, mais je n'ai pas envie d'y aller aujourd'hui.",
          },
        ],
        tip: "わけではない adoucit ; わけがない nie complètement (« impossible »).",
      },
      {
        title: "Je ne peux pas me le permettre : わけにはいかない",
        tip: "C'est une impossibilité morale. Pour une impossibilité matérielle (pas le temps, pas d'argent), on emploie le potentiel : 行けない.",
        formula: "Dictionnaire + [わけにはいかない]　／　ない + [わけにはいかない] (je dois)",
        paragraphs: [
          "[わけにはいかない] : une impossibilité **morale ou sociale**, pas physique : 明日は試験だから、遊ぶ[わけにはいかない].",
          "Avec la forme en ない, c'est une obligation : 行かない[わけにはいかない] (je ne peux pas ne pas y aller).",
        ],
        examples: [
          {
            ja: "仕事があるから、今帰る[わけにはいきません]。",
            reading: "しごとがあるから、いまかえる[わけにはいきません]。",
            romaji: "Shigoto ga aru kara, ima kaeru [wake ni wa ikimasen].",
            fr: "J'ai du travail, je ne peux pas rentrer maintenant.",
          },
          {
            ja: "約束したので、行かない[わけにはいかない]。",
            reading: "やくそくしたので、いかない[わけにはいかない]。",
            romaji: "Yakusoku shita node, ikanai [wake ni wa ikanai].",
            fr: "J'ai promis, je ne peux pas ne pas y aller.",
          },
          {
            ja: "先生に頼まれたから、断る[わけにはいかない]。",
            reading: "せんせいにたのまれたから、ことわる[わけにはいかない]。",
            romaji: "Sensei ni tanomareta kara, kotowaru [wake ni wa ikanai].",
            fr: "C'est le professeur qui me l'a demandé : je ne peux pas refuser.",
          },
        ],
      },
      {
        title: "Pas forcément : とは限らない",
        formula: "Forme familière + [とは限らない]　（souvent avec [必ずしも]）",
        paragraphs: [
          "[とは限らない] : « ce n'est pas forcément le cas » : 高い物がいい物だ[とは限らない].",
          "On le renforce souvent avec [必ずしも] au début de la phrase.",
          "On nuance souvent une idée reçue : お金持ちが幸せだとは限らない (les riches ne sont pas forcément heureux).",
        ],
        examples: [
          {
            ja: "高い物がいい物だ[とは限らない]。",
            reading: "たかいものがいいものだ[とはかぎらない]。",
            romaji: "Takai mono ga ii mono da [to wa kagiranai].",
            fr: "Ce qui est cher n'est pas forcément bon.",
          },
          {
            ja: "[必ずしも]先生が正しい[とは限りません]。",
            reading: "[かならずしも]せんせいがただしい[とはかぎりません]。",
            romaji: "[Kanarazushimo] sensei ga tadashii [to wa kagirimasen].",
            fr: "Le professeur n'a pas forcément raison.",
          },
          {
            ja: "有名な店がおいしい[とは限らない]。",
            reading: "ゆうめいなみせがおいしい[とはかぎらない]。",
            romaji: "Yuumei na mise ga oishii [to wa kagiranai].",
            fr: "Un restaurant connu n'est pas forcément bon.",
          },
        ],
        tip: "Avec un nom ou un adjectif en な, on garde だ : 本当だ[とは限らない].",
      },
    ],
    vocabulary: [
      { ja: "必ず", reading: "かならず", fr: "à coup sûr, sans faute" },
      { ja: "全部", reading: "ぜんぶ", fr: "tout" },
      { ja: "正しい", reading: "ただしい", fr: "juste, correct" },
      { ja: "約束", reading: "やくそく", fr: "promesse" },
      { ja: "決して", reading: "けっして", fr: "jamais (avec négation)" },
      { ja: "普通", reading: "ふつう", fr: "normal, d'habitude" },
      { ja: "特別", reading: "とくべつ", fr: "spécial" },
      { ja: "嫌い", reading: "きらい", fr: "détester, ne pas aimer" },
    ],
    keyPoints: [
      "Négation partielle : [わけではない] (familier : [わけじゃない]).",
      "Impossible moralement : [わけにはいかない] ; je dois : ない + [わけにはいかない].",
      "Pas forcément : [とは限らない], souvent avec [必ずしも].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Ce n'est pas que je n'aime pas la viande.",
          answer: "肉が嫌いなわけではありません。",
          wrong: ["肉が嫌いわけではありません。", "肉が嫌いなわけがありません。", "肉が嫌いのわけではありません。"],
        },
        {
          fr: "Je ne comprends pas tout.",
          answer: "全部わかるわけではない。",
          wrong: ["全部わかるわけにはいかない。", "全部わかるはずがない。", "全部わかるわけだ。"],
        },
        {
          fr: "J'ai du travail, je ne peux pas rentrer.",
          answer: "仕事があるから、帰るわけにはいきません。",
          wrong: [
            "仕事があるから、帰るわけではありません。",
            "仕事があるから、帰ったわけにはいきません。",
            "仕事があるから、帰らないわけにはいきません。",
          ],
        },
        {
          fr: "J'ai promis : je dois y aller.",
          answer: "約束したので、行かないわけにはいかない。",
          wrong: [
            "約束したので、行くわけにはいかない。",
            "約束したので、行かないわけではない。",
            "約束したので、行かないわけだ。",
          ],
        },
        {
          fr: "Ce qui est cher n'est pas forcément bon.",
          answer: "高い物がいいとは限らない。",
          wrong: ["高い物がいいわけにはいかない。", "高い物がいいとは限る。", "高い物がいいに違いない。"],
        },
        {
          fr: "Le professeur n'a pas forcément raison.",
          answer: "先生が正しいとは限りません。",
          wrong: [
            "先生が正しいだとは限りません。",
            "先生が正しいわけにはいきません。",
            "先生が正しいに決まっています。",
          ],
        },
        {
          fr: "Ce n'est pas que je sois occupé·e.",
          answer: "忙しいわけではないです。",
          wrong: ["忙しいなわけではないです。", "忙しいわけにはいかないです。", "忙しいわけです。"],
        },
        {
          fr: "Je ne peux pas me permettre d'abandonner.",
          answer: "あきらめるわけにはいかない。",
          wrong: ["あきらめないわけではない。", "あきらめたわけにはいかない。", "あきらめるわけだ。"],
        },
        {
          fr: "Les Japonais ne sont pas forcément tous polis.",
          answer: "日本人がみんな丁寧だとは限らない。",
          wrong: ["日本人がみんな丁寧なとは限らない。", "日本人がみんな丁寧とは限る。", "日本人がみんな丁寧なわけだ。"],
        },
        {
          fr: "Ce n'est pas que je ne veuille pas y aller.",
          answer: "行きたくないわけではありません。",
          wrong: [
            "行きたいないわけではありません。",
            "行きたくないわけにはいきません。",
            "行きたくないのわけではありません。",
          ],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        {
          fr: "Ce n'est pas que je n'aime pas.",
          answers: [
            "嫌いなわけではありません。",
            "きらいなわけではありません。",
            "嫌いなわけじゃない。",
            "きらいなわけじゃない。",
          ],
        },
        {
          fr: "Je ne peux pas rentrer (je ne peux pas me le permettre).",
          answers: [
            "帰るわけにはいきません。",
            "かえるわけにはいきません。",
            "帰るわけにはいかない。",
            "かえるわけにはいかない。",
          ],
        },
        {
          fr: "Ce n'est pas forcément vrai.",
          answers: [
            "本当だとは限らない。",
            "ほんとうだとはかぎらない。",
            "本当だとは限りません。",
            "ほんとうだとはかぎりません。",
          ],
        },
        {
          fr: "Je ne comprends pas tout.",
          answers: [
            "全部わかるわけではない。",
            "ぜんぶわかるわけではない。",
            "全部わかるわけではありません。",
            "ぜんぶわかるわけではありません。",
          ],
        },
        {
          fr: "Je dois y aller (je ne peux pas ne pas y aller).",
          answers: ["行かないわけにはいかない。", "いかないわけにはいかない。"],
        },
        {
          fr: "Ce n'est pas que je sois occupé·e.",
          answers: [
            "忙しいわけではありません。",
            "いそがしいわけではありません。",
            "忙しいわけじゃない。",
            "いそがしいわけじゃない。",
          ],
        },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n3-wake-dewa-nai", label: "Plus de phrases avec ～わけではない" },
  },
];
