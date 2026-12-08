"use server";

import { revalidatePath } from "next/cache";
import { getEntityByTableName } from "@/engine/entities";
import { runAction, runValidated } from "@/lib/action";
import { storeFormSchema } from "./entity";
import { createStoresTable } from "./db";

async function resolveStoresContext() {
  const entity = await getEntityByTableName("lojas");
  if (!entity) {
    throw new Error('Entidade "lojas" não encontrada em admin.entity.');
  }
  return {
    table: createStoresTable(entity),
    path: entity.path,
  };
}

export async function saveStore(raw: unknown, id?: number) {
  return runValidated(storeFormSchema, raw, async (data) => {
    const { table, path } = await resolveStoresContext();
    if (id !== undefined) {
      await table.update(id, data);
    } else {
      await table.insert(data);
    }
    revalidatePath(path);
    revalidatePath("/panel");
  });
}

export async function removeStore(id: number) {
  return runAction(async () => {
    const { table, path } = await resolveStoresContext();
    await table.delete(id);
    revalidatePath(path);
    revalidatePath("/panel");
  });
}
