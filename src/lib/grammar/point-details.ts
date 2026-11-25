import type { LessonExample } from "@/lib/course/lessons";
import { LESSON_GRAMMAR_DETAILS } from "@/lib/grammar/lesson-point-details";

// Détails des points de grammaire, au format des leçons : règle avec la partie
// importante en couleur ([…]), exemples avec lecture et romaji, piège à
// éviter, et la leçon des cours qui l'enseigne. Lectures et romaji générés
// avec kuromoji puis relus et corrigés à la main ; vérifié par points.test.ts.
export type GrammarPointDetails = { formula: string; examples: LessonExample[]; tip: string; lessonId?: string };

const HAND_WRITTEN_DETAILS: Record<string, GrammarPointDetails> = {
  "n5-wa-desu": {
    formula: "Nom + [は] + Nom + [です]",
    examples: [
      {
        ja: "私[は]学生[です]。",
        reading: "わたし[は]がくせい[です]。",
        romaji: "Watashi [wa] gakusei [desu].",
        fr: "Je suis étudiant(e).",
      },
      {
        ja: "これ[は]私の本[です]。",
        reading: "これ[は]わたしのほん[です]。",
        romaji: "Kore [wa] watashi no hon [desu].",
        fr: "Ceci est mon livre.",
      },
    ],
    tip: "は se prononce [wa] quand c'est une particule (私は), et non « ha ».",
    lessonId: "se-presenter",
  },
  "n5-wo": {
    formula: "Nom + [を] + Verbe",
    examples: [
      { ja: "水[を]飲みます。", reading: "みず[を]のみます。", romaji: "Mizu [o] nomimasu.", fr: "Je bois de l'eau." },
      {
        ja: "毎朝、パン[を]食べます。",
        reading: "まいあさ、パン[を]たべます。",
        romaji: "Maiasa, pan [o] tabemasu.",
        fr: "Je mange du pain tous les matins.",
      },
    ],
    tip: "を se prononce « o ». Avec 好き, わかる ou ある, l'objet prend が et non を.",
    lessonId: "particules",
  },
  "n5-ni-he": {
    formula: "Lieu + [に]／[へ] + Verbe de déplacement",
    examples: [
      {
        ja: "学校[に]行きます。",
        reading: "がっこう[に]いきます。",
        romaji: "Gakkou [ni] ikimasu.",
        fr: "Je vais à l'école.",
      },
      {
        ja: "七時[に]起きます。",
        reading: "しちじ[に]おきます。",
        romaji: "Shichiji [ni] okimasu.",
        fr: "Je me lève à sept heures.",
      },
    ],
    tip: "に marque aussi un moment précis (七時に), mais pas avec 今日, 明日 ou 毎日.",
    lessonId: "particules",
  },
  "n5-de": {
    formula: "Nom + [で] + Verbe",
    examples: [
      {
        ja: "図書館[で]勉強します。",
        reading: "としょかん[で]べんきょうします。",
        romaji: "Toshokan [de] benkyou shimasu.",
        fr: "J'étudie à la bibliothèque.",
      },
      { ja: "バス[で]行きます。", reading: "バス[で]いきます。", romaji: "Basu [de] ikimasu.", fr: "J'y vais en bus." },
    ],
    tip: "[で] = lieu où l'on **fait** une action ; に = lieu où l'on **est** ou **va** : 図書館で勉強します, 図書館にいます.",
    lessonId: "particules",
  },
  "n5-ga-suki": {
    formula: "Nom + [が] + [好きです]",
    examples: [
      {
        ja: "猫[が好きです]。",
        reading: "ねこ[がすきです]。",
        romaji: "Neko [ga suki desu].",
        fr: "J'aime les chats.",
      },
      {
        ja: "私は日本の料理[が好きです]。",
        reading: "わたしはにほんのりょうり[がすきです]。",
        romaji: "Watashi wa Nihon no ryouri [ga suki desu].",
        fr: "J'aime la cuisine japonaise.",
      },
    ],
    tip: "好き est un adjectif en な : l'objet aimé prend [が], jamais を.",
    lessonId: "gouts-envies",
  },
  "n5-tai": {
    formula: "Verbe (base en ます sans ます) + [たいです]",
    examples: [
      {
        ja: "日本に行き[たいです]。",
        reading: "にほんにいき[たいです]。",
        romaji: "Nihon ni iki[tai desu].",
        fr: "Je veux aller au Japon.",
      },
      {
        ja: "何を食べ[たいです]か。",
        reading: "なにをたべ[たいです]か。",
        romaji: "Nani o tabe[tai desu] ka.",
        fr: "Qu'est-ce que tu veux manger ?",
      },
    ],
    tip: "たい se conjugue comme un adjectif en い : 行きたくないです, 行きたかったです.",
    lessonId: "n5-envies",
  },
  "n5-te-kudasai": {
    formula: "Verbe (forme て) + [ください]",
    examples: [
      {
        ja: "ここに名前を書い[てください]。",
        reading: "ここになまえをかい[てください]。",
        romaji: "Koko ni namae o kai[te kudasai].",
        fr: "Veuillez écrire votre nom ici.",
      },
      {
        ja: "ゆっくり話し[てください]。",
        reading: "ゆっくりはなし[てください]。",
        romaji: "Yukkuri hanashi[te kudasai].",
        fr: "Parlez lentement, s'il vous plaît.",
      },
    ],
    tip: "Attention à la forme en て : 行く → [行って], pas 行いて.",
    lessonId: "n5-forme-te",
  },
  "n5-te-iru": {
    formula: "Verbe (forme て) + [いる]",
    examples: [
      {
        ja: "今、本を読ん[でいます]。",
        reading: "いま、ほんをよん[でいます]。",
        romaji: "Ima, hon o yon[de imasu].",
        fr: "Je suis en train de lire un livre.",
      },
      {
        ja: "東京に住ん[でいます]。",
        reading: "とうきょうにすん[でいます]。",
        romaji: "Toukyou ni sun[de imasu].",
        fr: "J'habite à Tokyo.",
      },
    ],
    tip: "Le négatif de 知っています est [知りません], pas 知っていません.",
    lessonId: "n5-en-cours",
  },
  "n5-kara": {
    formula: "Proposition + [から]",
    examples: [
      {
        ja: "忙しいです[から]、行きません。",
        reading: "いそがしいです[から]、いきません。",
        romaji: "Isogashii desu [kara], ikimasen.",
        fr: "Comme je suis occupé, je n'y vais pas.",
      },
      {
        ja: "九時[から]仕事です。",
        reading: "きゅうじ[から]しごとです。",
        romaji: "Kyuuji [kara] shigoto desu.",
        fr: "Le travail commence à neuf heures.",
      },
    ],
    tip: "La raison vient **avant** から : 忙しいですから、行きません = je n'y vais pas parce que je suis occupé·e.",
    lessonId: "n5-raison-proposer",
  },
  "n5-mashou": {
    formula: "Verbe (base en ます) + [ましょう]",
    examples: [
      {
        ja: "一緒に食べ[ましょう]。",
        reading: "いっしょにたべ[ましょう]。",
        romaji: "Issho ni tabe[mashou].",
        fr: "Mangeons ensemble.",
      },
      {
        ja: "そろそろ帰り[ましょう]。",
        reading: "そろそろかえり[ましょう]。",
        romaji: "Sorosoro kaeri[mashou].",
        fr: "Rentrons, il se fait tard.",
      },
    ],
    tip: "Pour une invitation plus douce, qui laisse le choix : [～ませんか] (et si on… ?).",
    lessonId: "n5-raison-proposer",
  },
  "n5-te-mo-ii": {
    formula: "Verbe (forme て) + [もいいです]",
    examples: [
      {
        ja: "ここで写真を撮っ[てもいいです]か。",
        reading: "ここでしゃしんをとっ[てもいいです]か。",
        romaji: "Koko de shashin o tot[te mo ii desu] ka.",
        fr: "Puis-je prendre des photos ici ?",
      },
      {
        ja: "もう帰っ[てもいいです]。",
        reading: "もうかえっ[てもいいです]。",
        romaji: "Mou kaet[te mo ii desu].",
        fr: "Vous pouvez rentrer maintenant.",
      },
    ],
    tip: "Pour refuser poliment une demande de permission : すみません、ちょっと…",
    lessonId: "n5-permis-interdit",
  },
  "n5-naide-kudasai": {
    formula: "Verbe (forme ない) + [でください]",
    examples: [
      {
        ja: "ここで走ら[ないでください]。",
        reading: "ここではしら[ないでください]。",
        romaji: "Koko de hashira[naide kudasai].",
        fr: "Ne courez pas ici, s'il vous plaît.",
      },
      {
        ja: "心配し[ないでください]。",
        reading: "しんぱいし[ないでください]。",
        romaji: "Shinpai shi[naide kudasai].",
        fr: "Ne vous inquiétez pas.",
      },
    ],
    tip: "Les verbes en う donnent わない, pas あない : 買う → [買わないでください].",
    lessonId: "n5-permis-interdit",
  },
  "n5-aru-iru": {
    formula: "Lieu + に + Nom + が + あります (inanimé) / [います] (animé)",
    examples: [
      {
        ja: "机の上に本[があります]。",
        reading: "つくえのうえにほん[があります]。",
        romaji: "Tsukue no ue ni hon [ga arimasu].",
        fr: "Il y a un livre sur le bureau.",
      },
      {
        ja: "公園に子ども[がいます]。",
        reading: "こうえんにこども[がいます]。",
        romaji: "Kouen ni kodomo [ga imasu].",
        fr: "Il y a des enfants dans le parc.",
      },
    ],
    tip: "Une personne ou un animal prend toujours [います], même immobile : 犬がいます.",
    lessonId: "n5-il-y-a",
  },
  "n5-yori-hou-ga": {
    formula: "A + [より] + B + [のほうが] + Adjectif",
    examples: [
      {
        ja: "電車[より]バス[のほうが]安いです。",
        reading: "でんしゃ[より]バス[のほうが]やすいです。",
        romaji: "Densha [yori] basu [no hou ga] yasui desu.",
        fr: "Le bus est moins cher que le train.",
      },
      {
        ja: "夏[より]冬[のほうが]好きです。",
        reading: "なつ[より]ふゆ[のほうが]すきです。",
        romaji: "Natsu [yori] fuyu [no hou ga] suki desu.",
        fr: "Je préfère l'hiver à l'été.",
      },
    ],
    tip: "より suit ce qui est le **moins** : 電車よりバスのほうが安い = le bus est moins cher que le train.",
    lessonId: "n5-comparer",
  },
  "n4-koto-ga-aru": {
    formula: "Verbe (forme た) + [ことがある]",
    examples: [
      {
        ja: "富士山に登っ[たことがあります]。",
        reading: "ふじさんにのぼっ[たことがあります]。",
        romaji: "Fujisan ni nobot[ta koto ga arimasu].",
        fr: "J'ai déjà escaladé le mont Fuji.",
      },
      {
        ja: "寿司を食べ[たことがありません]。",
        reading: "すしをたべ[たことがありません]。",
        romaji: "Sushi o tabe[ta koto ga arimasen].",
        fr: "Je n'ai jamais mangé de sushi.",
      },
    ],
    tip: "Toujours la forme en た : 行く[ことがあります] veut dire « il m'arrive d'aller », pas « je suis déjà allé·e ».",
    lessonId: "n4-experiences",
  },
  "n4-nagara": {
    formula: "Verbe (base en ます) + [ながら]",
    examples: [
      {
        ja: "音楽を聞き[ながら]勉強します。",
        reading: "おんがくをきき[ながら]べんきょうします。",
        romaji: "Ongaku o kiki [nagara] benkyou shimasu.",
        fr: "J'étudie en écoutant de la musique.",
      },
      {
        ja: "歩き[ながら]話しましょう。",
        reading: "あるき[ながら]はなしましょう。",
        romaji: "Aruki [nagara] hanashimashou.",
        fr: "Parlons en marchant.",
      },
    ],
    tip: "Les deux actions sont faites par la même personne, et l'action principale vient en dernier.",
    lessonId: "n4-experiences",
  },
  "n4-to-omou": {
    formula: "Forme neutre + [と思う]",
    examples: [
      {
        ja: "明日は雨が降る[と思います]。",
        reading: "あしたはあめがふる[とおもいます]。",
        romaji: "Ashita wa ame ga furu [to omoimasu].",
        fr: "Je pense qu'il pleuvra demain.",
      },
      {
        ja: "彼は来ない[と思います]。",
        reading: "かれはこない[とおもいます]。",
        romaji: "Kare wa konai [to omoimasu].",
        fr: "Je pense qu'il ne viendra pas.",
      },
    ],
    tip: "Avec un nom ou un adjectif en な, on ajoute だ : 静か[だと思います] ; jamais de だ après un adjectif en い.",
    lessonId: "n4-avis",
  },
  "n4-you-ni-suru": {
    formula: "Verbe (forme dictionnaire / ない) + [ようにする]",
    examples: [
      {
        ja: "毎日運動する[ようにしています]。",
        reading: "まいにちうんどうする[ようにしています]。",
        romaji: "Mainichi undou suru [you ni shite imasu].",
        fr: "Je m'efforce de faire de l'exercice tous les jours.",
      },
      {
        ja: "夜は甘いものを食べない[ようにしている]。",
        reading: "よるはあまいものをたべない[ようにしている]。",
        romaji: "Yoru wa amai mono o tabenai [you ni shite iru].",
        fr: "J'évite de manger sucré le soir.",
      },
    ],
    tip: "ようにする (faire des efforts pour) n'est pas ようになる (finir par, devenir capable de).",
    lessonId: "n4-habitudes",
  },
  "n4-nakereba-naranai": {
    formula: "Verbe (forme ない sans ない) + [なければならない]",
    examples: [
      {
        ja: "明日までに宿題をし[なければなりません]。",
        reading: "あしたまでにしゅくだいをし[なければなりません]。",
        romaji: "Ashita made ni shukudai o shi[nakereba narimasen].",
        fr: "Je dois faire mes devoirs d'ici demain.",
      },
      {
        ja: "薬を飲ま[なければならない]。",
        reading: "くすりをのま[なければならない]。",
        romaji: "Kusuri o noma[nakereba naranai].",
        fr: "Il faut que je prenne mon médicament.",
      },
    ],
    tip: "À l'oral, on entend plutôt [ないといけません], ou entre amis [なきゃ].",
    lessonId: "n4-devoir-pouvoir",
  },
  "n4-temo": {
    formula: "Verbe (forme て) + も / Adjectif い : ～く[ても]",
    examples: [
      {
        ja: "雨が降っ[ても]、行きます。",
        reading: "あめがふっ[ても]、いきます。",
        romaji: "Ame ga fut[te mo], ikimasu.",
        fr: "J'irai même s'il pleut.",
      },
      {
        ja: "高く[ても]、買いたいです。",
        reading: "たかく[ても]、かいたいです。",
        romaji: "Takaku[te mo], kaitai desu.",
        fr: "Même si c'est cher, je veux l'acheter.",
      },
    ],
    tip: "Avec un nom ou un adjectif en な : [でも] (雨でも行きます, même s'il pleut).",
    lessonId: "n4-conditions",
  },
  "n4-sou-da": {
    formula: "Adjectif (sans い / な) ou verbe (base ます) + [そうだ]",
    examples: [
      {
        ja: "このケーキはおいし[そう]です。",
        reading: "このケーキはおいし[そう]です。",
        romaji: "Kono keeki wa oishi[sou] desu.",
        fr: "Ce gâteau a l'air délicieux.",
      },
      {
        ja: "今にも雨が降り[そう]です。",
        reading: "いまにもあめがふり[そう]です。",
        romaji: "Ima ni mo ame ga furi[sou] desu.",
        fr: "On dirait qu'il va pleuvoir d'un instant à l'autre.",
      },
    ],
    tip: "おいし[そう]です (ça a l'air bon) n'est pas おいしい[そうです] (on dit que c'est bon). Et いい → [よさそう].",
    lessonId: "n4-avis",
  },
  "n4-sugiru": {
    formula: "Verbe (base ます) / Adjectif (sans い / な) + [すぎる]",
    examples: [
      {
        ja: "昨日は食べ[すぎました]。",
        reading: "きのうはたべ[すぎました]。",
        romaji: "Kinou wa tabe [sugimashita].",
        fr: "J'ai trop mangé hier.",
      },
      {
        ja: "この問題は難し[すぎる]。",
        reading: "このもんだいはむずかし[すぎる]。",
        romaji: "Kono mondai wa muzukashi [sugiru].",
        fr: "Ce problème est trop difficile.",
      },
    ],
    tip: "On retire le い de l'adjectif : 難し[すぎる], jamais 難しいすぎる.",
    lessonId: "n4-habitudes",
  },
  "n4-ba": {
    formula: "Verbe : terminaison en え + [ば] / Adjectif い : ～ければ",
    examples: [
      {
        ja: "安けれ[ば]、買います。",
        reading: "やすけれ[ば]、かいます。",
        romaji: "Yasukere[ba], kaimasu.",
        fr: "Si c'est bon marché, j'achète.",
      },
      {
        ja: "急げ[ば]、間に合います。",
        reading: "いそげ[ば]、まにあいます。",
        romaji: "Isoge[ba], maniaimasu.",
        fr: "Si tu te dépêches, tu seras à l'heure.",
      },
    ],
    tip: "Adjectif en い : い → [ければ] (安ければ), jamais 安いければ.",
    lessonId: "n4-conditions",
  },
  "n4-tara": {
    formula: "Verbe (forme た) + [ら]",
    examples: [
      {
        ja: "家に着い[たら]、電話します。",
        reading: "いえについ[たら]、でんわします。",
        romaji: "Ie ni tsui[tara], denwa shimasu.",
        fr: "Je téléphonerai quand je serai arrivé à la maison.",
      },
      {
        ja: "時間があっ[たら]、遊びに来てください。",
        reading: "じかんがあっ[たら]、あそびにきてください。",
        romaji: "Jikan ga at[tara], asobi ni kite kudasai.",
        fr: "Si vous avez le temps, venez nous voir.",
      },
    ],
    tip: "En cas de doute entre たら, ば et と, たら marche presque partout, même devant une demande.",
    lessonId: "n4-conditions",
  },
  "n4-koto-ga-dekiru": {
    formula: "Verbe (forme dictionnaire) + [ことができる]",
    examples: [
      {
        ja: "日本語を話す[ことができます]。",
        reading: "にほんごをはなす[ことができます]。",
        romaji: "Nihongo o hanasu [koto ga dekimasu].",
        fr: "Je sais parler japonais.",
      },
      {
        ja: "ここでは泳ぐ[ことができません]。",
        reading: "ここではおよぐ[ことができません]。",
        romaji: "Koko de wa oyogu [koto ga dekimasen].",
        fr: "On ne peut pas nager ici.",
      },
    ],
    tip: "Plus courant à l'oral : la forme potentielle (話す[ことができます] = 話せます).",
    lessonId: "n4-potentiel",
  },
  "n4-te-oku": {
    formula: "Verbe (forme て) + [おく]",
    examples: [
      {
        ja: "旅行の前にホテルを予約し[ておきます]。",
        reading: "りょこうのまえにホテルをよやくし[ておきます]。",
        romaji: "Ryokou no mae ni hoteru o yoyaku shi[te okimasu].",
        fr: "Je réserve l'hôtel avant le voyage.",
      },
      {
        ja: "窓を開け[ておいて]ください。",
        reading: "まどをあけ[ておいて]ください。",
        romaji: "Mado o ake[te oite] kudasai.",
        fr: "Laissez la fenêtre ouverte, s'il vous plaît.",
      },
    ],
    tip: "À l'oral, ～ておく devient souvent ～とく : 予約しとく.",
    lessonId: "n4-habitudes",
  },
  "n4-noni": {
    formula: "Forme neutre (な-adj / nom : ～な[のに]) + のに",
    examples: [
      {
        ja: "勉強した[のに]、テストが難しかったです。",
        reading: "べんきょうした[のに]、テストがむずかしかったです。",
        romaji: "Benkyou shita [noni], tesuto ga muzukashikatta desu.",
        fr: "J'ai étudié, et pourtant l'examen était difficile.",
      },
      {
        ja: "春な[のに]、まだ寒いです。",
        reading: "はるな[のに]、まださむいです。",
        romaji: "Haru na [noni], mada samui desu.",
        fr: "C'est le printemps, mais il fait encore froid.",
      },
    ],
    tip: "Pas de demande ni d'ordre après のに : on emploie alors ても ou けど.",
    lessonId: "n4-raisons",
  },
  "n4-to-conditional": {
    formula: "Verbe (forme dictionnaire / ない) + [と]",
    examples: [
      {
        ja: "春になる[と]、桜が咲きます。",
        reading: "はるになる[と]、さくらがさきます。",
        romaji: "Haru ni naru [to], sakura ga sakimasu.",
        fr: "Quand vient le printemps, les cerisiers fleurissent.",
      },
      {
        ja: "このボタンを押す[と]、水が出ます。",
        reading: "このボタンをおす[と]、みずがでます。",
        romaji: "Kono botan o osu [to], mizu ga demasu.",
        fr: "Quand on appuie sur ce bouton, l'eau coule.",
      },
    ],
    tip: "Après と, pas de souhait ni de demande : pour « quand ce sera le printemps, partons », on emploie たら.",
    lessonId: "n4-conditions",
  },
  "n4-toki": {
    formula: "Forme neutre (な-adjectif + な, nom + の) + [とき]",
    examples: [
      {
        ja: "子どもの[とき]、犬を飼っていました。",
        reading: "こどもの[とき]、いぬをかっていました。",
        romaji: "Kodomo no [toki], inu o katte imashita.",
        fr: "Quand j'étais enfant, j'avais un chien.",
      },
      {
        ja: "日本に行った[とき]、富士山に登りました。",
        reading: "にほんにいった[とき]、ふじさんにのぼりました。",
        romaji: "Nihon ni itta [toki], Fujisan ni noborimashita.",
        fr: "Quand je suis allé au Japon, j'ai fait l'ascension du mont Fuji.",
      },
    ],
    tip: "日本に行くとき : avant d'arriver, en chemin. 日本に行ったとき : une fois sur place.",
    lessonId: "n4-temps",
  },
  "n4-node": {
    formula: "Forme neutre (な-adjectif / nom + な) + [ので]",
    examples: [
      {
        ja: "熱がある[ので]、今日は休みます。",
        reading: "ねつがある[ので]、きょうはやすみます。",
        romaji: "Netsu ga aru [node], kyou wa yasumimasu.",
        fr: "Comme j'ai de la fièvre, je ne viens pas aujourd'hui.",
      },
      {
        ja: "明日は日曜日な[ので]、学校はありません。",
        reading: "あしたはにちようびな[ので]、がっこうはありません。",
        romaji: "Ashita wa nichiyoubi na [node], gakkou wa arimasen.",
        fr: "Demain, c'est dimanche, donc il n'y a pas d'école.",
      },
    ],
    tip: "Avec un nom ou un な-adjectif, on dit なので : 雨なので (comme il pleut).",
    lessonId: "n4-raisons",
  },
  "n4-ta-hou-ga-ii": {
    formula: "Verbe (forme た / ない) + [ほうがいい]",
    examples: [
      {
        ja: "早く寝た[ほうがいい]ですよ。",
        reading: "はやくねた[ほうがいい]ですよ。",
        romaji: "Hayaku neta [hou ga ii] desu yo.",
        fr: "Tu ferais mieux de te coucher tôt.",
      },
      {
        ja: "夜は一人で出かけない[ほうがいい]。",
        reading: "よるはひとりででかけない[ほうがいい]。",
        romaji: "Yoru wa hitori de dekakenai [hou ga ii].",
        fr: "Mieux vaut ne pas sortir seul le soir.",
      },
    ],
    tip: "Au positif, la forme た (休んだほうがいい). Au négatif, la forme ない sans た (出かけないほうがいい).",
    lessonId: "n4-experiences",
  },
  "n4-nakute-mo-ii": {
    formula: "Verbe (forme ない sans い) + [なくてもいい]",
    examples: [
      {
        ja: "明日は来[なくてもいい]です。",
        reading: "あしたはこ[なくてもいい]です。",
        romaji: "Ashita wa ko[nakute mo ii] desu.",
        fr: "Tu n'as pas besoin de venir demain.",
      },
      {
        ja: "靴を脱が[なくてもいい]ですよ。",
        reading: "くつをぬが[なくてもいい]ですよ。",
        romaji: "Kutsu o nuga[nakute mo ii] desu yo.",
        fr: "Pas besoin d'enlever vos chaussures.",
      },
    ],
    tip: "C'est le contraire de なければならない (« je dois »).",
    lessonId: "n4-devoir-pouvoir",
  },
  "n4-te-aru": {
    formula: "Verbe transitif (forme て) + [ある]",
    examples: [
      {
        ja: "窓が開けて[あります]。",
        reading: "まどがあけて[あります]。",
        romaji: "Mado ga akete [arimasu].",
        fr: "La fenêtre a été laissée ouverte exprès.",
      },
      {
        ja: "机の上にメモが置いて[ある]。",
        reading: "つくえのうえにメモがおいて[ある]。",
        romaji: "Tsukue no ue ni memo ga oite [aru].",
        fr: "Quelqu'un a laissé une note sur le bureau.",
      },
    ],
    tip: "窓が開いている : la fenêtre est ouverte (simple constat). 窓が開けてある : quelqu'un l'a ouverte exprès.",
    lessonId: "n4-transitifs",
  },
  "n4-te-morau": {
    formula: "Personne + [に] + Verbe (forme て) + [もらう]",
    examples: [
      {
        ja: "友達[に]日本語を教えて[もらいました]。",
        reading: "ともだち[に]にほんごをおしえて[もらいました]。",
        romaji: "Tomodachi [ni] nihongo o oshiete [moraimashita].",
        fr: "Un ami m'a appris le japonais.",
      },
      {
        ja: "母[に]駅まで送って[もらった]。",
        reading: "はは[に]えきまでおくって[もらった]。",
        romaji: "Haha [ni] eki made okutte [moratta].",
        fr: "Ma mère m'a déposé à la gare.",
      },
    ],
    tip: "友達が教えてくれた et 友達に教えてもらった disent la même chose, vue depuis celui qui donne ou celui qui reçoit.",
    lessonId: "n4-donner-recevoir",
  },
  "n4-n-desu": {
    formula: "Forme neutre (な-adjectif / nom + な) + [んです]",
    examples: [
      {
        ja: "頭が痛い[んです]。",
        reading: "あたまがいたい[んです]。",
        romaji: "Atama ga itai [n desu].",
        fr: "C'est que j'ai mal à la tête.",
      },
      {
        ja: "どうして遅れた[んですか]。",
        reading: "どうしておくれた[んですか]。",
        romaji: "Doushite okureta [n desu ka].",
        fr: "Pourquoi est-ce que tu es en retard ?",
      },
    ],
    tip: "どうしたんですか demande une explication (« que se passe-t-il ? ») ; どうしましたか est plus neutre.",
    lessonId: "n4-style-familier",
  },
  "n4-kata": {
    formula: "Verbe (radical en ます) + [方]",
    examples: [
      {
        ja: "この漢字の読み[方]を教えてください。",
        reading: "このかんじのよみ[かた]をおしえてください。",
        romaji: "Kono kanji no yomi[kata] o oshiete kudasai.",
        fr: "Dites-moi comment se lit ce kanji.",
      },
      {
        ja: "駅への行き[方]が分かりません。",
        reading: "えきへのいき[かた]がわかりません。",
        romaji: "Eki e no iki[kata] ga wakarimasen.",
        fr: "Je ne sais pas comment aller à la gare.",
      },
    ],
    tip: "漢字を書く devient 漢字の書き方 : を devient の devant ～方.",
    lessonId: "n4-composes",
  },
  "n4-you-to-omou": {
    formula: "Verbe (forme volitive) + [と思う]",
    examples: [
      {
        ja: "夏休みに日本へ行こう[と思います]。",
        reading: "なつやすみににほんへいこう[とおもいます]。",
        romaji: "Natsuyasumi ni Nihon e ikou [to omoimasu].",
        fr: "Je pense aller au Japon pendant les vacances d'été.",
      },
      {
        ja: "今日は早く寝よう[と思う]。",
        reading: "きょうははやくねよう[とおもう]。",
        romaji: "Kyou wa hayaku neyou [to omou].",
        fr: "Aujourd'hui, je compte me coucher tôt.",
      },
    ],
    tip: "つもり marque une intention plus ferme ; ようと思う reste plus ouvert.",
    lessonId: "n4-intentions",
  },
  "n3-bakari": {
    formula: "Verbe (forme て) + [ばかり]いる / Verbe (forme た) + ばかりだ",
    examples: [
      {
        ja: "彼は遊んで[ばかり]います。",
        reading: "かれはあそんで[ばかり]います。",
        romaji: "Kare wa asonde [bakari] imasu.",
        fr: "Il ne fait que jouer.",
      },
      {
        ja: "日本に来た[ばかり]です。",
        reading: "にほんにきた[ばかり]です。",
        romaji: "Nihon ni kita [bakari] desu.",
        fr: "Je viens d'arriver au Japon.",
      },
    ],
    tip: "Après la forme en た, ばかり veut dire « venir de » ; après la forme en て + いる, « ne faire que ».",
    lessonId: "n3-seulement",
  },
  "n3-koto-ni-suru": {
    formula: "Verbe (forme dictionnaire / ない) + [ことにする]",
    examples: [
      {
        ja: "来月から日本語学校に通う[ことにしました]。",
        reading: "らいげつからにほんごがっこうにかよう[ことにしました]。",
        romaji: "Raigetsu kara nihongo gakkou ni kayou [koto ni shimashita].",
        fr: "J'ai décidé de suivre des cours de japonais dès le mois prochain.",
      },
      {
        ja: "お酒は飲まない[ことにした]。",
        reading: "おさけはのまない[ことにした]。",
        romaji: "Osake wa nomanai [koto ni shita].",
        fr: "J'ai décidé de ne plus boire d'alcool.",
      },
    ],
    tip: "ことにする = **je** décide ; ことになる = la décision vient d'ailleurs.",
    lessonId: "n3-changer",
  },
  "n3-koto-ni-naru": {
    formula: "Verbe (forme dictionnaire / ない) + [ことになる]",
    examples: [
      {
        ja: "来年、大阪に転勤する[ことになりました]。",
        reading: "らいねん、おおさかにてんきんする[ことになりました]。",
        romaji: "Rainen, Oosaka ni tenkin suru [koto ni narimashita].",
        fr: "Il a été décidé que je serai muté à Osaka l'an prochain.",
      },
      {
        ja: "この部屋では食事しない[ことになって]いる。",
        reading: "このへやではしょくじしない[ことになって]いる。",
        romaji: "Kono heya de wa shokuji shinai [koto ni natte] iru.",
        fr: "Il est de règle de ne pas manger dans cette pièce.",
      },
    ],
    tip: "ことになっている décrit une règle établie : ここでは靴を脱ぐことになっています.",
    lessonId: "n3-changer",
  },
  "n3-rashii": {
    formula: "Forme neutre + [らしい] / Nom + らしい",
    examples: [
      {
        ja: "彼は病気[らしい]です。",
        reading: "かれはびょうき[らしい]です。",
        romaji: "Kare wa byouki [rashii] desu.",
        fr: "Il paraît qu'il est malade.",
      },
      {
        ja: "今日は春[らしい]天気ですね。",
        reading: "きょうははる[らしい]てんきですね。",
        romaji: "Kyou wa haru [rashii] tenki desu ne.",
        fr: "Il fait un temps bien printanier aujourd'hui.",
      },
    ],
    tip: "Nom + らしい peut aussi vouloir dire « typique de » : 春らしい天気 (un temps vraiment printanier).",
    lessonId: "n3-apparence",
  },
  "n3-you-da": {
    formula: "Forme neutre (な-adj : ～な / nom : ～の) + [ようだ]",
    examples: [
      {
        ja: "誰かいる[よう]です。",
        reading: "だれかいる[よう]です。",
        romaji: "Dare ka iru [you] desu.",
        fr: "Il semble y avoir quelqu'un.",
      },
      {
        ja: "彼は疲れている[みたいだ]。",
        reading: "かれはつかれている[みたいだ]。",
        romaji: "Kare wa tsukarete iru [mitai da].",
        fr: "Il a l'air fatigué.",
      },
    ],
    tip: "Avec un nom : 子ども[のよう]だ, mais 子ども[みたい]だ, sans の.",
    lessonId: "n3-apparence",
  },
  "n3-hazu-da": {
    formula: "Forme neutre (な-adj : ～な / nom : ～の) + [はずだ]",
    examples: [
      {
        ja: "彼はもう着いている[はず]です。",
        reading: "かれはもうついている[はず]です。",
        romaji: "Kare wa mou tsuite iru [hazu] desu.",
        fr: "Il devrait déjà être arrivé.",
      },
      {
        ja: "そんな[はず]はありません。",
        reading: "そんな[はず]はありません。",
        romaji: "Sonna [hazu] wa arimasen.",
        fr: "Ça ne peut pas être vrai.",
      },
    ],
    tip: "はず exprime une certitude logique ; はずがない = « c'est impossible ».",
    lessonId: "n3-certitude",
  },
  "n3-wake-dewa-nai": {
    formula: "Forme neutre + [わけではない]",
    examples: [
      {
        ja: "嫌いな[わけではありません]。",
        reading: "きらいな[わけではありません]。",
        romaji: "Kirai na [wake de wa arimasen].",
        fr: "Ce n'est pas que je n'aime pas ça.",
      },
      {
        ja: "お金がない[わけじゃない]けど、買わない。",
        reading: "おかねがない[わけじゃない]けど、かわない。",
        romaji: "Okane ga nai [wake janai] kedo, kawanai.",
        fr: "Ce n'est pas que je manque d'argent, mais je n'achète pas.",
      },
    ],
    tip: "C'est une négation **partielle** : « ce n'est pas que… », pas « ce n'est pas du tout ».",
    lessonId: "n3-nier",
  },
  "n3-tame-ni": {
    formula: "Verbe (forme dictionnaire) / Nom + の + [ために]",
    examples: [
      {
        ja: "試験に合格する[ために]、毎日勉強します。",
        reading: "しけんにごうかくする[ために]、まいにちべんきょうします。",
        romaji: "Shiken ni goukaku suru [tame ni], mainichi benkyou shimasu.",
        fr: "J'étudie tous les jours pour réussir l'examen.",
      },
      {
        ja: "事故の[ために]、電車が遅れました。",
        reading: "じこの[ために]、でんしゃがおくれました。",
        romaji: "Jiko no [tame ni], densha ga okuremashita.",
        fr: "Le train a eu du retard à cause d'un accident.",
      },
    ],
    tip: "Pour un but, le verbe doit être volontaire. Avec un potentiel ou une négation, on emploie [ように].",
    lessonId: "n3-but",
  },
  "n3-ni-yoru-to": {
    formula: "Nom + [によると] + ～そうだ／らしい",
    examples: [
      {
        ja: "天気予報[によると]、明日は雪だそうです。",
        reading: "てんきよほう[によると]、あしたはゆきだそうです。",
        romaji: "Tenki yohou [ni yoru to], ashita wa yuki da sou desu.",
        fr: "D'après la météo, il neigera demain.",
      },
      {
        ja: "新聞[によると]、物価が上がるらしい。",
        reading: "しんぶん[によると]、ぶっかがあがるらしい。",
        romaji: "Shinbun [ni yoru to], bukka ga agaru rashii.",
        fr: "Selon le journal, les prix vont augmenter.",
      },
    ],
    tip: "La phrase se termine presque toujours par そうだ ou らしい : on rapporte une information.",
    lessonId: "n3-citer",
  },
  "n3-tokoro-da": {
    formula: "Verbe (forme du dictionnaire) / ている / た + [ところだ]",
    examples: [
      {
        ja: "今、家を出る[ところ]です。",
        reading: "いま、いえをでる[ところ]です。",
        romaji: "Ima, ie o deru [tokoro] desu.",
        fr: "Je suis sur le point de quitter la maison.",
      },
      {
        ja: "ちょうど食べ終わった[ところ]です。",
        reading: "ちょうどたべおわった[ところ]です。",
        romaji: "Choudo tabe owatta [tokoro] desu.",
        fr: "Je viens juste de finir de manger.",
      },
    ],
    tip: "Le temps du verbe change tout : 出る[ところ] (sur le point de), 出た[ところ] (à l'instant).",
    lessonId: "n3-moment",
  },
  "n3-saseru": {
    formula: "Verbe (forme ない sans ない) + せる／[させる]",
    examples: [
      {
        ja: "母は子どもに野菜を食べ[させます]。",
        reading: "はははこどもにやさいをたべ[させます]。",
        romaji: "Haha wa kodomo ni yasai o tabe[sasemasu].",
        fr: "La mère fait manger des légumes à son enfant.",
      },
      {
        ja: "先生は学生を[帰らせました]。",
        reading: "せんせいはがくせいを[かえらせました]。",
        romaji: "Sensei wa gakusei o [kaerasemashita].",
        fr: "Le professeur a laissé partir les étudiants.",
      },
    ],
    tip: "Celui qu'on fait agir prend に s'il y a déjà un objet en を, sinon souvent を.",
    lessonId: "n3-causatif-passif",
  },
  "n3-ni-yotte": {
    formula: "Nom + [によって]",
    examples: [
      {
        ja: "人[によって]考え方が違います。",
        reading: "ひと[によって]かんがえかたがちがいます。",
        romaji: "Hito [ni yotte] kangaekata ga chigaimasu.",
        fr: "La façon de penser varie selon les personnes.",
      },
      {
        ja: "この本は夏目漱石[によって]書かれた。",
        reading: "このほんはなつめそうせき[によって]かかれた。",
        romaji: "Kono hon wa Natsume Souseki [ni yotte] kakareta.",
        fr: "Ce livre a été écrit par Natsume Sōseki.",
      },
    ],
    tip: "によって a plusieurs sens : « selon » (人によって), « par » (l'auteur, au passif), « à cause de ».",
    lessonId: "n3-relations",
  },
  "n3-okage-de": {
    formula: "Nom + の + [おかげで] / Verbe (forme た) + [おかげで]",
    examples: [
      {
        ja: "先生の[おかげで]、試験に合格しました。",
        reading: "せんせいの[おかげで]、しけんにごうかくしました。",
        romaji: "Sensei no [okage de], shiken ni goukaku shimashita.",
        fr: "Grâce à mon professeur, j'ai réussi l'examen.",
      },
      {
        ja: "薬を飲んだ[おかげで]、熱が下がった。",
        reading: "くすりをのんだ[おかげで]、ねつがさがった。",
        romaji: "Kusuri o nonda [okage de], netsu ga sagatta.",
        fr: "Grâce au médicament, ma fièvre a baissé.",
      },
    ],
    tip: "おかげで annonce un bon résultat. Pour un mauvais résultat, on emploie せいで.",
    lessonId: "n3-cause",
  },
  "n3-sei-de": {
    formula: "Nom + の + [せいで] / Verbe (forme neutre) + [せいで]",
    examples: [
      {
        ja: "雨の[せいで]、試合が中止になった。",
        reading: "あめの[せいで]、しあいがちゅうしになった。",
        romaji: "Ame no [sei de], shiai ga chuushi ni natta.",
        fr: "À cause de la pluie, le match a été annulé.",
      },
      {
        ja: "寝坊した[せいで]、バスに遅れました。",
        reading: "ねぼうした[せいで]、バスにおくれました。",
        romaji: "Nebou shita [sei de], basu ni okuremashita.",
        fr: "Je me suis levé trop tard, du coup j'ai raté le bus.",
      },
    ],
    tip: "せいで rejette la faute sur une cause : le résultat est toujours mauvais. Pour une cause neutre à l'écrit, on emploie ため.",
    lessonId: "n3-cause",
  },
  "n3-you-ni": {
    formula: "Verbe (forme dictionnaire / ない / potentielle) + [ように]",
    examples: [
      {
        ja: "忘れない[ように]、メモを書きます。",
        reading: "わすれない[ように]、メモをかきます。",
        romaji: "Wasurenai [you ni], memo o kakimasu.",
        fr: "J'écris une note pour ne pas oublier.",
      },
      {
        ja: "子どもにも分かる[ように]、ゆっくり話してください。",
        reading: "こどもにもわかる[ように]、ゆっくりはなしてください。",
        romaji: "Kodomo ni mo wakaru [you ni], yukkuri hanashite kudasai.",
        fr: "Parlez lentement pour que même les enfants comprennent.",
      },
    ],
    tip: "ように suit un verbe qu'on ne contrôle pas (分かる, 忘れない, forme potentielle). ために suit une action voulue (勉強する).",
    lessonId: "n3-but",
  },
  "n3-masu-you-ni": {
    formula: "Verbe (forme en ます) + [ように]",
    examples: [
      {
        ja: "試験に合格できます[ように]。",
        reading: "しけんにごうかくできます[ように]。",
        romaji: "Shiken ni goukaku dekimasu [you ni].",
        fr: "Pourvu que je réussisse l'examen.",
      },
      {
        ja: "明日、晴れます[ように]。",
        reading: "あした、はれます[ように]。",
        romaji: "Ashita, haremasu [you ni].",
        fr: "Pourvu qu'il fasse beau demain.",
      },
    ],
    tip: "La phrase s'arrête sur ように : pas besoin d'ajouter 願います.",
    lessonId: "n3-but",
  },
  "n3-wake-da": {
    formula: "Forme neutre (な-adjectif + な) + [わけだ]",
    examples: [
      {
        ja: "毎日練習しているから、上手な[わけだ]。",
        reading: "まいにちれんしゅうしているから、じょうずな[わけだ]。",
        romaji: "Mainichi renshuu shite iru kara, jouzu na [wake da].",
        fr: "Il s'entraîne tous les jours : pas étonnant qu'il soit doué.",
      },
      {
        ja: "窓が開いているから、寒い[わけです]。",
        reading: "まどがあいているから、さむい[わけです]。",
        romaji: "Mado ga aite iru kara, samui [wake desu].",
        fr: "La fenêtre est ouverte, c'est pour ça qu'il fait froid.",
      },
    ],
    tip: "わけだ tire une conclusion (« c'est pour ça que »). À ne pas confondre avec わけではない, qui nuance une négation.",
    lessonId: "n3-certitude",
  },
  "n3-ppoi": {
    formula: "Nom / Verbe (radical) + [っぽい]",
    examples: [
      {
        ja: "この服は子ども[っぽい]です。",
        reading: "このふくはこども[っぽい]です。",
        romaji: "Kono fuku wa kodomo [ppoi] desu.",
        fr: "Ces vêtements font un peu enfantins.",
      },
      {
        ja: "最近、忘れ[っぽく]なった。",
        reading: "さいきん、わすれ[っぽく]なった。",
        romaji: "Saikin, wasure [ppoku] natta.",
        fr: "Ces derniers temps, j'oublie tout.",
      },
    ],
    tip: "っぽい est familier : il décrit une impression (子どもっぽい) ou une tendance (忘れっぽい). On l'évite à l'écrit soigné.",
    lessonId: "n3-apparence",
  },
  "n3-to-iu": {
    formula: "Nom + [という] + Nom",
    examples: [
      {
        ja: "田中[という]人から電話がありました。",
        reading: "たなか[という]ひとからでんわがありました。",
        romaji: "Tanaka [to iu] hito kara denwa ga arimashita.",
        fr: "Un certain Tanaka a téléphoné.",
      },
      {
        ja: "これはおにぎり[という]食べ物です。",
        reading: "これはおにぎり[という]たべものです。",
        romaji: "Kore wa onigiri [to iu] tabemono desu.",
        fr: "C'est un plat qu'on appelle onigiri.",
      },
    ],
    tip: "という présente un nom peu connu : « un certain », « appelé ». À l'oral, il devient souvent って.",
    lessonId: "n3-citer",
  },
  "n3-tte": {
    formula: "Forme neutre + [って]",
    examples: [
      {
        ja: "田中さんは来ない[って]。",
        reading: "たなかさんはこない[って]。",
        romaji: "Tanaka-san wa konai [tte].",
        fr: "Tanaka a dit qu'il ne viendrait pas.",
      },
      {
        ja: "明日は休みだ[って]聞いた。",
        reading: "あしたはやすみだ[って]きいた。",
        romaji: "Ashita wa yasumi da [tte] kiita.",
        fr: "On m'a dit que demain, c'est un jour de repos.",
      },
    ],
    tip: "って remplace と言った ou と聞いた à l'oral. C'est familier : à l'écrit ou avec un supérieur, on garde と.",
    lessonId: "n3-citer",
  },
  "n3-to-wa-kagiranai": {
    formula: "Forme neutre + [とは限らない]",
    examples: [
      {
        ja: "高い物がいい物だ[とは限らない]。",
        reading: "たかいものがいいものだ[とはかぎらない]。",
        romaji: "Takai mono ga ii mono da [to wa kagiranai].",
        fr: "Ce qui est cher n'est pas forcément bon.",
      },
      {
        ja: "日本人がみんな寿司が好きだ[とは限りません]。",
        reading: "にほんじんがみんなすしがすきだ[とはかぎりません]。",
        romaji: "Nihonjin ga minna sushi ga suki da [to wa kagirimasen].",
        fr: "Les Japonais n'aiment pas forcément tous les sushis.",
      },
    ],
    tip: "Souvent précédé de 必ずしも ou いつも : 必ずしも正しいとは限らない (pas forcément juste).",
    lessonId: "n3-nier",
  },
  "n3-kuse-ni": {
    formula: "Forme neutre (nom + の, な-adjectif + な) + [くせに]",
    examples: [
      {
        ja: "知っている[くせに]、教えてくれない。",
        reading: "しっている[くせに]、おしえてくれない。",
        romaji: "Shitte iru [kuse ni], oshiete kurenai.",
        fr: "Il le sait, et pourtant il ne veut pas me le dire.",
      },
      {
        ja: "子どもの[くせに]、生意気だ。",
        reading: "こどもの[くせに]、なまいきだ。",
        romaji: "Kodomo no [kuse ni], namaiki da.",
        fr: "Ce n'est qu'un enfant, et il se montre insolent.",
      },
    ],
    tip: "くせに exprime un reproche : on ne l'emploie jamais pour parler de soi. Pour une simple opposition, のに suffit.",
    lessonId: "n3-concession",
  },
  "n3-tatoe-temo": {
    formula: "[たとえ] + Verbe (forme て) + [も]",
    examples: [
      {
        ja: "[たとえ]雨が降って[も]、行きます。",
        reading: "[たとえ]あめがふって[も]、いきます。",
        romaji: "[Tatoe] ame ga futte [mo], ikimasu.",
        fr: "Même s'il pleut, j'irai.",
      },
      {
        ja: "[たとえ]失敗して[も]、あきらめない。",
        reading: "[たとえ]しっぱいして[も]、あきらめない。",
        romaji: "[Tatoe] shippai shite [mo], akiramenai.",
        fr: "Même si j'échoue, je n'abandonnerai pas.",
      },
    ],
    tip: "Avec un nom ou un な-adjectif, on dit たとえ雨でも (même s'il pleut).",
    lessonId: "n3-concession",
  },
  "n3-ba-yokatta": {
    formula: "Verbe (forme en ば) + [よかった]",
    examples: [
      {
        ja: "もっと早く起き[ればよかった]。",
        reading: "もっとはやくおき[ればよかった]。",
        romaji: "Motto hayaku oki[reba yokatta].",
        fr: "J'aurais dû me lever plus tôt.",
      },
      {
        ja: "あの時、彼に謝[ればよかった]。",
        reading: "あのとき、かれにあやま[ればよかった]。",
        romaji: "Ano toki, kare ni ayama[reba yokatta].",
        fr: "J'aurais dû m'excuser auprès de lui à ce moment-là.",
      },
    ],
    tip: "Au négatif, なければよかった veut dire « je n'aurais pas dû ».",
    lessonId: "n3-conditions",
  },
  "n2-ni-chigainai": {
    formula: "Forme neutre (nom / な-adj sans だ) + [に違いない]",
    examples: [
      {
        ja: "この足跡は彼のもの[に違いない]。",
        reading: "このあしあとはかれのもの[にちがいない]。",
        romaji: "Kono ashiato wa kare no mono [ni chigainai].",
        fr: "Ces empreintes sont sûrement les siennes.",
      },
      {
        ja: "あの店は人気がある[に違いない]。",
        reading: "あのみせはにんきがある[にちがいない]。",
        romaji: "Ano mise wa ninki ga aru [ni chigainai].",
        fr: "Ce magasin doit être très populaire.",
      },
    ],
    tip: "Plus fort que でしょう : une conviction personnelle. Pas de だ avant : 本当[に違いない].",
    lessonId: "n2-affirmer",
  },
  "n2-wake-ni-wa-ikanai": {
    formula: "Verbe (forme dictionnaire) + [わけにはいかない]",
    examples: [
      {
        ja: "明日は試験だから、遊ぶ[わけにはいきません]。",
        reading: "あしたはしけんだから、あそぶ[わけにはいきません]。",
        romaji: "Ashita wa shiken da kara, asobu [wake ni wa ikimasen].",
        fr: "J'ai un examen demain, je ne peux pas me permettre de m'amuser.",
      },
      {
        ja: "約束したので、行かない[わけにはいかない]。",
        reading: "やくそくしたので、いかない[わけにはいかない]。",
        romaji: "Yakusoku shita node, ikanai [wake ni wa ikanai].",
        fr: "J'ai promis, je ne peux pas ne pas y aller.",
      },
    ],
    tip: "Une impossibilité morale ou sociale, pas physique : je ne peux pas me le permettre.",
    lessonId: "n3-nier",
  },
  "n2-zaru-o-enai": {
    formula: "Verbe (forme ない sans ない) + [ざるを得ない] (する → せざるを得ない)",
    examples: [
      {
        ja: "上司の命令なので、従わ[ざるを得ない]。",
        reading: "じょうしのめいれいなので、したがわ[ざるをえない]。",
        romaji: "Joushi no meirei na node, shitagawa[zaru o enai].",
        fr: "C'est un ordre de mon supérieur, je suis obligé d'obéir.",
      },
      {
        ja: "雨のため、中止せ[ざるを得なかった]。",
        reading: "あめのため、ちゅうしせ[ざるをえなかった]。",
        romaji: "Ame no tame, chuushi se[zaru o enakatta].",
        fr: "À cause de la pluie, nous avons été contraints d'annuler.",
      },
    ],
    tip: "Exception à retenir : する → [せざるを得ない].",
    lessonId: "n2-obligation",
  },
  "n2-ni-taishite": {
    formula: "Nom + [に対して]",
    examples: [
      {
        ja: "客[に対して]、丁寧に話してください。",
        reading: "きゃく[にたいして]、ていねいにはなしてください。",
        romaji: "Kyaku [ni taishite], teinei ni hanashite kudasai.",
        fr: "Parlez poliment aux clients.",
      },
      {
        ja: "兄は明るいの[に対して]、弟は静かだ。",
        reading: "あにはあかるいの[にたいして]、おとうとはしずかだ。",
        romaji: "Ani wa akarui no [ni taishite], otouto wa shizuka da.",
        fr: "Mon grand frère est enjoué, alors que le petit est calme.",
      },
    ],
    tip: "Deux sens : « envers » (客に対して) et « par contraste avec » (のに対して).",
    lessonId: "n3-relations",
  },
  "n2-ni-oite": {
    formula: "Nom + [において]",
    examples: [
      {
        ja: "会議は東京[において]開かれた。",
        reading: "かいぎはとうきょう[において]ひらかれた。",
        romaji: "Kaigi wa Toukyou [ni oite] hirakareta.",
        fr: "La conférence s'est tenue à Tokyo.",
      },
      {
        ja: "教育[において]は、基礎が大切だ。",
        reading: "きょういく[において]は、きそがたいせつだ。",
        romaji: "Kyouiku [ni oite] wa, kiso ga taisetsu da.",
        fr: "En éducation, les bases sont essentielles.",
      },
    ],
    tip: "Style écrit et formel ; à l'oral, on dit simplement で.",
    lessonId: "n2-cadre",
  },
  "n2-o-hajime": {
    formula: "Nom + [をはじめ](として)",
    examples: [
      {
        ja: "社長[をはじめ]、社員全員が参加した。",
        reading: "しゃちょう[をはじめ]、しゃいんぜんいんがさんかした。",
        romaji: "Shachou [o hajime], shain zen'in ga sanka shita.",
        fr: "Tous les employés, à commencer par le président, ont participé.",
      },
      {
        ja: "京都[をはじめ]、多くの都市を訪れた。",
        reading: "きょうと[をはじめ]、おおくのとしをおとずれた。",
        romaji: "Kyouto [o hajime], ooku no toshi o otozureta.",
        fr: "J'ai visité de nombreuses villes, Kyoto en tête.",
      },
    ],
    tip: "Le premier élément cité est le plus important ou le plus représentatif du groupe.",
    lessonId: "n2-ajouter",
  },
  "n2-monono": {
    formula: "Forme neutre + [ものの]",
    examples: [
      {
        ja: "買った[ものの]、一度も使っていない。",
        reading: "かった[ものの]、いちどもつかっていない。",
        romaji: "Katta [monono], ichido mo tsukatte inai.",
        fr: "Je l'ai acheté, mais je ne m'en suis jamais servi.",
      },
      {
        ja: "頭ではわかっている[ものの]、行動に移せない。",
        reading: "あたまではわかっている[ものの]、こうどうにうつせない。",
        romaji: "Atama de wa wakatte iru [monono], koudou ni utsusenai.",
        fr: "Je comprends bien, mais je n'arrive pas à passer à l'action.",
      },
    ],
    tip: "Plus écrit que けれども : « certes…, mais » ; la suite est souvent décevante.",
    lessonId: "n2-contraste",
  },
  "n2-kanenai": {
    formula: "Verbe (base ます) + [かねない]",
    examples: [
      {
        ja: "無理をすると、病気になり[かねない]。",
        reading: "むりをすると、びょうきになり[かねない]。",
        romaji: "Muri o suru to, byouki ni nari [kanenai].",
        fr: "En se forçant, on risque de tomber malade.",
      },
      {
        ja: "彼ならそんなことも言い[かねない]。",
        reading: "かれならそんなこともいい[かねない]。",
        romaji: "Kare nara sonna koto mo ii [kanenai].",
        fr: "Lui, il serait capable de dire ça.",
      },
    ],
    tip: "Malgré sa forme négative, かねない annonce un risque **réel** : « risquer de ».",
    lessonId: "n2-risque",
  },
  "n2-shidai": {
    formula: "Verbe (base ます) + [次第] / Nom + 次第だ",
    examples: [
      {
        ja: "結果が分かり[次第]、連絡します。",
        reading: "けっかがわかり[しだい]、れんらくします。",
        romaji: "Kekka ga wakari [shidai], renraku shimasu.",
        fr: "Je vous contacterai dès que j'aurai les résultats.",
      },
      {
        ja: "成功するかどうかはあなた[次第]だ。",
        reading: "せいこうするかどうかはあなた[しだい]だ。",
        romaji: "Seikou suru ka dou ka wa anata [shidai] da.",
        fr: "Réussir ou non ne dépend que de toi.",
      },
    ],
    tip: "Verbe sans ます + 次第 = « dès que » ; nom + 次第だ = « cela dépend de ».",
    lessonId: "n2-des-que",
  },
  "n2-ni-kagiru": {
    formula: "Nom / Verbe (forme du dictionnaire) + [に限る]",
    examples: [
      {
        ja: "夏はビール[に限る]。",
        reading: "なつはビール[にかぎる]。",
        romaji: "Natsu wa biiru [ni kagiru].",
        fr: "En été, rien ne vaut une bière.",
      },
      {
        ja: "風邪のときは寝る[に限る]。",
        reading: "かぜのときはねる[にかぎる]。",
        romaji: "Kaze no toki wa neru [ni kagiru].",
        fr: "Quand on est enrhumé, le mieux est de dormir.",
      },
    ],
    tip: "Exprime l'avis personnel du locuteur : « rien de tel que ».",
    lessonId: "n2-limite",
  },
  "n1-o-yoso-ni": {
    formula: "Nom + [をよそに]",
    examples: [
      {
        ja: "親の心配[をよそに]、彼は仕事を辞めた。",
        reading: "おやのしんぱい[をよそに]、かれはしごとをやめた。",
        romaji: "Oya no shinpai [o yoso ni], kare wa shigoto o yameta.",
        fr: "Sans se soucier de l'inquiétude de ses parents, il a quitté son travail.",
      },
      {
        ja: "周囲の反対[をよそに]、計画は進められた。",
        reading: "しゅういのはんたい[をよそに]、けいかくはすすめられた。",
        romaji: "Shuui no hantai [o yoso ni], keikaku wa susumerareta.",
        fr: "Le projet a avancé malgré l'opposition de l'entourage.",
      },
    ],
    tip: "Souvent avec un nom d'inquiétude ou d'opposition : 心配, 反対, 期待.",
    lessonId: "n1-indifference",
  },
  "n1-zu-ni-wa-irarenai": {
    formula: "Verbe (forme ない sans ない) + [ずにはいられない] (する → せずにはいられない)",
    examples: [
      {
        ja: "その映画を見て、泣か[ずにはいられなかった]。",
        reading: "そのえいがをみて、なか[ずにはいられなかった]。",
        romaji: "Sono eiga o mite, naka[zu ni wa irarenakatta].",
        fr: "En voyant ce film, je n'ai pas pu m'empêcher de pleurer.",
      },
      {
        ja: "あのケーキを見ると、食べ[ずにはいられない]。",
        reading: "あのケーキをみると、たべ[ずにはいられない]。",
        romaji: "Ano keeki o miru to, tabe[zu ni wa irarenai].",
        fr: "Devant ce gâteau, je ne peux pas m'empêcher d'en manger.",
      },
    ],
    tip: "Exception à retenir : する → [せずにはいられない].",
    lessonId: "n2-sentiments",
  },
  "n1-ni-itaru-made": {
    formula: "Nom + [に至るまで]",
    examples: [
      {
        ja: "細部[に至るまで]、丁寧に作られている。",
        reading: "さいぶ[にいたるまで]、ていねいにつくられている。",
        romaji: "Saibu [ni itaru made], teinei ni tsukurarete iru.",
        fr: "Tout est fabriqué avec soin, jusque dans les moindres détails.",
      },
      {
        ja: "子どもから大人[に至るまで]、この歌を知っている。",
        reading: "こどもからおとな[にいたるまで]、このうたをしっている。",
        romaji: "Kodomo kara otona [ni itaru made], kono uta o shitte iru.",
        fr: "Des enfants aux adultes, tout le monde connaît cette chanson.",
      },
    ],
    tip: "Souvent précédé de から : « de A jusqu'à B », pour insister sur l'étendue.",
    lessonId: "n1-etendue",
  },
  "n1-o-yogi-naku-sareru": {
    formula: "Nom (action) + [を余儀なくされる]",
    examples: [
      {
        ja: "台風のため、試合は中止[を余儀なくされた]。",
        reading: "たいふうのため、しあいはちゅうし[をよぎなくされた]。",
        romaji: "Taifuu no tame, shiai wa chuushi [o yoginaku sareta].",
        fr: "À cause du typhon, le match a dû être annulé.",
      },
      {
        ja: "不況で、会社は縮小[を余儀なくされた]。",
        reading: "ふきょうで、かいしゃはしゅくしょう[をよぎなくされた]。",
        romaji: "Fukyou de, kaisha wa shukushou [o yoginaku sareta].",
        fr: "En raison de la récession, l'entreprise a dû réduire son activité.",
      },
    ],
    tip: "Le sujet subit la situation : c'est une forme passive, souvent pour de mauvaises nouvelles.",
    lessonId: "n1-contraint",
  },
  "n1-katawara": {
    formula: "Verbe (forme du dictionnaire) / Nom + の + [かたわら]",
    examples: [
      {
        ja: "彼は会社で働く[かたわら]、小説を書いている。",
        reading: "かれはかいしゃではたらく[かたわら]、しょうせつをかいている。",
        romaji: "Kare wa kaisha de hataraku [katawara], shousetsu o kaite iru.",
        fr: "Tout en travaillant en entreprise, il écrit des romans.",
      },
      {
        ja: "仕事の[かたわら]、大学院に通っている。",
        reading: "しごとの[かたわら]、だいがくいんにかよっている。",
        romaji: "Shigoto no [katawara], daigakuin ni kayotte iru.",
        fr: "En parallèle de son travail, elle suit des études supérieures.",
      },
    ],
    tip: "Deux activités menées en parallèle sur une longue période, pas au même instant.",
    lessonId: "n1-parallele",
  },
  "n1-te-yamanai": {
    formula: "Verbe (forme て) + [やまない]",
    examples: [
      {
        ja: "彼の成功を願っ[てやまない]。",
        reading: "かれのせいこうをねがっ[てやまない]。",
        romaji: "Kare no seikou o negat[te yamanai].",
        fr: "Je lui souhaite sincèrement de réussir.",
      },
      {
        ja: "この作家を尊敬し[てやまない]。",
        reading: "このさっかをそんけいし[てやまない]。",
        romaji: "Kono sakka o sonkei shi[te yamanai].",
        fr: "J'ai une admiration sans bornes pour cet écrivain.",
      },
    ],
    tip: "Réservé aux sentiments forts et durables : 願う, 愛する, 尊敬する.",
    lessonId: "n1-extremes",
  },
  "n1-nara-dewa": {
    formula: "Nom + [ならでは]",
    examples: [
      {
        ja: "京都[ならでは]の風景を楽しんだ。",
        reading: "きょうと[ならでは]のふうけいをたのしんだ。",
        romaji: "Kyouto [nara de wa] no fuukei o tanoshinda.",
        fr: "J'ai profité de paysages que seule Kyoto peut offrir.",
      },
      {
        ja: "これは職人[ならでは]の技だ。",
        reading: "これはしょくにん[ならでは]のわざだ。",
        romaji: "Kore wa shokunin [nara de wa] no waza da.",
        fr: "C'est un savoir-faire que seuls les artisans possèdent.",
      },
    ],
    tip: "Toujours suivi de の + nom : 京都[ならでは]の風景.",
    lessonId: "n1-unique",
  },
  "n1-o-kinjienai": {
    formula: "Nom (émotion) + [を禁じ得ない]",
    examples: [
      {
        ja: "その光景に、涙[を禁じ得なかった]。",
        reading: "そのこうけいに、なみだ[をきんじえなかった]。",
        romaji: "Sono koukei ni, namida [o kinji enakatta].",
        fr: "Devant cette scène, je n'ai pu retenir mes larmes.",
      },
      {
        ja: "彼の態度には怒り[を禁じ得ない]。",
        reading: "かれのたいどにはいかり[をきんじえない]。",
        romaji: "Kare no taido ni wa ikari [o kinji enai].",
        fr: "Son attitude me met dans une colère que je ne peux réprimer.",
      },
    ],
    tip: "Réservé aux émotions qu'on ne peut retenir : 涙, 怒り, 同情, 驚き.",
    lessonId: "n1-contraint",
  },
  "n1-ni-sokushite": {
    formula: "Nom + [に即して]",
    examples: [
      {
        ja: "現状[に即して]、計画を見直す。",
        reading: "げんじょう[にそくして]、けいかくをみなおす。",
        romaji: "Genjou [ni sokushite], keikaku o minaosu.",
        fr: "Nous révisons le plan en fonction de la situation actuelle.",
      },
      {
        ja: "事実[に即して]報告してください。",
        reading: "じじつ[にそくして]ほうこくしてください。",
        romaji: "Jijitsu [ni sokushite] houkoku shite kudasai.",
        fr: "Faites votre rapport en vous en tenant aux faits.",
      },
    ],
    tip: "Sens : en se conformant à une réalité ou à une règle ; style formel.",
    lessonId: "n1-reference",
  },
  "n1-tarimo": {
    formula: "Quantité minimale (一) + [たりとも] + négation",
    examples: [
      {
        ja: "一円[たりとも]無駄にでき[ない]。",
        reading: "いちえん[たりとも]むだにでき[ない]。",
        romaji: "Ichien [tari to mo] muda ni deki[nai].",
        fr: "On ne peut gaspiller un seul yen.",
      },
      {
        ja: "一瞬[たりとも]気を抜け[ない]。",
        reading: "いっしゅん[たりとも]きをぬけ[ない]。",
        romaji: "Isshun [tari to mo] ki o nuke[nai].",
        fr: "On ne peut relâcher son attention même un instant.",
      },
    ],
    tip: "Toujours avec la plus petite unité (一円, 一瞬, 一日) et une négation.",
    lessonId: "n1-extreme",
  },
  "n1-to-iedomo": {
    formula: "Nom / Forme neutre + [といえども]",
    examples: [
      {
        ja: "専門家[といえども]、間違えることはある。",
        reading: "せんもんか[といえども]、まちがえることはある。",
        romaji: "Senmonka [to ie domo], machigaeru koto wa aru.",
        fr: "Même un expert peut se tromper.",
      },
      {
        ja: "子ども[といえども]、責任は取らなければならない。",
        reading: "こども[といえども]、せきにんはとらなければならない。",
        romaji: "Kodomo [to ie domo], sekinin wa toranakereba naranai.",
        fr: "Tout enfant qu'il soit, il doit assumer ses responsabilités.",
      },
    ],
    tip: "Style écrit et solennel ; à l'oral, on dit plutôt でも.",
    lessonId: "n1-concession",
  },
  "n1-to-mo-naru-to": {
    formula: "Nom (statut, moment) + [ともなると]",
    examples: [
      {
        ja: "大学生[ともなると]、責任も重くなる。",
        reading: "だいがくせい[ともなると]、せきにんもおもくなる。",
        romaji: "Daigakusei [to mo naru to], sekinin mo omoku naru.",
        fr: "Une fois à l'université, on a des responsabilités plus lourdes.",
      },
      {
        ja: "年末[ともなると]、街は賑やかになる。",
        reading: "ねんまつ[ともなると]、まちはにぎやかになる。",
        romaji: "Nenmatsu [to mo naru to], machi wa nigiyaka ni naru.",
        fr: "À la fin de l'année, la ville s'anime.",
      },
    ],
    tip: "Souligne qu'en atteignant ce statut ou ce moment, les choses changent naturellement.",
    lessonId: "n1-statut",
  },
  "n5-mo": {
    formula: "Nom + [も]",
    examples: [
      {
        ja: "私[も]学生です。",
        reading: "わたし[も]がくせいです。",
        romaji: "Watashi [mo] gakusei desu.",
        fr: "Moi aussi, je suis étudiant(e).",
      },
      {
        ja: "肉[も]魚[も]食べません。",
        reading: "にく[も]さかな[も]たべません。",
        romaji: "Niku [mo] sakana [mo] tabemasen.",
        fr: "Je ne mange ni viande ni poisson.",
      },
    ],
    tip: "も prend la place de は, が et を : on ne dit pas 私はも, mais 私も.",
  },
  "n5-no": {
    formula: "Nom + [の] + Nom",
    examples: [
      {
        ja: "これは母[の]車です。",
        reading: "これははは[の]くるまです。",
        romaji: "Kore wa haha [no] kuruma desu.",
        fr: "C'est la voiture de ma mère.",
      },
      {
        ja: "日本[の]映画が好きです。",
        reading: "にほん[の]えいががすきです。",
        romaji: "Nihon [no] eiga ga suki desu.",
        fr: "J'aime les films japonais.",
      },
    ],
    tip: "L'ordre est inversé : dans 母の車, le possesseur vient d'abord.",
  },
  "n5-ka": {
    formula: "Phrase + [か]",
    examples: [
      {
        ja: "学生です[か]。",
        reading: "がくせいです[か]。",
        romaji: "Gakusei desu [ka].",
        fr: "Êtes-vous étudiant(e) ?",
      },
      {
        ja: "何を食べます[か]。",
        reading: "なにをたべます[か]。",
        romaji: "Nani o tabemasu [ka].",
        fr: "Qu'est-ce que vous mangez ?",
      },
    ],
    tip: "L'ordre des mots ne change pas : on ajoute simplement か à la fin, avec une intonation montante.",
  },
  "n5-masen-ka": {
    formula: "Verbe sans ます + [ませんか]",
    examples: [
      {
        ja: "一緒に映画を見[ませんか]。",
        reading: "いっしょにえいがをみ[ませんか]。",
        romaji: "Issho ni eiga o mi[masen ka].",
        fr: "Ça vous dirait de voir un film ensemble ?",
      },
      {
        ja: "お茶を飲み[ませんか]。",
        reading: "おちゃをのみ[ませんか]。",
        romaji: "Ocha o nomi[masen ka].",
        fr: "Et si on buvait un thé ?",
      },
    ],
    tip: "Malgré la négation, c'est une invitation : on répond いいですね pour accepter.",
  },
  "n5-mashita": {
    formula: "Verbe sans ます + [ました]／[ませんでした]",
    examples: [
      {
        ja: "昨日、すしを食べ[ました]。",
        reading: "きのう、すしをたべ[ました]。",
        romaji: "Kinou, sushi o tabe[mashita].",
        fr: "Hier, j'ai mangé des sushis.",
      },
      {
        ja: "今朝はコーヒーを飲み[ませんでした]。",
        reading: "けさはコーヒーをのみ[ませんでした]。",
        romaji: "Kesa wa koohii o nomi[masen deshita].",
        fr: "Ce matin, je n'ai pas bu de café.",
      },
    ],
    tip: "Le japonais n'a qu'un passé : ました traduit aussi bien « j'ai mangé » que « je mangeais ».",
  },
  "n5-hoshii": {
    formula: "Nom + [がほしい]",
    examples: [
      {
        ja: "新しいパソコン[がほしい]です。",
        reading: "あたらしいパソコン[がほしい]です。",
        romaji: "Atarashii pasokon [ga hoshii] desu.",
        fr: "Je voudrais un nouvel ordinateur.",
      },
      {
        ja: "猫[がほしい]です。",
        reading: "ねこ[がほしい]です。",
        romaji: "Neko [ga hoshii] desu.",
        fr: "J'aimerais avoir un chat.",
      },
    ],
    tip: "ほしい s'emploie pour un objet (猫がほしい) ; pour une action, on dit ～たい (食べたい).",
  },
  "n5-te-kara": {
    formula: "Verbe en forme [て] + [から]",
    examples: [
      {
        ja: "手を洗っ[てから]食べます。",
        reading: "てをあらっ[てから]たべます。",
        romaji: "Te o arat[te kara] tabemasu.",
        fr: "Je mange après m'être lavé les mains.",
      },
      {
        ja: "宿題をし[てから]遊びます。",
        reading: "しゅくだいをし[てから]あそびます。",
        romaji: "Shukudai o shi[te kara] asobimasu.",
        fr: "Je joue après avoir fait mes devoirs.",
      },
    ],
    tip: "Ne pas confondre avec から seul (« parce que ») : ici, から suit la forme て.",
  },
  "n5-mae-ni": {
    formula: "Verbe (dictionnaire) + [前に]",
    examples: [
      {
        ja: "寝る[前に]本を読みます。",
        reading: "ねる[まえに]ほんをよみます。",
        romaji: "Neru [mae ni] hon o yomimasu.",
        fr: "Je lis un livre avant de dormir.",
      },
      {
        ja: "食事[の前に]手を洗います。",
        reading: "しょくじ[のまえに]てをあらいます。",
        romaji: "Shokuji [no mae ni] te o araimasu.",
        fr: "Je me lave les mains avant le repas.",
      },
    ],
    tip: "Avant 前に, le verbe garde la forme du dictionnaire : 寝る前に, jamais 寝た前に.",
  },
  "n5-to": {
    formula: "Nom + [と] + Nom",
    examples: [
      {
        ja: "パン[と]牛乳を買いました。",
        reading: "パン[と]ぎゅうにゅうをかいました。",
        romaji: "Pan [to] gyuunyuu o kaimashita.",
        fr: "J'ai acheté du pain et du lait.",
      },
      {
        ja: "友達[と]映画を見ます。",
        reading: "ともだち[と]えいがをみます。",
        romaji: "Tomodachi [to] eiga o mimasu.",
        fr: "Je regarde un film avec un ami.",
      },
    ],
    tip: "と relie seulement des noms ; pour relier deux phrases, on utilise la forme て.",
  },
  "n4-tsumori": {
    formula: "Verbe (dictionnaire / ない) + [つもり]だ",
    examples: [
      {
        ja: "来年、日本に行く[つもり]です。",
        reading: "らいねん、にほんにいく[つもり]です。",
        romaji: "Rainen, Nihon ni iku [tsumori] desu.",
        fr: "J'ai l'intention d'aller au Japon l'année prochaine.",
      },
      {
        ja: "今日は出かけない[つもり]だ。",
        reading: "きょうはでかけない[つもり]だ。",
        romaji: "Kyou wa dekakenai [tsumori] da.",
        fr: "Je n'ai pas l'intention de sortir aujourd'hui.",
      },
    ],
    tip: "Plus ferme que ～ようと思う : on l'emploie pour un projet bien décidé.",
  },
  "n4-te-shimau": {
    formula: "Verbe en forme て + [しまう]",
    examples: [
      {
        ja: "財布をなくし[てしまいました]。",
        reading: "さいふをなくし[てしまいました]。",
        romaji: "Saifu o nakushi[te shimaimashita].",
        fr: "J'ai perdu mon portefeuille (hélas).",
      },
      {
        ja: "ケーキを全部食べ[てしまった]。",
        reading: "ケーキをぜんぶたべ[てしまった]。",
        romaji: "Keeki o zenbu tabe[te shimatta].",
        fr: "J'ai mangé tout le gâteau.",
      },
    ],
    tip: "À l'oral, てしまう devient souvent ちゃう : 食べちゃった.",
  },
  "n4-te-miru": {
    formula: "Verbe en forme て + [みる]",
    examples: [
      {
        ja: "この服を着[てみて]もいいですか。",
        reading: "このふくをき[てみて]もいいですか。",
        romaji: "Kono fuku o ki[te mite] mo ii desu ka.",
        fr: "Je peux essayer ce vêtement ?",
      },
      {
        ja: "納豆を食べ[てみました]。",
        reading: "なっとうをたべ[てみました]。",
        romaji: "Nattou o tabe[te mimashita].",
        fr: "J'ai goûté les haricots de soja fermentés, pour voir.",
      },
    ],
    tip: "Dans cette tournure, みる s'écrit en hiragana : il ne s'agit pas de « regarder ».",
  },
  "n4-you-ni-naru": {
    formula: "Verbe (dictionnaire / potentiel) + [ようになる]",
    examples: [
      {
        ja: "日本語が話せる[ようになりました]。",
        reading: "にほんごがはなせる[ようになりました]。",
        romaji: "Nihongo ga hanaseru [you ni narimashita].",
        fr: "Je suis devenu capable de parler japonais.",
      },
      {
        ja: "毎朝走る[ようになった]。",
        reading: "まいあさはしる[ようになった]。",
        romaji: "Maiasa hashiru [you ni natta].",
        fr: "Je me suis mis à courir tous les matins.",
      },
    ],
    tip: "À ne pas confondre avec ～ようにする, qui exprime un effort volontaire.",
  },
  "n4-shi": {
    formula: "Forme neutre + [し]",
    examples: [
      {
        ja: "この店は安い[し]、おいしいです。",
        reading: "このみせはやすい[し]、おいしいです。",
        romaji: "Kono mise wa yasui [shi], oishii desu.",
        fr: "Ce restaurant est bon marché, et en plus c'est bon.",
      },
      {
        ja: "雨だ[し]、寒い[し]、出かけたくない。",
        reading: "あめだ[し]、さむい[し]、でかけたくない。",
        romaji: "Ame da [shi], samui [shi], dekaketakunai.",
        fr: "Il pleut, il fait froid : je n'ai pas envie de sortir.",
      },
    ],
    tip: "Avec un nom ou un adjectif en な, on ajoute だ avant し : 雨だし, 静かだし.",
  },
  "n4-tari": {
    formula: "Verbe passé + [り]、Verbe passé + [り] + する",
    examples: [
      {
        ja: "週末は本を読ん[だり]、映画を見[たり]します。",
        reading: "しゅうまつはほんをよん[だり]、えいがをみ[たり]します。",
        romaji: "Shuumatsu wa hon o yon[dari], eiga o mi[tari] shimasu.",
        fr: "Le week-end, je lis, je regarde des films, ce genre de choses.",
      },
      {
        ja: "昨日は掃除をし[たり]、洗濯をし[たり]した。",
        reading: "きのうはそうじをし[たり]、せんたくをし[たり]した。",
        romaji: "Kinou wa souji o shi[tari], sentaku o shi[tari] shita.",
        fr: "Hier, j'ai fait le ménage, la lessive, ce genre de choses.",
      },
    ],
    tip: "La phrase se termine toujours par する : c'est lui qui porte le temps et la politesse.",
  },
  "n4-te-kureru": {
    formula: "Verbe en forme て + [くれる]",
    examples: [
      {
        ja: "友達が駅まで送っ[てくれました]。",
        reading: "ともだちがえきまでおくっ[てくれました]。",
        romaji: "Tomodachi ga eki made okut[te kuremashita].",
        fr: "Mon ami m'a raccompagné jusqu'à la gare.",
      },
      {
        ja: "母が弁当を作っ[てくれた]。",
        reading: "ははがべんとうをつくっ[てくれた]。",
        romaji: "Haha ga bentou o tsukut[te kureta].",
        fr: "Ma mère m'a préparé mon déjeuner.",
      },
    ],
    tip: "くれる va toujours vers moi ou mes proches ; pour un service rendu aux autres, on dit ～てあげる.",
  },
  "n4-kamoshirenai": {
    formula: "Forme neutre + [かもしれない]",
    examples: [
      {
        ja: "明日は雨[かもしれない]。",
        reading: "あしたはあめ[かもしれない]。",
        romaji: "Ashita wa ame [kamoshirenai].",
        fr: "Il pleuvra peut-être demain.",
      },
      {
        ja: "彼はもう帰った[かもしれません]。",
        reading: "かれはもうかえった[かもしれません]。",
        romaji: "Kare wa mou kaetta [kamoshiremasen].",
        fr: "Il est peut-être déjà rentré.",
      },
    ],
    tip: "Avec un nom ou un adjectif en な, on retire だ : 雨かもしれない, pas 雨だかもしれない.",
  },
  "n4-yasui-nikui": {
    formula: "Verbe sans ます + [やすい]／[にくい]",
    examples: [
      {
        ja: "このペンは書き[やすい]です。",
        reading: "このペンはかき[やすい]です。",
        romaji: "Kono pen wa kaki[yasui] desu.",
        fr: "Ce stylo est agréable pour écrire.",
      },
      {
        ja: "この漢字は覚え[にくい]。",
        reading: "このかんじはおぼえ[にくい]。",
        romaji: "Kono kanji wa oboe[nikui].",
        fr: "Ce kanji est difficile à retenir.",
      },
    ],
    tip: "Le tout se conjugue comme un adjectif en い : 書きやすかった, 覚えにくくない.",
  },
  "n5-ya": {
    formula: "Nom + [や] + Nom (+ など)",
    examples: [
      {
        ja: "机の上に本[や]ノートがあります。",
        reading: "つくえのうえにほん[や]ノートがあります。",
        romaji: "Tsukue no ue ni hon [ya] nooto ga arimasu.",
        fr: "Sur le bureau, il y a des livres, des cahiers, etc.",
      },
      {
        ja: "りんご[や]バナナなどを買いました。",
        reading: "りんご[や]バナナなどをかいました。",
        romaji: "Ringo [ya] banana nado o kaimashita.",
        fr: "J'ai acheté des pommes, des bananes, etc.",
      },
    ],
    tip: "や laisse entendre que la liste continue ; と donne une liste complète.",
  },
  "n5-dake": {
    formula: "Nom / quantité + [だけ]",
    examples: [
      {
        ja: "水[だけ]飲みます。",
        reading: "みず[だけ]のみます。",
        romaji: "Mizu [dake] nomimasu.",
        fr: "Je ne bois que de l'eau.",
      },
      {
        ja: "日本語は少し[だけ]分かります。",
        reading: "にほんごはすこし[だけ]わかります。",
        romaji: "Nihongo wa sukoshi [dake] wakarimasu.",
        fr: "Je comprends juste un peu le japonais.",
      },
    ],
    tip: "だけ peut remplacer を ou が : on dit 水だけ飲みます.",
  },
  "n5-ni-iku": {
    formula: "Verbe sans ます + [に行きます]",
    examples: [
      {
        ja: "映画を見[に行きます]。",
        reading: "えいがをみ[にいきます]。",
        romaji: "Eiga o mi [ni ikimasu].",
        fr: "Je vais voir un film.",
      },
      {
        ja: "図書館へ本を借り[に行きました]。",
        reading: "としょかんへほんをかり[にいきました]。",
        romaji: "Toshokan e hon o kari [ni ikimashita].",
        fr: "Je suis allé·e emprunter des livres à la bibliothèque.",
      },
    ],
    tip: "Avec un nom d'action, le nom suffit : 買い物に行きます.",
  },
  "n5-deshou": {
    formula: "Verbe / adjectif / nom + [でしょう]",
    examples: [
      {
        ja: "明日は雨[でしょう]。",
        reading: "あしたはあめ[でしょう]。",
        romaji: "Ashita wa ame [deshou].",
        fr: "Demain, il pleuvra sans doute.",
      },
      {
        ja: "たぶん、彼は来ない[でしょう]。",
        reading: "たぶん、かれはこない[でしょう]。",
        romaji: "Tabun, kare wa konai [deshou].",
        fr: "Il ne viendra sans doute pas.",
      },
    ],
    tip: "Avec une montée de la voix, でしょう demande une confirmation : « n'est-ce pas ? ».",
  },
  "n5-kute": {
    formula: "Adjectif en い sans い + [くて] + adjectif",
    examples: [
      {
        ja: "この部屋は広[くて]明るいです。",
        reading: "このへやはひろ[くて]あかるいです。",
        romaji: "Kono heya wa hiro[kute] akarui desu.",
        fr: "Cette pièce est grande et lumineuse.",
      },
      {
        ja: "このケーキは安[くて]おいしいです。",
        reading: "このケーキはやす[くて]おいしいです。",
        romaji: "Kono keeki wa yasu[kute] oishii desu.",
        fr: "Ce gâteau est bon marché et délicieux.",
      },
    ],
    tip: "Pour un adjectif en な ou un nom, on emploie で : 静かできれいです.",
  },
  "n5-naru": {
    formula: "Adjectif sans い + [くなる]　／　Nom + [になる]",
    examples: [
      {
        ja: "寒[くなりました]。",
        reading: "さむ[くなりました]。",
        romaji: "Samu[ku narimashita].",
        fr: "Il s'est mis à faire froid.",
      },
      {
        ja: "姉は先生[になりました]。",
        reading: "あねはせんせい[になりました]。",
        romaji: "Ane wa sensei [ni narimashita].",
        fr: "Ma grande sœur est devenue professeure.",
      },
    ],
    tip: "Adjectif en い : い devient く (寒くなる). Adjectif en な ou nom : に (元気になる).",
  },
  "n5-ga-mais": {
    formula: "Phrase + [が]、 + phrase",
    examples: [
      {
        ja: "日本語は難しいです[が]、おもしろいです。",
        reading: "にほんごはむずかしいです[が]、おもしろいです。",
        romaji: "Nihongo wa muzukashii desu [ga], omoshiroi desu.",
        fr: "Le japonais est difficile, mais intéressant.",
      },
      {
        ja: "肉は食べます[が]、魚は食べません。",
        reading: "にくはたべます[が]、さかなはたべません。",
        romaji: "Niku wa tabemasu [ga], sakana wa tabemasen.",
        fr: "Je mange de la viande, mais pas de poisson.",
      },
    ],
    tip: "が « mais » suit la phrase entière, juste avant la virgule ; けど est plus familier.",
  },
  "n5-ja-arimasen": {
    formula: "Nom + [じゃありません]",
    examples: [
      {
        ja: "私は先生[じゃありません]。",
        reading: "わたしはせんせい[じゃありません]。",
        romaji: "Watashi wa sensei [ja arimasen].",
        fr: "Je ne suis pas professeur.",
      },
      {
        ja: "今日は休み[ではありません]。",
        reading: "きょうはやすみ[ではありません]。",
        romaji: "Kyou wa yasumi [de wa arimasen].",
        fr: "Aujourd'hui, ce n'est pas un jour de congé.",
      },
    ],
    tip: "じゃありません est la forme courante à l'oral ; ではありません est plus soignée.",
  },
  "n5-mashou-ka": {
    formula: "Verbe sans ます + [ましょうか]",
    examples: [
      {
        ja: "窓を開け[ましょうか]。",
        reading: "まどをあけ[ましょうか]。",
        romaji: "Mado o ake[mashou ka].",
        fr: "Voulez-vous que j'ouvre la fenêtre ?",
      },
      {
        ja: "荷物を持ち[ましょうか]。",
        reading: "にもつをもち[ましょうか]。",
        romaji: "Nimotsu o mochi[mashou ka].",
        fr: "Voulez-vous que je porte vos bagages ?",
      },
    ],
    tip: "ましょうか propose son aide ; ましょう invite à faire quelque chose ensemble.",
  },
  "n5-ichiban": {
    formula: "Groupe + で + [一番] + adjectif",
    examples: [
      {
        ja: "家族の中で父が[一番]背が高いです。",
        reading: "かぞくのなかでちちが[いちばん]せがたかいです。",
        romaji: "Kazoku no naka de chichi ga [ichiban] se ga takai desu.",
        fr: "Dans ma famille, c'est mon père le plus grand.",
      },
      {
        ja: "富士山は日本で[一番]高い山です。",
        reading: "ふじさんはにほんで[いちばん]たかいやまです。",
        romaji: "Fujisan wa Nihon de [ichiban] takai yama desu.",
        fr: "Le mont Fuji est la plus haute montagne du Japon.",
      },
    ],
    tip: "Pour comparer deux choses seulement, on emploie より et のほうが.",
  },
  "n5-ato-de": {
    formula: "Verbe en た + [あとで]　／　Nom の + [あとで]",
    examples: [
      {
        ja: "宿題をした[あとで]、テレビを見ます。",
        reading: "しゅくだいをした[あとで]、テレビをみます。",
        romaji: "Shukudai o shita [ato de], terebi o mimasu.",
        fr: "Après avoir fait mes devoirs, je regarde la télé.",
      },
      {
        ja: "食事の[あとで]、散歩します。",
        reading: "しょくじの[あとで]、さんぽします。",
        romaji: "Shokuji no [ato de], sanpo shimasu.",
        fr: "Après le repas, je me promène.",
      },
    ],
    tip: "Le verbe se met à la forme en た (食べたあとで). Après un nom, on ajoute の (食事のあとで).",
  },
  "n5-mada-te-imasen": {
    formula: "まだ + Verbe en て + [いません]",
    examples: [
      {
        ja: "まだ手紙を書いて[いません]。",
        reading: "まだてがみをかいて[いません]。",
        romaji: "Mada tegami o kaite [imasen].",
        fr: "Je n'ai pas encore écrit la lettre.",
      },
      {
        ja: "宿題はまだ終わって[いません]。",
        reading: "しゅくだいはまだおわって[いません]。",
        romaji: "Shukudai wa mada owatte [imasen].",
        fr: "Mes devoirs ne sont pas encore finis.",
      },
    ],
    tip: "Pour « pas encore », on dit ていません et non ませんでした (qui veut dire « je ne l'ai pas fait »).",
  },
  "n4-shika-nai": {
    formula: "Nom + [しか] + Verbe négatif",
    examples: [
      {
        ja: "財布に百円[しか]ありません。",
        reading: "さいふにひゃくえん[しか]ありません。",
        romaji: "Saifu ni hyaku en [shika] arimasen.",
        fr: "Je n'ai que cent yens dans mon porte-monnaie.",
      },
      {
        ja: "朝はコーヒー[しか]飲みません。",
        reading: "あさはコーヒー[しか]のみません。",
        romaji: "Asa wa koohii [shika] nomimasen.",
        fr: "Le matin, je ne bois que du café.",
      },
    ],
    tip: "しか va toujours avec un verbe négatif : しかありません, jamais しかあります.",
  },
  "n4-te-ageru": {
    formula: "Verbe en て + [あげる]",
    examples: [
      {
        ja: "妹に本を読んで[あげました]。",
        reading: "いもうとにほんをよんで[あげました]。",
        romaji: "Imouto ni hon o yonde [agemashita].",
        fr: "J'ai lu un livre à ma petite sœur.",
      },
      {
        ja: "友達に駅までの道を教えて[あげました]。",
        reading: "ともだちにえきまでのみちをおしえて[あげました]。",
        romaji: "Tomodachi ni eki made no michi o oshiete [agemashita].",
        fr: "J'ai montré le chemin de la gare à un ami.",
      },
    ],
    tip: "Envers un supérieur, てあげる paraît prétentieux ; on propose plutôt avec ましょうか.",
  },
  "n4-ukemi": {
    formula: "Personne + に + Verbe [られる]",
    examples: [
      {
        ja: "先生にほめ[られました]。",
        reading: "せんせいにほめ[られました]。",
        romaji: "Sensei ni home[raremashita].",
        fr: "J'ai été félicité·e par le professeur.",
      },
      {
        ja: "弟にケーキを食べ[られました]。",
        reading: "おとうとにケーキをたべ[られました]。",
        romaji: "Otouto ni keeki o tabe[raremashita].",
        fr: "Mon petit frère a mangé mon gâteau (à mon grand regret).",
      },
    ],
    tip: "Pour les verbes en る, le passif ressemble au potentiel (食べられる) : le contexte permet de les distinguer.",
  },
  "n4-kanou": {
    formula: "Verbe en [e] + る　(読む → 読[める])",
    examples: [
      {
        ja: "日本語の新聞が読[めます]。",
        reading: "にほんごのしんぶんがよ[めます]。",
        romaji: "Nihongo no shinbun ga yo[memasu].",
        fr: "Je sais lire le journal en japonais.",
      },
      {
        ja: "漢字が少し書[けます]。",
        reading: "かんじがすこしか[けます]。",
        romaji: "Kanji ga sukoshi ka[kemasu].",
        fr: "Je sais écrire quelques kanji.",
      },
    ],
    tip: "Avec le potentiel, l'objet prend souvent が au lieu de を : 漢字が書けます.",
  },
  "n4-ka-dou-ka": {
    formula: "Forme neutre + [かどうか] + 分かりません",
    examples: [
      {
        ja: "明日来られる[かどうか]分かりません。",
        reading: "あしたこられる[かどうか]わかりません。",
        romaji: "Ashita korareru [ka dou ka] wakarimasen.",
        fr: "Je ne sais pas si je pourrai venir demain.",
      },
      {
        ja: "この答えが正しい[かどうか]確かめてください。",
        reading: "このこたえがただしい[かどうか]たしかめてください。",
        romaji: "Kono kotae ga tadashii [ka dou ka] tashikamete kudasai.",
        fr: "Vérifie si cette réponse est juste ou non.",
      },
    ],
    tip: "Avec un mot interrogatif (何, いつ, どこ), on garde seulement か : 何時に始まるか分かりません.",
  },
  "n4-hajimeru-owaru": {
    formula: "Verbe sans ます + [始める]／[終わる]",
    examples: [
      {
        ja: "雨が降り[始めました]。",
        reading: "あめがふり[はじめました]。",
        romaji: "Ame ga furi[hajimemashita].",
        fr: "Il a commencé à pleuvoir.",
      },
      {
        ja: "この本はもう読み[終わりました]。",
        reading: "このほんはもうよみ[おわりました]。",
        romaji: "Kono hon wa mou yomi[owarimashita].",
        fr: "J'ai déjà fini de lire ce livre.",
      },
    ],
    tip: "始める et 終わる se placent après le verbe sans ます : 読み始める, et non 読む始める.",
  },
  "n4-te-kuru-iku": {
    formula: "Verbe en て + [くる]／[いく]",
    examples: [
      {
        ja: "寒くなって[きました]。",
        reading: "さむくなって[きました]。",
        romaji: "Samuku natte [kimashita].",
        fr: "Il commence à faire froid.",
      },
      {
        ja: "これからも日本語を勉強して[いきます]。",
        reading: "これからもにほんごをべんきょうして[いきます]。",
        romaji: "Korekara mo nihongo o benkyou shite [ikimasu].",
        fr: "Je vais continuer à étudier le japonais.",
      },
    ],
    tip: "てくる regarde vers le présent (寒くなってきた) ; ていく regarde vers l'avenir (続けていく).",
  },
  "n4-ni-suru": {
    formula: "Nom + [にする]",
    examples: [
      {
        ja: "飲み物はコーヒー[にします]。",
        reading: "のみものはコーヒー[にします]。",
        romaji: "Nomimono wa koohii [ni shimasu].",
        fr: "Comme boisson, je prends un café.",
      },
      {
        ja: "旅行は来月[にしました]。",
        reading: "りょこうはらいげつ[にしました]。",
        romaji: "Ryokou wa raigetsu [ni shimashita].",
        fr: "Nous avons fixé le voyage au mois prochain.",
      },
    ],
    tip: "にする indique un choix qu'on fait ; になる indique un changement qui ne dépend pas de soi.",
  },
};

// Avec ceux des points tirés des leçons (N3 à N1).
export const GRAMMAR_POINT_DETAILS: Record<string, GrammarPointDetails> = {
  ...HAND_WRITTEN_DETAILS,
  ...LESSON_GRAMMAR_DETAILS,
};
