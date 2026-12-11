import type { Lesson } from "@/lib/course/lessons";

// Cours N2, partie 4 « Style écrit et sentiments » : conditions de l'écrit
// (ないことには, としても, 限り), vérités et conseils (ものだ, ことだ),
// la langue des documents (に関して, に基づいて), sentiments forts, bilan.
export const N2_STYLE_LESSONS: Omit<Lesson, "number" | "kanji">[] = [
  {
    id: "n2-condition",
    title: "Conditions de l'écrit : ないことには, としても, ものなら, 限り",
    minutes: 18,
    summary: "« Tant qu'on n'a pas… », « même à supposer que », « si seulement je pouvais », et « tant que ».",
    sections: [
      {
        title: "Tant qu'on n'a pas : ないことには",
        tip: "La suite est toujours négative : ～ない[ことには]、わからない ou できない.",
        formula: "Verbe en ない + [ことには] + négatif",
        paragraphs: [
          "[ないことには] : « tant qu'on n'a pas… », la suite est **impossible** : 実際に見ない[ことには]、わからない.",
          "Le sens est proche de なければ, mais ないことには insiste : sans cette condition, rien n'est possible.",
        ],
        examples: [
          {
            ja: "実際に使ってみない[ことには]、良さはわからない。",
            reading: "じっさいにつかってみない[ことには]、よさはわからない。",
            romaji: "Jissai ni tsukatte minai [koto ni wa], yosa wa wakaranai.",
            fr: "Tant qu'on ne l'a pas vraiment essayé, on ne peut pas en juger les qualités.",
          },
          {
            ja: "社長が来ない[ことには]、会議が始められない。",
            reading: "しゃちょうがこない[ことには]、かいぎがはじめられない。",
            romaji: "Shachou ga konai [koto ni wa], kaigi ga hajimerarenai.",
            fr: "Tant que le directeur n'est pas là, on ne peut pas commencer la réunion.",
          },
          {
            ja: "先生に聞かない[ことには]、正しい答えはわからない。",
            reading: "せんせいにきかない[ことには]、ただしいこたえはわからない。",
            romaji: "Sensei ni kikanai [koto ni wa], tadashii kotae wa wakaranai.",
            fr: "Tant qu'on n'a pas demandé au professeur, on ne peut pas connaître la bonne réponse.",
          },
        ],
      },
      {
        title: "Même à supposer que : としても, にしても",
        tip: "[としても] pose une hypothèse. Pour un fait certain, on emploie plutôt ても : 今から行っても間に合わない.",
        formula: "Forme familière + [としても]　／　nom + [にしても]",
        paragraphs: [
          "[としても] : « même **à supposer** que » : 今から急いだ[としても]、間に合わないだろう.",
          "[にしても] a un sens proche, souvent avec un nom : 冗談[にしても]、ひどい.",
          "Avec としても, l'hypothèse ne change rien à la conclusion. にしても admet aussi à moitié un fait réel : 忙しいにしても、電話くらいできるでしょう.",
        ],
        examples: [
          {
            ja: "今からタクシーに乗った[としても]、間に合わないだろう。",
            reading: "いまからタクシーにのった[としても]、まにあわないだろう。",
            romaji: "Ima kara takushii ni notta [to shite mo], maniawanai darou.",
            fr: "Même en prenant un taxi maintenant, on n'arrivera sans doute pas à temps.",
          },
          {
            ja: "冗談[にしても]、言いすぎだ。",
            reading: "じょうだん[にしても]、いいすぎだ。",
            romaji: "Joudan [ni shite mo], iisugi da.",
            fr: "Même pour une plaisanterie, c'est aller trop loin.",
          },
          {
            ja: "雨が降った[としても]、試合は中止しない。",
            reading: "あめがふった[としても]、しあいはちゅうししない。",
            romaji: "Ame ga futta [to shite mo], shiai wa chuushi shinai.",
            fr: "Même s'il pleut, le match ne sera pas annulé.",
          },
        ],
      },
      {
        title: "Si seulement, tant que : ものなら, 限り",
        tip: "Au sens de « si seulement », [ものなら] suit un potentiel : 戻れる[ものなら], et non 戻るものなら.",
        formula: "Potentiel + [ものなら] (si seulement)　／　forme familière + [限り] (tant que)",
        paragraphs: [
          "[ものなら] après un potentiel : un souhait **difficile** à réaliser : 戻れる[ものなら]、学生時代に戻りたい.",
          "[限り] : « **tant que** » une condition dure : 生きている[限り]、あきらめない.",
        ],
        examples: [
          {
            ja: "できる[ものなら]、もう一度やり直したい。",
            reading: "できる[ものなら]、もういちどやりなおしたい。",
            romaji: "Dekiru [mono nara], mou ichido yarinaoshitai.",
            fr: "Si seulement c'était possible, j'aimerais tout recommencer.",
          },
          {
            ja: "体が元気な[限り]、働き続けたい。",
            reading: "からだがげんきな[かぎり]、はたらきつづけたい。",
            romaji: "Karada ga genki na [kagiri], hatarakitsuzuketai.",
            fr: "Tant que je suis en bonne santé, je veux continuer à travailler.",
          },
          {
            ja: "戻れる[ものなら]、子どもの頃に戻りたい。",
            reading: "もどれる[ものなら]、こどものころにもどりたい。",
            romaji: "Modoreru [mono nara], kodomo no koro ni modoritai.",
            fr: "Si seulement c'était possible, je retournerais en enfance.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "実際", reading: "じっさい", fr: "réalité, en pratique" },
      { ja: "冗談", reading: "じょうだん", fr: "plaisanterie" },
      { ja: "時代", reading: "じだい", fr: "époque" },
      { ja: "生きる", reading: "いきる", fr: "vivre" },
      { ja: "条件", reading: "じょうけん", fr: "condition" },
      { ja: "可能", reading: "かのう", fr: "possible" },
      { ja: "判断", reading: "はんだん", fr: "jugement, décision" },
      { ja: "信じる", reading: "しんじる", fr: "croire" },
    ],
    keyPoints: [
      "Tant qu'on n'a pas : ない + [ことには] + négatif.",
      "Même à supposer que : + [としても] ; nom + [にしても].",
      "Si seulement je pouvais : potentiel + [ものなら] ; tant que : + [限り].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Tant qu'on n'a pas essayé, on ne sait pas.",
          answer: "やってみないことには、わからない。",
          wrong: [
            "やってみることには、わからない。",
            "やってみないことには、わかる。",
            "やってみたことには、わからない。",
          ],
        },
        {
          fr: "Tant que le directeur n'est pas là, on ne peut pas commencer.",
          answer: "社長が来ないことには、始められない。",
          wrong: [
            "社長が来ることには、始められない。",
            "社長が来ないことは、始められない。",
            "社長が来ないことには、始めよう。",
          ],
        },
        {
          fr: "Même en prenant un taxi, on ne sera pas à l'heure.",
          answer: "タクシーに乗ったとしても、間に合わない。",
          wrong: [
            "タクシーに乗ったとしたら、間に合わない。",
            "タクシーに乗るとしてもも、間に合わない。",
            "タクシーに乗ったとしてで、間に合わない。",
          ],
        },
        {
          fr: "Même pour une plaisanterie, c'est trop.",
          answer: "冗談にしても、言いすぎだ。",
          wrong: ["冗談にしたら、言いすぎだ。", "冗談としては、言いすぎない。", "冗談にしてでも、言いすぎだ。"],
        },
        {
          fr: "Si seulement c'était possible, je recommencerais.",
          answer: "できるものなら、やり直したい。",
          wrong: [
            "できるものだから、やり直したい。",
            "できたものなら、やり直したい。",
            "できたらものなら、やり直したい。",
          ],
        },
        {
          fr: "Tant que je suis en bonne santé, je veux travailler.",
          answer: "元気な限り、働きたい。",
          wrong: ["元気の限り、働きたい。", "元気な限らず、働きたい。", "元気だ限り、働きたい。"],
        },
        {
          fr: "Si seulement je pouvais revenir en arrière…",
          answer: "戻れるものなら、戻りたい。",
          wrong: ["戻るものなら、戻りたい。", "戻れるものだから、戻りたい。", "戻れるものならで、戻りたい。"],
        },
        {
          fr: "Tant que je vis, je n'abandonnerai pas.",
          answer: "生きている限り、あきらめない。",
          wrong: [
            "生きている限り、あきらめる。",
            "生きているのかぎりに、あきらめない。",
            "生きていた限り、あきらめない。",
          ],
        },
        {
          fr: "Même si c'est vrai, je ne le crois pas.",
          answer: "本当だとしても、信じない。",
          wrong: ["本当だとしても、信じる。", "本当なとしても、信じない。", "本当だとしてで、信じない。"],
        },
        {
          fr: "Tant qu'on ne voit pas, on ne peut pas juger.",
          answer: "見ないことには、判断できない。",
          wrong: ["見ないことに、判断できない。", "見ることには、判断できない。", "見ないことには、判断できる。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        {
          fr: "Tant qu'on n'a pas essayé, on ne sait pas.",
          answers: ["やってみないことには、わからない。", "やってみないことにはわからない。"],
        },
        {
          fr: "Même pour une plaisanterie, c'est trop.",
          answers: ["冗談にしても、言いすぎだ。", "じょうだんにしても、いいすぎだ。"],
        },
        {
          fr: "Si seulement c'était possible, j'aimerais recommencer.",
          answers: ["できるものなら、やり直したい。", "できるものなら、やりなおしたい。"],
        },
        {
          fr: "Tant que je vis, je n'abandonne pas.",
          answers: ["生きている限り、あきらめない。", "いきているかぎり、あきらめない。"],
        },
        {
          fr: "Même si c'est vrai, je ne le crois pas.",
          answers: ["本当だとしても、信じない。", "ほんとうだとしても、しんじない。"],
        },
        {
          fr: "Même en se dépêchant, on ne sera pas à l'heure.",
          answers: ["急いだとしても、間に合わない。", "いそいだとしても、まにあわない。"],
        },
      ],
    },
  },
  {
    id: "n2-conseils",
    title: "Vérités et conseils : ものだ, ことだ, ことはない",
    minutes: 15,
    summary: "Énoncer une vérité générale ou un souvenir, donner un conseil direct, et rassurer (« pas la peine »).",
    sections: [
      {
        title: "C'est ainsi, et les souvenirs : ものだ",
        tip: "La forme du verbe change tout : 遊ぶ[ものだ] (c'est ce qu'on fait) et 遊んだ[ものだ] (je jouais souvent, autrefois).",
        formula:
          "Dictionnaire + [ものだ] (en général)　／　verbe en た + [ものだ] (souvenir)　／　+ [ものではない] (ça ne se fait pas)",
        paragraphs: [
          "[ものだ] énonce une **vérité générale** ou ce qui se fait : 時間がたつのは早い[ものだ]. Au négatif, un interdit social : そんな言い方をする[ものではない].",
          "Après la forme en た, il évoque un **souvenir** nostalgique : 子どものころ、よくこの公園で遊んだ[ものだ].",
        ],
        examples: [
          {
            ja: "時間がたつのは早い[ものだ]。",
            reading: "じかんがたつのははやい[ものだ]。",
            romaji: "Jikan ga tatsu no wa hayai [mono da].",
            fr: "Le temps passe vite, c'est ainsi.",
          },
          {
            ja: "子どものころ、よくこの公園で遊んだ[ものだ]。",
            reading: "こどものころ、よくこのこうえんであそんだ[ものだ]。",
            romaji: "Kodomo no koro, yoku kono kouen de asonda [mono da].",
            fr: "Enfant, je jouais souvent dans ce parc.",
          },
          {
            ja: "目上の人にそんな言い方をする[ものではない]。",
            reading: "めうえのひとにそんないいかたをする[ものではない]。",
            romaji: "Meue no hito ni sonna iikata o suru [mono de wa nai].",
            fr: "On ne parle pas comme ça à ses aînés.",
          },
        ],
      },
      {
        title: "Le mieux, c'est de : ことだ",
        formula: "Dictionnaire / ない + [ことだ]",
        paragraphs: [
          "[ことだ] donne un **conseil** direct, souvent d'une personne expérimentée : 上手になりたければ、毎日練習する[ことだ].",
          "C'est un conseil direct, souvent d'un aîné à un plus jeune. Avec un supérieur, on préfère ～たほうがいいと思います.",
        ],
        examples: [
          {
            ja: "合格したければ、毎日勉強する[ことだ]。",
            reading: "ごうかくしたければ、まいにちべんきょうする[ことだ]。",
            romaji: "Goukaku shitakereba, mainichi benkyou suru [koto da].",
            fr: "Si tu veux réussir, le mieux est d'étudier tous les jours.",
          },
          {
            ja: "風邪のときは、無理をしない[ことだ]。",
            reading: "かぜのときは、むりをしない[ことだ]。",
            romaji: "Kaze no toki wa, muri o shinai [koto da].",
            fr: "Quand on est enrhumé, le mieux est de ne pas forcer.",
          },
          {
            ja: "上手になりたいなら、たくさん話す[ことだ]。",
            reading: "じょうずになりたいなら、たくさんはなす[ことだ]。",
            romaji: "Jouzu ni naritai nara, takusan hanasu [koto da].",
            fr: "Si tu veux progresser, le mieux est de parler beaucoup.",
          },
        ],
        tip: "ことだ suit souvent une condition en ～たければ ou ～なら : 痩せたければ、甘い物を控えることだ.",
      },
      {
        title: "Pas la peine : ことはない",
        formula: "Dictionnaire + [ことはない]",
        paragraphs: [
          "[ことはない] : « **pas la peine** de », on rassure : 心配する[ことはない] (inutile de t'inquiéter).",
          "ことはない rassure : ce n'est pas nécessaire. Ne le confonds pas avec たことはない, qui parle d'une expérience jamais vécue.",
        ],
        examples: [
          {
            ja: "簡単な試験だから、心配する[ことはない]。",
            reading: "かんたんなしけんだから、しんぱいする[ことはない]。",
            romaji: "Kantan na shiken da kara, shinpai suru [koto wa nai].",
            fr: "C'est un examen facile : pas la peine de t'inquiéter.",
          },
          {
            ja: "君が謝る[ことはない]よ。",
            reading: "きみがあやまる[ことはない]よ。",
            romaji: "Kimi ga ayamaru [koto wa nai] yo.",
            fr: "Tu n'as pas à t'excuser.",
          },
          {
            ja: "まだ時間があるから、急ぐ[ことはない]。",
            reading: "まだじかんがあるから、いそぐ[ことはない]。",
            romaji: "Mada jikan ga aru kara, isogu [koto wa nai].",
            fr: "Il reste du temps, pas la peine de se presser.",
          },
        ],
        tip: "À l'oral, は tombe souvent : 気にすることないよ (ne t'en fais pas).",
      },
    ],
    vocabulary: [
      { ja: "目上", reading: "めうえ", fr: "supérieur, aîné" },
      { ja: "言い方", reading: "いいかた", fr: "façon de dire" },
      { ja: "簡単", reading: "かんたん", fr: "facile" },
      { ja: "無理", reading: "むり", fr: "excessif, impossible" },
      { ja: "常識", reading: "じょうしき", fr: "bon sens" },
      { ja: "昔", reading: "むかし", fr: "autrefois" },
      { ja: "心配", reading: "しんぱい", fr: "inquiétude" },
      { ja: "経験", reading: "けいけん", fr: "expérience" },
    ],
    keyPoints: [
      "Vérité générale : + [ものだ] ; souvenir : た + [ものだ] ; ça ne se fait pas : [ものではない].",
      "Conseil direct : + [ことだ].",
      "Pas la peine : dictionnaire + [ことはない].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Le temps passe vite (c'est ainsi).",
          answer: "時間がたつのは早いものだ。",
          wrong: ["時間がたつのは早いことだ。", "時間がたつのは早いものではない。", "時間がたつのは早くものだ。"],
        },
        {
          fr: "Enfant, je jouais souvent ici.",
          answer: "子どものころ、よくここで遊んだものだ。",
          wrong: [
            "子どものころ、よくここで遊ぶものだ。",
            "子どものころ、よくここで遊んだことだ。",
            "子どものころ、よくここで遊ぶことはない。",
          ],
        },
        {
          fr: "On ne parle pas comme ça aux aînés.",
          answer: "目上の人にそんな言い方をするものではない。",
          wrong: [
            "目上の人にそんな言い方をすることはない。",
            "目上の人にそんな言い方をしたものではない。",
            "目上の人にそんな言い方をするものはない。",
          ],
        },
        {
          fr: "Si tu veux réussir, étudie tous les jours (conseil).",
          answer: "合格したければ、毎日勉強することだ。",
          wrong: [
            "合格したければ、毎日勉強したことだ。",
            "合格したければ、毎日勉強することはない。",
            "合格したければ、毎日勉強するものではない。",
          ],
        },
        {
          fr: "Quand on est malade, le mieux est de ne pas forcer.",
          answer: "無理をしないことだ。",
          wrong: ["無理をしなかったことだ。", "無理をしないことはない。", "無理をしないのことだ。"],
        },
        {
          fr: "Pas la peine de t'inquiéter.",
          answer: "心配することはない。",
          wrong: ["心配したことはない。", "心配することだ。", "心配するものだ。"],
        },
        {
          fr: "Tu n'as pas à t'excuser.",
          answer: "君が謝ることはないよ。",
          wrong: ["君が謝ったことはないよ。", "君が謝ることだよ。", "君が謝るものだよ。"],
        },
        {
          fr: "Les gens changent (c'est ainsi).",
          answer: "人は変わるものだ。",
          wrong: ["人は変わることだ。", "人は変わったものではない。", "人は変わるのものだ。"],
        },
        {
          fr: "Pas la peine d'y aller.",
          answer: "行くことはない。",
          wrong: ["行ったことはない。", "行くものだ。", "行かないことはない。"],
        },
        {
          fr: "Autrefois, je lisais beaucoup.",
          answer: "昔はよく本を読んだものだ。",
          wrong: ["昔はよく本を読むことだ。", "昔はよく本を読んだことはない。", "昔はよく本を読んでものだ。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        {
          fr: "Pas la peine de t'inquiéter.",
          answers: [
            "心配することはない。",
            "しんぱいすることはない。",
            "心配することはないよ。",
            "しんぱいすることはないよ。",
          ],
        },
        {
          fr: "Enfant, je jouais souvent ici.",
          answers: ["子どものころ、よくここで遊んだものだ。", "こどものころ、よくここであそんだものだ。"],
        },
        {
          fr: "Le mieux est d'étudier tous les jours.",
          answers: ["毎日勉強することだ。", "まいにちべんきょうすることだ。"],
        },
        { fr: "Le temps passe vite.", answers: ["時間がたつのは早いものだ。", "じかんがたつのははやいものだ。"] },
        {
          fr: "Tu n'as pas à t'excuser.",
          answers: ["謝ることはない。", "あやまることはない。", "君が謝ることはない。", "きみがあやまることはない。"],
        },
        { fr: "Ça ne se fait pas.", answers: ["そんなことをするものではない。", "そんなことはするものではない。"] },
      ],
    },
  },
  {
    id: "n2-documents",
    title: "La langue des documents : に関して, に基づいて, をもとに, に沿って",
    minutes: 15,
    summary: "Les tournures des rapports, des annonces et des règlements.",
    sections: [
      {
        title: "Concernant : に関して",
        tip: "Devant un nom, on emploie [に関する] : 環境[に関する]本.",
        formula: "Nom + [に関して]　／　devant un nom : [に関する]",
        paragraphs: [
          "[に関して] = について en plus **formel**, le style des rapports et des annonces. Devant un nom : [に関する].",
          "Dans les mails de travail, この件に関して (au sujet de cette affaire) ouvre souvent une demande ou une réponse.",
        ],
        examples: [
          {
            ja: "この件[に関して]、ご意見をお聞かせください。",
            reading: "このけん[にかんして]、ごいけんをおきかせください。",
            romaji: "Kono ken [ni kanshite], goiken o okikase kudasai.",
            fr: "Merci de nous faire part de votre avis sur ce point.",
          },
          {
            ja: "環境問題[に関する]本を読んだ。",
            reading: "かんきょうもんだい[にかんする]ほんをよんだ。",
            romaji: "Kankyou mondai [ni kansuru] hon o yonda.",
            fr: "J'ai lu un livre sur les problèmes d'environnement.",
          },
          {
            ja: "新しい制度[に関して]、説明会を開きます。",
            reading: "あたらしいせいど[にかんして]、せつめいかいをひらきます。",
            romaji: "Atarashii seido [ni kanshite], setsumeikai o hirakimasu.",
            fr: "Nous organisons une réunion d'information concernant le nouveau système.",
          },
        ],
      },
      {
        title: "Sur la base de : に基づいて, をもとに",
        formula: "Nom + [に基づいて] (d'après, conformément à)　／　nom + [をもとに(して)] (à partir de)",
        paragraphs: [
          "[に基づいて] : en **respectant** une base solide (règles, données, faits) : 法律[に基づいて]判断する.",
          "[をもとに] : en **s'inspirant** d'une source pour créer autre chose : 実話[をもとに]した映画.",
        ],
        examples: [
          {
            ja: "法律[に基づいて]判断します。",
            reading: "ほうりつ[にもとづいて]はんだんします。",
            romaji: "Houritsu [ni motozuite] handan shimasu.",
            fr: "Nous jugerons conformément à la loi.",
          },
          {
            ja: "この映画は実話[をもとに]作られた。",
            reading: "このえいがはじつわ[をもとに]つくられた。",
            romaji: "Kono eiga wa jitsuwa [o moto ni] tsukurareta.",
            fr: "Ce film a été tiré d'une histoire vraie.",
          },
          {
            ja: "アンケートの結果[に基づいて]、商品を改良した。",
            reading: "アンケートのけっか[にもとづいて]、しょうひんをかいりょうした。",
            romaji: "Ankeeto no kekka [ni motozuite], shouhin o kairyou shita.",
            fr: "Nous avons amélioré le produit d'après les résultats du questionnaire.",
          },
        ],
        tip: "に基づいて = suivre fidèlement ; をもとに = partir de, puis créer.",
      },
      {
        title: "Le long de, en suivant : に沿って",
        tip: "Devant un nom, on dit [に沿った] : 希望[に沿った]プラン (un plan qui répond à vos souhaits).",
        formula: "Nom + [に沿って]",
        paragraphs: [
          "[に沿って] : « **le long de** » (川[に沿って]歩く), ou « en suivant » un plan, une demande : 計画[に沿って]進める.",
          "沿う veut dire « longer, suivre » : 川沿い (le long de la rivière) et 線路沿い (le long de la voie ferrée) sont très courants.",
        ],
        examples: [
          {
            ja: "川[に沿って]、桜の木が並んでいる。",
            reading: "かわ[にそって]、さくらのきがならんでいる。",
            romaji: "Kawa [ni sotte], sakura no ki ga narande iru.",
            fr: "Des cerisiers sont alignés le long de la rivière.",
          },
          {
            ja: "計画[に沿って]、作業を進めてください。",
            reading: "けいかく[にそって]、さぎょうをすすめてください。",
            romaji: "Keikaku [ni sotte], sagyou o susumete kudasai.",
            fr: "Avancez dans le travail en suivant le plan.",
          },
          {
            ja: "海岸[に沿って]、道が続いている。",
            reading: "かいがん[にそって]、みちがつづいている。",
            romaji: "Kaigan [ni sotte], michi ga tsuzuite iru.",
            fr: "La route longe la côte.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "意見", reading: "いけん", fr: "avis" },
      { ja: "環境", reading: "かんきょう", fr: "environnement" },
      { ja: "法律", reading: "ほうりつ", fr: "loi" },
      { ja: "作業", reading: "さぎょう", fr: "travail, tâche" },
      { ja: "計画", reading: "けいかく", fr: "plan, projet" },
      { ja: "並ぶ", reading: "ならぶ", fr: "être aligné" },
      { ja: "桜", reading: "さくら", fr: "cerisier" },
      { ja: "進める", reading: "すすめる", fr: "faire avancer" },
    ],
    keyPoints: [
      "Concernant (formel) : [に関して] ; devant un nom : [に関する].",
      "Conformément à : [に基づいて] ; à partir de : [をもとに].",
      "Le long de, en suivant : [に沿って].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Concernant ce point, donnez votre avis.",
          answer: "この件に関して、ご意見をください。",
          wrong: [
            "この件に関する、ご意見をください。",
            "この件に沿って、ご意見をください。",
            "この件にもとづく、ご意見をください。",
          ],
        },
        {
          fr: "Un livre sur l'environnement",
          answer: "環境に関する本",
          wrong: ["環境に関して本", "環境に基づく本", "環境に沿って本"],
        },
        {
          fr: "Nous jugerons selon la loi.",
          answer: "法律に基づいて判断します。",
          wrong: ["法律に関して判断します。", "法律に沿う判断します。", "法律を基づいて判断します。"],
        },
        {
          fr: "Un film tiré d'une histoire vraie",
          answer: "実話をもとにした映画",
          wrong: ["実話にもとにした映画", "実話に関した映画", "実話に沿って映画"],
        },
        {
          fr: "Des cerisiers le long de la rivière",
          answer: "川に沿って桜が並んでいる。",
          wrong: ["川に基づいて桜が並んでいる。", "川に関して桜が並んでいる。", "川をもとに桜が並んでいる。"],
        },
        {
          fr: "Avancez en suivant le plan.",
          answer: "計画に沿って進めてください。",
          wrong: ["計画に関して進めてください。", "計画をもとで進めてください。", "計画を沿って進めてください。"],
        },
        {
          fr: "Établir un plan d'après les résultats de l'enquête",
          answer: "調査結果に基づいて計画を立てる",
          wrong: ["調査結果に関する計画を立てる", "調査結果に沿う計画を立てて", "調査結果を基づいて計画を立てる"],
        },
        {
          fr: "Une question concernant le prix",
          answer: "値段に関する質問",
          wrong: ["値段に関して質問", "値段に基づく質問", "値段に沿う質問"],
        },
        {
          fr: "Un roman inspiré de sa propre expérience",
          answer: "自分の経験をもとにした小説",
          wrong: ["自分の経験にもとにした小説", "自分の経験に関した小説", "自分の経験をもとした小説"],
        },
        {
          fr: "Marcher le long de la mer",
          answer: "海に沿って歩く",
          wrong: ["海に関して歩く", "海をもとに歩く", "海に基づいて歩く"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "Concernant ce point", answers: ["この件に関して", "このけんにかんして"] },
        { fr: "Un livre sur l'environnement", answers: ["環境に関する本", "かんきょうにかんするほん"] },
        { fr: "Un film tiré d'une histoire vraie", answers: ["実話をもとにした映画", "じつわをもとにしたえいが"] },
        { fr: "Le long de la rivière", answers: ["川に沿って", "かわにそって"] },
        {
          fr: "Nous jugerons selon la loi.",
          answers: ["法律に基づいて判断します。", "ほうりつにもとづいてはんだんします。"],
        },
        { fr: "En suivant le plan", answers: ["計画に沿って", "けいかくにそって"] },
      ],
    },
  },
  {
    id: "n2-sentiments",
    title: "Sentiments forts : てたまらない, てしょうがない, ずにはいられない",
    minutes: 15,
    summary:
      "Dire qu'un sentiment est insupportable, qu'on ne peut pas s'empêcher de faire quelque chose, et ce qui s'impose malgré soi.",
    sections: [
      {
        title: "Insupportable : てたまらない, てしょうがない",
        formula: "Adjectif ou verbe en て + [たまらない] / [しょうがない]",
        paragraphs: [
          "[てたまらない] : un sentiment ou une sensation **insupportable** tant il est fort : 暑く[てたまらない].",
          "[てしょうがない] : même sens, plus familier (écrit : てしかたがない) : 眠く[てしょうがない].",
        ],
        examples: [
          {
            ja: "合格して、うれしく[てたまらない]。",
            reading: "ごうかくして、うれしく[てたまらない]。",
            romaji: "Goukaku shite, ureshiku[te tamaranai].",
            fr: "J'ai réussi, je suis fou·folle de joie.",
          },
          {
            ja: "昨日あまり寝ていないので、眠く[てしょうがない]。",
            reading: "きのうあまりねていないので、ねむく[てしょうがない]。",
            romaji: "Kinou amari nete inai node, nemuku[te shou ga nai].",
            fr: "Je n'ai presque pas dormi hier, je tombe de sommeil.",
          },
          {
            ja: "一人暮らしで、寂しく[てたまらない]。",
            reading: "ひとりぐらしで、さびしく[てたまらない]。",
            romaji: "Hitorigurashi de, sabishiku[te tamaranai].",
            fr: "Je vis seul et la solitude me pèse terriblement.",
          },
        ],
        tip: "Ces formes parlent de **tes** sentiments ; pour quelqu'un d'autre, ajoute ようだ ou らしい.",
      },
      {
        title: "Ne pas pouvoir s'empêcher : ずにはいられない",
        tip: "する devient [せずにはいられない], jamais しずにはいられない.",
        formula: "Verbe en ない sans ない + [ずにはいられない]　（する → [せずにはいられない]）",
        paragraphs: [
          "[ずにはいられない] : « je ne peux pas **m'empêcher** de » : その映画を見て、泣か[ずにはいられなかった].",
          "Version orale : ないではいられない.",
          "On ne peut pas retenir une réaction ou un sentiment. Le sujet est presque toujours le locuteur lui-même.",
        ],
        examples: [
          {
            ja: "あまりにおかしくて、笑わ[ずにはいられなかった]。",
            reading: "あまりにおかしくて、わらわ[ずにはいられなかった]。",
            romaji: "Amari ni okashikute, warawa[zu ni wa irarenakatta].",
            fr: "C'était si drôle que je n'ai pas pu m'empêcher de rire.",
          },
          {
            ja: "困っている人を見ると、助け[ずにはいられない]。",
            reading: "こまっているひとをみると、たすけ[ずにはいられない]。",
            romaji: "Komatte iru hito o miru to, tasuke[zu ni wa irarenai].",
            fr: "Quand je vois quelqu'un en difficulté, je ne peux pas m'empêcher de l'aider.",
          },
          {
            ja: "その話を聞いて、泣か[ずにはいられなかった]。",
            reading: "そのはなしをきいて、なか[ずにはいられなかった]。",
            romaji: "Sono hanashi o kiite, naka[zu ni wa irarenakatta].",
            fr: "En entendant cette histoire, je n'ai pas pu retenir mes larmes.",
          },
        ],
      },
      {
        title: "Malgré soi : てならない",
        tip: "[てならない] décrit un sentiment ou une sensation, jamais une action volontaire.",
        formula: "Verbe ou adjectif en て + [ならない]",
        paragraphs: [
          "[てならない] : un sentiment qui **s'impose** malgré soi, plutôt écrit : 将来が心配で[ならない], あの日のことが思い出されて[ならない].",
          "C'est plus écrit et plus fort que てたまらない. On l'emploie surtout avec des sentiments (心配, 残念) et avec 思える ou 気がする.",
        ],
        examples: [
          {
            ja: "息子の将来が心配で[ならない]。",
            reading: "むすこのしょうらいがしんぱいで[ならない]。",
            romaji: "Musuko no shourai ga shinpai de [naranai].",
            fr: "L'avenir de mon fils m'inquiète énormément.",
          },
          {
            ja: "あの日のことが思い出されて[ならない]。",
            reading: "あのひのことがおもいだされて[ならない]。",
            romaji: "Ano hi no koto ga omoidasarete [naranai].",
            fr: "Je ne peux m'empêcher de repenser à ce jour-là.",
          },
          {
            ja: "試験の結果が気になって[ならない]。",
            reading: "しけんのけっかがきになって[ならない]。",
            romaji: "Shiken no kekka ga ki ni natte [naranai].",
            fr: "Les résultats de l'examen me préoccupent énormément.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "将来", reading: "しょうらい", fr: "avenir" },
      { ja: "助ける", reading: "たすける", fr: "aider, sauver" },
      { ja: "困る", reading: "こまる", fr: "être embêté" },
      { ja: "感動", reading: "かんどう", fr: "émotion, être ému" },
      { ja: "思い出す", reading: "おもいだす", fr: "se souvenir" },
      { ja: "眠い", reading: "ねむい", fr: "avoir sommeil" },
      { ja: "嬉しい", reading: "うれしい", fr: "content" },
      { ja: "我慢", reading: "がまん", fr: "patience, se retenir" },
    ],
    keyPoints: [
      "Insupportable : て + [たまらない] / [しょうがない].",
      "Ne pas pouvoir s'empêcher : ない sans ない + [ずにはいられない] (する → [せずに]).",
      "Malgré soi (écrit) : て + [ならない].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Je suis fou·folle de joie.",
          answer: "うれしくてたまらない。",
          wrong: ["うれしいてたまらない。", "うれしくてたまる。", "うれしくでたまらない。"],
        },
        {
          fr: "Je tombe de sommeil.",
          answer: "眠くてしょうがない。",
          wrong: ["眠いてしょうがない。", "眠くてしょうがある。", "眠いくてしょうがない。"],
        },
        {
          fr: "Je n'ai pas pu m'empêcher de rire.",
          answer: "笑わずにはいられなかった。",
          wrong: ["笑いずにはいられなかった。", "笑わないずにはいられなかった。", "笑わずにはいなかった。"],
        },
        {
          fr: "Je ne peux pas m'empêcher d'aider.",
          answer: "助けずにはいられない。",
          wrong: ["助けないずにはいられない。", "助かずにはいられない。", "助けるずにはいられない。"],
        },
        {
          fr: "Je ne peux pas m'empêcher de le dire.",
          answer: "言わずにはいられない。",
          wrong: ["言いずにはいられない。", "言うずにはいられない。", "言わずではいられない。"],
        },
        {
          fr: "L'avenir de mon fils m'inquiète énormément.",
          answer: "将来が心配でならない。",
          wrong: ["将来が心配くてならない。", "将来が心配でなる。", "将来を心配でならない。"],
        },
        {
          fr: "Il fait une chaleur insupportable.",
          answer: "暑くてたまらない。",
          wrong: ["暑いでたまらない。", "暑くてたまります。", "暑くたまらない。"],
        },
        {
          fr: "Je ne peux pas m'empêcher d'en parler.",
          answer: "話さずにはいられない。",
          wrong: ["話しずにはいられない。", "話すずにはいられない。", "話さずにはいられる。"],
        },
        {
          fr: "Je ne peux pas m'empêcher de m'inquiéter.",
          answer: "心配せずにはいられない。",
          wrong: ["心配しずにはいられない。", "心配すずにはいられない。", "心配せずにいらない。"],
        },
        {
          fr: "J'ai terriblement envie de le voir.",
          answer: "会いたくてたまらない。",
          wrong: ["会いたいでたまらない。", "会いたくてたまった。", "会いたいてたまらない。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "Je suis fou·folle de joie.", answers: ["うれしくてたまらない。", "嬉しくてたまらない。"] },
        { fr: "Je tombe de sommeil.", answers: ["眠くてしょうがない。", "ねむくてしょうがない。"] },
        {
          fr: "Je n'ai pas pu m'empêcher de rire.",
          answers: ["笑わずにはいられなかった。", "わらわずにはいられなかった。"],
        },
        { fr: "J'ai terriblement envie de le voir.", answers: ["会いたくてたまらない。", "あいたくてたまらない。"] },
        { fr: "Il fait une chaleur insupportable.", answers: ["暑くてたまらない。", "あつくてたまらない。"] },
        {
          fr: "Je ne peux pas m'empêcher de m'inquiéter.",
          answers: ["心配せずにはいられない。", "しんぱいせずにはいられない。"],
        },
      ],
    },
    morePractice: {
      href: "/exercices/grammaire?point=n1-zu-ni-wa-irarenai",
      label: "Plus de phrases avec ～ずにはいられない",
    },
  },
  {
    id: "n2-bilan",
    title: "Bilan N2 : trois ans dans l'édition",
    minutes: 15,
    summary: "Un récit qui réutilise tout le cours N2, avec huit questions de compréhension, avant l'examen blanc.",
    sections: [
      {
        title: "Tu sais déjà lire ça",
        paragraphs: [
          "Ce récit reprend tout le cours : ものの, 末に, とはいえ, 反面, 一方だ, からすると, にすぎない, あまり, だけあって, ないことには, ずにはいられない… Touche un mot pour voir son sens, écoute le texte, puis réponds aux questions.",
          "Ensuite, l'**examen blanc N2** (palier) te dira si tu es prêt·e pour le JLPT N2.",
        ],
      },
    ],
    keyPoints: [
      "Tu as vu l'essentiel de la grammaire du JLPT N2 et ses 367 kanji.",
      "Dernière étape : l'examen blanc N2 pour vérifier ton niveau.",
    ],
    exercise: {
      kind: "reading",
      text: "私は大学を卒業したものの、なかなか就職が決まらなかった。三十社以上受けた末に、ようやく東京の出版社に入ることができた。小さい会社とはいえ、仕事の内容は面白い。編集の仕事は楽しい反面、締め切り前は忙しくなる一方だ。先輩からすると、締め切りを守るのは当然のことにすぎないらしい。入社したばかりのころは、緊張のあまり電話に出られなかったものだ。でも今では、さすが三年目だけあって、たいていの仕事は一人でできる。来年は大きな企画を任される予定だ。不安でならないが、やってみないことには何も始まらない。せっかくのチャンスだから、挑戦せずにはいられない。",
      translation:
        "J'ai certes fini l'université, mais j'ai eu beaucoup de mal à trouver un emploi. Après avoir postulé dans plus de trente entreprises, j'ai enfin pu entrer dans une maison d'édition à Tokyo. C'est une petite entreprise, mais le travail est intéressant. L'édition est un métier agréable, mais avant les dates limites, la charge ne cesse d'augmenter. Pour mon aîné, respecter les délais n'est rien de plus que normal. Quand je venais d'arriver, j'étais si nerveux que je n'osais pas répondre au téléphone. Mais aujourd'hui, troisième année oblige, je fais la plupart des tâches seul. L'an prochain, on doit me confier un grand projet. Ça m'inquiète énormément, mais tant qu'on n'essaie pas, rien ne commence. C'est une belle occasion : je ne peux pas m'empêcher de relever le défi.",
      questions: [
        {
          fr: "Qu'est-ce qui a été difficile après l'université ?",
          answer: "Trouver un emploi",
          wrong: ["Obtenir son diplôme", "Déménager à Tokyo", "Apprendre l'anglais"],
        },
        {
          fr: "Où travaille l'auteur ?",
          answer: "Dans une petite maison d'édition à Tokyo",
          wrong: ["Dans une grande banque", "Dans une école", "Dans un journal à Osaka"],
        },
        {
          fr: "Dans combien d'entreprises a-t-il postulé ?",
          answer: "Plus de trente",
          wrong: ["Une dizaine", "Trois", "Cent"],
        },
        {
          fr: "Que se passe-t-il avant les dates limites ?",
          answer: "Le travail ne cesse d'augmenter.",
          wrong: ["Il prend des congés.", "Le travail diminue.", "Il travaille chez lui."],
        },
        {
          fr: "Selon son aîné, respecter les délais…",
          answer: "n'est rien de plus que normal.",
          wrong: ["est très difficile.", "n'est pas important.", "est le travail du chef."],
        },
        {
          fr: "Que lui arrivait-il au début ?",
          answer: "Il était trop nerveux pour répondre au téléphone.",
          wrong: ["Il arrivait toujours en retard.", "Il se perdait dans Tokyo.", "Il dormait au bureau."],
        },
        {
          fr: "Que doit-on lui confier l'an prochain ?",
          answer: "Un grand projet",
          wrong: ["Une nouvelle équipe", "Un poste à l'étranger", "Un livre à écrire seul"],
        },
        {
          fr: "Que ressent-il face à ce défi ?",
          answer: "Il est inquiet, mais ne peut pas s'empêcher de le relever.",
          wrong: ["Il préfère refuser.", "Il est indifférent.", "Il veut changer d'entreprise."],
        },
      ],
    },
    goal: 6,
  },
];
