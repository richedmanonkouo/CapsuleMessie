"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function UnlockPage() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    });

    setLoading(false);

    if (res.ok) {
      router.push("/");
      router.refresh();
    } else {
      setError("Ce n'est pas le bon code. Essaie encore.");
    }
  }

  return (
    <main className="sky-gradient min-h-screen flex items-center justify-center px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-2xl border border-nebula2/60 bg-nebula/40 backdrop-blur-sm p-8 text-center animate-rise"
      >
        <p className="font-mono text-xs tracking-[0.2em] text-mist uppercase mb-3">
          Accès privé
        </p>
        <h1 className="font-display text-3xl text-paper mb-6">
          Un ciel n'appartient qu'à deux personnes
        </h1>
        <input
          autoFocus
          type="password"
          inputMode="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Code secret"
          className="w-full rounded-lg bg-void border border-nebula2 px-4 py-3 text-paper text-center font-mono tracking-widest placeholder:text-mist/60 focus:outline-none focus:border-gold transition-colors"
        />
        {error && (
          <p role="alert" className="text-rose text-sm mt-3">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={loading || code.length === 0}
          className="mt-6 w-full rounded-lg bg-gold text-void font-medium py-3 hover:shadow-glowSoft transition-shadow disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {loading ? "Vérification…" : "Entrer"}
        </button>
      </form>
    </main>
  );
}
