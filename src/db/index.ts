import postgres from "postgres";

const globalForDb = globalThis as unknown as {
  sqlClient?: ReturnType<typeof postgres>;
};

export const sql =
  globalForDb.sqlClient ??
  postgres(process.env.DATABASE_URL!, {
    prepare: false, // compatível com Transaction Pooler (Supabase / PgBouncer)
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.sqlClient = sql;
}
