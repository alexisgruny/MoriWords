// Petits mots de grammaire, écritures en kana courantes et noms propres des
// exemples : absents des listes de vocabulaire, ce sont pourtant les mots
// qu'un débutant touche le plus (dictionnaire au toucher, analyse). Écrits
// à la main ; une explication courte plutôt qu'une traduction mot à mot.
export const GRAMMAR_WORDS: Record<string, string> = {
  こと: "chose, fait (transforme un verbe en nom : 読むこと, « lire »)",
  もの: "chose, objet ; aussi une explication ou un regret (ものだ)",
  よう: "manière, apparence (ように « pour que », ようだ « on dirait »)",
  れる: "marque du passif ou du potentiel (après un verbe)",
  られる: "marque du passif ou du potentiel (après un verbe)",
  せる: "faire faire (forme causative, après un verbe)",
  させる: "faire faire (forme causative, après un verbe)",
  お: "préfixe de politesse (お茶, お名前)",
  ご: "préfixe de politesse (ご家族, ご飯)",
  さ: "transforme un adjectif en nom (高さ : la hauteur)",
  さん: "M., Mme (après un nom de personne)",
  くん: "suffixe familier, surtout pour les garçons",
  ちゃん: "suffixe affectueux (enfants, proches)",
  ところ: "endroit ; moment (ところだ : sur le point de, juste en train de)",
  とき: "moment, quand",
  わけ: "raison, explication (わけだ : c'est pour ça que)",
  ほう: "côté, direction (のほうが : plutôt que)",
  おく: "faire à l'avance (après un verbe en て : ておく)",
  しまう: "finir complètement ; faire par mégarde (après un verbe en て)",
  てる: "forme orale de ている (en train de)",
  でる: "forme orale de でいる (en train de)",
  いう: "dire, appeler (という : qui s'appelle, ce qu'on appelle)",
  すぎる: "trop (après un verbe ou un adjectif : 食べすぎる)",
  やすい: "facile à (après un verbe : 読みやすい)",
  にくい: "difficile à (après un verbe : 読みにくい)",
  そう: "on dirait ; il paraît que (selon la forme)",
  みたい: "on dirait, comme",
  らしい: "il paraît que ; typique de",
  はず: "devrait (selon toute logique)",
  つもり: "intention (つもりだ : avoir l'intention de)",
  ため: "pour, dans le but de ; à cause de",
  まま: "tel quel, en laissant dans cet état",
  ばかり: "seulement, ne faire que ; tout juste",
  だけ: "seulement",
  しか: "ne… que (avec un verbe négatif)",
  くらい: "environ ; au point de",
  ぐらい: "environ ; au point de",
  など: "etc., par exemple",
  ほしい: "vouloir (avoir quelque chose) ; après un verbe en て : vouloir que quelqu'un fasse",
  しれる: "かもしれない : peut-être",
  ん: "forme orale de の (んです : explication)",
  くせ: "habitude ; くせに : alors que (reproche)",
  たとえ: "même si (たとえ…ても)",
  はじめ: "début ; をはじめ : à commencer par",
  次第: "dès que (après un verbe) ; selon",
  限る: "limiter ; に限る : rien de tel que",
  至る: "atteindre, aller jusqu'à",
  寿司: "sushi",
  子ども: "enfant",
  子供: "enfant",
  わかる: "comprendre",
  できる: "pouvoir, savoir faire ; être prêt",
  ある: "il y a, exister (objets)",
  いる: "il y a, être (êtres vivants) ; après un verbe en て : en train de",
  する: "faire",
  なる: "devenir",
  くる: "venir",
  いく: "aller",
  みる: "voir ; après un verbe en て : essayer de",
  田中: "Tanaka (nom de famille)",
  山田: "Yamada (nom de famille)",
  鈴木: "Suzuki (nom de famille)",
  佐藤: "Satō (nom de famille)",
  京都: "Kyoto",
  大阪: "Osaka",
  東京: "Tokyo",
  富士山: "le mont Fuji",
  日本: "le Japon",
};

// Forme potentielle d'un verbe du premier groupe (読める → 読む) : le verbe
// de base, ou null. Les verbes en る du second groupe (食べられる) passent par
// られる, analysé à part.
const POTENTIAL_ENDINGS: Record<string, string> = { え: "う", け: "く", げ: "ぐ", せ: "す", て: "つ", ね: "ぬ", べ: "ぶ", め: "む", れ: "る" };

export function potentialBase(lemma: string): string | null {
  const match = lemma.match(/^(.+)([えけげせてねべめれ])る$/);
  return match ? match[1] + POTENTIAL_ENDINGS[match[2]] : null;
}
