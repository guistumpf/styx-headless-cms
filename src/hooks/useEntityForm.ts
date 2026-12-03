"use client";

import { useState } from "react";
import type { ActionResult } from "@/lib/action";

type OpenChangeDetails = {
  reason: string;
  cancel: () => void;
};

type UseEntityFormOptions<TForm extends Record<string, unknown>> = {
  initialValues: TForm;
  onSubmit: (values: TForm) => Promise<ActionResult>;
  successMessage?: string;
  errorMessage?: string;
};

export function useEntityForm<TForm extends Record<string, unknown>>({
  initialValues,
  onSubmit,
  successMessage = "Salvo com sucesso!",
  errorMessage = "Erro inesperado de conexão. Tente novamente.",
}: UseEntityFormOptions<TForm>) {
  const [values, setValues] = useState<TForm>(initialValues);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const isDirty = JSON.stringify(values) !== JSON.stringify(initialValues);

  function setField<K extends keyof TForm>(field: K, value: TForm[K]) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  function patchValues(partial: Partial<TForm>) {
    setValues((prev) => ({ ...prev, ...partial }));
  }

  function reset() {
    setValues(initialValues);
  }

  function handleOpenChange(newOpen: boolean, eventDetails: OpenChangeDetails) {
    if (!newOpen) {
      if (eventDetails.reason === "outside-press") {
        eventDetails.cancel();
        return;
      }

      if (isDirty) {
        const confirmar = window.confirm(
          "Tem certeza que deseja fechar? Os dados preenchidos serão perdidos."
        );
        if (!confirmar) {
          eventDetails.cancel();
          return;
        }
      }

      reset();
    }

    setOpen(newOpen);
  }

  async function save() {
    if (saving) return;

    setSaving(true);
    try {
      const result = await onSubmit(values);
      if (!result.ok) {
        alert(result.error);
        return;
      }

      if (successMessage) alert(successMessage);
      reset();
      setOpen(false);
    } catch (err) {
      console.error(err);
      alert(errorMessage);
    } finally {
      setSaving(false);
    }
  }

  return {
    values,
    setField,
    patchValues,
    open,
    setOpen,
    handleOpenChange,
    saving,
    isDirty,
    save,
    reset,
  };
}


