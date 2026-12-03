"use server";

import { revalidatePath } from "next/cache";
import { runAction, runValidated } from "@/lib/action";
import { storeFormSchema } from "../entity";
import { lojasTable } from "./db";

export async function saveStore(raw: unknown, id?: number) {
  return runValidated(storeFormSchema, raw, async (data) => {
    if (id !== undefined) {
      await lojasTable.update(id, data);
    } else {
      await lojasTable.insert(data);
    }
    revalidatePath("/");
  });
}

export async function remove(id: number) {
  return runAction(async () => {
    await lojasTable.delete(id);
    revalidatePath("/");
  });
}
