import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";

import { activatePendingTester } from "@/lib/access/access";
import { prisma } from "@/lib/db/prisma";
import { isEmailConfigured, sendPasswordResetEmail, sendVerificationEmail } from "@/lib/email/send-email";

// Comptes utilisateurs : email + mot de passe (haché par la librairie) et
// Google. Variables d'environnement :
// - BETTER_AUTH_SECRET (obligatoire en production) : signe les sessions.
// - BETTER_AUTH_URL : adresse publique du site (https://moriwords.com).
// - GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET : bouton Google, masqué sans elles.
// - OWNER_EMAIL : le compte créé avec cet email récupère les données d'avant
//   les comptes (decks, textes, tentatives, vocabulaire sans propriétaire).
// - RESEND_API_KEY / EMAIL_FROM : « mot de passe oublié » et confirmation de
//   l'adresse e-mail (voir src/lib/email).

const googleClientId = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;
export const isGoogleConfigured = Boolean(googleClientId && googleClientSecret);

// Donne au propriétaire du site tout ce qui a été créé avant les comptes.
async function claimLegacyData(userId: string) {
  const [decks, sourceTexts, attempts, vocabulary] = await prisma.$transaction([
    prisma.deck.updateMany({ where: { userId: null }, data: { userId } }),
    prisma.sourceText.updateMany({ where: { userId: null }, data: { userId } }),
    prisma.exerciseAttempt.updateMany({ where: { userId: null }, data: { userId } }),
    prisma.vocabularyEntry.updateMany({ where: { userId: null }, data: { userId } }),
  ]);

  console.info(
    `Données existantes rattachées au propriétaire : ${decks.count} deck(s), ${sourceTexts.count} texte(s), ${attempts.count} tentative(s), ${vocabulary.count} mot(s) de vocabulaire.`,
  );
}

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
    // Mot de passe oublié : lien valable une heure, toutes les sessions du
    // compte fermées une fois le mot de passe changé.
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: isEmailConfigured
      ? async ({ user, url }) => {
          await sendPasswordResetEmail(user.email, user.name, url);
        }
      : undefined,
  },
  // Confirmation de l'adresse : envoyée à l'inscription, sans bloquer la
  // connexion. Seul un code testeur l'exige (src/lib/access/access.ts) : la
  // confirmation active un code saisi avant. Les comptes Google arrivent déjà
  // confirmés.
  emailVerification: isEmailConfigured
    ? {
        sendOnSignUp: true,
        autoSignInAfterVerification: true,
        expiresIn: 24 * 60 * 60,
        sendVerificationEmail: async ({ user, url }) => {
          await sendVerificationEmail(user.email, user.name, url);
        },
        afterEmailVerification: async (user) => {
          await activatePendingTester(user.id);
        },
      }
    : undefined,
  socialProviders:
    googleClientId && googleClientSecret
      ? { google: { clientId: googleClientId, clientSecret: googleClientSecret } }
      : {},
  databaseHooks: {
    user: {
      create: {
        after: async (user) => {
          const ownerEmail = process.env.OWNER_EMAIL?.trim().toLowerCase();

          if (ownerEmail && user.email.toLowerCase() === ownerEmail) {
            await claimLegacyData(user.id);
          }
        },
      },
    },
  },
  // Pose le cookie de session aussi depuis les Server Actions (Next.js).
  plugins: [nextCookies()],
});

