"use client";

import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import BuscaEndereco from "@/components/estyx/AutocompleteMap";
import MapaLoja from "@/components/estyx/Map";
import EntityModal from "@/components/estyx/EntityModal";
import { saveExample } from "../(backend)/actions";
import type { Example } from "../(backend)/entity";

type ExampleFormProps = {
  example?: Example;
};

export default function ExampleForm({ example }: ExampleFormProps) {
  const isEditing = Boolean(example);

  return (
    <EntityModal
      record={example}
      action={saveExample}
      triggerLabel="Nova Unidade"
      title={isEditing ? "Editar unidade" : "Adicione uma nova unidade"}
      submitLabel={isEditing ? "Salvar Alterações" : "Adicionar Unidade"}
      successMessage={isEditing ? "Unidade Atualizada!" : "Unidade Adicionada!"}
      className="sm:max-w-md lg:max-w-3xl max-h-[90vh] overflow-y-auto lg:overflow-visible"
    >
      {(form) => {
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
                      Nome do example <span className="text-red-600">*</span>
                    </Label>
                    <Input
                      id="nome-example"
                      placeholder="Ex: Pedro Silva"
                      {...form.text("nome")}
                    />
                    {form.submitButton}
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        );
      }}
    </EntityModal>
  );
}
