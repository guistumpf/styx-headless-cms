import { Database } from "lucide-react";
import { getEntityColumns, type CmsEntity } from "@/engine/entities";
import { Table as DbTable, type RawRow } from "@/db/query";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

function formatCellValue(value: unknown): string {
  if (value === null || value === undefined) return "—";
  if (value instanceof Date) return value.toLocaleString("pt-BR");
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

export default async function DynamicEntityView({
  entity,
}: {
  entity: CmsEntity;
}) {
  const dbTable = new DbTable<RawRow>(entity.fullTableName, (row) => row);
  const [columns, rows] = await Promise.all([
    getEntityColumns(entity),
    dbTable.getAll(),
  ]);

  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-tight">
              {entity.name}
            </h1>
            <Badge variant="secondary" className="font-mono text-xs">
              {entity.fullTableName}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            {rows.length}{" "}
            {rows.length === 1 ? "registro encontrado" : "registros encontrados"}
          </p>
        </div>
      </div>

      {rows.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
          <Database className="h-8 w-8 text-muted-foreground mb-2" />
          <p className="text-sm font-medium">Nenhum registro encontrado</p>
          <p className="text-xs text-muted-foreground mt-1">
            A tabela <span className="font-mono">{entity.fullTableName}</span>{" "}
            está vazia.
          </p>
        </div>
      ) : (
        <div className="rounded-xl border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                {columns.map((col) => (
                  <TableHead key={col.name}>{col.name}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row, idx) => (
                <TableRow key={String(row.id ?? idx)}>
                  {columns.map((col) => (
                    <TableCell key={col.name} className="max-w-xs truncate">
                      {formatCellValue(row[col.name])}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
