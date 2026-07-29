import "dotenv/config";
import { readFileSync } from "fs";
import { join } from "path";
import { Pool } from "pg";

async function main() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_URL?.includes("localhost")
      ? false
      : { rejectUnauthorized: false },
  });

  const sql = readFileSync(join(__dirname, "..", "db", "schema.sql"), "utf-8");
  await pool.query(sql);
  console.log("✅ Schéma créé.");
  await pool.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
