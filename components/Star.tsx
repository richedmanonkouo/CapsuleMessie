"use client";

import type { CapsuleStar } from "@/lib/types";

function daysUntil(dateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  return Math.ceil((target.getTime() - today.getTime()) / 86400000);
}

export default function Star({
  star,
  onOpen,
}: {
  star: CapsuleStar;
  onOpen: (id: number) => void;
}) {
  const size = 6 * star.size; // px de base pour le halo
  const remaining = star.unlocked ? null : daysUntil(star.unlockDate);

  return (
    <button
      type="button"
      onClick={() => star.unlocked && onOpen(star.id)}
      aria-label={
        star.unlocked
          ? `Ouvrir le souvenir : ${star.title}`
          : `Souvenir verrouillé, se débloque dans ${remaining} jour${
              remaining === 1 ? "" : "s"
            }`
      }
      disabled={!star.unlocked}
      className={[
        "group absolute -translate-x-1/2 -translate-y-1/2 rounded-full",
        star.unlocked ? "cursor-pointer" : "cursor-default",
      ].join(" ")}
      style={{ left: `${star.positionX}%`, top: `${star.positionY}%` }}
    >
      <span
        className={[
          "block rounded-full transition-all duration-300",
          star.unlocked
            ? "bg-gold shadow-glow animate-pulse_star group-hover:scale-125"
            : "bg-mist/50 animate-twinkle",
        ].join(" ")}
        style={{ width: size, height: size }}
      />

      {/* Étiquette au survol / focus */}
      <span
        className={[
          "pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-mono opacity-0 transition-opacity",
          "group-hover:opacity-100 group-focus-visible:opacity-100",
          star.unlocked
            ? "bg-void/90 text-gold border border-gold/30"
            : "bg-void/90 text-mist border border-mist/20",
        ].join(" ")}
      >
        {star.unlocked ? star.title : `dans ${remaining} j.`}
      </span>
    </button>
  );
}
