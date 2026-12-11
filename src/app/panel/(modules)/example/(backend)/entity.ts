import { z } from "zod";

export type Example = {
  id: number;
  nome: string;
};

export const ExampleFormSchema: z.ZodType<Omit<Example, "id">, unknown> = z
  .object({
    nome: z
      .string({ error: "Example precisa de no mínimo 3 caracteres!" })
      .trim()
      .min(3, "Example precisa de no mínimo 3 caracteres!"),
  })
