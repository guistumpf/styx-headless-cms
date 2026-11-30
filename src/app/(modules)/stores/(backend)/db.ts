 import { sql } from "drizzle-orm";
    import { Table } from "@/db/query";
    import type { Store } from "./type";

    function rowToStore(row: Record<string, unknown>): Store {
      return {
        id: Number(row.id),
        numeroLoja: Number(row.numeroLoja),
        nome: String(row.nome ?? ""),
        latitude: parseFloat(String(row.latitude)),
        longitude: parseFloat(String(row.longitude)),
        numeroEndereco: row.numeroEndereco != null ? Number(row.numeroEndereco) : null,
        referencia: String(row.referencia ?? ""),
        complemento: String(row.complemento ?? ""),
      };
    }

    export const lojasTable = new Table<Store>(sql`public.lojas`, rowToStore);
    export { sql };