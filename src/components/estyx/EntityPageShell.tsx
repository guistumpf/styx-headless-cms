import { Database } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type EntityPageShellProps = {
  title: string;
  count: number;
  badge?: string;
  action?: React.ReactNode;
  emptyIcon?: React.ReactNode;
  emptyTitle?: string;
  emptyDescription?: React.ReactNode;
  children: React.ReactNode;
};

export default function EntityPageShell({
  title,
  count,
  badge,
  action,
  emptyIcon,
  emptyTitle = "Nenhum registro encontrado",
  emptyDescription,
  children,
}: EntityPageShellProps) {
  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
            {badge && (
              <Badge variant="secondary" className="font-mono text-xs">
                {badge}
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            {count} {count === 1 ? "registro cadastrado" : "registros cadastrados"}
          </p>
        </div>

        {action}
      </div>

      {count === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
          {emptyIcon ?? (
            <Database className="h-8 w-8 text-muted-foreground mb-2" />
          )}
          <p className="text-sm font-medium">{emptyTitle}</p>
          {emptyDescription && (
            <p className="text-xs text-muted-foreground mt-1">
              {emptyDescription}
            </p>
          )}
        </div>
      ) : (
        children
      )}
    </div>
  );
}
