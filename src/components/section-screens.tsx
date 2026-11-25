import { SectionExamples, SectionRule, SectionRuleContent, splitParagraph } from "@/components/lesson-view";
import type { LessonExample, LessonSection } from "@/lib/course/lessons";

// Écrans pour ScreenPager, au format des leçons (fiches de grammaire et de
// conjugaison).

// Une règle : entière sur ordinateur ; sur téléphone, en morceaux de quelques
// phrases, regroupés ensuite tant qu'ils tiennent (comme dans les leçons).
export function ruleScreens(section: LessonSection, key = "rule", title = "La règle") {
  const parts = section.paragraphs.flatMap((paragraph) => splitParagraph(paragraph));
  if (parts.length < 2) return [{ key, title, content: <SectionRule section={section} number={null} /> }];
  return [
    { key, title, desktopOnly: true, content: <SectionRule section={section} number={null} /> },
    ...parts.map((paragraph, paragraphIndex) => ({
      key: `${key}-${paragraphIndex}`,
      title,
      phoneOnly: true,
      content: (
        <section className={paragraphIndex > 0 ? "panel rule-continued" : "panel"}>
          <SectionRuleContent section={section} number={null} paragraphs={[paragraph]} continued={paragraphIndex > 0} />
        </section>
      ),
    })),
  ];
}

// Des exemples : un seul cadre sur ordinateur ; sur téléphone, un exemple par
// écran (lecture, romaji et traduction : trois ne tenaient pas), que le
// découpage regroupe ensuite quand ils tiennent ensemble.
export function exampleScreens(key: string, examples: LessonExample[]) {
  if (examples.length === 0) return [];
  return [
    { key, title: "Exemples", desktopOnly: true, content: <SectionExamples examples={examples} showRomaji /> },
    ...examples.map((example) => ({
      key: `${key}-${example.ja}`,
      title: "Exemples",
      phoneOnly: true,
      content: <SectionExamples examples={[example]} showRomaji />,
    })),
  ];
}
