import type { z } from "zod";

export type ActionResult = { ok: true } | { ok: false; error: string };

export async function runValidated<T>(
  schema: z.ZodType<T>,
  rawInput: unknown,
  handler: (data: T) => Promise<void>
): Promise<ActionResult> {
  const parsed = schema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Dados inválidos.",
    };
  }

  return runAction(() => handler(parsed.data));
}

export async function runAction(
  handler: () => Promise<void>
): Promise<ActionResult> {
  try {
    await handler();
    return { ok: true };
  } catch (err: unknown) {
    console.error("Action error:", err);
    if (
      typeof err === "object" &&
      err !== null &&
      "code" in err &&
      err.code === "23505"
    ) {
      return {
        ok: false,
        error: "Já existe um registro cadastrado com esse número!",
      };
    }
    return { ok: false, error: "Erro interno ao salvar no banco." };
  }
}
