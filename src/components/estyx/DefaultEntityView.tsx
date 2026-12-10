import type { EntityColumn } from "@/engine/entities";
import type { RawRow } from "@/db/query";
import EntityPageShell from "@/components/estyx/EntityPageShell";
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

type DefaultEntityViewProps = {
  title: string;
  tableName: string;
  columns: EntityColumn[];
  rows: RawRow[];
};

export default function DefaultEntityView({
  title,
  tableName,
  columns,
  rows,
}: DefaultEntityViewProps) {
  return (
    <EntityPageShell
      title={title}
      badge={tableName}
      count={rows.length}
      emptyDescription={
        <>
          A tabela <span className="font-mono">{tableName}</span> está vazia.
        </>
      }
    >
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
    </EntityPageShell>
  );
}
