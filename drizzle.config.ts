import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./app/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  schemaFilter: ["public"], // continua sendo boa prática no Supabase, mesmo na v0
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});