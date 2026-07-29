"use client";

import { useEffect, useState } from "react";
import type { CapsuleStar } from "@/lib/types";
import { ambientStars } from "@/lib/prng";
import Star from "./Star";
import ConstellationLines from "./ConstellationLines";
import CapsuleModal from "./CapsuleModal";

const AMBIENT = ambientStars(90);

export default function NightSky() {
  const [stars, setStars] = useState<CapsuleStar[] | null>(null);
  const [openId, setOpenId] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/capsules")
      .then((res) => res.json())
      .then((data) => setStars(data.stars));
  }, []);

  const unlockedCount = stars?.filter((s) => s.unlocked).length ?? 0;
  const total = stars?.length ?? 0;

  return (
    <main className="sky-gradient relative min-h-screen overflow-hidden">
      {/* Champ d'étoiles décoratif, purement atmosphérique */}
      <div className="absolute inset-0" aria-hidden="true">
        {AMBIENT.map((a) => (
          <span
            key={a.id}
            className="absolute rounded-full bg-white/70 animate-twinkle"
            style={{
              left: `${a.x}%`,
              top: `${a.y}%`,
              width: a.r,
              height: a.r,
              animationDelay: `${a.delay}s`,
            }}
          />
        ))}
      </div>

      <header className="relative z-10 flex flex-col items-center pt-12 px-6 text-center">
        <p className="font-mono text-xs tracking-[0.25em] uppercase text-mist mb-2">
          Notre constellation
        </p>
        <h1 className="font-display text-4xl sm:text-5xl text-paper mb-3">
          Un ciel qui grandit avec nous
        </h1>
        {stars && (
          <p className="font-body text-sm text-mist">
            {unlockedCount} / {total} souvenirs révélés
          </p>
        )}
      </header>

      <div className="relative h-[70vh] min-h-[420px] mt-6">
        {stars && <ConstellationLines stars={stars} />}
        {stars?.map((s) => (
          <Star key={s.id} star={s} onOpen={setOpenId} />
        ))}
      </div>

      {openId !== null && (
        <CapsuleModal id={openId} onClose={() => setOpenId(null)} />
      )}
    </main>
  );
}
