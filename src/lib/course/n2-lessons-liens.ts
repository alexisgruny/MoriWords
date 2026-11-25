import type { Lesson } from "@/lib/course/lessons";

// Cours N2, partie 3 « Contrastes et causes » : ものの / とはいえ / 反面,
// をはじめ / に加えて / ばかりか, points de vue (にしては, わりに), causes
// nuancées (ことから, だけに, あまり, ばかりに).
export const N2_LIENS_LESSONS: Omit<Lesson, "number" | "kanji">[] = [
  {
    id: "n2-contraste",
    title: "Pourtant : ものの, とはいえ, 反面, 一方で",
    minutes: 15,
    summary:
      "Admettre un fait sans que la suite suive, nuancer une affirmation, et montrer les deux faces d'une chose.",
    sections: [
      {
        title: "Certes…, mais : ものの",
        tip: "Après ものの, pas de demande ni de volonté : on n'y met pas ～てください ou ～たい.",
        formula: "Forme familière + [ものの]",
        paragraphs: [
          "[ものの] : on admet un fait, mais la suite **ne suit pas** : 買った[ものの]、一度も使っていない.",
          "C'est plus écrit que けれども.",
          "Avec un nom ou un adjectif en な, on ajoute である : 学生であるものの (bien qu'étudiant).",
        ],
        examples: [
          {
            ja: "免許は取った[ものの]、ほとんど運転していない。",
            reading: "めんきょはとった[ものの]、ほとんどうんてんしていない。",
            romaji: "Menkyo wa totta [monono], hotondo unten shite inai.",
            fr: "J'ai certes eu mon permis, mais je ne conduis presque jamais.",
          },
          {
            ja: "頭ではわかっている[ものの]、なかなか実行できない。",
            reading: "あたまではわかっている[ものの]、なかなかじっこうできない。",
            romaji: "Atama de wa wakatte iru [monono], nakanaka jikkou dekinai.",
            fr: "Je le comprends dans ma tête, mais j'ai du mal à passer à l'acte.",
          },
          {
            ja: "ギターを買った[ものの]、一度も弾いていない。",
            reading: "ギターをかった[ものの]、いちどもひいていない。",
            romaji: "Gitaa o katta [monono], ichido mo hiite inai.",
            fr: "J'ai bien acheté une guitare, mais je n'en ai jamais joué.",
          },
        ],
      },
      {
        title: "Même si c'est vrai : とはいえ",
        tip: "[とはいえ] peut aussi ouvrir une phrase, comme « cela dit » : とはいえ、まだ時間はある.",
        formula: "Forme familière / nom + [とはいえ]",
        paragraphs: [
          "[とはいえ] : « même si c'est vrai… », on **nuance** une affirmation : 春[とはいえ]、まだ寒い.",
          "C'est plus écrit que けど. On l'emploie pour tempérer un argument : 便利とはいえ、高すぎる.",
        ],
        examples: [
          {
            ja: "春[とはいえ]、朝晩はまだ寒い。",
            reading: "はる[とはいえ]、あさばんはまださむい。",
            romaji: "Haru [to wa ie], asaban wa mada samui.",
            fr: "C'est le printemps, certes, mais matin et soir il fait encore froid.",
          },
          {
            ja: "安い[とはいえ]、品質が悪いわけではない。",
            reading: "やすい[とはいえ]、ひんしつがわるいわけではない。",
            romaji: "Yasui [to wa ie], hinshitsu ga warui wake de wa nai.",
            fr: "C'est bon marché, mais ce n'est pas pour autant de mauvaise qualité.",
          },
          {
            ja: "日本に十年住んでいる[とはいえ]、敬語はまだ難しい。",
            reading: "にほんにじゅうねんすんでいる[とはいえ]、けいごはまだむずかしい。",
            romaji: "Nihon ni juunen sunde iru [to wa ie], keigo wa mada muzukashii.",
            fr: "J'ai beau vivre au Japon depuis dix ans, le langage honorifique reste difficile.",
          },
        ],
      },
      {
        title: "Les deux faces : 反面, 一方で",
        formula: "Forme familière + [反面] (mais d'un autre côté)　／　+ [一方で] (tandis que)",
        paragraphs: [
          "[反面] : une même chose a **deux faces** : 便利な[反面]、高い (pratique, mais cher).",
          "[一方で] compare deux éléments **différents** : 都会は便利な[一方で]、自然が少ない.",
          "Les deux tournures sont fréquentes dans les dissertations et les articles, pour présenter avantages et inconvénients.",
        ],
        examples: [
          {
            ja: "この仕事は楽しい[反面]、責任も重い。",
            reading: "このしごとはたのしい[はんめん]、せきにんもおもい。",
            romaji: "Kono shigoto wa tanoshii [hanmen], sekinin mo omoi.",
            fr: "Ce travail est agréable, mais il comporte aussi de lourdes responsabilités.",
          },
          {
            ja: "都会は便利な[一方で]、自然が少ない。",
            reading: "とかいはべんりな[いっぽうで]、しぜんがすくない。",
            romaji: "Tokai wa benri na [ippou de], shizen ga sukunai.",
            fr: "La ville est pratique ; en revanche, la nature y est rare.",
          },
          {
            ja: "インターネットは便利な[反面]、危険も多い。",
            reading: "インターネットはべんりな[はんめん]、きけんもおおい。",
            romaji: "Intaanetto wa benri na [hanmen], kiken mo ooi.",
            fr: "Internet est pratique, mais présente aussi beaucoup de dangers.",
          },
        ],
        tip: "Avec un adjectif en な : 便利[な]反面, 便利[な]一方で.",
      },
    ],
    vocabulary: [
      { ja: "免許", reading: "めんきょ", fr: "permis" },
      { ja: "実行", reading: "じっこう", fr: "mise en œuvre" },
      { ja: "品質", reading: "ひんしつ", fr: "qualité" },
      { ja: "責任", reading: "せきにん", fr: "responsabilité" },
      { ja: "都会", reading: "とかい", fr: "grande ville" },
      { ja: "自然", reading: "しぜん", fr: "nature" },
      { ja: "便利", reading: "べんり", fr: "pratique" },
      { ja: "能力", reading: "のうりょく", fr: "capacité" },
    ],
    keyPoints: [
      "Certes…, mais (la suite ne suit pas) : + [ものの].",
      "Même si c'est vrai : + [とはいえ].",
      "Deux faces d'une même chose : [反面] ; deux choses différentes : [一方で].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "J'ai acheté, mais je ne l'ai jamais utilisé.",
          answer: "買ったものの、一度も使っていない。",
          wrong: [
            "買うものの、一度も使っていない。",
            "買ったものに、一度も使っていない。",
            "買ったので、一度も使っていない。",
          ],
        },
        {
          fr: "Je comprends, mais je n'arrive pas à le faire.",
          answer: "わかっているものの、できない。",
          wrong: ["わかっているものを、できない。", "わかっているのものの、できない。", "わかっているので、できない。"],
        },
        {
          fr: "C'est le printemps, mais il fait encore froid.",
          answer: "春とはいえ、まだ寒い。",
          wrong: ["春とはいって、まだ寒い。", "春だとはいえない、まだ寒い。", "春なので、まだ寒い。"],
        },
        {
          fr: "Pratique, mais cher.",
          answer: "便利な反面、高い。",
          wrong: ["便利の反面、高い。", "便利反面、高い。", "便利だ反面、高い。"],
        },
        {
          fr: "La ville est pratique ; en revanche, peu de nature.",
          answer: "都会は便利な一方で、自然が少ない。",
          wrong: [
            "都会は便利一方で、自然が少ない。",
            "都会は便利な一方だ、自然が少ない。",
            "都会は便利の一方で、自然が少ない。",
          ],
        },
        {
          fr: "Ce travail est agréable mais très exigeant.",
          answer: "楽しい反面、責任も重い。",
          wrong: ["楽しいな反面、責任も重い。", "楽しく反面、責任も重い。", "楽しいの反面、責任も重い。"],
        },
        {
          fr: "Même si c'est bon marché, la qualité est bonne.",
          answer: "安いとはいえ、品質はいい。",
          wrong: ["安いとはいえで、品質はいい。", "安いだとはいえ、品質はいい。", "安いので、品質はいい。"],
        },
        {
          fr: "J'ai mon permis, mais je ne conduis pas.",
          answer: "免許は取ったものの、運転しない。",
          wrong: ["免許は取るものの、運転しない。", "免許は取ったもの、運転しない。", "免許は取ったので、運転しない。"],
        },
        {
          fr: "Même s'il est jeune, il est très compétent.",
          answer: "若いとはいえ、とても有能だ。",
          wrong: ["若いとはいって、とても有能だ。", "若いのとはいえ、とても有能だ。", "若いので、とても有能だ。"],
        },
        {
          fr: "Son père est sévère, tandis que sa mère est douce.",
          answer: "父は厳しい一方で、母は優しい。",
          wrong: [
            "父は厳しい反面で、母は優しい。",
            "父は厳しいな一方で、母は優しい。",
            "父は厳しく一方で、母は優しい。",
          ],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        {
          fr: "J'ai acheté, mais je ne l'ai jamais utilisé.",
          answers: ["買ったものの、一度も使っていない。", "かったものの、いちどもつかっていない。"],
        },
        {
          fr: "C'est le printemps, mais il fait froid.",
          answers: [
            "春とはいえ、寒い。",
            "はるとはいえ、さむい。",
            "春とはいえ、まだ寒い。",
            "はるとはいえ、まださむい。",
          ],
        },
        { fr: "Pratique, mais cher.", answers: ["便利な反面、高い。", "べんりなはんめん、たかい。"] },
        {
          fr: "Je comprends, mais je n'y arrive pas.",
          answers: ["わかっているものの、できない。", "分かっているものの、できない。"],
        },
        {
          fr: "C'est pratique ; en revanche, c'est cher.",
          answers: ["便利な一方で、高い。", "べんりないっぽうで、たかい。"],
        },
        {
          fr: "Même s'il est jeune, il est compétent.",
          answers: ["若いとはいえ、有能だ。", "わかいとはいえ、ゆうのうだ。"],
        },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n2-monono", label: "Plus de phrases avec ～ものの" },
  },
  {
    id: "n2-ajouter",
    title: "Ajouter et citer : をはじめ, に加えて, ばかりか, はもとより",
    minutes: 15,
    summary: "Citer le premier d'une série, ajouter un élément, et dire « non seulement…, mais même ».",
    sections: [
      {
        title: "À commencer par : をはじめ",
        tip: "On cite d'abord l'élément le plus représentatif du groupe, jamais un exemple secondaire.",
        formula: "Nom + [をはじめ(として)]",
        paragraphs: [
          "[をはじめ] cite le premier exemple, le plus **représentatif** d'un ensemble : 社長[をはじめ]、社員全員が参加した.",
          "Devant un nom, on dit をはじめとする : 東京をはじめとする大都市 (les grandes villes, Tokyo en tête).",
        ],
        examples: [
          {
            ja: "京都[をはじめ]、日本には古い町が多い。",
            reading: "きょうと[をはじめ]、にほんにはふるいまちがおおい。",
            romaji: "Kyouto [o hajime], Nihon ni wa furui machi ga ooi.",
            fr: "À commencer par Kyoto, le Japon compte beaucoup de villes anciennes.",
          },
          {
            ja: "校長先生[をはじめ]、多くの先生が出席した。",
            reading: "こうちょうせんせい[をはじめ]、おおくのせんせいがしゅっせきした。",
            romaji: "Kouchou sensei [o hajime], ooku no sensei ga shusseki shita.",
            fr: "Le directeur de l'école en tête, de nombreux professeurs étaient présents.",
          },
          {
            ja: "すし[をはじめとして]、日本料理は海外でも人気がある。",
            reading: "すし[をはじめとして]、にほんりょうりはかいがいでもにんきがある。",
            romaji: "Sushi [o hajime to shite], nihon ryouri wa kaigai demo ninki ga aru.",
            fr: "À commencer par les sushis, la cuisine japonaise est populaire à l'étranger.",
          },
        ],
      },
      {
        title: "En plus de : に加えて",
        tip: "Les deux éléments vont dans le même sens (deux problèmes, deux qualités) ; pour une opposition, on emploie 反面.",
        formula: "Nom + [に加えて]",
        paragraphs: [
          "[に加えて] ajoute un élément de même nature, souvent pour **renforcer** : 雨[に加えて]、風も強くなった.",
          "C'est plus écrit que それに. À l'oral, on dirait plutôt 雨も降っているし、風も強い.",
        ],
        examples: [
          {
            ja: "雨[に加えて]、風も強くなってきた。",
            reading: "あめ[にくわえて]、かぜもつよくなってきた。",
            romaji: "Ame [ni kuwaete], kaze mo tsuyoku natte kita.",
            fr: "En plus de la pluie, le vent s'est mis à souffler fort.",
          },
          {
            ja: "英語[に加えて]、中国語も話せる。",
            reading: "えいご[にくわえて]、ちゅうごくごもはなせる。",
            romaji: "Eigo [ni kuwaete], chuugokugo mo hanaseru.",
            fr: "En plus de l'anglais, il parle aussi chinois.",
          },
          {
            ja: "給料が安いこと[に加えて]、残業も多い。",
            reading: "きゅうりょうがやすいこと[にくわえて]、ざんぎょうもおおい。",
            romaji: "Kyuuryou ga yasui koto [ni kuwaete], zangyou mo ooi.",
            fr: "En plus d'un salaire bas, il y a beaucoup d'heures supplémentaires.",
          },
        ],
      },
      {
        title: "Non seulement… mais même : ばかりか, はもとより",
        formula: "Forme familière / nom + [ばかりか]　／　nom + [はもとより]",
        paragraphs: [
          "[ばかりか] : « non seulement…, mais même » ; la suite est **plus forte** : 漢字[ばかりか]、ひらがなも読めない.",
          "[はもとより] : « sans parler de », le premier élément va de soi : 子ども[はもとより]、大人も楽しめる.",
        ],
        examples: [
          {
            ja: "彼は約束を忘れた[ばかりか]、謝りもしなかった。",
            reading: "かれはやくそくをわすれた[ばかりか]、あやまりもしなかった。",
            romaji: "Kare wa yakusoku o wasureta [bakari ka], ayamari mo shinakatta.",
            fr: "Non seulement il a oublié sa promesse, mais il ne s'est même pas excusé.",
          },
          {
            ja: "この公園は子ども[はもとより]、大人も楽しめる。",
            reading: "このこうえんはこども[はもとより]、おとなもたのしめる。",
            romaji: "Kono kouen wa kodomo [wa moto yori], otona mo tanoshimeru.",
            fr: "Ce parc plaît aux enfants, bien sûr, mais aussi aux adultes.",
          },
          {
            ja: "彼は漢字が読めない[ばかりか]、ひらがなも書けない。",
            reading: "かれはかんじがよめない[ばかりか]、ひらがなもかけない。",
            romaji: "Kare wa kanji ga yomenai [bakari ka], hiragana mo kakenai.",
            fr: "Non seulement il ne sait pas lire les kanji, mais il ne sait même pas écrire les hiragana.",
          },
        ],
        tip: "Après ばかりか et はもとより, la seconde partie prend souvent も.",
      },
    ],
    vocabulary: [
      { ja: "出席", reading: "しゅっせき", fr: "présence" },
      { ja: "全員", reading: "ぜんいん", fr: "tout le monde" },
      { ja: "謝る", reading: "あやまる", fr: "s'excuser" },
      { ja: "加える", reading: "くわえる", fr: "ajouter" },
      { ja: "給料", reading: "きゅうりょう", fr: "salaire" },
      { ja: "中国語", reading: "ちゅうごくご", fr: "chinois (langue)" },
      { ja: "強い", reading: "つよい", fr: "fort" },
      { ja: "古い", reading: "ふるい", fr: "vieux, ancien" },
    ],
    keyPoints: [
      "À commencer par : nom + [をはじめ].",
      "En plus de : nom + [に加えて].",
      "Non seulement…, mais même : [ばかりか] ; sans parler de : [はもとより].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "À commencer par le directeur, tous les employés ont participé.",
          answer: "社長をはじめ、社員全員が参加した。",
          wrong: [
            "社長をはじめて、社員全員が参加した。",
            "社長のをはじめ、社員全員が参加した。",
            "社長をはじめで、社員全員が参加した。",
          ],
        },
        {
          fr: "En plus de la pluie, le vent est fort.",
          answer: "雨に加えて、風も強い。",
          wrong: ["雨を加えて、風も強い。", "雨に加わって、風も強い。", "雨に加えると、風も強い。"],
        },
        {
          fr: "En plus de l'anglais, il parle chinois.",
          answer: "英語に加えて、中国語も話せる。",
          wrong: [
            "英語を加えて、中国語も話せる。",
            "英語に加わって、中国語も話せる。",
            "英語と加えて、中国語も話せる。",
          ],
        },
        {
          fr: "Non seulement il a oublié, mais il ne s'est pas excusé.",
          answer: "忘れたばかりか、謝りもしなかった。",
          wrong: [
            "忘れるばかりか、謝りもしなかった。",
            "忘れたばかりで、謝りもしなかった。",
            "忘れたばかりに、謝りもしなかった。",
          ],
        },
        {
          fr: "Les enfants, bien sûr, mais aussi les adultes.",
          answer: "子どもはもとより、大人も楽しめる。",
          wrong: [
            "子どもをもとより、大人も楽しめる。",
            "子どもはもとより、大人は楽しめない。",
            "子どもにもとより、大人も楽しめる。",
          ],
        },
        {
          fr: "À commencer par Kyoto, il y a beaucoup de villes anciennes.",
          answer: "京都をはじめ、古い町が多い。",
          wrong: ["京都をはじめに、古い町が多い。", "京都がはじめ、古い町が多い。", "京都をはじめて、古い町が多い。"],
        },
        {
          fr: "Il ne lit pas les kanji, ni même les hiragana.",
          answer: "漢字ばかりか、ひらがなも読めない。",
          wrong: [
            "漢字ばかりか、ひらがなは読める。",
            "漢字ばかりで、ひらがなも読めない。",
            "漢字のばかりか、ひらがなも読めない。",
          ],
        },
        {
          fr: "En plus du salaire, il y a des primes.",
          answer: "給料に加えて、ボーナスもある。",
          wrong: [
            "給料を加えて、ボーナスもある。",
            "給料に加わって、ボーナスもある。",
            "給料に加えた、ボーナスもある。",
          ],
        },
        {
          fr: "Le japonais, bien sûr, mais aussi l'anglais.",
          answer: "日本語はもとより、英語も話せる。",
          wrong: [
            "日本語がもとより、英語も話せる。",
            "日本語はもとより、英語は話せない。",
            "日本語のもとより、英語も話せる。",
          ],
        },
        {
          fr: "Non seulement c'est cher, mais c'est mauvais.",
          answer: "高いばかりか、まずい。",
          wrong: ["高くばかりか、まずい。", "高いのばかりか、まずい。", "高いだばかりか、まずい。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        {
          fr: "En plus de la pluie, le vent est fort.",
          answers: ["雨に加えて、風も強い。", "あめにくわえて、かぜもつよい。"],
        },
        {
          fr: "Les enfants, bien sûr, mais aussi les adultes",
          answers: ["子どもはもとより、大人も", "こどもはもとより、おとなも", "子供はもとより、大人も"],
        },
        { fr: "À commencer par Kyoto", answers: ["京都をはじめ", "きょうとをはじめ"] },
        {
          fr: "Non seulement il a oublié, mais il ne s'est pas excusé.",
          answers: ["忘れたばかりか、謝りもしなかった。", "わすれたばかりか、あやまりもしなかった。"],
        },
        {
          fr: "En plus de l'anglais, il parle chinois.",
          answers: ["英語に加えて、中国語も話せる。", "えいごにくわえて、ちゅうごくごもはなせる。"],
        },
        {
          fr: "Non seulement c'est cher, mais c'est mauvais.",
          answers: ["高いばかりか、まずい。", "たかいばかりか、まずい。"],
        },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n2-o-hajime", label: "Plus de phrases avec ～をはじめ" },
  },
  {
    id: "n2-point-de-vue",
    title: "Selon le point de vue : からすると, にしては, わりに",
    minutes: 15,
    summary:
      "Juger depuis un point de vue ou un indice, et dire qu'un résultat surprend compte tenu du point de départ.",
    sections: [
      {
        title: "Du point de vue de : からすると",
        tip: "D'après un indice (un visage, des traces), la conclusion reste une supposition : on la finit souvent par ようだ ou らしい.",
        formula: "Nom + [からすると] / [から見ると]",
        paragraphs: [
          "[からすると] : on juge **depuis** un point de vue, ou d'après un indice : 親の立場[からすると]、心配だ ; あの顔[から見ると]、うまくいったようだ.",
          "からすると, からすれば et から見ると sont très proches : ils indiquent le point de vue ou l'indice sur lequel on s'appuie.",
        ],
        examples: [
          {
            ja: "親の立場[からすると]、子どもの一人旅は心配だ。",
            reading: "おやのたちば[からすると]、こどものひとりたびはしんぱいだ。",
            romaji: "Oya no tachiba [kara suru to], kodomo no hitoritabi wa shinpai da.",
            fr: "Du point de vue des parents, un enfant qui voyage seul, c'est inquiétant.",
          },
          {
            ja: "あの顔[から見ると]、試験はうまくいったようだ。",
            reading: "あのかお[からみると]、しけんはうまくいったようだ。",
            romaji: "Ano kao [kara miru to], shiken wa umaku itta you da.",
            fr: "À en juger par sa tête, l'examen s'est bien passé.",
          },
          {
            ja: "専門家[からすると]、この計画には問題が多い。",
            reading: "せんもんか[からすると]、このけいかくにはもんだいがおおい。",
            romaji: "Senmonka [kara suru to], kono keikaku ni wa mondai ga ooi.",
            fr: "Du point de vue d'un spécialiste, ce projet pose beaucoup de problèmes.",
          },
        ],
      },
      {
        title: "Pour un… : にしては",
        tip: "にしては marque la surprise. Si le résultat est logique, on emploie だけあって : プロ[だけあって]上手だ.",
        formula: "Nom / forme familière + [にしては]",
        paragraphs: [
          "[にしては] : le résultat est **différent** de ce qu'on attendrait de ce point de départ : 初めて[にしては]、上手だ (pour une première fois, c'est bien).",
          "にしては juge un cas précis qui surprend. Pour un écart général entre deux choses, on emploie わりに.",
        ],
        examples: [
          {
            ja: "初めて作った[にしては]、おいしい。",
            reading: "はじめてつくった[にしては]、おいしい。",
            romaji: "Hajimete tsukutta [ni shite wa], oishii.",
            fr: "Pour une première fois, c'est délicieux.",
          },
          {
            ja: "十月[にしては]、暑い日だ。",
            reading: "じゅうがつ[にしては]、あついひだ。",
            romaji: "Juugatsu [ni shite wa], atsui hi da.",
            fr: "Pour un mois d'octobre, il fait chaud.",
          },
          {
            ja: "子ども[にしては]、難しい言葉をよく知っている。",
            reading: "こども[にしては]、むずかしいことばをよくしっている。",
            romaji: "Kodomo [ni shite wa], muzukashii kotoba o yoku shitte iru.",
            fr: "Pour un enfant, il connaît bien des mots difficiles.",
          },
        ],
      },
      {
        title: "Compte tenu de : わりに",
        formula: "Forme familière / nom の + [わりに(は)]",
        paragraphs: [
          "[わりに] : proche de にしては, mais compare une **quantité** ou un degré : 値段の[わりに]、量が多い (pour le prix, il y en a beaucoup).",
          "わりに est plus courant à l'oral que にしては. Il s'emploie avec un nom comme avec un adjectif : 値段のわりに, 若いわりに.",
        ],
        examples: [
          {
            ja: "この店は値段の[わりに]、量が多い。",
            reading: "このみせはねだんの[わりに]、りょうがおおい。",
            romaji: "Kono mise wa nedan no [wari ni], ryou ga ooi.",
            fr: "Dans ce restaurant, les portions sont copieuses pour le prix.",
          },
          {
            ja: "彼はよく食べる[わりに]、太らない。",
            reading: "かれはよくたべる[わりに]、ふとらない。",
            romaji: "Kare wa yoku taberu [wari ni], futoranai.",
            fr: "Il mange beaucoup, et pourtant il ne grossit pas.",
          },
          {
            ja: "この映画は評判の[わりに]、つまらなかった。",
            reading: "このえいがはひょうばんの[わりに]、つまらなかった。",
            romaji: "Kono eiga wa hyouban no [wari ni], tsumaranakatta.",
            fr: "Pour un film aussi réputé, il était ennuyeux.",
          },
        ],
        tip: "にしては demande un élément précis (初めて, 十月) ; わりに s'emploie aussi avec un adjectif (若いわりに).",
      },
    ],
    vocabulary: [
      { ja: "立場", reading: "たちば", fr: "position, point de vue" },
      { ja: "値段", reading: "ねだん", fr: "prix" },
      { ja: "量", reading: "りょう", fr: "quantité" },
      { ja: "太る", reading: "ふとる", fr: "grossir" },
      { ja: "意外", reading: "いがい", fr: "inattendu" },
      { ja: "落ち着く", reading: "おちつく", fr: "être calme, posé" },
      { ja: "旅行", reading: "りょこう", fr: "voyage" },
      { ja: "顔", reading: "かお", fr: "visage" },
    ],
    keyPoints: [
      "Du point de vue de, à en juger par : [からすると] / [から見ると].",
      "Pour un… (surprenant) : + [にしては].",
      "Compte tenu de : + [わりに] (nom + [のわりに]).",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Du point de vue des parents, c'est inquiétant.",
          answer: "親の立場からすると、心配だ。",
          wrong: ["親の立場からしては、心配だ。", "親の立場のわりに、心配だ。", "親の立場をすると、心配だ。"],
        },
        {
          fr: "Pour une première fois, c'est bien.",
          answer: "初めてにしては、上手だ。",
          wrong: ["初めてからすると、上手だ。", "初めてのにしては、上手だ。", "初めてだにしては、上手だ。"],
        },
        {
          fr: "Pour un mois d'octobre, il fait chaud.",
          answer: "十月にしては、暑い。",
          wrong: ["十月のにしては、暑い。", "十月にしても、暑い。", "十月だにしては、暑い。"],
        },
        {
          fr: "Copieux pour le prix.",
          answer: "値段のわりに、量が多い。",
          wrong: ["値段わりに、量が多い。", "値段のわりで、量が多い。", "値段のわりと、量が多い。"],
        },
        {
          fr: "Il mange beaucoup mais ne grossit pas.",
          answer: "よく食べるわりに、太らない。",
          wrong: ["よく食べるのわりに、太らない。", "よく食べたわりで、太らない。", "よく食べるので、太らない。"],
        },
        {
          fr: "À en juger par sa tête, ça s'est bien passé.",
          answer: "あの顔から見ると、うまくいったようだ。",
          wrong: [
            "あの顔のわりに、うまくいったようだ。",
            "あの顔にしては、うまくいくようにした。",
            "あの顔からしては、うまくいったようだ。",
          ],
        },
        {
          fr: "Pour un étudiant, il parle très bien.",
          answer: "学生にしては、話がうまい。",
          wrong: ["学生のにしては、話がうまい。", "学生にしても、話がうまい。", "学生だにしては、話がうまい。"],
        },
        {
          fr: "Il est jeune, mais très posé.",
          answer: "若いわりに、落ち着いている。",
          wrong: ["若いのわりに、落ち着いている。", "若いだわりに、落ち着いている。", "若いので、落ち着いている。"],
        },
        {
          fr: "De mon point de vue, c'est trop cher.",
          answer: "私からすると、高すぎる。",
          wrong: ["私にしては、高すぎる。", "私のわりに、高すぎる。", "私からしては、高すぎる。"],
        },
        {
          fr: "Pour un prix aussi bas, c'est bon.",
          answer: "安いわりに、おいしい。",
          wrong: ["安いのわりに、おいしい。", "安いだわりに、おいしい。", "安いので、おいしい。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        {
          fr: "Pour une première fois, c'est bien.",
          answers: [
            "初めてにしては上手だ。",
            "はじめてにしてはじょうずだ。",
            "初めてにしては、上手だ。",
            "はじめてにしては、じょうずだ。",
          ],
        },
        { fr: "Copieux pour le prix.", answers: ["値段のわりに量が多い。", "ねだんのわりにりょうがおおい。"] },
        { fr: "Du point de vue des parents", answers: ["親の立場からすると", "おやのたちばからすると"] },
        {
          fr: "Il mange beaucoup mais ne grossit pas.",
          answers: ["よく食べるわりに太らない。", "よくたべるわりにふとらない。"],
        },
        { fr: "Pour un mois d'octobre, il fait chaud.", answers: ["十月にしては暑い。", "じゅうがつにしてはあつい。"] },
        { fr: "C'est bon pour le prix.", answers: ["安いわりにおいしい。", "やすいわりにおいしい。"] },
      ],
    },
  },
  {
    id: "n2-cause",
    title: "Causes nuancées : ことから, だけに, あまり, ばかりに",
    minutes: 15,
    summary: "Expliquer à partir d'un constat, dire « d'autant plus », « à force de », et « juste parce que ».",
    sections: [
      {
        title: "Du fait que : ことから",
        tip: "[ことから] explique souvent l'origine d'un nom : ～ことから、～と呼ばれている.",
        formula: "Forme familière + [ことから]",
        paragraphs: [
          "[ことから] : on part d'un **constat** pour expliquer un nom ou tirer une conclusion : 道がぬれている[ことから]、雨が降ったとわかる.",
          "Le verbe final est souvent わかる, 考えられる ou 呼ばれる : on tire une conclusion d'un indice.",
        ],
        examples: [
          {
            ja: "形が富士山に似ている[ことから]、この山は「小富士」と呼ばれる。",
            reading: "かたちがふじさんににている[ことから]、このやまは「こふじ」とよばれる。",
            romaji: "Katachi ga Fujisan ni nite iru [koto kara], kono yama wa « Kofuji » to yobareru.",
            fr: "Comme sa forme ressemble au mont Fuji, cette montagne est appelée « petit Fuji ».",
          },
          {
            ja: "道がぬれている[ことから]、夜中に雨が降ったとわかる。",
            reading: "みちがぬれている[ことから]、よなかにあめがふったとわかる。",
            romaji: "Michi ga nurete iru [koto kara], yonaka ni ame ga futta to wakaru.",
            fr: "La route est mouillée : on comprend qu'il a plu dans la nuit.",
          },
          {
            ja: "電気が消えている[ことから]、留守だと思われる。",
            reading: "でんきがきえている[ことから]、るすだとおもわれる。",
            romaji: "Denki ga kiete iru [koto kara], rusu da to omowareru.",
            fr: "La lumière est éteinte : on peut supposer qu'il n'y a personne.",
          },
        ],
      },
      {
        title: "D'autant plus que : だけに",
        tip: "だけに (d'autant plus) n'a rien à voir avec だけ (seulement) : 期待していた[だけに] ne veut pas dire « j'avais seulement espéré ».",
        formula: "Forme familière / nom + [だけに]",
        paragraphs: [
          "[だけに] : « justement parce que », la conséquence est **à la mesure** de la cause : 期待していた[だけに]、残念だ (j'y croyais tant que c'est d'autant plus décevant).",
        ],
        examples: [
          {
            ja: "期待していた[だけに]、負けて本当に悔しい。",
            reading: "きたいしていた[だけに]、まけてほんとうにくやしい。",
            romaji: "Kitai shite ita [dake ni], makete hontou ni kuyashii.",
            fr: "J'y croyais tellement que cette défaite est d'autant plus rageante.",
          },
          {
            ja: "有名な店[だけに]、いつも混んでいる。",
            reading: "ゆうめいなみせ[だけに]、いつもこんでいる。",
            romaji: "Yuumei na mise [dake ni], itsumo konde iru.",
            fr: "C'est un restaurant célèbre, alors forcément il y a toujours du monde.",
          },
          {
            ja: "子どもの頃から住んでいる町[だけに]、愛着がある。",
            reading: "こどものころからすんでいるまち[だけに]、あいちゃくがある。",
            romaji: "Kodomo no koro kara sunde iru machi [dake ni], aichaku ga aru.",
            fr: "C'est la ville où je vis depuis l'enfance, alors j'y suis d'autant plus attaché.",
          },
        ],
      },
      {
        title: "À force de, juste parce que : あまり, ばかりに",
        formula: "Nom の / forme familière + [あまり]　／　forme familière + [ばかりに]",
        paragraphs: [
          "[あまり] : un sentiment **excessif** entraîne une conséquence : 緊張の[あまり]、声が出なかった.",
          "[ばかりに] : une seule petite cause a eu une **mauvaise** conséquence : パスワードを忘れた[ばかりに]、仕事ができなかった.",
        ],
        examples: [
          {
            ja: "緊張の[あまり]、何も言えなかった。",
            reading: "きんちょうの[あまり]、なにもいえなかった。",
            romaji: "Kinchou no [amari], nani mo ienakatta.",
            fr: "J'étais si nerveux·se que je n'ai rien pu dire.",
          },
          {
            ja: "パスワードを忘れた[ばかりに]、一日中仕事ができなかった。",
            reading: "パスワードをわすれた[ばかりに]、いちにちじゅうしごとができなかった。",
            romaji: "Pasuwaado o wasureta [bakari ni], ichinichijuu shigoto ga dekinakatta.",
            fr: "Juste parce que j'avais oublié mon mot de passe, je n'ai pas pu travailler de la journée.",
          },
          {
            ja: "心配の[あまり]、夜も眠れなかった。",
            reading: "しんぱいの[あまり]、よるもねむれなかった。",
            romaji: "Shinpai no [amari], yoru mo nemurenakatta.",
            fr: "J'étais si inquiet que je n'ai pas pu dormir de la nuit.",
          },
        ],
        tip: "ばかりに exprime le regret : la cause semble petite à côté du résultat.",
      },
    ],
    vocabulary: [
      { ja: "期待", reading: "きたい", fr: "attente, espoir" },
      { ja: "悔しい", reading: "くやしい", fr: "rageant, frustrant" },
      { ja: "緊張", reading: "きんちょう", fr: "nervosité, tension" },
      { ja: "形", reading: "かたち", fr: "forme" },
      { ja: "似る", reading: "にる", fr: "ressembler" },
      { ja: "客", reading: "きゃく", fr: "client" },
      { ja: "夜中", reading: "よなか", fr: "milieu de la nuit" },
      { ja: "負ける", reading: "まける", fr: "perdre" },
    ],
    keyPoints: [
      "Du fait que (constat) : + [ことから].",
      "D'autant plus que : + [だけに].",
      "À force de (sentiment) : nom の + [あまり] ; juste parce que (regret) : + [ばかりに].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Comme sa forme ressemble au Fuji, on l'appelle ainsi.",
          answer: "形が富士山に似ていることから、そう呼ばれる。",
          wrong: [
            "形が富士山に似ていたことにから、そう呼ばれる。",
            "形が富士山に似ているだけに、そう呼ばれない。",
            "形が富士山に似ていることを、そう呼ばれる。",
          ],
        },
        {
          fr: "J'y croyais tellement que c'est d'autant plus décevant.",
          answer: "期待していただけに、残念だ。",
          wrong: [
            "期待していたあまりに、残念ではない。",
            "期待していたことから、残念ではない。",
            "期待していただけには、残念だ。",
          ],
        },
        {
          fr: "C'est un restaurant célèbre : forcément, il y a du monde.",
          answer: "有名な店だけに、いつも混んでいる。",
          wrong: [
            "有名な店のだけに、いつも混んでいる。",
            "有名な店ばかりに、いつも混んでいる。",
            "有名な店だけにで、いつも混んでいる。",
          ],
        },
        {
          fr: "J'étais si nerveux·se que je n'ai rien dit.",
          answer: "緊張のあまり、何も言えなかった。",
          wrong: ["緊張あまり、何も言えなかった。", "緊張のばかりに、何も言えた。", "緊張なあまり、何も言えなかった。"],
        },
        {
          fr: "Juste parce que j'ai oublié, je n'ai pas pu travailler.",
          answer: "忘れたばかりに、仕事ができなかった。",
          wrong: [
            "忘れたばかりか、仕事ができなかった。",
            "忘れるばかりに、仕事ができた。",
            "忘れたおかげで、仕事ができなかった。",
          ],
        },
        {
          fr: "La route est mouillée : il a donc plu.",
          answer: "道がぬれていることから、雨が降ったとわかる。",
          wrong: [
            "道がぬれているあまり、雨が降ったとわかる。",
            "道がぬれていることだから、雨が降ったとわかる。",
            "道がぬれていることからで、雨が降ったとわかる。",
          ],
        },
        {
          fr: "Elle était si heureuse qu'elle a pleuré.",
          answer: "うれしさのあまり、泣いてしまった。",
          wrong: [
            "うれしいのあまり、泣いてしまった。",
            "うれしさだけに、泣いてしまった。",
            "うれしさにあまり、泣いてしまった。",
          ],
        },
        {
          fr: "Juste pour un mot de trop, on s'est disputés.",
          answer: "一言多かったばかりに、けんかになった。",
          wrong: [
            "一言多かったあまり、けんかになった。",
            "一言多いばかりか、けんかになった。",
            "一言多かったおかげで、けんかになった。",
          ],
        },
        {
          fr: "C'est un débutant, c'est d'autant plus impressionnant.",
          answer: "初心者だけに、すごい。",
          wrong: ["初心者のだけに、すごい。", "初心者ばかりに、すごい。", "初心者のくせに、すごい。"],
        },
        {
          fr: "À force de trop travailler, il est tombé malade.",
          answer: "働きすぎたあまり、病気になった。",
          wrong: [
            "働きすぎたことから、元気になった。",
            "働きすぎただけに、元気になった。",
            "働きすぎたおかげで、病気になった。",
          ],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        {
          fr: "J'étais si nerveux·se que je n'ai rien dit.",
          answers: ["緊張のあまり、何も言えなかった。", "きんちょうのあまり、なにもいえなかった。"],
        },
        {
          fr: "C'est un restaurant célèbre, il y a toujours du monde.",
          answers: [
            "有名な店だけに、いつも混んでいる。",
            "ゆうめいなみせだけに、いつもこんでいる。",
            "有名な店だけに、混んでいる。",
            "ゆうめいなみせだけに、こんでいる。",
          ],
        },
        {
          fr: "Juste parce que j'ai oublié, j'ai échoué.",
          answers: ["忘れたばかりに、失敗した。", "わすれたばかりに、しっぱいした。"],
        },
        {
          fr: "J'y croyais, c'est d'autant plus décevant.",
          answers: ["期待していただけに、残念だ。", "きたいしていただけに、ざんねんだ。"],
        },
        {
          fr: "Elle était si heureuse qu'elle a pleuré.",
          answers: [
            "うれしさのあまり、泣いた。",
            "うれしさのあまり、ないた。",
            "うれしさのあまり、泣いてしまった。",
            "うれしさのあまり、ないてしまった。",
          ],
        },
        {
          fr: "La route est mouillée : il a plu.",
          answers: ["道がぬれていることから、雨が降ったとわかる。", "みちがぬれていることから、あめがふったとわかる。"],
        },
      ],
    },
  },
];
