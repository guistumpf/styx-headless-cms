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

export const EMPTY = {
  numeroLoja: null as number | null,
  nome: "",
  numeroEndereco: null as number | null,
  complemento: "",
  referencia: "",
  latitude: null as number | null,
  longitude: null as number | null,
};

export const storeFormSchema: z.ZodType<Omit<Store, "id">> = z
  .object({
    numeroLoja: z
      .number({ error: "Loja precisa de um número!" })
      .positive("Número da loja não pode ser negativo!"),
    nome: z
      .string()
      .trim()
      .min(3, "Loja precisa de no mínimo 3 caracteres!"),
    numeroEndereco: z.number().nullable(),
    complemento: z
      .string()
      .max(25, "Complemento não pode ter mais de 25 caracteres!"),
    referencia: z
      .string()
      .max(150, "Ponto de referência não pode ter mais de 150 caracteres!"),
    latitude: z.number({ error: "Selecione uma localização antes de salvar." }),
    longitude: z.number({ error: "Selecione uma localização antes de salvar." }),
  })
  .refine((d) => !(d.complemento && d.numeroEndereco === null), {
    message: "Complemento não pode existir sem um número!",
  });
