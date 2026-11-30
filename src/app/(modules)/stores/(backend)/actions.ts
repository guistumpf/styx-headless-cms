"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { T, sql } from "./db";
import type { Store } from "./type";

export default async function insertStore(s: Omit<Store, "id">) {
  await db.execute(sql`
    INSERT INTO ${T.lojas}
      ("numeroLoja", "numeroEndereco", nome, referencia, latitude, longitude, complemento)
    VALUES
      (${s.numeroLoja}, ${s.numeroEndereco}, ${s.nome}, ${s.referencia}, ${String(s.latitude)}, ${String(s.longitude)}, ${s.complemento})
  `);

  revalidatePath("/");
}


