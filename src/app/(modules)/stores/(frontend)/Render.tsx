import { ExternalLink } from "lucide-react";
import Add from "./Form";
import MapaLoja from "@/components/estyx/Map";
import { Card, CardContent } from "@/components/ui/card";
import ActionsDrop from "@/components/estyx/ActionsElipsis";
import { lojasTable } from "../(backend)/db";
import { remove } from "../(backend)/actions";

export default async function Render() {
  const realrender = await lojasTable.getAll();

  return (
    <>
      <Add />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-3 mt-5 max-w-4xl mx-auto px-4 w-full">
        {realrender.map((store) => {
          const {
            id,
            numeroLoja,
            nome,
            latitude,
            longitude,
            numeroEndereco,
            referencia,
            complemento,
          } = store;

          return (
            <Card
              key={id}
              className="overflow-hidden hover:shadow-md transition-shadow"
            >
              <CardContent className="flex gap-4 p-4">
                <div className="shrink-0 w-36 flex flex-col gap-1.5">
                  <div className="h-36 w-36 rounded-md overflow-hidden border">
                    <MapaLoja
                      lat={latitude}
                      lng={longitude}
                      className="w-full h-full pointer-events-none"
                    />
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`}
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
                        ID {numeroLoja}
                      </span>
                      <h3 className="font-semibold leading-tight truncate mt-0.5 text-base">
                        {nome}
                      </h3>
                    </div>

                    <div className="flex gap-2 shrink-0">
                      <ActionsDrop
                        id={id}
                        onDelete={remove}
                        editDialog={<Add store={store} />}
                      />
                    </div>
                  </div>

                  <div className="mt-2 flex flex-col gap-1.5 text-sm">
                    {numeroEndereco !== null && (
                      <p className="truncate">
                        <span className="text-muted-foreground">Número: </span>
                        <span className="text-foreground">
                          {numeroEndereco}
                        </span>
                        {complemento !== "" && (
                          <>
                            <br />
                            <span className="text-muted-foreground font-medium">
                              Complemento:{" "}
                            </span>
                            <span className="text-foreground">
                              {complemento}
                            </span>
                          </>
                        )}
                      </p>
                    )}

                    {numeroEndereco === null && referencia === "" && (
                      <p className="text-muted-foreground italic">
                        Sem informações adicionais
                      </p>
                    )}

                    {referencia !== "" && (
                      <div>
                        <p className="text-muted-foreground text-xs font-semibold">
                          Ponto de referência
                        </p>
                        <p className="text-foreground break-all line-clamp-3">
                          {referencia}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </>
  );
}
