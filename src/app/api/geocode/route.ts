import { NextRequest, NextResponse } from "next/server";

type GeocodeFeature = {
  geometry: { coordinates: [number, number] };
  properties: {
    name?: string;
    street?: string;
    housenumber?: string;
    city?: string;
    state?: string;
  };
};

type NominatimFeature = {
  geometry?: { coordinates?: [number, number] };
  properties?: {
    name?: string;
    display_name?: string;
    address?: {
      road?: string;
      pedestrian?: string;
      suburb?: string;
      house_number?: string;
      city?: string;
      town?: string;
      village?: string;
      municipality?: string;
      state?: string;
    };
  };
};

const REQUEST_HEADERS = {
  Accept: "application/json",
  "User-Agent": "styx-headless-cms/1.0",
};

async function fetchPhoton(q: string): Promise<GeocodeFeature[] | null> {
  const url =
    `https://photon.komoot.io/api/?q=${encodeURIComponent(q)}` +
    `&limit=5&lat=-14.235&lon=-51.9253`;

  const res = await fetch(url, {
    headers: REQUEST_HEADERS,
    signal: AbortSignal.timeout(5000),
    next: { revalidate: 3600 },
  });

  if (!res.ok) return null;

  const data: { features?: GeocodeFeature[] } = await res.json();
  return Array.isArray(data.features) ? data.features : [];
}

async function fetchNominatim(q: string): Promise<GeocodeFeature[] | null> {
  const url =
    `https://nominatim.openstreetmap.org/search?format=geojson&addressdetails=1` +
    `&limit=5&countrycodes=br&q=${encodeURIComponent(q)}`;

  const res = await fetch(url, {
    headers: REQUEST_HEADERS,
    signal: AbortSignal.timeout(5000),
    next: { revalidate: 3600 },
  });

  if (!res.ok) return null;

  const data: { features?: NominatimFeature[] } = await res.json();
  const rawFeatures = Array.isArray(data.features) ? data.features : [];

  return rawFeatures
    .filter(
      (f): f is NominatimFeature & { geometry: { coordinates: [number, number] } } =>
        Array.isArray(f.geometry?.coordinates) && f.geometry.coordinates.length >= 2
    )
    .map((f) => {
      const address = f.properties?.address ?? {};
      const street = address.road || address.pedestrian || address.suburb || undefined;
      const city =
        address.city ||
        address.town ||
        address.village ||
        address.municipality ||
        undefined;
      const name = f.properties?.name || undefined;
      const housenumber = address.house_number || undefined;
      const state = address.state || undefined;

      const hasStructured = Boolean(name || street || housenumber || city || state);

      return {
        geometry: { coordinates: f.geometry.coordinates },
        properties: hasStructured
          ? { name, street, housenumber, city, state }
          : { name: f.properties?.display_name },
      };
    });
}

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q")?.trim() ?? "";

  if (q.length < 3) {
    return NextResponse.json({ features: [] });
  }

  const photon = await fetchPhoton(q).catch(() => null);
  if (photon !== null) {
    return NextResponse.json({ features: photon });
  }

  const nominatim = await fetchNominatim(q).catch(() => null);
  if (nominatim !== null) {
    return NextResponse.json({ features: nominatim });
  }

  return NextResponse.json(
    { features: [], error: "Falha ao consultar serviço de endereços." },
    { status: 502 }
  );
}
