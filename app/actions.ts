"use server"
import { sql } from "drizzle-orm";
import { db } from "./db";

export default async function AdicionarInfo(numeroloja: number | null, numeroendereco: number | null , nome: string , referencia: string){
const addinfo = await db.execute(sql`INSERT INTO "lojas" ("numeroLoja", "numeroEndereco", nome, referencia) VALUES (${numeroloja}, ${numeroendereco}, ${nome}, ${referencia})`)
}