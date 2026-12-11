import { shuffle } from "@/lib/shuffle";

import { JLPT_KANJI, type KanjiEntry } from "./kanji";

// Kanji qui se ressemblent à l'œil, écrits à la main : aucune donnée de forme
// dans le référentiel. Un kanji peut être dans plusieurs groupes (本 avec 木 et
// avec 休) sans que ces groupes se mélangent.
const LOOKALIKE_GROUPS = [
  "未末本木",
  "休体本",
  "土士工",
  "千干",
  "午牛年",
  "人入八",
  "大太犬天夫",
  "日目白百自",
  "田由甲申",
  "口回品",
  "右石左在有",
  "力刀",
  "万方",
  "夕名多",
  "王玉主",
  "住往注柱駐主",
  "子字学",
  "小少",
  "上止正",
  "下不",
  "水氷永泳",
  "火灰",
  "金全会",
  "見貝具真",
  "買員売",
  "読続",
  "話語説",
  "記紀起",
  "待持特時詩",
  "村材林森",
  "校交効郊",
  "何河歌",
  "先生",
  "青晴清静情精請",
  "東車束",
  "西酉四",
  "門間問聞開閉関",
  "男思界",
  "女安好",
  "母毎海",
  "父交文",
  "書昼画",
  "食飲飯館",
  "店広庁応",
  "道首通遠",
  "近新所",
  "行待街",
  "来米",
  "国図園団固困",
  "電雷雲",
  "気汽",
  "語誤",
  "学覚",
  "友反",
  "古右",
  "若苦",
  "京景涼",
  "高橋",
  "北比",
  "南幸",
  "外多",
  "今公",
  "今令会",
  "半羊",
  "長張帳",
  "白泊拍迫",
  "同向",
  "肉内",
  "地他池",
  "作昨",
  "使便",
  "場湯陽",
  "動働重",
  "勉免",
  "強弱",
  "考老者",
  "究空",
  "室屋",
  "家客",
  "試式",
  "験検険",
  "経軽径",
  "終冬",
  "紙低氏",
  "線緑録",
  "絵給",
  "組祖助",
  "計針",
  "貸借",
  "質資",
  "費貴",
  "運軍連",
  "進集",
  "達遅",
  "週調周",
  "度席",
  "親新",
  "鳥島鳴",
  "馬駅験",
  "魚漁",
  "兄元",
  "光先",
  "院完",
  "医区",
  "受授",
  "取最",
  "服報",
  "朝潮",
  "夜液",
  "暑署者都",
  "寒実",
  "熱勢",
  "暗音意",
  "味妹末",
  "姉市",
  "弟第",
  "夫失矢",
  "央英映",
  "写与",
  "申神",
  "礼札",
  "村寸",
  "付府符",
  "代式",
  "仕任",
  "低底",
  "専博",
  "単戦",
  "増贈憎",
  "識織職",
  "績積責",
  "復複腹",
  "徒従",
  "健建",
  "値直植置",
  "適敵滴",
  "因困",
  "僚寮療",
  "疑凝",
  "微徴",
  "歴暦",
  "士志",
  "偶遇隅",
  "堤提",
  "粉紛",
  "裁栽載",
  "幣弊",
  "遺遣",
  "衛衡",
  "緑縁",
  "官管",
  "倍培陪",
  "製制",
  "率卒",
  "準進",
  "順頼",
  "領頭",
  "顔産",
];

const BY_KANJI = new Map(JLPT_KANJI.map((entry) => [entry.kanji, entry]));

const LOOKALIKES = new Map<string, Set<string>>();
for (const group of LOOKALIKE_GROUPS) {
  for (const kanji of group) {
    const others = LOOKALIKES.get(kanji) ?? new Set<string>();
    for (const other of group) if (other !== kanji) others.add(other);
    LOOKALIKES.set(kanji, others);
  }
}

export function lookalikesOf(kanji: string): KanjiEntry[] {
  return [...(LOOKALIKES.get(kanji) ?? [])].map((other) => BY_KANJI.get(other)).filter((entry) => entry !== undefined);
}

// Kanji les plus piégeux pour un QCM, du plus proche au moins proche : ceux qui
// lui ressemblent, ceux du même niveau qui se lisent pareil (souvent la même
// clé), puis ceux du même niveau au nombre de traits le plus proche.
export function rankedKanjiLures(entry: KanjiEntry): KanjiEntry[] {
  const seen = new Set([entry.kanji]);
  const fresh = (list: KanjiEntry[]) =>
    list.filter((candidate) => {
      if (seen.has(candidate.kanji)) return false;
      seen.add(candidate.kanji);
      return true;
    });

  const sameLevel = JLPT_KANJI.filter((candidate) => candidate.level === entry.level);
  const lookalikes = fresh(shuffle(lookalikesOf(entry.kanji)));
  const sameSound = fresh(
    shuffle(
      sameLevel.filter((candidate) => candidate.onReadings.some((reading) => entry.onReadings.includes(reading))),
    ),
  );
  const closeStrokes = fresh(
    shuffle(
      [...sameLevel]
        .sort((a, b) => Math.abs(a.strokeCount - entry.strokeCount) - Math.abs(b.strokeCount - entry.strokeCount))
        .slice(0, 24),
    ),
  );
  return [...lookalikes, ...sameSound, ...closeStrokes];
}
