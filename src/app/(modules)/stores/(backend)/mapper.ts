 import type { Store } from "./type";

    export function rowToStore(row: Record<string, unknown>): Store {
      return {
        id: Number(row.id),
        numeroLoja: Number(row.numeroLoja),
        nome: String(row.nome ?? ""),
        latitude: Number(row.latitude),
        longitude: Number(row.longitude),
        numeroEndereco: row.numeroEndereco != null ? Number(row.numeroEndereco) : null,
        referencia: String(row.referencia ?? ""),
        complemento: String(row.complemento ?? ""),
      };
    }