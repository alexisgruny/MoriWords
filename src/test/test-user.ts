import { prisma } from "@/lib/db/prisma";

// Utilitaires des tests d'intégration uniquement : un compte jetable par
// fichier de test, dont les données (decks, textes...) disparaissent en
// cascade à sa suppression. Isole aussi chaque fichier des autres, qui
// tournent en parallèle sur la même base.

// Testeur par défaut : les tests des fonctions qui appellent Claude (simulé)
// ne doivent pas tomber sur le refus des comptes démo.
export async function createTestUser(label: string, access: "demo" | "tester" = "tester") {
  const id = `test-${label}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const email = `safe-to-delete-${id}@example.com`;

  await prisma.user.create({ data: { id, name: "Test", email, access } });

  return { id, email };
}

export async function deleteTestUser(id: string) {
  await prisma.user.deleteMany({ where: { id } });
}
