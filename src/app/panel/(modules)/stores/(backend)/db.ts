import { getEntityTable, type CmsEntity } from "@/engine/entities";
import { Table, type RawRow } from "@/db/query";
import type { Store } from "./entity";

export function rowToStore(row: RawRow): Store {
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

export function createStoresTable(entity: CmsEntity): Table<Store> {
  return new Table<Store>(entity.fullTableName, rowToStore);
}

export async function getStoresTable(): Promise<Table<Store>> {
  return getEntityTable<Store>("lojas", rowToStore);
}
