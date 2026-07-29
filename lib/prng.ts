// PRNG déterministe (mulberry32) : même résultat côté serveur et client,
// donc pas de mismatch d'hydratation React pour le champ d'étoiles décoratif.
export function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function ambientStars(count: number, seed = 42) {
  const rand = mulberry32(seed);
  return Array.from({ length: count }, (_, i) => ({
    id: `ambient-${i}`,
    x: rand() * 100,
    y: rand() * 100,
    r: 0.6 + rand() * 1.2,
    delay: rand() * 3,
  }));
}
