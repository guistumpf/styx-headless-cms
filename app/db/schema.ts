import { pgTable, bigint, text } from "drizzle-orm/pg-core";

export const lojas = pgTable("lojas", {
  id: bigint("id", { mode: "number" }).primaryKey().generatedByDefaultAsIdentity(),
  numeroLoja: bigint("numeroLoja", { mode: "number" }).notNull().unique(),
  nome: text("nome").default(""),
  latitude: text("latitude").default(""), //pula por agora
  longitude: text("longitude").default(""), //pula por agora
  numeroEndereco: bigint("numeroEndereco", { mode: "number" }),
  referencia: text("referencia").default(""),
  complemento: text("complemento").default("")
});