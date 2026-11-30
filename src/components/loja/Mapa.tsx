"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// O Leaflet tenta descobrir a URL do ícone padrão pelo CSS, o que quebra com bundler
// (webpack/turbopack). As imagens foram copiadas de node_modules/leaflet/dist/images
// para public/leaflet, então são servidas como arquivos estáticos em /leaflet/...
const iconePadrao = L.icon({
  iconUrl: "/leaflet/marker-icon.png",
  iconRetinaUrl: "/leaflet/marker-icon-2x.png",
  shadowUrl: "/leaflet/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const TILE_URL = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
const ZOOM_INICIAL = 16;

type Coords = { lat: number; lng: number };

type Props = {
  lat: number | string;
  lng: number | string;
  draggable?: boolean;
  onDragEnd?: (coords: Coords) => void;
  className?: string;
};

function paraNumero(v: number | string) {
  return typeof v === "string" ? parseFloat(v) : v;
}

export default function MapaLoja({
  lat,
  lng,
  draggable = false,
  onDragEnd,
  className = "w-full h-64 rounded-sm",
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  // Guarda sempre o callback mais recente. Sem isso, o listener registrado na criação
  // do mapa ficaria preso à primeira versão do onDragEnd (closure velha).
  const onDragEndRef = useRef(onDragEnd);
  useEffect(() => {
    onDragEndRef.current = onDragEnd;
  }, [onDragEnd]);

  const latNum = paraNumero(lat);
  const lngNum = paraNumero(lng);
  // Lojas antigas podem ter latitude/longitude "" no banco: sem essa checagem o Leaflet
  // lança "Invalid LatLng object" e derruba o componente.
  const coordsValidas = Number.isFinite(latNum) && Number.isFinite(lngNum);

  // Cria o mapa e o marcador uma única vez (ou quando as coords passam a ser válidas).
  useEffect(() => {
    const container = containerRef.current;
    if (!container || mapRef.current || !coordsValidas) return;

    const posicao: L.LatLngTuple = [latNum, lngNum];

    const map = L.map(container, { zoomControl: false }).setView(posicao, ZOOM_INICIAL);
    L.tileLayer(TILE_URL, { attribution: "", maxZoom: 19 }).addTo(map);

    const marker = L.marker(posicao, { draggable, icon: iconePadrao}).addTo(map);

    mapRef.current = map;
    markerRef.current = marker;

    if (draggable) {
      // arrastar o pin
      marker.on("dragend", () => {
        const { lat, lng } = marker.getLatLng();
        onDragEndRef.current?.({ lat, lng });
      });

      // clicar no mapa também move o pin pra lá
      map.on("click", (e: L.LeafletMouseEvent) => {
        marker.setLatLng(e.latlng);
        onDragEndRef.current?.({ lat: e.latlng.lat, lng: e.latlng.lng });
      });
    }

    // o Leaflet não percebe sozinho quando o container muda de tamanho
    // (ex: abrir dentro de um Dialog), então recalculamos manualmente
    const resizeObserver = new ResizeObserver(() => map.invalidateSize());
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      map.remove(); // também remove marcador e listeners
      mapRef.current = null;
      markerRef.current = null;
    };
    // lat/lng ficam de fora de propósito: mudanças de posição são tratadas no efeito
    // abaixo, sem recriar o mapa (o que faria piscar e perder o zoom do usuário).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coordsValidas, draggable]);

  // Reposiciona o marcador quando lat/lng mudam vindo de fora (ex: nova busca de endereço).
  // A checagem evita trabalho à toa: o próprio dragend atualiza lat/lng no pai, que
  // dispara esse efeito com a posição em que o marcador já está.
  useEffect(() => {
    const map = mapRef.current;
    const marker = markerRef.current;
    if (!map || !marker || !coordsValidas) return;

    const atual = marker.getLatLng();
    if (atual.lat === latNum && atual.lng === lngNum) return;

    marker.setLatLng([latNum, lngNum]);
    map.panTo([latNum, lngNum]); // mantém o zoom que o usuário escolheu
  }, [latNum, lngNum, coordsValidas]);

  if (!coordsValidas) {
    return (
      <div className={`relative isolate flex items-center justify-center bg-gray-100 ${className}`}>
        <p className="text-xs text-gray-400 text-center px-2">Localização indisponível</p>
      </div>
    );
  }

  return <div ref={containerRef} className={`relative isolate ${className}`} />;
}
