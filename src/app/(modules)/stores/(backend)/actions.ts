"use server";

import { revalidatePath } from "next/cache";
import { runValidated } from "@/lib/action";
import { storeFormSchema } from "../entity";
import { lojasTable } from "./db";

export default async function insertStore(raw: unknown) {
  return runValidated(storeFormSchema, raw, async (data) => {
    await lojasTable.insert(data);
    revalidatePath("/");
  });
}
