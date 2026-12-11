import type { Lesson } from "@/lib/course/lessons";

// Cours N2, partie 1 « Juger et affirmer » : obligation (ざるを得ない,
// べきだ), risques (かねない, おそれがある), affirmations (に決まっている,
// にすぎない), le meilleur et l'exception (に限る, だけあって).
export const N2_JUGER_LESSONS: Omit<Lesson, "number" | "kanji">[] = [
  {
    id: "n2-obligation",
    title: "Pas le choix : ざるを得ない, しかない, べきだ",
    minutes: 18,
    summary:
      "Dire qu'on est obligé faute d'autre choix, qu'il ne reste qu'une solution, et ce qu'on doit faire moralement.",
    sections: [
      {
        title: "Obligé malgré soi : ざるを得ない",
        formula: "Verbe en ない sans ない + [ざるを得ない]　（する → [せざるを得ない]）",
        paragraphs: [
          "[ざるを得ない] : on est **obligé** de faire quelque chose qu'on ne voulait pas, faute d'autre choix : 中止せ[ざるを得ない].",
          "Style plutôt écrit ou formel ; 得ない se lit えない.",
        ],
        examples: [
          {
            ja: "台風が来るので、旅行は中止せ[ざるを得ない]。",
            reading: "たいふうがくるので、りょこうはちゅうしせ[ざるをえない]。",
            romaji: "Taifuu ga kuru node, ryokou wa chuushi se[zaru o enai].",
            fr: "Un typhon arrive : je suis bien obligé·e d'annuler le voyage.",
          },
          {
            ja: "社長の命令なので、従わ[ざるを得ない]。",
            reading: "しゃちょうのめいれいなので、したがわ[ざるをえない]。",
            romaji: "Shachou no meirei na node, shitagawa[zaru o enai].",
            fr: "C'est un ordre du directeur, je ne peux qu'obéir.",
          },
          {
            ja: "体調が悪いので、今日の試合は休ま[ざるを得ない]。",
            reading: "たいちょうがわるいので、きょうのしあいはやすま[ざるをえない]。",
            romaji: "Taichou ga warui node, kyou no shiai wa yasuma[zaru o enai].",
            fr: "Je ne me sens pas bien : je suis obligé de renoncer au match d'aujourd'hui.",
          },
        ],
        tip: "する devient [せざるを得ない], jamais しざるを得ない.",
      },
      {
        title: "Il ne reste qu'à : しかない, ほかない",
        tip: "Ce しかない suit un verbe au dictionnaire : 帰る[しかない]. Ne le confonds pas avec しか + verbe négatif (三人しか来なかった).",
        formula: "Dictionnaire + [しかない] / [ほかない]",
        paragraphs: [
          "[しかない] : « il n'y a plus qu'à » : 歩いて帰る[しかない] (il ne reste qu'à rentrer à pied).",
          "[ほかない] (ou よりほかない) a le même sens, en plus écrit.",
          "Le ton est souvent résigné : on accepte la seule solution qui reste. 仕方がない exprime la même résignation, sans action précise.",
        ],
        examples: [
          {
            ja: "終電がないから、タクシーで帰る[しかない]。",
            reading: "しゅうでんがないから、タクシーでかえる[しかない]。",
            romaji: "Shuuden ga nai kara, takushii de kaeru [shika nai].",
            fr: "Il n'y a plus de train : il ne reste qu'à rentrer en taxi.",
          },
          {
            ja: "自分で決めた道だから、頑張る[ほかない]。",
            reading: "じぶんできめたみちだから、がんばる[ほかない]。",
            romaji: "Jibun de kimeta michi da kara, ganbaru [hoka nai].",
            fr: "C'est la voie que j'ai choisie : je n'ai plus qu'à persévérer.",
          },
          {
            ja: "誰も手伝ってくれないので、一人でやる[しかない]。",
            reading: "だれもてつだってくれないので、ひとりでやる[しかない]。",
            romaji: "Dare mo tetsudatte kurenai node, hitori de yaru [shika nai].",
            fr: "Personne ne veut m'aider : il ne me reste qu'à le faire seul.",
          },
        ],
      },
      {
        title: "Ce qu'on doit faire : べきだ",
        formula: "Dictionnaire + [べきだ] / [べきではない]　（する → [すべき]）",
        paragraphs: [
          "[べきだ] : ce qu'on **doit** faire selon la morale ou le bon sens : 約束は守る[べきだ].",
          "Négatif : [べきではない] (on ne devrait pas). Avec する : [すべき] ou するべき.",
        ],
        examples: [
          {
            ja: "約束は守る[べきだ]。",
            reading: "やくそくはまもる[べきだ]。",
            romaji: "Yakusoku wa mamoru [beki da].",
            fr: "On doit tenir ses promesses.",
          },
          {
            ja: "人の悪口を言う[べきではない]。",
            reading: "ひとのわるぐちをいう[べきではない]。",
            romaji: "Hito no warukuchi o iu [beki de wa nai].",
            fr: "On ne devrait pas dire du mal des autres.",
          },
          {
            ja: "若いうちに、いろいろな国を旅行する[べきだ]。",
            reading: "わかいうちに、いろいろなくにをりょこうする[べきだ]。",
            romaji: "Wakai uchi ni, iroiro na kuni o ryokou suru [beki da].",
            fr: "Quand on est jeune, on devrait voyager dans beaucoup de pays.",
          },
        ],
        tip: "べきだ est un jugement fort : pour un simple conseil, ～たほうがいい est plus doux.",
      },
    ],
    vocabulary: [
      { ja: "命令", reading: "めいれい", fr: "ordre" },
      { ja: "中止", reading: "ちゅうし", fr: "annulation" },
      { ja: "頑張る", reading: "がんばる", fr: "persévérer, faire de son mieux" },
      { ja: "悪口", reading: "わるぐち", fr: "médisance" },
      { ja: "仕方", reading: "しかた", fr: "manière (仕方がない : on n'y peut rien)" },
      { ja: "認める", reading: "みとめる", fr: "reconnaître, admettre" },
      { ja: "守る", reading: "まもる", fr: "respecter, protéger" },
      { ja: "従う", reading: "したがう", fr: "obéir, suivre" },
    ],
    keyPoints: [
      "Obligé malgré soi : ない sans ない + [ざるを得ない] (する → [せざるを得ない]).",
      "Il ne reste qu'à : + [しかない] / [ほかない].",
      "On doit (morale) : + [べきだ] ; on ne devrait pas : [べきではない].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Je suis obligé·e d'annuler.",
          answer: "中止せざるを得ない。",
          wrong: ["中止しざるを得ない。", "中止するざるを得ない。", "中止せざるを得なかった。"],
        },
        {
          fr: "Je ne peux qu'obéir.",
          answer: "従わざるを得ない。",
          wrong: ["従いざるを得ない。", "従うざるを得ない。", "従わないざるを得ない。"],
        },
        {
          fr: "Je suis obligé·e d'y aller.",
          answer: "行かざるを得ない。",
          wrong: ["行きざるを得ない。", "行かないざるを得ない。", "行かざるを得なかった。"],
        },
        {
          fr: "Il ne reste qu'à rentrer en taxi.",
          answer: "タクシーで帰るしかない。",
          wrong: ["タクシーで帰ったしかない。", "タクシーで帰るしかある。", "タクシーで帰るべきではない。"],
        },
        {
          fr: "Je n'ai plus qu'à persévérer.",
          answer: "頑張るほかない。",
          wrong: ["頑張ったほかない。", "頑張りほかない。", "頑張るほかある。"],
        },
        {
          fr: "On doit tenir ses promesses.",
          answer: "約束は守るべきだ。",
          wrong: ["約束は守るべきない。", "約束は守ったべきだ。", "約束は守りべきだ。"],
        },
        {
          fr: "On ne devrait pas dire du mal des autres.",
          answer: "悪口を言うべきではない。",
          wrong: ["悪口を言わないべきだではない。", "悪口を言うべきがない。", "悪口を言ったべきではない。"],
        },
        {
          fr: "Tu devrais étudier.",
          answer: "勉強すべきだ。",
          wrong: ["勉強しべきだ。", "勉強するべきない。", "勉強せべきだ。"],
        },
        {
          fr: "Il n'y a pas d'autre choix que d'attendre.",
          answer: "待つしかない。",
          wrong: ["待つしかある。", "待ちしかない。", "待つしかなかった。"],
        },
        {
          fr: "Je suis obligé·e de l'admettre.",
          answer: "認めざるを得ない。",
          wrong: ["認めないざるを得ない。", "認めるざるを得ない。", "認めるしかある。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "Il ne reste qu'à attendre.", answers: ["待つしかない。", "まつしかない。"] },
        { fr: "Je suis obligé·e d'y aller.", answers: ["行かざるを得ない。", "いかざるをえない。"] },
        {
          fr: "On doit tenir ses promesses.",
          answers: ["約束は守るべきだ。", "やくそくはまもるべきだ。", "約束を守るべきだ。", "やくそくをまもるべきだ。"],
        },
        {
          fr: "On ne devrait pas dire ça.",
          answers: ["そんなことを言うべきではない。", "そんなことをいうべきではない。"],
        },
        { fr: "Je suis obligé·e d'annuler.", answers: ["中止せざるを得ない。", "ちゅうしせざるをえない。"] },
        {
          fr: "Je n'ai plus qu'à persévérer.",
          answers: ["頑張るしかない。", "がんばるしかない。", "頑張るほかない。", "がんばるほかない。"],
        },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n2-zaru-o-enai", label: "Plus de phrases avec ～ざるを得ない" },
  },
  {
    id: "n2-risque",
    title: "Risques et tendances : かねない, おそれがある, がち, ぎみ",
    minutes: 15,
    summary: "Dire qu'on risque un résultat fâcheux, le style des avertissements, et les tendances (souvent, un peu).",
    sections: [
      {
        title: "Risquer de : かねない (et かねる)",
        formula: "Verbe sans ます + [かねない] (risquer de)　／　+ [かねる] (ne pas pouvoir, poli)",
        paragraphs: [
          "[かねない] : « risquer de », un résultat **négatif** possible : 無理をすると病気になり[かねない].",
          "Attention, [かねる] (sans ない) veut dire au contraire « ne pas pouvoir », comme refus poli : お答えし[かねます].",
        ],
        examples: [
          {
            ja: "そんな運転をしたら、事故を起こし[かねない]。",
            reading: "そんなうんてんをしたら、じこをおこし[かねない]。",
            romaji: "Sonna unten o shitara, jiko o okoshi[kanenai].",
            fr: "Conduire comme ça, c'est risquer de provoquer un accident.",
          },
          {
            ja: "その件については、お答えし[かねます]。",
            reading: "そのけんについては、おこたえし[かねます]。",
            romaji: "Sono ken ni tsuite wa, okotae shi[kanemasu].",
            fr: "Je ne suis pas en mesure de répondre à ce sujet.",
          },
          {
            ja: "このままでは、会社がつぶれ[かねない]。",
            reading: "このままでは、かいしゃがつぶれ[かねない]。",
            romaji: "Kono mama de wa, kaisha ga tsubure[kanenai].",
            fr: "Si ça continue comme ça, l'entreprise risque de faire faillite.",
          },
        ],
        tip: "かねない = un risque (ça peut arriver) ; かねる = un refus poli (je ne peux pas). Le ない inverse le sens.",
      },
      {
        title: "Risque objectif : おそれがある",
        tip: "おそれがある annonce un risque objectif, dans le style des annonces ; pour un risque lié au comportement de quelqu'un, on emploie かねない.",
        formula: "Dictionnaire / nom の + [おそれがある]",
        paragraphs: [
          "[おそれがある] : un risque objectif, le style des **informations** et des avertissements : 大雨になる[おそれがあります].",
          "On le lit dans les bulletins météo, les notices de médicaments et les avertissements officiels. À l'oral, on dit plutôt かもしれない.",
        ],
        examples: [
          {
            ja: "明日は大雨になる[おそれがあります]。",
            reading: "あしたはおおあめになる[おそれがあります]。",
            romaji: "Ashita wa ooame ni naru [osore ga arimasu].",
            fr: "Il risque d'y avoir de fortes pluies demain.",
          },
          {
            ja: "この薬は眠くなる[おそれがある]。",
            reading: "このくすりはねむくなる[おそれがある]。",
            romaji: "Kono kusuri wa nemuku naru [osore ga aru].",
            fr: "Ce médicament peut provoquer de la somnolence.",
          },
          {
            ja: "この地域では、地震で津波が来る[おそれがある]。",
            reading: "このちいきでは、じしんでつなみがくる[おそれがある]。",
            romaji: "Kono chiiki de wa, jishin de tsunami ga kuru [osore ga aru].",
            fr: "Dans cette région, un séisme risque de provoquer un tsunami.",
          },
        ],
      },
      {
        title: "Souvent, un peu : がち, ぎみ",
        formula: "Verbe sans ます / nom + [がち] (souvent)　／　nom / verbe sans ます + [ぎみ] (un peu)",
        paragraphs: [
          "[がち] : on a **tendance** à faire quelque chose, souvent de négatif : 忘れ[がち], 病気[がち].",
          "[ぎみ] : un **léger** état : 風邪[ぎみ] (un peu enrhumé), 疲れ[ぎみ] (un peu fatigué).",
        ],
        examples: [
          {
            ja: "冬は運動不足になり[がち]だ。",
            reading: "ふゆはうんどうぶそくになり[がち]だ。",
            romaji: "Fuyu wa undou busoku ni nari[gachi] da.",
            fr: "En hiver, on a tendance à manquer d'exercice.",
          },
          {
            ja: "今日は少し風邪[ぎみ]です。",
            reading: "きょうはすこしかぜ[ぎみ]です。",
            romaji: "Kyou wa sukoshi kaze [gimi] desu.",
            fr: "Aujourd'hui, je suis un peu enrhumé·e.",
          },
          {
            ja: "彼は会議に遅れ[がち]だ。",
            reading: "かれはかいぎにおくれ[がち]だ。",
            romaji: "Kare wa kaigi ni okure[gachi] da.",
            fr: "Il a tendance à arriver en retard aux réunions.",
          },
        ],
        tip: "がち parle de fréquence (souvent), ぎみ de degré (un peu).",
      },
    ],
    vocabulary: [
      { ja: "危険", reading: "きけん", fr: "danger" },
      { ja: "運転", reading: "うんてん", fr: "conduite" },
      { ja: "不足", reading: "ふそく", fr: "manque" },
      { ja: "眠い", reading: "ねむい", fr: "avoir sommeil" },
      { ja: "起こす", reading: "おこす", fr: "provoquer, réveiller" },
      { ja: "傾向", reading: "けいこう", fr: "tendance" },
      { ja: "注意", reading: "ちゅうい", fr: "attention" },
      { ja: "風邪", reading: "かぜ", fr: "rhume" },
    ],
    keyPoints: [
      "Risquer de : verbe sans ます + [かねない] ; refus poli : [かねます].",
      "Risque (informations) : + [おそれがある].",
      "Souvent : [がち] ; un peu : [ぎみ].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "On risque de provoquer un accident.",
          answer: "事故を起こしかねない。",
          wrong: ["事故を起こしかねる。", "事故を起こすかねない。", "事故を起こすおそれがない。"],
        },
        {
          fr: "Je ne suis pas en mesure de répondre (poli).",
          answer: "お答えしかねます。",
          wrong: ["お答えしかねないです。", "お答えするかねます。", "お答えしかねません。"],
        },
        {
          fr: "Il risque de pleuvoir fort (bulletin).",
          answer: "大雨になるおそれがあります。",
          wrong: ["大雨になるのおそれがあります。", "大雨になったおそれがあります。", "大雨になるおそれをあります。"],
        },
        {
          fr: "Ce médicament peut rendre somnolent.",
          answer: "眠くなるおそれがある。",
          wrong: ["眠いになるおそれがある。", "眠くなりおそれがある。", "眠くなっておそれがある。"],
        },
        {
          fr: "J'ai tendance à oublier.",
          answer: "忘れがちです。",
          wrong: ["忘れるがちです。", "忘れかねます。", "忘れがちだです。"],
        },
        {
          fr: "Je suis un peu enrhumé·e.",
          answer: "風邪ぎみです。",
          wrong: ["風邪がちです。", "風邪のぎみです。", "風邪かねないです。"],
        },
        {
          fr: "En hiver, on a tendance à manquer d'exercice.",
          answer: "冬は運動不足になりがちだ。",
          wrong: ["冬は運動不足になるがちだ。", "冬は運動不足になりかねる。", "冬は運動不足になるおそれがない。"],
        },
        {
          fr: "Ça risque de te rendre malade.",
          answer: "病気になりかねない。",
          wrong: ["病気になるかねない。", "病気になりかねます。", "病気になりかねる。"],
        },
        {
          fr: "Je suis un peu fatigué·e.",
          answer: "疲れぎみです。",
          wrong: ["疲れるぎみです。", "疲れがちかねない。", "疲れかねないです。"],
        },
        {
          fr: "Il est souvent absent.",
          answer: "彼は休みがちだ。",
          wrong: ["彼は休むがちだ。", "彼は休みかねる。", "彼は休みぎみだ。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "Je suis un peu enrhumé·e.", answers: ["風邪ぎみです。", "かぜぎみです。"] },
        { fr: "J'ai tendance à oublier.", answers: ["忘れがちです。", "わすれがちです。"] },
        { fr: "On risque de provoquer un accident.", answers: ["事故を起こしかねない。", "じこをおこしかねない。"] },
        {
          fr: "Il risque de pleuvoir (bulletin).",
          answers: ["雨が降るおそれがあります。", "あめがふるおそれがあります。"],
        },
        { fr: "Je ne suis pas en mesure de répondre.", answers: ["お答えしかねます。", "おこたえしかねます。"] },
        { fr: "Ça risque de te rendre malade.", answers: ["病気になりかねない。", "びょうきになりかねない。"] },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n2-kanenai", label: "Plus de phrases avec ～かねない" },
  },
  {
    id: "n2-affirmer",
    title: "Affirmer avec force : に決まっている, にすぎない, にほかならない",
    minutes: 15,
    summary:
      "Dire qu'une chose est évidente, la minimiser (« ce n'est que »), ou au contraire insister (« rien d'autre que »).",
    sections: [
      {
        title: "C'est évident : に決まっている",
        formula: "Forme familière + [に決まっている]　（nom ou な : sans だ）",
        paragraphs: [
          "[に決まっている] : « c'est sûr et certain », une conviction très forte, plus **orale** que に違いない : そんな話、嘘[に決まっている].",
          "Le ton est souvent agacé ou très sûr de soi. À l'oral, いる tombe : そんなの無理に決まってる！",
        ],
        examples: [
          {
            ja: "そんな話、嘘[に決まっている]。",
            reading: "そんなはなし、うそ[にきまっている]。",
            romaji: "Sonna hanashi, uso [ni kimatte iru].",
            fr: "Une histoire pareille, c'est forcément un mensonge.",
          },
          {
            ja: "毎日練習すれば、上手になる[に決まっています]。",
            reading: "まいにちれんしゅうすれば、じょうずになる[にきまっています]。",
            romaji: "Mainichi renshuu sureba, jouzu ni naru [ni kimatte imasu].",
            fr: "En t'entraînant tous les jours, tu vas forcément progresser.",
          },
          {
            ja: "こんなに高い店、おいしい[に決まっている]。",
            reading: "こんなにたかいみせ、おいしい[にきまっている]。",
            romaji: "Konna ni takai mise, oishii [ni kimatte iru].",
            fr: "Un restaurant aussi cher, c'est forcément bon.",
          },
        ],
        tip: "に違いない (écrit, déduction) ; に決まっている (oral, évidence presque agacée).",
      },
      {
        title: "Ce n'est que : にすぎない",
        tip: "Après un nom, pas de だ : 言い訳[にすぎない], jamais 言い訳だにすぎない.",
        formula: "Forme familière / nom + [にすぎない]",
        paragraphs: [
          "[にすぎない] : « ce n'est que », on **minimise** : それは言い訳[にすぎない] (ce n'est qu'une excuse).",
          "Pour insister au contraire (« rien d'autre que »), on emploie にほかならない : 努力の結果にほかならない.",
        ],
        examples: [
          {
            ja: "私は一社員[にすぎません]。",
            reading: "わたしはいちしゃいん[にすぎません]。",
            romaji: "Watashi wa ichi shain [ni sugimasen].",
            fr: "Je ne suis qu'un simple employé.",
          },
          {
            ja: "それは言い訳[にすぎない]。",
            reading: "それはいいわけ[にすぎない]。",
            romaji: "Sore wa iiwake [ni suginai].",
            fr: "Ce n'est qu'une excuse.",
          },
          {
            ja: "今の話は私の想像[にすぎません]。",
            reading: "いまのはなしはわたしのそうぞう[にすぎません]。",
            romaji: "Ima no hanashi wa watashi no souzou [ni sugimasen].",
            fr: "Ce que je viens de dire n'est qu'une supposition de ma part.",
          },
        ],
      },
      {
        title: "Rien d'autre que : にほかならない",
        formula: "Nom / forme familière + [にほかならない]",
        paragraphs: [
          "[にほかならない] : « ce n'est rien d'autre que », on **insiste** sur la vraie raison : 成功は努力の結果[にほかならない].",
          "Souvent avec から : …から[にほかならない] (c'est précisément parce que…).",
        ],
        examples: [
          {
            ja: "彼の成功は努力の結果[にほかならない]。",
            reading: "かれのせいこうはどりょくのけっか[にほかならない]。",
            romaji: "Kare no seikou wa doryoku no kekka [ni hoka naranai].",
            fr: "Son succès n'est rien d'autre que le fruit de ses efforts.",
          },
          {
            ja: "厳しく言うのは、君のためだから[にほかならない]。",
            reading: "きびしくいうのは、きみのためだから[にほかならない]。",
            romaji: "Kibishiku iu no wa, kimi no tame da kara [ni hoka naranai].",
            fr: "Si je suis sévère, c'est précisément pour ton bien.",
          },
          {
            ja: "この賞は、皆さんの協力のおかげ[にほかなりません]。",
            reading: "このしょうは、みなさんのきょうりょくのおかげ[にほかなりません]。",
            romaji: "Kono shou wa, minasan no kyouryoku no okage [ni hoka narimasen].",
            fr: "Ce prix, je le dois entièrement à votre aide à tous.",
          },
        ],
        tip: "にすぎない rabaisse (ce n'est que…) ; にほかならない souligne (c'est exactement…).",
      },
    ],
    vocabulary: [
      { ja: "言い訳", reading: "いいわけ", fr: "excuse, prétexte" },
      { ja: "社員", reading: "しゃいん", fr: "employé" },
      { ja: "努力", reading: "どりょく", fr: "effort" },
      { ja: "厳しい", reading: "きびしい", fr: "sévère" },
      { ja: "偶然", reading: "ぐうぜん", fr: "hasard" },
      { ja: "事実", reading: "じじつ", fr: "fait, réalité" },
      { ja: "犯人", reading: "はんにん", fr: "coupable" },
      { ja: "勝つ", reading: "かつ", fr: "gagner" },
    ],
    keyPoints: [
      "C'est évident (oral) : + [に決まっている].",
      "Ce n'est que : + [にすぎない].",
      "Rien d'autre que : + [にほかならない].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "C'est forcément un mensonge.",
          answer: "嘘に決まっている。",
          wrong: ["嘘だに決まっている。", "嘘のに決まっている。", "嘘に決まっていない。"],
        },
        {
          fr: "Tu vas forcément progresser.",
          answer: "上手になるに決まっている。",
          wrong: ["上手になったに決まっていない。", "上手になるに決まる。", "上手になるのに決まっている。"],
        },
        {
          fr: "Ce n'est qu'une excuse.",
          answer: "言い訳にすぎない。",
          wrong: ["言い訳だにすぎない。", "言い訳にすぎる。", "言い訳ではすぎない。"],
        },
        {
          fr: "Je ne suis qu'un simple employé.",
          answer: "一社員にすぎません。",
          wrong: ["一社員にほかなりません。", "一社員にすぎります。", "一社員に決まっています。"],
        },
        {
          fr: "C'est le fruit de ses efforts, rien d'autre.",
          answer: "努力の結果にほかならない。",
          wrong: ["努力の結果にすぎない。", "努力の結果のほかならない。", "努力の結果にほかなる。"],
        },
        {
          fr: "Ce n'est qu'un hasard.",
          answer: "偶然にすぎない。",
          wrong: ["偶然にほかならない。", "偶然のにすぎない。", "偶然に決まっている。"],
        },
        {
          fr: "C'est précisément pour ton bien.",
          answer: "君のためにほかならない。",
          wrong: ["君のためにすぎない。", "君のためのほかならない。", "君のせいにほかならない。"],
        },
        {
          fr: "Il va forcément gagner.",
          answer: "彼が勝つに決まっている。",
          wrong: ["彼が勝つに決めている。", "彼が勝つだに決まっている。", "彼が勝つのに決まっている。"],
        },
        {
          fr: "Ce n'est qu'une rumeur.",
          answer: "ただの噂にすぎない。",
          wrong: ["ただの噂にほかならない。", "ただの噂にすぎる。", "ただの噂に決まっている。"],
        },
        {
          fr: "Le coupable, c'est évidemment lui.",
          answer: "犯人は彼に決まっている。",
          wrong: ["犯人は彼だに決まっている。", "犯人は彼に決めている。", "犯人は彼にすぎない。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "C'est forcément un mensonge.", answers: ["嘘に決まっている。", "うそにきまっている。"] },
        { fr: "Ce n'est qu'une excuse.", answers: ["言い訳にすぎない。", "いいわけにすぎない。"] },
        { fr: "Ce n'est qu'un hasard.", answers: ["偶然にすぎない。", "ぐうぜんにすぎない。"] },
        { fr: "Il va forcément gagner.", answers: ["彼が勝つに決まっている。", "かれがかつにきまっている。"] },
        {
          fr: "C'est le fruit de ses efforts, rien d'autre.",
          answers: ["努力の結果にほかならない。", "どりょくのけっかにほかならない。"],
        },
        {
          fr: "Je ne suis qu'un employé.",
          answers: [
            "社員にすぎません。",
            "しゃいんにすぎません。",
            "一社員にすぎません。",
            "いちしゃいんにすぎません。",
          ],
        },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n2-ni-chigainai", label: "Plus de phrases avec ～に違いない" },
  },
  {
    id: "n2-limite",
    title: "Le meilleur et l'exception : に限る, に限って, だけあって",
    minutes: 15,
    summary:
      "Dire « rien de tel que », « justement ce jour-là », « pas seulement », et « comme on peut s'y attendre ».",
    sections: [
      {
        title: "Rien de tel que : に限る",
        tip: "Au sens de « rien de tel », [に限る] donne un avis personnel : on ne l'emploie pas pour un fait objectif.",
        formula: "Nom / dictionnaire + [に限る]",
        paragraphs: [
          "[に限る] : « rien de tel que », un avis personnel : 夏は冷たいビール[に限る].",
          "Il sert aussi à **limiter** : 参加は会員[に限ります] (participation réservée aux membres).",
        ],
        examples: [
          {
            ja: "疲れたときは、寝る[に限る]。",
            reading: "つかれたときは、ねる[にかぎる]。",
            romaji: "Tsukareta toki wa, neru [ni kagiru].",
            fr: "Quand on est fatigué, rien de tel que dormir.",
          },
          {
            ja: "参加者は二十歳以上の方[に限ります]。",
            reading: "さんかしゃははたちいじょうのかた[にかぎります]。",
            romaji: "Sankasha wa hatachi ijou no kata [ni kagirimasu].",
            fr: "La participation est réservée aux personnes de vingt ans et plus.",
          },
          {
            ja: "暑い日は、冷たいビール[に限る]。",
            reading: "あついひは、つめたいビール[にかぎる]。",
            romaji: "Atsui hi wa, tsumetai biiru [ni kagiru].",
            fr: "Par temps chaud, rien de tel qu'une bière fraîche.",
          },
        ],
      },
      {
        title: "Justement, pas seulement : に限って, に限らず",
        tip: "Seule la fin change : [に限って] (justement, souvent par malchance) et [に限らず] (pas seulement) ont des sens très différents.",
        formula: "Nom + [に限って] (justement…)　／　nom + [に限らず] (pas seulement)",
        paragraphs: [
          "[に限って] : « justement ce jour-là » (malchance) : 急いでいる日[に限って]、電車が遅れる. Ou une confiance totale : うちの子[に限って]、嘘はつかない.",
          "[に限らず] : « pas seulement » : 日本[に限らず]、世界中で人気がある.",
        ],
        examples: [
          {
            ja: "傘を忘れた日[に限って]、雨が降る。",
            reading: "かさをわすれたひ[にかぎって]、あめがふる。",
            romaji: "Kasa o wasureta hi [ni kagitte], ame ga furu.",
            fr: "C'est justement le jour où j'oublie mon parapluie qu'il pleut.",
          },
          {
            ja: "この歌は若者[に限らず]、大人にも人気がある。",
            reading: "このうたはわかもの[にかぎらず]、おとなにもにんきがある。",
            romaji: "Kono uta wa wakamono [ni kagirazu], otona ni mo ninki ga aru.",
            fr: "Cette chanson plaît non seulement aux jeunes, mais aussi aux adultes.",
          },
          {
            ja: "大事な試験の日[に限って]、熱が出た。",
            reading: "だいじなしけんのひ[にかぎって]、ねつがでた。",
            romaji: "Daiji na shiken no hi [ni kagitte], netsu ga deta.",
            fr: "C'est justement le jour d'un examen important que j'ai eu de la fièvre.",
          },
        ],
      },
      {
        title: "Comme on peut s'y attendre : だけあって",
        formula: "Forme familière / nom + [だけあって]",
        paragraphs: [
          "[だけあって] : le résultat est **à la hauteur** de ce qu'on attend : プロ[だけあって]、上手だ (c'est un pro, ça se voit).",
          "En fin de phrase, on dit だけのことはある : さすがプロだけのことはある (c'est bien un pro). Pour un résultat inattendu, on emploie にしては.",
        ],
        examples: [
          {
            ja: "さすがプロ[だけあって]、料理がおいしい。",
            reading: "さすがプロ[だけあって]、りょうりがおいしい。",
            romaji: "Sasuga puro [dake atte], ryouri ga oishii.",
            fr: "C'est un pro, et ça se voit : sa cuisine est délicieuse.",
          },
          {
            ja: "十年住んでいた[だけあって]、町に詳しい。",
            reading: "じゅうねんすんでいた[だけあって]、まちにくわしい。",
            romaji: "Juunen sunde ita [dake atte], machi ni kuwashii.",
            fr: "Il y a vécu dix ans, ça se sent : il connaît bien la ville.",
          },
          {
            ja: "高い[だけあって]、このかばんは丈夫だ。",
            reading: "たかい[だけあって]、このかばんはじょうぶだ。",
            romaji: "Takai [dake atte], kono kaban wa joubu da.",
            fr: "Ce sac est cher, et ça se voit : il est solide.",
          },
        ],
        tip: "Souvent avec さすが au début : さすが…だけあって.",
      },
    ],
    vocabulary: [
      { ja: "参加", reading: "さんか", fr: "participation" },
      { ja: "以上", reading: "いじょう", fr: "au moins, plus de" },
      { ja: "若者", reading: "わかもの", fr: "jeune (personne)" },
      { ja: "人気", reading: "にんき", fr: "popularité" },
      { ja: "詳しい", reading: "くわしい", fr: "détaillé, qui s'y connaît" },
      { ja: "会員", reading: "かいいん", fr: "membre" },
      { ja: "冷たい", reading: "つめたい", fr: "froid (au toucher)" },
      { ja: "世界", reading: "せかい", fr: "monde" },
    ],
    keyPoints: [
      "Rien de tel que : + [に限る] ; réservé à : [に限ります].",
      "Justement (malchance) : [に限って] ; pas seulement : [に限らず].",
      "Comme on peut s'y attendre : (さすが) + [だけあって].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Quand on est fatigué, rien de tel que dormir.",
          answer: "疲れたときは寝るに限る。",
          wrong: ["疲れたときは寝たに限る。", "疲れたときは寝るに限って。", "疲れたときは寝るに限らない。"],
        },
        {
          fr: "Réservé aux membres.",
          answer: "会員に限ります。",
          wrong: ["会員に限らず。", "会員だに限ります。", "会員に限りません。"],
        },
        {
          fr: "C'est justement le jour où j'oublie mon parapluie qu'il pleut.",
          answer: "傘を忘れた日に限って、雨が降る。",
          wrong: [
            "傘を忘れた日に限らず、雨が降る。",
            "傘を忘れた日に限る、雨が降る。",
            "傘を忘れた日だけあって、雨が降る。",
          ],
        },
        {
          fr: "Pas seulement au Japon : dans le monde entier.",
          answer: "日本に限らず、世界中で人気だ。",
          wrong: ["日本に限って、世界中で人気だ。", "日本に限る、世界中で人気だ。", "日本だけあって、世界中で人気だ。"],
        },
        {
          fr: "C'est un pro, ça se voit.",
          answer: "プロだけあって、上手だ。",
          wrong: ["プロに限って、上手だ。", "プロのだけあって、上手だ。", "プロだからだけあって、上手だ。"],
        },
        {
          fr: "En été, rien de tel qu'une bière fraîche.",
          answer: "夏は冷たいビールに限る。",
          wrong: ["夏は冷たいビールに限らない。", "夏は冷たいビールだけあって。", "夏は冷たいビールに限って。"],
        },
        {
          fr: "Mon enfant, lui, ne ment jamais.",
          answer: "うちの子に限って、嘘はつかない。",
          wrong: [
            "うちの子に限らず、嘘はつかない。",
            "うちの子に限る、嘘はつかない。",
            "うちの子だけあって、嘘はつかない。",
          ],
        },
        {
          fr: "Il y a vécu dix ans : il connaît bien la ville.",
          answer: "十年住んでいただけあって、町に詳しい。",
          wrong: [
            "十年住んでいたに限って、町に詳しい。",
            "十年住んでいるだけあった、町に詳しい。",
            "十年住んでいただけにあって、町に詳しい。",
          ],
        },
        {
          fr: "Non seulement les jeunes, mais aussi les adultes",
          answer: "若者に限らず、大人も",
          wrong: ["若者に限って、大人も", "若者だけあって、大人も", "若者に限る、大人も"],
        },
        {
          fr: "Restaurant célèbre : c'est délicieux, comme prévu.",
          answer: "有名な店だけあって、おいしい。",
          wrong: ["有名な店に限って、おいしい。", "有名な店のだけあって、おいしい。", "有名な店だけあると、おいしい。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "Rien de tel que dormir.", answers: ["寝るに限る。", "ねるにかぎる。"] },
        { fr: "Pas seulement au Japon", answers: ["日本に限らず", "にほんにかぎらず"] },
        {
          fr: "C'est un pro, ça se voit.",
          answers: [
            "プロだけあって上手だ。",
            "プロだけあってじょうずだ。",
            "プロだけあって、上手だ。",
            "プロだけあって、じょうずだ。",
          ],
        },
        { fr: "Réservé aux membres.", answers: ["会員に限ります。", "かいいんにかぎります。"] },
        {
          fr: "Justement ce jour-là, il a plu.",
          answers: ["その日に限って雨が降った。", "そのひにかぎってあめがふった。"],
        },
        { fr: "En été, rien de tel qu'une bière.", answers: ["夏はビールに限る。", "なつはビールにかぎる。"] },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n2-ni-kagiru", label: "Plus de phrases avec ～に限る" },
  },
];
