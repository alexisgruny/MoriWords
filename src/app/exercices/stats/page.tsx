import { redirect } from "next/navigation";

// Les statistiques sont maintenant dans la page des exercices (anciens liens).
export default function ExerciseStatsPage() {
  redirect("/exercices#statistiques");
}
