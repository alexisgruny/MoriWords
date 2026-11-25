import type { Metadata } from "next";

import type { Course } from "@/lib/course/courses";
import type { Lesson } from "@/lib/course/lessons";
import { SITE_URL } from "@/lib/site";

// Référencement : métadonnées d'une page publique (titre, description,
// adresse canonique, aperçu de partage) et données structurées schema.org
// (JSON-LD) lues par Google pour comprendre et mettre en avant les pages.

const SITE_NAME = "MoriWords";
// Image d'aperçu commune (src/app/opengraph-image.tsx).
const SITE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "MoriWords, comprends chaque mot de japonais, en français",
};

// path : chemin de la page (« /kana »), rendu absolu grâce à metadataBase.
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    // Remplace l'aperçu du layout racine : on y remet le nom du site, la langue
    // et l'image (sans elle, un lien partagé s'affichait sans visuel). Une
    // page qui a sa propre image (opengraph-image.tsx, ex. /defi) garde la sienne.
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: SITE_NAME,
      title,
      description,
      url: path,
      images: [SITE_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [SITE_IMAGE.url] },
  };
}

const absolute = (path: string) => `${SITE_URL}${path}`;

const PROVIDER = { "@type": "Organization", name: SITE_NAME, url: SITE_URL } as const;

// Données structurées dans la page. « < » est échappé : un texte du contenu ne
// peut pas fermer la balise script (recommandation de Next pour le JSON-LD).
export function JsonLd({ data }: { data: Record<string, unknown> | Array<Record<string, unknown>> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

// Fil d'Ariane (Accueil › Leçons › Cours N5 › leçon), affiché par Google sous le titre.
export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    // Variantes tapées dans Google (« moriword », « mori words ») : aident à
    // reconnaître le nom du site.
    alternateName: ["Mori Words", "moriwords.com"],
    url: SITE_URL,
    inLanguage: "fr",
    description:
      "Apprendre le japonais en français : cours du débutant au JLPT N1, kanji, grammaire, et analyse de répliques d'anime.",
  };
}

// L'éditeur du site, avec son logo : Google peut l'afficher dans les résultats
// et relier le nom « MoriWords » au site.
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icons/icon-512.png`,
  };
}

export function courseJsonLd(course: Course) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${course.title} de japonais`,
    description: course.summary,
    url: absolute(course.basePath),
    inLanguage: "fr",
    educationalLevel: course.level,
    isAccessibleForFree: true,
    provider: PROVIDER,
    numberOfLessons: course.lessons.length,
    hasPart: course.lessons.map((lesson) => ({
      "@type": "LearningResource",
      name: lesson.title,
      url: absolute(`${course.basePath}/${lesson.id}`),
    })),
  };
}

export function lessonJsonLd(course: Course, lesson: Lesson) {
  return {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: lesson.title,
    description: lesson.summary,
    url: absolute(`${course.basePath}/${lesson.id}`),
    inLanguage: "fr",
    learningResourceType: "Leçon",
    educationalLevel: course.level,
    timeRequired: `PT${lesson.minutes}M`,
    isAccessibleForFree: true,
    isPartOf: { "@type": "Course", name: `${course.title} de japonais`, url: absolute(course.basePath) },
    provider: PROVIDER,
  };
}

export function grammarPointJsonLd(point: {
  id: string;
  pattern: string;
  meaning: string;
  level: string;
  explanation: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: `${point.pattern} : ${point.meaning}`,
    description: point.explanation,
    url: absolute(`/grammaire/${point.id}`),
    inLanguage: "fr",
    learningResourceType: "Point de grammaire",
    educationalLevel: `JLPT ${point.level}`,
    isAccessibleForFree: true,
    provider: PROVIDER,
  };
}
