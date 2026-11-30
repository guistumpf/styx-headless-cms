 // src/db/query.ts
    import { sql, type SQL } from "drizzle-orm";
    import { db } from "./index";

    export type RawRow = Record<string, unknown>;

    export async function queryRows<T>(
      query: SQL,
      mapRow?: (row: RawRow) => T
    ): Promise<T[]> {
      const rows = (await db.execute(query)) as unknown as RawRow[];
      return mapRow ? rows.map(mapRow) : (rows as T[]);
    }

    export class Table<T> {
      constructor(
        public readonly name: SQL,
        private mapRow: (row: RawRow) => T
      ) {}

      async getAll(): Promise<T[]> {
        return queryRows(sql`SELECT * FROM ${this.name}`, this.mapRow);
      }

      async getById(id: number): Promise<T | null> {
        const rows = await queryRows(
          sql`SELECT * FROM ${this.name} WHERE id = ${id} LIMIT 1`,
          this.mapRow
        );
        return rows[0] ?? null;
      }

      async delete(id: number): Promise<void> {
        await db.execute(sql`DELETE FROM ${this.name} WHERE id = ${id}`);
      }
    }