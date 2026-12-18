import { NextRequest, NextResponse } from "next/server";
import {
  buildOverpassQuery,
  haversineDistanceMeters,
  matchesSearchQuery,
  normalizeText,
  transformOverpassElement,
  type OverpassElement,
} from "@/lib/osm";
import type { Lead, SearchResponse } from "@/types/lead";

export const maxDuration = 30;

const USER_AGENT =
  "RadarWebPro/1.0 (https://github.com/th256405eo-hash/radarweb-pro-next)";

const OVERPASS_ENDPOINTS = [
  "https://overpass.openstreetmap.fr/api/interpreter",
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter",
];

const CACHE_TTL_MS = 5 * 60 * 1000;
const overpassCache = new Map<
  string,
  { elements: OverpassElement[]; expiresAt: number }
>();

interface NominatimSearchResult {
  lat: string;
  lon: string;
  display_name: string;
}

interface NominatimReverseResult {
  display_name?: string;
  address?: {
    city?: string;
    town?: string;
    village?: string;
    municipality?: string;
    state?: string;
  };
}

async function geocodeCity(city: string): Promise<{
  lat: number;
  lon: number;
  displayName: string;
} | null> {
  const tryFetch = async (countryCodes?: string) => {
    const params = new URLSearchParams({
      format: "json",
      q: city,
      limit: "1",
    });
    if (countryCodes) {
      params.set("countrycodes", countryCodes);
    }

    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?${params.toString()}`,
      {
        headers: {
          "User-Agent": USER_AGENT,
          "Accept-Language": "pt-BR,pt;q=0.9",
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(10000),
        next: { revalidate: 86400 },
      }
    );

    if (!res.ok) return null;
    const data = (await res.json()) as NominatimSearchResult[];
    if (!Array.isArray(data) || data.length === 0) return null;
    return {
      lat: Number.parseFloat(data[0].lat),
      lon: Number.parseFloat(data[0].lon),
      displayName: data[0].display_name,
    };
  };

  // Prefer Brazil first, then global fallback
  return (await tryFetch("br")) ?? (await tryFetch());
}

async function reverseGeocode(lat: number, lon: number): Promise<string> {
  try {
    const params = new URLSearchParams({
      format: "json",
      lat: String(lat),
      lon: String(lon),
      zoom: "12",
    });
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?${params.toString()}`,
      {
        headers: {
          "User-Agent": USER_AGENT,
          "Accept-Language": "pt-BR,pt;q=0.9",
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(8000),
      }
    );
    if (!res.ok) return `${lat.toFixed(4)}, ${lon.toFixed(4)}`;
    const data = (await res.json()) as NominatimReverseResult;
    const locality =
      data.address?.city ||
      data.address?.town ||
      data.address?.municipality ||
      data.address?.village;
    if (locality && data.address?.state) {
      return `${locality}, ${data.address.state}`;
    }
    return locality || data.display_name || `${lat.toFixed(4)}, ${lon.toFixed(4)}`;
  } catch {
    return `${lat.toFixed(4)}, ${lon.toFixed(4)}`;
  }
}

async function queryOverpass(
  lat: number,
  lon: number,
  radius: number
): Promise<OverpassElement[]> {
  const cacheKey = `${lat.toFixed(3)},${lon.toFixed(3)},${radius}`;
  const cached = overpassCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.elements;
  }

  const overpassQL = buildOverpassQuery(lat, lon, radius);
  let lastError: Error | null = null;

  for (const endpoint of OVERPASS_ENDPOINTS) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
          "User-Agent": USER_AGENT,
          Accept: "*/*",
        },
        body: `data=${encodeURIComponent(overpassQL)}`,
        signal: AbortSignal.timeout(14000),
        cache: "no-store",
      });

      if (!res.ok) {
        lastError = new Error(`Overpass HTTP ${res.status} (${endpoint})`);
        continue;
      }

      const text = await res.text();
      if (!text.trim().startsWith("{")) {
        lastError = new Error(`Overpass non-JSON response (${endpoint})`);
        continue;
      }

      const json = JSON.parse(text) as {
        elements?: OverpassElement[];
        remark?: string;
      };
      if (json.remark && (!json.elements || json.elements.length === 0)) {
        lastError = new Error(`Overpass remark: ${json.remark} (${endpoint})`);
        continue;
      }

      const elements = Array.isArray(json.elements) ? json.elements : [];
      overpassCache.set(cacheKey, {
        elements,
        expiresAt: Date.now() + CACHE_TTL_MS,
      });
      return elements;
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err));
    }
  }

  throw lastError ?? new Error("Falha ao consultar a Overpass API.");
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const query = (searchParams.get("query") ?? "").trim();
  const cityParam = (searchParams.get("city") ?? "Formiga, MG").trim() || "Formiga, MG";
  const radiusParam = Number.parseInt(searchParams.get("radius") ?? "5000", 10);
  const radius = Number.isFinite(radiusParam)
    ? Math.min(Math.max(radiusParam, 1000), 30000)
    : 5000;

  const latParam = searchParams.get("lat");
  const lonParam = searchParams.get("lon");

  try {
    let lat: number;
    let lon: number;
    let resolvedDisplayName: string;
    let effectiveCity: string;

    if (latParam && lonParam && !Number.isNaN(Number(latParam)) && !Number.isNaN(Number(lonParam))) {
      lat = Number(latParam);
      lon = Number(lonParam);
      effectiveCity = await reverseGeocode(lat, lon);
      resolvedDisplayName = effectiveCity;
    } else {
      const geocoded = await geocodeCity(cityParam);
      if (!geocoded) {
        return NextResponse.json(
          {
            error: `Não foi possível localizar "${cityParam}". Tente informar cidade e estado (ex: Formiga, MG).`,
          },
          { status: 404 }
        );
      }
      lat = geocoded.lat;
      lon = geocoded.lon;
      resolvedDisplayName = geocoded.displayName;
      effectiveCity = cityParam;
    }

    const rawElements = await queryOverpass(lat, lon, radius);

    // Transform, filter by exact radius + query, and deduplicate
    const seen = new Map<string, Lead>();

    for (const el of rawElements) {
      const lead = transformOverpassElement(el, effectiveCity);
      if (!lead) continue;

      const dist = haversineDistanceMeters(lat, lon, lead.lat, lead.lon);
      if (dist > radius) continue;

      if (el.tags && !matchesSearchQuery(el.tags, lead.category, query)) {
        continue;
      }

      const dedupKey = `${normalizeText(lead.name)}::${lead.lat.toFixed(3)},${lead.lon.toFixed(3)}`;
      const existing = seen.get(dedupKey);
      if (!existing) {
        seen.set(dedupKey, lead);
      } else {
        const existingScore =
          (existing.phone ? 2 : 0) + (existing.street ? 1 : 0) + (existing.openingHours ? 1 : 0);
        const newScore =
          (lead.phone ? 2 : 0) + (lead.street ? 1 : 0) + (lead.openingHours ? 1 : 0);
        if (newScore > existingScore) {
          seen.set(dedupKey, lead);
        }
      }
    }

    const leads = Array.from(seen.values()).sort((a, b) => {
      // 1. Priority: Sem Site (3) > Só Rede Social (2) > Com Site Próprio (1)
      if (b.priorityScore !== a.priorityScore) {
        return b.priorityScore - a.priorityScore;
      }
      // 2. Leads with WhatsApp/phone first
      const aHasPhone = a.whatsappDigits ? 1 : 0;
      const bHasPhone = b.whatsappDigits ? 1 : 0;
      if (bHasPhone !== aHasPhone) {
        return bHasPhone - aHasPhone;
      }
      // 3. Alphabetical
      return a.name.localeCompare(b.name, "pt-BR");
    });

    const counts = {
      no_website: leads.filter((l) => l.websiteStatus === "no_website").length,
      social_only: leads.filter((l) => l.websiteStatus === "social_only").length,
      has_website: leads.filter((l) => l.websiteStatus === "has_website").length,
    };

    const payload: SearchResponse = {
      leads,
      meta: {
        query,
        city: effectiveCity,
        resolvedDisplayName,
        lat,
        lon,
        radius,
        total: leads.length,
        counts,
      },
    };

    return NextResponse.json(payload);
  } catch (error) {
    console.error("[RadarWeb Pro] Search API error:", error);
    return NextResponse.json(
      {
        error:
          "Os servidores públicos do OpenStreetMap/Overpass estão momentaneamente congestionados. Tente novamente em alguns segundos ou reduza o raio de busca.",
      },
      { status: 502 }
    );
  }
}
