"use server"
import { sql } from "drizzle-orm";
import { db } from "@/db";

export default async function AdicionarInfo(numeroloja: number | null, numeroendereco: number | null , nome: string , referencia: string, lat:string, lng: string, complemento: string){
const addinfo = await db.execute(sql
    `INSERT INTO "lojas"
     (
     "numeroLoja", 
     "numeroEndereco", 
      nome, 
      referencia, 
      latitude, 
      longitude, 
      complemento
      ) 
      VALUES 
      (${numeroloja}, ${numeroendereco}, ${nome}, ${referencia}, ${lat}, ${lng}, ${complemento})`)
}

