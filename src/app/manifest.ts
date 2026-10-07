import type { MetadataRoute } from "next";

// Manifeste de l'application : permet d'installer MoriWords sur l'écran
// d'accueil du téléphone (icône, ouverture en plein écran sans barre du
// navigateur). Le mode hors ligne vient du service worker (public/sw.js).
// Une appli installée reste liée au domaine d'installation : celles
// installées depuis moriwords.vercel.app (redirigé vers moriwords.com)
// affichent une barre d'adresse et doivent être réinstallées.
export default function manifest(): MetadataRoute.Manifest {
  return {
    // Identifiant stable de l'appli installée (indépendant de start_url).
    id: "/",
    name: "MoriWords",
    short_name: "MoriWords",
    description: "Tes animes deviennent tes cours de japonais, expliqués en français.",
    lang: "fr",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f5f5f1",
    theme_color: "#f5f5f1",
    categories: ["education"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Réviser", url: "/decks/reviser" },
      { name: "Analyser une réplique", url: "/" },
    ],
  };
}
