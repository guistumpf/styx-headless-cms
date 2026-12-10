"use client";

import { createContext, useContext, useState } from "react";
import type { ActionResult } from "@/lib/action";
import { bloquearNaoNumerico } from "@/helpers";

type DialogControl = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

export const EntityDialogContext = createContext<DialogControl | null>(null);

type OpenChangeDetails = {
  reason: string;
  cancel: () => void;
};

type UseEntityFormOptions<TFields extends Record<string, unknown>> = {
  initialValues?: Partial<TFields>;
  onSubmit: (values: Partial<TFields>) => Promise<ActionResult>;
  successMessage?: string;
  errorMessage?: string;
};

export type EntityFormController<TFields extends Record<string, unknown>> = {
  values: Partial<TFields>;
  setField: <K extends keyof TFields>(
    field: K,
    value: TFields[K] | null
  ) => void;
  patchValues: (partial: Partial<TFields>) => void;
  text: <K extends keyof TFields>(
    field: K
  ) => {
    value: string;
    onChange: (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => void;
  };
  number: <K extends keyof TFields>(
    field: K
  ) => {
    type: "text";
    inputMode: "numeric";
    pattern: string;
    onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
    value: number | "";
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  };
  open: boolean;
  setOpen: (open: boolean) => void;
  isControlled: boolean;
  handleOpenChange: (
    newOpen: boolean,
    eventDetails: OpenChangeDetails
  ) => void;
  saving: boolean;
  isDirty: boolean;
  save: () => Promise<void>;
  reset: () => void;
};

function sanitizeRecord<T extends Record<string, unknown>>(
  record?: Partial<T>
): Partial<T> {
  if (!record) return {};
  const cleaned: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(record)) {
    if (key === "id") continue;
    cleaned[key] = typeof val === "number" && !Number.isFinite(val) ? null : val;
  }
  return cleaned as Partial<T>;
}

export function useEntityForm<TFields extends Record<string, unknown>>({
  initialValues,
  onSubmit,
  successMessage = "Salvo com sucesso!",
  errorMessage = "Erro inesperado de conexão. Tente novamente.",
}: UseEntityFormOptions<TFields>): EntityFormController<TFields> {
  const externalDialog = useContext(EntityDialogContext);
  const [internalOpen, setInternalOpen] = useState(false);
  const [edits, setEdits] = useState<Partial<TFields>>({});
  const [saving, setSaving] = useState(false);

  const isControlled = externalDialog !== null;
  const open = externalDialog ? externalDialog.open : internalOpen;
  const setOpen = externalDialog ? externalDialog.setOpen : setInternalOpen;

  const baseValues = sanitizeRecord<TFields>(initialValues);
  const values = { ...baseValues, ...edits } as Partial<TFields>;

  const isDirty = Object.entries(edits).some(([key, val]) => {
    const initial = baseValues[key as keyof TFields];
    const normVal = val === "" ? null : (val ?? null);
    const normInit = initial === "" ? null : (initial ?? null);
    return normVal !== normInit;
  });

  function setField<K extends keyof TFields>(
    field: K,
    value: TFields[K] | null
  ) {
    setEdits((prev) => ({ ...prev, [field]: value }));
  }

  function patchValues(partial: Partial<TFields>) {
    setEdits((prev) => ({ ...prev, ...partial }));
  }

  function text<K extends keyof TFields>(field: K) {
    const current = values[field];
    return {
      value: typeof current === "string" ? current : "",
      onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      ) => {
        setField(field, e.target.value as TFields[K]);
      },
    };
  }

  function number<K extends keyof TFields>(field: K) {
    const current = values[field];
    const numericValue: number | "" =
      typeof current === "number" && Number.isFinite(current) ? current : "";
    return {
      type: "text" as const,
      inputMode: "numeric" as const,
      pattern: "[0-9]*",
      onKeyDown: bloquearNaoNumerico,
      value: numericValue,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
        const digits = e.target.value.replace(/\D/g, "");
        setField(
          field,
          (digits === "" ? null : Number(digits)) as TFields[K] | null
        );
      },
    };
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
    text,
    number,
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
