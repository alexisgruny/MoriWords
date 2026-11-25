"use client";

import Link from "next/link";
import { type CSSProperties, useEffect, useRef, useState } from "react";

import type { Achievement } from "@/lib/achievements/achievements";
import { CELEBRATE_EVENT, UNLOCK_EVENT } from "@/lib/achievements/achievement-store";

const COLORS = ["#e4572e", "#f3a712", "#29bf12", "#00a5cf", "#9c6ade", "#ff6f91"];
const PIECES = 36;
const BURST_MS = 1800;
const BANNER_MS = 4000;

type Piece = { id: number; style: CSSProperties };

// Tirés au moment de la fête (pas pendant le rendu) : chaque pluie est différente.
function makePieces(seed: number): Piece[] {
  return Array.from({ length: PIECES }, (_, index) => ({
    id: seed * PIECES + index,
    style: {
      left: `${Math.random() * 100}%`,
      backgroundColor: COLORS[index % COLORS.length],
      animationDelay: `${Math.random() * 250}ms`,
      animationDuration: `${1100 + Math.random() * 700}ms`,
      transform: `rotate(${Math.random() * 360}deg)`,
      ["--drift" as string]: `${(Math.random() - 0.5) * 160}px`,
    },
  }));
}

// Posée une fois dans la mise en page : confettis à la demande (celebrate())
// et bandeau « Succès débloqué ». Rien ne bouge si l'appareil demande moins
// d'animations (le CSS masque les confettis, le bandeau reste).
export function CelebrationLayer() {
  const [pieces, setPieces] = useState<Piece[]>([]);
  const [banner, setBanner] = useState<Achievement | null>(null);
  const burstRef = useRef(0);

  useEffect(() => {
    let burstTimer: ReturnType<typeof setTimeout> | undefined;
    let bannerTimer: ReturnType<typeof setTimeout> | undefined;

    const burst = () => {
      burstRef.current += 1;
      setPieces(makePieces(burstRef.current));
      clearTimeout(burstTimer);
      burstTimer = setTimeout(() => setPieces([]), BURST_MS + 300);
    };
    const onUnlock = (event: Event) => {
      const achievement = (event as CustomEvent<Achievement>).detail;
      setBanner(achievement);
      burst();
      clearTimeout(bannerTimer);
      bannerTimer = setTimeout(() => setBanner(null), BANNER_MS);
    };

    window.addEventListener(CELEBRATE_EVENT, burst);
    window.addEventListener(UNLOCK_EVENT, onUnlock);
    return () => {
      window.removeEventListener(CELEBRATE_EVENT, burst);
      window.removeEventListener(UNLOCK_EVENT, onUnlock);
      clearTimeout(burstTimer);
      clearTimeout(bannerTimer);
    };
  }, []);

  return (
    <>
      {pieces.length > 0 ? (
        <div className="confetti-layer" aria-hidden="true">
          {pieces.map((piece) => (
            <span key={piece.id} className="confetti-piece" style={piece.style} />
          ))}
        </div>
      ) : null}
      {banner ? (
        <div className="achievement-banner" role="status" aria-live="polite">
          <span className="text-3xl" aria-hidden="true">
            {banner.icon}
          </span>
          <span className="min-w-0">
            <span className="block text-xs font-semibold tracking-wide text-[var(--accent-dark)] uppercase">
              Succès débloqué
            </span>
            <span className="block font-bold text-[var(--ink)]">{banner.title}</span>
            <Link href="/jeux/succes" className="link-button text-xs!" onClick={() => setBanner(null)}>
              Voir mes succès →
            </Link>
          </span>
        </div>
      ) : null}
    </>
  );
}
