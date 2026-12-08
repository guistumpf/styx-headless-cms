import { cache } from "react";
import { sql } from "@/db";
import { queryRows, Table, type RawRow } from "@/db/query";

export type CmsEntity = {
  id: number;
  name: string;
  slug: string;
  path: string;
  tableSchema: string;
  tableName: string;
  fullTableName: string;
};

export type EntityColumn = {
  name: string;
  dataType: string;
  nullable: boolean;
  isIdentity: boolean;
  maxLength: number | null;
};

function normalizePath(rawPath: unknown, slug: string): string {
  const trimmed = String(rawPath ?? "").trim();
  if (!trimmed) return `/${slug}`;
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

function rowToEntity(row: RawRow): CmsEntity {
  const slug = String(row.slug ?? "").trim();
  const tableSchema = String(row.table_schema ?? "public").trim() || "public";
  const tableName = String(row.table_name ?? "").trim();

  return {
    id: Number(row.id),
    name: String(row.name ?? ""),
    slug,
    path: normalizePath(row.path, slug),
    tableSchema,
    tableName,
    fullTableName: `${tableSchema}.${tableName}`,
  };
}

const adminEntityTable = new Table<CmsEntity>("admin.entity", rowToEntity);

export const getEntities = cache(async (): Promise<CmsEntity[]> => {
  return adminEntityTable.getAll();
});

export const getEntityBySlug = cache(
  async (slug: string): Promise<CmsEntity | null> => {
    const entities = await getEntities();
    return (
      entities.find(
        (e) => e.slug === slug || e.path.replace(/^\/+/, "") === slug
      ) ?? null
    );
  }
);

export const getEntityByTableName = cache(
  async (tableName: string): Promise<CmsEntity | null> => {
    const entities = await getEntities();
    return (
      entities.find(
        (e) => e.tableName === tableName || e.slug === tableName
      ) ?? null
    );
  }
);

export async function getEntityTable<T>(
  slugOrTableName: string,
  mapRow: (row: RawRow) => T
): Promise<Table<T>> {
  const entities = await getEntities();
  const entity = entities.find(
    (e) =>
      e.slug === slugOrTableName ||
      e.tableName === slugOrTableName ||
      e.path.replace(/^\/+/, "") === slugOrTableName
  );

  if (!entity) {
    throw new Error(
      `Entidade "${slugOrTableName}" não encontrada em admin.entity.`
    );
  }

  return new Table<T>(entity.fullTableName, mapRow);
}

export async function getEntityCount(entity: CmsEntity): Promise<number> {
  const rows = await queryRows<{ total: number }>(
    sql`SELECT COUNT(*)::int AS total FROM ${sql(entity.fullTableName)}`,
    (row) => ({ total: Number(row.total ?? 0) })
  );
  return rows[0]?.total ?? 0;
}

export const getEntityColumns = cache(
  async (entity: CmsEntity): Promise<EntityColumn[]> => {
    return queryRows<EntityColumn>(
      sql`
        SELECT
          column_name,
          udt_name,
          is_nullable,
          is_identity,
          character_maximum_length
        FROM information_schema.columns
        WHERE table_schema = ${entity.tableSchema}
          AND table_name = ${entity.tableName}
        ORDER BY ordinal_position ASC
      `,
      (row) => ({
        name: String(row.column_name),
        dataType: String(row.udt_name),
        nullable: row.is_nullable === "YES",
        isIdentity: row.is_identity === "YES",
        maxLength:
          row.character_maximum_length != null
            ? Number(row.character_maximum_length)
            : null,
      })
    );
  }
);
