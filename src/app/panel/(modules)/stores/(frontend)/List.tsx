import { ExternalLink, Store as StoreIcon } from "lucide-react";
import EntityPageShell from "@/components/estyx/EntityPageShell";
import MapaLoja from "@/components/estyx/Map";
import ActionsDrop from "@/components/estyx/ActionsElipsis";
import { Card, CardContent } from "@/components/ui/card";
import type { Store } from "../(backend)/entity";
import { removeStore } from "../(backend)/actions";
import StoreForm from "./Form";

type StoresListProps = {
  title: string;
  stores: Store[];
};

export default function StoresList({ title, stores }: StoresListProps) {
  return (
    <EntityPageShell
      title={title}
      count={stores.length}
      action={<StoreForm />}
      emptyIcon={<StoreIcon className="h-8 w-8 text-muted-foreground mb-2" />}
      emptyTitle="Nenhuma unidade cadastrada"
      emptyDescription='Clique em "Nova Unidade" acima para cadastrar a primeira.'
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 w-full">
        {stores.map((store) => (
          <Card
            key={store.id}
            className="overflow-hidden hover:shadow-md transition-shadow"
          >
            <CardContent className="flex gap-4 p-4">
              <div className="shrink-0 w-36 flex flex-col gap-1.5">
                <div className="h-36 w-36 rounded-md overflow-hidden border">
                  <MapaLoja
                    lat={store.latitude}
                    lng={store.longitude}
                    className="w-full h-full pointer-events-none"
                  />
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${store.latitude},${store.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1 text-xs text-muted-foreground hover:text-foreground hover:underline"
                >
                  Abrir no Google Maps
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="flex-1 min-w-0 flex flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-col flex-1 min-w-0 pt-1">
                    <span className="text-[12px] font-bold text-muted-foreground uppercase tracking-wider">
                      ID {store.numeroLoja}
                    </span>
                    <h3 className="font-semibold leading-tight truncate mt-0.5 text-base">
                      {store.nome}
                    </h3>
                  </div>

                  <ActionsDrop
                    id={store.id}
                    onDelete={removeStore}
                    editDialog={<StoreForm store={store} />}
                  />
                </div>

                {store.numeroEndereco === null && !store.referencia ? (
                  <p className="mt-2 text-sm text-muted-foreground italic">
                    Sem informações adicionais
                  </p>
                ) : (
                  <div className="mt-2 flex flex-col gap-1.5 text-sm">
                    {store.numeroEndereco !== null && (
                      <div className="space-y-0.5">
                        <p className="truncate">
                          <span className="text-muted-foreground">Número: </span>
                          <span className="text-foreground">
                            {store.numeroEndereco}
                          </span>
                        </p>
                        {store.complemento && (
                          <p className="truncate">
                            <span className="text-muted-foreground font-medium">
                              Complemento:{" "}
                            </span>
                            <span className="text-foreground">
                              {store.complemento}
                            </span>
                          </p>
                        )}
                      </div>
                    )}

                    {store.referencia && (
                      <div>
                        <p className="text-muted-foreground text-xs font-semibold">
                          Ponto de referência
                        </p>
                        <p className="text-foreground break-all line-clamp-3">
                          {store.referencia}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </EntityPageShell>
  );
}
