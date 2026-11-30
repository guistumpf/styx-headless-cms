import { sql } from "drizzle-orm";

export const T = {
  lojas: sql`public.lojas`,
};
export { sql };