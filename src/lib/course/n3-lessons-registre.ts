import type { Lesson } from "@/lib/course/lessons";

// Cours N3, partie 4 « Formes et registre » : causatif-passif, politesse au
// travail, について / にとって / として, ずに / まま / っぱなし, puis le bilan.
export const N3_REGISTRE_LESSONS: Omit<Lesson, "number" | "kanji">[] = [
  {
    id: "n3-causatif-passif",
    title: "Être obligé : させられる, させてもらう",
    minutes: 18,
    summary:
      "Dire qu'on a été forcé de faire quelque chose, qu'on a obtenu la permission, et comparer les trois formes.",
    sections: [
      {
        title: "Fabriquer le causatif-passif",
        formula:
          "Groupe 1 : son en a + [される]　Groupe 2 : る → [させられる]　する → [させられる]　来る → [来させられる]",
        paragraphs: [
          "Le **causatif-passif** dit qu'on a été **obligé** de faire quelque chose, contre son gré : 母に野菜を食べ[させられた] (ma mère m'a forcé·e à manger des légumes).",
          "Groupe 1 : la forme courte est la plus courante : 待つ → 待た[される], 飲む → 飲ま[される]. Exception : les verbes en す prennent させられる : 話す → 話[させられる].",
        ],
        examples: [
          {
            ja: "子どものころ、毎日ピアノを練習[させられた]。",
            reading: "こどものころ、まいにちピアノをれんしゅう[させられた]。",
            romaji: "Kodomo no koro, mainichi piano o renshuu [saserareta].",
            fr: "Enfant, on m'obligeait à faire du piano tous les jours.",
          },
          {
            ja: "駅で一時間も待た[された]。",
            reading: "えきでいちじかんもまた[された]。",
            romaji: "Eki de ichijikan mo mata[sareta].",
            fr: "On m'a fait attendre une heure entière à la gare.",
          },
          {
            ja: "先輩にお酒を飲ま[された]。",
            reading: "せんぱいにおさけをのま[された]。",
            romaji: "Senpai ni osake o noma[sareta].",
            fr: "Mon aîné m'a forcé·e à boire de l'alcool.",
          },
        ],
        tip: "Celui qui oblige prend [に] : 母[に]食べさせられた.",
      },
      {
        title: "Obtenir la permission : させてもらう, させていただく",
        formula: "Causatif en て + [もらう] / [いただく]",
        paragraphs: [
          "[させてもらう] : on a **obtenu la permission** de faire quelque chose (avec gratitude) : 父に車を使わ[せてもらった].",
          "[させていただく] est sa version très polie, partout dans le monde du travail : 説明さ[せていただきます] (permettez-moi d'expliquer).",
        ],
        examples: [
          {
            ja: "父に車を使わ[せてもらった]。",
            reading: "ちちにくるまをつかわ[せてもらった]。",
            romaji: "Chichi ni kuruma o tsukawa[sete moratta].",
            fr: "Mon père m'a laissé utiliser la voiture.",
          },
          {
            ja: "では、説明さ[せていただきます]。",
            reading: "では、せつめいさ[せていただきます]。",
            romaji: "Dewa, setsumei sa[sete itadakimasu].",
            fr: "Permettez-moi maintenant de vous expliquer.",
          },
          {
            ja: "先生に写真を撮ら[せてもらいました]。",
            reading: "せんせいにしゃしんをとら[せてもらいました]。",
            romaji: "Sensei ni shashin o tora[sete moraimashita].",
            fr: "Le professeur m'a permis de prendre des photos.",
          },
        ],
        tip: "させられる (forcé, subi) n'est pas させてもらう (autorisé, apprécié) : tout le sens change.",
      },
      {
        title: "Comparer les trois formes",
        tip: "La contrainte peut durer : 毎日残業させられている (on me fait faire des heures supplémentaires tous les jours).",
        formula: "食べ[させる] (faire manger)　食べ[られる] (être mangé)　食べ[させられる] (être forcé de manger)",
        paragraphs: [
          "Trois points de vue : [させる] (je fais faire), [られる] (je subis l'action d'un autre), [させられる] (je fais moi-même, mais forcé·e).",
          "Pour s'y retrouver, demande-toi qui décide. Avec させる, c'est le sujet. Avec させられる, le sujet agit, mais quelqu'un d'autre a décidé à sa place.",
        ],
        examples: [
          {
            ja: "先生は学生に作文を書か[せた]。",
            reading: "せんせいはがくせいにさくぶんをかか[せた]。",
            romaji: "Sensei wa gakusei ni sakubun o kaka[seta].",
            fr: "Le professeur a fait écrire une rédaction aux étudiants.",
          },
          {
            ja: "学生は先生に作文を書か[された]。",
            reading: "がくせいはせんせいにさくぶんをかか[された]。",
            romaji: "Gakusei wa sensei ni sakubun o kaka[sareta].",
            fr: "Les étudiants ont été obligés d'écrire une rédaction.",
          },
          {
            ja: "子どもは母親に野菜を食べ[させられた]。",
            reading: "こどもははおやにやさいをたべ[させられた]。",
            romaji: "Kodomo wa hahaoya ni yasai o tabe[saserareta].",
            fr: "L'enfant a été obligé par sa mère de manger des légumes.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "先輩", reading: "せんぱい", fr: "aîné (école, travail)" },
      { ja: "後輩", reading: "こうはい", fr: "cadet (école, travail)" },
      { ja: "無理", reading: "むり", fr: "impossible, forcé" },
      { ja: "命令", reading: "めいれい", fr: "ordre" },
      { ja: "説明", reading: "せつめい", fr: "explication" },
      { ja: "作文", reading: "さくぶん", fr: "rédaction" },
      { ja: "予定", reading: "よてい", fr: "programme, ce qui est prévu" },
      { ja: "本日", reading: "ほんじつ", fr: "aujourd'hui (poli)" },
    ],
    keyPoints: [
      "Forcé de faire : 待た[される], 食べ[させられる], [させられる] (する).",
      "Autorisé à faire : causatif en て + [もらう] ; très poli : [させていただく].",
      "させる (faire faire) / られる (subir) / させられる (forcé de faire).",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "On m'a fait attendre une heure.",
          answer: "一時間も待たされた。",
          wrong: ["一時間も待たせた。", "一時間も待たれさせた。", "一時間も待った。"],
        },
        {
          fr: "Ma mère m'a forcé·e à manger des légumes.",
          answer: "母に野菜を食べさせられた。",
          wrong: ["母に野菜を食べさせた。", "母に野菜を食べられさせた。", "母に野菜を食べられた。"],
        },
        {
          fr: "On m'a forcé·e à boire de l'alcool.",
          answer: "お酒を飲まされた。",
          wrong: ["お酒を飲ませた。", "お酒を飲まられた。", "お酒を飲んだ。"],
        },
        {
          fr: "On m'a fait chanter une chanson.",
          answer: "歌を歌わされた。",
          wrong: ["歌を歌わせた。", "歌を歌いさせられた。", "歌を歌われた。"],
        },
        {
          fr: "On m'a fait parler devant tout le monde.",
          answer: "みんなの前で話させられた。",
          wrong: ["みんなの前で話された。", "みんなの前で話さされた。", "みんなの前で話させた。"],
        },
        {
          fr: "Mon père m'a laissé utiliser la voiture.",
          answer: "父に車を使わせてもらった。",
          wrong: ["父に車を使わされた。", "父に車を使わせてくれた。", "父に車を使ってもらった。"],
        },
        {
          fr: "Permettez-moi d'expliquer.",
          answer: "説明させていただきます。",
          wrong: ["説明させられます。", "説明していただかせます。", "説明していただきます。"],
        },
        {
          fr: "Je me permets de prendre congé aujourd'hui.",
          answer: "今日は休ませていただきます。",
          wrong: ["今日は休まされていただきます。", "今日は休んでいただきます。", "今日は休ませてあげます。"],
        },
        {
          fr: "Le professeur a fait écrire les étudiants.",
          answer: "先生は学生に書かせた。",
          wrong: ["先生は学生に書かされた。", "先生は学生を書かれた。", "先生は学生に書いた。"],
        },
        {
          fr: "Les étudiants ont été obligés d'écrire.",
          answer: "学生は先生に書かされた。",
          wrong: ["学生は先生に書かせた。", "学生は先生が書かされた。", "学生は先生に書かれた。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        {
          fr: "On m'a fait attendre.",
          answers: ["待たされた。", "またされた。", "待たされました。", "またされました。"],
        },
        {
          fr: "On m'a forcé·e à manger.",
          answers: ["食べさせられた。", "たべさせられた。", "食べさせられました。", "たべさせられました。"],
        },
        { fr: "Permettez-moi d'expliquer.", answers: ["説明させていただきます。", "せつめいさせていただきます。"] },
        {
          fr: "Mon père m'a laissé utiliser la voiture.",
          answers: [
            "父に車を使わせてもらった。",
            "ちちにくるまをつかわせてもらった。",
            "父に車を使わせてもらいました。",
            "ちちにくるまをつかわせてもらいました。",
          ],
        },
        {
          fr: "On m'a forcé·e à boire.",
          answers: ["飲まされた。", "のまされた。", "飲まされました。", "のまされました。"],
        },
        { fr: "Je me permets de prendre congé.", answers: ["休ませていただきます。", "やすませていただきます。"] },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n3-saseru", label: "Plus de phrases avec ～させる" },
  },
  {
    id: "n3-politesse",
    title: "La politesse au travail : くださる, いただく, おります, ございます",
    minutes: 18,
    summary: "Donner et recevoir avec respect, parler de soi modestement, et le langage très poli des magasins.",
    sections: [
      {
        title: "Donner et recevoir avec respect",
        formula: "[くださる] (くれる, respect)　[いただく] (もらう, modestie)　[差し上げる] (あげる, modestie)",
        paragraphs: [
          "Les verbes de don ont leur version polie : un supérieur me donne → [くださる] ; je reçois d'un supérieur → [いただく] ; je donne à un supérieur → [差し上げる].",
          "De même pour les services : 先生が教えて[くださいました], 先生に教えて[いただきました].",
        ],
        examples: [
          {
            ja: "部長がお土産を[くださいました]。",
            reading: "ぶちょうがおみやげを[くださいました]。",
            romaji: "Buchou ga omiyage o [kudasaimashita].",
            fr: "Le chef de service m'a offert un souvenir.",
          },
          {
            ja: "先生に手紙を書いて[いただきました]。",
            reading: "せんせいにてがみをかいて[いただきました]。",
            romaji: "Sensei ni tegami o kaite [itadakimashita].",
            fr: "Le professeur m'a écrit une lettre.",
          },
          {
            ja: "お客様に資料を[差し上げました]。",
            reading: "おきゃくさまにしりょうを[さしあげました]。",
            romaji: "Okyakusama ni shiryou o [sashiagemashita].",
            fr: "J'ai remis les documents au client.",
          },
        ],
        tip: "くださる fait [くださいます] (pas くださります), comme いらっしゃる.",
      },
      {
        title: "Parler de soi modestement : おります, いたします",
        formula: "いる → [おる]　行く・来る → [参る]　言う → [申す]　する → [いたす]",
        paragraphs: [
          "Au travail, on parle de **soi** (et de son entreprise) avec les verbes de modestie : 山田は席を外して[おります] (Yamada n'est pas à son bureau).",
          "[いたします] remplace します : ご連絡[いたします] (je vous contacterai).",
        ],
        examples: [
          {
            ja: "本日は一日会社に[おります]。",
            reading: "ほんじつはいちにちかいしゃに[おります]。",
            romaji: "Honjitsu wa ichinichi kaisha ni [orimasu].",
            fr: "Je serai au bureau toute la journée.",
          },
          {
            ja: "後ほどご連絡[いたします]。",
            reading: "のちほどごれんらく[いたします]。",
            romaji: "Nochihodo gorenraku [itashimasu].",
            fr: "Je vous recontacterai plus tard.",
          },
          {
            ja: "田中と[申します]。",
            reading: "たなかと[もうします]。",
            romaji: "Tanaka to [moushimasu].",
            fr: "Je m'appelle Tanaka.",
          },
        ],
        tip: "Devant un client, on ne met pas さん au nom d'un collègue : 山田は…, pas 山田さんは…",
      },
      {
        title: "Le très poli : ございます",
        tip: "ございます parle des choses. Pour la présence d'une personne, on emploie いらっしゃいます : 社長はいらっしゃいますか.",
        formula: "あります → [ございます]　です → [でございます]",
        paragraphs: [
          "[ございます] remplace あります, et [でございます] remplace です : c'est le langage des magasins, des hôtels et des annonces.",
          "On le retrouve dans おはようございます et ありがとうございます.",
        ],
        examples: [
          {
            ja: "お手洗いはあちら[でございます]。",
            reading: "おてあらいはあちら[でございます]。",
            romaji: "Otearai wa achira [de gozaimasu].",
            fr: "Les toilettes se trouvent par là.",
          },
          {
            ja: "こちらに新しい商品が[ございます]。",
            reading: "こちらにあたらしいしょうひんが[ございます]。",
            romaji: "Kochira ni atarashii shouhin ga [gozaimasu].",
            fr: "Nous avons de nouveaux articles par ici.",
          },
          {
            ja: "何かご質問は[ございますか]。",
            reading: "なにかごしつもんは[ございますか]。",
            romaji: "Nanika goshitsumon wa [gozaimasu ka].",
            fr: "Avez-vous des questions ?",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "部長", reading: "ぶちょう", fr: "chef de service" },
      { ja: "資料", reading: "しりょう", fr: "documents" },
      { ja: "連絡", reading: "れんらく", fr: "contact, prise de nouvelles" },
      { ja: "商品", reading: "しょうひん", fr: "article, produit" },
      { ja: "会議", reading: "かいぎ", fr: "réunion" },
      { ja: "席", reading: "せき", fr: "place, siège" },
      { ja: "客", reading: "きゃく", fr: "client, invité" },
      { ja: "差し上げる", reading: "さしあげる", fr: "offrir (modestie)" },
    ],
    keyPoints: [
      "On me donne : [くださる] ; je reçois : [いただく] ; je donne : [差し上げる].",
      "Moi, mon entreprise : [おります], [参ります], [申します], [いたします].",
      "Très poli : [ございます] ; [でございます].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Le chef m'a offert un souvenir.",
          answer: "部長がお土産をくださいました。",
          wrong: ["部長がお土産をいただきました。", "部長がお土産をくださりました。", "部長がお土産を差し上げました。"],
        },
        {
          fr: "Le professeur m'a appris (très poli).",
          answer: "先生に教えていただきました。",
          wrong: ["先生に教えてくださいました。", "先生に教えて差し上げました。", "先生に教えてあげました。"],
        },
        {
          fr: "J'ai remis les documents au client.",
          answer: "お客様に資料を差し上げました。",
          wrong: [
            "お客様に資料をくださいました。",
            "お客様に資料をいただきました。",
            "お客様に資料をあげてもらいました。",
          ],
        },
        {
          fr: "Je serai au bureau toute la journée.",
          answer: "一日会社におります。",
          wrong: ["一日会社にいらっしゃいます。", "一日会社におられます。", "一日会社にございます。"],
        },
        {
          fr: "Je vous recontacterai plus tard.",
          answer: "後ほどご連絡いたします。",
          wrong: ["後ほどご連絡なさいます。", "後ほどご連絡いたされます。", "後ほどご連絡ください。"],
        },
        {
          fr: "Yamada n'est pas à son bureau (dit à un client).",
          answer: "山田は席を外しております。",
          wrong: [
            "山田さんは席を外していらっしゃいます。",
            "山田は席を外していらっしゃいます。",
            "山田さんは席を外しております。",
          ],
        },
        {
          fr: "Les toilettes sont par là.",
          answer: "お手洗いはあちらでございます。",
          wrong: [
            "お手洗いはあちらにございますです。",
            "お手洗いはあちらでいらっしゃいます。",
            "お手洗いはあちらでおります。",
          ],
        },
        {
          fr: "Nous avons de nouveaux articles.",
          answer: "新しい商品がございます。",
          wrong: ["新しい商品がおります。", "新しい商品がいらっしゃいます。", "新しい商品がいたします。"],
        },
        {
          fr: "Je m'appelle Suzuki (au téléphone).",
          answer: "鈴木と申します。",
          wrong: ["鈴木とおっしゃいます。", "鈴木と申されます。", "鈴木さんと申します。"],
        },
        {
          fr: "Je viendrai chez vous demain (modestie).",
          answer: "明日そちらに参ります。",
          wrong: ["明日そちらにいらっしゃいます。", "明日そちらに参られます。", "明日そちらに参ってください。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "Je vous recontacterai.", answers: ["ご連絡いたします。", "ごれんらくいたします。"] },
        { fr: "Je serai au bureau.", answers: ["会社におります。", "かいしゃにおります。"] },
        {
          fr: "Les toilettes sont par là.",
          answers: ["お手洗いはあちらでございます。", "おてあらいはあちらでございます。"],
        },
        {
          fr: "Le chef m'a offert un souvenir.",
          answers: ["部長がお土産をくださいました。", "ぶちょうがおみやげをくださいました。"],
        },
        {
          fr: "Le professeur m'a appris (très poli).",
          answers: ["先生に教えていただきました。", "せんせいにおしえていただきました。"],
        },
        { fr: "Merci beaucoup.", answers: ["ありがとうございます。"] },
      ],
    },
  },
  {
    id: "n3-relations",
    title: "Relier des idées : について, にとって, として, に対して, によって",
    minutes: 15,
    summary: "Les mots qui relient un nom au reste de la phrase : au sujet de, pour, en tant que, envers, selon.",
    sections: [
      {
        title: "Au sujet de, pour : について, にとって",
        formula: "Nom + [について] (au sujet de)　／　personne + [にとって] (pour, du point de vue de)",
        paragraphs: [
          "[について] : le **sujet** dont on parle : 日本の文化[について]調べる.",
          "[にとって] : du **point de vue** de quelqu'un, avec un jugement : 私[にとって]、家族が一番大切です.",
          "Devant un nom, について devient についての : 日本についての本 (un livre sur le Japon).",
        ],
        examples: [
          {
            ja: "日本の歴史[について]レポートを書いた。",
            reading: "にほんのれきし[について]レポートをかいた。",
            romaji: "Nihon no rekishi [ni tsuite] repooto o kaita.",
            fr: "J'ai écrit un rapport sur l'histoire du Japon.",
          },
          {
            ja: "私[にとって]、この写真は宝物です。",
            reading: "わたし[にとって]、このしゃしんはたからものです。",
            romaji: "Watashi [ni totte], kono shashin wa takaramono desu.",
            fr: "Pour moi, cette photo est un trésor.",
          },
          {
            ja: "環境問題[について]話し合いました。",
            reading: "かんきょうもんだい[について]はなしあいました。",
            romaji: "Kankyou mondai [ni tsuite] hanashiaimashita.",
            fr: "Nous avons discuté des problèmes d'environnement.",
          },
        ],
        tip: "にとって va avec un jugement (大切, 難しい) ; pour une attitude envers quelqu'un, c'est に対して.",
      },
      {
        title: "En tant que, envers : として, に対して",
        tip: "[として] donne un rôle, pas un moyen : « venir en bus » se dit バスで来る, pas バスとして.",
        formula: "Nom + [として] (en tant que)　／　nom + [に対して] (envers, par contraste)",
        paragraphs: [
          "[として] : le **rôle** ou la qualité : 通訳[として]働く (travailler comme interprète).",
          "[に対して] : l'attitude **envers** quelqu'un (先生[に対して]失礼だ), ou un contraste (兄が静かなの[に対して]、弟はうるさい).",
        ],
        examples: [
          {
            ja: "留学生[として]日本に来ました。",
            reading: "りゅうがくせい[として]にほんにきました。",
            romaji: "Ryuugakusei [to shite] Nihon ni kimashita.",
            fr: "Je suis venu·e au Japon comme étudiant·e étranger·ère.",
          },
          {
            ja: "お客様[に対して]、丁寧に話してください。",
            reading: "おきゃくさま[にたいして]、ていねいにはなしてください。",
            romaji: "Okyakusama [ni taishite], teinei ni hanashite kudasai.",
            fr: "Parlez poliment aux clients.",
          },
          {
            ja: "親[として]、子どもを守りたい。",
            reading: "おや[として]、こどもをまもりたい。",
            romaji: "Oya [to shite], kodomo o mamoritai.",
            fr: "En tant que parent, je veux protéger mon enfant.",
          },
        ],
      },
      {
        title: "Selon, par : によって",
        formula: "Nom + [によって] (selon, par, à cause de)",
        paragraphs: [
          "[によって] a plusieurs sens. « **Selon** » : 国[によって]習慣が違う. « **Par** » (l'auteur, au passif) : この本は有名な作家[によって]書かれた.",
          "Devant un nom, によって devient による : 地域による違い (les différences selon les régions).",
        ],
        examples: [
          {
            ja: "人[によって]、考え方が違います。",
            reading: "ひと[によって]、かんがえかたがちがいます。",
            romaji: "Hito [ni yotte], kangaekata ga chigaimasu.",
            fr: "Les façons de penser varient selon les gens.",
          },
          {
            ja: "この本は有名な作家[によって]書かれた。",
            reading: "このほんはゆうめいなさっか[によって]かかれた。",
            romaji: "Kono hon wa yuumei na sakka [ni yotte] kakareta.",
            fr: "Ce livre a été écrit par un écrivain célèbre.",
          },
          {
            ja: "季節[によって]、景色が変わります。",
            reading: "きせつ[によって]、けしきがかわります。",
            romaji: "Kisetsu [ni yotte], keshiki ga kawarimasu.",
            fr: "Le paysage change selon les saisons.",
          },
        ],
        tip: "Devant un nom : について → [についての], によって → [による] : 日本についての本.",
      },
    ],
    vocabulary: [
      { ja: "歴史", reading: "れきし", fr: "histoire" },
      { ja: "文化", reading: "ぶんか", fr: "culture" },
      { ja: "通訳", reading: "つうやく", fr: "interprète, interprétation" },
      { ja: "留学生", reading: "りゅうがくせい", fr: "étudiant étranger" },
      { ja: "失礼", reading: "しつれい", fr: "impoli" },
      { ja: "調べる", reading: "しらべる", fr: "chercher, se renseigner" },
      { ja: "関係", reading: "かんけい", fr: "relation, rapport" },
      { ja: "丁寧", reading: "ていねい", fr: "poli, soigné" },
    ],
    keyPoints: [
      "Au sujet de : [について] ; pour (jugement) : [にとって].",
      "En tant que : [として] ; envers, par contraste : [に対して].",
      "Selon, par : [によって] ; devant un nom : [による], [についての].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "J'ai écrit sur l'histoire du Japon.",
          answer: "日本の歴史について書いた。",
          wrong: ["日本の歴史にとって書いた。", "日本の歴史として書いた。", "日本の歴史に対して書いた。"],
        },
        {
          fr: "Pour moi, la famille est le plus important.",
          answer: "私にとって、家族が一番大切です。",
          wrong: [
            "私について、家族が一番大切です。",
            "私に対して、家族が一番大切です。",
            "私として、家族が一番大切です。",
          ],
        },
        {
          fr: "Je travaille comme interprète.",
          answer: "通訳として働いています。",
          wrong: ["通訳について働いています。", "通訳にとって働いています。", "通訳に対して働いています。"],
        },
        {
          fr: "Parlez poliment aux clients.",
          answer: "お客様に対して、丁寧に話してください。",
          wrong: [
            "お客様にとって、丁寧に話してください。",
            "お客様について、丁寧に話してください。",
            "お客様として、丁寧に話してください。",
          ],
        },
        {
          fr: "Les habitudes varient selon les pays.",
          answer: "国によって、習慣が違います。",
          wrong: ["国について、習慣が違います。", "国にとって、習慣が違います。", "国として、習慣が違います。"],
        },
        {
          fr: "Ce livre a été écrit par un écrivain célèbre.",
          answer: "この本は有名な作家によって書かれた。",
          wrong: [
            "この本は有名な作家として書かれた。",
            "この本は有名な作家にとって書かれた。",
            "この本は有名な作家について書かれた。",
          ],
        },
        {
          fr: "Un livre sur le Japon",
          answer: "日本についての本",
          wrong: ["日本について本", "日本にとっての本", "日本としての本"],
        },
        {
          fr: "C'est difficile pour les étrangers.",
          answer: "外国人にとって難しいです。",
          wrong: ["外国人について難しいです。", "外国人として難しいです。", "外国人に対して難しいです。"],
        },
        {
          fr: "Il est impoli envers le professeur.",
          answer: "先生に対して失礼だ。",
          wrong: ["先生にとって失礼だ。", "先生として失礼だ。", "先生について失礼だ。"],
        },
        {
          fr: "Je suis venu·e en tant qu'étudiant·e.",
          answer: "学生として来ました。",
          wrong: ["学生にとって来ました。", "学生について来ました。", "学生に対して来ました。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        {
          fr: "Pour moi, c'est important.",
          answers: ["私にとって大切です。", "わたしにとってたいせつです。", "私にとって、大切です。"],
        },
        {
          fr: "Je travaille comme interprète.",
          answers: ["通訳として働いています。", "つうやくとしてはたらいています。"],
        },
        { fr: "Ça varie selon les gens.", answers: ["人によって違います。", "ひとによってちがいます。"] },
        { fr: "Un livre sur le Japon", answers: ["日本についての本", "にほんについてのほん"] },
        {
          fr: "Parlez poliment aux clients.",
          answers: ["お客様に対して丁寧に話してください。", "おきゃくさまにたいしてていねいにはなしてください。"],
        },
        {
          fr: "Je me suis renseigné·e sur la culture japonaise.",
          answers: ["日本の文化について調べました。", "にほんのぶんかについてしらべました。"],
        },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n3-ni-yotte", label: "Plus de phrases avec ～によって" },
  },
  {
    id: "n3-etat",
    title: "Sans faire, en l'état : ずに, まま, っぱなし, たて",
    minutes: 15,
    summary: "Dire « sans faire », laisser une chose telle quelle, et « tout juste fait ».",
    sections: [
      {
        title: "Sans faire : ないで, ずに",
        formula: "Verbe en ない + [で]　／　verbe sans ない + [ずに] (する → [せずに])",
        paragraphs: [
          "« Sans faire » : forme en ない + [で] (oral) ou sans ない + [ずに] (plus écrit) : 朝ご飯を食べ[ずに]出かけた.",
          "する devient せずに, jamais しずに. 何も言わずに (sans rien dire) est une tournure très courante.",
        ],
        examples: [
          {
            ja: "朝ご飯を食べ[ずに]、会社に行った。",
            reading: "あさごはんをたべ[ずに]、かいしゃにいった。",
            romaji: "Asagohan o tabe[zu ni], kaisha ni itta.",
            fr: "Je suis allé·e au travail sans prendre de petit-déjeuner.",
          },
          {
            ja: "傘を持た[ないで]出かけた。",
            reading: "かさをもた[ないで]でかけた。",
            romaji: "Kasa o mota[naide] dekaketa.",
            fr: "Je suis sorti·e sans parapluie.",
          },
          {
            ja: "勉強[せずに]試験を受けた。",
            reading: "べんきょう[せずに]しけんをうけた。",
            romaji: "Benkyou [sezu ni] shiken o uketa.",
            fr: "J'ai passé l'examen sans avoir étudié.",
          },
        ],
        tip: "ないで (sans) n'est pas なくて (faute de) : 食べないで出かけた (je suis sorti·e sans manger), 食べなくておなかがすいた (j'ai faim faute d'avoir mangé).",
      },
      {
        title: "Tel quel : まま",
        formula: "Verbe en た / ない / adjectif / nom の + [まま]",
        paragraphs: [
          "[まま] : un état **reste inchangé** pendant qu'autre chose se passe : 窓を開けた[まま]寝てしまった.",
          "[そのまま] : tel quel, sans rien changer : そのままでいいです.",
          "Avec un nom, on ajoute の : 子どものまま (resté un enfant). Un adjectif garde sa forme : 若いまま, きれいなまま.",
        ],
        examples: [
          {
            ja: "窓を開けた[まま]、寝てしまった。",
            reading: "まどをあけた[まま]、ねてしまった。",
            romaji: "Mado o aketa [mama], nete shimatta.",
            fr: "Je me suis endormi·e en laissant la fenêtre ouverte.",
          },
          {
            ja: "靴を履いた[まま]、部屋に入らないでください。",
            reading: "くつをはいた[まま]、へやにはいらないでください。",
            romaji: "Kutsu o haita [mama], heya ni hairanaide kudasai.",
            fr: "N'entrez pas dans la pièce avec vos chaussures.",
          },
          {
            ja: "電気をつけた[まま]、出かけてしまった。",
            reading: "でんきをつけた[まま]、でかけてしまった。",
            romaji: "Denki o tsuketa [mama], dekakete shimatta.",
            fr: "Je suis sorti en laissant la lumière allumée.",
          },
        ],
        tip: "まま suit la forme en た pour une action déjà faite : 開けた[まま] (pas 開けるまま).",
      },
      {
        title: "Laissé en plan, tout juste fait : っぱなし, たて",
        tip: "[っぱなし] porte presque toujours un reproche. Pour un état laissé exprès, on emploie ～ておく ou ～たまま.",
        formula: "Verbe sans ます + [っぱなし] (laissé tel quel)　／　verbe sans ます + [たて] (tout juste fait)",
        paragraphs: [
          "[っぱなし] : un état laissé par **négligence** : 水を出し[っぱなし]にしないで (ne laisse pas l'eau couler).",
          "[たて] : « tout frais » : 焼き[たて]のパン (du pain qui sort du four), できたて (tout juste préparé).",
        ],
        examples: [
          {
            ja: "テレビをつけ[っぱなし]にしないで。",
            reading: "テレビをつけ[っぱなし]にしないで。",
            romaji: "Terebi o tsuke[ppanashi] ni shinaide.",
            fr: "Ne laisse pas la télé allumée.",
          },
          {
            ja: "焼き[たて]のパンはおいしい。",
            reading: "やき[たて]のパンはおいしい。",
            romaji: "Yaki[tate] no pan wa oishii.",
            fr: "Le pain tout juste sorti du four est délicieux.",
          },
          {
            ja: "ドアを開け[っぱなし]にしないでください。",
            reading: "ドアをあけ[っぱなし]にしないでください。",
            romaji: "Doa o ake[ppanashi] ni shinaide kudasai.",
            fr: "Ne laissez pas la porte ouverte, s'il vous plaît.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "状態", reading: "じょうたい", fr: "état" },
      { ja: "電気", reading: "でんき", fr: "électricité, lumière" },
      { ja: "焼く", reading: "やく", fr: "cuire, griller" },
      { ja: "受ける", reading: "うける", fr: "recevoir, passer (un examen)" },
      { ja: "消す", reading: "けす", fr: "éteindre, effacer" },
      { ja: "置く", reading: "おく", fr: "poser" },
      { ja: "残す", reading: "のこす", fr: "laisser, garder" },
      { ja: "履く", reading: "はく", fr: "mettre (chaussures, pantalon)" },
    ],
    keyPoints: [
      "Sans faire : ない + [で] ; écrit : [ずに] (する → [せずに]).",
      "Tel quel : た + [まま] ; [そのまま].",
      "Laissé par négligence : [っぱなし] ; tout juste fait : [たて].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Je suis parti·e sans manger.",
          answer: "食べずに出かけた。",
          wrong: ["食べないずに出かけた。", "食べなくずに出かけた。", "食べずで出かけた。"],
        },
        {
          fr: "J'ai passé l'examen sans étudier.",
          answer: "勉強せずに試験を受けた。",
          wrong: ["勉強しずに試験を受けた。", "勉強すずに試験を受けた。", "勉強せずで試験を受けた。"],
        },
        {
          fr: "Je suis sorti·e sans parapluie.",
          answer: "傘を持たないで出かけた。",
          wrong: ["傘を持ちないで出かけた。", "傘を持たないずに出かけた。", "傘を持たなくて出かけた。"],
        },
        {
          fr: "Je me suis endormi·e la fenêtre ouverte.",
          answer: "窓を開けたまま寝てしまった。",
          wrong: ["窓を開けるまま寝てしまった。", "窓を開けてまま寝てしまった。", "窓を開けたまで寝てしまった。"],
        },
        {
          fr: "N'entrez pas avec vos chaussures.",
          answer: "靴を履いたまま入らないでください。",
          wrong: [
            "靴を履くまま入らないでください。",
            "靴を履いてまま入らないでください。",
            "靴を履いたのまま入らないでください。",
          ],
        },
        {
          fr: "Laissez comme ça, c'est bien.",
          answer: "そのままでいいです。",
          wrong: ["そのまましていいです。", "そのままにでいいです。", "そのままでいいだです。"],
        },
        {
          fr: "Ne laisse pas la télé allumée.",
          answer: "テレビをつけっぱなしにしないで。",
          wrong: [
            "テレビをつけるっぱなしにしないで。",
            "テレビをつけたっぱなしにしないで。",
            "テレビをつけっぱなしでしないで。",
          ],
        },
        {
          fr: "Du pain tout juste cuit",
          answer: "焼きたてのパン",
          wrong: ["焼くたてのパン", "焼いたてのパン", "焼きっぱなしのパン"],
        },
        {
          fr: "Ne laisse pas l'eau couler.",
          answer: "水を出しっぱなしにしないで。",
          wrong: ["水を出すっぱなしにしないで。", "水を出したっぱなしにしないで。", "水を出したてにしないで。"],
        },
        {
          fr: "Il est parti sans rien dire.",
          answer: "何も言わずに帰った。",
          wrong: ["何も言わないずに帰った。", "何も言いずに帰った。", "何も言わずで帰った。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        {
          fr: "Je suis parti·e sans manger.",
          answers: ["食べずに出かけた。", "たべずにでかけた。", "食べないで出かけた。", "たべないででかけた。"],
        },
        {
          fr: "Il est parti sans rien dire.",
          answers: [
            "何も言わずに帰った。",
            "なにもいわずにかえった。",
            "何も言わないで帰った。",
            "なにもいわないでかえった。",
          ],
        },
        { fr: "Laisse comme ça.", answers: ["そのままでいいです。", "そのままでいい。"] },
        {
          fr: "Je me suis endormi·e la télé allumée.",
          answers: ["テレビをつけたまま寝てしまった。", "テレビをつけたままねてしまった。"],
        },
        { fr: "Du pain tout juste cuit", answers: ["焼きたてのパン", "やきたてのパン"] },
        {
          fr: "Ne laisse pas l'eau couler.",
          answers: ["水を出しっぱなしにしないで。", "みずをだしっぱなしにしないで。"],
        },
      ],
    },
  },
  {
    id: "n3-bilan",
    title: "Bilan N3 : muté à Osaka",
    minutes: 15,
    summary: "Un récit qui réutilise tout le cours N3, avec huit questions de compréhension, avant l'examen blanc.",
    sections: [
      {
        title: "Tu sais déjà lire ça",
        paragraphs: [
          "Ce récit reprend tout le cours : ことになる, おかげで, らしい, とおり, 最中, うちに, させられる, つもり, たとえ～ても, ことにしている… Touche un mot pour voir son sens, écoute le texte, puis réponds aux questions.",
          "Ensuite, l'**examen blanc N3** (palier) te dira si tu es prêt·e pour le JLPT N3.",
        ],
      },
    ],
    keyPoints: [
      "Tu as vu l'essentiel de la grammaire du JLPT N3 et ses 367 kanji.",
      "Dernière étape : l'examen blanc N3 pour vérifier ton niveau.",
    ],
    exercise: {
      kind: "reading",
      text: "先月、私は会社の命令で大阪の支社に転勤することになった。大阪に住むのは初めてなので、最初は不安だった。でも、同僚が親切に案内してくれたおかげで、すぐに慣れることができた。大阪の人は話し好きらしいと聞いていたが、本当にそのとおりだった。仕事の最中に冗談を言う人も多い。慣れないうちは驚いたが、今ではそれが大阪らしいと思う。先週、課長に飲み会でカラオケを歌わされた。歌は苦手なので恥ずかしかったが、楽しかった。大阪にいるうちに、いろいろな所に行ってみるつもりだ。たとえ忙しくても、週末は休むことにしている。",
      translation:
        "Le mois dernier, sur ordre de mon entreprise, j'ai été muté à l'agence d'Osaka. Comme c'était la première fois que je vivais à Osaka, j'étais inquiet au début. Mais grâce à mes collègues qui m'ont gentiment fait visiter, j'ai vite pu m'habituer. J'avais entendu dire que les gens d'Osaka aimaient parler, et c'est vraiment le cas. Beaucoup de gens plaisantent même en plein travail. Au début, ça me surprenait, mais maintenant je trouve que c'est bien typique d'Osaka. La semaine dernière, à une soirée, mon chef m'a fait chanter au karaoké. Comme je chante mal, j'avais honte, mais c'était amusant. Tant que je suis à Osaka, je compte visiter plein d'endroits. Même si je suis occupé, je me suis fixé comme règle de me reposer le week-end.",
      questions: [
        {
          fr: "Pourquoi l'auteur est-il allé à Osaka ?",
          answer: "Son entreprise l'y a muté.",
          wrong: ["Il voulait changer de vie.", "Il est parti y étudier.", "Sa famille y habite."],
        },
        {
          fr: "Comment se sentait-il au début ?",
          answer: "Inquiet",
          wrong: ["Très heureux", "En colère", "Indifférent"],
        },
        {
          fr: "Grâce à quoi s'est-il vite habitué ?",
          answer: "Ses collègues lui ont fait visiter.",
          wrong: ["Il connaissait déjà la ville.", "Il a lu un guide.", "Ses parents l'ont aidé."],
        },
        {
          fr: "Qu'avait-il entendu sur les gens d'Osaka ?",
          answer: "Qu'ils aiment parler",
          wrong: ["Qu'ils sont timides", "Qu'ils parlent lentement", "Qu'ils travaillent tard"],
        },
        {
          fr: "Que font beaucoup de gens pendant le travail ?",
          answer: "Ils plaisantent.",
          wrong: ["Ils chantent.", "Ils dorment.", "Ils mangent."],
        },
        {
          fr: "Que s'est-il passé à la soirée ?",
          answer: "Son chef l'a obligé à chanter au karaoké.",
          wrong: ["Il a refusé de venir.", "Il a chanté de son plein gré.", "Il est parti tôt."],
        },
        {
          fr: "Que compte-t-il faire tant qu'il est à Osaka ?",
          answer: "Visiter plein d'endroits",
          wrong: ["Apprendre à chanter", "Changer de travail", "Rentrer chaque week-end"],
        },
        {
          fr: "Quelle règle s'est-il fixée ?",
          answer: "Se reposer le week-end, même s'il est occupé",
          wrong: ["Travailler aussi le week-end", "Ne jamais aller au karaoké", "Rentrer tôt chaque soir"],
        },
      ],
    },
    goal: 6,
  },
];
