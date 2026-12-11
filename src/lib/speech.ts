// Lecture à voix haute du japonais avec la synthèse vocale du navigateur ou
// du téléphone (Web Speech API) : gratuite, sans service externe, rien
// n'est envoyé à un serveur de MoriWords.

// Un peu plus lent que la normale : on apprend, on n'écoute pas un anime.
const LEARNER_RATE = 0.85;

export function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
}

// Voix japonaise installée (les listes se chargent parfois après coup).
export function findJapaneseVoice(): SpeechSynthesisVoice | undefined {
  if (!isSpeechSupported()) {
    return undefined;
  }
  return pickJapaneseVoice(window.speechSynthesis.getVoices());
}

// Voix neuronales ou « améliorées » (Edge, Chrome, iOS, macOS) : nettement
// plus naturelles que les voix de base, surtout sur un son isolé comme あ.
const GOOD_VOICE = /natural|neural|online|google|premium|enhanced|nanami|kyoko|o-ren/i;

type VoiceLike = Pick<SpeechSynthesisVoice, "lang" | "name" | "localService">;

export function pickJapaneseVoice<T extends VoiceLike>(voices: T[]): T | undefined {
  const japanese = voices.filter((voice) => voice.lang.replace("_", "-").toLowerCase().startsWith("ja"));
  // D'abord une bonne voix, puis une voix locale (sans délai réseau), puis la première venue.
  return (
    japanese.find((voice) => GOOD_VOICE.test(voice.name)) ?? japanese.find((voice) => voice.localService) ?? japanese[0]
  );
}

export function speakJapanese(text: string, rate = LEARNER_RATE) {
  if (!isSpeechSupported() || !text.trim()) {
    return;
  }
  const synthesis = window.speechSynthesis;
  // Un nouveau clic coupe la lecture en cours au lieu de s'y ajouter.
  synthesis.cancel();
  // Un kana seul est souvent avalé ou mal prononcé : le point final donne à
  // la voix une vraie fin de phrase.
  const utterance = new SpeechSynthesisUtterance([...text.trim()].length <= 2 ? `${text.trim()}。` : text);
  utterance.lang = "ja-JP";
  const voice = findJapaneseVoice();
  if (voice) {
    try {
      utterance.voice = voice;
    } catch {
      // Voix refusée par le navigateur : lang = ja-JP choisit sa voix japonaise par défaut.
    }
  }
  utterance.rate = rate;
  synthesis.speak(utterance);
}

// Texte à prononcer pour un kanji seul : ses lectures (la voix choisirait
// sinon une lecture au hasard), sans le point d'okurigana ni le tiret.
export function readingsToSpeak(readings: string[]): string {
  return readings.map((reading) => reading.replace(/[.-]/g, "")).join("、");
}
