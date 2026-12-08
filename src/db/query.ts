import type { PendingQuery, Row } from "postgres";
import { sql } from "./index";

export type RawRow = Row;
export type DbRecord = Record<string, string | number | boolean | Date | null>;

export async function queryRows<T>(
  query: PendingQuery<Row[]>,
  mapRow?: (row: RawRow) => T
): Promise<T[]> {
  const rows = await query;
  return mapRow ? Array.from(rows, mapRow) : (Array.from(rows) as unknown as T[]);
}

export async function queryOne<T>(
  query: PendingQuery<Row[]>,
  mapRow?: (row: RawRow) => T
): Promise<T | null> {
  const rows = await queryRows(query, mapRow);
  return rows[0] ?? null;
}

export class Table<T> {
  constructor(
    public readonly name: string,
    private mapRow: (row: RawRow) => T
  ) {}

  async getAll(): Promise<T[]> {
    return queryRows(sql`SELECT * FROM ${sql(this.name)} ORDER BY id ASC`, this.mapRow);
  }

  async getById(id: number): Promise<T | null> {
    return queryOne(
      sql`SELECT * FROM ${sql(this.name)} WHERE id = ${id} LIMIT 1`,
      this.mapRow
    );
  }

  async insert(row: DbRecord): Promise<T> {
    const created = await queryOne(
      sql`INSERT INTO ${sql(this.name)} ${sql(row)} RETURNING *`,
      this.mapRow
    );
    if (!created) {
      throw new Error(`Falha ao inserir registro em ${this.name}`);
    }
    return created;
  }

  async update(id: number, row: DbRecord): Promise<T | null> {
    return queryOne(
      sql`UPDATE ${sql(this.name)} SET ${sql(row)} WHERE id = ${id} RETURNING *`,
      this.mapRow
    );
  }

  async delete(id: number): Promise<void> {
    await sql`DELETE FROM ${sql(this.name)} WHERE id = ${id}`;
  }
}
