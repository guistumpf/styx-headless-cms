"use client";

import { createContext, useContext, useState } from "react";
import type { ActionResult } from "@/lib/action";

type DialogControl = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

export const EntityDialogContext = createContext<DialogControl | null>(null);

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
  const externalDialog = useContext(EntityDialogContext);
  const [internalOpen, setInternalOpen] = useState(false);
  const [edits, setEdits] = useState<Partial<TForm>>({});
  const [saving, setSaving] = useState(false);

  const isControlled = externalDialog !== null;
  const open = externalDialog ? externalDialog.open : internalOpen;
  const setOpen = externalDialog ? externalDialog.setOpen : setInternalOpen;

  const values = { ...initialValues, ...edits } as TForm;
  const isDirty = JSON.stringify(values) !== JSON.stringify(initialValues);

  function setField<K extends keyof TForm>(field: K, value: TForm[K]) {
    setEdits((prev) => ({ ...prev, [field]: value }));
  }

  function patchValues(partial: Partial<TForm>) {
    setEdits((prev) => ({ ...prev, ...partial }));
  }

  function reset() {
    setEdits({});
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
    isControlled,
    handleOpenChange,
    saving,
    isDirty,
    save,
    reset,
  };
}
