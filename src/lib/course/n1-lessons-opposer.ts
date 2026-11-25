import type { Lesson } from "@/lib/course/lessons";

// Cours N1, partie 2 « Concessions et oppositions » : といえども /
// たところで / であれ, をよそに / をものともせず, ものを / ないまでも /
// までもない, が最後 / ようものなら / ばそれまでだ.
export const N1_OPPOSER_LESSONS: Omit<Lesson, "number" | "kanji">[] = [
  {
    id: "n1-concession",
    title: "Même si : といえども, たところで, であれ",
    minutes: 15,
    summary: "« Même s'il s'agit de », « ça ne servirait à rien », et « quel que soit ».",
    sections: [
      {
        title: "Même s'il s'agit de : といえども",
        tip: "C'est du style écrit : à l'oral, on dit でも ou であっても.",
        formula: "Nom / forme familière + [といえども]",
        paragraphs: [
          "[といえども] : « même s'il s'agit de », très **écrit** : 専門家[といえども]、間違えることはある.",
          "Le nom désigne souvent quelqu'un d'exceptionnel ou un cas extrême : même lui n'échappe pas à la règle.",
        ],
        examples: [
          {
            ja: "専門家[といえども]、すべてを知っているわけではない。",
            reading: "せんもんか[といえども]、すべてをしっているわけではない。",
            romaji: "Senmonka [to iedomo], subete o shitte iru wake de wa nai.",
            fr: "Même un spécialiste ne sait pas tout.",
          },
          {
            ja: "子ども[といえども]、ルールは守らなければならない。",
            reading: "こども[といえども]、ルールはまもらなければならない。",
            romaji: "Kodomo [to iedomo], ruuru wa mamoranakereba naranai.",
            fr: "Même un enfant doit respecter les règles.",
          },
          {
            ja: "冬[といえども]、この地方は暖かい。",
            reading: "ふゆ[といえども]、このちほうはあたたかい。",
            romaji: "Fuyu [to iedomo], kono chihou wa atatakai.",
            fr: "Même en hiver, cette région est douce.",
          },
        ],
      },
      {
        title: "Ça ne servirait à rien : たところで",
        formula: "Verbe en た + [ところで] + résultat inutile",
        paragraphs: [
          "[たところで] : « même si on le faisait, **ça ne servirait à rien** » : 今から急いだ[ところで]、間に合わない.",
          "La suite est presque toujours négative ou décevante.",
          "On le combine souvent avec いくら ou どんなに : いくら頼んだところで、無理だ.",
        ],
        examples: [
          {
            ja: "今さら謝った[ところで]、許してもらえないだろう。",
            reading: "いまさらあやまった[ところで]、ゆるしてもらえないだろう。",
            romaji: "Imasara ayamatta [tokoro de], yurushite moraenai darou.",
            fr: "Même si je m'excusais maintenant, il ne me pardonnerait sans doute pas.",
          },
          {
            ja: "いくら説明した[ところで]、彼は聞かない。",
            reading: "いくらせつめいした[ところで]、かれはきかない。",
            romaji: "Ikura setsumei shita [tokoro de], kare wa kikanai.",
            fr: "J'aurais beau lui expliquer, il n'écoutera pas.",
          },
          {
            ja: "今から走った[ところで]、電車には間に合わない。",
            reading: "いまからはしった[ところで]、でんしゃにはまにあわない。",
            romaji: "Ima kara hashitta [tokoro de], densha ni wa maniawanai.",
            fr: "Même en courant maintenant, je n'aurai pas le train.",
          },
        ],
        tip: "たところで (ça ne servirait à rien) n'est pas たところ (juste au moment où).",
      },
      {
        title: "Quel que soit : であれ, であろうと",
        tip: "Avec un mot interrogatif (何, 誰), [であれ] veut dire « quel que soit » : 理由が何[であれ].",
        formula: "Nom + [であれ] / [であろうと]",
        paragraphs: [
          "[であれ] / [であろうと] : « **quel que soit** », rien ne change : 誰[であれ]、規則は守るべきだ.",
          "Avec deux noms : A[であれ] B[であれ] (que ce soit A ou B).",
          "C'est la version écrite de でも : 誰であれ = 誰でも.",
        ],
        examples: [
          {
            ja: "理由が何[であれ]、暴力は許されない。",
            reading: "りゆうがなん[であれ]、ぼうりょくはゆるされない。",
            romaji: "Riyuu ga nan [de are], bouryoku wa yurusarenai.",
            fr: "Quelle qu'en soit la raison, la violence est inacceptable.",
          },
          {
            ja: "相手が社長[であろうと]、言うべきことは言う。",
            reading: "あいてがしゃちょう[であろうと]、いうべきことはいう。",
            romaji: "Aite ga shachou [de arou to], iu beki koto wa iu.",
            fr: "Même face au directeur, je dis ce qui doit être dit.",
          },
          {
            ja: "雨[であれ]雪[であれ]、配達は休まない。",
            reading: "あめ[であれ]ゆき[であれ]、はいたつはやすまない。",
            romaji: "Ame [de are] yuki [de are], haitatsu wa yasumanai.",
            fr: "Qu'il pleuve ou qu'il neige, la livraison ne s'arrête pas.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "専門家", reading: "せんもんか", fr: "spécialiste" },
      { ja: "許す", reading: "ゆるす", fr: "pardonner, permettre" },
      { ja: "暴力", reading: "ぼうりょく", fr: "violence" },
      { ja: "相手", reading: "あいて", fr: "interlocuteur, partenaire" },
      { ja: "誤解", reading: "ごかい", fr: "malentendu" },
      { ja: "規則", reading: "きそく", fr: "règle" },
      { ja: "間違える", reading: "まちがえる", fr: "se tromper" },
      { ja: "説得", reading: "せっとく", fr: "persuasion" },
    ],
    keyPoints: [
      "Même s'il s'agit de (écrit) : + [といえども].",
      "Ça ne servirait à rien : た + [ところで].",
      "Quel que soit : nom + [であれ] / [であろうと].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Même un spécialiste se trompe.",
          answer: "専門家といえども、間違える。",
          wrong: ["専門家といえば、間違える。", "専門家たところで、間違える。", "専門家といえどもで、間違える。"],
        },
        {
          fr: "Même un enfant doit respecter les règles.",
          answer: "子どもといえども、ルールは守るべきだ。",
          wrong: [
            "子どもといって、ルールは守るべきだ。",
            "子どもであれば、ルールは守るべきだ。",
            "子どもといえどもに、ルールは守るべきだ。",
          ],
        },
        {
          fr: "Même si je m'excusais, ce serait inutile.",
          answer: "謝ったところで、許してもらえない。",
          wrong: [
            "謝るところで、許してもらえない。",
            "謝ったところ、許してもらえない。",
            "謝ったところには、許してもらえない。",
          ],
        },
        {
          fr: "J'aurais beau expliquer, il n'écoutera pas.",
          answer: "いくら説明したところで、彼は聞かない。",
          wrong: [
            "いくら説明したところ、彼は聞かない。",
            "いくら説明するところで、彼は聞かない。",
            "いくら説明したところに、彼は聞かない。",
          ],
        },
        {
          fr: "Quelle que soit la raison, la violence est inacceptable.",
          answer: "理由が何であれ、暴力は許されない。",
          wrong: [
            "理由が何であって、暴力は許されない。",
            "理由が何といえども、暴力は許される。",
            "理由が何であれば、暴力は許されない。",
          ],
        },
        {
          fr: "Même face au directeur, je dis ce que je pense.",
          answer: "相手が社長であろうと、言うべきことは言う。",
          wrong: [
            "相手が社長であるところで、言うべきことは言う。",
            "相手が社長であろう、言うべきことは言う。",
            "相手が社長であろうで、言うべきことは言う。",
          ],
        },
        {
          fr: "Même en se dépêchant maintenant, c'est trop tard.",
          answer: "今から急いだところで、間に合わない。",
          wrong: [
            "今から急いだところで、間に合う。",
            "今から急ぐところで、間に合わない。",
            "今から急いだところに、間に合わない。",
          ],
        },
        {
          fr: "Qui que ce soit, il faut respecter les règles.",
          answer: "誰であれ、規則は守るべきだ。",
          wrong: ["誰であって、規則は守るべきだ。", "誰であれば、規則は守るべきだ。", "誰でもあれ、規則は守るべきだ。"],
        },
        {
          fr: "Même un champion peut perdre.",
          answer: "チャンピオンといえども、負けることはある。",
          wrong: [
            "チャンピオンといえども、負けることはない。",
            "チャンピオンといったら、負けることはある。",
            "チャンピオンであれ、負けることはない。",
          ],
        },
        {
          fr: "Pluie ou neige, j'y vais.",
          answer: "雨であれ雪であれ、行く。",
          wrong: ["雨であって雪であって、行く。", "雨であれば雪であれば、行く。", "雨であれと雪であれと、行く。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "Même un enfant le sait.", answers: ["子どもといえども知っている。", "こどもといえどもしっている。"] },
        {
          fr: "Même si je m'excusais, ce serait inutile.",
          answers: ["謝ったところで無駄だ。", "あやまったところでむだだ。"],
        },
        { fr: "Quelle que soit la raison", answers: ["理由が何であれ", "りゆうがなんであれ"] },
        { fr: "Qui que ce soit", answers: ["誰であれ", "だれであれ"] },
        {
          fr: "Même un spécialiste se trompe.",
          answers: ["専門家といえども間違える。", "せんもんかといえどもまちがえる。"],
        },
        {
          fr: "Même en se dépêchant, c'est trop tard.",
          answers: ["急いだところで間に合わない。", "いそいだところでまにあわない。"],
        },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n1-to-iedomo", label: "Plus de phrases avec ～といえども" },
  },
  {
    id: "n1-indifference",
    title: "Sans se soucier de : をよそに, をものともせず, もかまわず",
    minutes: 15,
    summary: "Ignorer l'avis des autres, braver un obstacle, et agir sans gêne.",
    sections: [
      {
        title: "Sans tenir compte de : をよそに",
        tip: "Le nom désigne l'inquiétude, l'avis ou les attentes des autres (心配, 反対, 期待), pas un obstacle physique.",
        formula: "Nom + [をよそに]",
        paragraphs: [
          "[をよそに] : « sans tenir compte de » l'inquiétude ou l'opposition des autres : 親の心配[をよそに]、彼は旅に出た.",
          "Le sujet agit sans tenir compte des sentiments des autres. Le ton est critique ou admiratif selon le contexte.",
        ],
        examples: [
          {
            ja: "家族の反対[をよそに]、彼は会社を辞めた。",
            reading: "かぞくのはんたい[をよそに]、かれはかいしゃをやめた。",
            romaji: "Kazoku no hantai [o yoso ni], kare wa kaisha o yameta.",
            fr: "Malgré l'opposition de sa famille, il a quitté son entreprise.",
          },
          {
            ja: "周囲の期待[をよそに]、彼女は画家になった。",
            reading: "しゅういのきたい[をよそに]、かのじょはがかになった。",
            romaji: "Shuui no kitai [o yoso ni], kanojo wa gaka ni natta.",
            fr: "Sans se soucier des attentes de son entourage, elle est devenue peintre.",
          },
          {
            ja: "住民の不安[をよそに]、工事が始まった。",
            reading: "じゅうみんのふあん[をよそに]、こうじがはじまった。",
            romaji: "Juumin no fuan [o yoso ni], kouji ga hajimatta.",
            fr: "Sans tenir compte de l'inquiétude des habitants, les travaux ont commencé.",
          },
        ],
      },
      {
        title: "En bravant : をものともせず",
        formula: "Nom (obstacle) + [をものともせず(に)]",
        paragraphs: [
          "[をものともせず] : « en bravant », un obstacle n'arrête pas quelqu'un, c'est un **éloge** : 怪我[をものともせず]、最後まで走った.",
          "C'est un éloge du courage face à un obstacle (blessure, tempête, critiques). On ne l'emploie pas pour parler de soi.",
        ],
        examples: [
          {
            ja: "彼は怪我[をものともせず]、最後まで戦った。",
            reading: "かれはけが[をものともせず]、さいごまでたたかった。",
            romaji: "Kare wa kega [o mono to mo sezu], saigo made tatakatta.",
            fr: "Malgré sa blessure, il s'est battu jusqu'au bout.",
          },
          {
            ja: "登山隊は嵐[をものともせず]、頂上を目指した。",
            reading: "とざんたいはあらし[をものともせず]、ちょうじょうをめざした。",
            romaji: "Tozantai wa arashi [o mono to mo sezu], choujou o mezashita.",
            fr: "Bravant la tempête, l'expédition a visé le sommet.",
          },
          {
            ja: "彼女は周囲の批判[をものともせず]、自分の道を進んだ。",
            reading: "かのじょはしゅういのひはん[をものともせず]、じぶんのみちをすすんだ。",
            romaji: "Kanojo wa shuui no hihan [o mono to mo sezu], jibun no michi o susunda.",
            fr: "Bravant les critiques de son entourage, elle a suivi sa propre voie.",
          },
        ],
        tip: "をよそに : on ignore les autres (souvent critiqué) ; をものともせず : on brave un obstacle (admiré).",
      },
      {
        title: "Sans se gêner : もかまわず",
        tip: "Avec un verbe, on ajoute の : ぬれるの[もかまわず], jamais ぬれるもかまわず.",
        formula: "Nom / forme familière の + [もかまわず]",
        paragraphs: [
          "[もかまわず] : « sans se soucier de », souvent pour un comportement **sans gêne** : 人目[もかまわず]泣いた.",
          "Le comportement gêne souvent les autres : on agit sans se soucier du regard ou des conséquences.",
        ],
        examples: [
          {
            ja: "彼女は人目[もかまわず]、大声で泣いた。",
            reading: "かのじょはひとめ[もかまわず]、おおごえでないた。",
            romaji: "Kanojo wa hitome [mo kamawazu], oogoe de naita.",
            fr: "Elle a pleuré à grands cris, sans se soucier du regard des autres.",
          },
          {
            ja: "服がぬれるの[もかまわず]、子どもは雨の中で遊んだ。",
            reading: "ふくがぬれるの[もかまわず]、こどもはあめのなかであそんだ。",
            romaji: "Fuku ga nureru no [mo kamawazu], kodomo wa ame no naka de asonda.",
            fr: "Sans se soucier de mouiller ses vêtements, l'enfant a joué sous la pluie.",
          },
          {
            ja: "彼は夜中なの[もかまわず]、大きな音で音楽を聞いた。",
            reading: "かれはよなかなの[もかまわず]、おおきなおとでおんがくをきいた。",
            romaji: "Kare wa yonaka na no [mo kamawazu], ookina oto de ongaku o kiita.",
            fr: "Sans se soucier de l'heure tardive, il a écouté de la musique très fort.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "周囲", reading: "しゅうい", fr: "entourage, alentours" },
      { ja: "怪我", reading: "けが", fr: "blessure" },
      { ja: "戦う", reading: "たたかう", fr: "se battre" },
      { ja: "登山", reading: "とざん", fr: "alpinisme" },
      { ja: "頂上", reading: "ちょうじょう", fr: "sommet" },
      { ja: "目指す", reading: "めざす", fr: "viser" },
      { ja: "人目", reading: "ひとめ", fr: "regard des autres" },
      { ja: "批判", reading: "ひはん", fr: "critique" },
    ],
    keyPoints: [
      "Sans tenir compte de (l'avis des autres) : nom + [をよそに].",
      "En bravant (un obstacle, éloge) : nom + [をものともせず].",
      "Sans se gêner : + [もかまわず].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Malgré l'opposition de sa famille, il a démissionné.",
          answer: "家族の反対をよそに、会社を辞めた。",
          wrong: [
            "家族の反対によそに、会社を辞めた。",
            "家族の反対をよそで、会社を辞めた。",
            "家族の反対のよそに、会社を辞めた。",
          ],
        },
        {
          fr: "Malgré sa blessure, il a couru jusqu'au bout.",
          answer: "怪我をものともせず、最後まで走った。",
          wrong: [
            "怪我をものともして、最後まで走った。",
            "怪我にものともせず、最後まで走った。",
            "怪我をものともさず、最後まで走った。",
          ],
        },
        {
          fr: "Elle a pleuré sans se soucier des regards.",
          answer: "人目もかまわず泣いた。",
          wrong: ["人目もかまって泣いた。", "人目をよそで泣いた。", "人目にもかまわず泣いた。"],
        },
        {
          fr: "Bravant la tempête, ils ont visé le sommet.",
          answer: "嵐をものともせず、頂上を目指した。",
          wrong: [
            "嵐をものとせず、頂上を目指した。",
            "嵐にものともせず、頂上を目指した。",
            "嵐をものともせずで、頂上を目指した。",
          ],
        },
        {
          fr: "Sans se soucier des attentes, elle est devenue peintre.",
          answer: "周囲の期待をよそに、画家になった。",
          wrong: [
            "周囲の期待をよそって、画家になった。",
            "周囲の期待によそに、画家になった。",
            "周囲の期待をよそへ、画家になった。",
          ],
        },
        {
          fr: "Sans se soucier de se mouiller, il a joué.",
          answer: "ぬれるのもかまわず、遊んだ。",
          wrong: ["ぬれるもかまわず、遊んだ。", "ぬれるのもかまって、遊んだ。", "ぬれるのもかまわなく、遊んだ。"],
        },
        {
          fr: "Ignorant l'inquiétude de ses parents, il est parti seul.",
          answer: "親の心配をよそに、一人で出かけた。",
          wrong: [
            "親の心配をよそで、一人で出かけた。",
            "親の心配がよそに、一人で出かけた。",
            "親の心配をよそにで、一人で出かけた。",
          ],
        },
        {
          fr: "Bravant le froid, ils ont continué.",
          answer: "寒さをものともせず、続けた。",
          wrong: ["寒さをものともしず、続けた。", "寒さがものともせず、続けた。", "寒さをものもせず、続けた。"],
        },
        {
          fr: "Il parlait fort, sans se soucier qu'il soit minuit.",
          answer: "夜中なのもかまわず、大声で話した。",
          wrong: [
            "夜中なのもかまって、大声で話した。",
            "夜中なもかまわず、大声で話した。",
            "夜中のもかまわず、大声で話した。",
          ],
        },
        {
          fr: "Malgré les critiques, il a poursuivi son projet.",
          answer: "批判をよそに、計画を進めた。",
          wrong: ["批判をよそって、計画を進めた。", "批判にもよそに、計画を進めた。", "批判のよそに、計画を進めた。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "Malgré l'opposition de sa famille", answers: ["家族の反対をよそに", "かぞくのはんたいをよそに"] },
        { fr: "Malgré sa blessure", answers: ["怪我をものともせず", "けがをものともせず"] },
        { fr: "Sans se soucier des regards", answers: ["人目もかまわず", "ひとめもかまわず"] },
        { fr: "Bravant la tempête", answers: ["嵐をものともせず", "あらしをものともせず"] },
        { fr: "Ignorant l'inquiétude de ses parents", answers: ["親の心配をよそに", "おやのしんぱいをよそに"] },
        { fr: "Bravant le froid", answers: ["寒さをものともせず", "さむさをものともせず"] },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n1-o-yoso-ni", label: "Plus de phrases avec ～をよそに" },
  },
  {
    id: "n1-regrets",
    title: "Regrets et minimum : ものを, ないまでも, までもない",
    minutes: 15,
    summary: "Exprimer un regret (« il aurait suffi de… »), dire « au moins », et « inutile de, cela va sans dire ».",
    sections: [
      {
        title: "Il aurait suffi de : ものを",
        tip: "[ものを] porte sur ce qui aurait dû se passer : c'est un regret ou un reproche, jamais un simple constat.",
        formula: "Forme familière + [ものを]",
        paragraphs: [
          "[ものを] : un **regret** ou un reproche : « alors que… » : 言ってくれれば手伝った[ものを].",
          "Souvent en fin de phrase, avec un sous-entendu : alors que c'était si simple. Le ton est plein de regret ou de reproche.",
        ],
        examples: [
          {
            ja: "早く病院に行けばよかった[ものを]。",
            reading: "はやくびょういんにいけばよかった[ものを]。",
            romaji: "Hayaku byouin ni ikeba yokatta [mono o].",
            fr: "Il aurait suffi d'aller plus tôt à l'hôpital…",
          },
          {
            ja: "相談してくれれば手伝った[ものを]、なぜ黙っていたのか。",
            reading: "そうだんしてくれればてつだった[ものを]、なぜだまっていたのか。",
            romaji: "Soudan shite kurereba tetsudatta [mono o], naze damatte ita no ka.",
            fr: "Je t'aurais aidé si tu m'en avais parlé : pourquoi t'es-tu tu ?",
          },
          {
            ja: "一言謝れば済んだ[ものを]、彼は意地を張った。",
            reading: "ひとことあやまればすんだ[ものを]、かれはいじをはった。",
            romaji: "Hitokoto ayamareba sunda [mono o], kare wa iji o hatta.",
            fr: "Un simple mot d'excuse aurait suffi, mais il s'est entêté.",
          },
        ],
      },
      {
        title: "Sans aller jusqu'à… au moins : ないまでも",
        tip: "La seconde partie donne le minimum souhaité, souvent avec は : 週に三回[は].",
        formula: "Verbe en ない + [までも]",
        paragraphs: [
          "[ないまでも] : « sans aller jusqu'à…, au moins… » : 毎日とは言わ[ないまでも]、週に三回は運動したい.",
          "La première partie est un idéal qu'on n'atteint pas ; la seconde, le minimum qu'on vise quand même.",
        ],
        examples: [
          {
            ja: "毎日とは言わ[ないまでも]、週に三回は運動したい。",
            reading: "まいにちとはいわ[ないまでも]、しゅうにさんかいはうんどうしたい。",
            romaji: "Mainichi to wa iwa[nai made mo], shuu ni sankai wa undou shitai.",
            fr: "Sans aller jusqu'à tous les jours, je voudrais faire du sport au moins trois fois par semaine.",
          },
          {
            ja: "優勝でき[ないまでも]、決勝には進みたい。",
            reading: "ゆうしょうでき[ないまでも]、けっしょうにはすすみたい。",
            romaji: "Yuushou deki[nai made mo], kesshou ni wa susumitai.",
            fr: "Sans forcément gagner, j'aimerais au moins atteindre la finale.",
          },
          {
            ja: "満点は取れ[ないまでも]、合格点は取りたい。",
            reading: "まんてんはとれ[ないまでも]、ごうかくてんはとりたい。",
            romaji: "Manten wa tore[nai made mo], goukakuten wa toritai.",
            fr: "Sans viser la note maximale, je voudrais au moins avoir la moyenne.",
          },
        ],
      },
      {
        title: "Inutile de : までもない",
        formula: "Dictionnaire + [までもない]",
        paragraphs: [
          "[までもない] : c'est si évident qu'il est **inutile** de le faire : 言う[までもない] (cela va sans dire).",
          "En début de phrase, 言うまでもなく (cela va sans dire) est une formule très courante.",
        ],
        examples: [
          {
            ja: "言う[までもなく]、健康が一番大切だ。",
            reading: "いう[までもなく]、けんこうがいちばんたいせつだ。",
            romaji: "Iu [made mo naku], kenkou ga ichiban taisetsu da.",
            fr: "Cela va sans dire, la santé passe avant tout.",
          },
          {
            ja: "簡単な問題だから、先生に聞く[までもない]。",
            reading: "かんたんなもんだいだから、せんせいにきく[までもない]。",
            romaji: "Kantan na mondai da kara, sensei ni kiku [made mo nai].",
            fr: "C'est un problème facile, inutile de demander au professeur.",
          },
          {
            ja: "駅は近いので、タクシーを呼ぶ[までもない]。",
            reading: "えきはちかいので、タクシーをよぶ[までもない]。",
            romaji: "Eki wa chikai node, takushii o yobu [made mo nai].",
            fr: "La gare est proche, inutile d'appeler un taxi.",
          },
        ],
        tip: "ないまでも (au moins) n'est pas までもない (inutile de) : la place de ない change tout.",
      },
    ],
    vocabulary: [
      { ja: "健康", reading: "けんこう", fr: "santé" },
      { ja: "決勝", reading: "けっしょう", fr: "finale" },
      { ja: "黙る", reading: "だまる", fr: "se taire" },
      { ja: "後悔", reading: "こうかい", fr: "regret" },
      { ja: "手伝う", reading: "てつだう", fr: "aider" },
      { ja: "最低", reading: "さいてい", fr: "minimum, le pire" },
      { ja: "完璧", reading: "かんぺき", fr: "parfait" },
      { ja: "確認", reading: "かくにん", fr: "vérification" },
    ],
    keyPoints: [
      "Il aurait suffi de (regret) : + [ものを].",
      "Sans aller jusqu'à…, au moins : ない + [までも].",
      "Inutile de, cela va sans dire : dictionnaire + [までもない].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Il aurait suffi d'y aller plus tôt…",
          answer: "早く行けばよかったものを。",
          wrong: ["早く行けばよかったものの。", "早く行けばよかったもので。", "早く行けばよかったものに。"],
        },
        {
          fr: "Je t'aurais aidé si tu m'en avais parlé.",
          answer: "言ってくれれば手伝ったものを。",
          wrong: ["言ってくれれば手伝ったものは。", "言ってくれれば手伝うものを。", "言ってくれれば手伝ったものが。"],
        },
        {
          fr: "Sans aller jusqu'à tous les jours, au moins trois fois par semaine.",
          answer: "毎日とは言わないまでも、週に三回は運動したい。",
          wrong: [
            "毎日とは言うまでもない、週に三回は運動したい。",
            "毎日とは言わないまでで、週に三回は運動したい。",
            "毎日とは言わずまでも、週に三回は運動したい。",
          ],
        },
        {
          fr: "Sans gagner, j'aimerais au moins la finale.",
          answer: "優勝できないまでも、決勝には進みたい。",
          wrong: [
            "優勝できるまでもない、決勝には進みたい。",
            "優勝できないまでもない、決勝には進みたい。",
            "優勝できないまででも、決勝には進みたい。",
          ],
        },
        {
          fr: "Cela va sans dire.",
          answer: "言うまでもない。",
          wrong: ["言わないまでも。", "言うまでもある。", "言うべきではない。"],
        },
        {
          fr: "Inutile de demander au professeur.",
          answer: "先生に聞くまでもない。",
          wrong: ["先生に聞かないまでもない。", "先生に聞いたまでもない。", "先生に聞くべきだ。"],
        },
        {
          fr: "Cela va sans dire, la santé passe avant tout.",
          answer: "言うまでもなく、健康が一番だ。",
          wrong: [
            "言うまでもなくて、健康が一番だ。",
            "言わないまでもなく、健康が一番だ。",
            "言うまでのなく、健康が一番だ。",
          ],
        },
        {
          fr: "Sans être parfait, ce n'est pas mal.",
          answer: "完璧とは言えないまでも、悪くない。",
          wrong: [
            "完璧とは言えるまでもない、悪くない。",
            "完璧とは言えないまでもない、悪くない。",
            "完璧とは言えなくまでも、悪くない。",
          ],
        },
        {
          fr: "Si tu avais demandé, je t'aurais prêté de l'argent.",
          answer: "頼めば貸したものを。",
          wrong: ["頼めば貸したものの。", "頼めば貸すものを。", "頼めば貸したものが。"],
        },
        {
          fr: "Inutile de vérifier, c'est évident.",
          answer: "確認するまでもない。",
          wrong: ["確認しないまでもない。", "確認したまでもない。", "確認しなければならない。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "Cela va sans dire.", answers: ["言うまでもない。", "いうまでもない。"] },
        { fr: "Inutile de demander.", answers: ["聞くまでもない。", "きくまでもない。"] },
        {
          fr: "Il aurait suffi d'y aller plus tôt.",
          answers: ["早く行けばよかったものを。", "はやくいけばよかったものを。"],
        },
        { fr: "Sans aller jusqu'à tous les jours", answers: ["毎日とは言わないまでも", "まいにちとはいわないまでも"] },
        {
          fr: "Cela va sans dire, la santé passe avant tout.",
          answers: ["言うまでもなく、健康が一番大切だ。", "いうまでもなく、けんこうがいちばんたいせつだ。"],
        },
        { fr: "Inutile de vérifier.", answers: ["確認するまでもない。", "かくにんするまでもない。"] },
      ],
    },
  },
  {
    id: "n1-irreversible",
    title: "Une fois que… c'est fini : が最後, ようものなら, ばそれまでだ",
    minutes: 15,
    summary:
      "Dire qu'une fois une chose faite la suite est inévitable, menacer (« si jamais… »), et « tout serait perdu ».",
    sections: [
      {
        title: "Une fois que : が最後",
        tip: "La suite est presque toujours fâcheuse ou irréversible : pas pour un bon résultat.",
        formula: "Verbe en た + [が最後] / [ら最後]",
        paragraphs: [
          "[たが最後] : « une fois que… », la suite est **inévitable** et souvent fâcheuse : 彼は寝た[が最後]、朝まで起きない.",
          "La suite décrit une situation sans retour, souvent fâcheuse. ら最後 est un peu plus familier.",
        ],
        examples: [
          {
            ja: "彼は一度寝た[が最後]、朝まで起きない。",
            reading: "かれはいちどねた[がさいご]、あさまでおきない。",
            romaji: "Kare wa ichido neta [ga saigo], asa made okinai.",
            fr: "Une fois endormi, il ne se réveille plus avant le matin.",
          },
          {
            ja: "このお菓子は食べ始めた[ら最後]、止まらない。",
            reading: "このおかしはたべはじめた[らさいご]、とまらない。",
            romaji: "Kono okashi wa tabehajimeta[ra saigo], tomaranai.",
            fr: "Avec ces gâteaux, une fois qu'on a commencé, impossible de s'arrêter.",
          },
          {
            ja: "彼にお金を貸した[が最後]、二度と戻ってこない。",
            reading: "かれにおかねをかした[がさいご]、にどともどってこない。",
            romaji: "Kare ni okane o kashita [ga saigo], nido to modotte konai.",
            fr: "Une fois qu'on lui a prêté de l'argent, on ne le revoit jamais.",
          },
        ],
      },
      {
        title: "Si jamais : ようものなら",
        formula: "Forme volitive + [ものなら]",
        paragraphs: [
          "[ようものなら] : « si jamais on osait… », la conséquence serait **grave** : 遅刻しよう[ものなら]、先生に怒られる.",
          "La forme volitive marque une hypothèse peu probable, aux conséquences graves. On l'emploie souvent pour mettre en garde.",
        ],
        examples: [
          {
            ja: "あの先生の前で居眠りしよう[ものなら]、大変なことになる。",
            reading: "あのせんせいのまえでいねむりしよう[ものなら]、たいへんなことになる。",
            romaji: "Ano sensei no mae de inemuri shiyou [mono nara], taihen na koto ni naru.",
            fr: "Si jamais on s'endormait devant ce professeur, ce serait terrible.",
          },
          {
            ja: "少しでも遅れよう[ものなら]、置いていかれる。",
            reading: "すこしでもおくれよう[ものなら]、おいていかれる。",
            romaji: "Sukoshi demo okureyou [mono nara], oite ikareru.",
            fr: "Si jamais on est un tant soit peu en retard, on se fait laisser derrière.",
          },
          {
            ja: "母に口答えしよう[ものなら]、ひどく叱られる。",
            reading: "ははにくちごたえしよう[ものなら]、ひどくしかられる。",
            romaji: "Haha ni kuchigotae shiyou [mono nara], hidoku shikarareru.",
            fr: "Si jamais je réponds à ma mère, je me fais gronder sévèrement.",
          },
        ],
        tip: "Avec un potentiel, ものなら exprime un souhait (vu au N2) ; avec la forme volitive, une menace.",
      },
      {
        title: "Tout serait perdu : ばそれまでだ",
        tip: "À ne pas confondre avec それまで (jusque-là) : ～ば[それまでだ] veut dire « et tout est perdu ».",
        formula: "Forme en ば + [それまでだ]",
        paragraphs: [
          "[ばそれまでだ] : « si…, c'en est fini », tout l'effort devient inutile : いくら練習しても、本番で緊張すれ[ばそれまでだ].",
          "Une seule faiblesse suffit à tout gâcher : どんなにいい計画でも、実行しなければそれまでだ.",
        ],
        examples: [
          {
            ja: "いくら練習しても、本番で緊張すれ[ばそれまでだ]。",
            reading: "いくられんしゅうしても、ほんばんできんちょうすれ[ばそれまでだ]。",
            romaji: "Ikura renshuu shite mo, honban de kinchou sure[ba sore made da].",
            fr: "On a beau s'entraîner, si on panique le jour J, tout est perdu.",
          },
          {
            ja: "高いカメラも、使わなけれ[ばそれまでだ]。",
            reading: "たかいカメラも、つかわなけれ[ばそれまでだ]。",
            romaji: "Takai kamera mo, tsukawanakere[ba sore made da].",
            fr: "Même un appareil photo coûteux ne sert à rien si on ne s'en sert pas.",
          },
          {
            ja: "どんなにいい計画でも、実行しなけれ[ばそれまでだ]。",
            reading: "どんなにいいけいかくでも、じっこうしなけれ[ばそれまでだ]。",
            romaji: "Donna ni ii keikaku demo, jikkou shinakere[ba sore made da].",
            fr: "Le meilleur des plans ne sert à rien si on ne le met pas en œuvre.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "居眠り", reading: "いねむり", fr: "somnoler" },
      { ja: "本番", reading: "ほんばん", fr: "le jour J, la représentation" },
      { ja: "当日", reading: "とうじつ", fr: "le jour même" },
      { ja: "菓子", reading: "かし", fr: "friandise, gâteau" },
      { ja: "緊張", reading: "きんちょう", fr: "nervosité" },
      { ja: "最後", reading: "さいご", fr: "fin, dernier" },
      { ja: "怒る", reading: "おこる", fr: "se fâcher" },
      { ja: "失敗", reading: "しっぱい", fr: "échec" },
    ],
    keyPoints: [
      "Une fois que (inévitable) : た + [が最後] / [ら最後].",
      "Si jamais (menace) : forme volitive + [ものなら].",
      "Tout serait perdu : forme en ば + [それまでだ].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Une fois endormi, il ne se réveille plus.",
          answer: "寝たが最後、起きない。",
          wrong: ["寝るが最後、起きない。", "寝たら最初、起きない。", "寝たが最後で、起きない。"],
        },
        {
          fr: "Une fois commencé, impossible d'arrêter.",
          answer: "食べ始めたら最後、止まらない。",
          wrong: [
            "食べ始めるら最後、止まらない。",
            "食べ始めたが最初、止まらない。",
            "食べ始めたなら最後、止まらない。",
          ],
        },
        {
          fr: "Si jamais tu es en retard, tu te feras gronder.",
          answer: "遅刻しようものなら、怒られる。",
          wrong: ["遅刻するものなら、怒られる。", "遅刻しようものを、怒られる。", "遅刻しようものだと、怒られる。"],
        },
        {
          fr: "Si jamais on s'endort, ce sera terrible.",
          answer: "居眠りしようものなら、大変だ。",
          wrong: ["居眠りするものなら、大変だ。", "居眠りしようもので、大変だ。", "居眠りしたものなら、大変だ。"],
        },
        {
          fr: "Si on panique le jour J, tout est perdu.",
          answer: "本番で緊張すればそれまでだ。",
          wrong: ["本番で緊張すればそれからだ。", "本番で緊張するばそれまでだ。", "本番で緊張すればあれまでだ。"],
        },
        {
          fr: "Un appareil coûteux ne sert à rien sans usage.",
          answer: "使わなければそれまでだ。",
          wrong: ["使わないばそれまでだ。", "使わなければそれからだ。", "使わなけばそれまでだ。"],
        },
        {
          fr: "Une fois qu'il commence à parler, il ne s'arrête plus.",
          answer: "話し始めたが最後、止まらない。",
          wrong: [
            "話し始めるが最後、止まらない。",
            "話し始めたら最初、止まらない。",
            "話し始めたが最後に、止まらない。",
          ],
        },
        {
          fr: "Si jamais tu le lui dis, il se fâchera.",
          answer: "言おうものなら、怒るだろう。",
          wrong: ["言うものなら、怒るだろう。", "言おうもので、怒るだろう。", "言いようものなら、怒るだろう。"],
        },
        {
          fr: "Si on tombe malade le jour même, c'est fini.",
          answer: "当日病気になればそれまでだ。",
          wrong: ["当日病気になるばそれまでだ。", "当日病気になればそれだけだ。", "当日病気になれればそれまでだ。"],
        },
        {
          fr: "Une fois tombé dans ce piège, impossible d'en sortir.",
          answer: "一度はまったが最後、抜け出せない。",
          wrong: [
            "一度はまるが最後、抜け出せない。",
            "一度はまったが最初、抜け出せない。",
            "一度はまったが最後で、抜け出せない。",
          ],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        {
          fr: "Une fois endormi, il ne se réveille plus.",
          answers: ["寝たが最後、起きない。", "ねたがさいご、おきない。"],
        },
        {
          fr: "Si jamais tu es en retard, tu te feras gronder.",
          answers: ["遅刻しようものなら、怒られる。", "ちこくしようものなら、おこられる。"],
        },
        {
          fr: "Si on ne s'en sert pas, ça ne sert à rien.",
          answers: ["使わなければそれまでだ。", "つかわなければそれまでだ。"],
        },
        {
          fr: "Une fois commencé, impossible d'arrêter.",
          answers: ["始めたら最後、止まらない。", "はじめたらさいご、とまらない。"],
        },
        { fr: "Si on panique, tout est perdu.", answers: ["緊張すればそれまでだ。", "きんちょうすればそれまでだ。"] },
        {
          fr: "Si jamais tu le dis, il se fâchera.",
          answers: ["言おうものなら、怒るだろう。", "いおうものなら、おこるだろう。"],
        },
      ],
    },
  },
];
