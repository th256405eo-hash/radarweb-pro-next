import { NextRequest, NextResponse } from "next/server";
import { normalizeSocialUrl, parseBrazilianPhone } from "@/lib/osm";
import type { EnrichedBusinessInfo } from "@/types/lead";

export const maxDuration = 30;

const USER_AGENT =
  "RadarWebPro/1.0 (https://github.com/th256405eo-hash/radarweb-pro-next)";

const BROWSER_UA =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";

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
    id?: number;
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
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stripHtml(input: string): string {
  return decodeHtmlEntities(input.replace(/<[^>]+>/g, " "));
}

async function fetchFullOsmAndLandmarks(
  osmType: string,
  osmId: number,
  lat: number,
  lon: number,
  ownName: string
): Promise<{
  tags: Record<string, string>;
  landmarks: string[];
}> {
  const hasId =
    (osmType === "node" || osmType === "way") && Number.isFinite(osmId);
  const hasCoords = Number.isFinite(lat) && Number.isFinite(lon);

  if (!hasId && !hasCoords) {
    return { tags: {}, landmarks: [] };
  }

  const parts: string[] = [];
  if (hasId) {
    parts.push(`${osmType}(${osmId});`);
  }
  if (hasCoords) {
    parts.push(
      `node["amenity"~"^(bank|school|hospital|marketplace|bus_station|university|townhall|place_of_worship)$"]["name"](around:260,${lat},${lon});`,
      `way["leisure"~"^(park|square)$"]["name"](around:260,${lat},${lon});`
    );
  }

  const query = `[out:json][timeout:10];(${parts.join("")});out tags 25;`;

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
      const elements = json.elements ?? [];

      let ownTags: Record<string, string> = {};
      const landmarkSet = new Set<string>();
      const normalizedOwn = ownName.toLowerCase().trim();

      for (const el of elements) {
        if (!el.tags) continue;
        if (hasId && el.id === osmId) {
          ownTags = el.tags;
        } else if (el.tags.name) {
          const nm = el.tags.name.trim();
          if (nm && nm.toLowerCase() !== normalizedOwn && landmarkSet.size < 4) {
            landmarkSet.add(nm);
          }
        }
      }

      return { tags: ownTags, landmarks: Array.from(landmarkSet) };
    } catch {
      // Try next mirror
    }
  }
  return { tags: {}, landmarks: [] };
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
          "User-Agent": BROWSER_UA,
          "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.8",
          Accept: "text/html,application/xhtml+xml",
        },
        signal: AbortSignal.timeout(6500),
        cache: "no-store",
      }
    );

    if (!res.ok) return [];
    const html = await res.text();
    const hits: WebSearchHit[] = [];

    const resultRegex =
      /<a[^>]*class="result__a"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?(?:<a[^>]*class="result__snippet"[^>]*>([\s\S]*?)<\/a>|<div[^>]*class="result__snippet"[^>]*>([\s\S]*?)<\/div>)/gi;

    let match: RegExpExecArray | null;
    while ((match = resultRegex.exec(html)) !== null && hits.length < 8) {
      let rawUrl = decodeHtmlEntities(match[1]);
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

async function fetchPublicPageMetadata(url: string): Promise<{
  title?: string;
  description?: string;
  phone?: string;
  instagramHandle?: string;
}> {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return {};
    // Avoid heavy social walls that block server fetches
    const host = parsed.hostname.toLowerCase();
    if (
      host.includes("facebook.com") ||
      host.includes("instagram.com") ||
      host.includes("tiktok.com")
    ) {
      return {};
    }

    const res = await fetch(url, {
      headers: {
        "User-Agent": BROWSER_UA,
        "Accept-Language": "pt-BR,pt;q=0.9",
        Accept: "text/html",
      },
      signal: AbortSignal.timeout(4500),
      cache: "no-store",
    });

    if (!res.ok) return {};
    const html = (await res.text()).slice(0, 45000);

    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const descMatch =
      html.match(
        /<meta[^>]+(?:name|property)=["'](?:og:description|description)["'][^>]+content=["']([^"']+)["']/i
      ) ||
      html.match(
        /<meta[^>]+content=["']([^"']+)["'][^>]+(?:name|property)=["'](?:og:description|description)["']/i
      );

    const title = titleMatch ? stripHtml(titleMatch[1]).slice(0, 140) : undefined;
    const description = descMatch
      ? decodeHtmlEntities(descMatch[1]).slice(0, 320)
      : undefined;

    const phoneMatch = html.match(/(?:\+55\s?)?\(?\d{2}\)?\s?9?\d{4}[-.\s]?\d{4}/);
    const phone = phoneMatch ? parseBrazilianPhone(phoneMatch[0]).formatted : undefined;

    const igMatch = html.match(/instagram\.com\/([a-zA-Z0-9._]{2,30})/i);
    const instagramHandle =
      igMatch && !["p", "reel", "explore", "stories"].includes(igMatch[1].toLowerCase())
        ? `@${igMatch[1]}`
        : undefined;

    return { title, description, phone, instagramHandle };
  } catch {
    return {};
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

function extractInstagramHandle(url?: string): string | undefined {
  if (!url) return undefined;
  const match = url.match(/instagram\.com\/([a-zA-Z0-9._]{2,30})/i);
  if (!match) return undefined;
  const handle = match[1].replace(/\/+$/, "");
  if (["p", "reel", "explore", "stories", "tv"].includes(handle.toLowerCase())) {
    return undefined;
  }
  return `@${handle}`;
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

    // Run 5 free public lookups in parallel for deep business intelligence
    const [osmBundle, geoDetails, generalHits, socialHits, menuServiceHits] =
      await Promise.all([
        fetchFullOsmAndLandmarks(osmType, osmId, lat, lon, name),
        fetchDetailedAddress(lat, lon),
        searchDuckDuckGoHtml(`"${name}" "${city}" telefone OR horario OR avaliacoes`),
        searchDuckDuckGoHtml(
          `"${name}" ${city} (instagram OR facebook OR linktr.ee OR whatsapp)`
        ),
        searchDuckDuckGoHtml(
          `"${name}" ${city} (cardapio OR ifood OR servicos OR precos OR menu)`
        ),
      ]);

    const osmTags = osmBundle.tags;
    const nearbyLandmarks = osmBundle.landmarks;

    if (Object.keys(osmTags).length > 0) {
      sourcesChecked.push("OpenStreetMap (Tags Completas)");
    }
    if (nearbyLandmarks.length > 0) {
      sourcesChecked.push("OpenStreetMap (Pontos de Referência)");
    }
    if (geoDetails.fullAddress) {
      sourcesChecked.push("Nominatim (Endereço & CEP)");
    }

    // Merge and deduplicate web hits across all 3 search angles
    const seenUrls = new Set<string>();
    const allHits: WebSearchHit[] = [];
    for (const hit of [...socialHits, ...menuServiceHits, ...generalHits]) {
      if (seenUrls.has(hit.url)) continue;
      seenUrls.add(hit.url);
      allHits.push(hit);
    }
    if (allHits.length > 0) {
      sourcesChecked.push("Pesquisa Web Tripla (Redes, Cardápio & Avaliações)");
    }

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
    let discoveredHours: string | undefined;
    let discoveredRating: string | undefined;
    const menuHighlightsSet = new Set<string>();

    const email = osmTags["contact:email"] || osmTags.email;
    const cuisine = osmTags.cuisine
      ? osmTags.cuisine.replace(/_/g, " ").replace(/;/g, ", ")
      : osmTags["healthcare:speciality"]
        ? osmTags["healthcare:speciality"].replace(/_/g, " ").replace(/;/g, ", ")
        : undefined;
    if (cuisine) {
      for (const part of cuisine.split(",")) {
        const trimmed = part.trim();
        if (trimmed) menuHighlightsSet.add(trimmed);
      }
    }

    let description = osmTags.description || osmTags["description:pt"];
    const openingHours = osmTags.opening_hours;

    const { amenities, paymentMethods } = extractOsmAmenitiesAndPayments(osmTags);

    const phoneRegex = /(?:\+55\s?)?\(?\d{2}\)?\s?9?\d{4}[-.\s]?\d{4}/;
    const ratingRegex = /\b([345][.,]\d)\s*(?:estrelas?|de 5|\/5|\(\d+\s*avalia)/i;
    const hoursRegex =
      /(?:seg(?:unda)?[\s\w-]{0,25}\d{1,2}[:h]\d{0,2}[\s\w-]{0,15}\d{1,2}[:h]\d{0,2}|aberto\s+[\w\s:,-]{4,40})/i;

    for (const hit of allHits) {
      const lowerUrl = hit.url.toLowerCase();
      const combinedText = `${hit.title} ${hit.snippet}`;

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
        const phoneMatch = combinedText.match(phoneRegex);
        if (phoneMatch) {
          const parsed = parseBrazilianPhone(phoneMatch[0]);
          if (parsed.formatted) discoveredPhone = parsed.formatted;
        }
      }

      if (!discoveredRating) {
        const ratingMatch = combinedText.match(ratingRegex);
        if (ratingMatch) discoveredRating = ratingMatch[0].trim();
      }

      if (!discoveredHours) {
        const hoursMatch = combinedText.match(hoursRegex);
        if (hoursMatch) discoveredHours = hoursMatch[0].trim();
      }
    }

    // Optional deep metadata scrape on the best menu/directory URL found
    const bestMetadataCandidate =
      menuUrl ||
      ifoodUrl ||
      allHits.find(
        (h) =>
          !h.url.includes("instagram.com") &&
          !h.url.includes("facebook.com") &&
          !h.url.includes("tiktok.com")
      )?.url;

    let instagramHandle = extractInstagramHandle(instagram);

    if (bestMetadataCandidate) {
      const meta = await fetchPublicPageMetadata(bestMetadataCandidate);
      if (meta.description && !description) {
        description = meta.description;
        sourcesChecked.push("Metadados de Página Pública");
      }
      if (meta.phone && !discoveredPhone) {
        discoveredPhone = meta.phone;
      }
      if (meta.instagramHandle && !instagramHandle) {
        instagramHandle = meta.instagramHandle;
        if (!instagram) {
          instagram = `https://instagram.com/${meta.instagramHandle.replace(/^@/, "")}`;
        }
      }
    }

    if (sourcesChecked.length === 0) {
      sourcesChecked.push(`Dados base do mapa (${category || "Comércio Local"})`);
    }

    // Compute a transparent completeness score (0-100)
    let researchScore = 25;
    if (geoDetails.fullAddress) researchScore += 15;
    if (geoDetails.postcode || osmTags["addr:postcode"]) researchScore += 10;
    if (nearbyLandmarks.length > 0) researchScore += 10;
    if (instagram || facebook) researchScore += 10;
    if (menuUrl || ifoodUrl || menuHighlightsSet.size > 0) researchScore += 10;
    if (discoveredPhone || osmTags.phone || osmTags["contact:whatsapp"]) {
      researchScore += 10;
    }
    if (openingHours || discoveredHours || amenities.length > 0 || allHits.length > 0) {
      researchScore += 10;
    }
    researchScore = Math.min(researchScore, 100);

    const enriched: EnrichedBusinessInfo = {
      fullAddress: geoDetails.fullAddress,
      postcode: geoDetails.postcode || osmTags["addr:postcode"],
      neighborhood:
        geoDetails.neighborhood ||
        osmTags["addr:suburb"] ||
        osmTags["addr:neighbourhood"],
      nearbyLandmarks,
      email,
      instagram,
      instagramHandle,
      facebook,
      tiktok,
      menuUrl,
      ifoodUrl,
      discoveredPhone,
      discoveredHours,
      discoveredRating,
      cuisine,
      description,
      openingHours,
      menuHighlights: Array.from(menuHighlightsSet),
      amenities,
      paymentMethods,
      webHighlights: allHits.slice(0, 6),
      sourcesChecked,
      researchScore,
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
