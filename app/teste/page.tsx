import { sql } from "drizzle-orm";
import { db } from "../db";

export default async function Home(){
    const view = await db.execute(sql`SELECT * FROM "lojas"`)

    return <h1>{JSON.stringify(view)}</h1>
}