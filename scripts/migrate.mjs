// Aplica las migraciones pendientes antes de arrancar el servidor.
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";
import path from "node:path";
import { fileURLToPath } from "node:url";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("Falta DATABASE_URL");
  process.exit(1);
}

const here = path.dirname(fileURLToPath(import.meta.url));
const migrationsFolder = path.resolve(here, "..", "drizzle");

const sql = postgres(url, { max: 1, onnotice: () => {} });
for (let attempt = 1; ; attempt++) {
  try {
    await sql`select 1`;
    break;
  } catch (error) {
    if (attempt >= 30) throw error;
    console.log(`Esperando a la base de datos (${attempt})…`);
    await new Promise((r) => setTimeout(r, 2000));
  }
}
await migrate(drizzle(sql), { migrationsFolder });
await sql.end();
console.log("Migraciones aplicadas");
