import { requireUser } from "@/lib/auth/session";
import { setClaudeContext } from "@/lib/security/claude-usage";
import { prisma } from "@/lib/db/prisma";
import { findOwnedDeck, findOwnedSourceText } from "@/lib/decks/ownership";
import { rejectIfOfficialDeck } from "@/lib/decks/official-guard";
import { normalizeCardPayload } from "@/lib/decks/card-utils";
import { autoTranslateLemma } from "@/lib/decks/auto-translate";
import { getCachedLemmaExamples, saveExamples } from "@/lib/decks/card-examples";
import { contextSentenceFor } from "@/lib/decks/context-sentences";
import { dictionaryReading } from "@/lib/decks/dictionary-reading";
import { writtenFormOf } from "@/lib/decks/written-form";
import { MAX_LEMMA_LENGTH, MAX_MEANING_LENGTH, tooLongResponse } from "@/lib/security/input-limits";
import { limitByIp } from "@/lib/security/rate-limit";

// Ajouter un mot peut enchaîner une traduction et la génération d'exemples.
export const maxDuration = 60;

// Ajoute un mot au deck sous forme de carte. Si une carte existe déjà pour ce
// mot dans ce deck, on ne crée pas de doublon : on ajoute simplement une
// nouvelle occurrence (le texte où le mot a été rencontré) à la carte existante.
export async function POST(request: Request, { params }: { params: Promise<{ deckId: string }> }) {
  const user = await requireUser(request);
  if (user instanceof Response) {
    return user;
  }

  setClaudeContext({ userId: user.id, action: "card-add" });

  const limited = await limitByIp(request, "claude");
  if (limited) {
    return limited;
  }

  try {
    const { deckId } = await params;
    const body: unknown = await request.json();

    if (typeof body !== "object" || body === null) {
      return Response.json({ error: "Le payload de carte est requis." }, { status: 400 });
    }

    const candidate = body as Record<string, unknown>;
    const lemma = typeof candidate.lemma === "string" ? candidate.lemma.trim() : "";

    if (!lemma) {
      return Response.json({ error: "Le lemme est requis." }, { status: 400 });
    }

    if (lemma.length > MAX_LEMMA_LENGTH) {
      return tooLongResponse("Le mot", MAX_LEMMA_LENGTH);
    }

    if (typeof candidate.meaning === "string" && candidate.meaning.length > MAX_MEANING_LENGTH) {
      return tooLongResponse("Le sens", MAX_MEANING_LENGTH);
    }

    // Une occurrence ne peut pointer que vers un texte de l'utilisateur.
    const requestedSourceTextId = typeof candidate.sourceTextId === "string" ? candidate.sourceTextId : null;
    const sourceTextId =
      requestedSourceTextId && (await findOwnedSourceText(requestedSourceTextId, user.id))
        ? requestedSourceTextId
        : null;
    const position =
      typeof candidate.position === "number" && Number.isInteger(candidate.position) ? candidate.position : null;

    const normalized = normalizeCardPayload({
      lemma,
      surface: typeof candidate.surface === "string" ? candidate.surface : null,
      reading: typeof candidate.reading === "string" ? candidate.reading : null,
      meaning: typeof candidate.meaning === "string" ? candidate.meaning : null,
    });

    // Forme conjuguée (食べた pour le lemme 食べる) : la lecture reçue est celle
    // de la forme rencontrée ; on enregistre celle de la forme du dictionnaire.
    const reading =
      normalized.surface && normalized.surface !== normalized.lemma
        ? ((await dictionaryReading(normalized.lemma)) ?? normalized.reading)
        : normalized.reading;

    const deck = await findOwnedDeck(deckId, user.id);

    if (!deck) {
      return Response.json({ error: "Deck introuvable." }, { status: 404 });
    }

    const locked = await rejectIfOfficialDeck(deckId);
    if (locked) {
      return locked;
    }

    // Vérifie si la carte existe déjà, pour savoir si on vient d'en créer une
    // nouvelle ou si on ajoute juste une occurrence à une carte existante.
    const existingCard = await prisma.card.findUnique({
      where: {
        deckId_lemma_sourceLanguage_targetLanguage: {
          deckId,
          lemma: normalized.lemma,
          sourceLanguage: "ja",
          targetLanguage: "fr",
        },
      },
    });

    // Sens à enregistrer : celui fourni, sinon celui déjà présent sur la carte,
    // sinon une traduction automatique (jamais d'écrasement d'un sens existant).
    // Les phrases d'exemple ne viennent que du cache par mot (déjà générées
    // pour quelqu'un d'autre) : la génération par Claude se fait à la demande,
    // depuis la liste des mots du deck.
    const hasExamples = existingCard
      ? (await prisma.cardExample.count({ where: { cardId: existingCard.id } })) > 0
      : false;
    const [meaning, generatedExamples] = await Promise.all([
      normalized.meaning ?? existingCard?.meaning ?? autoTranslateLemma(normalized.lemma),
      hasExamples ? null : getCachedLemmaExamples(normalized.lemma),
    ]);

    // Crée la carte si elle n'existe pas encore, sinon met à jour ses champs.
    const card = await prisma.card.upsert({
      where: {
        deckId_lemma_sourceLanguage_targetLanguage: {
          deckId,
          lemma: normalized.lemma,
          sourceLanguage: "ja",
          targetLanguage: "fr",
        },
      },
      // N'écrase jamais un champ déjà renseigné par null : un ajout sans
      // traduction (ex. ajout en masse) ne doit pas effacer le sens qu'une
      // traduction précédente avait enregistré pour ce mot dans ce deck.
      update: {
        surface: normalized.surface ?? existingCard?.surface ?? null,
        reading: reading ?? existingCard?.reading ?? null,
        meaning,
      },
      create: {
        deckId,
        lemma: normalized.lemma,
        surface: normalized.surface,
        reading,
        meaning,
        sourceLanguage: "ja",
        targetLanguage: "fr",
      },
    });

    if (generatedExamples) {
      await saveExamples(card.id, generatedExamples);
    }

    const examples = await prisma.cardExample.findMany({
      where: { cardId: card.id },
      orderBy: { position: "asc" },
    });

    // Enregistre le texte source comme occurrence de ce mot (sans doublon
    // si ce texte a déjà été enregistré pour cette carte).
    if (sourceTextId) {
      await prisma.wordOccurrence.upsert({
        where: {
          cardId_sourceTextId: {
            cardId: card.id,
            sourceTextId,
          },
        },
        update: {},
        create: {
          cardId: card.id,
          sourceTextId,
          position,
        },
      });
    }

    const occurrenceCount = await prisma.wordOccurrence.count({
      where: { cardId: card.id },
    });

    return Response.json(
      { card: { ...card, examples }, alreadyExisted: existingCard !== null, occurrenceCount },
      { status: 201 },
    );
  } catch (error) {
    console.error("Failed to add card to deck:", error);
    return Response.json({ error: "Impossible d'ajouter la carte au deck." }, { status: 500 });
  }
}

// Renvoie toutes les cartes d'un deck, avec les textes où chaque mot est
// apparu (utilisé pour la gestion des cartes et le mode d'entraînement "Contexte").
export async function GET(request: Request, { params }: { params: Promise<{ deckId: string }> }) {
  const user = await requireUser(request);
  if (user instanceof Response) {
    return user;
  }

  try {
    const { deckId } = await params;

    const cards = await prisma.card.findMany({
      where: { deckId, deck: { userId: user.id } },
      orderBy: { createdAt: "desc" },
      include: {
        _count: { select: { reviewLogs: true } },
        examples: { orderBy: { position: "asc" } },
        occurrences: {
          include: { sourceText: { select: { id: true, title: true, content: true } } },
          orderBy: { createdAt: "desc" },
        },
      },
    });

    // context : phrase du site qui emploie le mot (une autre selon la révision).
    return Response.json({
      cards: cards.map((card) => ({
        ...card,
        context: contextSentenceFor(card.lemma, writtenFormOf(card.lemma), card.repetitions),
      })),
    });
  } catch (error) {
    console.error("Failed to fetch deck cards:", error);
    return Response.json({ error: "Impossible de récupérer les cartes du deck." }, { status: 500 });
  }
}
