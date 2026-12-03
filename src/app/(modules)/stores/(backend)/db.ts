import { Table, type RawRow } from "@/db/query";
import type { Store } from "../entity";

function rowToStore(row: RawRow): Store {
  return {
    id: Number(row.id),
    numeroLoja: Number(row.numeroLoja),
    nome: String(row.nome ?? ""),
    latitude: row.latitude != null ? Number(row.latitude) : NaN,
    longitude: row.longitude != null ? Number(row.longitude) : NaN,
    numeroEndereco: row.numeroEndereco != null ? Number(row.numeroEndereco) : null,
    referencia: String(row.referencia ?? ""),
    complemento: String(row.complemento ?? ""),
  };
}

export const lojasTable = new Table<Store>("public.lojas", rowToStore);
