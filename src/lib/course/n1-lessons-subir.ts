import type { Lesson } from "@/lib/course/lessons";

// Cours N1, partie 3 « Situations imposées » : を余儀なくされる /
// ずにはおかない / を禁じ得ない, sentiments extrêmes (てやまない,
// 極まりない), en parallèle (かたわら, がてら), à peine (や否や, なり).
export const N1_SUBIR_LESSONS: Omit<Lesson, "number" | "kanji">[] = [
  {
    id: "n1-contraint",
    title: "Contraint ou submergé : を余儀なくされる, ずにはおかない, を禁じ得ない",
    minutes: 18,
    summary:
      "Être contraint par les circonstances, ce qui provoque forcément une réaction, et l'émotion qu'on ne peut retenir.",
    sections: [
      {
        title: "Contraint de : を余儀なくされる",
        tip: "Le sujet subit la contrainte. Avec を余儀なくさせる, c'est la cause qui contraint les autres.",
        formula: "Nom (action) + [を余儀なくされる]",
        paragraphs: [
          "[を余儀なくされる] : on est **contraint** par les circonstances, très fréquent dans les informations : 試合は中止[を余儀なくされた].",
          "La forme active を余儀なくさせる existe aussi : c'est alors la cause qui contraint : 台風が運休を余儀なくさせた.",
        ],
        examples: [
          {
            ja: "不況で、多くの店が閉店[を余儀なくされた]。",
            reading: "ふきょうで、おおくのみせがへいてん[をよぎなくされた]。",
            romaji: "Fukyou de, ooku no mise ga heiten [o yoginaku sareta].",
            fr: "Avec la crise, de nombreux magasins ont été contraints de fermer.",
          },
          {
            ja: "大雪のため、飛行機は着陸地の変更[を余儀なくされた]。",
            reading: "おおゆきのため、ひこうきはちゃくりくちのへんこう[をよぎなくされた]。",
            romaji: "Ooyuki no tame, hikouki wa chakurikuchi no henkou [o yoginaku sareta].",
            fr: "À cause de la neige, l'avion a dû se dérouter.",
          },
          {
            ja: "台風の影響で、大会は延期[を余儀なくされた]。",
            reading: "たいふうのえいきょうで、たいかいはえんき[をよぎなくされた]。",
            romaji: "Taifuu no eikyou de, taikai wa enki [o yoginaku sareta].",
            fr: "À cause du typhon, la compétition a dû être reportée.",
          },
        ],
      },
      {
        title: "Provoque forcément : ずにはおかない",
        formula: "Verbe en ない sans ない + [ずにはおかない]",
        paragraphs: [
          "[ずにはおかない] : une chose **provoque forcément** une réaction : この映画は人を泣かせ[ずにはおかない].",
          "Avec une volonté ferme : 警察は犯人を捕まえ[ずにはおかない] (la police ne le laissera pas filer).",
        ],
        examples: [
          {
            ja: "この映画は見る人を泣かせ[ずにはおかない]。",
            reading: "このえいがはみるひとをなかせ[ずにはおかない]。",
            romaji: "Kono eiga wa miru hito o nakase[zu ni wa okanai].",
            fr: "Ce film ne peut que faire pleurer ceux qui le voient.",
          },
          {
            ja: "警察は必ず犯人を捕まえ[ずにはおかない]だろう。",
            reading: "けいさつはかならずはんにんをつかまえ[ずにはおかない]だろう。",
            romaji: "Keisatsu wa kanarazu hannin o tsukamae[zu ni wa okanai] darou.",
            fr: "La police ne manquera pas d'arrêter le coupable.",
          },
          {
            ja: "彼の演説は聞く人の心を動かさ[ずにはおかない]。",
            reading: "かれのえんぜつはきくひとのこころをうごかさ[ずにはおかない]。",
            romaji: "Kare no enzetsu wa kiku hito no kokoro o ugokasa[zu ni wa okanai].",
            fr: "Son discours ne peut que toucher ceux qui l'écoutent.",
          },
        ],
        tip: "ずにはいられない (N2) parle de soi (je ne peux m'empêcher) ; ずにはおかない parle de ce qui provoque fatalement une réaction.",
      },
      {
        title: "L'émotion qu'on ne retient pas : を禁じ得ない",
        tip: "Le nom est toujours une émotion (涙, 怒り, 同情), jamais une action.",
        formula: "Nom (émotion) + [を禁じ得ない]",
        paragraphs: [
          "[を禁じ得ない] : on ne peut **retenir** une émotion, très écrit : 涙[を禁じ得ない], 怒り[を禁じ得ない].",
          "C'est très écrit : discours, éditoriaux, lettres. À l'oral, on dit ずにはいられない.",
        ],
        examples: [
          {
            ja: "被害者の話を聞いて、涙[を禁じ得なかった]。",
            reading: "ひがいしゃのはなしをきいて、なみだ[をきんじえなかった]。",
            romaji: "Higaisha no hanashi o kiite, namida [o kinjienakatta].",
            fr: "En écoutant le récit des victimes, je n'ai pu retenir mes larmes.",
          },
          {
            ja: "その無責任な発言には、怒り[を禁じ得ない]。",
            reading: "そのむせきにんなはつげんには、いかり[をきんじえない]。",
            romaji: "Sono musekinin na hatsugen ni wa, ikari [o kinjienai].",
            fr: "Je ne peux contenir ma colère face à ces propos irresponsables.",
          },
          {
            ja: "彼の不運には、同情[を禁じ得ない]。",
            reading: "かれのふうんには、どうじょう[をきんじえない]。",
            romaji: "Kare no fuun ni wa, doujou [o kinjienai].",
            fr: "Je ne peux m'empêcher d'éprouver de la compassion devant son malheur.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "不況", reading: "ふきょう", fr: "récession" },
      { ja: "閉店", reading: "へいてん", fr: "fermeture (magasin)" },
      { ja: "変更", reading: "へんこう", fr: "changement" },
      { ja: "演説", reading: "えんぜつ", fr: "discours" },
      { ja: "捕まえる", reading: "つかまえる", fr: "attraper" },
      { ja: "被害者", reading: "ひがいしゃ", fr: "victime" },
      { ja: "涙", reading: "なみだ", fr: "larme" },
      { ja: "同情", reading: "どうじょう", fr: "compassion" },
    ],
    keyPoints: [
      "Contraint par les circonstances : nom + [を余儀なくされる].",
      "Provoque forcément : ない sans ない + [ずにはおかない].",
      "Émotion irrépressible : nom + [を禁じ得ない].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Ils ont été contraints de fermer.",
          answer: "閉店を余儀なくされた。",
          wrong: ["閉店を余儀なくした。", "閉店に余儀なくされた。", "閉店を余儀にされた。"],
        },
        {
          fr: "Le match a dû être annulé.",
          answer: "試合は中止を余儀なくされた。",
          wrong: ["試合は中止を余儀なかった。", "試合は中止を余儀なくしられた。", "試合は中止を禁じ得なかった。"],
        },
        {
          fr: "Ce film fait forcément pleurer.",
          answer: "この映画は人を泣かせずにはおかない。",
          wrong: [
            "この映画は人を泣かせないずにはおかない。",
            "この映画は人を泣かせずにはおく。",
            "この映画は人を泣かせずにはいられない。",
          ],
        },
        {
          fr: "La police ne manquera pas de l'arrêter.",
          answer: "警察は犯人を捕まえずにはおかない。",
          wrong: [
            "警察は犯人を捕まえずにはおく。",
            "警察は犯人を捕まえるずにはおかない。",
            "警察は犯人を捕まえずにはいられない。",
          ],
        },
        {
          fr: "Je n'ai pu retenir mes larmes.",
          answer: "涙を禁じ得なかった。",
          wrong: ["涙を禁じ得た。", "涙に禁じ得なかった。", "涙を余儀なくされた。"],
        },
        {
          fr: "Je ne peux contenir ma colère.",
          answer: "怒りを禁じ得ない。",
          wrong: ["怒りを禁じ得る。", "怒りが禁じ得ない。", "怒りを余儀なくされる。"],
        },
        {
          fr: "L'avion a dû se dérouter.",
          answer: "変更を余儀なくされた。",
          wrong: ["変更を余儀なくさせた。", "変更を余儀なさされた。", "変更を禁じ得なかった。"],
        },
        {
          fr: "Son discours émeut forcément.",
          answer: "彼の演説は人を感動させずにはおかない。",
          wrong: [
            "彼の演説は人を感動しずにはおかない。",
            "彼の演説は人を感動させずにはおく。",
            "彼の演説は人を感動させずにはいられない。",
          ],
        },
        {
          fr: "Je ne peux m'empêcher d'éprouver de la compassion.",
          answer: "同情を禁じ得ない。",
          wrong: ["同情を禁じ得る。", "同情に禁じ得ない。", "同情を余儀なくされる。"],
        },
        {
          fr: "Ils ont été contraints de déménager.",
          answer: "引っ越しを余儀なくされた。",
          wrong: ["引っ越しを余儀なくした。", "引っ越しに余儀なくされた。", "引っ越しを禁じ得なかった。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "Ils ont été contraints de fermer.", answers: ["閉店を余儀なくされた。", "へいてんをよぎなくされた。"] },
        { fr: "Je n'ai pu retenir mes larmes.", answers: ["涙を禁じ得なかった。", "なみだをきんじえなかった。"] },
        {
          fr: "Ce film fait forcément pleurer.",
          answers: ["この映画は人を泣かせずにはおかない。", "このえいがはひとをなかせずにはおかない。"],
        },
        {
          fr: "Le match a dû être annulé.",
          answers: ["試合は中止を余儀なくされた。", "しあいはちゅうしをよぎなくされた。"],
        },
        { fr: "Je ne peux contenir ma colère.", answers: ["怒りを禁じ得ない。", "いかりをきんじえない。"] },
        {
          fr: "Je ne peux m'empêcher d'éprouver de la compassion.",
          answers: ["同情を禁じ得ない。", "どうじょうをきんじえない。"],
        },
      ],
    },
    morePractice: {
      href: "/exercices/grammaire?point=n1-o-yogi-naku-sareru",
      label: "Plus de phrases avec ～を余儀なくされる",
    },
  },
  {
    id: "n1-extremes",
    title: "Sentiments extrêmes : てやまない, 極まりない, といったらない",
    minutes: 15,
    summary: "Un souhait profond et durable, « au plus haut point », et « c'est d'un… ! ».",
    sections: [
      {
        title: "Profondément : てやまない",
        tip: "Réservé à quelques verbes de sentiment (願う, 祈る, 信じる, 愛する) : on ne dit pas 食べてやまない.",
        formula: "Verbe en て + [やまない]",
        paragraphs: [
          "[てやまない] : un sentiment **profond et durable**, réservé à quelques verbes : 願う, 祈る, 愛する, 尊敬する, 信じる.",
          "On l'emploie surtout dans les discours et les lettres, pour un sentiment durable et sincère.",
        ],
        examples: [
          {
            ja: "皆様のご活躍を願って[やみません]。",
            reading: "みなさまのごかつやくをねがって[やみません]。",
            romaji: "Minasama no gokatsuyaku o negatte [yamimasen].",
            fr: "Je vous souhaite sincèrement à tous plein de succès.",
          },
          {
            ja: "私は彼の才能を信じて[やまない]。",
            reading: "わたしはかれのさいのうをしんじて[やまない]。",
            romaji: "Watashi wa kare no sainou o shinjite [yamanai].",
            fr: "Je crois profondément en son talent.",
          },
          {
            ja: "世界の平和を祈って[やまない]。",
            reading: "せかいのへいわをいのって[やまない]。",
            romaji: "Sekai no heiwa o inotte [yamanai].",
            fr: "Je prie de tout cœur pour la paix dans le monde.",
          },
        ],
      },
      {
        title: "Au plus haut point : 極まりない, の極み",
        tip: "Après un adjectif en な, pas de な : 失礼[極まりない], jamais 失礼な極まりない.",
        formula: "Adjectif en な + [極まりない]　／　nom + [の極み]",
        paragraphs: [
          "[極まりない] : « on ne peut plus… », souvent négatif : 失礼[極まりない] (d'une impolitesse sans nom).",
          "[の極み] : « le comble de » : 光栄[の極み] (le plus grand des honneurs).",
        ],
        examples: [
          {
            ja: "彼の態度は失礼[極まりない]。",
            reading: "かれのたいどはしつれい[きわまりない]。",
            romaji: "Kare no taido wa shitsurei [kiwamarinai].",
            fr: "Son attitude est d'une impolitesse sans nom.",
          },
          {
            ja: "このような賞をいただき、光栄[の極み]です。",
            reading: "このようなしょうをいただき、こうえい[のきわみ]です。",
            romaji: "Kono you na shou o itadaki, kouei [no kiwami] desu.",
            fr: "Recevoir un tel prix est pour moi le plus grand des honneurs.",
          },
          {
            ja: "飲酒運転は危険[極まりない]。",
            reading: "いんしゅうんてんはきけん[きわまりない]。",
            romaji: "Inshu unten wa kiken [kiwamarinai].",
            fr: "Conduire en état d'ivresse est on ne peut plus dangereux.",
          },
        ],
      },
      {
        title: "C'est d'un… ! : といったらない",
        tip: "Un adjectif devient souvent un nom en さ : 恥ずかしさ[といったらない].",
        formula: "Nom / adjectif + [といったらない]",
        paragraphs: [
          "[といったらない] : un sentiment **indescriptible** tant il est fort : 恥ずかしい[といったらない].",
          "On l'emploie à l'oral comme à l'écrit, pour un sentiment ou une qualité trop forte pour être décrite.",
        ],
        examples: [
          {
            ja: "人前で転んだときの恥ずかしさ[といったらなかった]。",
            reading: "ひとまえでころんだときのはずかしさ[といったらなかった]。",
            romaji: "Hitomae de koronda toki no hazukashisa [to ittara nakatta].",
            fr: "Quand je suis tombé·e devant tout le monde, j'avais une de ces hontes !",
          },
          {
            ja: "頂上から見た景色の美しさ[といったらない]。",
            reading: "ちょうじょうからみたけしきのうつくしさ[といったらない]。",
            romaji: "Choujou kara mita keshiki no utsukushisa [to ittara nai].",
            fr: "La beauté du paysage vu du sommet est indescriptible.",
          },
          {
            ja: "一人で留守番をしていた夜の心細さ[といったらなかった]。",
            reading: "ひとりでるすばんをしていたよるのこころぼそさ[といったらなかった]。",
            romaji: "Hitori de rusuban o shite ita yoru no kokorobososa [to ittara nakatta].",
            fr: "Le soir où je gardais seul la maison, je me sentais terriblement inquiet.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "活躍", reading: "かつやく", fr: "succès, action remarquable" },
      { ja: "才能", reading: "さいのう", fr: "talent" },
      { ja: "態度", reading: "たいど", fr: "attitude" },
      { ja: "光栄", reading: "こうえい", fr: "honneur" },
      { ja: "賞", reading: "しょう", fr: "prix, récompense" },
      { ja: "恥ずかしい", reading: "はずかしい", fr: "honteux, gênant" },
      { ja: "祈る", reading: "いのる", fr: "prier, souhaiter" },
      { ja: "尊敬", reading: "そんけい", fr: "respect" },
    ],
    keyPoints: [
      "Souhait profond : 願って / 祈って + [やまない].",
      "Au plus haut point : な + [極まりない] ; le comble de : [の極み].",
      "C'est d'un… ! : + [といったらない].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Je vous souhaite sincèrement plein de succès.",
          answer: "ご活躍を願ってやみません。",
          wrong: ["ご活躍を願わずにやみません。", "ご活躍を願ってやめません。", "ご活躍を願ってなりません。"],
        },
        {
          fr: "Je crois profondément en son talent.",
          answer: "才能を信じてやまない。",
          wrong: ["才能を信じてやめない。", "才能を信じるやまない。", "才能を信じてやむない。"],
        },
        {
          fr: "Son attitude est d'une impolitesse sans nom.",
          answer: "態度は失礼極まりない。",
          wrong: ["態度は失礼な極まりない。", "態度は失礼に極まりない。", "態度は失礼さ極まりない。"],
        },
        {
          fr: "C'est pour moi le plus grand des honneurs.",
          answer: "光栄の極みです。",
          wrong: ["光栄な極みです。", "光栄に極みです。", "光栄が極みです。"],
        },
        {
          fr: "J'avais une de ces hontes !",
          answer: "恥ずかしいといったらなかった。",
          wrong: ["恥ずかしいといったらあった。", "恥ずかしいといったら最後。", "恥ずかしいといったらないかった。"],
        },
        {
          fr: "La beauté du paysage est indescriptible.",
          answer: "景色の美しさといったらない。",
          wrong: ["景色の美しさといったらある。", "景色の美しさといえばない。", "景色の美しさといったらでない。"],
        },
        {
          fr: "Je prie sincèrement pour votre santé.",
          answer: "ご健康を祈ってやみません。",
          wrong: ["ご健康を祈ってやめません。", "ご健康を祈りやみません。", "ご健康を祈ってやみます。"],
        },
        {
          fr: "Une conduite dangereuse au plus haut point",
          answer: "危険極まりない運転",
          wrong: ["危険な極まりない運転", "危険に極まりない運転", "危険を極まりない運転"],
        },
        { fr: "Le comble de l'émotion", answer: "感激の極み", wrong: ["感激な極み", "感激極みの", "感激が極み"] },
        {
          fr: "Qu'est-ce qu'il fait froid !",
          answer: "寒いといったらない。",
          wrong: ["寒いといったらある。", "寒くといったらない。", "寒いといえばない。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "D'une impolitesse sans nom", answers: ["失礼極まりない", "しつれいきわまりない"] },
        {
          fr: "Je crois profondément en son talent.",
          answers: ["才能を信じてやまない。", "さいのうをしんじてやまない。"],
        },
        { fr: "Le plus grand des honneurs", answers: ["光栄の極み", "こうえいのきわみ"] },
        { fr: "Qu'est-ce qu'il fait froid !", answers: ["寒いといったらない。", "さむいといったらない。"] },
        {
          fr: "Je vous souhaite plein de succès.",
          answers: ["ご活躍を願ってやみません。", "ごかつやくをねがってやみません。"],
        },
        {
          fr: "Une conduite dangereuse au plus haut point",
          answers: ["危険極まりない運転", "きけんきわまりないうんてん"],
        },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n1-te-yamanai", label: "Plus de phrases avec ～てやまない" },
  },
  {
    id: "n1-parallele",
    title: "En parallèle : かたわら, がてら, かたがた",
    minutes: 15,
    summary:
      "Mener deux activités de front, profiter d'une sortie pour autre chose, et la formule polie « par la même occasion ».",
    sections: [
      {
        title: "Tout en (sur la durée) : かたわら",
        tip: "[かたわら] parle d'une activité suivie sur une longue période ; pour deux actions brèves et simultanées, on emploie ながら.",
        formula: "Dictionnaire / nom の + [かたわら]",
        paragraphs: [
          "[かたわら] : mener une **activité secondaire** en parallèle, sur une longue période : 会社で働く[かたわら]、小説を書いている.",
          "Les deux activités durent dans le temps : un métier et un loisir, des études et un travail.",
        ],
        examples: [
          {
            ja: "彼は医者として働く[かたわら]、絵を描いている。",
            reading: "かれはいしゃとしてはたらく[かたわら]、えをかいている。",
            romaji: "Kare wa isha to shite hataraku [katawara], e o kaite iru.",
            fr: "Tout en exerçant comme médecin, il peint.",
          },
          {
            ja: "子育ての[かたわら]、大学で勉強を続けた。",
            reading: "こそだての[かたわら]、だいがくでべんきょうをつづけた。",
            romaji: "Kosodate no [katawara], daigaku de benkyou o tsuzuketa.",
            fr: "Tout en élevant ses enfants, elle a poursuivi ses études à l'université.",
          },
          {
            ja: "彼女は会社勤めの[かたわら]、ボランティア活動をしている。",
            reading: "かのじょはかいしゃづとめの[かたわら]、ボランティアかつどうをしている。",
            romaji: "Kanojo wa kaishazutome no [katawara], borantia katsudou o shite iru.",
            fr: "Tout en travaillant en entreprise, elle fait du bénévolat.",
          },
        ],
      },
      {
        title: "En profitant de : がてら",
        formula: "Verbe sans ます / nom + [がてら]",
        paragraphs: [
          "[がてら] : on **profite** d'une action pour en faire une autre, dans la même sortie : 散歩[がてら]、パンを買いに行く.",
          "La première activité est la principale, et on en profite pour faire la seconde. C'est plutôt oral.",
        ],
        examples: [
          {
            ja: "散歩[がてら]、駅前の本屋に寄った。",
            reading: "さんぽ[がてら]、えきまえのほんやによった。",
            romaji: "Sanpo [gatera], ekimae no hon'ya ni yotta.",
            fr: "En faisant ma promenade, je suis passé·e à la librairie devant la gare.",
          },
          {
            ja: "友達を駅まで送り[がてら]、買い物をした。",
            reading: "ともだちをえきまでおくり[がてら]、かいものをした。",
            romaji: "Tomodachi o eki made okuri [gatera], kaimono o shita.",
            fr: "En raccompagnant mon ami à la gare, j'en ai profité pour faire des courses.",
          },
          {
            ja: "花見[がてら]、公園でお弁当を食べた。",
            reading: "はなみ[がてら]、こうえんでおべんとうをたべた。",
            romaji: "Hanami [gatera], kouen de obentou o tabeta.",
            fr: "En allant admirer les cerisiers, nous avons pique-niqué au parc.",
          },
        ],
        tip: "かたわら : deux activités sur la durée ; がてら : deux actions dans une même sortie.",
      },
      {
        title: "Par la même occasion (poli) : かたがた",
        tip: "[かたがた] suit seulement quelques noms : お礼, ご挨拶, ご報告, お見舞い.",
        formula: "Nom (remerciement, salutation, rapport) + [かたがた]",
        paragraphs: [
          "[かたがた] : « à l'occasion de », très poli, dans les lettres et les visites : お礼[かたがた]、ご挨拶に伺います.",
          "C'est bien plus poli que がてら, qui s'emploie dans la vie de tous les jours.",
        ],
        examples: [
          {
            ja: "お礼[かたがた]、ご挨拶に伺いました。",
            reading: "おれい[かたがた]、ごあいさつにうかがいました。",
            romaji: "Orei [katagata], goaisatsu ni ukagaimashita.",
            fr: "Je suis venu·e vous saluer, et vous remercier par la même occasion.",
          },
          {
            ja: "ご報告[かたがた]、お手紙を差し上げます。",
            reading: "ごほうこく[かたがた]、おてがみをさしあげます。",
            romaji: "Gohoukoku [katagata], otegami o sashiagemasu.",
            fr: "Je vous écris, notamment pour vous tenir informé·e.",
          },
          {
            ja: "お見舞い[かたがた]、先生のお宅を訪ねた。",
            reading: "おみまい[かたがた]、せんせいのおたくをたずねた。",
            romaji: "Omimai [katagata], sensei no otaku o tazuneta.",
            fr: "Je suis passé chez mon professeur, notamment pour prendre de ses nouvelles.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "子育て", reading: "こそだて", fr: "éducation des enfants" },
      { ja: "寄る", reading: "よる", fr: "passer, faire un détour" },
      { ja: "挨拶", reading: "あいさつ", fr: "salutation" },
      { ja: "伺う", reading: "うかがう", fr: "rendre visite (modestie)" },
      { ja: "報告", reading: "ほうこく", fr: "rapport" },
      { ja: "描く", reading: "えがく", fr: "dessiner, peindre" },
      { ja: "小説", reading: "しょうせつ", fr: "roman" },
      { ja: "散歩", reading: "さんぽ", fr: "promenade" },
    ],
    keyPoints: [
      "Tout en (sur la durée) : + [かたわら].",
      "En profitant de (même sortie) : + [がてら].",
      "Par la même occasion (très poli) : nom + [かたがた].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Tout en étant médecin, il peint.",
          answer: "医者として働くかたわら、絵を描いている。",
          wrong: [
            "医者として働きがてら、絵を描いている。",
            "医者として働いたかたわら、絵を描いている。",
            "医者として働くかたがた、絵を描いている。",
          ],
        },
        {
          fr: "Tout en élevant ses enfants, elle a étudié.",
          answer: "子育てのかたわら、勉強を続けた。",
          wrong: [
            "子育てかたわら、勉強を続けた。",
            "子育てのがてら、勉強を続けた。",
            "子育てのかたがた、勉強を続けた。",
          ],
        },
        {
          fr: "En me promenant, je suis passé·e à la librairie.",
          answer: "散歩がてら、本屋に寄った。",
          wrong: ["散歩のがてら、本屋に寄った。", "散歩のかたわら、本屋に寄った。", "散歩かたがた、本屋に寄った。"],
        },
        {
          fr: "En raccompagnant un ami, j'ai fait des courses.",
          answer: "友達を送りがてら、買い物をした。",
          wrong: [
            "友達を送るがてら、買い物をした。",
            "友達を送ったがてら、買い物をした。",
            "友達を送りかたわら、買い物をした。",
          ],
        },
        {
          fr: "Je suis venu·e vous saluer et vous remercier.",
          answer: "お礼かたがた、ご挨拶に伺いました。",
          wrong: [
            "お礼のかたがた、ご挨拶に伺いました。",
            "お礼かたわら、ご挨拶に伺いました。",
            "お礼をよそに、ご挨拶に伺いました。",
          ],
        },
        {
          fr: "Je vous écris pour vous tenir informé·e.",
          answer: "ご報告かたがた、お手紙を差し上げます。",
          wrong: [
            "ご報告のかたがた、お手紙を差し上げます。",
            "ご報告かたわらに、お手紙を差し上げます。",
            "ご報告をよそに、お手紙を差し上げます。",
          ],
        },
        {
          fr: "Tout en travaillant, il écrit des romans.",
          answer: "仕事のかたわら、小説を書いている。",
          wrong: [
            "仕事かたわら、小説を書いている。",
            "仕事のがてら、小説を書いている。",
            "仕事かたがた、小説を書いている。",
          ],
        },
        {
          fr: "En allant à la poste, j'ai acheté du pain.",
          answer: "郵便局に行きがてら、パンを買った。",
          wrong: [
            "郵便局に行くがてら、パンを買った。",
            "郵便局に行ったがてら、パンを買った。",
            "郵便局に行くかたがた、パンを買った。",
          ],
        },
        {
          fr: "En faisant du tourisme, j'ai rendu visite à un ami.",
          answer: "観光がてら、友人を訪ねた。",
          wrong: ["観光のがてら、友人を訪ねた。", "観光かたがたで、友人を訪ねた。", "観光をよそに、友人を訪ねた。"],
        },
        {
          fr: "Tout en enseignant, il fait de la recherche.",
          answer: "教えるかたわら、研究をしている。",
          wrong: [
            "教えたかたわら、研究をしている。",
            "教えるのかたわら、研究をしている。",
            "教えるかたがた、研究をしている。",
          ],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "En me promenant", answers: ["散歩がてら", "さんぽがてら"] },
        {
          fr: "Tout en travaillant, il écrit des romans.",
          answers: ["仕事のかたわら、小説を書いている。", "しごとのかたわら、しょうせつをかいている。"],
        },
        { fr: "Pour vous remercier, par la même occasion", answers: ["お礼かたがた", "おれいかたがた"] },
        { fr: "Tout en élevant ses enfants", answers: ["子育てのかたわら", "こそだてのかたわら"] },
        { fr: "En allant à la poste", answers: ["郵便局に行きがてら", "ゆうびんきょくにいきがてら"] },
        {
          fr: "Tout en enseignant, il fait de la recherche.",
          answers: ["教えるかたわら、研究をしている。", "おしえるかたわら、けんきゅうをしている。"],
        },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n1-katawara", label: "Plus de phrases avec ～かたわら" },
  },
  {
    id: "n1-aussitot",
    title: "À peine… que (écrit) : や否や, なり, そばから",
    minutes: 15,
    summary:
      "Deux actions qui s'enchaînent sans délai, la réaction inattendue de quelqu'un, et le travail aussitôt défait.",
    sections: [
      {
        title: "À peine… que : や否や",
        tip: "La suite décrit un fait passé et observé : pas d'ordre ni de volonté après [や否や].",
        formula: "Dictionnaire + [や否や] / [や]",
        paragraphs: [
          "[や否や] : « **à peine** … que », très écrit : ベルが鳴る[や否や]、学生たちは教室を飛び出した.",
          "C'est très écrit. La suite décrit un fait passé, souvent soudain.",
        ],
        examples: [
          {
            ja: "ベルが鳴る[や否や]、学生たちは教室を飛び出した。",
            reading: "ベルがなる[やいなや]、がくせいたちはきょうしつをとびだした。",
            romaji: "Beru ga naru [ya ina ya], gakuseitachi wa kyoushitsu o tobidashita.",
            fr: "À peine la sonnerie retentit-elle que les élèves se ruèrent hors de la classe.",
          },
          {
            ja: "ドアが開く[や否や]、客が店に殺到した。",
            reading: "ドアがあく[やいなや]、きゃくがみせにさっとうした。",
            romaji: "Doa ga aku [ya ina ya], kyaku ga mise ni sattou shita.",
            fr: "À peine la porte ouverte, les clients se sont précipités dans le magasin.",
          },
          {
            ja: "彼は電話を切る[や否や]、家を飛び出した。",
            reading: "かれはでんわをきる[やいなや]、いえをとびだした。",
            romaji: "Kare wa denwa o kiru [ya ina ya], ie o tobidashita.",
            fr: "À peine eut-il raccroché qu'il se précipita hors de chez lui.",
          },
        ],
      },
      {
        title: "Aussitôt (réaction inattendue) : なり",
        formula: "Dictionnaire + [なり]",
        paragraphs: [
          "[なり] : juste **après** une action, une autre, souvent surprenante, faite par la **même personne** : 彼は部屋に入る[なり]、泣き出した.",
          "Contrairement à や否や, なり ne s'emploie pas pour ses propres actions : la scène est observée de l'extérieur.",
        ],
        examples: [
          {
            ja: "彼は家に帰る[なり]、部屋に閉じこもった。",
            reading: "かれはいえにかえる[なり]、へやにとじこもった。",
            romaji: "Kare wa ie ni kaeru [nari], heya ni tojikomotta.",
            fr: "À peine rentré, il s'est enfermé dans sa chambre.",
          },
          {
            ja: "娘は私の顔を見る[なり]、泣き出した。",
            reading: "むすめはわたしのかおをみる[なり]、なきだした。",
            romaji: "Musume wa watashi no kao o miru [nari], nakidashita.",
            fr: "Dès qu'elle a vu mon visage, ma fille s'est mise à pleurer.",
          },
          {
            ja: "父は帰ってくる[なり]、ソファーで寝てしまった。",
            reading: "ちちはかえってくる[なり]、ソファーでねてしまった。",
            romaji: "Chichi wa kaette kuru [nari], sofaa de nete shimatta.",
            fr: "À peine rentré, mon père s'est endormi sur le canapé.",
          },
        ],
        tip: "なり ne s'emploie ni pour soi-même ni devant une demande : 帰るなり電話してください est faux.",
      },
      {
        title: "Aussitôt défait : そばから",
        tip: "La scène se répète : à peine fait, c'est défait, encore et encore. Pour un fait unique, on emploie たとたん.",
        formula: "Dictionnaire / verbe en た + [そばから]",
        paragraphs: [
          "[そばから] : à peine fait, c'est **défait**, encore et encore : 片付ける[そばから]、子どもが散らかす.",
          "On l'emploie surtout pour se plaindre d'une situation qui se répète sans fin.",
        ],
        examples: [
          {
            ja: "片付ける[そばから]、子どもが部屋を散らかす。",
            reading: "かたづける[そばから]、こどもがへやをちらかす。",
            romaji: "Katazukeru [soba kara], kodomo ga heya o chirakasu.",
            fr: "À peine j'ai rangé que les enfants remettent du désordre.",
          },
          {
            ja: "覚えた[そばから]忘れてしまう。",
            reading: "おぼえた[そばから]わすれてしまう。",
            romaji: "Oboeta [soba kara] wasurete shimau.",
            fr: "J'oublie aussitôt ce que je viens d'apprendre.",
          },
          {
            ja: "雪かきをする[そばから]、また雪が積もる。",
            reading: "ゆきかきをする[そばから]、またゆきがつもる。",
            romaji: "Yukikaki o suru [soba kara], mata yuki ga tsumoru.",
            fr: "À peine ai-je déblayé la neige qu'elle s'accumule de nouveau.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "殺到", reading: "さっとう", fr: "afflux, ruée" },
      { ja: "飛び出す", reading: "とびだす", fr: "se précipiter dehors" },
      { ja: "片付ける", reading: "かたづける", fr: "ranger" },
      { ja: "散らかす", reading: "ちらかす", fr: "mettre en désordre" },
      { ja: "娘", reading: "むすめ", fr: "fille (enfant)" },
      { ja: "覚える", reading: "おぼえる", fr: "mémoriser" },
      { ja: "稼ぐ", reading: "かせぐ", fr: "gagner (de l'argent)" },
      { ja: "発表", reading: "はっぴょう", fr: "annonce" },
    ],
    keyPoints: [
      "À peine… que (écrit) : dictionnaire + [や否や].",
      "Aussitôt, réaction inattendue (autre personne) : dictionnaire + [なり].",
      "Aussitôt défait, sans fin : + [そばから].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "À peine la sonnerie retentit…",
          answer: "ベルが鳴るや否や、",
          wrong: ["ベルが鳴ったや否や、", "ベルが鳴るや否か、", "ベルが鳴るそばから、"],
        },
        {
          fr: "À peine rentré, il s'est enfermé.",
          answer: "家に帰るなり、部屋に閉じこもった。",
          wrong: [
            "家に帰ったなり、部屋に閉じこもった。",
            "家に帰るなりに、部屋に閉じこもった。",
            "家に帰るそばから、部屋に閉じこもった。",
          ],
        },
        {
          fr: "Dès qu'elle m'a vu, elle a pleuré.",
          answer: "私の顔を見るなり、泣き出した。",
          wrong: [
            "私の顔を見たなり、泣き出した。",
            "私の顔を見るそばに、泣き出した。",
            "私の顔を見るそばから、泣き出した。",
          ],
        },
        {
          fr: "À peine rangé, c'est de nouveau le désordre.",
          answer: "片付けるそばから、散らかす。",
          wrong: ["片付けるなりから、散らかす。", "片付けるそばに、散らかす。", "片付けたが最後、散らかす。"],
        },
        {
          fr: "J'oublie aussitôt ce que j'apprends.",
          answer: "覚えたそばから忘れる。",
          wrong: ["覚えるそばに忘れる。", "覚えたなりから忘れる。", "覚えたが最後忘れる。"],
        },
        {
          fr: "À peine la porte ouverte, les clients se sont précipités.",
          answer: "ドアが開くや否や、客が殺到した。",
          wrong: [
            "ドアが開いたや否や、客が殺到した。",
            "ドアが開くや否か、客が殺到した。",
            "ドアが開くそばから、客が殺到した。",
          ],
        },
        {
          fr: "Dès qu'il est arrivé, il s'est mis à manger.",
          answer: "着くなり、食べ始めた。",
          wrong: ["着いたなり、食べ始めた。", "着くなりに、食べ始めた。", "着くそばから、食べ始めた。"],
        },
        {
          fr: "À peine gagné, l'argent est dépensé.",
          answer: "稼ぐそばから使ってしまう。",
          wrong: ["稼ぐなりから使ってしまう。", "稼いだや否や使ってしまう。", "稼いだが最後使ってしまう。"],
        },
        {
          fr: "À peine l'annonce faite, les billets se sont vendus.",
          answer: "発表されるや否や、切符が売り切れた。",
          wrong: [
            "発表されたや否や、切符が売り切れた。",
            "発表されるそばに、切符が売り切れた。",
            "発表されるそばから、切符が売り切れた。",
          ],
        },
        {
          fr: "Dès qu'il a entendu la nouvelle, il est parti en courant.",
          answer: "知らせを聞くなり、走り出した。",
          wrong: [
            "知らせを聞いたなり、走り出した。",
            "知らせを聞くなりに、走り出した。",
            "知らせを聞くそばから、走り出した。",
          ],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "À peine la sonnerie retentit…", answers: ["ベルが鳴るや否や", "ベルがなるやいなや"] },
        {
          fr: "Dès qu'elle m'a vu, elle a pleuré.",
          answers: ["私の顔を見るなり、泣き出した。", "わたしのかおをみるなり、なきだした。"],
        },
        {
          fr: "J'oublie aussitôt ce que j'apprends.",
          answers: [
            "覚えたそばから忘れる。",
            "おぼえたそばからわすれる。",
            "覚えるそばから忘れる。",
            "おぼえるそばからわすれる。",
          ],
        },
        {
          fr: "À peine rangé, c'est en désordre.",
          answers: [
            "片付けるそばから散らかる。",
            "かたづけるそばからちらかる。",
            "片付けるそばから散らかす。",
            "かたづけるそばからちらかす。",
          ],
        },
        {
          fr: "Dès qu'il est arrivé, il a mangé.",
          answers: ["着くなり食べ始めた。", "つくなりたべはじめた。", "着くなり食べた。", "つくなりたべた。"],
        },
        { fr: "À peine la porte ouverte", answers: ["ドアが開くや否や", "ドアがあくやいなや"] },
      ],
    },
  },
];
