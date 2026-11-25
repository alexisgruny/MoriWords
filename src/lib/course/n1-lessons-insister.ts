import type { Lesson } from "@/lib/course/lessons";

// Cours N1, partie 1 « Insister et limiter » : たりとも / すら / だに,
// をおいて / ならでは, に至るまで / を皮切りに, ともなると / たる.
export const N1_INSISTER_LESSONS: Omit<Lesson, "number" | "kanji">[] = [
  {
    id: "n1-extreme",
    title: "Pas même un seul : たりとも, すら, だに",
    minutes: 18,
    summary: "Insister sur la plus petite unité, dire « même » avec un exemple extrême, et « rien que de… ».",
    sections: [
      {
        title: "Pas un seul : たりとも",
        formula: "一 + compteur + [たりとも] + négatif",
        paragraphs: [
          "[たりとも] insiste sur la **plus petite unité** : « pas même un seul » : 一円[たりとも]無駄にできない.",
          "Toujours avec 一 (一日, 一瞬, 一人) et une négation.",
          "À l'oral courant, on dit plus simplement も : 一日も休まなかった. たりとも est plus soutenu et plus fort.",
        ],
        examples: [
          {
            ja: "一瞬[たりとも]油断できない。",
            reading: "いっしゅん[たりとも]ゆだんできない。",
            romaji: "Isshun [tari tomo] yudan dekinai.",
            fr: "On ne peut pas relâcher son attention une seule seconde.",
          },
          {
            ja: "一日[たりとも]練習を休んだことがない。",
            reading: "いちにち[たりとも]れんしゅうをやすんだことがない。",
            romaji: "Ichinichi [tari tomo] renshuu o yasunda koto ga nai.",
            fr: "Je n'ai jamais manqué l'entraînement, pas un seul jour.",
          },
          {
            ja: "一円[たりとも]無駄にはできない。",
            reading: "いちえん[たりとも]むだにはできない。",
            romaji: "Ichien [tari tomo] muda ni wa dekinai.",
            fr: "Je ne peux pas gaspiller un seul yen.",
          },
        ],
        tip: "Sans 一 ni négation, たりとも ne s'emploie pas : 三円たりとも est faux.",
      },
      {
        title: "Même : すら, さえ",
        tip: "[さえ]～[ば] ne veut pas dire « même » : 時間[さえ]あれ[ば] veut dire « pourvu que j'aie le temps ».",
        formula: "Nom + [すら] / [さえ]　／　[さえ] ～[ば] (il suffit que)",
        paragraphs: [
          "[すら] (écrit) et [さえ] : « **même** », pour un exemple extrême : 名前[すら]書けない (il ne sait même pas écrire son nom).",
          "[さえ]～[ば] : « il suffit que » : 時間[さえ]あれ[ば]、行ける.",
        ],
        examples: [
          {
            ja: "疲れて、立つこと[すら]できなかった。",
            reading: "つかれて、たつこと[すら]できなかった。",
            romaji: "Tsukarete, tatsu koto [sura] dekinakatta.",
            fr: "J'étais si épuisé·e que je ne pouvais même pas me lever.",
          },
          {
            ja: "お金[さえ]あれ[ば]、何でもできると思っている。",
            reading: "おかね[さえ]あれ[ば]、なんでもできるとおもっている。",
            romaji: "Okane [sae] are[ba], nan demo dekiru to omotte iru.",
            fr: "Il pense qu'il suffit d'avoir de l'argent pour tout faire.",
          },
          {
            ja: "彼は自分の名前[すら]書けない。",
            reading: "かれはじぶんのなまえ[すら]かけない。",
            romaji: "Kare wa jibun no namae [sura] kakenai.",
            fr: "Il ne sait même pas écrire son propre nom.",
          },
        ],
      },
      {
        title: "Rien que de : だに",
        tip: "[だに] ne s'emploie qu'avec quelques verbes (想像する, 考える, 思い出す) : on ne dit pas 見るだに.",
        formula: "想像する・考える・思い出す + [だに]　／　夢に[だに]思わない",
        paragraphs: [
          "[だに] (très écrit) : « rien que de… » ou « même pas » : 想像する[だに]恐ろしい (rien que d'y penser, ça fait peur).",
          "Il est figé avec quelques verbes : 想像する, 考える, 思い出す, et 夢にだに思わない.",
        ],
        examples: [
          {
            ja: "事故のことは、思い出す[だに]恐ろしい。",
            reading: "じこのことは、おもいだす[だに]おそろしい。",
            romaji: "Jiko no koto wa, omoidasu [dani] osoroshii.",
            fr: "Rien que de repenser à l'accident, j'en ai des frissons.",
          },
          {
            ja: "優勝するとは、夢に[だに]思わなかった。",
            reading: "ゆうしょうするとは、ゆめに[だに]おもわなかった。",
            romaji: "Yuushou suru to wa, yume ni [dani] omowanakatta.",
            fr: "Je n'aurais même pas osé rêver de gagner.",
          },
          {
            ja: "地球が温暖化した未来は、想像する[だに]恐ろしい。",
            reading: "ちきゅうがおんだんかしたみらいは、そうぞうする[だに]おそろしい。",
            romaji: "Chikyuu ga ondanka shita mirai wa, souzou suru [dani] osoroshii.",
            fr: "Rien que d'imaginer l'avenir d'une Terre réchauffée, j'ai peur.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "油断", reading: "ゆだん", fr: "inattention, négligence" },
      { ja: "無駄", reading: "むだ", fr: "gaspillage, inutile" },
      { ja: "一瞬", reading: "いっしゅん", fr: "un instant" },
      { ja: "恐ろしい", reading: "おそろしい", fr: "effrayant" },
      { ja: "想像", reading: "そうぞう", fr: "imagination" },
      { ja: "優勝", reading: "ゆうしょう", fr: "victoire (championnat)" },
      { ja: "節約", reading: "せつやく", fr: "économie" },
      { ja: "集中", reading: "しゅうちゅう", fr: "concentration" },
    ],
    keyPoints: [
      "Pas un seul : 一 + compteur + [たりとも] + négatif.",
      "Même : [すら] / [さえ] ; il suffit que : [さえ]～[ば].",
      "Rien que de (écrit) : 想像する[だに].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Pas un seul yen à gaspiller.",
          answer: "一円たりとも無駄にできない。",
          wrong: ["一円たりとも無駄にできる。", "百円たりとも無駄にできない。", "一円たりとも無駄にした。"],
        },
        {
          fr: "On ne peut pas relâcher son attention une seconde.",
          answer: "一瞬たりとも油断できない。",
          wrong: ["一瞬たりとも油断できる。", "一瞬たりで油断できない。", "一瞬たりとも油断した。"],
        },
        {
          fr: "Il ne sait même pas écrire son nom.",
          answer: "名前すら書けない。",
          wrong: ["名前すら書ける。", "名前たりとも書けない。", "名前さえあれば書ける。"],
        },
        {
          fr: "Il suffit d'avoir du temps pour y aller.",
          answer: "時間さえあれば、行ける。",
          wrong: ["時間さえあると、行けない。", "時間たりともあれば、行ける。", "時間すらあれば、行ける。"],
        },
        {
          fr: "Rien que d'y penser, ça fait peur.",
          answer: "想像するだに恐ろしい。",
          wrong: ["想像したたりとも恐ろしい。", "想像するだにで恐ろしい。", "想像するだにが恐ろしい。"],
        },
        {
          fr: "Je n'aurais même pas osé en rêver.",
          answer: "夢にだに思わなかった。",
          wrong: ["夢にたりとも思わなかった。", "夢にだに思った。", "夢にすら思った。"],
        },
        {
          fr: "Pas un seul jour de repos.",
          answer: "一日たりとも休まなかった。",
          wrong: ["一日たりとも休んだ。", "二日たりとも休まなかった。", "一日たりとも休めた。"],
        },
        {
          fr: "Même un enfant le sait.",
          answer: "子どもですら知っている。",
          wrong: ["子どもたりとも知っている。", "子どもだにで知っている。", "子どもすらで知っている。"],
        },
        {
          fr: "Je ne pouvais même pas me lever.",
          answer: "立つことすらできなかった。",
          wrong: ["立つことすらできた。", "立つことたりともできなかった。", "立つことにすらできなかった。"],
        },
        {
          fr: "Il suffit que tu sois là.",
          answer: "君さえいれば、いい。",
          wrong: ["君さえいると、だめだ。", "君たりともいれば、いい。", "君すらいれば、いい。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        {
          fr: "Pas un seul yen à gaspiller.",
          answers: ["一円たりとも無駄にできない。", "いちえんたりともむだにできない。"],
        },
        {
          fr: "Il ne sait même pas écrire son nom.",
          answers: ["名前すら書けない。", "なまえすらかけない。", "名前さえ書けない。", "なまえさえかけない。"],
        },
        { fr: "Il suffit d'avoir du temps.", answers: ["時間さえあればいい。", "じかんさえあればいい。"] },
        {
          fr: "Rien que d'y penser, ça fait peur.",
          answers: ["想像するだに恐ろしい。", "そうぞうするだにおそろしい。"],
        },
        {
          fr: "On ne peut pas relâcher son attention une seconde.",
          answers: ["一瞬たりとも油断できない。", "いっしゅんたりともゆだんできない。"],
        },
        {
          fr: "Même un enfant le sait.",
          answers: [
            "子どもですら知っている。",
            "こどもですらしっている。",
            "子どもでさえ知っている。",
            "こどもでさえしっている。",
          ],
        },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n1-tarimo", label: "Plus de phrases avec ～たりとも" },
  },
  {
    id: "n1-unique",
    title: "Unique en son genre : をおいて, ならでは, に限ったことではない",
    minutes: 15,
    summary:
      "Dire qu'il n'y a personne d'autre, ce qu'un lieu ou un métier a d'unique, et qu'un problème n'est pas isolé.",
    sections: [
      {
        title: "Personne d'autre que : をおいて",
        tip: "[をおいて] est toujours suivi de ほかに et d'un négatif : 彼女[をおいて]ほかにいない.",
        formula: "Nom + [をおいて] + ほかに～ない",
        paragraphs: [
          "[をおいてほかにない] : il n'y a **personne d'autre** que… : この役ができるのは、彼女[をおいて]ほかにいない.",
          "C'est un éloge fort : rien ne peut remplacer ce qu'on cite. Le style est écrit ou solennel.",
        ],
        examples: [
          {
            ja: "この役ができるのは、彼女[をおいて]ほかにいない。",
            reading: "このやくができるのは、かのじょ[をおいて]ほかにいない。",
            romaji: "Kono yaku ga dekiru no wa, kanojo [o oite] hoka ni inai.",
            fr: "Personne d'autre qu'elle ne peut jouer ce rôle.",
          },
          {
            ja: "留学するなら、今[をおいて]ほかにない。",
            reading: "りゅうがくするなら、いま[をおいて]ほかにない。",
            romaji: "Ryuugaku suru nara, ima [o oite] hoka ni nai.",
            fr: "Si je dois partir étudier à l'étranger, c'est maintenant ou jamais.",
          },
          {
            ja: "この問題を解決できるのは、田中さん[をおいて]ほかにいない。",
            reading: "このもんだいをかいけつできるのは、たなかさん[をおいて]ほかにいない。",
            romaji: "Kono mondai o kaiketsu dekiru no wa, Tanaka-san [o oite] hoka ni inai.",
            fr: "Personne d'autre que Tanaka ne peut résoudre ce problème.",
          },
        ],
      },
      {
        title: "Propre à : ならでは",
        tip: "[ならでは] est un éloge : pour un défaut propre à un lieu, on dit plutôt 特有 (東京特有の問題).",
        formula: "Nom + [ならでは]の + nom",
        paragraphs: [
          "[ならでは] : « que seul… peut offrir », un éloge : 京都[ならでは]の景色.",
          "Toujours suivi de の + nom, ou de だ en fin de phrase.",
          "Le nom qui précède est souvent un lieu, une saison ou une personne : 冬ならではの楽しみ (un plaisir que seul l'hiver offre).",
        ],
        examples: [
          {
            ja: "これは職人[ならでは]の技だ。",
            reading: "これはしょくにん[ならでは]のわざだ。",
            romaji: "Kore wa shokunin [nara de wa] no waza da.",
            fr: "C'est un savoir-faire que seul un artisan possède.",
          },
          {
            ja: "旅館[ならでは]のおもてなしを楽しんだ。",
            reading: "りょかん[ならでは]のおもてなしをたのしんだ。",
            romaji: "Ryokan [nara de wa] no omotenashi o tanoshinda.",
            fr: "J'ai profité de l'hospitalité propre aux auberges japonaises.",
          },
          {
            ja: "手作り[ならでは]の温かみがある。",
            reading: "てづくり[ならでは]のあたたかみがある。",
            romaji: "Tezukuri [nara de wa] no atatakami ga aru.",
            fr: "Il a cette chaleur que seul le fait main peut donner.",
          },
        ],
      },
      {
        title: "Pas propre à : に限ったことではない",
        tip: "Ne le confonds pas avec に限る (rien de tel que) : に限ったことではない veut dire « ce n'est pas seulement le cas de ».",
        formula: "Nom + [に限ったことではない]",
        paragraphs: [
          "[に限ったことではない] : « ce n'est **pas propre** à… », le problème est plus général : 人手不足は日本[に限ったことではない].",
          "On l'emploie souvent pour un problème : on montre qu'il est général et qu'il ne faut pas en accuser un seul cas.",
        ],
        examples: [
          {
            ja: "人手不足は日本[に限ったことではない]。",
            reading: "ひとでぶそくはにほん[にかぎったことではない]。",
            romaji: "Hitode busoku wa Nihon [ni kagitta koto de wa nai].",
            fr: "Le manque de main-d'œuvre n'est pas propre au Japon.",
          },
          {
            ja: "彼の遅刻は今日[に限ったことではない]。",
            reading: "かれのちこくはきょう[にかぎったことではない]。",
            romaji: "Kare no chikoku wa kyou [ni kagitta koto de wa nai].",
            fr: "Ce n'est pas la première fois qu'il est en retard.",
          },
          {
            ja: "子どもの読書離れは、この町[に限ったことではない]。",
            reading: "こどものどくしょばなれは、このまち[にかぎったことではない]。",
            romaji: "Kodomo no dokusho banare wa, kono machi [ni kagitta koto de wa nai].",
            fr: "Le désintérêt des enfants pour la lecture n'est pas propre à cette ville.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "役", reading: "やく", fr: "rôle" },
      { ja: "職人", reading: "しょくにん", fr: "artisan" },
      { ja: "技術", reading: "ぎじゅつ", fr: "technique" },
      { ja: "任せる", reading: "まかせる", fr: "confier" },
      { ja: "伝統", reading: "でんとう", fr: "tradition" },
      { ja: "独特", reading: "どくとく", fr: "particulier, unique" },
      { ja: "地方", reading: "ちほう", fr: "région, province" },
      { ja: "人手", reading: "ひとで", fr: "main-d'œuvre" },
    ],
    keyPoints: [
      "Personne d'autre que : nom + [をおいて] ほかに～ない.",
      "Propre à (éloge) : nom + [ならでは]の + nom.",
      "Pas propre à : nom + [に限ったことではない].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Personne d'autre qu'elle ne peut le faire.",
          answer: "彼女をおいてほかにいない。",
          wrong: ["彼女をおいてほかにいる。", "彼女ならではほかにいない。", "彼女に限ってほかにいない。"],
        },
        {
          fr: "C'est maintenant ou jamais.",
          answer: "今をおいてほかにない。",
          wrong: ["今をおいてほかにある。", "今ならではほかにない。", "今に限ったことではない。"],
        },
        {
          fr: "Un savoir-faire propre aux artisans",
          answer: "職人ならではの技",
          wrong: ["職人ならでは技", "職人ならではな技", "職人に限ったことの技"],
        },
        {
          fr: "L'hospitalité propre aux ryokan",
          answer: "旅館ならではのおもてなし",
          wrong: ["旅館ならでのおもてなし", "旅館をおいてのおもてなし", "旅館に限らずのおもてなし"],
        },
        {
          fr: "Ce n'est pas propre au Japon.",
          answer: "日本に限ったことではない。",
          wrong: ["日本に限ることではない。", "日本ならではことではない。", "日本ならではのことだ。"],
        },
        {
          fr: "Ce n'est pas la première fois qu'il est en retard.",
          answer: "遅刻は今日に限ったことではない。",
          wrong: ["遅刻は今日に限ったことだ。", "遅刻は今日をおいてない。", "遅刻は今日ならではだ。"],
        },
        {
          fr: "Un paysage que seul Kyoto offre",
          answer: "京都ならではの景色",
          wrong: ["京都ならではな景色", "京都に限っての景色", "京都をおいての景色"],
        },
        {
          fr: "Pour ce travail, personne d'autre que lui.",
          answer: "この仕事は彼をおいてほかにない。",
          wrong: [
            "この仕事は彼をおいてほかにある。",
            "この仕事は彼をおくほかにない。",
            "この仕事は彼ならではほかにない。",
          ],
        },
        {
          fr: "Ce problème n'est pas propre aux jeunes.",
          answer: "この問題は若者に限ったことではない。",
          wrong: [
            "この問題は若者に限ったことだ。",
            "この問題は若者ならではではない。",
            "この問題は若者ならではのことだ。",
          ],
        },
        {
          fr: "Un plat propre à cette région",
          answer: "この地方ならではの料理",
          wrong: ["この地方ならでは料理", "この地方をおいての料理", "この地方に限ったことの料理"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "Un savoir-faire propre aux artisans", answers: ["職人ならではの技", "しょくにんならではのわざ"] },
        { fr: "C'est maintenant ou jamais.", answers: ["今をおいてほかにない。", "いまをおいてほかにない。"] },
        {
          fr: "Ce n'est pas propre au Japon.",
          answers: ["日本に限ったことではない。", "にほんにかぎったことではない。"],
        },
        { fr: "Personne d'autre que lui.", answers: ["彼をおいてほかにいない。", "かれをおいてほかにいない。"] },
        { fr: "Un paysage propre à Kyoto", answers: ["京都ならではの景色", "きょうとならではのけしき"] },
        {
          fr: "Ce n'est pas la première fois.",
          answers: ["今日に限ったことではない。", "きょうにかぎったことではない。"],
        },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n1-nara-dewa", label: "Plus de phrases avec ～ならでは" },
  },
  {
    id: "n1-etendue",
    title: "De… jusqu'à : に至るまで, に至っては, を皮切りに",
    minutes: 15,
    summary:
      "Insister sur l'étendue jusqu'au détail, citer le cas le plus extrême, et marquer le point de départ d'une série.",
    sections: [
      {
        title: "Jusqu'à : に至るまで",
        tip: "[に至るまで] insiste sur l'étendue, jusqu'au détail : pour une simple limite, まで suffit.",
        formula: "(A から) B + [に至るまで]",
        paragraphs: [
          "[に至るまで] : « jusqu'à », en insistant sur l'**étendue**, jusqu'au détail le plus inattendu : 子どもから大人[に至るまで].",
          "On l'emploie souvent avec から : 北海道から沖縄に至るまで (du nord au sud du Japon).",
        ],
        examples: [
          {
            ja: "このホテルは、家具から食器[に至るまで]すべて手作りだ。",
            reading: "このホテルは、かぐからしょっき[にいたるまで]すべててづくりだ。",
            romaji: "Kono hoteru wa, kagu kara shokki [ni itaru made] subete tezukuri da.",
            fr: "Dans cet hôtel, tout est fait main, des meubles jusqu'à la vaisselle.",
          },
          {
            ja: "細かい点[に至るまで]、丁寧に説明してくれた。",
            reading: "こまかいてん[にいたるまで]、ていねいにせつめいしてくれた。",
            romaji: "Komakai ten [ni itaru made], teinei ni setsumei shite kureta.",
            fr: "Il m'a tout expliqué avec soin, jusqu'aux moindres détails.",
          },
          {
            ja: "この祭りには、子どもからお年寄り[に至るまで]、町中の人が参加する。",
            reading: "このまつりには、こどもからおとしより[にいたるまで]、まちじゅうのひとがさんかする。",
            romaji: "Kono matsuri ni wa, kodomo kara otoshiyori [ni itaru made], machijuu no hito ga sanka suru.",
            fr: "Des enfants jusqu'aux personnes âgées, toute la ville participe à cette fête.",
          },
        ],
      },
      {
        title: "Quant à…, c'est pire : に至っては",
        tip: "[に至っては] cite le cas extrême d'une série : on parle d'abord des autres cas, puis du pire.",
        formula: "Nom + [に至っては]",
        paragraphs: [
          "[に至っては] : on cite le cas **le plus extrême** d'une série, souvent négatif : 弟[に至っては]、お湯も沸かせない.",
          "Le cas cité est le pire, ou le plus étonnant, d'une série déjà évoquée. Le ton est souvent critique ou ironique.",
        ],
        examples: [
          {
            ja: "みんな遅れたが、田中さん[に至っては]来もしなかった。",
            reading: "みんなおくれたが、たなかさん[にいたっては]きもしなかった。",
            romaji: "Minna okureta ga, Tanaka-san [ni itatte wa] ki mo shinakatta.",
            fr: "Tout le monde était en retard, et Tanaka, lui, n'est même pas venu.",
          },
          {
            ja: "兄は料理が苦手で、弟[に至っては]お湯も沸かせない。",
            reading: "あにはりょうりがにがてで、おとうと[にいたっては]おゆもわかせない。",
            romaji: "Ani wa ryouri ga nigate de, otouto [ni itatte wa] oyu mo wakasenai.",
            fr: "Mon grand frère cuisine mal, et le petit ne sait même pas faire bouillir de l'eau.",
          },
          {
            ja: "物価が上がり、野菜[に至っては]去年の倍になった。",
            reading: "ぶっかがあがり、やさい[にいたっては]きょねんのばいになった。",
            romaji: "Bukka ga agari, yasai [ni itatte wa] kyonen no bai ni natta.",
            fr: "Les prix ont augmenté ; quant aux légumes, ils ont carrément doublé depuis l'an dernier.",
          },
        ],
      },
      {
        title: "Point de départ : を皮切りに",
        tip: "[を皮切りに] ouvre une série d'événements du même type : pas pour un événement isolé.",
        formula: "Nom + [を皮切りに]",
        paragraphs: [
          "[を皮切りに] : le **point de départ** d'une série d'événements : 東京公演[を皮切りに]、全国ツアーが始まった.",
          "On l'emploie surtout pour des événements publics : tournées, ventes, campagnes. Les événements suivants sont de même nature.",
        ],
        examples: [
          {
            ja: "東京公演[を皮切りに]、全国ツアーが始まった。",
            reading: "とうきょうこうえん[をかわきりに]、ぜんこくツアーがはじまった。",
            romaji: "Toukyou kouen [o kawakiri ni], zenkoku tsuaa ga hajimatta.",
            fr: "La tournée nationale a commencé par un concert à Tokyo.",
          },
          {
            ja: "彼の発言[を皮切りに]、次々と意見が出た。",
            reading: "かれのはつげん[をかわきりに]、つぎつぎといけんがでた。",
            romaji: "Kare no hatsugen [o kawakiri ni], tsugitsugi to iken ga deta.",
            fr: "À partir de sa remarque, les avis se sont enchaînés.",
          },
          {
            ja: "大阪店[を皮切りに]、全国に店を広げた。",
            reading: "おおさかてん[をかわきりに]、ぜんこくにみせをひろげた。",
            romaji: "Oosaka-ten [o kawakiri ni], zenkoku ni mise o hirogeta.",
            fr: "En commençant par sa boutique d'Osaka, l'enseigne s'est étendue dans tout le pays.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "家具", reading: "かぐ", fr: "meuble" },
      { ja: "食器", reading: "しょっき", fr: "vaisselle" },
      { ja: "細かい", reading: "こまかい", fr: "fin, détaillé" },
      { ja: "全国", reading: "ぜんこく", fr: "tout le pays" },
      { ja: "公演", reading: "こうえん", fr: "représentation, concert" },
      { ja: "発言", reading: "はつげん", fr: "prise de parole" },
      { ja: "苦手", reading: "にがて", fr: "pas doué, mal à l'aise avec" },
      { ja: "沸かす", reading: "わかす", fr: "faire bouillir" },
    ],
    keyPoints: [
      "Jusqu'à (l'étendue) : (A から) B + [に至るまで].",
      "Le cas le plus extrême : nom + [に至っては].",
      "Point de départ d'une série : nom + [を皮切りに].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Des meubles jusqu'à la vaisselle",
          answer: "家具から食器に至るまで",
          wrong: ["家具から食器に至っては", "家具から食器を皮切りに", "家具から食器に至りまで"],
        },
        {
          fr: "Jusqu'aux moindres détails",
          answer: "細かい点に至るまで",
          wrong: ["細かい点に至って", "細かい点を至るまで", "細かい点に至っては"],
        },
        {
          fr: "Et Tanaka, lui, n'est même pas venu.",
          answer: "田中さんに至っては来もしなかった。",
          wrong: [
            "田中さんに至るまで来もしなかった。",
            "田中さんを皮切りに来もしなかった。",
            "田中さんに至れば来もしなかった。",
          ],
        },
        {
          fr: "La tournée a commencé par Tokyo.",
          answer: "東京を皮切りに、ツアーが始まった。",
          wrong: [
            "東京に至っては、ツアーが始まった。",
            "東京を皮切って、ツアーが始まった。",
            "東京に至るまで、ツアーが始まった。",
          ],
        },
        {
          fr: "À partir de sa remarque, les avis ont fusé.",
          answer: "彼の発言を皮切りに、意見が出た。",
          wrong: [
            "彼の発言に至っては、意見が出た。",
            "彼の発言が皮切りに、意見が出た。",
            "彼の発言に至るまで、意見が出た。",
          ],
        },
        {
          fr: "Des enfants jusqu'aux personnes âgées",
          answer: "子どもからお年寄りに至るまで",
          wrong: ["子どもからお年寄りに至っては", "子どもからお年寄りを皮切りに", "子どもからお年寄りに至って"],
        },
        {
          fr: "Et le petit frère ne sait même pas faire bouillir de l'eau.",
          answer: "弟に至っては、お湯も沸かせない。",
          wrong: [
            "弟に至るまで、お湯も沸かせない。",
            "弟を皮切りに、お湯も沸かせない。",
            "弟に至りては、お湯も沸かせない。",
          ],
        },
        {
          fr: "Tout est fait main, jusqu'aux boutons.",
          answer: "ボタンに至るまで手作りだ。",
          wrong: ["ボタンを至るまで手作りだ。", "ボタンに至ってまで手作りだ。", "ボタンを皮切りに手作りだ。"],
        },
        {
          fr: "Cet incident a été le point de départ d'une série de problèmes.",
          answer: "この事件を皮切りに、問題が続いた。",
          wrong: [
            "この事件を皮切って、問題が続いた。",
            "この事件に至っては、問題が続いた。",
            "この事件に至るまで、問題が続いた。",
          ],
        },
        {
          fr: "Quant à mon père, il ne sait même pas allumer l'ordinateur.",
          answer: "父に至っては、パソコンもつけられない。",
          wrong: [
            "父に至るまで、パソコンもつけられない。",
            "父を皮切りに、パソコンもつけられない。",
            "父に至っても、パソコンもつけられない。",
          ],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "Jusqu'aux moindres détails", answers: ["細かい点に至るまで", "こまかいてんにいたるまで"] },
        {
          fr: "Des enfants jusqu'aux adultes",
          answers: ["子どもから大人に至るまで", "こどもからおとなにいたるまで", "子供から大人に至るまで"],
        },
        { fr: "À commencer par Tokyo", answers: ["東京を皮切りに", "とうきょうをかわきりに"] },
        {
          fr: "Quant au petit frère, il ne sait même pas faire bouillir de l'eau.",
          answers: ["弟に至っては、お湯も沸かせない。", "おとうとにいたっては、おゆもわかせない。"],
        },
        {
          fr: "La tournée a commencé par Tokyo.",
          answers: ["東京を皮切りに、ツアーが始まった。", "とうきょうをかわきりに、ツアーがはじまった。"],
        },
        {
          fr: "Et Tanaka n'est même pas venu.",
          answers: ["田中さんに至っては来もしなかった。", "たなかさんにいたってはきもしなかった。"],
        },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n1-ni-itaru-made", label: "Plus de phrases avec ～に至るまで" },
  },
  {
    id: "n1-statut",
    title: "Le rang oblige : ともなると, ともあろう, たる",
    minutes: 15,
    summary: "Ce qui change quand on atteint un statut, le reproche à quelqu'un de haut rang, et ce qu'un rang exige.",
    sections: [
      {
        title: "Quand on en arrive là : ともなると",
        tip: "Le nom désigne un statut ou un moment particulier (社長, 年末), pas un nom ordinaire comme 本.",
        formula: "Nom (statut, moment) + [ともなると] / [ともなれば]",
        paragraphs: [
          "[ともなると] : quand on **atteint** un certain statut ou moment, les choses changent naturellement : 大学生[ともなると]、責任も重くなる.",
          "ともなれば a le même sens : 社長ともなれば、忙しいだろう.",
        ],
        examples: [
          {
            ja: "社長[ともなると]、休みもほとんどない。",
            reading: "しゃちょう[ともなると]、やすみもほとんどない。",
            romaji: "Shachou [to mo naru to], yasumi mo hotondo nai.",
            fr: "Quand on est directeur, on n'a presque plus de congés.",
          },
          {
            ja: "年末[ともなれば]、街はにぎやかになる。",
            reading: "ねんまつ[ともなれば]、まちはにぎやかになる。",
            romaji: "Nenmatsu [to mo nareba], machi wa nigiyaka ni naru.",
            fr: "À la fin de l'année, la ville s'anime.",
          },
          {
            ja: "十二月[ともなると]、夜はかなり冷える。",
            reading: "じゅうにがつ[ともなると]、よるはかなりひえる。",
            romaji: "Juunigatsu [to mo naru to], yoru wa kanari hieru.",
            fr: "Une fois en décembre, les nuits deviennent vraiment froides.",
          },
        ],
      },
      {
        title: "Quelqu'un de ce rang, et pourtant : ともあろう",
        tip: "C'est toujours un reproche envers quelqu'un dont on attendait mieux (教師, 警察官).",
        formula: "Nom (rang) + [ともあろう] + 者・人 + が",
        paragraphs: [
          "[ともあろう者が] : « quelqu'un de ce rang, et pourtant… », un **reproche** : 教師[ともあろう者が]、うそをつくとは.",
          "La phrase finit souvent par とは ou なんて, qui marquent l'indignation : ～ともあろう者が～とは (qu'un… puisse…).",
        ],
        examples: [
          {
            ja: "警察官[ともあろう者が]、法律を破るなんて。",
            reading: "けいさつかん[ともあろうものが]、ほうりつをやぶるなんて。",
            romaji: "Keisatsukan [to mo arou mono ga], houritsu o yaburu nante.",
            fr: "Un policier qui enfreint la loi, c'est impensable.",
          },
          {
            ja: "大臣[ともあろう人が]、そんな発言をするべきではない。",
            reading: "だいじん[ともあろうひとが]、そんなはつげんをするべきではない。",
            romaji: "Daijin [to mo arou hito ga], sonna hatsugen o suru beki de wa nai.",
            fr: "Un ministre ne devrait pas tenir de tels propos.",
          },
          {
            ja: "医者[ともあろう者が]、たばこを吸うとは。",
            reading: "いしゃ[ともあろうものが]、たばこをすうとは。",
            romaji: "Isha [to mo arou mono ga], tabako o suu to wa.",
            fr: "Un médecin qui fume, c'est un comble.",
          },
        ],
      },
      {
        title: "Digne de ce nom : たる",
        formula: "Nom + [たる] + 者",
        paragraphs: [
          "[たる] : « en tant que, digne de ce nom », pour ce qu'un rang **exige** : 医者[たる]者、患者の命を第一に考えるべきだ.",
          "C'est très écrit et solennel : on rappelle ce que doit être quelqu'un digne de son rôle. La suite contient souvent べきだ.",
        ],
        examples: [
          {
            ja: "医者[たる]者、患者の命を第一に考えるべきだ。",
            reading: "いしゃ[たる]もの、かんじゃのいのちをだいいちにかんがえるべきだ。",
            romaji: "Isha [taru] mono, kanja no inochi o daiichi ni kangaeru beki da.",
            fr: "Un médecin digne de ce nom doit faire passer la vie des patients avant tout.",
          },
          {
            ja: "リーダー[たる]者は、責任から逃げてはいけない。",
            reading: "リーダー[たる]ものは、せきにんからにげてはいけない。",
            romaji: "Riidaa [taru] mono wa, sekinin kara nigete wa ikenai.",
            fr: "Un vrai chef ne doit pas fuir ses responsabilités.",
          },
          {
            ja: "教師[たる]者、生徒の手本でなければならない。",
            reading: "きょうし[たる]もの、せいとのてほんでなければならない。",
            romaji: "Kyoushi [taru] mono, seito no tehon de nakereba naranai.",
            fr: "Un enseignant digne de ce nom doit être un modèle pour ses élèves.",
          },
        ],
        tip: "ともあろう reproche un écart ; たる rappelle une exigence.",
      },
    ],
    vocabulary: [
      { ja: "警察官", reading: "けいさつかん", fr: "policier" },
      { ja: "大臣", reading: "だいじん", fr: "ministre" },
      { ja: "患者", reading: "かんじゃ", fr: "patient" },
      { ja: "命", reading: "いのち", fr: "vie" },
      { ja: "手本", reading: "てほん", fr: "modèle, exemple" },
      { ja: "年末", reading: "ねんまつ", fr: "fin d'année" },
      { ja: "逃げる", reading: "にげる", fr: "fuir" },
      { ja: "破る", reading: "やぶる", fr: "enfreindre, déchirer" },
    ],
    keyPoints: [
      "Quand on atteint ce statut : nom + [ともなると].",
      "Reproche à quelqu'un de ce rang : nom + [ともあろう者が].",
      "Ce que le rang exige : nom + [たる者].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Quand on est directeur, plus de congés.",
          answer: "社長ともなると、休みもない。",
          wrong: ["社長ともあろう、休みもない。", "社長たると、休みもない。", "社長ともなれると、休みもない。"],
        },
        {
          fr: "À la fin de l'année, la ville s'anime.",
          answer: "年末ともなれば、街はにぎやかになる。",
          wrong: [
            "年末ともあろう者が、街はにぎやかになる。",
            "年末たる、街はにぎやかになる。",
            "年末ともなりば、街はにぎやかになる。",
          ],
        },
        {
          fr: "Un policier qui enfreint la loi !",
          answer: "警察官ともあろう者が、法律を破るなんて。",
          wrong: [
            "警察官ともなると者が、法律を破るなんて。",
            "警察官ともあろうの者が、法律を破るなんて。",
            "警察官であろう者が、法律を破るなんて。",
          ],
        },
        {
          fr: "Un médecin digne de ce nom pense d'abord aux patients.",
          answer: "医者たる者、患者を第一に考えるべきだ。",
          wrong: [
            "医者ともなると者、患者を第一に考えるべきだ。",
            "医者たるの者、患者を第一に考えるべきだ。",
            "医者たり者、患者を第一に考えるべきだ。",
          ],
        },
        {
          fr: "Un ministre ne devrait pas dire ça.",
          answer: "大臣ともあろう人が、そんなことを言うべきではない。",
          wrong: [
            "大臣ともなる人が、そんなことを言うべきではない。",
            "大臣たるの人が、そんなことを言うべきではない。",
            "大臣ともあろう人を、そんなことを言うべきではない。",
          ],
        },
        {
          fr: "Quand on devient étudiant, les responsabilités augmentent.",
          answer: "大学生ともなると、責任も重くなる。",
          wrong: [
            "大学生ともあろうと、責任も重くなる。",
            "大学生たると、責任も重くなる。",
            "大学生ともなるに、責任も重くなる。",
          ],
        },
        {
          fr: "Un vrai chef ne fuit pas.",
          answer: "リーダーたる者は、逃げてはいけない。",
          wrong: [
            "リーダーたるの者は、逃げてはいけない。",
            "リーダーともなる者は、逃げてはいけない。",
            "リーダーたれ者は、逃げてはいけない。",
          ],
        },
        {
          fr: "Un professeur qui ment !",
          answer: "教師ともあろう者が、うそをつくとは。",
          wrong: [
            "教師ともなると者が、うそをつくとは。",
            "教師ともあろうな者が、うそをつくとは。",
            "教師ともあろう者は、うそをつくとは。",
          ],
        },
        {
          fr: "Quand on a cinquante ans, on se fatigue vite.",
          answer: "五十歳ともなると、疲れやすい。",
          wrong: ["五十歳ともあろうと、疲れやすい。", "五十歳たると、疲れやすい。", "五十歳ともなりと、疲れやすい。"],
        },
        {
          fr: "Un étudiant digne de ce nom étudie.",
          answer: "学生たる者、勉強すべきだ。",
          wrong: ["学生たるの者、勉強すべきだ。", "学生ともあろう、勉強すべきだ。", "学生たる者に、勉強すべきだ。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "Quand on est directeur", answers: ["社長ともなると", "しゃちょうともなると"] },
        { fr: "Un médecin digne de ce nom", answers: ["医者たる者", "いしゃたるもの"] },
        {
          fr: "Un policier qui ment !",
          answers: ["警察官ともあろう者がうそをつくなんて。", "けいさつかんともあろうものがうそをつくなんて。"],
        },
        {
          fr: "À la fin de l'année, la ville s'anime.",
          answers: [
            "年末ともなると、街はにぎやかになる。",
            "ねんまつともなると、まちはにぎやかになる。",
            "年末ともなれば、街はにぎやかになる。",
            "ねんまつともなれば、まちはにぎやかになる。",
          ],
        },
        { fr: "Quand on devient étudiant", answers: ["大学生ともなると", "だいがくせいともなると"] },
        {
          fr: "Un vrai chef ne fuit pas.",
          answers: ["リーダーたる者は逃げてはいけない。", "リーダーたるものはにげてはいけない。"],
        },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n1-to-mo-naru-to", label: "Plus de phrases avec ～ともなると" },
  },
];
