import { requireUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { officialLemmas } from "@/lib/decks/official-sync";
import { contextSentenceFor } from "@/lib/decks/context-sentences";
import { quizLures } from "@/lib/decks/quiz-lures";
import { writtenFormOf } from "@/lib/decks/written-form";
import { isLearningCard, limitNewCards } from "@/lib/srs/new-cards";
import { newCardsLeftToday } from "@/lib/srs/new-cards-server";

// Sens servant de pièges au QCM des nouveaux mots.
const DISTRACTOR_POOL = 80;

// Renvoie toutes les cartes dues, tous decks confondus, triées par échéance
// (les plus en retard d'abord), avec le nom du deck de chacune. Sert la page
// « Réviser tout », qui permet d'enchaîner les révisions sans changer de deck.
// Les cartes jamais révisées sont limitées au quota de nouveaux mots du jour.
export async function GET(request: Request) {
  const user = await requireUser(request);
  if (user instanceof Response) {
    return user;
  }

  try {
    const [due, newLeft, meanings] = await Promise.all([
      prisma.card.findMany({
        where: { dueAt: { lte: new Date() }, deck: { userId: user.id } },
        orderBy: { dueAt: "asc" },
        include: {
          deck: { select: { id: true, name: true, officialId: true } },
          _count: { select: { reviewLogs: true } },
        },
      }),
      newCardsLeftToday(user.id),
      prisma.card.findMany({
        where: { deck: { userId: user.id }, meaning: { not: null } },
        select: { meaning: true },
        distinct: ["meaning"],
        take: DISTRACTOR_POOL,
      }),
    ]);
    // written : écriture en kanji d'un mot noté en kana, montrée une fois le mot découvert.
    // Cartes qui ne font plus partie d'un deck officiel suivi : écartées (elles
    // sont retirées à l'ouverture du deck).
    const wantedByDeck = new Map<string, Set<string> | null>();
    const current = due.filter((card) => {
      if (!wantedByDeck.has(card.deck.id)) wantedByDeck.set(card.deck.id, officialLemmas(card.deck.officialId));
      const wanted = wantedByDeck.get(card.deck.id);
      return !wanted || wanted.has(card.lemma);
    });
    const cards = limitNewCards(current, (card) => card._count.reviewLogs === 0, newLeft).map((card) => {
      const written = writtenFormOf(card.lemma);
      // context : phrase du site qui emploie le mot (une autre selon la révision).
      // lures : pièges du QCM, seulement pour les mots qui passent par le QCM.
      const lures = isLearningCard(card) && card.meaning ? quizLures(card.lemma, card.meaning) : [];
      return { ...card, written, lures, context: contextSentenceFor(card.lemma, written, card.repetitions) };
    });
    const distractors = meanings.map((card) => card.meaning).filter((meaning): meaning is string => Boolean(meaning));

    return Response.json({ cards, newLeft, distractors });
  } catch (error) {
    console.error("Failed to fetch due cards:", error);
    return Response.json({ error: "Impossible de récupérer les cartes à réviser." }, { status: 500 });
  }
}
