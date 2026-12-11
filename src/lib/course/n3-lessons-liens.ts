import type { Lesson } from "@/lib/course/lessons";

// Cours N3, partie 3 « Causes, buts, conditions » : おかげで / せいで,
// ために / ように, conditions avancées (なら, ばよかった), concessions.
export const N3_LIENS_LESSONS: Omit<Lesson, "number" | "kanji">[] = [
  {
    id: "n3-cause",
    title: "Grâce à, à cause de : おかげで, せいで, ため",
    minutes: 15,
    summary: "Donner une cause avec gratitude ou avec reproche, et le style des annonces (« en raison de »).",
    sections: [
      {
        title: "Grâce à : おかげで",
        tip: "Avec un mauvais résultat, おかげで devient ironique : pour un vrai reproche, on emploie [せいで].",
        formula: "Forme familière / nom の + [おかげで]",
        paragraphs: [
          "[おかげで] : une cause à un **bon** résultat, avec de la gratitude : 先生の[おかげで]、合格できました.",
          "Réponse polie toute faite : [おかげさまで] (grâce à vous, tout va bien).",
        ],
        examples: [
          {
            ja: "先生の[おかげで]、試験に合格できました。",
            reading: "せんせいの[おかげで]、しけんにごうかくできました。",
            romaji: "Sensei no [okage de], shiken ni goukaku dekimashita.",
            fr: "Grâce au professeur, j'ai pu réussir l'examen.",
          },
          {
            ja: "薬を飲んだ[おかげで]、熱が下がった。",
            reading: "くすりをのんだ[おかげで]、ねつがさがった。",
            romaji: "Kusuri o nonda [okage de], netsu ga sagatta.",
            fr: "Grâce au médicament, ma fièvre a baissé.",
          },
          {
            ja: "友達が手伝ってくれた[おかげで]、早く終わった。",
            reading: "ともだちがてつだってくれた[おかげで]、はやくおわった。",
            romaji: "Tomodachi ga tetsudatte kureta [okage de], hayaku owatta.",
            fr: "Grâce à l'aide d'un ami, j'ai fini tôt.",
          },
        ],
      },
      {
        title: "À cause de : せいで",
        formula: "Forme familière / nom の + [せいで]　／　[せいか] (peut-être à cause de)",
        paragraphs: [
          "[せいで] : une cause à un **mauvais** résultat, souvent avec un reproche : 雨の[せいで]、試合が中止になった.",
          "[せいか] : une cause **supposée** : 年の[せいか]、疲れやすい (peut-être à cause de l'âge).",
        ],
        examples: [
          {
            ja: "寝坊した[せいで]、電車に乗り遅れた。",
            reading: "ねぼうした[せいで]、でんしゃにのりおくれた。",
            romaji: "Nebou shita [sei de], densha ni noriokureta.",
            fr: "Je ne me suis pas réveillé·e à temps : j'ai raté le train.",
          },
          {
            ja: "疲れている[せいか]、頭が痛い。",
            reading: "つかれている[せいか]、あたまがいたい。",
            romaji: "Tsukarete iru [sei ka], atama ga itai.",
            fr: "Peut-être à cause de la fatigue, j'ai mal à la tête.",
          },
          {
            ja: "雪の[せいで]、飛行機が飛ばなかった。",
            reading: "ゆきの[せいで]、ひこうきがとばなかった。",
            romaji: "Yuki no [sei de], hikouki ga tobanakatta.",
            fr: "À cause de la neige, l'avion n'a pas décollé.",
          },
        ],
        tip: "おかげで pour un bon résultat, せいで pour un mauvais : 雨のおかげで試合が中止になった serait ironique.",
      },
      {
        title: "En raison de (écrit) : ため, による",
        formula: "Nom の / forme familière + [ため(に)]　／　nom + [によって] / [による]",
        paragraphs: [
          "[ため(に)] après un fait = « en raison de », le style des **annonces** : 事故の[ため]、電車が遅れています.",
          "[によって] (devant un nom : [による]) indique aussi la cause, surtout dans les informations : 台風[による]被害.",
        ],
        examples: [
          {
            ja: "事故の[ため]、電車が遅れています。",
            reading: "じこの[ため]、でんしゃがおくれています。",
            romaji: "Jiko no [tame], densha ga okurete imasu.",
            fr: "En raison d'un accident, les trains sont en retard.",
          },
          {
            ja: "大雨[によって]、道が通れなくなった。",
            reading: "おおあめ[によって]、みちがとおれなくなった。",
            romaji: "Ooame [ni yotte], michi ga toorenaku natta.",
            fr: "À cause des fortes pluies, la route est devenue impraticable.",
          },
          {
            ja: "工事の[ため]、この道は通れません。",
            reading: "こうじの[ため]、このみちはとおれません。",
            romaji: "Kouji no [tame], kono michi wa tooremasen.",
            fr: "En raison de travaux, cette route est fermée.",
          },
        ],
        tip: "ため a deux sens : après un verbe volontaire, c'est un **but** (pour) ; après un fait, une **cause** (en raison de).",
      },
    ],
    vocabulary: [
      { ja: "原因", reading: "げんいん", fr: "cause" },
      { ja: "事故", reading: "じこ", fr: "accident" },
      { ja: "熱", reading: "ねつ", fr: "fièvre" },
      { ja: "下がる", reading: "さがる", fr: "baisser" },
      { ja: "寝坊", reading: "ねぼう", fr: "grasse matinée, se lever en retard" },
      { ja: "中止", reading: "ちゅうし", fr: "annulation" },
      { ja: "台風", reading: "たいふう", fr: "typhon" },
      { ja: "遅れる", reading: "おくれる", fr: "être en retard" },
    ],
    keyPoints: [
      "Grâce à (bon résultat) : [おかげで] ; réponse polie : [おかげさまで].",
      "À cause de (mauvais résultat) : [せいで] ; peut-être à cause de : [せいか].",
      "Annonces, écrit : [ため], [による] (en raison de).",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Grâce au professeur, j'ai réussi.",
          answer: "先生のおかげで、合格しました。",
          wrong: ["先生のせいで、合格しました。", "先生おかげで、合格しました。", "先生がおかげで、合格しました。"],
        },
        {
          fr: "À cause de la pluie, le match a été annulé.",
          answer: "雨のせいで、試合が中止になった。",
          wrong: [
            "雨のおかげで、試合が中止になった。",
            "雨せいで、試合が中止になった。",
            "雨がせいで、試合が中止になった。",
          ],
        },
        {
          fr: "Grâce au médicament, ma fièvre a baissé.",
          answer: "薬を飲んだおかげで、熱が下がった。",
          wrong: [
            "薬を飲んだせいで、熱が下がった。",
            "薬を飲んだのおかげで、熱が下がった。",
            "薬を飲んだのでおかげで、熱が下がった。",
          ],
        },
        {
          fr: "Je me suis levé·e trop tard, j'ai raté le train.",
          answer: "寝坊したせいで、電車に乗り遅れた。",
          wrong: [
            "寝坊したおかげで、電車に乗り遅れた。",
            "寝坊したのせいで、電車に乗り遅れた。",
            "寝坊したせいに、電車に乗り遅れた。",
          ],
        },
        {
          fr: "Peut-être à cause de la fatigue, j'ai mal à la tête.",
          answer: "疲れているせいか、頭が痛い。",
          wrong: ["疲れているおかげか、頭が痛い。", "疲れているせいが、頭が痛い。", "疲れているのせいか、頭が痛い。"],
        },
        {
          fr: "En raison d'un accident, les trains sont en retard.",
          answer: "事故のため、電車が遅れています。",
          wrong: [
            "事故ため、電車が遅れています。",
            "事故のおかげ、電車が遅れています。",
            "事故のためで、電車が遅れています。",
          ],
        },
        {
          fr: "Les dégâts dus au typhon",
          answer: "台風による被害",
          wrong: ["台風によって被害", "台風のよる被害", "台風にとっての被害"],
        },
        {
          fr: "« Ça va ? » « Oui, merci (grâce à vous). »",
          answer: "おかげさまで、元気です。",
          wrong: ["せいさまで、元気です。", "おかげでさまで、元気です。", "おかげさまに、元気です。"],
        },
        { fr: "C'est de ta faute !", answer: "君のせいだ！", wrong: ["君のおかげだ！", "君せいだ！", "君のためだ！"] },
        {
          fr: "Grâce à toi, c'était amusant.",
          answer: "君のおかげで、楽しかった。",
          wrong: ["君のせいで、楽しかった。", "君おかげで、楽しかった。", "君のおかげに、楽しかった。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        {
          fr: "J'ai réussi grâce au professeur.",
          answers: ["先生のおかげで合格しました。", "せんせいのおかげでごうかくしました。"],
        },
        {
          fr: "C'est de ta faute.",
          answers: ["君のせいだ。", "きみのせいだ。", "あなたのせいだ。", "あなたのせいです。"],
        },
        {
          fr: "À cause de la pluie, c'est annulé.",
          answers: [
            "雨のせいで中止になった。",
            "あめのせいでちゅうしになった。",
            "雨のせいで中止になりました。",
            "あめのせいでちゅうしになりました。",
          ],
        },
        {
          fr: "Bien, merci (grâce à vous).",
          answers: ["おかげさまで。", "おかげさまで、元気です。", "おかげさまで、げんきです。"],
        },
        {
          fr: "Le train est en retard en raison d'un accident.",
          answers: ["事故のため電車が遅れています。", "じこのためでんしゃがおくれています。"],
        },
        {
          fr: "J'ai mal à la tête, peut-être à cause de la fatigue.",
          answers: ["疲れているせいか、頭が痛い。", "つかれているせいか、あたまがいたい。"],
        },
      ],
    },
  },
  {
    id: "n3-but",
    title: "Pour que, demander de : ために, ように",
    minutes: 15,
    summary: "Choisir entre ために et ように, rapporter une demande, et formuler un souhait.",
    sections: [
      {
        title: "ために ou ように ?",
        formula: "Verbe volontaire + [ために]　／　potentiel, ない, verbe non volontaire + [ように]",
        paragraphs: [
          "Rappel du N4 : [ために] = but **volontaire**, avec le même sujet : 留学する[ために]貯金する.",
          "[ように] = but qui ne dépend pas directement de la volonté, ou concerne un autre sujet : 後ろの人にも聞こえる[ように]、大きな声で話す.",
        ],
        examples: [
          {
            ja: "留学する[ために]、お金をためています。",
            reading: "りゅうがくする[ために]、おかねをためています。",
            romaji: "Ryuugaku suru [tame ni], okane o tamete imasu.",
            fr: "J'économise pour partir étudier à l'étranger.",
          },
          {
            ja: "後ろの人にも聞こえる[ように]、大きな声で話す。",
            reading: "うしろのひとにもきこえる[ように]、おおきなこえではなす。",
            romaji: "Ushiro no hito ni mo kikoeru [you ni], ooki na koe de hanasu.",
            fr: "Je parle fort pour que les gens du fond entendent aussi.",
          },
          {
            ja: "風邪をひかない[ように]、気をつけてください。",
            reading: "かぜをひかない[ように]、きをつけてください。",
            romaji: "Kaze o hikanai [you ni], ki o tsukete kudasai.",
            fr: "Fais attention à ne pas attraper froid.",
          },
        ],
        tip: "Un verbe potentiel ou négatif prend presque toujours ように : 話せるために est maladroit.",
      },
      {
        title: "Rapporter une demande : ように言う",
        tip: "Le verbe de la demande reste au dictionnaire ou en ない devant ように : 来る[ように], jamais 来てように.",
        formula: "Dictionnaire / ない + [ように] + 言う・頼む・伝える",
        paragraphs: [
          "Pour rapporter un **ordre ou une demande** : 先生に早く来る[ように言われました] (le professeur m'a dit de venir tôt).",
          "Avec ない : 遅れない[ように伝えてください] (dites-lui de ne pas être en retard).",
        ],
        examples: [
          {
            ja: "医者にお酒を飲まない[ように言われました]。",
            reading: "いしゃにおさけをのまない[ようにいわれました]。",
            romaji: "Isha ni osake o nomanai [you ni iwaremashita].",
            fr: "Le médecin m'a dit de ne pas boire d'alcool.",
          },
          {
            ja: "田中さんに電話する[ように伝えてください]。",
            reading: "たなかさんにでんわする[ようにつたえてください]。",
            romaji: "Tanaka-san ni denwa suru [you ni tsutaete kudasai].",
            fr: "Dites à Tanaka de m'appeler, s'il vous plaît.",
          },
          {
            ja: "母に早く帰る[ように言われた]。",
            reading: "ははにはやくかえる[ようにいわれた]。",
            romaji: "Haha ni hayaku kaeru [you ni iwareta].",
            fr: "Ma mère m'a dit de rentrer tôt.",
          },
        ],
      },
      {
        title: "Un souhait : ～ますように",
        tip: "Seul en fin de phrase, ～ますように est un vœu. Au milieu d'une phrase, ように exprime un but (partie précédente).",
        formula: "Verbe en ます + [ように] (pourvu que…)",
        paragraphs: [
          "En fin de phrase, [～ますように] exprime un **souhait** ou une prière : 合格できます[ように] (pourvu que je réussisse).",
          "On le lit sur les tablettes votives des sanctuaires et dans les vœux.",
        ],
        examples: [
          {
            ja: "試験に合格できます[ように]。",
            reading: "しけんにごうかくできます[ように]。",
            romaji: "Shiken ni goukaku dekimasu [you ni].",
            fr: "Pourvu que je réussisse l'examen.",
          },
          {
            ja: "明日、晴れます[ように]。",
            reading: "あした、はれます[ように]。",
            romaji: "Ashita, haremasu [you ni].",
            fr: "Pourvu qu'il fasse beau demain.",
          },
          {
            ja: "家族がみんな元気でいられます[ように]。",
            reading: "かぞくがみんなげんきでいられます[ように]。",
            romaji: "Kazoku ga minna genki de iraremasu [you ni].",
            fr: "Pourvu que toute ma famille reste en bonne santé.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "貯金", reading: "ちょきん", fr: "économies" },
      { ja: "留学", reading: "りゅうがく", fr: "études à l'étranger" },
      { ja: "風邪", reading: "かぜ", fr: "rhume" },
      { ja: "頼む", reading: "たのむ", fr: "demander, charger quelqu'un de" },
      { ja: "声", reading: "こえ", fr: "voix" },
      { ja: "願う", reading: "ねがう", fr: "souhaiter" },
      { ja: "晴れる", reading: "はれる", fr: "faire beau" },
      { ja: "目的", reading: "もくてき", fr: "but, objectif" },
    ],
    keyPoints: [
      "But volontaire : [ために] ; potentiel, négatif, autre sujet : [ように].",
      "Rapporter une demande : ～[ように言う / 頼む / 伝える].",
      "Souhait : ～ます[ように].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "J'économise pour acheter une maison.",
          answer: "家を買うために、貯金しています。",
          wrong: [
            "家を買ったために、貯金しています。",
            "家を買うようで、貯金しています。",
            "家を買うように、貯金しています。",
          ],
        },
        {
          fr: "Je parle fort pour qu'on m'entende.",
          answer: "聞こえるように、大きな声で話す。",
          wrong: [
            "聞こえるために、大きな声で話す。",
            "聞こえたように、大きな声で話す。",
            "聞こえるようにで、大きな声で話す。",
          ],
        },
        {
          fr: "Fais attention à ne pas attraper froid.",
          answer: "風邪をひかないように、気をつけて。",
          wrong: [
            "風邪をひくように、気をつけて。",
            "風邪をひかないようで、気をつけて。",
            "風邪をひくために、気をつけて。",
          ],
        },
        {
          fr: "Le médecin m'a dit de ne pas boire.",
          answer: "医者に飲まないように言われました。",
          wrong: [
            "医者に飲まないために言われました。",
            "医者に飲まないようと言われました。",
            "医者を飲まないように言われました。",
          ],
        },
        {
          fr: "Dites-lui de m'appeler.",
          answer: "電話するように伝えてください。",
          wrong: [
            "電話するために伝えてください。",
            "電話したように伝えてください。",
            "電話するようにを伝えてください。",
          ],
        },
        {
          fr: "Pourvu que je réussisse.",
          answer: "合格できますように。",
          wrong: ["合格できるために。", "合格できますようで。", "合格できるますように。"],
        },
        {
          fr: "Pourvu qu'il fasse beau demain.",
          answer: "明日、晴れますように。",
          wrong: ["明日、晴れるために。", "明日、晴れましたように。", "明日、晴れるますように。"],
        },
        {
          fr: "J'écris en hiragana pour que les enfants puissent lire.",
          answer: "子どもが読めるように、ひらがなで書く。",
          wrong: [
            "子どもが読めるために、ひらがなで書く。",
            "子どもが読めたように、ひらがなで書く。",
            "子どもが読めるようで、ひらがなで書く。",
          ],
        },
        {
          fr: "Le professeur m'a dit de venir tôt.",
          answer: "先生に早く来るように言われた。",
          wrong: ["先生に早く来るために言われた。", "先生に早く来るようで言われた。", "先生を早く来るように言われた。"],
        },
        {
          fr: "Je vais au Japon pour étudier.",
          answer: "勉強するために、日本に行きます。",
          wrong: [
            "勉強するように、日本に行きます。",
            "勉強したために、日本に行きます。",
            "勉強するので、日本に行きます。",
          ],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "Pourvu que je réussisse.", answers: ["合格できますように。", "ごうかくできますように。"] },
        { fr: "Pourvu qu'il fasse beau.", answers: ["晴れますように。", "はれますように。"] },
        {
          fr: "Le médecin m'a dit de ne pas boire d'alcool.",
          answers: ["医者にお酒を飲まないように言われました。", "いしゃにおさけをのまないようにいわれました。"],
        },
        {
          fr: "Fais attention à ne pas attraper froid.",
          answers: [
            "風邪をひかないように気をつけてください。",
            "かぜをひかないようにきをつけてください。",
            "風邪をひかないように気をつけて。",
            "かぜをひかないようにきをつけて。",
          ],
        },
        {
          fr: "J'économise pour acheter une voiture.",
          answers: ["車を買うために貯金しています。", "くるまをかうためにちょきんしています。"],
        },
        {
          fr: "Dites-lui de m'appeler.",
          answers: ["電話するように伝えてください。", "でんわするようにつたえてください。"],
        },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n3-tame-ni", label: "Plus de phrases avec ～ために" },
  },
  {
    id: "n3-conditions",
    title: "Conditions avancées : なら, としたら, ばよかった, たらいい",
    minutes: 18,
    summary: "Conseiller à partir de ce que dit l'autre, faire une hypothèse, exprimer un regret, demander conseil.",
    sections: [
      {
        title: "Si c'est ça, alors : なら",
        formula: "Nom / forme familière + [なら]",
        paragraphs: [
          "[なら] reprend ce que l'autre vient de dire pour donner un **conseil** ou un avis : 京都に行く[なら]、秋がいいですよ.",
          "Avec un nom : ラーメン[なら]、駅前の店が一番です (pour les ramen…).",
        ],
        examples: [
          {
            ja: "京都に行く[なら]、秋がいいですよ。",
            reading: "きょうとにいく[なら]、あきがいいですよ。",
            romaji: "Kyouto ni iku [nara], aki ga ii desu yo.",
            fr: "Si tu vas à Kyoto, l'automne, c'est bien.",
          },
          {
            ja: "ラーメン[なら]、駅前の店が一番です。",
            reading: "ラーメン[なら]、えきまえのみせがいちばんです。",
            romaji: "Raamen [nara], ekimae no mise ga ichiban desu.",
            fr: "Pour les ramen, le restaurant devant la gare est le meilleur.",
          },
          {
            ja: "日本語を勉強する[なら]、このアプリがいいですよ。",
            reading: "にほんごをべんきょうする[なら]、このアプリがいいですよ。",
            romaji: "Nihongo o benkyou suru [nara], kono apuri ga ii desu yo.",
            fr: "Si tu étudies le japonais, cette application est bien.",
          },
        ],
        tip: "Avec なら, la suite peut se passer **avant** : 行くなら、切符を先に買ってね (si tu y vas, achète d'abord le billet).",
      },
      {
        title: "Supposons que : としたら, とすれば",
        tip: "Pour une hypothèse imaginaire, la forme en た est fréquente : もし宝くじが当たった[としたら].",
        formula: "Forme familière + [としたら] / [とすれば]　（souvent avec もし）",
        paragraphs: [
          "[としたら] (ou [とすれば]) pose une **hypothèse**, réelle ou imaginaire : もし一億円あった[としたら]、何をしますか.",
          "なら part plutôt de ce que l'autre vient de dire : 京都に行くなら (si tu vas à Kyoto, comme tu le dis). としたら pose une supposition qu'on construit soi-même.",
        ],
        examples: [
          {
            ja: "もし一億円あった[としたら]、何をしますか。",
            reading: "もしいちおくえんあった[としたら]、なにをしますか。",
            romaji: "Moshi ichiokuen atta [to shitara], nani o shimasu ka.",
            fr: "Si tu avais cent millions de yens, que ferais-tu ?",
          },
          {
            ja: "明日行く[とすれば]、朝早く出なければならない。",
            reading: "あしたいく[とすれば]、あさはやくでなければならない。",
            romaji: "Ashita iku [to sureba], asa hayaku denakereba naranai.",
            fr: "Si on y va demain, il faudra partir tôt le matin.",
          },
          {
            ja: "生まれ変わる[としたら]、鳥になりたい。",
            reading: "うまれかわる[としたら]、とりになりたい。",
            romaji: "Umarekawaru [to shitara], tori ni naritai.",
            fr: "Si je devais renaître, je voudrais être un oiseau.",
          },
        ],
      },
      {
        title: "Regrets et conseils : ばよかった, たらいい",
        formula: "～[ばよかった] (j'aurais dû)　／　～[たらいい] / ～[ばいい] (il suffit de, que faire ?)",
        paragraphs: [
          "[ばよかった] exprime un **regret** : もっと早く来れ[ばよかった] (j'aurais dû venir plus tôt). Au négatif : 言わなけれ[ばよかった] (je n'aurais pas dû le dire).",
          "[たらいいですか] demande conseil : どうし[たらいいですか]. [ばいい] : « il suffit de » : 先生に聞け[ばいい].",
        ],
        examples: [
          {
            ja: "もっと早く来れ[ばよかった]。",
            reading: "もっとはやくくれ[ばよかった]。",
            romaji: "Motto hayaku kure[ba yokatta].",
            fr: "J'aurais dû venir plus tôt.",
          },
          {
            ja: "駅までどう行っ[たらいいですか]。",
            reading: "えきまでどういっ[たらいいですか]。",
            romaji: "Eki made dou it[tara ii desu ka].",
            fr: "Comment faire pour aller à la gare ?",
          },
          {
            ja: "わからなければ、先生に聞け[ばいい]よ。",
            reading: "わからなければ、せんせいにきけ[ばいい]よ。",
            romaji: "Wakaranakereba, sensei ni kike[ba ii] yo.",
            fr: "Si tu ne comprends pas, tu n'as qu'à demander au professeur.",
          },
        ],
        tip: "La forme en ば de 来る est 来れば (くれば) ; celle de する, すれば.",
      },
    ],
    vocabulary: [
      { ja: "選ぶ", reading: "えらぶ", fr: "choisir" },
      { ja: "迷う", reading: "まよう", fr: "hésiter, se perdre" },
      { ja: "相談", reading: "そうだん", fr: "consultation, demande de conseil" },
      { ja: "方法", reading: "ほうほう", fr: "méthode" },
      { ja: "案内", reading: "あんない", fr: "guide, indication" },
      { ja: "もし", reading: "もし", fr: "si (hypothèse)" },
      { ja: "残念", reading: "ざんねん", fr: "dommage" },
      { ja: "駅前", reading: "えきまえ", fr: "devant la gare" },
    ],
    keyPoints: [
      "Si c'est ça : + [なら] (conseil, avis).",
      "Hypothèse : + [としたら] / [とすれば], souvent avec もし.",
      "Regret : [ばよかった] ; demander conseil : [たらいいですか] ; il suffit de : [ばいい].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Si tu vas à Kyoto, l'automne est bien.",
          answer: "京都に行くなら、秋がいいですよ。",
          wrong: [
            "京都に行くだら、秋がいいですよ。",
            "京都に行けばなら、秋がいいですよ。",
            "京都に行ったなら、秋がよかったです。",
          ],
        },
        {
          fr: "Pour les ramen, ce restaurant est le meilleur.",
          answer: "ラーメンなら、この店が一番です。",
          wrong: [
            "ラーメンだら、この店が一番です。",
            "ラーメンのなら、この店が一番です。",
            "ラーメンだなら、この店が一番です。",
          ],
        },
        {
          fr: "Si tu avais un million de yens, que ferais-tu ?",
          answer: "もし百万円あったとしたら、何をしますか。",
          wrong: [
            "もし百万円あったとしたら、何をしましたか。",
            "もし百万円あるとしたなら、何をしますか。",
            "もし百万円あったとしたら、何をしませんか。",
          ],
        },
        {
          fr: "J'aurais dû étudier plus.",
          answer: "もっと勉強すればよかった。",
          wrong: ["もっと勉強したらいい。", "もっと勉強すればいい。", "もっと勉強するばよかった。"],
        },
        {
          fr: "Je n'aurais pas dû le dire.",
          answer: "言わなければよかった。",
          wrong: ["言えばよかった。", "言わないばよかった。", "言わなかったらいい。"],
        },
        {
          fr: "Que dois-je faire ?",
          answer: "どうしたらいいですか。",
          wrong: ["どうしたらよかったです。", "どうするといいでした。", "どうしたらよくないですか。"],
        },
        {
          fr: "Tu n'as qu'à appuyer ici.",
          answer: "ここを押せばいい。",
          wrong: ["ここを押すばいい。", "ここを押せばよかった。", "ここを押さなければいい。"],
        },
        {
          fr: "J'aurais dû venir plus tôt.",
          answer: "もっと早く来ればよかった。",
          wrong: ["もっと早く来るばよかった。", "もっと早く来たらいい。", "もっと早く来ればよいかった。"],
        },
        {
          fr: "Comment aller à la gare ?",
          answer: "駅までどう行ったらいいですか。",
          wrong: [
            "駅までどう行くたらいいですか。",
            "駅までどう行ったらよかったです。",
            "駅までどこ行ったらいいですか。",
          ],
        },
        {
          fr: "Si on y va demain, il faudra partir tôt.",
          answer: "明日行くとすれば、早く出なければならない。",
          wrong: [
            "明日行くとすれば、早く出ればよかった。",
            "明日行くなら、早く出なければよかった。",
            "明日行くとしれば、早く出なければならない。",
          ],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        {
          fr: "Si tu vas à Kyoto, l'automne est bien.",
          answers: [
            "京都に行くなら、秋がいいです。",
            "きょうとにいくなら、あきがいいです。",
            "京都に行くなら、秋がいいですよ。",
            "きょうとにいくなら、あきがいいですよ。",
          ],
        },
        { fr: "J'aurais dû étudier.", answers: ["勉強すればよかった。", "べんきょうすればよかった。"] },
        { fr: "Que dois-je faire ?", answers: ["どうしたらいいですか。", "どうすればいいですか。"] },
        { fr: "Tu n'as qu'à demander.", answers: ["聞けばいい。", "きけばいい。", "聞けばいいよ。", "きけばいいよ。"] },
        { fr: "Je n'aurais pas dû le dire.", answers: ["言わなければよかった。", "いわなければよかった。"] },
        {
          fr: "Comment aller à la gare ?",
          answers: [
            "駅までどう行ったらいいですか。",
            "えきまでどういったらいいですか。",
            "駅までどう行けばいいですか。",
            "えきまでどういけばいいですか。",
          ],
        },
      ],
    },
  },
  {
    id: "n3-concession",
    title: "Malgré tout : たとえ～ても, くせに, ながらも, にもかかわらず",
    minutes: 15,
    summary: "« Même si », « alors que » avec reproche, et « bien que » à l'écrit.",
    sections: [
      {
        title: "Même si (vraiment) : たとえ～ても",
        formula: "[たとえ] + forme en て + [も]",
        paragraphs: [
          "[たとえ] renforce ても : même dans le cas extrême, rien ne change : たとえ反対されても、行きます.",
          "Avec un nom ou un adjectif en な, on dit たとえ～でも : たとえ雨でも、行きます.",
        ],
        examples: [
          {
            ja: "[たとえ]雨が降っ[ても]、試合は行います。",
            reading: "[たとえ]あめがふっ[ても]、しあいはおこないます。",
            romaji: "[Tatoe] ame ga fut[te mo], shiai wa okonaimasu.",
            fr: "Même s'il pleut, le match aura lieu.",
          },
          {
            ja: "[たとえ]失敗し[ても]、あきらめない。",
            reading: "[たとえ]しっぱいし[ても]、あきらめない。",
            romaji: "[Tatoe] shippai shi[te mo], akiramenai.",
            fr: "Même si j'échoue, je n'abandonnerai pas.",
          },
          {
            ja: "[たとえ]親に反対され[ても]、留学したい。",
            reading: "[たとえ]おやにはんたいされ[ても]、りゅうがくしたい。",
            romaji: "[Tatoe] oya ni hantai sare[te mo], ryuugaku shitai.",
            fr: "Même si mes parents s'y opposent, je veux partir étudier à l'étranger.",
          },
        ],
        tip: "Avec un nom : たとえ子ども[でも] (même un enfant).",
      },
      {
        title: "Alors que (reproche) : くせに",
        formula: "Forme familière / nom の + [くせに]",
        paragraphs: [
          "[くせに] ressemble à のに, mais avec un **reproche** envers quelqu'un : 知っている[くせに]、教えてくれない.",
          "Il est blessant et plutôt **familier** ; on ne l'emploie pas pour soi-même.",
        ],
        examples: [
          {
            ja: "自分はしない[くせに]、人には文句を言う。",
            reading: "じぶんはしない[くせに]、ひとにはもんくをいう。",
            romaji: "Jibun wa shinai [kuse ni], hito ni wa monku o iu.",
            fr: "Il ne le fait pas lui-même, mais il critique les autres.",
          },
          {
            ja: "子ども[のくせに]、生意気だ。",
            reading: "こども[のくせに]、なまいきだ。",
            romaji: "Kodomo [no kuse ni], namaiki da.",
            fr: "Ce n'est qu'un enfant, et il est insolent.",
          },
          {
            ja: "知っている[くせに]、知らないふりをする。",
            reading: "しっている[くせに]、しらないふりをする。",
            romaji: "Shitte iru [kuse ni], shiranai furi o suru.",
            fr: "Il le sait très bien, mais il fait semblant de ne pas savoir.",
          },
        ],
        tip: "Avec un supérieur ou en parlant de soi, on reste avec のに.",
      },
      {
        title: "Bien que : ながらも, にもかかわらず",
        tip: "ながら veut dire « bien que » seulement avec un état (知っている, 狭い). Avec une action, c'est « tout en » : 歩きながら.",
        formula: "Verbe sans ます (état) / adjectif + [ながら(も)]　／　forme familière / nom + [にもかかわらず]",
        paragraphs: [
          "Avec un verbe d'état ou un adjectif, [ながら] veut dire « **bien que** » : 狭い[ながらも]、快適な部屋 (une chambre petite mais confortable).",
          "[にもかかわらず] est la version **écrite** et formelle : 雨[にもかかわらず]、大勢の人が来た.",
        ],
        examples: [
          {
            ja: "知ってい[ながら]、何も言わなかった。",
            reading: "しってい[ながら]、なにもいわなかった。",
            romaji: "Shitte i[nagara], nani mo iwanakatta.",
            fr: "Bien qu'il le sache, il n'a rien dit.",
          },
          {
            ja: "雨[にもかかわらず]、大勢の人が集まった。",
            reading: "あめ[にもかかわらず]、おおぜいのひとがあつまった。",
            romaji: "Ame [ni mo kakawarazu], oozei no hito ga atsumatta.",
            fr: "Malgré la pluie, beaucoup de gens se sont rassemblés.",
          },
          {
            ja: "狭い[ながらも]、快適な部屋です。",
            reading: "せまい[ながらも]、かいてきなへやです。",
            romaji: "Semai [nagara mo], kaiteki na heya desu.",
            fr: "C'est une chambre petite mais confortable.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "失敗", reading: "しっぱい", fr: "échec" },
      { ja: "反対", reading: "はんたい", fr: "opposition, contraire" },
      { ja: "大勢", reading: "おおぜい", fr: "beaucoup de monde" },
      { ja: "成功", reading: "せいこう", fr: "réussite" },
      { ja: "努力", reading: "どりょく", fr: "effort" },
      { ja: "結局", reading: "けっきょく", fr: "finalement" },
      { ja: "我慢", reading: "がまん", fr: "patience, supporter" },
      { ja: "狭い", reading: "せまい", fr: "étroit, petit" },
    ],
    keyPoints: [
      "Même si (extrême) : [たとえ] … [ても] ; avec un nom : [たとえ] … [でも].",
      "Alors que (reproche) : + [くせに].",
      "Bien que : [ながらも] ; à l'écrit : [にもかかわらず].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Même s'il pleut, le match aura lieu.",
          answer: "たとえ雨が降っても、試合はあります。",
          wrong: [
            "たとえ雨が降ったら、試合はあります。",
            "たとえ雨が降るも、試合はあります。",
            "たとえ雨が降っては、試合はあります。",
          ],
        },
        {
          fr: "Même si j'échoue, je n'abandonne pas.",
          answer: "たとえ失敗しても、あきらめない。",
          wrong: [
            "たとえ失敗すれば、あきらめない。",
            "たとえ失敗したのに、あきらめない。",
            "たとえ失敗するても、あきらめない。",
          ],
        },
        {
          fr: "Même un enfant le sait.",
          answer: "たとえ子どもでも、知っている。",
          wrong: [
            "たとえ子どもだも、知っている。",
            "たとえ子どもなら、知っている。",
            "たとえ子どもくても、知っている。",
          ],
        },
        {
          fr: "Il le sait, et pourtant il ne me le dit pas (agaçant).",
          answer: "知っているくせに、教えてくれない。",
          wrong: [
            "知っているくせで、教えてくれない。",
            "知っているおかげで、教えてくれない。",
            "知っているのくせに、教えてくれない。",
          ],
        },
        {
          fr: "Ce n'est qu'un enfant, et il est insolent.",
          answer: "子どものくせに、生意気だ。",
          wrong: ["子どもくせに、生意気だ。", "子どもなくせに、生意気だ。", "子どものくせで、生意気だ。"],
        },
        {
          fr: "Il critique les autres sans rien faire lui-même.",
          answer: "自分はしないくせに、文句を言う。",
          wrong: [
            "自分はしないせいで、文句を言う。",
            "自分はしなかったくせ、文句を言う。",
            "自分はしないのくせに、文句を言う。",
          ],
        },
        {
          fr: "Bien qu'il le sache, il n'a rien dit.",
          answer: "知っていながら、何も言わなかった。",
          wrong: [
            "知っているながら、何も言わなかった。",
            "知っていながらも、何も言った。",
            "知っていてながら、何も言わなかった。",
          ],
        },
        {
          fr: "Une chambre petite mais confortable",
          answer: "狭いながらも、快適な部屋",
          wrong: ["狭くながらも、快適な部屋", "狭いのながらも、快適な部屋", "狭いながらにも、快適な部屋"],
        },
        {
          fr: "Malgré la pluie, beaucoup de gens sont venus.",
          answer: "雨にもかかわらず、大勢の人が来た。",
          wrong: [
            "雨のにもかかわらず、大勢の人が来た。",
            "雨にもかかわらない、大勢の人が来た。",
            "雨にでもかかわらず、大勢の人が来た。",
          ],
        },
        {
          fr: "Malgré ses efforts, il a échoué.",
          answer: "努力したにもかかわらず、失敗した。",
          wrong: [
            "努力したにもかかわらずで、失敗した。",
            "努力するにかかわらず、失敗した。",
            "努力しないにもかかわらず、失敗した。",
          ],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        {
          fr: "Même s'il pleut, j'y vais.",
          answers: ["たとえ雨が降っても行きます。", "たとえあめがふってもいきます。"],
        },
        {
          fr: "Même si j'échoue, je n'abandonne pas.",
          answers: ["たとえ失敗してもあきらめない。", "たとえしっぱいしてもあきらめない。"],
        },
        {
          fr: "Il le sait, mais il ne dit rien (agaçant).",
          answers: ["知っているくせに何も言わない。", "しっているくせになにもいわない。"],
        },
        {
          fr: "Malgré la pluie, il est venu.",
          answers: [
            "雨にもかかわらず来た。",
            "あめにもかかわらずきた。",
            "雨にもかかわらず来ました。",
            "あめにもかかわらずきました。",
          ],
        },
        {
          fr: "Ce n'est qu'un enfant, mais il est insolent.",
          answers: ["子どものくせに生意気だ。", "こどものくせになまいきだ。"],
        },
        {
          fr: "Bien qu'il le sache, il n'a rien dit.",
          answers: ["知っていながら何も言わなかった。", "しっていながらなにもいわなかった。"],
        },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n4-noni", label: "Plus de phrases avec ～のに" },
  },
];
