"use client";

import { Input } from "@/components/ui/input";
import { useEffect, useRef, useState } from "react";

type Feature = {
  geometry: { coordinates: [number, number] }; // [lon, lat]
  properties: {
    name?: string;
    street?: string;
    housenumber?: string;
    city?: string;
    state?: string;
  };
};

type Props = {
  onSelecionar?: (coords: { lat: number; lng: number }) => void;
};

function formatarEndereco(p: Feature["properties"]) {
  const partes = [p.name, p.street, p.housenumber, p.city, p.state].filter(
    (v): v is string => Boolean(v && v.trim())
  );
  return [...new Set(partes)].join(", ");
}

export default function BuscaEndereco({ onSelecionar }: Props) {
  const [query, setQuery] = useState("");
  const [resultados, setResultados] = useState<Feature[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setResultados([]);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      abortRef.current?.abort();
    };
  }, []);

  function buscar(texto: string) {
    setQuery(texto);
    setErro(null);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    abortRef.current?.abort();

    const termo = texto.trim();
    if (termo.length < 3) {
      setResultados([]);
      setCarregando(false);
      return;
    }

    setCarregando(true);

    // debounce: só busca 400ms depois que o usuário para de digitar
    timeoutRef.current = setTimeout(async () => {
      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const res = await fetch(`/api/geocode?q=${encodeURIComponent(termo)}`, {
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(`Erro HTTP ${res.status}`);
        }

        const data: { features?: Feature[] } = await res.json();
        const validos = (data.features ?? []).filter(
          (f) =>
            Array.isArray(f.geometry?.coordinates) &&
            formatarEndereco(f.properties).length > 0
        );
        setResultados(validos);
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        console.error("Erro ao buscar endereço:", err);
        setResultados([]);
        setErro("Não foi possível carregar as sugestões de endereço.");
      } finally {
        if (abortRef.current === controller) {
          setCarregando(false);
        }
      }
    }, 400);
  }

  function selecionar(f: Feature) {
    const [lng, lat] = f.geometry.coordinates; // GeoJSON: lon vem primeiro

    setQuery(formatarEndereco(f.properties));
    setResultados([]);
    setErro(null);

    onSelecionar?.({ lat, lng });
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <Input
        value={query}
        onChange={(e) => buscar(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && resultados.length > 0) {
            e.stopPropagation();
            setResultados([]);
          }
        }}
        placeholder="Digite o endereço"
        className="w-full"
      />
      {carregando && (
        <p className="mt-1 text-xs text-gray-500">Buscando endereços...</p>
      )}
      {erro && <p className="mt-1 text-xs text-red-600">{erro}</p>}
      {resultados.length > 0 && (
        <ul className="absolute z-50 mt-1 max-h-60 w-full overflow-y-auto rounded-lg border border-gray-200 bg-[#fafafa] text-black shadow-md">
          {resultados.map((f, i) => (
            <li
              key={i}
              onClick={() => selecionar(f)}
              className="cursor-pointer px-3 py-2 hover:bg-white"
            >
              {formatarEndereco(f.properties)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

