import type { Lesson } from "@/lib/course/lessons";

// Cours N1, partie 4 « La langue formelle » : に即して / をもって /
// に照らして, べく / んがため / ゆえに, に値する / に足る / には及ばない,
// とあって / とあれば / ともなく, puis un bilan au style journalistique.
export const N1_FORMEL_LESSONS: Omit<Lesson, "number" | "kanji">[] = [
  {
    id: "n1-reference",
    title: "Selon, par : に即して, をもって, に照らして",
    minutes: 15,
    summary:
      "Se conformer à une réalité, le « par » et le « en ce jour » des annonces officielles, et juger à la lumière d'une référence.",
    sections: [
      {
        title: "En se conformant à : に即して",
        tip: "Devant un nom, on emploie [に即した] : 事実[に即した]報告.",
        formula: "Nom + [に即して]　／　devant un nom : [に即した]",
        paragraphs: [
          "[に即して] : en se **conformant** à une réalité ou à une règle : 現状[に即して]計画を見直す.",
          "On ajuste une action ou un jugement à une réalité concrète : la situation, les faits, la loi.",
        ],
        examples: [
          {
            ja: "現状[に即して]、計画を見直す必要がある。",
            reading: "げんじょう[にそくして]、けいかくをみなおすひつようがある。",
            romaji: "Genjou [ni sokushite], keikaku o minaosu hitsuyou ga aru.",
            fr: "Il faut revoir le plan en fonction de la situation actuelle.",
          },
          {
            ja: "事実[に即した]報告をしてください。",
            reading: "じじつ[にそくした]ほうこくをしてください。",
            romaji: "Jijitsu [ni sokushita] houkoku o shite kudasai.",
            fr: "Faites un rapport fidèle aux faits.",
          },
          {
            ja: "法律[に即して]、公平に判断する。",
            reading: "ほうりつ[にそくして]、こうへいにはんだんする。",
            romaji: "Houritsu [ni sokushite], kouhei ni handan suru.",
            fr: "Nous jugerons de manière équitable, conformément à la loi.",
          },
        ],
      },
      {
        title: "Par, en ce jour : をもって",
        tip: "Avec une date, [をもって] annonce une fin officielle : trop solennel pour la vie de tous les jours.",
        formula: "Nom + [をもって] (au moyen de ; à la date de)",
        paragraphs: [
          "[をもって] : « au **moyen** de » (書面[をもって]通知する) ou, avec une date, « en ce jour » : 本日[をもって]閉店いたします.",
          "Très formel : annonces officielles, cérémonies.",
        ],
        examples: [
          {
            ja: "本日[をもって]、閉店いたします。",
            reading: "ほんじつ[をもって]、へいてんいたします。",
            romaji: "Honjitsu [o motte], heiten itashimasu.",
            fr: "Le magasin ferme définitivement ce jour.",
          },
          {
            ja: "結果は書面[をもって]お知らせします。",
            reading: "けっかはしょめん[をもって]おしらせします。",
            romaji: "Kekka wa shomen [o motte] oshirase shimasu.",
            fr: "Les résultats vous seront communiqués par écrit.",
          },
          {
            ja: "三月三十一日[をもって]、退職いたします。",
            reading: "さんがつさんじゅういちにち[をもって]、たいしょくいたします。",
            romaji: "Sangatsu sanjuuichinichi [o motte], taishoku itashimasu.",
            fr: "Je quitterai mes fonctions le 31 mars.",
          },
        ],
      },
      {
        title: "À la lumière de : に照らして",
        tip: "[に照らして] suit une référence (règle, loi, expérience), jamais une personne.",
        formula: "Nom (règle, expérience) + [に照らして]",
        paragraphs: [
          "[に照らして] : « à la lumière de », on **compare** avec une référence : 規則[に照らして]判断する.",
          "Devant un nom, on dit に照らした : 法律に照らした判断 (un jugement conforme à la loi).",
        ],
        examples: [
          {
            ja: "過去の例[に照らして]、慎重に判断した。",
            reading: "かこのれい[にてらして]、しんちょうにはんだんした。",
            romaji: "Kako no rei [ni terashite], shinchou ni handan shita.",
            fr: "Nous avons jugé avec prudence, à la lumière des cas passés.",
          },
          {
            ja: "規則[に照らして]、処分を決める。",
            reading: "きそく[にてらして]、しょぶんをきめる。",
            romaji: "Kisoku [ni terashite], shobun o kimeru.",
            fr: "La sanction sera décidée conformément au règlement.",
          },
          {
            ja: "自分の経験[に照らして]、アドバイスをした。",
            reading: "じぶんのけいけん[にてらして]、アドバイスをした。",
            romaji: "Jibun no keiken [ni terashite], adobaisu o shita.",
            fr: "J'ai donné des conseils à la lumière de ma propre expérience.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "現状", reading: "げんじょう", fr: "situation actuelle" },
      { ja: "見直す", reading: "みなおす", fr: "revoir, réexaminer" },
      { ja: "書面", reading: "しょめん", fr: "écrit, document" },
      { ja: "過去", reading: "かこ", fr: "passé" },
      { ja: "慎重", reading: "しんちょう", fr: "prudent" },
      { ja: "処分", reading: "しょぶん", fr: "sanction, élimination" },
      { ja: "政策", reading: "せいさく", fr: "politique (mesures)" },
      { ja: "本日", reading: "ほんじつ", fr: "aujourd'hui (formel)" },
    ],
    keyPoints: [
      "En se conformant à : [に即して] ; devant un nom : [に即した].",
      "Au moyen de, en ce jour (formel) : [をもって].",
      "À la lumière de : [に照らして].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Revoir le plan selon la situation actuelle",
          answer: "現状に即して計画を見直す",
          wrong: ["現状をもって計画を見直す", "現状に照らしてて計画を見直す", "現状をよそに計画を見直す"],
        },
        {
          fr: "Un rapport fidèle aux faits",
          answer: "事実に即した報告",
          wrong: ["事実に即して報告", "事実をもった報告", "事実をよそにした報告"],
        },
        {
          fr: "Le magasin ferme ce jour.",
          answer: "本日をもって閉店いたします。",
          wrong: ["本日に即して閉店いたします。", "本日にもって閉店いたします。", "本日をもってに閉店いたします。"],
        },
        {
          fr: "Les résultats seront communiqués par écrit.",
          answer: "書面をもってお知らせします。",
          wrong: ["書面に照らしてお知らせします。", "書面にもってお知らせします。", "書面に即してお知らせします。"],
        },
        {
          fr: "À la lumière des cas passés",
          answer: "過去の例に照らして",
          wrong: ["過去の例をもって照らして", "過去の例に照らせて", "過去の例をよそに"],
        },
        {
          fr: "Décider selon le règlement",
          answer: "規則に照らして決める",
          wrong: ["規則に照らした決める", "規則をもってて決める", "規則をよそに決める"],
        },
        {
          fr: "Une politique adaptée à la réalité",
          answer: "現実に即した政策",
          wrong: ["現実に即して政策", "現実をもった政策", "現実をよそにした政策"],
        },
        {
          fr: "Avec ceci, la réunion s'achève.",
          answer: "これをもって、会を終わります。",
          wrong: [
            "これに即して、会を終わります。",
            "これにもって、会を終わります。",
            "これをもってで、会を終わります。",
          ],
        },
        {
          fr: "À la lumière de mon expérience, c'est dangereux.",
          answer: "経験に照らして、危険だと思う。",
          wrong: ["経験に照らした、危険だと思う。", "経験にもって、危険だと思う。", "経験をよそに、危険だと思う。"],
        },
        {
          fr: "Agir en fonction des circonstances",
          answer: "状況に即して行動する",
          wrong: ["状況をもって行動する", "状況に即した行動する", "状況をよそに行動する"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "Selon la situation actuelle", answers: ["現状に即して", "げんじょうにそくして"] },
        {
          fr: "Le magasin ferme ce jour.",
          answers: ["本日をもって閉店いたします。", "ほんじつをもってへいてんいたします。"],
        },
        { fr: "Par écrit", answers: ["書面をもって", "しょめんをもって"] },
        { fr: "À la lumière des cas passés", answers: ["過去の例に照らして", "かこのれいにてらして"] },
        { fr: "Un rapport fidèle aux faits", answers: ["事実に即した報告", "じじつにそくしたほうこく"] },
        {
          fr: "Avec ceci, la réunion s'achève.",
          answers: ["これをもって会を終わります。", "これをもってかいをおわります。"],
        },
      ],
    },
    morePractice: { href: "/exercices/grammaire?point=n1-ni-sokushite", label: "Plus de phrases avec ～に即して" },
  },
  {
    id: "n1-but-cause",
    title: "But et cause soutenus : べく, んがため, ゆえに",
    minutes: 15,
    summary: "« Afin de » à l'écrit, « dans le seul but de », et « en raison de » en style littéraire.",
    sections: [
      {
        title: "Afin de : べく",
        formula: "Dictionnaire + [べく]　（する → [すべく]）",
        paragraphs: [
          "[べく] : « **afin de** », écrit et soutenu, pour un but volontaire : 夢を実現す[べく]、努力を続ける.",
          "C'est un but écrit et formel. Après する, on dit すべく (ou するべく).",
        ],
        examples: [
          {
            ja: "夢を実現す[べく]、毎日努力している。",
            reading: "ゆめをじつげんす[べく]、まいにちどりょくしている。",
            romaji: "Yume o jitsugen su[beku], mainichi doryoku shite iru.",
            fr: "Afin de réaliser son rêve, il fait des efforts chaque jour.",
          },
          {
            ja: "真相を明らかにす[べく]、調査が始まった。",
            reading: "しんそうをあきらかにす[べく]、ちょうさがはじまった。",
            romaji: "Shinsou o akiraka ni su[beku], chousa ga hajimatta.",
            fr: "Une enquête a été ouverte afin de faire la lumière sur la vérité.",
          },
          {
            ja: "新しい市場を開拓す[べく]、海外に支社を作った。",
            reading: "あたらしいしじょうをかいたくす[べく]、かいがいにししゃをつくった。",
            romaji: "Atarashii shijou o kaitaku su[beku], kaigai ni shisha o tsukutta.",
            fr: "Afin de conquérir de nouveaux marchés, l'entreprise a ouvert une filiale à l'étranger.",
          },
        ],
        tip: "する donne [すべく] (plus courant que するべく).",
      },
      {
        title: "Dans le seul but de : んがため",
        tip: "する devient [せんがため], jamais しんがため.",
        formula: "Verbe en ない sans ない + [んがため(に)]　（する → [せんがため]）",
        paragraphs: [
          "[んがため] : « dans le seul but de », très écrit et fort, pour un but qu'on veut atteindre **à tout prix** : 勝た[んがため]、手段を選ばない.",
          "C'est très littéraire. Le but est poursuivi avec acharnement, parfois sans regarder aux moyens.",
        ],
        examples: [
          {
            ja: "勝た[んがため]に、彼は手段を選ばなかった。",
            reading: "かた[んがため]に、かれはしゅだんをえらばなかった。",
            romaji: "Kata[n ga tame] ni, kare wa shudan o erabanakatta.",
            fr: "Pour gagner à tout prix, il n'a reculé devant aucun moyen.",
          },
          {
            ja: "生き[んがため]、彼らは懸命に働いた。",
            reading: "いき[んがため]、かれらはけんめいにはたらいた。",
            romaji: "Iki[n ga tame], karera wa kenmei ni hataraita.",
            fr: "Pour survivre, ils ont travaillé de toutes leurs forces.",
          },
          {
            ja: "自分の意見を通さ[んがため]に、彼はうそまでついた。",
            reading: "じぶんのいけんをとおさ[んがため]に、かれはうそまでついた。",
            romaji: "Jibun no iken o toosa[n ga tame] ni, kare wa uso made tsuita.",
            fr: "Pour imposer son avis à tout prix, il est allé jusqu'à mentir.",
          },
        ],
      },
      {
        title: "En raison de : ゆえ(に)",
        tip: "Devant un nom, on dit [ゆえの] : 若さ[ゆえの]過ち. Après un verbe, souvent [がゆえに].",
        formula: "Nom (の) / forme familière + [ゆえ(に)]",
        paragraphs: [
          "[ゆえに] : « en raison de », style écrit ou littéraire : 若さ[ゆえ]の過ち (une erreur de jeunesse).",
          "Après un verbe, on ajoute souvent が : 正直であるがゆえに (justement parce qu'il est honnête).",
        ],
        examples: [
          {
            ja: "若さ[ゆえ]の過ちだった。",
            reading: "わかさ[ゆえ]のあやまちだった。",
            romaji: "Wakasa [yue] no ayamachi datta.",
            fr: "C'était une erreur de jeunesse.",
          },
          {
            ja: "資金不足の[ゆえに]、計画は中止された。",
            reading: "しきんぶそくの[ゆえに]、けいかくはちゅうしされた。",
            romaji: "Shikin busoku no [yue ni], keikaku wa chuushi sareta.",
            fr: "En raison d'un manque de fonds, le projet a été abandonné.",
          },
          {
            ja: "彼は正直である[がゆえに]、損をすることが多い。",
            reading: "かれはしょうじきである[がゆえに]、そんをすることがおおい。",
            romaji: "Kare wa shoujiki de aru [ga yue ni], son o suru koto ga ooi.",
            fr: "C'est justement parce qu'il est honnête qu'il est souvent perdant.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "実現", reading: "じつげん", fr: "réalisation" },
      { ja: "真相", reading: "しんそう", fr: "vérité (des faits)" },
      { ja: "手段", reading: "しゅだん", fr: "moyen" },
      { ja: "懸命", reading: "けんめい", fr: "acharné, de toutes ses forces" },
      { ja: "過ち", reading: "あやまち", fr: "faute, erreur" },
      { ja: "資金", reading: "しきん", fr: "fonds" },
      { ja: "解決", reading: "かいけつ", fr: "résolution" },
      { ja: "資格", reading: "しかく", fr: "qualification, diplôme" },
    ],
    keyPoints: [
      "Afin de (écrit) : dictionnaire + [べく] (する → [すべく]).",
      "Dans le seul but de : ない sans ない + [んがため].",
      "En raison de (littéraire) : + [ゆえ(に)].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Afin de réaliser son rêve",
          answer: "夢を実現すべく",
          wrong: ["夢を実現するべくて", "夢を実現しべく", "夢を実現すべからず"],
        },
        {
          fr: "Une enquête a été ouverte pour faire la lumière.",
          answer: "真相を明らかにすべく、調査が始まった。",
          wrong: [
            "真相を明らかにしたべく、調査が始まった。",
            "真相を明らかにすべき、調査が始まった。",
            "真相を明らかにすべくて、調査が始まった。",
          ],
        },
        {
          fr: "Pour gagner à tout prix",
          answer: "勝たんがため",
          wrong: ["勝つんがため", "勝ちんがため", "勝たないがため"],
        },
        {
          fr: "Pour survivre, ils ont travaillé dur.",
          answer: "生きんがため、懸命に働いた。",
          wrong: ["生きるんがため、懸命に働いた。", "生かんがため、懸命に働いた。", "生きんがためで、懸命に働いた。"],
        },
        {
          fr: "Une erreur de jeunesse",
          answer: "若さゆえの過ち",
          wrong: ["若さゆえ過ち", "若さのゆえ過ち", "若さゆえに過ち"],
        },
        {
          fr: "En raison du manque de fonds, le projet a été abandonné.",
          answer: "資金不足のゆえに、中止された。",
          wrong: ["資金不足にゆえに、中止された。", "資金不足ゆえで、中止された。", "資金不足のゆえで、中止された。"],
        },
        {
          fr: "Afin d'obtenir le diplôme, il étudie.",
          answer: "資格を取るべく、勉強している。",
          wrong: [
            "資格を取ったべく、勉強している。",
            "資格を取りべく、勉強している。",
            "資格を取れべく、勉強している。",
          ],
        },
        {
          fr: "Pour vendre à tout prix, il a menti.",
          answer: "売らんがため、うそをついた。",
          wrong: ["売るんがため、うそをついた。", "売りんがため、うそをついた。", "売らないがため、うそをついた。"],
        },
        {
          fr: "En raison de sa pauvreté, il n'a pas pu poursuivre ses études.",
          answer: "貧しさゆえに、進学できなかった。",
          wrong: [
            "貧しさにゆえに、進学できなかった。",
            "貧しいさゆえに、進学できなかった。",
            "貧しさゆえが、進学できなかった。",
          ],
        },
        {
          fr: "Afin de résoudre le problème, ils se sont réunis.",
          answer: "問題を解決すべく、集まった。",
          wrong: ["問題を解決しべく、集まった。", "問題を解決すべき、集まった。", "問題を解決すべくて、集まった。"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "Afin de réaliser son rêve", answers: ["夢を実現すべく", "ゆめをじつげんすべく"] },
        { fr: "Une erreur de jeunesse", answers: ["若さゆえの過ち", "わかさゆえのあやまち"] },
        {
          fr: "Pour gagner à tout prix",
          answers: ["勝たんがため", "かたんがため", "勝たんがために", "かたんがために"],
        },
        { fr: "Afin de résoudre le problème", answers: ["問題を解決すべく", "もんだいをかいけつすべく"] },
        {
          fr: "En raison du manque de fonds",
          answers: ["資金不足のゆえに", "しきんぶそくのゆえに", "資金不足ゆえに", "しきんぶそくゆえに"],
        },
        { fr: "Pour survivre", answers: ["生きんがため", "いきんがため"] },
      ],
    },
  },
  {
    id: "n1-valeur",
    title: "Valoir la peine ou non : に値する, に足る, には及ばない",
    minutes: 15,
    summary: "Dire qu'une chose mérite quelque chose, qu'elle est digne ou insignifiante, et décliner poliment.",
    sections: [
      {
        title: "Mériter : に値する",
        tip: "Au négatif, [に値しない] est courant : 検討[に値しない] (ça ne vaut pas la peine d'être étudié).",
        formula: "Nom / dictionnaire + [に値する]",
        paragraphs: [
          "[に値する] : « **mériter** », être digne de : 称賛[に値する] (mériter des éloges).",
          "Le nom qui précède désigne souvent un jugement : 称賛, 注目, 検討, 一読.",
        ],
        examples: [
          {
            ja: "彼の勇気は称賛[に値する]。",
            reading: "かれのゆうきはしょうさん[にあたいする]。",
            romaji: "Kare no yuuki wa shousan [ni atai suru].",
            fr: "Son courage mérite des éloges.",
          },
          {
            ja: "この本は一読[に値する]。",
            reading: "このほんはいちどく[にあたいする]。",
            romaji: "Kono hon wa ichidoku [ni atai suru].",
            fr: "Ce livre mérite d'être lu.",
          },
          {
            ja: "彼の意見は検討する[に値する]。",
            reading: "かれのいけんはけんとうする[にあたいする]。",
            romaji: "Kare no iken wa kentou suru [ni atai suru].",
            fr: "Son avis mérite d'être examiné.",
          },
        ],
      },
      {
        title: "Digne de, insignifiant : に足る, に足らない",
        tip: "取るに足らない est une expression figée : on ne change pas le verbe.",
        formula: "Dictionnaire / nom + [に足る]　／　取る[に足らない] (insignifiant)",
        paragraphs: [
          "[に足る] : « suffisamment digne de » : 信頼する[に足る]人物. Au négatif, 取る[に足らない] : insignifiant.",
          "取るに足らない veut dire « insignifiant », sans rapport avec le sens de « prendre ».",
        ],
        examples: [
          {
            ja: "彼は信頼する[に足る]人物だ。",
            reading: "かれはしんらいする[にたる]じんぶつだ。",
            romaji: "Kare wa shinrai suru [ni taru] jinbutsu da.",
            fr: "C'est quelqu'un de digne de confiance.",
          },
          {
            ja: "そんな取る[に足らない]ことで悩むな。",
            reading: "そんなとる[にたらない]ことでなやむな。",
            romaji: "Sonna toru [ni taranai] koto de nayamu na.",
            fr: "Ne te tracasse pas pour une chose aussi insignifiante.",
          },
          {
            ja: "この資料は信じる[に足る]ものだ。",
            reading: "このしりょうはしんじる[にたる]ものだ。",
            romaji: "Kono shiryou wa shinjiru [ni taru] mono da.",
            fr: "Ce document est digne de foi.",
          },
        ],
      },
      {
        title: "Pas la peine, ne pas égaler : には及ばない",
        tip: "Pour décliner poliment, on emploie la forme polie [には及びません].",
        formula: "Dictionnaire / nom + [には及ばない]",
        paragraphs: [
          "[には及ばない] : « **pas besoin de** », formule polie pour décliner : わざわざ来る[には及びません].",
          "Aussi « ne pas égaler » : 料理では母[には及ばない].",
          "Pour décliner poliment une attention, c'est une formule élégante : お気遣いには及びません.",
        ],
        examples: [
          {
            ja: "わざわざお越しいただく[には及びません]。",
            reading: "わざわざおこしいただく[にはおよびません]。",
            romaji: "Wazawaza okoshi itadaku [ni wa oyobimasen].",
            fr: "Inutile de vous déplacer spécialement.",
          },
          {
            ja: "料理の腕では、母[には及ばない]。",
            reading: "りょうりのうでは、はは[にはおよばない]。",
            romaji: "Ryouri no ude de wa, haha [ni wa oyobanai].",
            fr: "En cuisine, je n'arrive pas à la cheville de ma mère.",
          },
          {
            ja: "この程度のけがなら、心配する[には及びません]。",
            reading: "このていどのけがなら、しんぱいする[にはおよびません]。",
            romaji: "Kono teido no kega nara, shinpai suru [ni wa oyobimasen].",
            fr: "Pour une blessure aussi légère, inutile de vous inquiéter.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "評価", reading: "ひょうか", fr: "évaluation, estime" },
      { ja: "勇気", reading: "ゆうき", fr: "courage" },
      { ja: "信頼", reading: "しんらい", fr: "confiance" },
      { ja: "人物", reading: "じんぶつ", fr: "personnage, personne" },
      { ja: "腕", reading: "うで", fr: "bras, habileté" },
      { ja: "価値", reading: "かち", fr: "valeur" },
      { ja: "注目", reading: "ちゅうもく", fr: "attention, remarque" },
      { ja: "提案", reading: "ていあん", fr: "proposition" },
    ],
    keyPoints: [
      "Mériter : + [に値する].",
      "Digne de : + [に足る] ; insignifiant : 取る[に足らない].",
      "Pas la peine (poli), ne pas égaler : + [には及ばない].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Son courage mérite des éloges.",
          answer: "勇気は称賛に値する。",
          wrong: ["勇気は称賛に足らない。", "勇気は称賛に値しる。", "勇気は称賛には及ばない。"],
        },
        {
          fr: "Ce livre mérite d'être lu.",
          answer: "この本は一読に値する。",
          wrong: ["この本は一読には及ばない。", "この本は一読を値する。", "この本は一読に足らない。"],
        },
        {
          fr: "Une personne digne de confiance",
          answer: "信頼するに足る人物",
          wrong: ["信頼するに値しない人物", "信頼したに足る人物", "信頼するには及ばない人物"],
        },
        {
          fr: "Une chose insignifiante",
          answer: "取るに足らないこと",
          wrong: ["取るに足るないこと", "取るに値すること", "取るに足ること"],
        },
        {
          fr: "Inutile de vous déplacer.",
          answer: "お越しいただくには及びません。",
          wrong: ["お越しいただくに値しません。", "お越しいただくには及びます。", "お越しいただくに足りません。"],
        },
        {
          fr: "Je n'arrive pas à la cheville de ma mère.",
          answer: "母には及ばない。",
          wrong: ["母には及ぶ。", "母に値しない。", "母に足らない。"],
        },
        {
          fr: "Une proposition qui mérite réflexion",
          answer: "検討に値する提案",
          wrong: ["検討に及ぶ提案", "検討を値する提案", "検討に足らない提案"],
        },
        {
          fr: "Un problème insignifiant",
          answer: "取るに足らない問題",
          wrong: ["取るに足るない問題", "取るに及ばない問題", "取るに足る問題"],
        },
        {
          fr: "Pas besoin de me remercier.",
          answer: "お礼には及びません。",
          wrong: ["お礼に値しません。", "お礼には及びます。", "お礼に足りません。"],
        },
        {
          fr: "Un résultat qui mérite l'attention",
          answer: "注目に値する結果",
          wrong: ["注目に足らない結果", "注目を値する結果", "注目には及ばない結果"],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        { fr: "Ce livre mérite d'être lu.", answers: ["この本は一読に値する。", "このほんはいちどくにあたいする。"] },
        { fr: "Une personne digne de confiance", answers: ["信頼するに足る人物", "しんらいするにたるじんぶつ"] },
        { fr: "Une chose insignifiante", answers: ["取るに足らないこと", "とるにたらないこと"] },
        {
          fr: "Inutile de vous déplacer.",
          answers: ["お越しいただくには及びません。", "おこしいただくにはおよびません。"],
        },
        { fr: "Son courage mérite des éloges.", answers: ["勇気は称賛に値する。", "ゆうきはしょうさんにあたいする。"] },
        { fr: "Pas besoin de me remercier.", answers: ["お礼には及びません。", "おれいにはおよびません。"] },
      ],
    },
  },
  {
    id: "n1-situations",
    title: "Situations particulières : とあって, とあれば, ともなく",
    minutes: 15,
    summary: "Expliquer par une situation spéciale, « s'il s'agit de… », et faire une chose sans y penser.",
    sections: [
      {
        title: "Situation spéciale oblige : とあって",
        tip: "[とあって] explique ce qu'on observe chez les autres, pas sa propre décision.",
        formula: "Forme familière / nom + [とあって]",
        paragraphs: [
          "[とあって] : une situation **spéciale** explique ce qu'on observe, le style des reportages : 連休[とあって]、観光地は大混雑だ.",
          "Les circonstances citées sont souvent saisonnières ou exceptionnelles : 連休, 年末, セール, 初日.",
        ],
        examples: [
          {
            ja: "三連休[とあって]、空港は旅行客でいっぱいだ。",
            reading: "さんれんきゅう[とあって]、くうこうはりょこうきゃくでいっぱいだ。",
            romaji: "Sanrenkyuu [to atte], kuukou wa ryokoukyaku de ippai da.",
            fr: "Week-end de trois jours oblige, l'aéroport est rempli de voyageurs.",
          },
          {
            ja: "人気歌手が来る[とあって]、会場は若者で埋まった。",
            reading: "にんきかしゅがくる[とあって]、かいじょうはわかものでうまった。",
            romaji: "Ninki kashu ga kuru [to atte], kaijou wa wakamono de umatta.",
            fr: "Comme une chanteuse populaire venait, la salle s'est remplie de jeunes.",
          },
          {
            ja: "初雪[とあって]、子どもたちは大喜びだ。",
            reading: "はつゆき[とあって]、こどもたちはおおよろこびだ。",
            romaji: "Hatsuyuki [to atte], kodomotachi wa ooyorokobi da.",
            fr: "Première neige oblige, les enfants sont fous de joie.",
          },
        ],
      },
      {
        title: "S'il s'agit de : とあれば",
        tip: "La suite exprime une forte détermination (je ferais tout), pas un simple fait.",
        formula: "Forme familière / nom + [とあれば]",
        paragraphs: [
          "[とあれば] : « s'il s'agit de… (alors je ferais tout) » : 子どものため[とあれば]、何でもする.",
          "La suite exprime une forte détermination : pour cette raison-là, on est prêt à tout.",
        ],
        examples: [
          {
            ja: "家族のため[とあれば]、どんな苦労もいとわない。",
            reading: "かぞくのため[とあれば]、どんなくろうもいとわない。",
            romaji: "Kazoku no tame [to areba], donna kurou mo itowanai.",
            fr: "S'il s'agit de ma famille, je ne recule devant aucune peine.",
          },
          {
            ja: "必要[とあれば]、明日でも伺います。",
            reading: "ひつよう[とあれば]、あしたでもうかがいます。",
            romaji: "Hitsuyou [to areba], ashita demo ukagaimasu.",
            fr: "S'il le faut, je passerai même demain.",
          },
          {
            ja: "君の頼み[とあれば]、断れない。",
            reading: "きみのたのみ[とあれば]、ことわれない。",
            romaji: "Kimi no tanomi [to areba], kotowarenai.",
            fr: "Si c'est toi qui me le demandes, je ne peux pas refuser.",
          },
        ],
      },
      {
        title: "Sans y penser : ともなく",
        tip: "Avec un verbe, on reprend souvent le même verbe ou un proche : 見る[ともなく]見ていた.",
        formula: "Verbe + [ともなく]　／　interrogatif + [ともなく]",
        paragraphs: [
          "[ともなく] : faire quelque chose **sans y penser**, sans intention : 見る[ともなく]テレビを見ていた.",
          "Avec un interrogatif : どこから[ともなく] (de nulle part, on ne sait d'où).",
        ],
        examples: [
          {
            ja: "見る[ともなく]、窓の外を眺めていた。",
            reading: "みる[ともなく]、まどのそとをながめていた。",
            romaji: "Miru [to mo naku], mado no soto o nagamete ita.",
            fr: "Je regardais distraitement par la fenêtre.",
          },
          {
            ja: "どこから[ともなく]、いい匂いがしてきた。",
            reading: "どこから[ともなく]、いいにおいがしてきた。",
            romaji: "Doko kara [to mo naku], ii nioi ga shite kita.",
            fr: "Une bonne odeur est arrivée de nulle part.",
          },
          {
            ja: "聞く[ともなく]、隣の人の話を聞いていた。",
            reading: "きく[ともなく]、となりのひとのはなしをきいていた。",
            romaji: "Kiku [to mo naku], tonari no hito no hanashi o kiite ita.",
            fr: "J'écoutais distraitement la conversation de mes voisins.",
          },
        ],
      },
    ],
    vocabulary: [
      { ja: "連休", reading: "れんきゅう", fr: "jours fériés consécutifs" },
      { ja: "空港", reading: "くうこう", fr: "aéroport" },
      { ja: "会場", reading: "かいじょう", fr: "salle, lieu (d'un événement)" },
      { ja: "苦労", reading: "くろう", fr: "peine, difficulté" },
      { ja: "眺める", reading: "ながめる", fr: "contempler" },
      { ja: "匂い", reading: "におい", fr: "odeur" },
      { ja: "歌手", reading: "かしゅ", fr: "chanteur, chanteuse" },
      { ja: "必要", reading: "ひつよう", fr: "nécessaire" },
    ],
    keyPoints: [
      "Situation spéciale oblige (reportage) : + [とあって].",
      "S'il s'agit de : + [とあれば].",
      "Sans y penser : verbe + [ともなく] ; de nulle part : どこから[ともなく].",
    ],
    exercise: {
      kind: "lesson-qcm",
      questions: [
        {
          fr: "Week-end prolongé oblige, l'aéroport est bondé.",
          answer: "連休とあって、空港は混雑している。",
          wrong: [
            "連休とあれば、空港は混雑している。",
            "連休ともなく、空港は混雑している。",
            "連休とありて、空港は混雑している。",
          ],
        },
        {
          fr: "Comme une star venait, la salle était pleine.",
          answer: "人気歌手が来るとあって、会場は満員だった。",
          wrong: [
            "人気歌手が来るとあれば、会場は満員だった。",
            "人気歌手が来るともなく、会場は満員だった。",
            "人気歌手が来るとあってに、会場は満員だった。",
          ],
        },
        {
          fr: "Pour ma famille, je ferais tout.",
          answer: "家族のためとあれば、何でもする。",
          wrong: [
            "家族のためとあって、何でもする。",
            "家族のためともなく、何でもする。",
            "家族のためとあれと、何でもする。",
          ],
        },
        {
          fr: "Si c'est un ordre du directeur, j'obéis.",
          answer: "社長の命令とあれば、従う。",
          wrong: ["社長の命令ともなく、従う。", "社長の命令とあると、従う。", "社長の命令とあるば、従う。"],
        },
        {
          fr: "Je regardais distraitement la télé.",
          answer: "見るともなくテレビを見ていた。",
          wrong: ["見るとあってテレビを見ていた。", "見たともなくテレビを見ていた。", "見るともないテレビを見ていた。"],
        },
        {
          fr: "Une odeur est arrivée de nulle part.",
          answer: "どこからともなく匂いがしてきた。",
          wrong: [
            "どこからとあって匂いがしてきた。",
            "どこかともなく匂いがしてきた。",
            "どこからとあれば匂いがしてきた。",
          ],
        },
        {
          fr: "S'il le faut, je viendrai même demain.",
          answer: "必要とあれば、明日でも行く。",
          wrong: ["必要とあって、明日でも行く。", "必要ともなく、明日でも行く。", "必要とあれで、明日でも行く。"],
        },
        {
          fr: "Soldes oblige, il y a beaucoup de monde.",
          answer: "セールとあって、人が多い。",
          wrong: ["セールともなく、人が多い。", "セールとあると、人が多い。", "セールとありて、人が多い。"],
        },
        {
          fr: "J'écoutais la radio sans vraiment écouter.",
          answer: "聞くともなくラジオを聞いていた。",
          wrong: [
            "聞くとあってラジオを聞いていた。",
            "聞いたともなくラジオを聞いていた。",
            "聞くともなくて、ラジオを聞いていた。",
          ],
        },
        {
          fr: "Pour mes enfants, aucune peine ne me coûte.",
          answer: "子どものためとあれば、苦労はいとわない。",
          wrong: [
            "子どものためとあって、苦労はいとわない。",
            "子どものためともなく、苦労はいとわない。",
            "子どものためとあれと、苦労はいとわない。",
          ],
        },
      ],
    },
    goal: 7,
    writing: {
      goal: 4,
      questions: [
        {
          fr: "Pour ma famille, je ferais tout.",
          answers: ["家族のためとあれば何でもする。", "かぞくのためとあればなんでもする。"],
        },
        { fr: "Week-end prolongé oblige", answers: ["連休とあって", "れんきゅうとあって"] },
        { fr: "De nulle part", answers: ["どこからともなく"] },
        { fr: "Je regardais distraitement.", answers: ["見るともなく見ていた。", "みるともなくみていた。"] },
        { fr: "S'il le faut", answers: ["必要とあれば", "ひつようとあれば"] },
        {
          fr: "Si c'est un ordre du directeur, j'obéis.",
          answers: ["社長の命令とあれば従う。", "しゃちょうのめいれいとあればしたがう。"],
        },
      ],
    },
  },
  {
    id: "n1-bilan",
    title: "Bilan N1 : un village qui renaît",
    minutes: 18,
    summary:
      "Un article au style journalistique qui réutilise tout le cours N1, avec huit questions, avant l'examen blanc.",
    sections: [
      {
        title: "Lire comme dans un journal",
        paragraphs: [
          "Cet article reprend le cours : 一方だ, が最後, をよそに, を皮切りに, とあれば, ないわけではない, ならでは, べく… C'est le style des journaux et des essais, celui des textes du JLPT N1. Touche un mot pour voir son sens, écoute le texte, puis réponds aux questions.",
          "Ensuite, l'**examen blanc N1** (palier) te dira si tu es prêt·e pour le JLPT N1.",
        ],
      },
    ],
    keyPoints: [
      "Tu as vu les grandes structures de la grammaire du JLPT N1.",
      "Pour les autres kanji N1, l'onglet Kanji (filtre N1) prend le relais.",
    ],
    exercise: {
      kind: "reading",
      text: "近年、地方の過疎化は深刻さを増す一方だ。若者は都会へ出たが最後、故郷に戻ることは少ない。こうした状況をよそに、ある小さな村が注目を集めている。村は空き家を改装し、移住者に安く貸し出したのを皮切りに、さまざまな取り組みを始めた。その結果、子育て世代の移住者が増え、廃校寸前だった小学校も存続した。村長は「村の未来のためとあれば、どんな苦労もいとわない」と語る。もちろん、課題がないわけではない。医療や交通の不便さは、都会とは比べものにならない。それでも、住民たちは村ならではの暮らしを守るべく、知恵を出し合っている。この村の挑戦は、日本の地方が進むべき道を示していると言っても過言ではない。",
      translation:
        "Ces dernières années, le dépeuplement des régions ne cesse de s'aggraver. Une fois partis en ville, les jeunes reviennent rarement dans leur village natal. À contre-courant de cette situation, un petit village attire l'attention. En commençant par rénover des maisons vides pour les louer à bas prix aux nouveaux arrivants, il a lancé toutes sortes d'initiatives. Résultat : les familles avec enfants sont venues s'installer, et l'école primaire, qui était sur le point de fermer, a pu être maintenue. « S'il s'agit de l'avenir du village, je ne recule devant aucune peine », confie le maire. Bien sûr, les difficultés ne manquent pas : en matière de santé et de transports, la vie y est sans comparaison avec la ville. Malgré tout, les habitants mettent leurs idées en commun afin de préserver le mode de vie propre au village. Il n'est pas exagéré de dire que le défi de ce village montre la voie que les régions japonaises devraient suivre.",
      questions: [
        {
          fr: "Quel est le problème des régions selon l'article ?",
          answer: "Le dépeuplement s'aggrave sans cesse.",
          wrong: ["Les loyers augmentent.", "Il y a trop de touristes.", "Les écoles sont trop grandes."],
        },
        {
          fr: "Que font les jeunes une fois partis en ville ?",
          answer: "Ils reviennent rarement.",
          wrong: [
            "Ils reviennent chaque été.",
            "Ils créent des entreprises au village.",
            "Ils y vont seulement pour étudier.",
          ],
        },
        {
          fr: "Par quoi le village a-t-il commencé ?",
          answer: "Rénover des maisons vides et les louer à bas prix",
          wrong: ["Construire un aéroport", "Ouvrir un hôtel de luxe", "Organiser un festival"],
        },
        {
          fr: "Quel a été le résultat ?",
          answer: "Des familles avec enfants sont venues s'installer.",
          wrong: ["Le village a fermé son école.", "Tous les jeunes sont partis.", "Les prix ont doublé."],
        },
        {
          fr: "Qu'est-il arrivé à l'école primaire ?",
          answer: "Elle a pu être maintenue.",
          wrong: ["Elle a été fermée.", "Elle est devenue un musée.", "Elle a été agrandie."],
        },
        {
          fr: "Que dit le maire ?",
          answer: "Il ne recule devant aucune peine pour l'avenir du village.",
          wrong: ["Il veut partir en ville.", "Il trouve le projet trop cher.", "Il n'a aucun projet."],
        },
        {
          fr: "Quelles difficultés restent ?",
          answer: "La santé et les transports",
          wrong: ["Le bruit et la pollution", "Le manque de logements", "Le prix de la nourriture"],
        },
        {
          fr: "Que montre ce village, selon l'article ?",
          answer: "La voie que les régions japonaises devraient suivre",
          wrong: ["Qu'il faut quitter la campagne", "Que les villes sont meilleures", "Que le projet a échoué"],
        },
      ],
    },
    goal: 6,
  },
];
