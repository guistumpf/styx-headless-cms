"use client";

import { Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import BuscaEndereco from "@/components/estyx/AutocompleteMap";
import MapaLoja from "@/components/estyx/Map";
import { saveStore } from "../(backend)/actions";
import { EMPTY, type Store } from "../(backend)/entity";
import { useEntityForm } from "@/hooks/useEntityForm";
import { bloquearNaoNumerico } from "@/helpers";

type StoreFormProps = {
  store?: Store;
};

export default function StoreForm({ store }: StoreFormProps) {
  const isEditing = Boolean(store);
  const initialValues = store
    ? {
      numeroLoja: store.numeroLoja,
      nome: store.nome,
      numeroEndereco: store.numeroEndereco,
      complemento: store.complemento,
      referencia: store.referencia,
      latitude: Number.isFinite(store.latitude) ? store.latitude : null,
      longitude: Number.isFinite(store.longitude) ? store.longitude : null,
    }
    : EMPTY;

  const {
    values,
    setField,
    patchValues,
    open,
    isControlled,
    handleOpenChange,
    saving,
    save,
  } = useEntityForm({
    initialValues,
    onSubmit: (vals) => saveStore(vals, store?.id),
    successMessage: isEditing ? "Unidade Atualizada!" : "Unidade Adicionada!",
  });

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {!isControlled && (
        <DialogTrigger render={<Button className="cursor-pointer" />}>
          <Plus className="h-4 w-4" />
          Nova Unidade
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-md lg:max-w-3xl max-h-[90vh] overflow-y-auto lg:overflow-visible">
        <DialogHeader>
          <DialogTitle className="font-semibold text-gray-800 text-xl">
            {isEditing ? "Editar unidade" : "Adicione uma nova unidade"}
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
          {/* COLUNA ESQUERDA: formulário */}
          <div className="space-y-5">
            {/* Informações Básicas */}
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
                    value={values.nome}
                    onChange={(e) => setField("nome", e.target.value)}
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
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    onKeyDown={bloquearNaoNumerico}
                    onChange={(e) => {
                      const somenteNumeros = e.target.value.replace(/\D/g, "");
                      setField(
                        "numeroLoja",
                        somenteNumeros === "" ? null : Number(somenteNumeros)
                      );
                    }}
                    value={values.numeroLoja ?? ""}
                    placeholder="Ex: 1"
                  />
                </div>
              </div>
            </div>

            {/* Localização */}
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
                    patchValues({ latitude: lat, longitude: lng })
                  }
                />
                <p className="text-xs text-gray-400 mt-1">
                  A localização exibida no mapa é definida pelo endereço buscado
                  e pelo pin, arraste o pin para maior precisão.
                </p>
              </div>
            </div>

            {/* Detalhes do endereço */}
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
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    onKeyDown={bloquearNaoNumerico}
                    placeholder="Ex: 123"
                    value={values.numeroEndereco ?? ""}
                    onChange={(e) => {
                      const somenteNumeros = e.target.value.replace(/\D/g, "");
                      setField(
                        "numeroEndereco",
                        somenteNumeros === "" ? null : Number(somenteNumeros)
                      );
                    }}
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
                    type="text"
                    placeholder="Ex: AP 202 Bloco A"
                    value={values.complemento}
                    onChange={(e) => setField("complemento", e.target.value)}
                    maxLength={25}
                  />
                  <span className="text-xs text-gray-500">
                    {25 - values.complemento.length} caracteres restantes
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
                  placeholder={`Observações para facilitar o encontro da unidade ${"               "}Ex: Ao lado de uma fundação de idosos`}
                  value={values.referencia}
                  onChange={(e) => setField("referencia", e.target.value)}
                  maxLength={150}
                />
                <span className="text-xs text-gray-500">
                  {150 - values.referencia.length} caracteres restantes
                </span>
              </div>
            </div>

            <Button className="w-full" onClick={save} disabled={saving}>
              {saving
                ? "Salvando..."
                : isEditing
                  ? "Salvar Alterações"
                  : "Adicionar Unidade"}
            </Button>
          </div>

          {/* preview do mapa */}
          <div className="lg:sticky lg:top-0 lg:self-start">
            <span className="text-sm text-black font-medium">Preview</span>
            <div className="mt-1 rounded-lg bg-gray-50 h-48 lg:h-full lg:min-h-70 flex items-center justify-center overflow-hidden">
              {values.latitude !== null && values.longitude !== null ? (
                <MapaLoja
                  lat={values.latitude}
                  lng={values.longitude}
                  draggable
                  onDragEnd={({ lat, lng }) =>
                    patchValues({ latitude: lat, longitude: lng })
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
            {values.latitude !== null && values.longitude !== null && (
              <p className="text-xs text-black mt-1">
                *Arraste o pin ou clique no mapa para maior precisão*
              </p>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
