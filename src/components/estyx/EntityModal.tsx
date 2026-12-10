"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  useEntityForm,
  type EntityFormController,
} from "@/hooks/useEntityForm";
import type { ActionResult } from "@/lib/action";

export type EntityModalForm<TFields extends Record<string, unknown>> =
  EntityFormController<TFields> & {
    submitButton: React.ReactNode;
  };

type EntityModalProps<TEntity extends { id: number }> = {
  record?: TEntity;
  action: (values: unknown, id?: number) => Promise<ActionResult>;
  triggerLabel: string;
  title: string;
  submitLabel: string;
  successMessage?: string;
  className?: string;
  children: (form: EntityModalForm<Omit<TEntity, "id">>) => React.ReactNode;
};

export default function EntityModal<TEntity extends { id: number }>({
  record,
  action,
  triggerLabel,
  title,
  submitLabel,
  successMessage,
  className,
  children,
}: EntityModalProps<TEntity>) {
  const controller = useEntityForm<Omit<TEntity, "id">>({
    initialValues: record,
    onSubmit: (vals) => action(vals, record?.id),
    successMessage,
  });

  const submitButton = (
    <Button
      className="w-full cursor-pointer"
      onClick={controller.save}
      disabled={controller.saving}
    >
      {controller.saving ? "Salvando..." : submitLabel}
    </Button>
  );

  return (
    <Dialog open={controller.open} onOpenChange={controller.handleOpenChange}>
      {!controller.isControlled && (
        <DialogTrigger render={<Button className="cursor-pointer" />}>
          <Plus className="h-4 w-4" />
          {triggerLabel}
        </DialogTrigger>
      )}

      <DialogContent className={className}>
        <DialogHeader>
          <DialogTitle className="font-semibold text-gray-800 text-xl">
            {title}
          </DialogTitle>
        </DialogHeader>

        {children({ ...controller, submitButton })}
      </DialogContent>
    </Dialog>
  );
}
