import { drizzle, type MySql2Database } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

let pool: mysql.Pool | undefined;
let db: MySql2Database<typeof schema> | undefined;

export function getDb(): MySql2Database<typeof schema> | undefined {
  const url = process.env.DATABASE_URL;
  if (!url) return undefined;
  if (!pool) {
    pool = mysql.createPool(url);
    db = drizzle(pool, { schema, mode: "default" });
  }
  return db;
}

export async function closeDb() {
  if (pool) {
    await pool.end();
    pool = undefined;
    db = undefined;
  }
}

export { schema };
