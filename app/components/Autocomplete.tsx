"use client";

import { useEffect, useRef, useState } from "react";

declare const google: any;

type Coordenadas = {
  lat: number;
  lng: number;
};

export default function GoogleAutocomplete() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<Coordenadas | null>(null);

 useEffect(() => {
  let cancelado = false;
  let inputMapa: any;

  async function iniciar() {
    const { PlaceAutocompleteElement } = await google.maps.importLibrary("places");
    if (cancelado) return;

    inputMapa = new PlaceAutocompleteElement();
    inputMapa.includedRegionCodes = ["br"];
    containerRef.current?.appendChild(inputMapa);

    inputMapa.addEventListener("gmp-select", async ({ placePrediction }: any) => {
      const place = placePrediction.toPlace();
      await place.fetchFields({ fields: ["location"] });

      const lat = place.location.lat();
      const lng = place.location.lng();

      console.log("lat:", lat, "lng:", lng);
      setCoords({ lat, lng });
    });
  }

  iniciar();

  return () => {
    cancelado = true;
    inputMapa?.remove();
  };
}, []);

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  return (
    <div className="w-full">
      {!coords ? (
        <div ref={containerRef} className="w-full" />
      ) : (
        <iframe
          className="w-full rounded-lg border border-gray-200"
          height={300}
          style={{ border: 0 }}
          loading="lazy"
          src={`https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${coords.lat},${coords.lng}`}
        />
      )}
    </div>
  );
}