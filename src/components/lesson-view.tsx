import Link from "next/link";
import type { ReactNode } from "react";

import { AddWordsToDeck } from "@/components/add-words-to-deck";
import { LessonExercise, type LessonCourseInfo } from "@/components/lesson-exercise";
import { LessonKanaTable } from "@/components/lesson-kana-table";
import { LessonKanji } from "@/components/lesson-kanji";
import { type LessonModule, LessonPager } from "@/components/lesson-pager";
import { MarkedText } from "@/components/marked-text";
import { ModuleQuiz } from "@/components/module-quiz";
import { SpeakButton } from "@/components/speak-button";
import { type Course, nextCourse } from "@/lib/course/courses";
import { type Lesson, type LessonExample, type LessonSection, romajiOf, stripMarks } from "@/lib/course/lessons";
import { sectionQuiz, vocabularyQuiz } from "@/lib/course/module-quiz";
import { GRAMMAR_POINT_DETAILS } from "@/lib/grammar/point-details";
import { grammarPoints } from "@/lib/grammar/points";
import { KANA, type KanaGroup, kanaRowLengths } from "@/lib/kana/kana";
import { JLPT_KANJI, kanjiCardFields } from "@/lib/kanji/kanji";
import { kanjiWords } from "@/lib/kanji/kanji-pages";

// Tailles des écrans de téléphone (tout doit tenir sans défiler).
const WORDS_PER_SCREEN = 4;
// 6 : une rangée de moins, pour les sens longs des kanji N1 sur téléphone.
const KANJI_PER_SCREEN = 6;
// En rangées, pas en kana : une rangée de combinés (きゃ きゅ きょ) est aussi
// haute qu'une rangée de cinq.
const KANA_ROWS_PER_SCREEN = 4;

// Au plus size éléments par écran, répartis à parts égales : 14 kanji font
// 5 + 5 + 4 plutôt que 6 + 6 + 2 (une dernière page presque vide).
function chunk<T>(items: T[], size: number): T[][] {
  const count = Math.ceil(items.length / size);
  return Array.from({ length: count }, (_, index) =>
    items.slice(Math.round((index * items.length) / count), Math.round(((index + 1) * items.length) / count)),
  );
}

// Les kana d'une leçon, par écrans de lignes entières (あいうえお, やゆよ…) :
// une ligne coupée entre deux écrans casserait l'alignement par voyelle.
function kanaRanges(script: "hiragana" | "katakana", groups: KanaGroup[]): [number, number][] {
  const ranges: [number, number][] = [];
  let start = 0;
  let end = 0;
  let rows = 0;
  for (const row of groups.flatMap((group) => kanaRowLengths(group))) {
    if (rows === KANA_ROWS_PER_SCREEN) {
      ranges.push([start, end]);
      start = end;
      rows = 0;
    }
    end += row;
    rows += 1;
  }
  if (end > start) ranges.push([start, end]);
  // Même nombre de kana que le tableau (sécurité si les données changent).
  return end === countKana(script, groups) ? ranges : [[0, countKana(script, groups)]];
}

// Le deck créé pour un élève qui n'en a pas encore, à son premier ajout depuis une leçon.
const LESSON_DECK = { name: "Mes leçons", description: "Le vocabulaire et les kanji ajoutés depuis les leçons." };

// Une leçon d'un cours (parcours débutant, cours N5, N4…), module par module :
// chaque partie (règle, exemples, piège, exercice de fin de module), les
// kanji, le vocabulaire, puis « À retenir » et l'exercice qui la valide. Sur
// téléphone, chaque module se lit écran par écran. Lisible sans compte.
export function LessonView({ lesson, course }: { lesson: Lesson; course: Course }) {
  const next = course.lessons.find((candidate) => candidate.number === lesson.number + 1);
  const following = nextCourse(course);
  // Dernière leçon d'une partie (cours N5 à N1) : son examen de 20 questions.
  const partIndex = course.parts?.findIndex((part) => part.lessonIds[part.lessonIds.length - 1] === lesson.id) ?? -1;
  const courseInfo: LessonCourseInfo = {
    basePath: course.basePath,
    title: course.title,
    isBeginner: course.id === "debutant",
    examLevel: course.examLevel,
    next: following ? { title: following.title, href: following.basePath } : null,
    partExam:
      course.parts && partIndex >= 0 && /^N[1-5]$/.test(course.level)
        ? {
            href: `/paliers?examen=${course.level}-p${partIndex + 1}`,
            number: partIndex + 1,
            title: course.parts[partIndex].title,
          }
        : null,
  };
  const showRomaji = lesson.exercise.kind !== "kana";
  // Kanji de la leçon : sens et lectures du référentiel (page serveur).
  const lessonKanji = (lesson.kanji ?? [])
    .map((char) => JLPT_KANJI.find((entry) => entry.kanji === char))
    .filter((entry) => entry !== undefined)
    .map((entry) => ({
      kanji: entry.kanji,
      meaning: entry.meaning,
      onReadings: entry.onReadings,
      kunReadings: entry.kunReadings,
      level: entry.level,
      // Le kanji dans de vrais mots : on le retient mieux qu'isolé.
      words: kanjiWords(entry.kanji, 3),
    }));
  const kanjiToAdd = (lesson.kanji ?? [])
    .map((char) => JLPT_KANJI.find((entry) => entry.kanji === char))
    .filter((entry) => entry !== undefined)
    .map((entry) => {
      const card = kanjiCardFields(entry);
      return { written: card.lemma, kana: card.reading, fr: card.meaning };
    });
  // Un mot noté en kana : pas de lecture à part, comme dans les decks officiels.
  const wordsToAdd = (lesson.vocabulary ?? []).map((word) => {
    const written = stripMarks(word.ja);
    const kana = word.reading ? stripMarks(word.reading) : null;
    return { written, kana: kana === written ? null : kana, fr: stripMarks(word.fr) };
  });
  // Fiches de grammaire qui renvoient à cette leçon : lien dans l'autre sens.
  const grammarLinks = grammarPoints.filter((point) => GRAMMAR_POINT_DETAILS[point.id]?.lessonId === lesson.id);
  // Numéros de partie seulement pour les leçons à plusieurs parties.
  const numbered = lesson.sections.length > 1;

  const modules: LessonModule[] = [
    ...lesson.sections.map((section, index) => {
      // Partie sans exemples (présentation, conseils) : pas de quiz, donc pas
      // d'écran de quiz vide sur téléphone.
      const quizItems = sectionQuiz(lesson, index);
      return {
        id: `partie-${index + 1}`,
        title: stripMarks(section.title),
        ...sectionScreens(
          section,
          numbered ? index + 1 : null,
          showRomaji,
          quizItems.length > 0 ? <ModuleQuiz title="Vérifie ce que tu as retenu" items={quizItems} /> : null,
        ),
      };
    }),
    ...(lessonKanji.length > 0
      ? [
          {
            id: "kanji",
            title: "Les kanji de la leçon",
            screens: chunk(lessonKanji, KANJI_PER_SCREEN).map((part, index, all) => (
              <LessonKanji
                key={index}
                kanji={part}
                part={all.length > 1 ? `${index + 1}/${all.length}` : undefined}
                // Une seule fois, sur le premier écran : le bouton vaut pour toute la leçon.
                addAll={
                  index === 0 ? (
                    <AddWordsToDeck
                      words={kanjiToAdd}
                      newDeck={LESSON_DECK}
                      label={`＋ Ajouter ${kanjiToAdd.length > 1 ? `les ${kanjiToAdd.length} kanji` : "ce kanji"} à un deck`}
                    />
                  ) : null
                }
              />
            )),
          },
        ]
      : []),
    ...(lesson.exercise.kind === "kana"
      ? [
          {
            id: "kana",
            title: "Le tableau des kana",
            screens: kanaRanges(lesson.exercise.script, lesson.exercise.groups).map((range) =>
              lesson.exercise.kind === "kana" ? (
                <LessonKanaTable
                  key={range[0]}
                  script={lesson.exercise.script}
                  groups={lesson.exercise.groups}
                  range={range}
                />
              ) : null,
            ),
          },
        ]
      : []),
    ...(lesson.vocabulary
      ? [
          {
            id: "vocabulaire",
            title: "Le vocabulaire",
            screens: [
              ...chunk(lesson.vocabulary, WORDS_PER_SCREEN).map((words, index, all) => (
                <VocabularyPanel
                  key={index}
                  words={words}
                  part={all.length > 1 ? `${index + 1}/${all.length}` : undefined}
                  isBeginner={courseInfo.isBeginner}
                  addAll={
                    index === 0 ? (
                      <AddWordsToDeck
                        words={wordsToAdd}
                        newDeck={LESSON_DECK}
                        label={`＋ Ajouter ${wordsToAdd.length > 1 ? `les ${wordsToAdd.length} mots` : "ce mot"} à un deck`}
                      />
                    ) : null
                  }
                />
              )),
              ...(vocabularyQuiz(lesson).length > 0
                ? [<ModuleQuiz key="quiz" title="Vérifie le vocabulaire" items={vocabularyQuiz(lesson)} />]
                : []),
            ],
          },
        ]
      : []),
    {
      id: "exercices",
      title: lesson.keyPoints ? "À retenir et exercices" : "Exercices",
      screens: [
        ...(lesson.keyPoints
          ? [
              <div key="points" className="flex flex-col gap-3">
                <KeyPoints points={lesson.keyPoints} />
                {/* Téléphone : les fiches pour réviser, sous le résumé (seul sur son
                    écran, il paraissait vide ; sous l'exercice, elles ne tenaient pas). */}
                {grammarLinks.length > 0 || lesson.morePractice ? (
                  <section className="panel md:hidden" aria-label="Pour réviser">
                    <p className="eyebrow">Pour réviser</p>
                    <ul className="mt-2 flex flex-col gap-1.5">
                      {grammarLinks.map((point) => (
                        <li key={point.id}>
                          <Link href={`/grammaire/${point.id}`} className="link-button text-sm!">
                            📖 La fiche <span lang="ja">{point.pattern}</span>
                          </Link>
                        </li>
                      ))}
                      {lesson.morePractice ? (
                        <li>
                          <Link href={lesson.morePractice.href} className="link-button text-sm!">
                            ✍️ {lesson.morePractice.label}
                          </Link>
                        </li>
                      ) : null}
                    </ul>
                  </section>
                ) : null}
              </div>,
            ]
          : []),
        <div key="exercise" className="flex flex-col gap-3 sm:gap-5">
          <LessonExercise
            lesson={lesson}
            nextLesson={next ? { id: next.id, title: next.title } : null}
            course={courseInfo}
          />
          {lesson.morePractice ? (
            <p className="hidden text-center text-sm text-[var(--muted)] sm:block">
              Pour aller plus loin&nbsp;:{" "}
              <Link href={lesson.morePractice.href} className="link-button text-sm!">
                {lesson.morePractice.label} →
              </Link>
            </p>
          ) : null}
          {grammarLinks.length > 0 ? (
            // Masqué sur téléphone comme le lien d'au-dessus : l'écran doit tenir sans défiler.
            <p className="hidden text-center text-sm text-[var(--muted)] sm:block">
              Fiches de grammaire&nbsp;:{" "}
              {grammarLinks.map((point, index) => (
                <span key={point.id}>
                  {index > 0 ? " · " : null}
                  <Link href={`/grammaire/${point.id}`} className="link-button text-sm!">
                    {point.pattern}
                  </Link>
                </span>
              ))}
            </p>
          ) : null}
        </div>,
      ],
    },
  ];

  const intro = (
    <header className="fade-in-up">
      <p className="flex flex-wrap items-baseline gap-x-3 text-sm sm:block">
        <Link href={course.basePath} className="link-button text-sm!">
          ← {course.title}
        </Link>
        <span className="eyebrow sm:mt-3 sm:block">
          {course.level} · Leçon {lesson.number} / {course.lessons.length} · {lesson.minutes} min
        </span>
      </p>
      <h1 className="mt-1 text-xl! text-[var(--ink)] sm:text-[2.1rem]!">{lesson.title}</h1>
      <p className="mt-2 hidden text-[var(--muted)] sm:block">{lesson.summary}</p>
    </header>
  );

  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto flex max-w-3xl flex-col gap-6">
        <LessonPager modules={modules} intro={intro} />
      </div>
    </main>
  );
}

// Un paragraphe long, en morceaux de phrases d'environ PART_LENGTH caractères
// (jamais au milieu d'une phrase) : sur téléphone, de quoi compléter un écran.
const PART_LENGTH = 160;

export function splitParagraph(paragraph: string): string[] {
  if (paragraph.length <= PART_LENGTH * 1.3) return [paragraph];
  const sentences = paragraph.split(/(?<=[.!?…])\s+(?=[A-ZÀ-ÖØ-Þ«])/u);
  const parts: string[] = [];
  for (const sentence of sentences) {
    const last = parts.length - 1;
    if (last >= 0 && parts[last].length + sentence.length < PART_LENGTH) parts[last] += ` ${sentence}`;
    else parts.push(sentence);
  }
  // Pas de queue d'une demi-ligne : elle rejoint le morceau d'avant.
  if (parts.length > 1 && parts[parts.length - 1].length < 50)
    parts.splice(-2, 2, `${parts[parts.length - 2]} ${parts[parts.length - 1]}`);
  return parts;
}

// Les écrans d'une partie : la règle, les exemples (un par écran sur
// téléphone, regroupés quand ils tiennent), le piège,
// puis l'exercice de fin de module. Le piège, souvent court, rejoint l'écran
// d'avant quand ils tiennent ensemble (joinable). LessonPager regroupe ce qui tient.
function sectionScreens(
  section: LessonSection,
  number: number | null,
  showRomaji: boolean,
  quiz: ReactNode,
): { screens: ReactNode[]; joinable: number[]; phoneOnly: number[] } {
  // Règle : entière sur ordinateur ; sur téléphone, en morceaux de quelques
  // phrases, regroupés ensuite par LessonPager tant qu'ils tiennent. Par
  // paragraphes entiers, un long paragraphe laissait l'écran d'avant presque vide.
  const [firstPart, ...ruleParts] = section.paragraphs.flatMap((paragraph) => splitParagraph(paragraph));
  const screens: ReactNode[] = [
    ruleParts.length > 0 ? (
      <div key="rule" className="flex flex-col">
        <div className="max-md:hidden">
          <SectionRule section={section} number={number} />
        </div>
        <section className="panel md:hidden">
          <SectionRuleContent section={section} number={number} paragraphs={[firstPart]} />
        </section>
      </div>
    ) : (
      <SectionRule key="rule" section={section} number={number} />
    ),
    ...ruleParts.map((paragraph) => (
      <section key={`rule-${paragraph}`} className="panel rule-continued">
        <SectionRuleContent section={section} number={number} paragraphs={[paragraph]} continued />
      </section>
    )),
  ];
  const phoneOnly = ruleParts.map((_, index) => index + 1);
  const joinable: number[] = [...phoneOnly];
  // Exemples : tous ensemble sur ordinateur ; sur téléphone, un par écran,
  // regroupés tant qu'ils tiennent (trois longs exemples avec lecture et
  // romaji dépassaient l'écran de 100 px et plus).
  const allExamples = section.examples ?? [];
  if (allExamples.length > 0) {
    joinable.push(screens.length);
    screens.push(
      <div key="examples" className="flex flex-col">
        <div className="max-md:hidden">
          <SectionExamples examples={allExamples} showRomaji={showRomaji} />
        </div>
        <div className="md:hidden">
          <SectionExamples examples={allExamples.slice(0, 1)} showRomaji={showRomaji} />
        </div>
      </div>,
    );
    for (const example of allExamples.slice(1)) {
      phoneOnly.push(screens.length);
      joinable.push(screens.length);
      screens.push(<SectionExamples key={`example-${example.ja}`} examples={[example]} showRomaji={showRomaji} />);
    }
  }
  if (section.tip) {
    joinable.push(screens.length);
    screens.push(<SectionTip key="tip" tip={section.tip} />);
  }
  return { screens: quiz ? [...screens, <div key="quiz">{quiz}</div>] : screens, joinable, phoneOnly };
}

// Compté côté serveur, avec les mêmes données que le tableau.
function countKana(script: "hiragana" | "katakana", groups: KanaGroup[]): number {
  return KANA.filter((entry) => entry.script === script && groups.includes(entry.group)).length;
}

export function SectionRule({ section, number }: { section: LessonSection; number: number | null }) {
  return (
    <section className="panel">
      <SectionRuleContent section={section} number={number} />
    </section>
  );
}

// paragraphs : seulement ces paragraphes (règle découpée sur téléphone) ;
// continued : morceau suivant, sans le titre ni la formule.
export function SectionRuleContent({
  section,
  number,
  paragraphs = section.paragraphs,
  continued = false,
}: {
  section: LessonSection;
  number: number | null;
  paragraphs?: string[];
  continued?: boolean;
}) {
  if (continued) {
    return (
      <>
        <p className="eyebrow">
          <MarkedText text={section.title} /> (suite)
        </p>
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="mt-2 leading-[1.6] text-[var(--ink)]">
            <MarkedText text={paragraph} />
          </p>
        ))}
      </>
    );
  }
  return (
    <>
      <h2 className="text-lg font-bold text-[var(--ink)]">
        {number ? <span className="mr-2 text-[var(--accent-dark)]">{number}.</span> : null}
        <MarkedText text={section.title} />
      </h2>
      {section.formula ? (
        <p className="lesson-formula mt-3 text-[var(--ink)]" lang="ja">
          <span className="eyebrow mr-2">Règle</span>
          <MarkedText text={section.formula} />
        </p>
      ) : null}
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className="mt-2 leading-[1.6] text-[var(--ink)] sm:mt-3 sm:text-[1.05rem] sm:leading-8">
          <MarkedText text={paragraph} />
        </p>
      ))}
    </>
  );
}

export function SectionExamples({ examples, showRomaji }: { examples: LessonExample[]; showRomaji: boolean }) {
  return (
    <section className="panel" aria-label="Exemples">
      <p className="eyebrow">Exemples</p>
      <ExampleList examples={examples} showRomaji={showRomaji} />
    </section>
  );
}

function ExampleList({ examples, showRomaji }: { examples: LessonExample[]; showRomaji: boolean }) {
  return (
    <ul className="mt-3 flex flex-col gap-2">
      {examples.map((example) => (
        <li key={example.ja} className="flex items-center gap-3 border-l-2 border-[var(--accent)] py-1 pl-3">
          <div className="min-w-0 flex-1">
            <p className="text-lg text-[var(--ink)]" lang="ja">
              <MarkedText text={example.ja} />
            </p>
            {example.reading ? (
              <p className="text-sm text-[var(--muted)]" lang="ja">
                <MarkedText text={example.reading} />
              </p>
            ) : null}
            {/* Leçons de kana : le romaji est déjà dans la traduction. */}
            {showRomaji ? (
              <p className="text-sm text-[var(--accent-dark)] italic">
                <MarkedText text={romajiOf(example)} />
              </p>
            ) : null}
            <p className="text-sm text-[var(--muted)]">{example.fr}</p>
          </div>
          <SpeakButton text={stripMarks(example.reading ?? example.ja)} label="Écouter l'exemple" size="sm" />
        </li>
      ))}
    </ul>
  );
}

export function SectionTip({ tip }: { tip: string }) {
  return (
    <section className="panel">
      <TipBox tip={tip} />
    </section>
  );
}

function TipBox({ tip }: { tip: string }) {
  return (
    <p className="lesson-tip mt-4 text-sm leading-6 text-[var(--ink)] first:mt-0">
      <span className="mr-1 font-bold">⚠️ Piège&nbsp;:</span>
      <MarkedText text={tip} />
    </p>
  );
}

function VocabularyPanel({
  words,
  part,
  isBeginner,
  addAll,
}: {
  words: LessonExample[];
  part?: string;
  isBeginner: boolean;
  addAll: ReactNode;
}) {
  return (
    <section className="panel" aria-label="Le vocabulaire de la leçon">
      <h2 className="text-lg font-bold text-[var(--ink)]">
        Le vocabulaire de la leçon
        {part ? <span className="ml-1 text-sm font-normal text-[var(--muted)]">({part})</span> : null}
      </h2>
      <p className="mt-1 hidden text-sm text-[var(--muted)] sm:block">
        {isBeginner
          ? "L'exercice n'utilise que ces mots\u00A0: lis-les et écoute-les d'abord."
          : "Les nouveaux mots de la leçon\u00A0: lis-les et écoute-les d'abord."}
      </p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {words.map((word) => (
          <li key={word.ja} className="flex items-center gap-3 rounded-xl border border-[var(--line)] px-3 py-2">
            <div className="min-w-0 flex-1">
              <p className="text-lg font-semibold text-[var(--ink)]" lang="ja">
                {word.ja}
                {word.reading ? (
                  <span className="ml-2 text-sm font-normal text-[var(--muted)]">{word.reading}</span>
                ) : null}
              </p>
              <p className="text-sm text-[var(--accent-dark)] italic">{romajiOf(word)}</p>
              <p className="text-sm text-[var(--muted)]">{word.fr}</p>
            </div>
            <SpeakButton text={word.reading ?? word.ja} label="Écouter le mot" size="sm" />
          </li>
        ))}
      </ul>
      {addAll ? <div className="mt-3">{addAll}</div> : null}
    </section>
  );
}

function KeyPoints({ points }: { points: string[] }) {
  return (
    <section className="panel border-[var(--accent)]!" aria-label="À retenir">
      <h2 className="text-lg font-bold text-[var(--ink)]">📌 À retenir</h2>
      <ul className="mt-2 flex flex-col gap-1.5">
        {points.map((point) => (
          <li key={point} className="flex gap-2 leading-7 text-[var(--ink)]">
            <span className="text-[var(--accent)]" aria-hidden="true">
              •
            </span>
            <span>
              <MarkedText text={point} />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
