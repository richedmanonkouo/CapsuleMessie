import { Pool } from "pg";

// Un seul Pool réutilisé entre les invocations (important en serverless/Vercel:
// on évite d'ouvrir une nouvelle connexion à chaque requête).
declare global {
  // eslint-disable-next-line no-var
  var _pgPool: Pool | undefined;
}

export function getPool(): Pool {
  if (!global._pgPool) {
    global._pgPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 5,
    });
  }
  return global._pgPool;
}
