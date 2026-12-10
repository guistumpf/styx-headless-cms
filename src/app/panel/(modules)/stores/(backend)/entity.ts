import { z } from "zod";

export type Store = {
  id: number;
  numeroLoja: number;
  nome: string;
  numeroEndereco: number | null;
  complemento: string;
  referencia: string;
  latitude: number;
  longitude: number;
};

export const storeFormSchema: z.ZodType<Omit<Store, "id">, unknown> = z
  .object({
    numeroLoja: z
      .number({ error: "Loja precisa de um número!" })
      .positive("Número da loja não pode ser negativo!"),
    nome: z
      .string({ error: "Loja precisa de no mínimo 3 caracteres!" })
      .trim()
      .min(3, "Loja precisa de no mínimo 3 caracteres!"),
    numeroEndereco: z.number().nullable().default(null),
    complemento: z
      .string()
      .max(25, "Complemento não pode ter mais de 25 caracteres!")
      .default(""),
    referencia: z
      .string()
      .max(150, "Ponto de referência não pode ter mais de 150 caracteres!")
      .default(""),
    latitude: z.number({ error: "Selecione uma localização antes de salvar." }),
    longitude: z.number({ error: "Selecione uma localização antes de salvar." }),
  })
  .refine((d) => !(d.complemento && d.numeroEndereco === null), {
    message: "Complemento não pode existir sem um número!",
  });
