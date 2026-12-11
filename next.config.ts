import type { NextConfig } from "next";

// En-têtes de sécurité sur toutes les réponses. La CSP reste volontairement
// légère (pas de restriction des scripts, qui demanderait des nonces pour
// les scripts inline de Next) : elle interdit surtout l'affichage du site
// dans une iframe (clickjacking) et les plugins.
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  experimental: {
    // Cache disque de `next dev` coupé : sur le disque lent du poste de dev,
    // ses écritures et sa compaction occupaient le disque plusieurs minutes
    // et ralentissaient tout le PC. Le build (Vercel) garde son cache.
    turbopackFileSystemCacheForDev: false,
    // En local, 2 processus pour générer les ~1 000 pages statiques : avec un
    // par cœur (11), le poste de dev (8 Go de RAM) manquait de mémoire et le
    // build s'arrêtait. Vercel garde sa valeur par défaut.
    ...(process.env.VERCEL ? {} : { cpus: 2 }),
  },
  // Une seule adresse publique : www et l'ancienne adresse Vercel renvoient vers
  // moriwords.com (référencement, cookies de connexion sur un seul domaine).
  // Les routes /api restent servies telles quelles (le cron de Vercel appelle
  // l'adresse du projet avec un en-tête d'autorisation).
  async redirects() {
    return ["www.moriwords.com", "moriwords.vercel.app"].map((host) => ({
      source: "/:path((?!api/).*)",
      has: [{ type: "host" as const, value: host }],
      destination: "https://moriwords.com/:path",
      permanent: true,
    }));
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Service worker : jamais mis en cache par le navigateur (sinon une
      // nouvelle version mettrait des heures à arriver).
      {
        source: "/sw.js",
        headers: [
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self'" },
        ],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
