"use client";

import type { CapsuleStar } from "@/lib/types";

export default function ConstellationLines({ stars }: { stars: CapsuleStar[] }) {
  const unlocked = stars
    .filter((s) => s.unlocked && s.unlockOrder !== null)
    .sort((a, b) => (a.unlockOrder as number) - (b.unlockOrder as number));

  if (unlocked.length < 2) return null;

  return (
    <svg
      className="absolute inset-0 h-full w-full pointer-events-none"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polyline
        points={unlocked.map((s) => `${s.positionX},${s.positionY}`).join(" ")}
        fill="none"
        stroke="rgba(217,178,111,0.35)"
        strokeWidth="0.15"
        vectorEffect="non-scaling-stroke"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
