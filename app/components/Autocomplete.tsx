"use client";

import { Input } from "@/components/ui/input";
import { useRef, useState } from "react";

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
  return [p.name, p.street, p.housenumber, p.city, p.state]
    .filter(Boolean)
    .join(", ");
}

export default function BuscaEndereco({ onSelecionar }: Props) {
  const [query, setQuery] = useState("");
  const [resultados, setResultados] = useState<Feature[]>([]);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function buscar(texto: string) {
    setQuery(texto);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    if (texto.length < 3) {
      setResultados([]);
      return;
    }

    // debounce: só busca 400ms depois que o usuário para de digitar
    timeoutRef.current = setTimeout(async () => {
      const url =
        `https://photon.komoot.io/api/?q=${encodeURIComponent(texto)}` +
        `&limit=5&lat=-14.235&lon=-51.9253`; // bias suave pro Brasil

      const res = await fetch(url);
      const data = await res.json();
      setResultados(data.features ?? []);
    }, 400);
  }

  function selecionar(f: Feature) {
    const [lng, lat] = f.geometry.coordinates; // GeoJSON: lon vem primeiro

    console.log("lat:", lat, "lng:", lng);
    onSelecionar?.({ lat, lng });

    setQuery(formatarEndereco(f.properties));
    setResultados([]);
  }

  return (
    <div className="relative w-full">
      <Input
        value={query}
        onChange={(e) => buscar(e.target.value)}
        placeholder="Digite o endereço"
        className="w-full rounded-lg border border-gray-200 bg-[#121212] px-3 py-2 text-white"
      />
      {resultados.length > 0 && (
        <ul className="absolute z-10 mt-1 w-full rounded-lg border border-gray-200 bg-[#121212]">
          {resultados.map((f, i) => (
            <li
              key={i}
              onClick={() => selecionar(f)}
              className="cursor-pointer px-3 py-2 hover:bg-gray-800"
            >
              {formatarEndereco(f.properties)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}