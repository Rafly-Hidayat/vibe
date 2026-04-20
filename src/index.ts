import { sql } from "drizzle-orm";
import { Elysia } from "elysia";
import { getDb } from "./db/index";
import { users } from "./db/schema";

const app = new Elysia()
  .onError(({ code, error, set }) => {
    switch (code) {
      case "VALIDATION":
      case "PARSE":
        set.status = 400;
        return { ok: false as const, error: error.message };
      case "NOT_FOUND":
        set.status = 404;
        return { ok: false as const, error: "Not Found" };
      default:
        set.status = 500;
        console.error(error);
        return { ok: false as const, error: "Internal Server Error" };
    }
  })
  .get("/", () => ({
    ok: true as const,
    name: "vibe",
    message: "Bun + Elysia + Drizzle + MySQL",
  }))
  .get("/health", () => ({ ok: true as const, service: "vibe" }))
  .get("/health/db", async ({ set }) => {
    const db = getDb();
    if (!db) {
      set.status = 503;
      return {
        ok: false as const,
        error: "DATABASE_URL tidak diset",
      };
    }
    try {
      await db.execute(sql`SELECT 1`);
      return { ok: true as const, database: "up" };
    } catch {
      set.status = 503;
      return { ok: false as const, database: "down" };
    }
  })
  .get("/users", async ({ set }) => {
    const db = getDb();
    if (!db) {
      set.status = 503;
      return { ok: false as const, error: "Database tidak dikonfigurasi" };
    }
    const rows = await db.select().from(users);
    return { ok: true as const, data: rows };
  });

const port = Number(process.env.PORT) || 3000;

app.listen(port);

console.log(`Listening on http://localhost:${port}`);
