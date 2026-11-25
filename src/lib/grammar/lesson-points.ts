import type { GrammarPoint } from "@/lib/grammar/points";

// Points de grammaire N3 à N1 tirés des parties de leçon qui les enseignent
// (règle, explications, exemples lus et traduits, piège : déjà relus avec
// les cours). Généré une fois depuis les leçons, à retoucher ici à la main :
// le test de point-sections vérifie que chaque partie existe toujours.
export const LESSON_GRAMMAR_POINTS: GrammarPoint[] = [
  {
    id: "n3-uchi-ni",
    level: "N3",
    pattern: "～うちに",
    meaning: "tant que c'est possible",
    formation: "Dictionnaire / ない / adjectif / nom の + うちに",
    explanation:
      "うちに : « pendant que », un état qui va changer : 若いうちに旅行したい (voyager tant que je suis jeune). Avec ない : « avant que » : 暗くならないうちに帰ろう. Il décrit aussi un changement qui arrive sans qu'on s'en rende compte : 話しているうちに、仲良くなった.",
    examples: [
      { ja: "若いうちに、いろいろな国に行きたい。", fr: "Tant que je suis jeune, je veux aller dans plein de pays." },
      { ja: "暗くならないうちに、帰りましょう。", fr: "Rentrons avant qu'il fasse nuit." },
      { ja: "温かいうちに食べてください。", fr: "Mange tant que c'est chaud." },
    ],
  },
  {
    id: "n3-saichuu-ni",
    level: "N3",
    pattern: "～最中に",
    meaning: "en plein milieu",
    formation: "ている / nom の + 最中に",
    explanation:
      "最中に : au beau milieu d'une action, souvent quand quelque chose l'interrompt : 会議の最中に電話が鳴った. Le moment est précis et l'on est occupé. Pour toute une période, on emploie 間 : 夏休みの間.",
    examples: [
      { ja: "食事の最中に、地震があった。", fr: "En plein repas, il y a eu un tremblement de terre." },
      { ja: "話している最中に、電話が鳴った。", fr: "Au beau milieu de la conversation, le téléphone a sonné." },
      { ja: "試験の最中に、お腹が痛くなった。", fr: "En plein examen, j'ai eu mal au ventre." },
    ],
  },
  {
    id: "n3-totan",
    level: "N3",
    pattern: "～とたん／～ところに",
    meaning: "au moment même",
    formation: "Verbe en た + とたん(に)　／　dictionnaire, ている ou た + ところに",
    explanation:
      "たとたん : « à peine… que », une chose inattendue arrive juste après : 立ち上がったとたん、頭が痛くなった. ところに (ou ところへ) : quelqu'un ou quelque chose arrive juste à ce moment-là : 出かけるところに、友達が来た.",
    examples: [
      { ja: "家を出たとたん、雨が降り出した。", fr: "À peine sorti·e de chez moi, il s'est mis à pleuvoir." },
      {
        ja: "ちょうど出かけるところに、母から電話があった。",
        fr: "Juste au moment où je sortais, ma mère a téléphoné.",
      },
      { ja: "窓を開けたとたん、虫が入ってきた。", fr: "À peine la fenêtre ouverte, un insecte est entré." },
    ],
  },
  {
    id: "n3-koso",
    level: "N3",
    pattern: "～こそ",
    meaning: "c'est justement…",
    formation: "Nom + こそ (justement, précisément)",
    explanation:
      "こそ met en valeur avec force : 今年こそ合格したい (cette année, c'est la bonne !). Réponse polie : こちらこそ (c'est moi qui vous remercie), après よろしく ou ありがとう.",
    examples: [
      { ja: "今年こそ、日本に行きたい。", fr: "Cette année, c'est décidé, je vais au Japon." },
      { ja: "「ありがとう。」「こちらこそ。」", fr: "« Merci. » « C'est moi qui te remercie. »" },
      { ja: "次こそ勝ちたい。", fr: "La prochaine fois, je veux vraiment gagner." },
    ],
  },
  {
    id: "n3-te-iku",
    level: "N3",
    pattern: "～ていく／～てくる",
    meaning: "vers l'avenir ou jusqu'à maintenant",
    formation: "Verbe en て + いく (à partir de maintenant)　／　verbe en て + くる (jusqu'à maintenant)",
    explanation:
      "Avec un verbe de changement, ていく regarde vers l'avenir : これから寒くなっていく. てくる décrit un changement qui arrive jusqu'à nous : 日本語がわかってきた (je commence à comprendre). てくる sert aussi pour « aller faire et revenir » : ちょっと買い物に行ってきます.",
    examples: [
      {
        ja: "これから、もっと暑くなっていくでしょう。",
        fr: "À partir de maintenant, il va faire de plus en plus chaud.",
      },
      { ja: "最近、日本語がわかってきました。", fr: "Ces derniers temps, je commence à comprendre le japonais." },
      { ja: "ちょっとコンビニに行ってきます。", fr: "Je fais un saut à la supérette (et je reviens)." },
    ],
  },
  {
    id: "n3-you-ni-naru",
    level: "N3",
    pattern: "～ようになる／～なくなる",
    meaning: "petit à petit",
    formation: "Dictionnaire / potentiel + ようになる　／　verbe en ない sans い + くなる",
    explanation:
      "ようになる : un changement progressif d'habitude ou de capacité : 自分で弁当を作るようになった. Pour une habitude qui s'arrête : なくなる : テレビを見なくなった (je ne regarde plus la télé).",
    examples: [
      {
        ja: "毎朝、自分で弁当を作るようになりました。",
        fr: "Je me suis mis·e à préparer mon bento moi-même tous les matins.",
      },
      { ja: "忙しくて、テレビを見なくなった。", fr: "Je suis trop occupé·e : je ne regarde plus la télé." },
      {
        ja: "毎日練習して、漢字が読めるようになった。",
        fr: "À force de m'entraîner tous les jours, je sais maintenant lire les kanji.",
      },
    ],
  },
  {
    id: "n3-ba-hodo",
    level: "N3",
    pattern: "ば～ほど",
    meaning: "plus…, plus…",
    formation: "Forme en ば + même mot au dictionnaire + ほど",
    explanation:
      "On répète le même mot : forme en ば, puis forme du dictionnaire + ほど : 練習すればするほど、上手になる. Pour un adjectif en い : 広ければ広いほど. On peut aussi omettre la partie en ば : 練習するほど上手になる.",
    examples: [
      { ja: "練習すればするほど、上手になります。", fr: "Plus on s'entraîne, plus on devient doué." },
      { ja: "考えれば考えるほど、わからなくなる。", fr: "Plus j'y pense, moins je comprends." },
      { ja: "部屋は広ければ広いほどいい。", fr: "Plus la chambre est grande, mieux c'est." },
    ],
  },
  {
    id: "n3-ni-tsurete",
    level: "N3",
    pattern: "～につれて／～に従って",
    meaning: "au fur et à mesure",
    formation: "Dictionnaire / nom + につれて / に従って",
    explanation:
      "につれて : un changement entraîne l'autre, progressivement : 時間がたつにつれて、町は変わっていった. に従って a le même sens, un peu plus formel ; il veut aussi dire « en suivant » une règle : 指示に従ってください.",
    examples: [
      { ja: "時間がたつにつれて、町は変わっていった。", fr: "Avec le temps, la ville a changé petit à petit." },
      { ja: "上に登るに従って、寒くなった。", fr: "Plus on montait, plus il faisait froid." },
      { ja: "係の人の指示に従ってください。", fr: "Suivez les instructions du personnel, s'il vous plaît." },
    ],
  },
  {
    id: "n3-hodo",
    level: "N3",
    pattern: "～ほど",
    meaning: "à tel point que",
    formation: "～ほど (au point de)　／　A は B + ほど～ない (A n'est pas aussi… que B)",
    explanation:
      "ほど indique un degré : 泣きたいほどうれしい (heureux à en pleurer). Avec un négatif, il compare : 今年の夏は去年ほど暑くない (cet été n'est pas aussi chaud que l'an dernier).",
    examples: [
      { ja: "死ぬほど疲れた。", fr: "Je suis mort·e de fatigue." },
      { ja: "今年の夏は去年ほど暑くない。", fr: "Cet été n'est pas aussi chaud que l'an dernier." },
      { ja: "泣きたいほどうれしかった。", fr: "J'étais tellement content que j'en aurais pleuré." },
    ],
  },
  {
    id: "n3-tame",
    level: "N3",
    pattern: "～ため／～による",
    meaning: "en raison de (écrit)",
    formation: "Nom の / forme familière + ため(に)　／　nom + によって / による",
    explanation:
      "ため(に) après un fait = « en raison de », le style des annonces : 事故のため、電車が遅れています. によって (devant un nom : による) indique aussi la cause, surtout dans les informations : 台風による被害.",
    examples: [
      { ja: "事故のため、電車が遅れています。", fr: "En raison d'un accident, les trains sont en retard." },
      { ja: "大雨によって、道が通れなくなった。", fr: "À cause des fortes pluies, la route est devenue impraticable." },
      { ja: "工事のため、この道は通れません。", fr: "En raison de travaux, cette route est fermée." },
    ],
  },
  {
    id: "n3-you-ni-iu",
    level: "N3",
    pattern: "～ように言う",
    meaning: "rapporter une demande",
    formation: "Dictionnaire / ない + ように + 言う・頼む・伝える",
    explanation:
      "Pour rapporter un ordre ou une demande : 先生に早く来るように言われました (le professeur m'a dit de venir tôt). Avec ない : 遅れないように伝えてください (dites-lui de ne pas être en retard).",
    examples: [
      { ja: "医者にお酒を飲まないように言われました。", fr: "Le médecin m'a dit de ne pas boire d'alcool." },
      { ja: "田中さんに電話するように伝えてください。", fr: "Dites à Tanaka de m'appeler, s'il vous plaît." },
      { ja: "母に早く帰るように言われた。", fr: "Ma mère m'a dit de rentrer tôt." },
    ],
  },
  {
    id: "n3-nara",
    level: "N3",
    pattern: "～なら",
    meaning: "si c'est ça, alors",
    formation: "Nom / forme familière + なら",
    explanation:
      "なら reprend ce que l'autre vient de dire pour donner un conseil ou un avis : 京都に行くなら、秋がいいですよ. Avec un nom : ラーメンなら、駅前の店が一番です (pour les ramen…).",
    examples: [
      { ja: "京都に行くなら、秋がいいですよ。", fr: "Si tu vas à Kyoto, l'automne, c'est bien." },
      { ja: "ラーメンなら、駅前の店が一番です。", fr: "Pour les ramen, le restaurant devant la gare est le meilleur." },
      {
        ja: "日本語を勉強するなら、このアプリがいいですよ。",
        fr: "Si tu étudies le japonais, cette application est bien.",
      },
    ],
  },
  {
    id: "n3-to-shitara",
    level: "N3",
    pattern: "～としたら／～とすれば",
    meaning: "supposons que",
    formation: "Forme familière + としたら / とすれば　（souvent avec もし）",
    explanation:
      "としたら (ou とすれば) pose une hypothèse, réelle ou imaginaire : もし一億円あったとしたら、何をしますか. なら part plutôt de ce que l'autre vient de dire : 京都に行くなら (si tu vas à Kyoto, comme tu le dis). としたら pose une supposition qu'on construit soi-même.",
    examples: [
      { ja: "もし一億円あったとしたら、何をしますか。", fr: "Si tu avais cent millions de yens, que ferais-tu ?" },
      { ja: "明日行くとすれば、朝早く出なければならない。", fr: "Si on y va demain, il faudra partir tôt le matin." },
      { ja: "生まれ変わるとしたら、鳥になりたい。", fr: "Si je devais renaître, je voudrais être un oiseau." },
    ],
  },
  {
    id: "n3-nagara-mo",
    level: "N3",
    pattern: "～ながらも／～にもかかわらず",
    meaning: "bien que",
    formation: "Verbe sans ます (état) / adjectif + ながら(も)　／　forme familière / nom + にもかかわらず",
    explanation:
      "Avec un verbe d'état ou un adjectif, ながら veut dire « bien que » : 狭いながらも、快適な部屋 (une chambre petite mais confortable). にもかかわらず est la version écrite et formelle : 雨にもかかわらず、大勢の人が来た.",
    examples: [
      { ja: "知っていながら、何も言わなかった。", fr: "Bien qu'il le sache, il n'a rien dit." },
      { ja: "雨にもかかわらず、大勢の人が集まった。", fr: "Malgré la pluie, beaucoup de gens se sont rassemblés." },
      { ja: "狭いながらも、快適な部屋です。", fr: "C'est une chambre petite mais confortable." },
    ],
  },
  {
    id: "n3-sa-sete-morau",
    level: "N3",
    pattern: "～させてもらう／～させていただく",
    meaning: "obtenir la permission",
    formation: "Causatif en て + もらう / いただく",
    explanation:
      "させてもらう : on a obtenu la permission de faire quelque chose (avec gratitude) : 父に車を使わせてもらった. させていただく est sa version très polie, partout dans le monde du travail : 説明させていただきます (permettez-moi d'expliquer).",
    examples: [
      { ja: "父に車を使わせてもらった。", fr: "Mon père m'a laissé utiliser la voiture." },
      { ja: "では、説明させていただきます。", fr: "Permettez-moi maintenant de vous expliquer." },
      { ja: "先生に写真を撮らせてもらいました。", fr: "Le professeur m'a permis de prendre des photos." },
    ],
  },
  {
    id: "n3-ori-masu",
    level: "N3",
    pattern: "～おります／～いたします",
    meaning: "parler de soi modestement",
    formation: "いる → おる　行く・来る → 参る　言う → 申す　する → いたす",
    explanation:
      "Au travail, on parle de soi (et de son entreprise) avec les verbes de modestie : 山田は席を外しております (Yamada n'est pas à son bureau). いたします remplace します : ご連絡いたします (je vous contacterai).",
    examples: [
      { ja: "本日は一日会社におります。", fr: "Je serai au bureau toute la journée." },
      { ja: "後ほどご連絡いたします。", fr: "Je vous recontacterai plus tard." },
      { ja: "田中と申します。", fr: "Je m'appelle Tanaka." },
    ],
  },
  {
    id: "n3-gozai-masu",
    level: "N3",
    pattern: "～ございます",
    meaning: "forme très polie de ある et です",
    formation: "あります → ございます　です → でございます",
    explanation:
      "ございます remplace あります, et でございます remplace です : c'est le langage des magasins, des hôtels et des annonces. On le retrouve dans おはようございます et ありがとうございます.",
    examples: [
      { ja: "お手洗いはあちらでございます。", fr: "Les toilettes se trouvent par là." },
      { ja: "こちらに新しい商品がございます。", fr: "Nous avons de nouveaux articles par ici." },
      { ja: "何かご質問はございますか。", fr: "Avez-vous des questions ?" },
    ],
  },
  {
    id: "n3-nitsuite",
    level: "N3",
    pattern: "～について／～にとって",
    meaning: "au sujet de, pour",
    formation: "Nom + について (au sujet de)　／　personne + にとって (pour, du point de vue de)",
    explanation:
      "について : le sujet dont on parle : 日本の文化について調べる. にとって : du point de vue de quelqu'un, avec un jugement : 私にとって、家族が一番大切です. Devant un nom, について devient についての : 日本についての本 (un livre sur le Japon).",
    examples: [
      { ja: "日本の歴史についてレポートを書いた。", fr: "J'ai écrit un rapport sur l'histoire du Japon." },
      { ja: "私にとって、この写真は宝物です。", fr: "Pour moi, cette photo est un trésor." },
      { ja: "環境問題について話し合いました。", fr: "Nous avons discuté des problèmes d'environnement." },
    ],
  },
  {
    id: "n3-nai-de",
    level: "N3",
    pattern: "～ないで／～ずに",
    meaning: "sans faire",
    formation: "Verbe en ない + で　／　verbe sans ない + ずに (する → せずに)",
    explanation:
      "« Sans faire » : forme en ない + で (oral) ou sans ない + ずに (plus écrit) : 朝ご飯を食べずに出かけた. する devient せずに, jamais しずに. 何も言わずに (sans rien dire) est une tournure très courante.",
    examples: [
      { ja: "朝ご飯を食べずに、会社に行った。", fr: "Je suis allé·e au travail sans prendre de petit-déjeuner." },
      { ja: "傘を持たないで出かけた。", fr: "Je suis sorti·e sans parapluie." },
      { ja: "勉強せずに試験を受けた。", fr: "J'ai passé l'examen sans avoir étudié." },
    ],
  },
  {
    id: "n3-mama",
    level: "N3",
    pattern: "～まま",
    meaning: "tel quel",
    formation: "Verbe en た / ない / adjectif / nom の + まま",
    explanation:
      "まま : un état reste inchangé pendant qu'autre chose se passe : 窓を開けたまま寝てしまった. そのまま : tel quel, sans rien changer : そのままでいいです. Avec un nom, on ajoute の : 子どものまま (resté un enfant). Un adjectif garde sa forme : 若いまま, きれいなまま.",
    examples: [
      { ja: "窓を開けたまま、寝てしまった。", fr: "Je me suis endormi·e en laissant la fenêtre ouverte." },
      { ja: "靴を履いたまま、部屋に入らないでください。", fr: "N'entrez pas dans la pièce avec vos chaussures." },
      { ja: "電気をつけたまま、出かけてしまった。", fr: "Je suis sorti en laissant la lumière allumée." },
    ],
  },
  {
    id: "n3-ppanashi",
    level: "N3",
    pattern: "～っぱなし／～たて",
    meaning: "laissé en plan, tout juste fait",
    formation: "Verbe sans ます + っぱなし (laissé tel quel)　／　verbe sans ます + たて (tout juste fait)",
    explanation:
      "っぱなし : un état laissé par négligence : 水を出しっぱなしにしないで (ne laisse pas l'eau couler). たて : « tout frais » : 焼きたてのパン (du pain qui sort du four), できたて (tout juste préparé).",
    examples: [
      { ja: "テレビをつけっぱなしにしないで。", fr: "Ne laisse pas la télé allumée." },
      { ja: "焼きたてのパンはおいしい。", fr: "Le pain tout juste sorti du four est délicieux." },
      { ja: "ドアを開けっぱなしにしないでください。", fr: "Ne laissez pas la porte ouverte, s'il vous plaît." },
    ],
  },
  {
    id: "n2-shika-nai",
    level: "N2",
    pattern: "～しかない／～ほかない",
    meaning: "il ne reste qu'à",
    formation: "Dictionnaire + しかない / ほかない",
    explanation:
      "しかない : « il n'y a plus qu'à » : 歩いて帰るしかない (il ne reste qu'à rentrer à pied). ほかない (ou よりほかない) a le même sens, en plus écrit. Le ton est souvent résigné : on accepte la seule solution qui reste. 仕方がない exprime la même résignation, sans action précise.",
    examples: [
      {
        ja: "終電がないから、タクシーで帰るしかない。",
        fr: "Il n'y a plus de train : il ne reste qu'à rentrer en taxi.",
      },
      {
        ja: "自分で決めた道だから、頑張るほかない。",
        fr: "C'est la voie que j'ai choisie : je n'ai plus qu'à persévérer.",
      },
      {
        ja: "誰も手伝ってくれないので、一人でやるしかない。",
        fr: "Personne ne veut m'aider : il ne me reste qu'à le faire seul.",
      },
    ],
  },
  {
    id: "n2-beki-da",
    level: "N2",
    pattern: "～べきだ",
    meaning: "ce qu'on doit faire",
    formation: "Dictionnaire + べきだ / べきではない　（する → すべき）",
    explanation:
      "べきだ : ce qu'on doit faire selon la morale ou le bon sens : 約束は守るべきだ. Négatif : べきではない (on ne devrait pas). Avec する : すべき ou するべき.",
    examples: [
      { ja: "約束は守るべきだ。", fr: "On doit tenir ses promesses." },
      { ja: "人の悪口を言うべきではない。", fr: "On ne devrait pas dire du mal des autres." },
      {
        ja: "若いうちに、いろいろな国を旅行するべきだ。",
        fr: "Quand on est jeune, on devrait voyager dans beaucoup de pays.",
      },
    ],
  },
  {
    id: "n2-o-sore-ga-aru",
    level: "N2",
    pattern: "～おそれがある",
    meaning: "risque objectif",
    formation: "Dictionnaire / nom の + おそれがある",
    explanation:
      "おそれがある : un risque objectif, le style des informations et des avertissements : 大雨になるおそれがあります. On le lit dans les bulletins météo, les notices de médicaments et les avertissements officiels. À l'oral, on dit plutôt かもしれない.",
    examples: [
      { ja: "明日は大雨になるおそれがあります。", fr: "Il risque d'y avoir de fortes pluies demain." },
      { ja: "この薬は眠くなるおそれがある。", fr: "Ce médicament peut provoquer de la somnolence." },
      {
        ja: "この地域では、地震で津波が来るおそれがある。",
        fr: "Dans cette région, un séisme risque de provoquer un tsunami.",
      },
    ],
  },
  {
    id: "n2-gachi",
    level: "N2",
    pattern: "～がち／～ぎみ",
    meaning: "souvent, un peu",
    formation: "Verbe sans ます / nom + がち (souvent)　／　nom / verbe sans ます + ぎみ (un peu)",
    explanation:
      "がち : on a tendance à faire quelque chose, souvent de négatif : 忘れがち, 病気がち. ぎみ : un léger état : 風邪ぎみ (un peu enrhumé), 疲れぎみ (un peu fatigué).",
    examples: [
      { ja: "冬は運動不足になりがちだ。", fr: "En hiver, on a tendance à manquer d'exercice." },
      { ja: "今日は少し風邪ぎみです。", fr: "Aujourd'hui, je suis un peu enrhumé·e." },
      { ja: "彼は会議に遅れがちだ。", fr: "Il a tendance à arriver en retard aux réunions." },
    ],
  },
  {
    id: "n2-ni-kimatte-iru",
    level: "N2",
    pattern: "～に決まっている",
    meaning: "c'est évident",
    formation: "Forme familière + に決まっている　（nom ou な : sans だ）",
    explanation:
      "に決まっている : « c'est sûr et certain », une conviction très forte, plus orale que に違いない : そんな話、嘘に決まっている. Le ton est souvent agacé ou très sûr de soi. À l'oral, いる tombe : そんなの無理に決まってる！",
    examples: [
      { ja: "そんな話、嘘に決まっている。", fr: "Une histoire pareille, c'est forcément un mensonge." },
      {
        ja: "毎日練習すれば、上手になるに決まっています。",
        fr: "En t'entraînant tous les jours, tu vas forcément progresser.",
      },
      { ja: "こんなに高い店、おいしいに決まっている。", fr: "Un restaurant aussi cher, c'est forcément bon." },
    ],
  },
  {
    id: "n2-ni-sugi-nai",
    level: "N2",
    pattern: "～にすぎない",
    meaning: "ce n'est que",
    formation: "Forme familière / nom + にすぎない",
    explanation:
      "にすぎない : « ce n'est que », on minimise : それは言い訳にすぎない (ce n'est qu'une excuse). Pour insister au contraire (« rien d'autre que »), on emploie にほかならない : 努力の結果にほかならない.",
    examples: [
      { ja: "私は一社員にすぎません。", fr: "Je ne suis qu'un simple employé." },
      { ja: "それは言い訳にすぎない。", fr: "Ce n'est qu'une excuse." },
      { ja: "今の話は私の想像にすぎません。", fr: "Ce que je viens de dire n'est qu'une supposition de ma part." },
    ],
  },
  {
    id: "n2-ni-hokanara-nai",
    level: "N2",
    pattern: "～にほかならない",
    meaning: "rien d'autre que",
    formation: "Nom / forme familière + にほかならない",
    explanation:
      "にほかならない : « ce n'est rien d'autre que », on insiste sur la vraie raison : 成功は努力の結果にほかならない. Souvent avec から : …からにほかならない (c'est précisément parce que…).",
    examples: [
      { ja: "彼の成功は努力の結果にほかならない。", fr: "Son succès n'est rien d'autre que le fruit de ses efforts." },
      {
        ja: "厳しく言うのは、君のためだからにほかならない。",
        fr: "Si je suis sévère, c'est précisément pour ton bien.",
      },
      {
        ja: "この賞は、皆さんの協力のおかげにほかなりません。",
        fr: "Ce prix, je le dois entièrement à votre aide à tous.",
      },
    ],
  },
  {
    id: "n2-ni-kagitte",
    level: "N2",
    pattern: "～に限って／～に限らず",
    meaning: "justement, pas seulement",
    formation: "Nom + に限って (justement…)　／　nom + に限らず (pas seulement)",
    explanation:
      "に限って : « justement ce jour-là » (malchance) : 急いでいる日に限って、電車が遅れる. Ou une confiance totale : うちの子に限って、嘘はつかない. に限らず : « pas seulement » : 日本に限らず、世界中で人気がある.",
    examples: [
      { ja: "傘を忘れた日に限って、雨が降る。", fr: "C'est justement le jour où j'oublie mon parapluie qu'il pleut." },
      {
        ja: "この歌は若者に限らず、大人にも人気がある。",
        fr: "Cette chanson plaît non seulement aux jeunes, mais aussi aux adultes.",
      },
      {
        ja: "大事な試験の日に限って、熱が出た。",
        fr: "C'est justement le jour d'un examen important que j'ai eu de la fièvre.",
      },
    ],
  },
  {
    id: "n2-dake-atte",
    level: "N2",
    pattern: "～だけあって",
    meaning: "comme on peut s'y attendre",
    formation: "Forme familière / nom + だけあって",
    explanation:
      "だけあって : le résultat est à la hauteur de ce qu'on attend : プロだけあって、上手だ (c'est un pro, ça se voit). En fin de phrase, on dit だけのことはある : さすがプロだけのことはある (c'est bien un pro). Pour un résultat inattendu, on emploie にしては.",
    examples: [
      { ja: "さすがプロだけあって、料理がおいしい。", fr: "C'est un pro, et ça se voit : sa cuisine est délicieuse." },
      {
        ja: "十年住んでいただけあって、町に詳しい。",
        fr: "Il y a vécu dix ans, ça se sent : il connaît bien la ville.",
      },
      { ja: "高いだけあって、このかばんは丈夫だ。", fr: "Ce sac est cher, et ça se voit : il est solide." },
    ],
  },
  {
    id: "n2-ka-to-omou-to",
    level: "N2",
    pattern: "～かと思うと",
    meaning: "à peine… que",
    formation: "Verbe en た + かと思うと / かと思ったら",
    explanation:
      "かと思うと : « à peine… que », deux faits contrastés se succèdent très vite : 晴れたかと思うと、また雨が降り出した. Il décrit ce qu'on observe chez les autres, pas ses propres actions.",
    examples: [
      {
        ja: "赤ちゃんは泣いたかと思うと、すぐに笑い出した。",
        fr: "À peine le bébé a-t-il pleuré qu'il s'est mis à rire.",
      },
      { ja: "帰ってきたかと思ったら、また出かけた。", fr: "À peine rentré, il est déjà ressorti." },
      {
        ja: "空が暗くなったかと思うと、急に雨が降り出した。",
        fr: "À peine le ciel s'est-il assombri qu'il s'est mis à pleuvoir.",
      },
    ],
  },
  {
    id: "n2-te-kara-de-nai-to",
    level: "N2",
    pattern: "～てからでないと",
    meaning: "pas avant d'avoir",
    formation: "Verbe en て + からでないと / からでなければ + négatif",
    explanation:
      "てからでないと : « pas avant d'avoir… » : 確認してからでないと、返事できません. La suite est toujours négative ou impossible. 確認してからでないと、お答えできません est une formule courante au travail.",
    examples: [
      {
        ja: "親と相談してからでないと、決められません。",
        fr: "Je ne peux pas décider avant d'en avoir parlé à mes parents.",
      },
      { ja: "宿題が終わってからでなければ、遊んではいけない。", fr: "Pas de jeu avant d'avoir fini tes devoirs." },
      {
        ja: "実物を見てからでないと、買うかどうか決められない。",
        fr: "Je ne peux pas décider d'acheter avant d'avoir vu l'objet.",
      },
    ],
  },
  {
    id: "n2-niwatatte",
    level: "N2",
    pattern: "～にわたって",
    meaning: "sur toute l'étendue",
    formation: "Durée / étendue + にわたって　／　devant un nom : にわたる",
    explanation:
      "にわたって : sur toute l'étendue d'une période ou d'un espace : 三日間にわたって会議が行われた. L'étendue est souvent longue ou vaste, et on la souligne : 三時間にわたる手術 (une opération de trois heures), 全国にわたって (dans tout le pays).",
    examples: [
      { ja: "工事は二年にわたって続いた。", fr: "Les travaux ont duré deux ans." },
      { ja: "十年にわたる調査の結果が出た。", fr: "Les résultats d'une enquête menée sur dix ans sont sortis." },
      { ja: "雨は一週間にわたって降り続いた。", fr: "Il a plu sans interruption pendant une semaine." },
    ],
  },
  {
    id: "n2-o-tsuujite",
    level: "N2",
    pattern: "～を通じて",
    meaning: "par l'intermédiaire de",
    formation: "Nom + を通じて / を通して",
    explanation:
      "を通じて : « par l'intermédiaire de » : 友人を通じて知り合った. Avec une période : « tout au long de » : 一年を通じて暖かい. を通して est très proche et insiste sur le moyen.",
    examples: [
      { ja: "友人を通じて、彼女と知り合った。", fr: "J'ai fait sa connaissance par l'intermédiaire d'un ami." },
      { ja: "この島は一年を通じて暖かい。", fr: "Cette île est douce toute l'année." },
      {
        ja: "インターネットを通じて、世界中の人と話せる。",
        fr: "Grâce à Internet, on peut parler avec des gens du monde entier.",
      },
    ],
  },
  {
    id: "n2-ippou-da",
    level: "N2",
    pattern: "～一方だ",
    meaning: "ne cesser de",
    formation: "Dictionnaire + 一方だ",
    explanation:
      "一方だ : un changement qui va toujours dans le même sens, souvent négatif : 物価は上がる一方だ (les prix ne cessent de monter). Pour un changement en cours plus neutre, on emploie つつある : 人口が減りつつある.",
    examples: [
      { ja: "最近、物価は上がる一方だ。", fr: "Ces temps-ci, les prix ne cessent d'augmenter." },
      { ja: "彼の病気は悪くなる一方です。", fr: "Sa maladie ne fait qu'empirer." },
      { ja: "東京の人口は増える一方だ。", fr: "La population de Tokyo ne cesse d'augmenter." },
    ],
  },
  {
    id: "n2-tsutsu-aru",
    level: "N2",
    pattern: "～つつある",
    meaning: "en train de changer",
    formation: "Verbe sans ます + つつある",
    explanation:
      "つつある : un changement en cours, progressif, en style écrit : 日本の人口は減りつつある. À l'oral, on dit ～てきている : 人口が減ってきている.",
    examples: [
      { ja: "日本の人口は減りつつある。", fr: "La population japonaise est en train de diminuer." },
      { ja: "町は少しずつ変わりつつあります。", fr: "La ville est en train de changer peu à peu." },
      { ja: "地球の気温は上がりつつある。", fr: "La température de la Terre est en train d'augmenter." },
    ],
  },
  {
    id: "n2-tsutsu",
    level: "N2",
    pattern: "～つつ／～つつも",
    meaning: "tout en, bien que",
    formation: "Verbe sans ます + つつ (tout en)　／　+ つつも (bien que)",
    explanation:
      "つつ = ながら en style écrit : « tout en » : 景色を楽しみつつ歩く. つつも : « bien que », souvent pour un regret : 体に悪いと知りつつも、やめられない. Avec つつも, l'aveu est souvent sincère : 悪いと思いつつも、つい笑ってしまった (je savais que c'était mal, mais j'ai ri).",
    examples: [
      {
        ja: "体に悪いと知りつつも、たばこがやめられない。",
        fr: "Bien que je sache que c'est mauvais pour la santé, je n'arrive pas à arrêter de fumer.",
      },
      { ja: "景色を楽しみつつ、山を登った。", fr: "J'ai gravi la montagne tout en profitant du paysage." },
      { ja: "悪いと思いつつも、うそをついてしまった。", fr: "Tout en sachant que c'était mal, j'ai menti." },
    ],
  },
  {
    id: "n2-ue-de",
    level: "N2",
    pattern: "～上で",
    meaning: "après avoir, pour",
    formation: "Verbe en た / nom の + 上で (après avoir…)　／　dictionnaire + 上で (pour, quand on…)",
    explanation:
      "た上で : faire une chose d'abord, comme base de la suivante : よく考えた上で、決めます. る上で : « pour, dans le cadre de » : 外国で暮らす上で、言葉は大切だ. Après un nom, on dit の上で : 確認の上で (après vérification), 契約の上で (selon le contrat). La tournure est fréquente au travail.",
    examples: [
      { ja: "よく相談した上で、お返事します。", fr: "Je vous répondrai après en avoir bien discuté." },
      { ja: "外国で暮らす上で、言葉は大切だ。", fr: "Pour vivre à l'étranger, la langue est importante." },
      { ja: "契約書をよく読んだ上で、サインしてください。", fr: "Signez après avoir bien lu le contrat." },
    ],
  },
  {
    id: "n2-sue-ni",
    level: "N2",
    pattern: "～末に／～あげく",
    meaning: "au terme de",
    formation: "Verbe en た / nom の + 末(に)　／　verbe en た / nom の + あげく",
    explanation:
      "末に : après une longue suite d'efforts, on arrive enfin à un résultat : 悩んだ末に、会社を辞めた. あげく : même idée, mais le résultat est décevant : さんざん迷ったあげく、何も買わなかった.",
    examples: [
      { ja: "長い話し合いの末に、結論が出た。", fr: "Au terme d'une longue discussion, une conclusion a été trouvée." },
      {
        ja: "さんざん迷ったあげく、何も買わなかった。",
        fr: "Après avoir longuement hésité, je n'ai finalement rien acheté.",
      },
      { ja: "何度も失敗した末に、ついに成功した。", fr: "Après de nombreux échecs, il a fini par réussir." },
    ],
  },
  {
    id: "n2-kiri",
    level: "N2",
    pattern: "～きり",
    meaning: "depuis, plus rien",
    formation: "Verbe en た + きり + négatif",
    explanation:
      "たきり : une action a eu lieu, puis plus rien depuis : 彼は出かけたきり、帰ってこない. À l'oral, きり devient souvent っきり : 一度会ったっきり. Après un nombre, il veut aussi dire « seulement » : 二人きり (rien que nous deux).",
    examples: [
      { ja: "彼とは去年会ったきりだ。", fr: "Je ne l'ai pas revu depuis l'an dernier." },
      { ja: "息子は朝出かけたきり、まだ戻らない。", fr: "Mon fils est parti ce matin et n'est toujours pas revenu." },
      {
        ja: "買った本を一度読んだきり、本棚に置いてある。",
        fr: "Ce livre, je ne l'ai lu qu'une fois : depuis, il reste sur l'étagère.",
      },
    ],
  },
  {
    id: "n2-to-wa-ie",
    level: "N2",
    pattern: "～とはいえ",
    meaning: "même si c'est vrai",
    formation: "Forme familière / nom + とはいえ",
    explanation:
      "とはいえ : « même si c'est vrai… », on nuance une affirmation : 春とはいえ、まだ寒い. C'est plus écrit que けど. On l'emploie pour tempérer un argument : 便利とはいえ、高すぎる.",
    examples: [
      {
        ja: "春とはいえ、朝晩はまだ寒い。",
        fr: "C'est le printemps, certes, mais matin et soir il fait encore froid.",
      },
      {
        ja: "安いとはいえ、品質が悪いわけではない。",
        fr: "C'est bon marché, mais ce n'est pas pour autant de mauvaise qualité.",
      },
      {
        ja: "日本に十年住んでいるとはいえ、敬語はまだ難しい。",
        fr: "J'ai beau vivre au Japon depuis dix ans, le langage honorifique reste difficile.",
      },
    ],
  },
  {
    id: "n2-hanmen",
    level: "N2",
    pattern: "～反面／～一方で",
    meaning: "d'un côté…, de l'autre",
    formation: "Forme familière + 反面 (mais d'un autre côté)　／　+ 一方で (tandis que)",
    explanation:
      "反面 : une même chose a deux faces : 便利な反面、高い (pratique, mais cher). 一方で compare deux éléments différents : 都会は便利な一方で、自然が少ない. Les deux tournures sont fréquentes dans les dissertations et les articles, pour présenter avantages et inconvénients.",
    examples: [
      {
        ja: "この仕事は楽しい反面、責任も重い。",
        fr: "Ce travail est agréable, mais il comporte aussi de lourdes responsabilités.",
      },
      { ja: "都会は便利な一方で、自然が少ない。", fr: "La ville est pratique ; en revanche, la nature y est rare." },
      {
        ja: "インターネットは便利な反面、危険も多い。",
        fr: "Internet est pratique, mais présente aussi beaucoup de dangers.",
      },
    ],
  },
  {
    id: "n2-ni-kuwaete",
    level: "N2",
    pattern: "～に加えて",
    meaning: "en plus de",
    formation: "Nom + に加えて",
    explanation:
      "に加えて ajoute un élément de même nature, souvent pour renforcer : 雨に加えて、風も強くなった. C'est plus écrit que それに. À l'oral, on dirait plutôt 雨も降っているし、風も強い.",
    examples: [
      { ja: "雨に加えて、風も強くなってきた。", fr: "En plus de la pluie, le vent s'est mis à souffler fort." },
      { ja: "英語に加えて、中国語も話せる。", fr: "En plus de l'anglais, il parle aussi chinois." },
      {
        ja: "給料が安いことに加えて、残業も多い。",
        fr: "En plus d'un salaire bas, il y a beaucoup d'heures supplémentaires.",
      },
    ],
  },
  {
    id: "n2-bakari-ka",
    level: "N2",
    pattern: "～ばかりか／～はもとより",
    meaning: "non seulement… mais même",
    formation: "Forme familière / nom + ばかりか　／　nom + はもとより",
    explanation:
      "ばかりか : « non seulement…, mais même » ; la suite est plus forte : 漢字ばかりか、ひらがなも読めない. はもとより : « sans parler de », le premier élément va de soi : 子どもはもとより、大人も楽しめる.",
    examples: [
      {
        ja: "彼は約束を忘れたばかりか、謝りもしなかった。",
        fr: "Non seulement il a oublié sa promesse, mais il ne s'est même pas excusé.",
      },
      {
        ja: "この公園は子どもはもとより、大人も楽しめる。",
        fr: "Ce parc plaît aux enfants, bien sûr, mais aussi aux adultes.",
      },
      {
        ja: "彼は漢字が読めないばかりか、ひらがなも書けない。",
        fr: "Non seulement il ne sait pas lire les kanji, mais il ne sait même pas écrire les hiragana.",
      },
    ],
  },
  {
    id: "n2-kara-suru-to",
    level: "N2",
    pattern: "～からすると",
    meaning: "du point de vue de",
    formation: "Nom + からすると / から見ると",
    explanation:
      "からすると : on juge depuis un point de vue, ou d'après un indice : 親の立場からすると、心配だ ; あの顔から見ると、うまくいったようだ. からすると, からすれば et から見ると sont très proches : ils indiquent le point de vue ou l'indice sur lequel on s'appuie.",
    examples: [
      {
        ja: "親の立場からすると、子どもの一人旅は心配だ。",
        fr: "Du point de vue des parents, un enfant qui voyage seul, c'est inquiétant.",
      },
      { ja: "あの顔から見ると、試験はうまくいったようだ。", fr: "À en juger par sa tête, l'examen s'est bien passé." },
      {
        ja: "専門家からすると、この計画には問題が多い。",
        fr: "Du point de vue d'un spécialiste, ce projet pose beaucoup de problèmes.",
      },
    ],
  },
  {
    id: "n2-ni-shite-wa",
    level: "N2",
    pattern: "～にしては",
    meaning: "pour un… (c'est étonnant)",
    formation: "Nom / forme familière + にしては",
    explanation:
      "にしては : le résultat est différent de ce qu'on attendrait de ce point de départ : 初めてにしては、上手だ (pour une première fois, c'est bien). にしては juge un cas précis qui surprend. Pour un écart général entre deux choses, on emploie わりに.",
    examples: [
      { ja: "初めて作ったにしては、おいしい。", fr: "Pour une première fois, c'est délicieux." },
      { ja: "十月にしては、暑い日だ。", fr: "Pour un mois d'octobre, il fait chaud." },
      {
        ja: "子どもにしては、難しい言葉をよく知っている。",
        fr: "Pour un enfant, il connaît bien des mots difficiles.",
      },
    ],
  },
  {
    id: "n2-warini",
    level: "N2",
    pattern: "～わりに",
    meaning: "compte tenu de",
    formation: "Forme familière / nom の + わりに(は)",
    explanation:
      "わりに : proche de にしては, mais compare une quantité ou un degré : 値段のわりに、量が多い (pour le prix, il y en a beaucoup). わりに est plus courant à l'oral que にしては. Il s'emploie avec un nom comme avec un adjectif : 値段のわりに, 若いわりに.",
    examples: [
      { ja: "この店は値段のわりに、量が多い。", fr: "Dans ce restaurant, les portions sont copieuses pour le prix." },
      { ja: "彼はよく食べるわりに、太らない。", fr: "Il mange beaucoup, et pourtant il ne grossit pas." },
      { ja: "この映画は評判のわりに、つまらなかった。", fr: "Pour un film aussi réputé, il était ennuyeux." },
    ],
  },
  {
    id: "n2-koto-kara",
    level: "N2",
    pattern: "～ことから",
    meaning: "du fait que",
    formation: "Forme familière + ことから",
    explanation:
      "ことから : on part d'un constat pour expliquer un nom ou tirer une conclusion : 道がぬれていることから、雨が降ったとわかる. Le verbe final est souvent わかる, 考えられる ou 呼ばれる : on tire une conclusion d'un indice.",
    examples: [
      {
        ja: "形が富士山に似ていることから、この山は「小富士」と呼ばれる。",
        fr: "Comme sa forme ressemble au mont Fuji, cette montagne est appelée « petit Fuji ».",
      },
      {
        ja: "道がぬれていることから、夜中に雨が降ったとわかる。",
        fr: "La route est mouillée : on comprend qu'il a plu dans la nuit.",
      },
      {
        ja: "電気が消えていることから、留守だと思われる。",
        fr: "La lumière est éteinte : on peut supposer qu'il n'y a personne.",
      },
    ],
  },
  {
    id: "n2-dake-ni",
    level: "N2",
    pattern: "～だけに",
    meaning: "d'autant plus que",
    formation: "Forme familière / nom + だけに",
    explanation:
      "だけに : « justement parce que », la conséquence est à la mesure de la cause : 期待していただけに、残念だ (j'y croyais tant que c'est d'autant plus décevant).",
    examples: [
      {
        ja: "期待していただけに、負けて本当に悔しい。",
        fr: "J'y croyais tellement que cette défaite est d'autant plus rageante.",
      },
      {
        ja: "有名な店だけに、いつも混んでいる。",
        fr: "C'est un restaurant célèbre, alors forcément il y a toujours du monde.",
      },
      {
        ja: "子どもの頃から住んでいる町だけに、愛着がある。",
        fr: "C'est la ville où je vis depuis l'enfance, alors j'y suis d'autant plus attaché.",
      },
    ],
  },
  {
    id: "n2-amari",
    level: "N2",
    pattern: "～あまり／～ばかりに",
    meaning: "à force de, juste parce que",
    formation: "Nom の / forme familière + あまり　／　forme familière + ばかりに",
    explanation:
      "あまり : un sentiment excessif entraîne une conséquence : 緊張のあまり、声が出なかった. ばかりに : une seule petite cause a eu une mauvaise conséquence : パスワードを忘れたばかりに、仕事ができなかった.",
    examples: [
      { ja: "緊張のあまり、何も言えなかった。", fr: "J'étais si nerveux·se que je n'ai rien pu dire." },
      {
        ja: "パスワードを忘れたばかりに、一日中仕事ができなかった。",
        fr: "Juste parce que j'avais oublié mon mot de passe, je n'ai pas pu travailler de la journée.",
      },
      { ja: "心配のあまり、夜も眠れなかった。", fr: "J'étais si inquiet que je n'ai pas pu dormir de la nuit." },
    ],
  },
  {
    id: "n2-nai-koto-ni-wa",
    level: "N2",
    pattern: "～ないことには",
    meaning: "tant qu'on n'a pas",
    formation: "Verbe en ない + ことには + négatif",
    explanation:
      "ないことには : « tant qu'on n'a pas… », la suite est impossible : 実際に見ないことには、わからない. Le sens est proche de なければ, mais ないことには insiste : sans cette condition, rien n'est possible.",
    examples: [
      {
        ja: "実際に使ってみないことには、良さはわからない。",
        fr: "Tant qu'on ne l'a pas vraiment essayé, on ne peut pas en juger les qualités.",
      },
      {
        ja: "社長が来ないことには、会議が始められない。",
        fr: "Tant que le directeur n'est pas là, on ne peut pas commencer la réunion.",
      },
      {
        ja: "先生に聞かないことには、正しい答えはわからない。",
        fr: "Tant qu'on n'a pas demandé au professeur, on ne peut pas connaître la bonne réponse.",
      },
    ],
  },
  {
    id: "n2-toshite-mo",
    level: "N2",
    pattern: "～としても／～にしても",
    meaning: "même à supposer que",
    formation: "Forme familière + としても　／　nom + にしても",
    explanation:
      "としても : « même à supposer que » : 今から急いだとしても、間に合わないだろう. にしても a un sens proche, souvent avec un nom : 冗談にしても、ひどい. Avec としても, l'hypothèse ne change rien à la conclusion. にしても admet aussi à moitié un fait réel : 忙しいにしても、電話くらいできるでしょう.",
    examples: [
      {
        ja: "今からタクシーに乗ったとしても、間に合わないだろう。",
        fr: "Même en prenant un taxi maintenant, on n'arrivera sans doute pas à temps.",
      },
      { ja: "冗談にしても、言いすぎだ。", fr: "Même pour une plaisanterie, c'est aller trop loin." },
      { ja: "雨が降ったとしても、試合は中止しない。", fr: "Même s'il pleut, le match ne sera pas annulé." },
    ],
  },
  {
    id: "n2-mono-nara",
    level: "N2",
    pattern: "～ものなら／～限り",
    meaning: "si seulement, tant que",
    formation: "Potentiel + ものなら (si seulement)　／　forme familière + 限り (tant que)",
    explanation:
      "ものなら après un potentiel : un souhait difficile à réaliser : 戻れるものなら、学生時代に戻りたい. 限り : « tant que » une condition dure : 生きている限り、あきらめない.",
    examples: [
      {
        ja: "できるものなら、もう一度やり直したい。",
        fr: "Si seulement c'était possible, j'aimerais tout recommencer.",
      },
      { ja: "体が元気な限り、働き続けたい。", fr: "Tant que je suis en bonne santé, je veux continuer à travailler." },
      {
        ja: "戻れるものなら、子どもの頃に戻りたい。",
        fr: "Si seulement c'était possible, je retournerais en enfance.",
      },
    ],
  },
  {
    id: "n2-mono-da",
    level: "N2",
    pattern: "～ものだ",
    meaning: "c'est dans l'ordre des choses ; souvenir d'une habitude",
    formation:
      "Dictionnaire + ものだ (en général)　／　verbe en た + ものだ (souvenir)　／　+ ものではない (ça ne se fait pas)",
    explanation:
      "ものだ énonce une vérité générale ou ce qui se fait : 時間がたつのは早いものだ. Au négatif, un interdit social : そんな言い方をするものではない. Après la forme en た, il évoque un souvenir nostalgique : 子どものころ、よくこの公園で遊んだものだ.",
    examples: [
      { ja: "時間がたつのは早いものだ。", fr: "Le temps passe vite, c'est ainsi." },
      { ja: "子どものころ、よくこの公園で遊んだものだ。", fr: "Enfant, je jouais souvent dans ce parc." },
      { ja: "目上の人にそんな言い方をするものではない。", fr: "On ne parle pas comme ça à ses aînés." },
    ],
  },
  {
    id: "n2-koto-da",
    level: "N2",
    pattern: "～ことだ",
    meaning: "le mieux, c'est de",
    formation: "Dictionnaire / ない + ことだ",
    explanation:
      "ことだ donne un conseil direct, souvent d'une personne expérimentée : 上手になりたければ、毎日練習することだ. C'est un conseil direct, souvent d'un aîné à un plus jeune. Avec un supérieur, on préfère ～たほうがいいと思います.",
    examples: [
      { ja: "合格したければ、毎日勉強することだ。", fr: "Si tu veux réussir, le mieux est d'étudier tous les jours." },
      { ja: "風邪のときは、無理をしないことだ。", fr: "Quand on est enrhumé, le mieux est de ne pas forcer." },
      { ja: "上手になりたいなら、たくさん話すことだ。", fr: "Si tu veux progresser, le mieux est de parler beaucoup." },
    ],
  },
  {
    id: "n2-koto-wa-nai",
    level: "N2",
    pattern: "～ことはない",
    meaning: "pas la peine",
    formation: "Dictionnaire + ことはない",
    explanation:
      "ことはない : « pas la peine de », on rassure : 心配することはない (inutile de t'inquiéter). ことはない rassure : ce n'est pas nécessaire. Ne le confonds pas avec たことはない, qui parle d'une expérience jamais vécue.",
    examples: [
      { ja: "簡単な試験だから、心配することはない。", fr: "C'est un examen facile : pas la peine de t'inquiéter." },
      { ja: "君が謝ることはないよ。", fr: "Tu n'as pas à t'excuser." },
      { ja: "まだ時間があるから、急ぐことはない。", fr: "Il reste du temps, pas la peine de se presser." },
    ],
  },
  {
    id: "n2-nikanshite",
    level: "N2",
    pattern: "～に関して",
    meaning: "concernant",
    formation: "Nom + に関して　／　devant un nom : に関する",
    explanation:
      "に関して = について en plus formel, le style des rapports et des annonces. Devant un nom : に関する. Dans les mails de travail, この件に関して (au sujet de cette affaire) ouvre souvent une demande ou une réponse.",
    examples: [
      { ja: "この件に関して、ご意見をお聞かせください。", fr: "Merci de nous faire part de votre avis sur ce point." },
      { ja: "環境問題に関する本を読んだ。", fr: "J'ai lu un livre sur les problèmes d'environnement." },
      {
        ja: "新しい制度に関して、説明会を開きます。",
        fr: "Nous organisons une réunion d'information concernant le nouveau système.",
      },
    ],
  },
  {
    id: "n2-ni-motozuite",
    level: "N2",
    pattern: "～に基づいて／～をもとに",
    meaning: "sur la base de",
    formation: "Nom + に基づいて (d'après, conformément à)　／　nom + をもとに(して) (à partir de)",
    explanation:
      "に基づいて : en respectant une base solide (règles, données, faits) : 法律に基づいて判断する. をもとに : en s'inspirant d'une source pour créer autre chose : 実話をもとにした映画.",
    examples: [
      { ja: "法律に基づいて判断します。", fr: "Nous jugerons conformément à la loi." },
      { ja: "この映画は実話をもとに作られた。", fr: "Ce film a été tiré d'une histoire vraie." },
      {
        ja: "アンケートの結果に基づいて、商品を改良した。",
        fr: "Nous avons amélioré le produit d'après les résultats du questionnaire.",
      },
    ],
  },
  {
    id: "n2-ni-sotte",
    level: "N2",
    pattern: "～に沿って",
    meaning: "le long de, en suivant",
    formation: "Nom + に沿って",
    explanation:
      "に沿って : « le long de » (川に沿って歩く), ou « en suivant » un plan, une demande : 計画に沿って進める. 沿う veut dire « longer, suivre » : 川沿い (le long de la rivière) et 線路沿い (le long de la voie ferrée) sont très courants.",
    examples: [
      { ja: "川に沿って、桜の木が並んでいる。", fr: "Des cerisiers sont alignés le long de la rivière." },
      { ja: "計画に沿って、作業を進めてください。", fr: "Avancez dans le travail en suivant le plan." },
      { ja: "海岸に沿って、道が続いている。", fr: "La route longe la côte." },
    ],
  },
  {
    id: "n2-te-tamaranai",
    level: "N2",
    pattern: "～てたまらない／～てしょうがない",
    meaning: "insupportable",
    formation: "Adjectif ou verbe en て + たまらない / しょうがない",
    explanation:
      "てたまらない : un sentiment ou une sensation insupportable tant il est fort : 暑くてたまらない. てしょうがない : même sens, plus familier (écrit : てしかたがない) : 眠くてしょうがない.",
    examples: [
      { ja: "合格して、うれしくてたまらない。", fr: "J'ai réussi, je suis fou·folle de joie." },
      {
        ja: "昨日あまり寝ていないので、眠くてしょうがない。",
        fr: "Je n'ai presque pas dormi hier, je tombe de sommeil.",
      },
      { ja: "一人暮らしで、寂しくてたまらない。", fr: "Je vis seul et la solitude me pèse terriblement." },
    ],
  },
  {
    id: "n2-te-nara-nai",
    level: "N2",
    pattern: "～てならない",
    meaning: "malgré soi",
    formation: "Verbe ou adjectif en て + ならない",
    explanation:
      "てならない : un sentiment qui s'impose malgré soi, plutôt écrit : 将来が心配でならない, あの日のことが思い出されてならない. C'est plus écrit et plus fort que てたまらない. On l'emploie surtout avec des sentiments (心配, 残念) et avec 思える ou 気がする.",
    examples: [
      { ja: "息子の将来が心配でならない。", fr: "L'avenir de mon fils m'inquiète énormément." },
      { ja: "あの日のことが思い出されてならない。", fr: "Je ne peux m'empêcher de repenser à ce jour-là." },
      { ja: "試験の結果が気になってならない。", fr: "Les résultats de l'examen me préoccupent énormément." },
    ],
  },
  {
    id: "n1-sura",
    level: "N1",
    pattern: "～すら／～さえ",
    meaning: "même",
    formation: "Nom + すら / さえ　／　さえ ～ば (il suffit que)",
    explanation:
      "すら (écrit) et さえ : « même », pour un exemple extrême : 名前すら書けない (il ne sait même pas écrire son nom). さえ～ば : « il suffit que » : 時間さえあれば、行ける.",
    examples: [
      { ja: "疲れて、立つことすらできなかった。", fr: "J'étais si épuisé·e que je ne pouvais même pas me lever." },
      {
        ja: "お金さえあれば、何でもできると思っている。",
        fr: "Il pense qu'il suffit d'avoir de l'argent pour tout faire.",
      },
      { ja: "彼は自分の名前すら書けない。", fr: "Il ne sait même pas écrire son propre nom." },
    ],
  },
  {
    id: "n1-dani",
    level: "N1",
    pattern: "～だに",
    meaning: "rien que de",
    formation: "想像する・考える・思い出す + だに　／　夢にだに思わない",
    explanation:
      "だに (très écrit) : « rien que de… » ou « même pas » : 想像するだに恐ろしい (rien que d'y penser, ça fait peur). Il est figé avec quelques verbes : 想像する, 考える, 思い出す, et 夢にだに思わない.",
    examples: [
      { ja: "事故のことは、思い出すだに恐ろしい。", fr: "Rien que de repenser à l'accident, j'en ai des frissons." },
      { ja: "優勝するとは、夢にだに思わなかった。", fr: "Je n'aurais même pas osé rêver de gagner." },
      {
        ja: "地球が温暖化した未来は、想像するだに恐ろしい。",
        fr: "Rien que d'imaginer l'avenir d'une Terre réchauffée, j'ai peur.",
      },
    ],
  },
  {
    id: "n1-o-oite",
    level: "N1",
    pattern: "～をおいて",
    meaning: "personne d'autre que",
    formation: "Nom + をおいて + ほかに～ない",
    explanation:
      "をおいてほかにない : il n'y a personne d'autre que… : この役ができるのは、彼女をおいてほかにいない. C'est un éloge fort : rien ne peut remplacer ce qu'on cite. Le style est écrit ou solennel.",
    examples: [
      { ja: "この役ができるのは、彼女をおいてほかにいない。", fr: "Personne d'autre qu'elle ne peut jouer ce rôle." },
      {
        ja: "留学するなら、今をおいてほかにない。",
        fr: "Si je dois partir étudier à l'étranger, c'est maintenant ou jamais.",
      },
      {
        ja: "この問題を解決できるのは、田中さんをおいてほかにいない。",
        fr: "Personne d'autre que Tanaka ne peut résoudre ce problème.",
      },
    ],
  },
  {
    id: "n1-ni-kagitta-koto-de-wa-nai",
    level: "N1",
    pattern: "～に限ったことではない",
    meaning: "pas propre à",
    formation: "Nom + に限ったことではない",
    explanation:
      "に限ったことではない : « ce n'est pas propre à… », le problème est plus général : 人手不足は日本に限ったことではない. On l'emploie souvent pour un problème : on montre qu'il est général et qu'il ne faut pas en accuser un seul cas.",
    examples: [
      { ja: "人手不足は日本に限ったことではない。", fr: "Le manque de main-d'œuvre n'est pas propre au Japon." },
      { ja: "彼の遅刻は今日に限ったことではない。", fr: "Ce n'est pas la première fois qu'il est en retard." },
      {
        ja: "子どもの読書離れは、この町に限ったことではない。",
        fr: "Le désintérêt des enfants pour la lecture n'est pas propre à cette ville.",
      },
    ],
  },
  {
    id: "n1-ni-itatte-wa",
    level: "N1",
    pattern: "～に至っては",
    meaning: "quant à…, c'est pire",
    formation: "Nom + に至っては",
    explanation:
      "に至っては : on cite le cas le plus extrême d'une série, souvent négatif : 弟に至っては、お湯も沸かせない. Le cas cité est le pire, ou le plus étonnant, d'une série déjà évoquée. Le ton est souvent critique ou ironique.",
    examples: [
      {
        ja: "みんな遅れたが、田中さんに至っては来もしなかった。",
        fr: "Tout le monde était en retard, et Tanaka, lui, n'est même pas venu.",
      },
      {
        ja: "兄は料理が苦手で、弟に至ってはお湯も沸かせない。",
        fr: "Mon grand frère cuisine mal, et le petit ne sait même pas faire bouillir de l'eau.",
      },
      {
        ja: "物価が上がり、野菜に至っては去年の倍になった。",
        fr: "Les prix ont augmenté ; quant aux légumes, ils ont carrément doublé depuis l'an dernier.",
      },
    ],
  },
  {
    id: "n1-o-kawakiri-ni",
    level: "N1",
    pattern: "～を皮切りに",
    meaning: "point de départ",
    formation: "Nom + を皮切りに",
    explanation:
      "を皮切りに : le point de départ d'une série d'événements : 東京公演を皮切りに、全国ツアーが始まった. On l'emploie surtout pour des événements publics : tournées, ventes, campagnes. Les événements suivants sont de même nature.",
    examples: [
      {
        ja: "東京公演を皮切りに、全国ツアーが始まった。",
        fr: "La tournée nationale a commencé par un concert à Tokyo.",
      },
      { ja: "彼の発言を皮切りに、次々と意見が出た。", fr: "À partir de sa remarque, les avis se sont enchaînés." },
      {
        ja: "大阪店を皮切りに、全国に店を広げた。",
        fr: "En commençant par sa boutique d'Osaka, l'enseigne s'est étendue dans tout le pays.",
      },
    ],
  },
  {
    id: "n1-to-mo-aro-u",
    level: "N1",
    pattern: "～ともあろう",
    meaning: "quelqu'un de ce rang, et pourtant",
    formation: "Nom (rang) + ともあろう + 者・人 + が",
    explanation:
      "ともあろう者が : « quelqu'un de ce rang, et pourtant… », un reproche : 教師ともあろう者が、うそをつくとは. La phrase finit souvent par とは ou なんて, qui marquent l'indignation : ～ともあろう者が～とは (qu'un… puisse…).",
    examples: [
      { ja: "警察官ともあろう者が、法律を破るなんて。", fr: "Un policier qui enfreint la loi, c'est impensable." },
      {
        ja: "大臣ともあろう人が、そんな発言をするべきではない。",
        fr: "Un ministre ne devrait pas tenir de tels propos.",
      },
      { ja: "医者ともあろう者が、たばこを吸うとは。", fr: "Un médecin qui fume, c'est un comble." },
    ],
  },
  {
    id: "n1-taru",
    level: "N1",
    pattern: "～たる",
    meaning: "digne de ce nom",
    formation: "Nom + たる + 者",
    explanation:
      "たる : « en tant que, digne de ce nom », pour ce qu'un rang exige : 医者たる者、患者の命を第一に考えるべきだ. C'est très écrit et solennel : on rappelle ce que doit être quelqu'un digne de son rôle. La suite contient souvent べきだ.",
    examples: [
      {
        ja: "医者たる者、患者の命を第一に考えるべきだ。",
        fr: "Un médecin digne de ce nom doit faire passer la vie des patients avant tout.",
      },
      { ja: "リーダーたる者は、責任から逃げてはいけない。", fr: "Un vrai chef ne doit pas fuir ses responsabilités." },
      {
        ja: "教師たる者、生徒の手本でなければならない。",
        fr: "Un enseignant digne de ce nom doit être un modèle pour ses élèves.",
      },
    ],
  },
  {
    id: "n1-ta-tokoro-de",
    level: "N1",
    pattern: "～たところで",
    meaning: "ça ne servirait à rien",
    formation: "Verbe en た + ところで + résultat inutile",
    explanation:
      "たところで : « même si on le faisait, ça ne servirait à rien » : 今から急いだところで、間に合わない. La suite est presque toujours négative ou décevante. On le combine souvent avec いくら ou どんなに : いくら頼んだところで、無理だ.",
    examples: [
      {
        ja: "今さら謝ったところで、許してもらえないだろう。",
        fr: "Même si je m'excusais maintenant, il ne me pardonnerait sans doute pas.",
      },
      { ja: "いくら説明したところで、彼は聞かない。", fr: "J'aurais beau lui expliquer, il n'écoutera pas." },
      {
        ja: "今から走ったところで、電車には間に合わない。",
        fr: "Même en courant maintenant, je n'aurai pas le train.",
      },
    ],
  },
  {
    id: "n1-de-are",
    level: "N1",
    pattern: "～であれ／～であろうと",
    meaning: "quel que soit",
    formation: "Nom + であれ / であろうと",
    explanation:
      "であれ / であろうと : « quel que soit », rien ne change : 誰であれ、規則は守るべきだ. Avec deux noms : Aであれ Bであれ (que ce soit A ou B). C'est la version écrite de でも : 誰であれ = 誰でも.",
    examples: [
      { ja: "理由が何であれ、暴力は許されない。", fr: "Quelle qu'en soit la raison, la violence est inacceptable." },
      { ja: "相手が社長であろうと、言うべきことは言う。", fr: "Même face au directeur, je dis ce qui doit être dit." },
      { ja: "雨であれ雪であれ、配達は休まない。", fr: "Qu'il pleuve ou qu'il neige, la livraison ne s'arrête pas." },
    ],
  },
  {
    id: "n1-o-mono-to-mo-sezu",
    level: "N1",
    pattern: "～をものともせず",
    meaning: "en bravant",
    formation: "Nom (obstacle) + をものともせず(に)",
    explanation:
      "をものともせず : « en bravant », un obstacle n'arrête pas quelqu'un, c'est un éloge : 怪我をものともせず、最後まで走った. C'est un éloge du courage face à un obstacle (blessure, tempête, critiques). On ne l'emploie pas pour parler de soi.",
    examples: [
      { ja: "彼は怪我をものともせず、最後まで戦った。", fr: "Malgré sa blessure, il s'est battu jusqu'au bout." },
      { ja: "登山隊は嵐をものともせず、頂上を目指した。", fr: "Bravant la tempête, l'expédition a visé le sommet." },
      {
        ja: "彼女は周囲の批判をものともせず、自分の道を進んだ。",
        fr: "Bravant les critiques de son entourage, elle a suivi sa propre voie.",
      },
    ],
  },
  {
    id: "n1-mo-kamawazu",
    level: "N1",
    pattern: "～もかまわず",
    meaning: "sans se gêner",
    formation: "Nom / forme familière の + もかまわず",
    explanation:
      "もかまわず : « sans se soucier de », souvent pour un comportement sans gêne : 人目もかまわず泣いた. Le comportement gêne souvent les autres : on agit sans se soucier du regard ou des conséquences.",
    examples: [
      {
        ja: "彼女は人目もかまわず、大声で泣いた。",
        fr: "Elle a pleuré à grands cris, sans se soucier du regard des autres.",
      },
      {
        ja: "服がぬれるのもかまわず、子どもは雨の中で遊んだ。",
        fr: "Sans se soucier de mouiller ses vêtements, l'enfant a joué sous la pluie.",
      },
      {
        ja: "彼は夜中なのもかまわず、大きな音で音楽を聞いた。",
        fr: "Sans se soucier de l'heure tardive, il a écouté de la musique très fort.",
      },
    ],
  },
  {
    id: "n1-mono-o",
    level: "N1",
    pattern: "～ものを",
    meaning: "il aurait suffi de",
    formation: "Forme familière + ものを",
    explanation:
      "ものを : un regret ou un reproche : « alors que… » : 言ってくれれば手伝ったものを. Souvent en fin de phrase, avec un sous-entendu : alors que c'était si simple. Le ton est plein de regret ou de reproche.",
    examples: [
      { ja: "早く病院に行けばよかったものを。", fr: "Il aurait suffi d'aller plus tôt à l'hôpital…" },
      {
        ja: "相談してくれれば手伝ったものを、なぜ黙っていたのか。",
        fr: "Je t'aurais aidé si tu m'en avais parlé : pourquoi t'es-tu tu ?",
      },
      {
        ja: "一言謝れば済んだものを、彼は意地を張った。",
        fr: "Un simple mot d'excuse aurait suffi, mais il s'est entêté.",
      },
    ],
  },
  {
    id: "n1-nai-made-mo",
    level: "N1",
    pattern: "～ないまでも",
    meaning: "sans aller jusqu'à… au moins",
    formation: "Verbe en ない + までも",
    explanation:
      "ないまでも : « sans aller jusqu'à…, au moins… » : 毎日とは言わないまでも、週に三回は運動したい. La première partie est un idéal qu'on n'atteint pas ; la seconde, le minimum qu'on vise quand même.",
    examples: [
      {
        ja: "毎日とは言わないまでも、週に三回は運動したい。",
        fr: "Sans aller jusqu'à tous les jours, je voudrais faire du sport au moins trois fois par semaine.",
      },
      {
        ja: "優勝できないまでも、決勝には進みたい。",
        fr: "Sans forcément gagner, j'aimerais au moins atteindre la finale.",
      },
      {
        ja: "満点は取れないまでも、合格点は取りたい。",
        fr: "Sans viser la note maximale, je voudrais au moins avoir la moyenne.",
      },
    ],
  },
  {
    id: "n1-made-mo-nai",
    level: "N1",
    pattern: "～までもない",
    meaning: "inutile de",
    formation: "Dictionnaire + までもない",
    explanation:
      "までもない : c'est si évident qu'il est inutile de le faire : 言うまでもない (cela va sans dire). En début de phrase, 言うまでもなく (cela va sans dire) est une formule très courante.",
    examples: [
      { ja: "言うまでもなく、健康が一番大切だ。", fr: "Cela va sans dire, la santé passe avant tout." },
      {
        ja: "簡単な問題だから、先生に聞くまでもない。",
        fr: "C'est un problème facile, inutile de demander au professeur.",
      },
      { ja: "駅は近いので、タクシーを呼ぶまでもない。", fr: "La gare est proche, inutile d'appeler un taxi." },
    ],
  },
  {
    id: "n1-ga-saigo",
    level: "N1",
    pattern: "～が最後",
    meaning: "une fois que",
    formation: "Verbe en た + が最後 / ら最後",
    explanation:
      "たが最後 : « une fois que… », la suite est inévitable et souvent fâcheuse : 彼は寝たが最後、朝まで起きない. La suite décrit une situation sans retour, souvent fâcheuse. ら最後 est un peu plus familier.",
    examples: [
      { ja: "彼は一度寝たが最後、朝まで起きない。", fr: "Une fois endormi, il ne se réveille plus avant le matin." },
      {
        ja: "このお菓子は食べ始めたら最後、止まらない。",
        fr: "Avec ces gâteaux, une fois qu'on a commencé, impossible de s'arrêter.",
      },
      {
        ja: "彼にお金を貸したが最後、二度と戻ってこない。",
        fr: "Une fois qu'on lui a prêté de l'argent, on ne le revoit jamais.",
      },
    ],
  },
  {
    id: "n1-you-mono-nara",
    level: "N1",
    pattern: "～ようものなら",
    meaning: "si jamais",
    formation: "Forme volitive + ものなら",
    explanation:
      "ようものなら : « si jamais on osait… », la conséquence serait grave : 遅刻しようものなら、先生に怒られる. La forme volitive marque une hypothèse peu probable, aux conséquences graves. On l'emploie souvent pour mettre en garde.",
    examples: [
      {
        ja: "あの先生の前で居眠りしようものなら、大変なことになる。",
        fr: "Si jamais on s'endormait devant ce professeur, ce serait terrible.",
      },
      {
        ja: "少しでも遅れようものなら、置いていかれる。",
        fr: "Si jamais on est un tant soit peu en retard, on se fait laisser derrière.",
      },
      {
        ja: "母に口答えしようものなら、ひどく叱られる。",
        fr: "Si jamais je réponds à ma mère, je me fais gronder sévèrement.",
      },
    ],
  },
  {
    id: "n1-ba-sore-made-da",
    level: "N1",
    pattern: "～ばそれまでだ",
    meaning: "tout serait perdu",
    formation: "Forme en ば + それまでだ",
    explanation:
      "ばそれまでだ : « si…, c'en est fini », tout l'effort devient inutile : いくら練習しても、本番で緊張すればそれまでだ. Une seule faiblesse suffit à tout gâcher : どんなにいい計画でも、実行しなければそれまでだ.",
    examples: [
      {
        ja: "いくら練習しても、本番で緊張すればそれまでだ。",
        fr: "On a beau s'entraîner, si on panique le jour J, tout est perdu.",
      },
      {
        ja: "高いカメラも、使わなければそれまでだ。",
        fr: "Même un appareil photo coûteux ne sert à rien si on ne s'en sert pas.",
      },
      {
        ja: "どんなにいい計画でも、実行しなければそれまでだ。",
        fr: "Le meilleur des plans ne sert à rien si on ne le met pas en œuvre.",
      },
    ],
  },
  {
    id: "n1-zu-ni-wa-oka-nai",
    level: "N1",
    pattern: "～ずにはおかない",
    meaning: "provoque forcément",
    formation: "Verbe en ない sans ない + ずにはおかない",
    explanation:
      "ずにはおかない : une chose provoque forcément une réaction : この映画は人を泣かせずにはおかない. Avec une volonté ferme : 警察は犯人を捕まえずにはおかない (la police ne le laissera pas filer).",
    examples: [
      { ja: "この映画は見る人を泣かせずにはおかない。", fr: "Ce film ne peut que faire pleurer ceux qui le voient." },
      { ja: "警察は必ず犯人を捕まえずにはおかないだろう。", fr: "La police ne manquera pas d'arrêter le coupable." },
      {
        ja: "彼の演説は聞く人の心を動かさずにはおかない。",
        fr: "Son discours ne peut que toucher ceux qui l'écoutent.",
      },
    ],
  },
  {
    id: "n1-kiwamarinai",
    level: "N1",
    pattern: "～極まりない／～の極み",
    meaning: "au plus haut point",
    formation: "Adjectif en な + 極まりない　／　nom + の極み",
    explanation:
      "極まりない : « on ne peut plus… », souvent négatif : 失礼極まりない (d'une impolitesse sans nom). の極み : « le comble de » : 光栄の極み (le plus grand des honneurs).",
    examples: [
      { ja: "彼の態度は失礼極まりない。", fr: "Son attitude est d'une impolitesse sans nom." },
      {
        ja: "このような賞をいただき、光栄の極みです。",
        fr: "Recevoir un tel prix est pour moi le plus grand des honneurs.",
      },
      { ja: "飲酒運転は危険極まりない。", fr: "Conduire en état d'ivresse est on ne peut plus dangereux." },
    ],
  },
  {
    id: "n1-to-ittara-nai",
    level: "N1",
    pattern: "～といったらない",
    meaning: "on ne peut plus…",
    formation: "Nom / adjectif + といったらない",
    explanation:
      "といったらない : un sentiment indescriptible tant il est fort : 恥ずかしいといったらない. On l'emploie à l'oral comme à l'écrit, pour un sentiment ou une qualité trop forte pour être décrite.",
    examples: [
      {
        ja: "人前で転んだときの恥ずかしさといったらなかった。",
        fr: "Quand je suis tombé·e devant tout le monde, j'avais une de ces hontes !",
      },
      { ja: "頂上から見た景色の美しさといったらない。", fr: "La beauté du paysage vu du sommet est indescriptible." },
      {
        ja: "一人で留守番をしていた夜の心細さといったらなかった。",
        fr: "Le soir où je gardais seul la maison, je me sentais terriblement inquiet.",
      },
    ],
  },
  {
    id: "n1-ga-tera",
    level: "N1",
    pattern: "～がてら",
    meaning: "en profitant de",
    formation: "Verbe sans ます / nom + がてら",
    explanation:
      "がてら : on profite d'une action pour en faire une autre, dans la même sortie : 散歩がてら、パンを買いに行く. La première activité est la principale, et on en profite pour faire la seconde. C'est plutôt oral.",
    examples: [
      {
        ja: "散歩がてら、駅前の本屋に寄った。",
        fr: "En faisant ma promenade, je suis passé·e à la librairie devant la gare.",
      },
      {
        ja: "友達を駅まで送りがてら、買い物をした。",
        fr: "En raccompagnant mon ami à la gare, j'en ai profité pour faire des courses.",
      },
      {
        ja: "花見がてら、公園でお弁当を食べた。",
        fr: "En allant admirer les cerisiers, nous avons pique-niqué au parc.",
      },
    ],
  },
  {
    id: "n1-katagata",
    level: "N1",
    pattern: "～かたがた",
    meaning: "par la même occasion (poli)",
    formation: "Nom (remerciement, salutation, rapport) + かたがた",
    explanation:
      "かたがた : « à l'occasion de », très poli, dans les lettres et les visites : お礼かたがた、ご挨拶に伺います. C'est bien plus poli que がてら, qui s'emploie dans la vie de tous les jours.",
    examples: [
      {
        ja: "お礼かたがた、ご挨拶に伺いました。",
        fr: "Je suis venu·e vous saluer, et vous remercier par la même occasion.",
      },
      { ja: "ご報告かたがた、お手紙を差し上げます。", fr: "Je vous écris, notamment pour vous tenir informé·e." },
      {
        ja: "お見舞いかたがた、先生のお宅を訪ねた。",
        fr: "Je suis passé chez mon professeur, notamment pour prendre de ses nouvelles.",
      },
    ],
  },
  {
    id: "n1-ya-inaya",
    level: "N1",
    pattern: "～や否や",
    meaning: "à peine… que",
    formation: "Dictionnaire + や否や / や",
    explanation:
      "や否や : « à peine … que », très écrit : ベルが鳴るや否や、学生たちは教室を飛び出した. C'est très écrit. La suite décrit un fait passé, souvent soudain.",
    examples: [
      {
        ja: "ベルが鳴るや否や、学生たちは教室を飛び出した。",
        fr: "À peine la sonnerie retentit-elle que les élèves se ruèrent hors de la classe.",
      },
      {
        ja: "ドアが開くや否や、客が店に殺到した。",
        fr: "À peine la porte ouverte, les clients se sont précipités dans le magasin.",
      },
      {
        ja: "彼は電話を切るや否や、家を飛び出した。",
        fr: "À peine eut-il raccroché qu'il se précipita hors de chez lui.",
      },
    ],
  },
  {
    id: "n1-nari",
    level: "N1",
    pattern: "～なり",
    meaning: "aussitôt (réaction inattendue)",
    formation: "Dictionnaire + なり",
    explanation:
      "なり : juste après une action, une autre, souvent surprenante, faite par la même personne : 彼は部屋に入るなり、泣き出した. Contrairement à や否や, なり ne s'emploie pas pour ses propres actions : la scène est observée de l'extérieur.",
    examples: [
      { ja: "彼は家に帰るなり、部屋に閉じこもった。", fr: "À peine rentré, il s'est enfermé dans sa chambre." },
      { ja: "娘は私の顔を見るなり、泣き出した。", fr: "Dès qu'elle a vu mon visage, ma fille s'est mise à pleurer." },
      {
        ja: "父は帰ってくるなり、ソファーで寝てしまった。",
        fr: "À peine rentré, mon père s'est endormi sur le canapé.",
      },
    ],
  },
  {
    id: "n1-soba-kara",
    level: "N1",
    pattern: "～そばから",
    meaning: "aussitôt défait",
    formation: "Dictionnaire / verbe en た + そばから",
    explanation:
      "そばから : à peine fait, c'est défait, encore et encore : 片付けるそばから、子どもが散らかす. On l'emploie surtout pour se plaindre d'une situation qui se répète sans fin.",
    examples: [
      {
        ja: "片付けるそばから、子どもが部屋を散らかす。",
        fr: "À peine j'ai rangé que les enfants remettent du désordre.",
      },
      { ja: "覚えたそばから忘れてしまう。", fr: "J'oublie aussitôt ce que je viens d'apprendre." },
      {
        ja: "雪かきをするそばから、また雪が積もる。",
        fr: "À peine ai-je déblayé la neige qu'elle s'accumule de nouveau.",
      },
    ],
  },
  {
    id: "n1-o-motte",
    level: "N1",
    pattern: "～をもって",
    meaning: "par, en ce jour",
    formation: "Nom + をもって (au moyen de ; à la date de)",
    explanation:
      "をもって : « au moyen de » (書面をもって通知する) ou, avec une date, « en ce jour » : 本日をもって閉店いたします. Très formel : annonces officielles, cérémonies.",
    examples: [
      { ja: "本日をもって、閉店いたします。", fr: "Le magasin ferme définitivement ce jour." },
      { ja: "結果は書面をもってお知らせします。", fr: "Les résultats vous seront communiqués par écrit." },
      { ja: "三月三十一日をもって、退職いたします。", fr: "Je quitterai mes fonctions le 31 mars." },
    ],
  },
  {
    id: "n1-ni-terashite",
    level: "N1",
    pattern: "～に照らして",
    meaning: "à la lumière de",
    formation: "Nom (règle, expérience) + に照らして",
    explanation:
      "に照らして : « à la lumière de », on compare avec une référence : 規則に照らして判断する. Devant un nom, on dit に照らした : 法律に照らした判断 (un jugement conforme à la loi).",
    examples: [
      { ja: "過去の例に照らして、慎重に判断した。", fr: "Nous avons jugé avec prudence, à la lumière des cas passés." },
      { ja: "規則に照らして、処分を決める。", fr: "La sanction sera décidée conformément au règlement." },
      {
        ja: "自分の経験に照らして、アドバイスをした。",
        fr: "J'ai donné des conseils à la lumière de ma propre expérience.",
      },
    ],
  },
  {
    id: "n1-beku",
    level: "N1",
    pattern: "～べく",
    meaning: "afin de",
    formation: "Dictionnaire + べく　（する → すべく）",
    explanation:
      "べく : « afin de », écrit et soutenu, pour un but volontaire : 夢を実現すべく、努力を続ける. C'est un but écrit et formel. Après する, on dit すべく (ou するべく).",
    examples: [
      { ja: "夢を実現すべく、毎日努力している。", fr: "Afin de réaliser son rêve, il fait des efforts chaque jour." },
      {
        ja: "真相を明らかにすべく、調査が始まった。",
        fr: "Une enquête a été ouverte afin de faire la lumière sur la vérité.",
      },
      {
        ja: "新しい市場を開拓すべく、海外に支社を作った。",
        fr: "Afin de conquérir de nouveaux marchés, l'entreprise a ouvert une filiale à l'étranger.",
      },
    ],
  },
  {
    id: "n1-n-ga-tame",
    level: "N1",
    pattern: "～んがため",
    meaning: "dans le seul but de",
    formation: "Verbe en ない sans ない + んがため(に)　（する → せんがため）",
    explanation:
      "んがため : « dans le seul but de », très écrit et fort, pour un but qu'on veut atteindre à tout prix : 勝たんがため、手段を選ばない. C'est très littéraire. Le but est poursuivi avec acharnement, parfois sans regarder aux moyens.",
    examples: [
      {
        ja: "勝たんがために、彼は手段を選ばなかった。",
        fr: "Pour gagner à tout prix, il n'a reculé devant aucun moyen.",
      },
      { ja: "生きんがため、彼らは懸命に働いた。", fr: "Pour survivre, ils ont travaillé de toutes leurs forces." },
      {
        ja: "自分の意見を通さんがために、彼はうそまでついた。",
        fr: "Pour imposer son avis à tout prix, il est allé jusqu'à mentir.",
      },
    ],
  },
  {
    id: "n1-yueni",
    level: "N1",
    pattern: "～ゆえ(に)",
    meaning: "en raison de",
    formation: "Nom (の) / forme familière + ゆえ(に)",
    explanation:
      "ゆえに : « en raison de », style écrit ou littéraire : 若さゆえの過ち (une erreur de jeunesse). Après un verbe, on ajoute souvent が : 正直であるがゆえに (justement parce qu'il est honnête).",
    examples: [
      { ja: "若さゆえの過ちだった。", fr: "C'était une erreur de jeunesse." },
      { ja: "資金不足のゆえに、計画は中止された。", fr: "En raison d'un manque de fonds, le projet a été abandonné." },
      {
        ja: "彼は正直であるがゆえに、損をすることが多い。",
        fr: "C'est justement parce qu'il est honnête qu'il est souvent perdant.",
      },
    ],
  },
  {
    id: "n1-ni-ataisuru",
    level: "N1",
    pattern: "～に値する",
    meaning: "mériter",
    formation: "Nom / dictionnaire + に値する",
    explanation:
      "に値する : « mériter », être digne de : 称賛に値する (mériter des éloges). Le nom qui précède désigne souvent un jugement : 称賛, 注目, 検討, 一読.",
    examples: [
      { ja: "彼の勇気は称賛に値する。", fr: "Son courage mérite des éloges." },
      { ja: "この本は一読に値する。", fr: "Ce livre mérite d'être lu." },
      { ja: "彼の意見は検討するに値する。", fr: "Son avis mérite d'être examiné." },
    ],
  },
  {
    id: "n1-ni-taru",
    level: "N1",
    pattern: "～に足る／～に足らない",
    meaning: "digne de, insignifiant",
    formation: "Dictionnaire / nom + に足る　／　取るに足らない (insignifiant)",
    explanation:
      "に足る : « suffisamment digne de » : 信頼するに足る人物. Au négatif, 取るに足らない : insignifiant. 取るに足らない veut dire « insignifiant », sans rapport avec le sens de « prendre ».",
    examples: [
      { ja: "彼は信頼するに足る人物だ。", fr: "C'est quelqu'un de digne de confiance." },
      { ja: "そんな取るに足らないことで悩むな。", fr: "Ne te tracasse pas pour une chose aussi insignifiante." },
      { ja: "この資料は信じるに足るものだ。", fr: "Ce document est digne de foi." },
    ],
  },
  {
    id: "n1-ni-wa-oyoba-nai",
    level: "N1",
    pattern: "～には及ばない",
    meaning: "pas la peine, ne pas égaler",
    formation: "Dictionnaire / nom + には及ばない",
    explanation:
      "には及ばない : « pas besoin de », formule polie pour décliner : わざわざ来るには及びません. Aussi « ne pas égaler » : 料理では母には及ばない. Pour décliner poliment une attention, c'est une formule élégante : お気遣いには及びません.",
    examples: [
      { ja: "わざわざお越しいただくには及びません。", fr: "Inutile de vous déplacer spécialement." },
      { ja: "料理の腕では、母には及ばない。", fr: "En cuisine, je n'arrive pas à la cheville de ma mère." },
      {
        ja: "この程度のけがなら、心配するには及びません。",
        fr: "Pour une blessure aussi légère, inutile de vous inquiéter.",
      },
    ],
  },
  {
    id: "n1-to-atte",
    level: "N1",
    pattern: "～とあって",
    meaning: "situation spéciale oblige",
    formation: "Forme familière / nom + とあって",
    explanation:
      "とあって : une situation spéciale explique ce qu'on observe, le style des reportages : 連休とあって、観光地は大混雑だ. Les circonstances citées sont souvent saisonnières ou exceptionnelles : 連休, 年末, セール, 初日.",
    examples: [
      {
        ja: "三連休とあって、空港は旅行客でいっぱいだ。",
        fr: "Week-end de trois jours oblige, l'aéroport est rempli de voyageurs.",
      },
      {
        ja: "人気歌手が来るとあって、会場は若者で埋まった。",
        fr: "Comme une chanteuse populaire venait, la salle s'est remplie de jeunes.",
      },
      { ja: "初雪とあって、子どもたちは大喜びだ。", fr: "Première neige oblige, les enfants sont fous de joie." },
    ],
  },
  {
    id: "n1-to-areba",
    level: "N1",
    pattern: "～とあれば",
    meaning: "s'il s'agit de",
    formation: "Forme familière / nom + とあれば",
    explanation:
      "とあれば : « s'il s'agit de… (alors je ferais tout) » : 子どものためとあれば、何でもする. La suite exprime une forte détermination : pour cette raison-là, on est prêt à tout.",
    examples: [
      {
        ja: "家族のためとあれば、どんな苦労もいとわない。",
        fr: "S'il s'agit de ma famille, je ne recule devant aucune peine.",
      },
      { ja: "必要とあれば、明日でも伺います。", fr: "S'il le faut, je passerai même demain." },
      { ja: "君の頼みとあれば、断れない。", fr: "Si c'est toi qui me le demandes, je ne peux pas refuser." },
    ],
  },
  {
    id: "n1-tomo-naku",
    level: "N1",
    pattern: "～ともなく",
    meaning: "sans y penser",
    formation: "Verbe + ともなく　／　interrogatif + ともなく",
    explanation:
      "ともなく : faire quelque chose sans y penser, sans intention : 見るともなくテレビを見ていた. Avec un interrogatif : どこからともなく (de nulle part, on ne sait d'où).",
    examples: [
      { ja: "見るともなく、窓の外を眺めていた。", fr: "Je regardais distraitement par la fenêtre." },
      { ja: "どこからともなく、いい匂いがしてきた。", fr: "Une bonne odeur est arrivée de nulle part." },
      { ja: "聞くともなく、隣の人の話を聞いていた。", fr: "J'écoutais distraitement la conversation de mes voisins." },
    ],
  },
];
