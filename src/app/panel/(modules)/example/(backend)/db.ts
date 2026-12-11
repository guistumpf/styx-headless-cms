import { getEntityTable, type CmsEntity } from "@/engine/entities";
import { Table, type RawRow } from "@/db/query";
import type { Example } from "./entity";

export function rowToExample(row: RawRow): Example {
  return {
    id: Number(row.id),
    nome: String(row.nome ?? ""),
  };
}

export function createExampleTable(entity: CmsEntity): Table<Example> {
  return new Table<Example>(entity.fullTableName, rowToExample);
}

export async function getExampleTable(): Promise<Table<Example>> {
  return getEntityTable<Example>("example", rowToExample);
}
