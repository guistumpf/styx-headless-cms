"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// fix de um problema conhecido: o Leaflet resolve o ícone padrão do jeito errado
// quando passa por bundler (webpack/turbopack), então ele quebra sem isso aqui
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

type Props = {
  lat: number | string;
  lng: number | string;
  draggable?: boolean;
  onDragEnd?: (coords: { lat: number; lng: number }) => void;
  className?: string;
};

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

  // cria o mapa e o marcador uma única vez
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const latNum = typeof lat === "string" ? parseFloat(lat) : lat;
    const lngNum = typeof lng === "string" ? parseFloat(lng) : lng;

    const map = L.map(containerRef.current, { zoomControl: false }).setView([latNum, lngNum], 16);
    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '',
      maxZoom: 19,
    }).addTo(map);

    const marker = L.marker([latNum, lngNum], { draggable }).addTo(map);
    markerRef.current = marker;

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    resizeObserver.observe(containerRef.current);

    if (draggable) {
      marker.on("dragend", () => {
        const pos = marker.getLatLng();
        onDragEnd?.({ lat: pos.lat, lng: pos.lng });
      });
    } else {
      const popupHtml = `
        <div style="display:flex; flex-direction:column; gap:4px;">
          <a href="https://www.openstreetmap.org/?mlat=${latNum}&mlon=${lngNum}#map=18/${latNum}/${lngNum}" target="_blank" rel="noopener noreferrer">Abrir no OpenStreetMap</a>
          <a href="https://www.google.com/maps/search/?api=1&query=${latNum},${lngNum}" target="_blank" rel="noopener noreferrer">Abrir no Google Maps</a>
        </div>
      `;
     marker.bindPopup(popupHtml, {
  autoPan: false,      // Stops the map from jumping when opened
  closeButton: false,  // Removes the 'x' to save space      // Forces a smaller width (default is usually wider)
});
    }

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, []);

  // reposiciona o marcador quando lat/lng mudam vindo de fora (ex: nova busca de endereço),
  // sem recriar o mapa inteiro — assim não pisca nem perde o zoom que o usuário ajustou.
  // a checagem evita loop: sem ela, o próprio dragend (que atualiza lat/lng no pai)
  // dispararia esse efeito de novo, tentando mover o marcador pra onde ele já tá
  useEffect(() => {
    if (!mapRef.current || !markerRef.current) return;

    const latNum = typeof lat === "string" ? parseFloat(lat) : lat;
    const lngNum = typeof lng === "string" ? parseFloat(lng) : lng;

    const posAtual = markerRef.current.getLatLng();
    if (posAtual.lat === latNum && posAtual.lng === lngNum) return;

    markerRef.current.setLatLng([latNum, lngNum]);
    mapRef.current.setView([latNum, lngNum]);
  }, [lat, lng]);

  return <div ref={containerRef} className={`relative isolate ${className}`} />;
}