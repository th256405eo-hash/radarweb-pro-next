import { NextRequest, NextResponse } from "next/server";
import { normalizeSocialUrl, parseBrazilianPhone } from "@/lib/osm";
import type { EnrichedBusinessInfo } from "@/types/lead";

export const maxDuration = 30;

const USER_AGENT =
  "RadarWebPro/1.0 (https://github.com/th256405eo-hash/radarweb-pro-next)";

const OVERPASS_ENDPOINTS = [
  "https://overpass.openstreetmap.fr/api/interpreter",
  "https://overpass-api.de/api/interpreter",
];

interface NominatimReverseData {
  display_name?: string;
  address?: {
    road?: string;
    house_number?: string;
    suburb?: string;
    neighbourhood?: string;
    city?: string;
    town?: string;
    municipality?: string;
    state?: string;
    postcode?: string;
  };
}

interface OsmElementResponse {
  elements?: Array<{
    tags?: Record<string, string>;
  }>;
}

interface WebSearchHit {
  title: string;
  snippet: string;
  url: string;
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stripHtml(input: string): string {
  return decodeHtmlEntities(input.replace(/<[^>]+>/g, " "));
}

async function fetchFullOsmTags(
  osmType: string,
  osmId: number
): Promise<Record<string, string>> {
  if ((osmType !== "node" && osmType !== "way") || !Number.isFinite(osmId)) {
    return {};
  }

  const query = `[out:json][timeout:10];${osmType}(${osmId});out tags;`;

  for (const endpoint of OVERPASS_ENDPOINTS) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
          "User-Agent": USER_AGENT,
          Accept: "*/*",
        },
        body: `data=${encodeURIComponent(query)}`,
        signal: AbortSignal.timeout(7000),
        cache: "no-store",
      });

      if (!res.ok) continue;
      const text = await res.text();
      if (!text.trim().startsWith("{")) continue;
      const json = JSON.parse(text) as OsmElementResponse;
      return json.elements?.[0]?.tags ?? {};
    } catch {
      // Try next mirror
    }
  }
  return {};
}

async function fetchDetailedAddress(
  lat: number,
  lon: number
): Promise<{
  fullAddress?: string;
  postcode?: string;
  neighborhood?: string;
}> {
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return {};

  try {
    const params = new URLSearchParams({
      format: "json",
      lat: String(lat),
      lon: String(lon),
      addressdetails: "1",
      zoom: "18",
    });

    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?${params.toString()}`,
      {
        headers: {
          "User-Agent": USER_AGENT,
          "Accept-Language": "pt-BR,pt;q=0.9",
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(7000),
      }
    );

    if (!res.ok) return {};
    const data = (await res.json()) as NominatimReverseData;
    const addr = data.address;
    if (!addr) return { fullAddress: data.display_name };

    const road = addr.road;
    const houseNumber = addr.house_number;
    const neighborhood = addr.suburb || addr.neighbourhood;
    const city = addr.city || addr.town || addr.municipality;
    const state = addr.state;
    const postcode = addr.postcode;

    const parts: string[] = [];
    if (road) parts.push(houseNumber ? `${road}, ${houseNumber}` : road);
    if (neighborhood) parts.push(neighborhood);
    if (city && state) parts.push(`${city} - ${state}`);
    else if (city) parts.push(city);
    if (postcode) parts.push(`CEP ${postcode}`);

    return {
      fullAddress: parts.length > 0 ? parts.join(", ") : data.display_name,
      postcode,
      neighborhood,
    };
  } catch {
    return {};
  }
}

async function searchDuckDuckGoHtml(searchQuery: string): Promise<WebSearchHit[]> {
  try {
    const res = await fetch(
      `https://html.duckduckgo.com/html/?q=${encodeURIComponent(searchQuery)}`,
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
          "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.8",
          Accept: "text/html,application/xhtml+xml",
        },
        signal: AbortSignal.timeout(7000),
        cache: "no-store",
      }
    );

    if (!res.ok) return [];
    const html = await res.text();
    const hits: WebSearchHit[] = [];

    // Extract result blocks from DuckDuckGo HTML
    const resultRegex =
      /<a[^>]*class="result__a"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?(?:<a[^>]*class="result__snippet"[^>]*>([\s\S]*?)<\/a>|<div[^>]*class="result__snippet"[^>]*>([\s\S]*?)<\/div>)/gi;

    let match: RegExpExecArray | null;
    while ((match = resultRegex.exec(html)) !== null && hits.length < 8) {
      let rawUrl = decodeHtmlEntities(match[1]);
      // Unwrap DuckDuckGo redirect uddg parameter if present
      if (rawUrl.includes("uddg=")) {
        try {
          const parsed = new URL(
            rawUrl.startsWith("//") ? `https:${rawUrl}` : rawUrl
          );
          const uddg = parsed.searchParams.get("uddg");
          if (uddg) rawUrl = uddg;
        } catch {
          // Keep rawUrl
        }
      }

      const title = stripHtml(match[2]);
      const snippet = stripHtml(match[3] || match[4] || "");

      if (title && rawUrl.startsWith("http")) {
        hits.push({ title, snippet, url: rawUrl });
      }
    }

    return hits;
  } catch {
    return [];
  }
}

function extractOsmAmenitiesAndPayments(tags: Record<string, string>): {
  amenities: string[];
  paymentMethods: string[];
} {
  const amenities: string[] = [];
  const paymentMethods: string[] = [];

  if (tags.delivery === "yes") amenities.push("Faz Delivery / Entrega");
  if (tags.takeaway === "yes") amenities.push("Retirada no Balcão (Takeaway)");
  if (tags.outdoor_seating === "yes") amenities.push("Área Externa / Mesas ao Ar Livre");
  if (tags.air_conditioning === "yes") amenities.push("Ambiente Climatizado");
  if (tags.wheelchair === "yes") amenities.push("Acessibilidade para Cadeirantes");
  if (tags.internet_access === "wlan" || tags.internet_access === "yes") {
    amenities.push("Wi-Fi Gratuito");
  }
  if (tags.parking && tags.parking !== "no") amenities.push("Estacionamento Próximo/Próprio");
  if (tags.reservation === "yes" || tags.reservation === "recommended") {
    amenities.push("Aceita Reservas");
  }

  if (tags["payment:pix"] === "yes") paymentMethods.push("Pix");
  if (tags["payment:credit_cards"] === "yes") paymentMethods.push("Cartão de Crédito");
  if (tags["payment:debit_cards"] === "yes") paymentMethods.push("Cartão de Débito");
  if (tags["payment:cash"] === "yes") paymentMethods.push("Dinheiro");
  if (tags["payment:meal_voucher"] === "yes") paymentMethods.push("Vale-Refeição");

  return { amenities, paymentMethods };
}

function isMenuDomain(url: string): boolean {
  const lower = url.toLowerCase();
  return (
    lower.includes("ifood.com.br") ||
    lower.includes("anota.ai") ||
    lower.includes("goomer.app") ||
    lower.includes("cardapioweb.com") ||
    lower.includes("menudino.com") ||
    lower.includes("ola.click") ||
    lower.includes("pedir.to") ||
    lower.includes("deliverymuch.com.br") ||
    lower.includes("aiqfome.com") ||
    lower.includes("cardapio") ||
    lower.includes("menu")
  );
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      name?: string;
      category?: string;
      city?: string;
      osmType?: string;
      osmId?: number;
      lat?: number;
      lon?: number;
    };

    const name = (body.name ?? "").trim();
    const category = (body.category ?? "").trim();
    const city = (body.city ?? "").trim();
    const osmType = body.osmType ?? "";
    const osmId = Number(body.osmId);
    const lat = Number(body.lat);
    const lon = Number(body.lon);

    if (!name) {
      return NextResponse.json(
        { error: "Nome do estabelecimento é obrigatório." },
        { status: 400 }
      );
    }

    const sourcesChecked: string[] = [];

    // Run all 3 free public lookups in parallel
    const [osmTags, geoDetails, generalHits, socialMenuHits] = await Promise.all([
      fetchFullOsmTags(osmType, osmId),
      fetchDetailedAddress(lat, lon),
      searchDuckDuckGoHtml(`"${name}" "${city}"`),
      searchDuckDuckGoHtml(
        `"${name}" ${city} (instagram OR cardapio OR ifood OR whatsapp)`
      ),
    ]);

    if (Object.keys(osmTags).length > 0) sourcesChecked.push("OpenStreetMap (Tags Completas)");
    if (geoDetails.fullAddress) sourcesChecked.push("Nominatim (Endereço & CEP)");

    // Merge and deduplicate web hits
    const seenUrls = new Set<string>();
    const allHits: WebSearchHit[] = [];
    for (const hit of [...socialMenuHits, ...generalHits]) {
      if (seenUrls.has(hit.url)) continue;
      seenUrls.add(hit.url);
      allHits.push(hit);
    }
    if (allHits.length > 0) sourcesChecked.push("Pesquisa Web Pública (Redes & Cardápio)");

    // Extract fields from OSM tags first
    let instagram = normalizeSocialUrl(
      osmTags["contact:instagram"] || osmTags.instagram,
      "instagram"
    );
    let facebook = normalizeSocialUrl(
      osmTags["contact:facebook"] || osmTags.facebook,
      "facebook"
    );
    let tiktok = osmTags["contact:tiktok"] || osmTags.tiktok;
    let menuUrl = osmTags["website:menu"] || osmTags.menu;
    let ifoodUrl: string | undefined;
    let discoveredPhone: string | undefined;

    const email = osmTags["contact:email"] || osmTags.email;
    const cuisine = osmTags.cuisine
      ? osmTags.cuisine.replace(/_/g, " ").replace(/;/g, ", ")
      : osmTags["healthcare:speciality"]
        ? osmTags["healthcare:speciality"].replace(/_/g, " ").replace(/;/g, ", ")
        : undefined;
    const description = osmTags.description || osmTags["description:pt"];
    const openingHours = osmTags.opening_hours;

    const { amenities, paymentMethods } = extractOsmAmenitiesAndPayments(osmTags);

    // Inspect web hits for Instagram, Facebook, TikTok, iFood/Menu, and phone numbers
    const phoneRegex = /(?:\+55\s?)?\(?\d{2}\)?\s?9?\d{4}[-.\s]?\d{4}/;

    for (const hit of allHits) {
      const lowerUrl = hit.url.toLowerCase();

      if (!instagram && lowerUrl.includes("instagram.com/")) {
        instagram = hit.url;
      }
      if (!facebook && lowerUrl.includes("facebook.com/")) {
        facebook = hit.url;
      }
      if (!tiktok && lowerUrl.includes("tiktok.com/")) {
        tiktok = hit.url;
      }
      if (!ifoodUrl && lowerUrl.includes("ifood.com.br")) {
        ifoodUrl = hit.url;
      }
      if (!menuUrl && isMenuDomain(hit.url)) {
        menuUrl = hit.url;
      }

      if (!discoveredPhone) {
        const phoneMatch = `${hit.title} ${hit.snippet}`.match(phoneRegex);
        if (phoneMatch) {
          const parsed = parseBrazilianPhone(phoneMatch[0]);
          if (parsed.formatted) {
            discoveredPhone = parsed.formatted;
          }
        }
      }
    }

    // Also include category context if no web hits were returned
    if (sourcesChecked.length === 0) {
      sourcesChecked.push(`Dados base do mapa (${category || "Comércio Local"})`);
    }

    const enriched: EnrichedBusinessInfo = {
      fullAddress: geoDetails.fullAddress,
      postcode: geoDetails.postcode || osmTags["addr:postcode"],
      neighborhood:
        geoDetails.neighborhood ||
        osmTags["addr:suburb"] ||
        osmTags["addr:neighbourhood"],
      email,
      instagram,
      facebook,
      tiktok,
      menuUrl,
      ifoodUrl,
      discoveredPhone,
      cuisine,
      description,
      openingHours,
      amenities,
      paymentMethods,
      webHighlights: allHits.slice(0, 5),
      sourcesChecked,
    };

    return NextResponse.json(enriched);
  } catch (error) {
    console.error("[RadarWeb Pro] Enrich API error:", error);
    return NextResponse.json(
      { error: "Não foi possível enriquecer os dados deste estabelecimento." },
      { status: 500 }
    );
  }
}
