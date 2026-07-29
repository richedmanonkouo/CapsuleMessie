"use client";

import { useEffect, useState } from "react";
import type { CapsuleDetail } from "@/lib/types";

export default function CapsuleModal({
  id,
  onClose,
}: {
  id: number;
  onClose: () => void;
}) {
  const [capsule, setCapsule] = useState<CapsuleDetail | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/capsules/${id}`)
      .then(async (res) => {
        if (!res.ok) {
          const body = await res.json();
          throw new Error(body.error || "Erreur");
        }
        return res.json();
      })
      .then((data) => !cancelled && setCapsule(data))
      .catch((err) => !cancelled && setError(err.message));
    return () => {
      cancelled = true;
    };
  }, [id]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={capsule?.title || "Souvenir"}
      className="fixed inset-0 z-50 flex items-center justify-center bg-void/80 backdrop-blur-sm px-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-xl bg-paper text-void p-8 sm:p-10 shadow-2xl animate-rise"
        style={{
          backgroundImage:
            "radial-gradient(circle at 100% 0%, rgba(217,178,111,0.15), transparent 55%)",
        }}
      >
        <button
          onClick={onClose}
          aria-label="Fermer"
          className="absolute top-4 right-4 text-void/50 hover:text-void transition-colors text-xl leading-none"
        >
          ✕
        </button>

        {error && (
          <p className="text-center text-rose font-body py-8">{error}</p>
        )}

        {!capsule && !error && (
          <p className="text-center text-void/50 font-body py-8">
            Ouverture du souvenir…
          </p>
        )}

        {capsule && (
          <>
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-gold/80 mb-2">
              {new Date(capsule.unlockDate).toLocaleDateString("fr-FR", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl mb-5 leading-tight">
              {capsule.title}
            </h2>

            {capsule.mediaUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={capsule.mediaUrl}
                alt=""
                className="rounded-lg mb-5 max-h-72 w-full object-cover"
              />
            )}

            <p className="font-body text-void/85 leading-relaxed whitespace-pre-wrap">
              {capsule.message}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
