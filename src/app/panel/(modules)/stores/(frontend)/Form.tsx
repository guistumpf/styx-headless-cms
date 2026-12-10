"use client";

import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import BuscaEndereco from "@/components/estyx/AutocompleteMap";
import MapaLoja from "@/components/estyx/Map";
import EntityModal from "@/components/estyx/EntityModal";
import { saveStore } from "../(backend)/actions";
import type { Store } from "../(backend)/entity";

type StoreFormProps = {
  store?: Store;
};

export default function StoreForm({ store }: StoreFormProps) {
  const isEditing = Boolean(store);

  return (
    <EntityModal
      record={store}
      action={saveStore}
      triggerLabel="Nova Unidade"
      title={isEditing ? "Editar unidade" : "Adicione uma nova unidade"}
      submitLabel={isEditing ? "Salvar Alterações" : "Adicionar Unidade"}
      successMessage={isEditing ? "Unidade Atualizada!" : "Unidade Adicionada!"}
      className="sm:max-w-md lg:max-w-3xl max-h-[90vh] overflow-y-auto lg:overflow-visible"
    >
      {(form) => {
        const { latitude, longitude } = form.values;
        const hasCoords =
          typeof latitude === "number" &&
          Number.isFinite(latitude) &&
          typeof longitude === "number" &&
          Number.isFinite(longitude);

        const complementoLen = form.values.complemento?.length ?? 0;
        const referenciaLen = form.values.referencia?.length ?? 0;

        return (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-bold text-black border-b pb-1 mb-3">
                  Informações Básicas
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3">
                  <div className="flex flex-col gap-1">
                    <Label
                      htmlFor="nome-unidade"
                      className="font-medium text-black text-sm"
                    >
                      Nome da unidade <span className="text-red-600">*</span>
                    </Label>
                    <Input
                      id="nome-unidade"
                      placeholder="Ex: Loja Ingleses Florianópolis"
                      {...form.text("nome")}
                    />
                  </div>

                  <div className="flex flex-col gap-1 w-full sm:w-24">
                    <Label
                      htmlFor="numero-unidade"
                      className="font-medium text-black text-sm"
                    >
                      N° da unid. <span className="text-red-600">*</span>
                    </Label>
                    <Input
                      id="numero-unidade"
                      placeholder="Ex: 1"
                      {...form.number("numeroLoja")}
                    />
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-lg font-bold text-black border-b pb-1 mb-3">
                  Localização
                </h2>
                <div className="flex flex-col gap-1">
                  <Label className="text-sm text-black font-medium">
                    Endereço <span className="text-red-600">*</span>
                  </Label>
                  <BuscaEndereco
                    onSelecionar={({ lat, lng }) =>
                      form.patchValues({ latitude: lat, longitude: lng })
                    }
                  />
                  <p className="text-xs text-gray-400 mt-1">
                    {isEditing
                      ? "Busque apenas se quiser alterar a localização atual marcada no mapa."
                      : "A localização exibida no mapa é definida pelo endereço buscado e pelo pin, arraste o pin para maior precisão."}
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-lg font-bold text-black border-b pb-1 mb-3">
                  Detalhes do endereço
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-3">
                  <div className="flex flex-col gap-1 w-full sm:w-24">
                    <Label
                      htmlFor="numero-local"
                      className="text-sm text-black font-medium"
                    >
                      Número
                    </Label>
                    <Input
                      id="numero-local"
                      placeholder="Ex: 123"
                      {...form.number("numeroEndereco")}
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <Label
                      htmlFor="complemento"
                      className="text-sm text-black font-medium"
                    >
                      Complemento (Opcional)
                    </Label>
                    <Input
                      id="complemento"
                      placeholder="Ex: AP 202 Bloco A"
                      maxLength={25}
                      {...form.text("complemento")}
                    />
                    <span className="text-xs text-gray-500">
                      {25 - complementoLen} caracteres restantes
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-1 mt-3">
                  <Label
                    htmlFor="referencia"
                    className="text-sm text-black font-medium"
                  >
                    Ponto de referência (Opcional)
                  </Label>
                  <Textarea
                    id="referencia"
                    placeholder="Observações para facilitar o encontro da unidade. Ex: Ao lado de uma fundação de idosos"
                    maxLength={150}
                    {...form.text("referencia")}
                  />
                  <span className="text-xs text-gray-500">
                    {150 - referenciaLen} caracteres restantes
                  </span>
                </div>
              </div>

              {form.submitButton}
            </div>

            <div className="lg:sticky lg:top-0 lg:self-start">
              <span className="text-sm text-black font-medium">Preview</span>
              <div className="mt-1 rounded-lg bg-gray-50 h-48 lg:h-full lg:min-h-70 flex items-center justify-center overflow-hidden">
                {hasCoords ? (
                  <MapaLoja
                    lat={latitude}
                    lng={longitude}
                    draggable
                    onDragEnd={({ lat, lng }) =>
                      form.patchValues({ latitude: lat, longitude: lng })
                    }
                  />
                ) : (
                  <p className="text-xs text-gray-400 text-center px-4">
                    Oi! Seu mapa vai aparecer aqui! 👀
                    <br />
                    Selecione um endereço para ver o preview
                  </p>
                )}
              </div>
              {hasCoords && (
                <p className="text-xs text-black mt-1">
                  *Arraste o pin ou clique no mapa para maior precisão*
                </p>
              )}
            </div>
          </div>
        );
      }}
    </EntityModal>
  );
}
