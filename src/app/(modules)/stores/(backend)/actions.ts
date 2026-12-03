"use server";

import { revalidatePath } from "next/cache";
import { lojasTable } from "./db";
import type { Store } from "./type";

export default async function insertStore(s: Omit<Store, "id">) {
  await lojasTable.insert({
    numeroLoja: s.numeroLoja,
    numeroEndereco: s.numeroEndereco,
    nome: s.nome,
    referencia: s.referencia,
    latitude: s.latitude,
    longitude: s.longitude,
    complemento: s.complemento,
  });

}
