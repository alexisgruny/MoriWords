import type { Lesson } from "@/lib/course/lessons";

// Cours N3, partie 2 « Le temps et les quantités » : saisir le moment,
// « seulement », changements et décisions, proportions (ば～ほど).
export const N3_TEMPS_LESSONS: Omit<Lesson, "number" | "kanji">[] = [
  {
    id: "n3-moment",
    title: "Saisir le moment : うちに, 最中に, とたん, ところに",
    minutes: 18,
    summary: "Agir tant qu'il est temps, être interrompu en plein milieu, et « à peine… que ».",
    sections: [
      {
        title: "Tant que c'est possible : うちに",
        formula: "Dictionnaire / ない / adjectif / nom の + [うちに]",
        paragraphs: [
          "[うちに] : « pendant que », un état qui **va changer** : 若い[うちに]旅行したい (voyager tant que je suis jeune).",
          "Avec ない : « avant que » : 暗くならない[うちに]帰ろう. Il décrit aussi un changement qui arrive sans qu'on s'en rende compte : 話している[うちに]、仲良くなった.",
        ],
        examples: [
          {
            ja: "若い[うちに]、いろいろな国に行きたい。",
            reading: "わかい[うちに]、いろいろなくににいきたい。",
            romaji: "Wakai [uchi ni], iroiro na kuni ni ikitai.",
            fr: "Tant que je suis jeune, je veux aller dans plein de pays.",
          },
          {
            ja: "暗くならない[うちに]、帰りましょう。",
            reading: "くらくならない[うちに]、かえりましょう。",
            romaji: "Kuraku naranai [uchi ni], kaerimashou.",
            fr: "Rentrons avant qu'il fasse nuit.",
          },
          {
            ja: "温かい[うちに]食べてください。",
            reading: "あたたかい[うちに]たべてください。",
            romaji: "Atatakai [uchi ni] tabete kudasai.",
            fr: "Mange tant que c'est chaud.",
          },
        ],
        tip: "うちに insiste sur un moment qui va **finir** ; 間に donne seulement une période.",
      },
      {
        title: "En plein milieu : 最中に",
        tip: "Avec un verbe, [最中に] demande la forme en ている : 食べている[最中に], jamais 食べる最中に.",
        formula: "ている / nom の + [最中に]",
        paragraphs: [
          "[最中に] : au beau milieu d'une action, souvent quand quelque chose l'**interrompt** : 会議の[最中に]電話が鳴った.",
          "Le moment est précis et l'on est occupé. Pour toute une période, on emploie 間 : 夏休みの間.",
        ],
        examples: [
          {
            ja: "食事の[最中に]、地震があった。",
            reading: "しょくじの[さいちゅうに]、じしんがあった。",
            romaji: "Shokuji no [saichuu ni], jishin ga atta.",
            fr: "En plein repas, il y a eu un tremblement de terre.",
          },
          {
            ja: "話している[最中に]、電話が鳴った。",
            reading: "はなしている[さいちゅうに]、でんわがなった。",
            romaji: "Hanashite iru [saichuu ni], denwa ga natta.",
            fr: "Au beau milieu de la conversation, le téléphone a sonné.",
          },
          {
            ja: "試験の[最中に]、お腹が痛くなった。",
            reading: "しけんの[さいちゅうに]、おなかがいたくなった。",
            romaji: "Shiken no [saichuu ni], onaka ga itaku natta.",
            fr: "En plein examen, j'ai eu mal au ventre.",
          },
        ],
      },
      {
        title: "Au moment même : とたん, ところに",
        formula: "Verbe en た + [とたん(に)]　／　dictionnaire, ている ou た + [ところに]",
        paragraphs: [
          "[たとたん] : « à peine… que », une chose **inattendue** arrive juste après : 立ち上がった[とたん]、頭が痛くなった.",
          "[ところに] (ou ところへ) : quelqu'un ou quelque chose arrive juste à ce moment-là : 出かける[ところに]、友達が来た.",
        ],
        examples: [
          {
            ja: "家を出た[とたん]、雨が降り出した。",
            reading: "いえをでた[とたん]、あめがふりだした。",
            romaji: "Ie o deta [totan], ame ga furidashita.",
            fr: "À peine sorti·e de chez moi, il s'est mis à pleuvoir.",
          },
          {
            ja: "ちょうど出かける[ところに]、母から電話があった。",
            reading: "ちょうどでかける[ところに]、ははからでんわがあった。",
            romaji: "Choudo dekakeru [tokoro ni], haha kara denwa ga atta.",
            fr: "Juste au moment où je sortais, ma mère a téléphoné.",
          },
          {
            ja: "窓を開けた[とたん]、虫が入ってきた。",
            reading: "まどをあけた[とたん]、むしがはいってきた。",
            romaji: "Mado o aketa [totan], mushi ga haitte kita.",
            fr: "À peine la fenêtre ouverte, un insecte est entré.",
          },
        ],
        tip: "とたん décrit une surprise : pas de volonté ni de demande après (着いたとたん、電話してください est faux).",
      },
    ],
    vocabulary: [
      { ja: "若い", reading: "わかい", fr: "jeune" },
      { ja: "暗い", reading: "くらい", fr: "sombre" },
      { ja: "地震", reading: "じしん", fr: "tremblement de terre" },
      { ja: "鳴る", reading: "なる", fr: "sonner, retentir" },
      { ja: "途中", reading: "とちゅう", fr: "en chemin, au milieu" },
      { ja: "急に", reading: "きゅうに", fr: "soudain" },
      { ja: "温かい", reading: "あたたかい", fr: "chaud (plat, boisson)" },
      { ja: "仲", reading: "なか", fr: "relation (仲がいい : bien s'entendre)" },
    ],
    keyPoints: [
      "Tant que : + [うちに] ; avant que : ない + [うちに].",
      "En plein milieu : ている / nom の + [最中に].",
      "À peine… que : た + [とたん] ; juste à ce moment : + [ところに].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Tant que je suis jeune, je veux voyager.",
          answer: "若いうちに、旅行したい。",
          wrong: ["若いのうちに、旅行したい。", "若かったうちに、旅行したい。", "若いとたんに、旅行したい。"],
        },
        {
          fr: "Rentrons avant qu'il fasse nuit.",
          answer: "暗くならないうちに、帰りましょう。",
          wrong: [
            "暗くなるうちに、帰りましょう。",
            "暗くならないとたん、帰りましょう。",
            "暗くなったうちに、帰りましょう。",
          ],
        },
        {
          fr: "Mange tant que c'est chaud.",
          answer: "温かいうちに食べてください。",
          wrong: ["温かいとたんに食べてください。", "温かい最中に食べてください。", "温かいなうちに食べてください。"],
        },
        {
          fr: "En plein repas, il y a eu un séisme.",
          answer: "食事の最中に、地震があった。",
          wrong: ["食事最中に、地震があった。", "食事のとたん、地震があった。", "食事したとたんに、地震があった。"],
        },
        {
          fr: "Au beau milieu de la réunion, le téléphone a sonné.",
          answer: "会議の最中に、電話が鳴った。",
          wrong: ["会議したとたん、電話が鳴った。", "会議の最中な、電話が鳴った。", "会議するうちに、電話が鳴った。"],
        },
        {
          fr: "À peine sorti·e, il s'est mis à pleuvoir.",
          answer: "家を出たとたん、雨が降り出した。",
          wrong: [
            "家を出るとたん、雨が降り出した。",
            "家を出たうちに、雨が降り出した。",
            "家を出る最中に、雨が降り出した。",
          ],
        },
        {
          fr: "À peine levé·e, j'ai eu mal à la tête.",
          answer: "立ち上がったとたん、頭が痛くなった。",
          wrong: [
            "立ち上がるとたん、頭が痛くなった。",
            "立ち上がった最中、頭が痛くなった。",
            "立ち上がるうちに、頭が痛くなった。",
          ],
        },
        {
          fr: "Juste au moment où je sortais, un ami est venu.",
          answer: "出かけるところに、友達が来た。",
          wrong: ["出かけるうちに、友達が来た。", "出かけるの最中に、友達が来た。", "出かけたところに、友達が来た。"],
        },
        {
          fr: "En parlant, nous sommes devenus amis.",
          answer: "話しているうちに、仲良くなった。",
          wrong: ["話したうちに、仲良くなった。", "話しているとたん、仲良くなった。", "話す最中に、仲良くなった。"],
        },
        {
          fr: "Fais-le tant que tu t'en souviens.",
          answer: "覚えているうちに、やってください。",
          wrong: [
            "覚えているとたん、やってください。",
            "覚えたうちに、やってください。",
            "忘れたうちに、やってください。",
          ],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        {
          fr: "Je veux voyager tant que je suis jeune.",
          answers: [
            "若いうちに旅行したい。",
            "わかいうちにりょこうしたい。",
            "若いうちに旅行したいです。",
            "わかいうちにりょこうしたいです。",
          ],
        },
        {
          fr: "Mange tant que c'est chaud.",
          answers: ["温かいうちに食べてください。", "あたたかいうちにたべてください。"],
        },
        {
          fr: "Rentrons avant qu'il fasse nuit.",
          answers: ["暗くならないうちに帰りましょう。", "くらくならないうちにかえりましょう。"],
        },
        {
          fr: "Le téléphone a sonné en plein repas.",
          answers: [
            "食事の最中に電話が鳴った。",
            "しょくじのさいちゅうにでんわがなった。",
            "食事の最中に電話が鳴りました。",
            "しょくじのさいちゅうにでんわがなりました。",
          ],
        },
        {
          fr: "À peine sorti·e, il a plu.",
          answers: [
            "出たとたん、雨が降った。",
            "でたとたん、あめがふった。",
            "出たとたん、雨が降りました。",
            "でたとたん、あめがふりました。",
          ],
        },
        {
          fr: "Au moment où je sortais, un ami est venu.",
          answers: [
            "出かけるところに友達が来た。",
            "でかけるところにともだちがきた。",
            "出かけるところに友達が来ました。",
            "でかけるところにともだちがきました。",
          ],
        },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n3-tokoro-da", label: "Plus de phrases avec ～ところだ" },
  },
  {
    id: "n3-seulement",
    title: "Seulement, rien que : だけ, しか, ばかり, こそ",
    minutes: 15,
    summary: "Dire « seulement » de façon neutre ou avec regret, « ne faire que », et insister avec こそ.",
    sections: [
      {
        title: "だけ et しか～ない",
        formula: "Nom + [だけ] (seulement, neutre)　／　nom + [しか] + verbe négatif (rien que, regret)",
        paragraphs: [
          "[だけ] : « seulement », un constat neutre : 一つ[だけ]ください.",
          "[しか]～ない : même sens, mais on insiste sur le **peu** ; le verbe est toujours négatif : 千円[しか]ありません (je n'ai que mille yens).",
        ],
        examples: [
          {
            ja: "日本語は少し[だけ]話せます。",
            reading: "にほんごはすこし[だけ]はなせます。",
            romaji: "Nihongo wa sukoshi [dake] hanasemasu.",
            fr: "Je parle juste un peu japonais.",
          },
          {
            ja: "財布に千円[しか]ありません。",
            reading: "さいふにせんえん[しか]ありません。",
            romaji: "Saifu ni sen'en [shika] arimasen.",
            fr: "Je n'ai que mille yens dans mon portefeuille.",
          },
          {
            ja: "昨日は三時間[しか]寝なかった。",
            reading: "きのうはさんじかん[しか]ねなかった。",
            romaji: "Kinou wa sanjikan [shika] nenakatta.",
            fr: "Hier, je n'ai dormi que trois heures.",
          },
        ],
        tip: "しか demande **toujours** un verbe négatif : 千円しかあります est faux.",
      },
      {
        title: "Ne faire que : ばかり",
        formula: "Nom + [ばかり]　／　verbe en て + [ばかりいる]　／　verbe en た + [ばかり] (venir de)",
        paragraphs: [
          "[ばかり] : « que ça, tout le temps », souvent un **reproche** : 甘い物[ばかり]食べる, 遊んで[ばかりいる].",
          "Après la forme en た, c'est « venir de » (vu au N4) : 着いた[ばかり].",
        ],
        examples: [
          {
            ja: "弟は遊んで[ばかりいる]。",
            reading: "おとうとはあそんで[ばかりいる]。",
            romaji: "Otouto wa asonde [bakari iru].",
            fr: "Mon petit frère ne fait que s'amuser.",
          },
          {
            ja: "最近、雨[ばかり]ですね。",
            reading: "さいきん、あめ[ばかり]ですね。",
            romaji: "Saikin, ame [bakari] desu ne.",
            fr: "Ces temps-ci, il ne fait que pleuvoir.",
          },
          {
            ja: "日本に来た[ばかり]なので、まだ友達がいない。",
            reading: "にほんにきた[ばかり]なので、まだともだちがいない。",
            romaji: "Nihon ni kita [bakari] na node, mada tomodachi ga inai.",
            fr: "Je viens d'arriver au Japon, alors je n'ai pas encore d'amis.",
          },
        ],
        tip: "Avec un verbe : forme en て + [ばかりいる] (遊んでばかりいる), pas 遊ぶばかり.",
      },
      {
        title: "C'est justement… : こそ",
        tip: "こそ remplace は ou が : 今年[こそ], jamais 今年はこそ.",
        formula: "Nom + [こそ] (justement, précisément)",
        paragraphs: [
          "[こそ] met en valeur avec force : 今年[こそ]合格したい (cette année, c'est la bonne !).",
          "Réponse polie : こちら[こそ] (c'est moi qui vous remercie), après よろしく ou ありがとう.",
        ],
        examples: [
          {
            ja: "今年[こそ]、日本に行きたい。",
            reading: "ことし[こそ]、にほんにいきたい。",
            romaji: "Kotoshi [koso], Nihon ni ikitai.",
            fr: "Cette année, c'est décidé, je vais au Japon.",
          },
          {
            ja: "「ありがとう。」「こちら[こそ]。」",
            reading: "「ありがとう。」「こちら[こそ]。」",
            romaji: "« Arigatou. » « Kochira [koso]. »",
            fr: "« Merci. » « C'est moi qui te remercie. »",
          },
          {
            ja: "次[こそ]勝ちたい。",
            reading: "つぎ[こそ]かちたい。",
            romaji: "Tsugi [koso] kachitai.",
            fr: "La prochaine fois, je veux vraiment gagner.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "甘い", reading: "あまい", fr: "sucré" },
      { ja: "財布", reading: "さいふ", fr: "portefeuille" },
      { ja: "全然", reading: "ぜんぜん", fr: "pas du tout" },
      { ja: "合格", reading: "ごうかく", fr: "réussite (examen)" },
      { ja: "残る", reading: "のこる", fr: "rester" },
      { ja: "足りる", reading: "たりる", fr: "suffire" },
      { ja: "文句", reading: "もんく", fr: "plainte, reproche" },
      { ja: "毎晩", reading: "まいばん", fr: "tous les soirs" },
    ],
    keyPoints: [
      "Seulement : [だけ] (neutre) ; rien que : [しか] + négatif.",
      "Ne faire que : nom + [ばかり], verbe en て + [ばかりいる].",
      "Justement : nom + [こそ] ; こちら[こそ] (c'est moi qui…).",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Je n'ai que mille yens.",
          answer: "千円しかありません。",
          wrong: ["千円しかあります。", "千円だけありません。", "千円ばかりあります。"],
        },
        {
          fr: "Un seul, s'il vous plaît.",
          answer: "一つだけください。",
          wrong: ["一つしかください。", "一つばかりください。", "一つこそください。"],
        },
        {
          fr: "Mon petit frère ne fait que jouer.",
          answer: "弟は遊んでばかりいる。",
          wrong: ["弟は遊ぶばかりいる。", "弟は遊んでしかいる。", "弟は遊んだばかりいる。"],
        },
        {
          fr: "Ces temps-ci, il ne fait que pleuvoir.",
          answer: "最近、雨ばかりですね。",
          wrong: ["最近、雨しかですね。", "最近、雨こそですね。", "最近、雨のばかりですね。"],
        },
        {
          fr: "Cette année, c'est la bonne : je veux réussir.",
          answer: "今年こそ合格したい。",
          wrong: ["今年しか合格したい。", "今年ばかり合格したい。", "今年だけ合格したい。"],
        },
        {
          fr: "« Merci. » « C'est moi qui te remercie. »",
          answer: "こちらこそ。",
          wrong: ["こちらだけ。", "こちらばかり。", "こちらしか。"],
        },
        {
          fr: "Seul Tanaka est venu.",
          answer: "田中さんしか来なかった。",
          wrong: ["田中さんしか来た。", "田中さんばかり来なかった。", "田中さんだけ来なかった。"],
        },
        {
          fr: "Je ne mange que des sucreries.",
          answer: "甘い物ばかり食べている。",
          wrong: ["甘い物しか食べている。", "甘い物こそ食べている。", "甘い物のばかり食べている。"],
        },
        {
          fr: "Je parle juste un peu.",
          answer: "少しだけ話せます。",
          wrong: ["少ししか話せます。", "少しこそ話せます。", "少しだけで話せます。"],
        },
        {
          fr: "Il ne reste que cinq minutes.",
          answer: "あと五分しかない。",
          wrong: ["あと五分しかある。", "あと五分ばかりない。", "あと五分だけない。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "Je n'ai que mille yens.", answers: ["千円しかありません。", "せんえんしかありません。"] },
        { fr: "Un seul, s'il vous plaît.", answers: ["一つだけください。", "ひとつだけください。"] },
        {
          fr: "Il ne fait que jouer.",
          answers: ["遊んでばかりいる。", "あそんでばかりいる。", "遊んでばかりいます。", "あそんでばかりいます。"],
        },
        {
          fr: "Cette année, je veux réussir (c'est la bonne).",
          answers: [
            "今年こそ合格したい。",
            "ことしこそごうかくしたい。",
            "今年こそ合格したいです。",
            "ことしこそごうかくしたいです。",
          ],
        },
        { fr: "C'est moi qui vous remercie.", answers: ["こちらこそ。"] },
        {
          fr: "Seul Tanaka est venu.",
          answers: [
            "田中さんしか来なかった。",
            "たなかさんしかこなかった。",
            "田中さんしか来ませんでした。",
            "たなかさんしかきませんでした。",
          ],
        },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n3-bakari", label: "Plus de phrases avec ～ばかり" },
  },
  {
    id: "n3-changer",
    title: "Changer et décider : ていく, てくる, ようになる, ことにする",
    minutes: 18,
    summary: "Décrire un changement vers l'avenir ou jusqu'à maintenant, une nouvelle habitude, et une décision.",
    sections: [
      {
        title: "Vers l'avenir ou jusqu'à maintenant : ていく, てくる",
        formula: "Verbe en て + [いく] (à partir de maintenant)　／　verbe en て + [くる] (jusqu'à maintenant)",
        paragraphs: [
          "Avec un verbe de changement, [ていく] regarde vers l'**avenir** : これから寒くなっ[ていく]. [てくる] décrit un changement qui **arrive jusqu'à nous** : 日本語がわかっ[てきた] (je commence à comprendre).",
          "てくる sert aussi pour « aller faire et revenir » : ちょっと買い物に行っ[てきます].",
        ],
        examples: [
          {
            ja: "これから、もっと暑くなっ[ていく]でしょう。",
            reading: "これから、もっとあつくなっ[ていく]でしょう。",
            romaji: "Korekara, motto atsuku nat[te iku] deshou.",
            fr: "À partir de maintenant, il va faire de plus en plus chaud.",
          },
          {
            ja: "最近、日本語がわかっ[てきました]。",
            reading: "さいきん、にほんごがわかっ[てきました]。",
            romaji: "Saikin, nihongo ga wakat[te kimashita].",
            fr: "Ces derniers temps, je commence à comprendre le japonais.",
          },
          {
            ja: "ちょっとコンビニに行っ[てきます]。",
            reading: "ちょっとコンビニにいっ[てきます]。",
            romaji: "Chotto konbini ni it[te kimasu].",
            fr: "Je fais un saut à la supérette (et je reviens).",
          },
        ],
        tip: "雨が降ってきた = il commence à pleuvoir (le changement arrive jusqu'à nous).",
      },
      {
        title: "Petit à petit : ようになる, なくなる",
        tip: "Pour une capacité, le verbe se met au potentiel : 読める[ようになった]. 読むようになった parle d'une nouvelle habitude.",
        formula: "Dictionnaire / potentiel + [ようになる]　／　verbe en ない sans い + [くなる]",
        paragraphs: [
          "[ようになる] : un **changement progressif** d'habitude ou de capacité : 自分で弁当を作る[ようになった].",
          "Pour une habitude qui s'arrête : [なくなる] : テレビを見[なくなった] (je ne regarde plus la télé).",
        ],
        examples: [
          {
            ja: "毎朝、自分で弁当を作る[ようになりました]。",
            reading: "まいあさ、じぶんでべんとうをつくる[ようになりました]。",
            romaji: "Maiasa, jibun de bentou o tsukuru [you ni narimashita].",
            fr: "Je me suis mis·e à préparer mon bento moi-même tous les matins.",
          },
          {
            ja: "忙しくて、テレビを見[なくなった]。",
            reading: "いそがしくて、テレビをみ[なくなった]。",
            romaji: "Isogashikute, terebi o mi[naku natta].",
            fr: "Je suis trop occupé·e : je ne regarde plus la télé.",
          },
          {
            ja: "毎日練習して、漢字が読める[ようになった]。",
            reading: "まいにちれんしゅうして、かんじがよめる[ようになった]。",
            romaji: "Mainichi renshuu shite, kanji ga yomeru [you ni natta].",
            fr: "À force de m'entraîner tous les jours, je sais maintenant lire les kanji.",
          },
        ],
      },
      {
        title: "Décider, ou c'est décidé : ことにする, ことになる",
        formula: "～[ことにする] (je décide)　～[ことになる] (c'est décidé pour moi)　～[ことにしている] (ma règle)",
        paragraphs: [
          "[ことにする] : décision **personnelle** ; [ことになる] : décision venue de l'extérieur (entreprise, circonstances), plus modeste.",
          "Au ている : [ことにしている] = une règle que je me suis fixée ; [ことになっている] = une règle établie.",
        ],
        examples: [
          {
            ja: "来年から一人で暮らす[ことにしました]。",
            reading: "らいねんからひとりでくらす[ことにしました]。",
            romaji: "Rainen kara hitori de kurasu [koto ni shimashita].",
            fr: "J'ai décidé de vivre seul·e à partir de l'année prochaine.",
          },
          {
            ja: "四月から東京の本社で働く[ことになりました]。",
            reading: "しがつからとうきょうのほんしゃではたらく[ことになりました]。",
            romaji: "Shigatsu kara Toukyou no honsha de hataraku [koto ni narimashita].",
            fr: "Il a été décidé que je travaillerai au siège de Tokyo à partir d'avril.",
          },
          {
            ja: "寝る前にスマホを見ない[ことにしています]。",
            reading: "ねるまえにスマホをみない[ことにしています]。",
            romaji: "Neru mae ni sumaho o minai [koto ni shite imasu].",
            fr: "Je me suis fixé comme règle de ne pas regarder mon téléphone avant de dormir.",
          },
        ],
        tip: "Annoncer un mariage ou une mutation avec ことになりました est plus **modeste** que ことにしました.",
      },
    ],
    vocabulary: [
      { ja: "暮らす", reading: "くらす", fr: "vivre (au quotidien)" },
      { ja: "自分", reading: "じぶん", fr: "soi-même" },
      { ja: "変わる", reading: "かわる", fr: "changer" },
      { ja: "増える", reading: "ふえる", fr: "augmenter" },
      { ja: "減る", reading: "へる", fr: "diminuer" },
      { ja: "慣れる", reading: "なれる", fr: "s'habituer" },
      { ja: "習慣", reading: "しゅうかん", fr: "habitude" },
      { ja: "弁当", reading: "べんとう", fr: "panier-repas" },
    ],
    keyPoints: [
      "Vers l'avenir : [ていく] ; jusqu'à maintenant : [てくる] ; aller et revenir : [てくる].",
      "Nouvelle habitude : [ようになる] ; habitude perdue : [なくなる].",
      "Je décide : [ことにする] ; c'est décidé : [ことになる] ; règle : [ことにしている].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Il va faire de plus en plus froid (à partir de maintenant).",
          answer: "これから寒くなっていくでしょう。",
          wrong: [
            "これから寒くなっていったでしょう。",
            "これから寒いになっていくでしょう。",
            "これから寒くなってきたでしょう。",
          ],
        },
        {
          fr: "Je commence à comprendre le japonais.",
          answer: "日本語がわかってきました。",
          wrong: ["日本語がわかっていきました。", "日本語がわかるてきました。", "日本語がわかってしまいました。"],
        },
        {
          fr: "Je fais un saut à la supérette.",
          answer: "コンビニに行ってきます。",
          wrong: ["コンビニに行っていきます。", "コンビニに行きてきます。", "コンビニに行ってくります。"],
        },
        {
          fr: "Je me suis mis·e à me lever tôt.",
          answer: "早く起きるようになりました。",
          wrong: ["早く起きることになりました。", "早く起きようになりました。", "早く起きるようにしました。"],
        },
        {
          fr: "Je ne regarde plus la télé.",
          answer: "テレビを見なくなりました。",
          wrong: ["テレビを見ないになりました。", "テレビを見なくにしました。", "テレビを見るようになりました。"],
        },
        {
          fr: "J'ai décidé de vivre seul·e.",
          answer: "一人で暮らすことにしました。",
          wrong: ["一人で暮らすことになりました。", "一人で暮らすようにしました。", "一人で暮らすようになりました。"],
        },
        {
          fr: "Il a été décidé que je travaillerai à Tokyo.",
          answer: "東京で働くことになりました。",
          wrong: ["東京で働くことにしました。", "東京で働くようになりました。", "東京で働くことになっています。"],
        },
        {
          fr: "À la maison, on enlève ses chaussures (c'est la règle).",
          answer: "家の中では靴を脱ぐことになっています。",
          wrong: [
            "家の中では靴を脱ぐことにしています。",
            "家の中では靴を脱ぐようになっています。",
            "家の中では靴を脱ぐことになりました。",
          ],
        },
        {
          fr: "Je me suis fixé de ne pas boire d'alcool.",
          answer: "お酒を飲まないことにしています。",
          wrong: [
            "お酒を飲まないことになっています。",
            "お酒を飲まないようになっています。",
            "お酒を飲まないのことにしています。",
          ],
        },
        {
          fr: "Il commence à pleuvoir.",
          answer: "雨が降ってきました。",
          wrong: ["雨が降っていきました。", "雨が降るてきました。", "雨が降ってしまいました。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "J'y vais et je reviens.", answers: ["行ってきます。", "いってきます。"] },
        { fr: "Je commence à comprendre.", answers: ["わかってきました。", "わかってきた。", "分かってきました。"] },
        {
          fr: "Je me suis mis·e à me lever tôt.",
          answers: ["早く起きるようになりました。", "はやくおきるようになりました。"],
        },
        {
          fr: "J'ai décidé d'aller au Japon.",
          answers: ["日本に行くことにしました。", "にほんにいくことにしました。"],
        },
        {
          fr: "Il a été décidé que je déménage.",
          answers: ["引っ越すことになりました。", "ひっこすことになりました。"],
        },
        { fr: "Je ne mange plus de viande.", answers: ["肉を食べなくなりました。", "にくをたべなくなりました。"] },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n3-koto-ni-suru", label: "Plus de phrases avec ～ことにする" },
  },
  {
    id: "n3-proportion",
    title: "Plus…, plus… : ば～ほど, につれて, ほど",
    minutes: 15,
    summary: "Dire que deux choses changent ensemble, et exprimer un degré (« à en pleurer », « pas aussi… que »).",
    sections: [
      {
        title: "Plus…, plus… : ば～ほど",
        tip: "C'est le même mot qui revient deux fois : 練習すれ[ば]する[ほど], 安けれ[ば]安い[ほど].",
        formula: "Forme en [ば] + même mot au dictionnaire + [ほど]",
        paragraphs: [
          "On répète le même mot : forme en ば, puis forme du dictionnaire + [ほど] : 練習すれ[ば]する[ほど]、上手になる.",
          "Pour un adjectif en い : 広けれ[ば]広い[ほど]. On peut aussi omettre la partie en ば : 練習する[ほど]上手になる.",
        ],
        examples: [
          {
            ja: "練習すれ[ば]する[ほど]、上手になります。",
            reading: "れんしゅうすれ[ば]する[ほど]、じょうずになります。",
            romaji: "Renshuu sure[ba] suru [hodo], jouzu ni narimasu.",
            fr: "Plus on s'entraîne, plus on devient doué.",
          },
          {
            ja: "考えれ[ば]考える[ほど]、わからなくなる。",
            reading: "かんがえれ[ば]かんがえる[ほど]、わからなくなる。",
            romaji: "Kangaere[ba] kangaeru [hodo], wakaranaku naru.",
            fr: "Plus j'y pense, moins je comprends.",
          },
          {
            ja: "部屋は広けれ[ば]広い[ほど]いい。",
            reading: "へやはひろけれ[ば]ひろい[ほど]いい。",
            romaji: "Heya wa hirokere[ba] hiroi [hodo] ii.",
            fr: "Plus la chambre est grande, mieux c'est.",
          },
        ],
      },
      {
        title: "Au fur et à mesure : につれて, に従って",
        formula: "Dictionnaire / nom + [につれて] / [に従って]",
        paragraphs: [
          "[につれて] : un changement **entraîne** l'autre, progressivement : 時間がたつ[につれて]、町は変わっていった.",
          "[に従って] a le même sens, un peu plus formel ; il veut aussi dire « en suivant » une règle : 指示[に従って]ください.",
        ],
        examples: [
          {
            ja: "時間がたつ[につれて]、町は変わっていった。",
            reading: "じかんがたつ[につれて]、まちはかわっていった。",
            romaji: "Jikan ga tatsu [ni tsurete], machi wa kawatte itta.",
            fr: "Avec le temps, la ville a changé petit à petit.",
          },
          {
            ja: "上に登る[に従って]、寒くなった。",
            reading: "うえにのぼる[にしたがって]、さむくなった。",
            romaji: "Ue ni noboru [ni shitagatte], samuku natta.",
            fr: "Plus on montait, plus il faisait froid.",
          },
          {
            ja: "係の人の指示[に従って]ください。",
            reading: "かかりのひとのしじ[にしたがって]ください。",
            romaji: "Kakari no hito no shiji [ni shitagatte] kudasai.",
            fr: "Suivez les instructions du personnel, s'il vous plaît.",
          },
        ],
        tip: "Les deux côtés doivent **changer** progressivement : pas de verbe ponctuel (着く, 始まる) avec につれて.",
      },
      {
        title: "À tel point que : ほど",
        formula: "～[ほど] (au point de)　／　A は B + [ほど]～ない (A n'est pas aussi… que B)",
        paragraphs: [
          "[ほど] indique un **degré** : 泣きたい[ほど]うれしい (heureux à en pleurer).",
          "Avec un négatif, il compare : 今年の夏は去年[ほど]暑くない (cet été n'est pas aussi chaud que l'an dernier).",
        ],
        examples: [
          {
            ja: "死ぬ[ほど]疲れた。",
            reading: "しぬ[ほど]つかれた。",
            romaji: "Shinu [hodo] tsukareta.",
            fr: "Je suis mort·e de fatigue.",
          },
          {
            ja: "今年の夏は去年[ほど]暑くない。",
            reading: "ことしのなつはきょねん[ほど]あつくない。",
            romaji: "Kotoshi no natsu wa kyonen [hodo] atsukunai.",
            fr: "Cet été n'est pas aussi chaud que l'an dernier.",
          },
          {
            ja: "泣きたい[ほど]うれしかった。",
            reading: "なきたい[ほど]うれしかった。",
            romaji: "Nakitai [hodo] ureshikatta.",
            fr: "J'étais tellement content que j'en aurais pleuré.",
          },
        ],
        tip: "A は B ほど～ない compare toujours avec une **négation** : 去年ほど暑い est faux.",
      },
    ],
    vocabulary: [
      { ja: "守る", reading: "まもる", fr: "respecter, protéger" },
      { ja: "指示", reading: "しじ", fr: "instruction" },
      { ja: "経験", reading: "けいけん", fr: "expérience" },
      { ja: "弱い", reading: "よわい", fr: "faible" },
      { ja: "変化", reading: "へんか", fr: "changement" },
      { ja: "程度", reading: "ていど", fr: "degré, niveau" },
      { ja: "比べる", reading: "くらべる", fr: "comparer" },
      { ja: "去年", reading: "きょねん", fr: "l'année dernière" },
    ],
    keyPoints: [
      "Plus…, plus… : forme en [ば] + même mot + [ほど].",
      "Au fur et à mesure : [につれて] / [に従って] ; suivre : nom + [に従う].",
      "Degré : + [ほど] ; pas aussi… que : B [ほど] + négatif.",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Plus on s'entraîne, plus on progresse.",
          answer: "練習すればするほど、上手になる。",
          wrong: [
            "練習するばするほど、上手になる。",
            "練習すればしたほど、上手になる。",
            "練習しればするほど、上手になる。",
          ],
        },
        {
          fr: "Plus c'est grand, mieux c'est.",
          answer: "広ければ広いほどいい。",
          wrong: ["広いれば広いほどいい。", "広ければ広くほどいい。", "広ければ広いのほどいい。"],
        },
        {
          fr: "Plus j'y pense, moins je comprends.",
          answer: "考えれば考えるほど、わからなくなる。",
          wrong: [
            "考えるば考えるほど、わからなくなる。",
            "考えれば考えたほど、わからなくなる。",
            "考えれば考えるほどで、わからなくなる。",
          ],
        },
        {
          fr: "Avec le temps, la ville a changé.",
          answer: "時間がたつにつれて、町は変わった。",
          wrong: [
            "時間がたったにつれて、町は変わった。",
            "時間がたつにつれる、町は変わった。",
            "時間がたちにつれて、町は変わった。",
          ],
        },
        {
          fr: "Plus on montait, plus il faisait froid.",
          answer: "上に登るに従って、寒くなった。",
          wrong: [
            "上に登るに従った、寒くなった。",
            "上に登ったに従って、寒くなった。",
            "上に登りに従って、寒くなった。",
          ],
        },
        {
          fr: "Suivez les instructions.",
          answer: "指示に従ってください。",
          wrong: ["指示を従ってください。", "指示につれてください。", "指示に従いてください。"],
        },
        {
          fr: "Je suis mort·e de fatigue.",
          answer: "死ぬほど疲れた。",
          wrong: ["死ぬばかり疲れた。", "死んだほど疲れた。", "死ぬのほど疲れた。"],
        },
        {
          fr: "Aujourd'hui, il ne fait pas aussi froid qu'hier.",
          answer: "今日は昨日ほど寒くない。",
          wrong: ["今日は昨日ほど寒い。", "今日は昨日ほど寒くなる。", "今日は昨日のほど寒くない。"],
        },
        {
          fr: "Heureux·se à en pleurer.",
          answer: "泣きたいほどうれしい。",
          wrong: ["泣きたいばうれしい。", "泣きたいにつれてうれしい。", "泣きたくほどうれしい。"],
        },
        {
          fr: "En grandissant, il est devenu calme.",
          answer: "大きくなるにつれて、静かになった。",
          wrong: [
            "大きくなったにつれて、静かになった。",
            "大きいになるにつれて、静かになった。",
            "大きくなるにつれで、静かになった。",
          ],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        {
          fr: "Plus on s'entraîne, plus on progresse.",
          answers: [
            "練習すればするほど上手になる。",
            "れんしゅうすればするほどじょうずになる。",
            "練習すればするほど上手になります。",
            "れんしゅうすればするほどじょうずになります。",
          ],
        },
        {
          fr: "Plus c'est grand, mieux c'est.",
          answers: [
            "広ければ広いほどいい。",
            "ひろければひろいほどいい。",
            "大きければ大きいほどいい。",
            "おおきければおおきいほどいい。",
          ],
        },
        { fr: "Suivez les instructions.", answers: ["指示に従ってください。", "しじにしたがってください。"] },
        {
          fr: "Je suis mort·e de fatigue.",
          answers: ["死ぬほど疲れた。", "しぬほどつかれた。", "死ぬほど疲れました。", "しぬほどつかれました。"],
        },
        {
          fr: "Il ne fait pas aussi froid qu'hier.",
          answers: [
            "昨日ほど寒くない。",
            "きのうほどさむくない。",
            "昨日ほど寒くないです。",
            "きのうほどさむくないです。",
          ],
        },
        {
          fr: "Plus j'y pense, moins je comprends.",
          answers: ["考えれば考えるほどわからなくなる。", "かんがえればかんがえるほどわからなくなる。"],
        },
      ],
    },
  },
];
