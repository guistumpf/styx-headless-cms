  import { type SQL } from "drizzle-orm";
    import { db } from "./index";

    export type RawRow = Record<string, unknown>;

    export async function queryRows<T>(
      query: SQL,
      mapRow?: (row: RawRow) => T
    ): Promise<T[]> {
      const rows = (await db.execute(query)) as unknown as RawRow[];
      return mapRow ? rows.map(mapRow) : (rows as T[]);
    }