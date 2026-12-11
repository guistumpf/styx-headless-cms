"use server";

import { revalidatePath } from "next/cache";
import { getEntityByTableName } from "@/engine/entities";
import { runAction, runValidated } from "@/lib/action";
import { ExampleFormSchema } from "./entity";
import { createExampleTable } from "./db";

async function resolveExampleContext() {
  const entity = await getEntityByTableName("example");
  if (!entity) {
    throw new Error('Entidade "example" não encontrada em admin.entity.');
  }
  return {
    table: createExampleTable(entity),
    path: entity.path,
  };
}

export async function saveExample(raw: unknown, id?: number) {
  return runValidated(ExampleFormSchema, raw, async (data) => {
    const { table, path } = await resolveExampleContext();
    if (id !== undefined) {
      await table.update(id, data);
    } else {
      await table.insert(data);
    }
    revalidatePath(path);
    revalidatePath("/panel");
  });
}

export async function removeExample(id: number) {
  return runAction(async () => {
    const { table, path } = await resolveExampleContext();
    await table.delete(id);
    revalidatePath(path);
    revalidatePath("/panel");
  });
}
