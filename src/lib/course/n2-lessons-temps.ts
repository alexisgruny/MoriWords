import type { Lesson } from "@/lib/course/lessons";

// Cours N2, partie 2 « Temps et déroulement » : dès que (次第), le cadre
// (において, にわたって), les évolutions (一方だ, つつある), l'aboutissement
// (上で, 末に, あげく).
export const N2_TEMPS_LESSONS: Omit<Lesson, "number" | "kanji">[] = [
  {
    id: "n2-des-que",
    title: "Dès que : 次第, かと思うと, てからでないと",
    minutes: 15,
    summary:
      "Annoncer une action dès qu'une autre est faite, décrire deux faits qui s'enchaînent vite, et « pas avant d'avoir… ».",
    sections: [
      {
        title: "Dès que, selon : 次第",
        formula: "Verbe sans ます + [次第] (dès que)　／　nom + [次第だ] (cela dépend de)",
        paragraphs: [
          "[次第] après un verbe sans ます : « **dès que** », pour une action prévue, le style poli des affaires : 決まり[次第]、ご連絡します.",
          "Après un nom : « **cela dépend de** » : 結果は努力[次第だ].",
        ],
        examples: [
          {
            ja: "準備ができ[次第]、出発します。",
            reading: "じゅんびができ[しだい]、しゅっぱつします。",
            romaji: "Junbi ga deki [shidai], shuppatsu shimasu.",
            fr: "Nous partirons dès que ce sera prêt.",
          },
          {
            ja: "成功するかどうかはあなた[次第]です。",
            reading: "せいこうするかどうかはあなた[しだい]です。",
            romaji: "Seikou suru ka dou ka wa anata [shidai] desu.",
            fr: "Réussir ou non, cela dépend de vous.",
          },
          {
            ja: "結果がわかり[次第]、ご連絡します。",
            reading: "けっかがわかり[しだい]、ごれんらくします。",
            romaji: "Kekka ga wakari [shidai], gorenraku shimasu.",
            fr: "Je vous contacterai dès que j'aurai les résultats.",
          },
        ],
        tip: "次第 (dès que) annonce une action **volontaire** à venir ; pour une surprise passée, on emploie たとたん.",
      },
      {
        title: "À peine… que : かと思うと",
        tip: "La suite décrit un fait déjà observé : pas d'ordre ni d'intention après かと思うと (帰ったかと思うと、電話してください est faux).",
        formula: "Verbe en た + [かと思うと] / [かと思ったら]",
        paragraphs: [
          "[かと思うと] : « à peine… que », deux faits **contrastés** se succèdent très vite : 晴れた[かと思うと]、また雨が降り出した.",
          "Il décrit ce qu'on observe chez les autres, pas ses propres actions.",
        ],
        examples: [
          {
            ja: "赤ちゃんは泣いた[かと思うと]、すぐに笑い出した。",
            reading: "あかちゃんはないた[かとおもうと]、すぐにわらいだした。",
            romaji: "Akachan wa naita [ka to omou to], sugu ni waraidashita.",
            fr: "À peine le bébé a-t-il pleuré qu'il s'est mis à rire.",
          },
          {
            ja: "帰ってきた[かと思ったら]、また出かけた。",
            reading: "かえってきた[かとおもったら]、またでかけた。",
            romaji: "Kaette kita [ka to omottara], mata dekaketa.",
            fr: "À peine rentré, il est déjà ressorti.",
          },
          {
            ja: "空が暗くなった[かと思うと]、急に雨が降り出した。",
            reading: "そらがくらくなった[かとおもうと]、きゅうにあめがふりだした。",
            romaji: "Sora ga kuraku natta [ka to omou to], kyuu ni ame ga furidashita.",
            fr: "À peine le ciel s'est-il assombri qu'il s'est mis à pleuvoir.",
          },
        ],
      },
      {
        title: "Pas avant d'avoir : てからでないと",
        tip: "À l'oral, でないと devient souvent じゃないと : 確認してからじゃないと、わからない.",
        formula: "Verbe en て + [からでないと] / [からでなければ] + négatif",
        paragraphs: [
          "[てからでないと] : « pas avant d'avoir… » : 確認して[からでないと]、返事できません.",
          "La suite est toujours négative ou impossible. 確認してからでないと、お答えできません est une formule courante au travail.",
        ],
        examples: [
          {
            ja: "親と相談して[からでないと]、決められません。",
            reading: "おやとそうだんして[からでないと]、きめられません。",
            romaji: "Oya to soudan shite [kara de nai to], kimeraremasen.",
            fr: "Je ne peux pas décider avant d'en avoir parlé à mes parents.",
          },
          {
            ja: "宿題が終わって[からでなければ]、遊んではいけない。",
            reading: "しゅくだいがおわって[からでなければ]、あそんではいけない。",
            romaji: "Shukudai ga owatte [kara de nakereba], asonde wa ikenai.",
            fr: "Pas de jeu avant d'avoir fini tes devoirs.",
          },
          {
            ja: "実物を見て[からでないと]、買うかどうか決められない。",
            reading: "じつぶつをみて[からでないと]、かうかどうかきめられない。",
            romaji: "Jitsubutsu o mite [kara de nai to], kau ka dou ka kimerarenai.",
            fr: "Je ne peux pas décider d'acheter avant d'avoir vu l'objet.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "準備", reading: "じゅんび", fr: "préparation" },
      { ja: "出発", reading: "しゅっぱつ", fr: "départ" },
      { ja: "確認", reading: "かくにん", fr: "vérification" },
      { ja: "連絡", reading: "れんらく", fr: "contact" },
      { ja: "返事", reading: "へんじ", fr: "réponse" },
      { ja: "赤ちゃん", reading: "あかちゃん", fr: "bébé" },
      { ja: "結果", reading: "けっか", fr: "résultat" },
      { ja: "相談", reading: "そうだん", fr: "discussion, conseil" },
    ],
    keyPoints: [
      "Dès que (prévu) : verbe sans ます + [次第] ; cela dépend de : nom + [次第だ].",
      "À peine… que (observé) : た + [かと思うと].",
      "Pas avant d'avoir : て + [からでないと] + négatif.",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Nous partirons dès que ce sera prêt.",
          answer: "準備ができ次第、出発します。",
          wrong: ["準備ができる次第、出発します。", "準備ができた次第、出発します。", "準備ができ次第、出発しました。"],
        },
        {
          fr: "Cela dépend de vous.",
          answer: "あなた次第です。",
          wrong: ["あなたの次第です。", "あなたが次第です。", "あなたに次第です。"],
        },
        {
          fr: "Je vous contacte dès que je sais.",
          answer: "わかり次第、連絡します。",
          wrong: ["わかる次第、連絡します。", "わかったかと思うと、連絡します。", "わかり次第、連絡しました。"],
        },
        {
          fr: "À peine le bébé a pleuré qu'il a ri.",
          answer: "泣いたかと思うと、笑い出した。",
          wrong: ["泣くかと思うと、笑い出した。", "泣き次第、笑い出した。", "泣いたかと思えて、笑い出した。"],
        },
        {
          fr: "À peine rentré, il est ressorti.",
          answer: "帰ってきたかと思ったら、また出かけた。",
          wrong: [
            "帰ってきた次第、また出かけた。",
            "帰ってくるかと思ったら、また出かけた。",
            "帰ってきたかと思いたら、また出かけた。",
          ],
        },
        {
          fr: "Je ne peux pas décider avant d'en parler.",
          answer: "相談してからでないと、決められない。",
          wrong: [
            "相談してからでないと、決められる。",
            "相談するからでないと、決められない。",
            "相談してからでないと、決めよう。",
          ],
        },
        {
          fr: "Pas de jeu avant les devoirs.",
          answer: "宿題が終わってからでなければ、遊べない。",
          wrong: [
            "宿題が終わったからでなければ、遊べない。",
            "宿題が終わってからでなければ、遊べる。",
            "宿題が終わってからでなければ、遊んでもいい。",
          ],
        },
        {
          fr: "Tout dépend des résultats.",
          answer: "結果次第だ。",
          wrong: ["結果の次第だ。", "結果次第ない。", "結果に次第だ。"],
        },
        {
          fr: "Je ne peux pas répondre avant d'avoir vérifié.",
          answer: "確認してからでないと、返事できません。",
          wrong: [
            "確認してからでないと、返事できます。",
            "確認してからでも、返事できません。",
            "確認してからでないと、返事します。",
          ],
        },
        {
          fr: "Dès mon arrivée, je vous appelle.",
          answer: "着き次第、お電話します。",
          wrong: ["着く次第、お電話します。", "着いた次第、お電話します。", "着き次第、お電話しました。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "Cela dépend de vous.", answers: ["あなた次第です。", "あなたしだいです。"] },
        {
          fr: "Je vous contacte dès que je sais.",
          answers: ["わかり次第、連絡します。", "わかりしだい、れんらくします。", "分かり次第、連絡します。"],
        },
        {
          fr: "Je pars dès que c'est prêt.",
          answers: ["準備ができ次第、出発します。", "じゅんびができしだい、しゅっぱつします。"],
        },
        {
          fr: "Je ne peux pas décider avant d'en parler.",
          answers: ["相談してからでないと決められません。", "そうだんしてからでないときめられません。"],
        },
        {
          fr: "À peine rentré, il est ressorti.",
          answers: ["帰ってきたかと思ったら、また出かけた。", "かえってきたかとおもったら、またでかけた。"],
        },
        {
          fr: "Tout dépend du résultat.",
          answers: ["結果次第だ。", "けっかしだいだ。", "結果次第です。", "けっかしだいです。"],
        },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n2-shidai", label: "Plus de phrases avec ～次第" },
  },
  {
    id: "n2-cadre",
    title: "Le cadre : において, にわたって, を通じて",
    minutes: 15,
    summary:
      "Situer dans un lieu ou un domaine (style écrit), sur toute une durée, et par l'intermédiaire de quelque chose.",
    sections: [
      {
        title: "Dans, en (écrit) : において",
        tip: "Devant un nom, on emploie [における] et non において : 日本[における]教育.",
        formula: "Nom + [において]　／　devant un nom : [における]",
        paragraphs: [
          "[において] est la version **écrite** de で : le lieu, le moment ou le domaine : 会議は東京[において]開かれた.",
          "Devant un nom : [における] : 日本[における]教育.",
          "C'est le style des discours, des rapports et des annonces. À l'oral, で suffit : 東京で会議がある.",
        ],
        examples: [
          {
            ja: "式は大ホール[において]行われます。",
            reading: "しきはだいホール[において]おこなわれます。",
            romaji: "Shiki wa dai hooru [ni oite] okonawaremasu.",
            fr: "La cérémonie aura lieu dans la grande salle.",
          },
          {
            ja: "現代社会[における]問題について考える。",
            reading: "げんだいしゃかい[における]もんだいについてかんがえる。",
            romaji: "Gendai shakai [ni okeru] mondai ni tsuite kangaeru.",
            fr: "Réfléchir aux problèmes de la société moderne.",
          },
          {
            ja: "入学試験は本校[において]行います。",
            reading: "にゅうがくしけんはほんこう[において]おこないます。",
            romaji: "Nyuugaku shiken wa honkou [ni oite] okonaimasu.",
            fr: "L'examen d'entrée aura lieu dans notre établissement.",
          },
        ],
      },
      {
        title: "Sur toute l'étendue : にわたって",
        tip: "[にわたって] demande une étendue (trois jours, tout le pays) : pas un moment précis comme 三時.",
        formula: "Durée / étendue + [にわたって]　／　devant un nom : [にわたる]",
        paragraphs: [
          "[にわたって] : sur **toute l'étendue** d'une période ou d'un espace : 三日間[にわたって]会議が行われた.",
          "L'étendue est souvent longue ou vaste, et on la souligne : 三時間にわたる手術 (une opération de trois heures), 全国にわたって (dans tout le pays).",
        ],
        examples: [
          {
            ja: "工事は二年[にわたって]続いた。",
            reading: "こうじはにねん[にわたって]つづいた。",
            romaji: "Kouji wa ninen [ni watatte] tsuzuita.",
            fr: "Les travaux ont duré deux ans.",
          },
          {
            ja: "十年[にわたる]調査の結果が出た。",
            reading: "じゅうねん[にわたる]ちょうさのけっかがでた。",
            romaji: "Juunen [ni wataru] chousa no kekka ga deta.",
            fr: "Les résultats d'une enquête menée sur dix ans sont sortis.",
          },
          {
            ja: "雨は一週間[にわたって]降り続いた。",
            reading: "あめはいっしゅうかん[にわたって]ふりつづいた。",
            romaji: "Ame wa isshuukan [ni watatte] furitsuzuita.",
            fr: "Il a plu sans interruption pendant une semaine.",
          },
        ],
      },
      {
        title: "Par l'intermédiaire de : を通じて",
        tip: "[を通して] est très proche, mais insiste sur le moyen choisi ou l'effort : 経験[を通して]学ぶ.",
        formula: "Nom + [を通じて] / [を通して]",
        paragraphs: [
          "[を通じて] : « **par l'intermédiaire de** » : 友人[を通じて]知り合った. Avec une période : « **tout au long de** » : 一年[を通じて]暖かい.",
          "[を通して] est très proche et insiste sur le moyen.",
        ],
        examples: [
          {
            ja: "友人[を通じて]、彼女と知り合った。",
            reading: "ゆうじん[をつうじて]、かのじょとしりあった。",
            romaji: "Yuujin [o tsuujite], kanojo to shiriatta.",
            fr: "J'ai fait sa connaissance par l'intermédiaire d'un ami.",
          },
          {
            ja: "この島は一年[を通じて]暖かい。",
            reading: "このしまはいちねん[をつうじて]あたたかい。",
            romaji: "Kono shima wa ichinen [o tsuujite] atatakai.",
            fr: "Cette île est douce toute l'année.",
          },
          {
            ja: "インターネット[を通じて]、世界中の人と話せる。",
            reading: "インターネット[をつうじて]、せかいじゅうのひととはなせる。",
            romaji: "Intaanetto [o tsuujite], sekaijuu no hito to hanaseru.",
            fr: "Grâce à Internet, on peut parler avec des gens du monde entier.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "社会", reading: "しゃかい", fr: "société" },
      { ja: "現代", reading: "げんだい", fr: "époque moderne" },
      { ja: "工事", reading: "こうじ", fr: "travaux" },
      { ja: "調査", reading: "ちょうさ", fr: "enquête" },
      { ja: "島", reading: "しま", fr: "île" },
      { ja: "友人", reading: "ゆうじん", fr: "ami (style soutenu)" },
      { ja: "行う", reading: "おこなう", fr: "organiser, effectuer" },
      { ja: "教育", reading: "きょういく", fr: "éducation" },
    ],
    keyPoints: [
      "Dans, en (écrit) : [において] ; devant un nom : [における].",
      "Sur toute la durée ou l'étendue : [にわたって] / [にわたる].",
      "Par l'intermédiaire de, tout au long de : [を通じて].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "La réunion a eu lieu à Tokyo (écrit).",
          answer: "会議は東京において開かれた。",
          wrong: ["会議は東京にわたって開かれた。", "会議は東京を通じて開かれた。", "会議は東京における開かれた。"],
        },
        {
          fr: "L'éducation au Japon",
          answer: "日本における教育",
          wrong: ["日本において教育", "日本にわたる教育", "日本を通じる教育"],
        },
        {
          fr: "Les travaux ont duré deux ans.",
          answer: "工事は二年にわたって続いた。",
          wrong: ["工事は二年において続いた。", "工事は二年にわたった続いた。", "工事は二年における続いた。"],
        },
        {
          fr: "J'ai fait sa connaissance par un ami.",
          answer: "友人を通じて知り合った。",
          wrong: ["友人にわたって知り合った。", "友人において知り合った。", "友人を通じる知り合った。"],
        },
        {
          fr: "Cette île est douce toute l'année.",
          answer: "この島は一年を通じて暖かい。",
          wrong: ["この島は一年において暖かい。", "この島は一年を通じる暖かい。", "この島は一年を通じた暖かい。"],
        },
        {
          fr: "La conférence a duré trois jours.",
          answer: "会議は三日間にわたって行われた。",
          wrong: ["会議は三日間において行われた。", "会議は三日間を通じる行われた。", "会議は三日間にわたる行われた。"],
        },
        {
          fr: "La cérémonie aura lieu dans la grande salle.",
          answer: "式はホールにおいて行われます。",
          wrong: [
            "式はホールにわたって行われます。",
            "式はホールを通じて行われます。",
            "式はホールにおける行われます。",
          ],
        },
        {
          fr: "Les problèmes de la société moderne",
          answer: "現代社会における問題",
          wrong: ["現代社会にわたる問題", "現代社会におけて問題", "現代社会を通じて問題"],
        },
        {
          fr: "J'ai appris la nouvelle par la télévision.",
          answer: "テレビを通じてそのニュースを知った。",
          wrong: [
            "テレビにわたってそのニュースを知った。",
            "テレビにおけるそのニュースを知った。",
            "テレビを通じるそのニュースを知った。",
          ],
        },
        {
          fr: "Une enquête menée sur dix ans",
          answer: "十年にわたる調査",
          wrong: ["十年における調査", "十年を通じる調査", "十年にわたって調査"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        {
          fr: "J'ai fait sa connaissance par un ami.",
          answers: [
            "友人を通じて知り合った。",
            "ゆうじんをつうじてしりあった。",
            "友達を通じて知り合った。",
            "ともだちをつうじてしりあった。",
          ],
        },
        { fr: "Il fait doux toute l'année.", answers: ["一年を通じて暖かい。", "いちねんをつうじてあたたかい。"] },
        {
          fr: "Les travaux ont duré deux ans.",
          answers: ["工事は二年にわたって続いた。", "こうじはにねんにわたってつづいた。"],
        },
        { fr: "L'éducation au Japon", answers: ["日本における教育", "にほんにおけるきょういく"] },
        {
          fr: "La réunion a eu lieu à Tokyo.",
          answers: ["会議は東京において開かれた。", "かいぎはとうきょうにおいてひらかれた。"],
        },
        { fr: "Une enquête sur dix ans", answers: ["十年にわたる調査", "じゅうねんにわたるちょうさ"] },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n2-ni-oite", label: "Plus de phrases avec ～において" },
  },
  {
    id: "n2-evolution",
    title: "Évolutions : 一方だ, つつある, つつも",
    minutes: 15,
    summary:
      "Décrire un changement qui ne s'arrête pas, un changement en cours, et « tout en » / « bien que » à l'écrit.",
    sections: [
      {
        title: "Ne cesser de : 一方だ",
        formula: "Dictionnaire + [一方だ]",
        paragraphs: [
          "[一方だ] : un changement qui va **toujours dans le même sens**, souvent négatif : 物価は上がる[一方だ] (les prix ne cessent de monter).",
          "Pour un changement en cours plus neutre, on emploie つつある : 人口が減りつつある.",
        ],
        examples: [
          {
            ja: "最近、物価は上がる[一方だ]。",
            reading: "さいきん、ぶっかはあがる[いっぽうだ]。",
            romaji: "Saikin, bukka wa agaru [ippou da].",
            fr: "Ces temps-ci, les prix ne cessent d'augmenter.",
          },
          {
            ja: "彼の病気は悪くなる[一方です]。",
            reading: "かれのびょうきはわるくなる[いっぽうです]。",
            romaji: "Kare no byouki wa waruku naru [ippou desu].",
            fr: "Sa maladie ne fait qu'empirer.",
          },
          {
            ja: "東京の人口は増える[一方だ]。",
            reading: "とうきょうのじんこうはふえる[いっぽうだ]。",
            romaji: "Toukyou no jinkou wa fueru [ippou da].",
            fr: "La population de Tokyo ne cesse d'augmenter.",
          },
        ],
        tip: "Ne confonds pas avec 一方で (« d'un autre côté »), qui relie deux phrases.",
      },
      {
        title: "En train de changer : つつある",
        tip: "[つつある] décrit un changement progressif. Pour une simple action en cours (食べる, 書く), on garde ～ている.",
        formula: "Verbe sans ます + [つつある]",
        paragraphs: [
          "[つつある] : un changement **en cours**, progressif, en style écrit : 日本の人口は減り[つつある].",
          "À l'oral, on dit ～てきている : 人口が減ってきている.",
        ],
        examples: [
          {
            ja: "日本の人口は減り[つつある]。",
            reading: "にほんのじんこうはへり[つつある]。",
            romaji: "Nihon no jinkou wa heri[tsutsu aru].",
            fr: "La population japonaise est en train de diminuer.",
          },
          {
            ja: "町は少しずつ変わり[つつあります]。",
            reading: "まちはすこしずつかわり[つつあります]。",
            romaji: "Machi wa sukoshi zutsu kawari[tsutsu arimasu].",
            fr: "La ville est en train de changer peu à peu.",
          },
          {
            ja: "地球の気温は上がり[つつある]。",
            reading: "ちきゅうのきおんはあがり[つつある]。",
            romaji: "Chikyuu no kion wa agari[tsutsu aru].",
            fr: "La température de la Terre est en train d'augmenter.",
          },
        ],
      },
      {
        title: "Tout en, bien que : つつ, つつも",
        tip: "Comme ながら, [つつ] demande le même sujet pour les deux actions.",
        formula: "Verbe sans ます + [つつ] (tout en)　／　+ [つつも] (bien que)",
        paragraphs: [
          "[つつ] = ながら en style écrit : « tout en » : 景色を楽しみ[つつ]歩く.",
          "[つつも] : « **bien que** », souvent pour un regret : 体に悪いと知り[つつも]、やめられない.",
          "Avec つつも, l'aveu est souvent sincère : 悪いと思いつつも、つい笑ってしまった (je savais que c'était mal, mais j'ai ri).",
        ],
        examples: [
          {
            ja: "体に悪いと知り[つつも]、たばこがやめられない。",
            reading: "からだにわるいとしり[つつも]、たばこがやめられない。",
            romaji: "Karada ni warui to shiri[tsutsu mo], tabako ga yamerarenai.",
            fr: "Bien que je sache que c'est mauvais pour la santé, je n'arrive pas à arrêter de fumer.",
          },
          {
            ja: "景色を楽しみ[つつ]、山を登った。",
            reading: "けしきをたのしみ[つつ]、やまをのぼった。",
            romaji: "Keshiki o tanoshimi[tsutsu], yama o nobotta.",
            fr: "J'ai gravi la montagne tout en profitant du paysage.",
          },
          {
            ja: "悪いと思い[つつも]、うそをついてしまった。",
            reading: "わるいとおもい[つつも]、うそをついてしまった。",
            romaji: "Warui to omoi[tsutsu mo], uso o tsuite shimatta.",
            fr: "Tout en sachant que c'était mal, j'ai menti.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "物価", reading: "ぶっか", fr: "prix, coût de la vie" },
      { ja: "人口", reading: "じんこう", fr: "population" },
      { ja: "景色", reading: "けしき", fr: "paysage" },
      { ja: "回復", reading: "かいふく", fr: "rétablissement" },
      { ja: "状況", reading: "じょうきょう", fr: "situation" },
      { ja: "観光", reading: "かんこう", fr: "tourisme" },
      { ja: "増える", reading: "ふえる", fr: "augmenter" },
      { ja: "減る", reading: "へる", fr: "diminuer" },
    ],
    keyPoints: [
      "Ne cesser de (même sens) : dictionnaire + [一方だ].",
      "En train de changer (écrit) : verbe sans ます + [つつある].",
      "Tout en : [つつ] ; bien que : [つつも].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Les prix ne cessent d'augmenter.",
          answer: "物価は上がる一方だ。",
          wrong: ["物価は上がった一方だ。", "物価は上がり一方だ。", "物価は上がるの一方だ。"],
        },
        {
          fr: "Sa maladie ne fait qu'empirer.",
          answer: "病気は悪くなる一方です。",
          wrong: ["病気は悪くなるつつあります。", "病気は悪い一方です。", "病気は悪くなり一方です。"],
        },
        {
          fr: "La population est en train de diminuer.",
          answer: "人口は減りつつある。",
          wrong: ["人口は減るつつある。", "人口は減りつついる。", "人口は減ってつつある。"],
        },
        {
          fr: "La ville est en train de changer.",
          answer: "町は変わりつつあります。",
          wrong: ["町は変わるつつあります。", "町は変わり一方です。", "町は変わりつつありません。"],
        },
        {
          fr: "Bien que je sache que c'est mauvais, je ne peux pas arrêter.",
          answer: "悪いと知りつつも、やめられない。",
          wrong: [
            "悪いと知るつつも、やめられない。",
            "悪いと知り一方、やめられない。",
            "悪いと知りつつで、やめられない。",
          ],
        },
        {
          fr: "J'ai marché en profitant du paysage.",
          answer: "景色を楽しみつつ歩いた。",
          wrong: ["景色を楽しむつつ歩いた。", "景色を楽しみつつある歩いた。", "景色を楽しみ一方で歩いた。"],
        },
        {
          fr: "Le nombre de touristes ne cesse d'augmenter.",
          answer: "観光客は増える一方だ。",
          wrong: ["観光客は増えつつもだ。", "観光客は増えた一方だ。", "観光客は増えるの一方だ。"],
        },
        {
          fr: "La situation est en train de s'améliorer.",
          answer: "状況はよくなりつつある。",
          wrong: ["状況はよくなるつつある。", "状況はよくなり一方だ。", "状況はよくなっていつつある。"],
        },
        {
          fr: "Tout en sachant que c'était impoli, j'ai refusé.",
          answer: "失礼だと思いつつ、断った。",
          wrong: ["失礼だと思うつつ、断った。", "失礼だと思い一方、断った。", "失礼だと思いつつに、断った。"],
        },
        {
          fr: "Le travail ne fait qu'augmenter.",
          answer: "仕事は増える一方です。",
          wrong: ["仕事は増えつつもです。", "仕事は増えて一方です。", "仕事は増えている一方です。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        {
          fr: "Les prix ne cessent d'augmenter.",
          answers: [
            "物価は上がる一方だ。",
            "ぶっかはあがるいっぽうだ。",
            "物価は上がる一方です。",
            "ぶっかはあがるいっぽうです。",
          ],
        },
        {
          fr: "La population est en train de diminuer.",
          answers: ["人口は減りつつある。", "じんこうはへりつつある。"],
        },
        {
          fr: "Le travail ne fait qu'augmenter.",
          answers: [
            "仕事は増える一方だ。",
            "しごとはふえるいっぽうだ。",
            "仕事は増える一方です。",
            "しごとはふえるいっぽうです。",
          ],
        },
        {
          fr: "Bien que je le sache, je ne peux pas arrêter.",
          answers: ["知りつつも、やめられない。", "しりつつも、やめられない。"],
        },
        { fr: "La ville est en train de changer.", answers: ["町は変わりつつある。", "まちはかわりつつある。"] },
        {
          fr: "J'ai marché en profitant du paysage.",
          answers: ["景色を楽しみつつ歩いた。", "けしきをたのしみつつあるいた。"],
        },
      ],
    },
  },
  {
    id: "n2-aboutir",
    title: "Au terme de : 上で, 末に, あげく, きり",
    minutes: 15,
    summary: "Faire une chose avant une autre, arriver enfin à un résultat (heureux ou non), et « depuis, plus rien ».",
    sections: [
      {
        title: "Après avoir, pour : 上で",
        tip: "Le temps du verbe change le sens : た[上で] = après avoir, dictionnaire + [上で] = pour, quand on.",
        formula: "Verbe en た / nom の + [上で] (après avoir…)　／　dictionnaire + [上で] (pour, quand on…)",
        paragraphs: [
          "[た上で] : faire une chose **d'abord**, comme base de la suivante : よく考えた[上で]、決めます.",
          "[る上で] : « pour, dans le cadre de » : 外国で暮らす[上で]、言葉は大切だ.",
          "Après un nom, on dit の上で : 確認の上で (après vérification), 契約の上で (selon le contrat). La tournure est fréquente au travail.",
        ],
        examples: [
          {
            ja: "よく相談した[上で]、お返事します。",
            reading: "よくそうだんした[うえで]、おへんじします。",
            romaji: "Yoku soudan shita [ue de], ohenji shimasu.",
            fr: "Je vous répondrai après en avoir bien discuté.",
          },
          {
            ja: "外国で暮らす[上で]、言葉は大切だ。",
            reading: "がいこくでくらす[うえで]、ことばはたいせつだ。",
            romaji: "Gaikoku de kurasu [ue de], kotoba wa taisetsu da.",
            fr: "Pour vivre à l'étranger, la langue est importante.",
          },
          {
            ja: "契約書をよく読んだ[上で]、サインしてください。",
            reading: "けいやくしょをよくよんだ[うえで]、サインしてください。",
            romaji: "Keiyakusho o yoku yonda [ue de], sain shite kudasai.",
            fr: "Signez après avoir bien lu le contrat.",
          },
        ],
      },
      {
        title: "Au terme de : 末に, あげく",
        formula: "Verbe en た / nom の + [末(に)]　／　verbe en た / nom の + [あげく]",
        paragraphs: [
          "[末に] : après une longue suite d'efforts, on arrive **enfin** à un résultat : 悩んだ[末に]、会社を辞めた.",
          "[あげく] : même idée, mais le résultat est **décevant** : さんざん迷った[あげく]、何も買わなかった.",
        ],
        examples: [
          {
            ja: "長い話し合いの[末に]、結論が出た。",
            reading: "ながいはなしあいの[すえに]、けつろんがでた。",
            romaji: "Nagai hanashiai no [sue ni], ketsuron ga deta.",
            fr: "Au terme d'une longue discussion, une conclusion a été trouvée.",
          },
          {
            ja: "さんざん迷った[あげく]、何も買わなかった。",
            reading: "さんざんまよった[あげく]、なにもかわなかった。",
            romaji: "Sanzan mayotta [ageku], nani mo kawanakatta.",
            fr: "Après avoir longuement hésité, je n'ai finalement rien acheté.",
          },
          {
            ja: "何度も失敗した[末に]、ついに成功した。",
            reading: "なんどもしっぱいした[すえに]、ついにせいこうした。",
            romaji: "Nando mo shippai shita [sue ni], tsui ni seikou shita.",
            fr: "Après de nombreux échecs, il a fini par réussir.",
          },
        ],
        tip: "末に peut finir bien ou mal ; あげく finit presque toujours mal.",
      },
      {
        title: "Depuis, plus rien : きり",
        tip: "La suite est presque toujours négative : 会った[きり]、連絡がない.",
        formula: "Verbe en た + [きり] + négatif",
        paragraphs: [
          "[たきり] : une action a eu lieu, puis **plus rien** depuis : 彼は出かけた[きり]、帰ってこない.",
          "À l'oral, きり devient souvent っきり : 一度会ったっきり. Après un nombre, il veut aussi dire « seulement » : 二人きり (rien que nous deux).",
        ],
        examples: [
          {
            ja: "彼とは去年会った[きり]だ。",
            reading: "かれとはきょねんあった[きり]だ。",
            romaji: "Kare to wa kyonen atta [kiri] da.",
            fr: "Je ne l'ai pas revu depuis l'an dernier.",
          },
          {
            ja: "息子は朝出かけた[きり]、まだ戻らない。",
            reading: "むすこはあさでかけた[きり]、まだもどらない。",
            romaji: "Musuko wa asa dekaketa [kiri], mada modoranai.",
            fr: "Mon fils est parti ce matin et n'est toujours pas revenu.",
          },
          {
            ja: "買った本を一度読んだ[きり]、本棚に置いてある。",
            reading: "かったほんをいちどよんだ[きり]、ほんだなにおいてある。",
            romaji: "Katta hon o ichido yonda [kiri], hondana ni oite aru.",
            fr: "Ce livre, je ne l'ai lu qu'une fois : depuis, il reste sur l'étagère.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "結論", reading: "けつろん", fr: "conclusion" },
      { ja: "悩む", reading: "なやむ", fr: "se tourmenter, hésiter" },
      { ja: "話し合い", reading: "はなしあい", fr: "discussion" },
      { ja: "迷う", reading: "まよう", fr: "hésiter" },
      { ja: "戻る", reading: "もどる", fr: "revenir" },
      { ja: "研究", reading: "けんきゅう", fr: "recherche" },
      { ja: "息子", reading: "むすこ", fr: "fils" },
      { ja: "辞める", reading: "やめる", fr: "démissionner, quitter" },
    ],
    keyPoints: [
      "Après avoir (d'abord) : た + [上で] ; pour, quand on : る + [上で].",
      "Au terme de : [末に] (résultat enfin) ; [あげく] (résultat décevant).",
      "Depuis, plus rien : た + [きり].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Je répondrai après en avoir discuté.",
          answer: "相談した上で、返事します。",
          wrong: ["相談する上で、返事します。", "相談したあげく、返事します。", "相談しない上で、返事します。"],
        },
        {
          fr: "Pour vivre à l'étranger, la langue est importante.",
          answer: "外国で暮らす上で、言葉は大切だ。",
          wrong: [
            "外国で暮らした上で、言葉は大切だ。",
            "外国で暮らす末に、言葉は大切だ。",
            "外国で暮らすの上で、言葉は大切だ。",
          ],
        },
        {
          fr: "Après bien des hésitations, j'ai démissionné.",
          answer: "悩んだ末に、会社を辞めた。",
          wrong: ["悩む末に、会社を辞めた。", "悩んだきり、会社を辞めた。", "悩んだ上に、会社を辞めた。"],
        },
        {
          fr: "Après avoir hésité, je n'ai rien acheté.",
          answer: "迷ったあげく、何も買わなかった。",
          wrong: ["迷うあげく、何も買わなかった。", "迷ったきり、何も買った。", "迷わないあげく、何も買わなかった。"],
        },
        {
          fr: "Au terme d'une longue discussion",
          answer: "長い話し合いの末に",
          wrong: ["長い話し合い末に", "長い話し合いのあげくで", "長い話し合いの上に"],
        },
        {
          fr: "Je ne l'ai pas revu depuis l'an dernier.",
          answer: "去年会ったきりだ。",
          wrong: ["去年会うきりだ。", "去年会った上でだ。", "去年会ったばかりだ。"],
        },
        {
          fr: "Il est parti et n'est pas revenu.",
          answer: "出かけたきり、戻らない。",
          wrong: ["出かけるきり、戻らない。", "出かけた末に、戻らない。", "出かけたっきりに、戻らない。"],
        },
        {
          fr: "Je déciderai après avoir bien réfléchi.",
          answer: "よく考えた上で決めます。",
          wrong: ["よく考える上で決めます。", "よく考えたきり決めます。", "よく考えない上で決めます。"],
        },
        {
          fr: "Après une dispute, ils se sont séparés.",
          answer: "けんかしたあげく、別れた。",
          wrong: ["けんかするあげく、別れた。", "けんかしたきり、別れる。", "けんかしたのあげく、別れた。"],
        },
        {
          fr: "Au terme de longues recherches, il a réussi.",
          answer: "長い研究の末、成功した。",
          wrong: ["長い研究のきり、成功した。", "長い研究のあげく、成功した。", "長い研究の上、成功した。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        {
          fr: "Je déciderai après avoir réfléchi.",
          answers: [
            "よく考えた上で決めます。",
            "よくかんがえたうえできめます。",
            "考えた上で決めます。",
            "かんがえたうえできめます。",
          ],
        },
        { fr: "Je ne l'ai pas revu depuis l'an dernier.", answers: ["去年会ったきりだ。", "きょねんあったきりだ。"] },
        {
          fr: "Après avoir hésité, je n'ai rien acheté.",
          answers: ["迷ったあげく、何も買わなかった。", "まよったあげく、なにもかわなかった。"],
        },
        { fr: "Au terme d'une longue discussion", answers: ["長い話し合いの末に", "ながいはなしあいのすえに"] },
        {
          fr: "Il est parti et n'est pas revenu.",
          answers: ["出かけたきり、戻らない。", "でかけたきり、もどらない。"],
        },
        {
          fr: "Pour vivre au Japon, la langue est importante.",
          answers: ["日本で暮らす上で、言葉は大切だ。", "にほんでくらすうえで、ことばはたいせつだ。"],
        },
      ],
    },
  },
];
