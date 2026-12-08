import Link from "next/link";
import { ArrowRight, Box, Database } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { getEntities, getEntityCount } from "@/engine/entities";

export default async function DashboardPage() {
  const entities = await getEntities();
  const counts = await Promise.all(
    entities.map((entity) => getEntityCount(entity).catch(() => null))
  );

  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Visão Geral</h1>
        <p className="text-sm text-muted-foreground">
          Selecione uma entidade para gerenciar o conteúdo do Styx Headless CMS.
        </p>
      </div>

      {entities.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
          <Database className="h-8 w-8 text-muted-foreground mb-2" />
          <p className="text-sm font-medium">Nenhuma entidade cadastrada</p>
          <p className="text-xs text-muted-foreground mt-1">
            Registre entidades na tabela{" "}
            <span className="font-mono">admin.entity</span> para exibi-las aqui.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {entities.map((entity, index) => {
            const total = counts[index];
            return (
              <Link key={entity.id} href={entity.path} className="group">
                <Card className="transition-shadow group-hover:shadow-md">
                  <CardContent className="flex items-center justify-between p-5">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                        <Box className="size-5 text-foreground" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="font-semibold text-base truncate">
                          {entity.name}
                        </h2>
                        <p className="text-xs text-muted-foreground truncate">
                          {total === null
                            ? entity.fullTableName
                            : `${total} ${total === 1 ? "registro" : "registros"}`}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
