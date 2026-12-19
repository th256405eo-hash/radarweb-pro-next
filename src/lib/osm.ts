import type { Lead, WebsiteStatus } from "@/types/lead";

export interface OverpassElement {
  type: "node" | "way";
  id: number;
  lat?: number;
  lon?: number;
  center?: {
    lat: number;
    lon: number;
  };
  tags?: Record<string, string>;
}

const SOCIAL_DOMAINS = [
  "instagram.com",
  "instagr.am",
  "facebook.com",
  "fb.com",
  "fb.me",
  "linktr.ee",
  "linktree.com",
  "bio.site",
  "beacons.ai",
  "campsite.bio",
  "wa.me",
  "api.whatsapp.com",
  "whatsapp.com",
  "tiktok.com",
  "youtube.com",
  "youtu.be",
  "twitter.com",
  "x.com",
  "linkedin.com",
  "ifood.com.br",
  "cardapioweb.com",
  "goomer.app",
  "anota.ai",
];

interface NicheMapping {
  keywords: string[];
  clauses: Array<{ key: string; valueRegex: string }>;
}

const NICHE_MAPPINGS: NicheMapping[] = [
  {
    keywords: ["clinica", "medico", "medica", "saude", "consultorio", "hospital", "fisioterapia"],
    clauses: [
      { key: "amenity", valueRegex: "clinic|doctors|dentist|hospital|healthcare" },
      { key: "healthcare", valueRegex: ".*" },
    ],
  },
  {
    keywords: ["dentista", "odonto", "odontologia", "ortodontia"],
    clauses: [
      { key: "amenity", valueRegex: "dentist" },
      { key: "healthcare", valueRegex: "dentist|orthodontist" },
    ],
  },
  {
    keywords: ["restaurante", "comida", "lanchonete", "pizzaria", "hamburgueria", "churrascaria", "cafe", "bistro"],
    clauses: [
      { key: "amenity", valueRegex: "restaurant|fast_food|cafe|food_court|bar|pub|ice_cream" },
    ],
  },
  {
    keywords: ["oficina", "mecanica", "mecanico", "auto", "carro", "automotiva", "funilaria", "borracharia", "moto"],
    clauses: [
      { key: "shop", valueRegex: "car_repair|motorcycle_repair|tyres|car_parts|car" },
      { key: "craft", valueRegex: "car_repair|mechanic|auto_body" },
    ],
  },
  {
    keywords: ["salao", "beleza", "cabeleireiro", "cabeleireira", "barbearia", "estetica", "manicure", "sobrancelha"],
    clauses: [
      { key: "shop", valueRegex: "beauty|hairdresser|cosmetics|massage|tattoo" },
    ],
  },
  {
    keywords: ["advocacia", "advogado", "advogada", "juridico", "direito", "cartorio"],
    clauses: [
      { key: "office", valueRegex: "lawyer|notary|legal" },
    ],
  },
  {
    keywords: ["pet", "pet shop", "petshop", "veterinaria", "veterinario", "racao", "banho e tosa"],
    clauses: [
      { key: "shop", valueRegex: "pet|pet_grooming|agrarian" },
      { key: "amenity", valueRegex: "veterinary|animal_boarding|animal_shelter" },
    ],
  },
  {
    keywords: ["padaria", "panificadora", "confeitaria", "doceria"],
    clauses: [
      { key: "shop", valueRegex: "bakery|pastry|confectionery" },
    ],
  },
  {
    keywords: ["farmacia", "drogaria"],
    clauses: [
      { key: "amenity", valueRegex: "pharmacy" },
      { key: "shop", valueRegex: "chemist|herbalist" },
    ],
  },
  {
    keywords: ["supermercado", "mercado", "mercearia", "hortifruti", "acougue"],
    clauses: [
      { key: "shop", valueRegex: "supermarket|convenience|greengrocer|butcher|department_store" },
    ],
  },
  {
    keywords: ["contabilidade", "contador", "contabil"],
    clauses: [
      { key: "office", valueRegex: "accountant|tax_advisor|financial" },
    ],
  },
  {
    keywords: ["imobiliaria", "imoveis", "corretor"],
    clauses: [
      { key: "office", valueRegex: "estate_agent|property_management" },
    ],
  },
  {
    keywords: ["otica", "oculos"],
    clauses: [
      { key: "shop", valueRegex: "optician" },
    ],
  },
  {
    keywords: ["academia", "fitness", "crossfit", "pilates"],
    clauses: [
      { key: "amenity", valueRegex: "gym" },
      { key: "healthcare", valueRegex: "physiotherapist" },
    ],
  },
  {
    keywords: ["roupa", "moda", "boutique", "calcados", "loja"],
    clauses: [
      { key: "shop", valueRegex: "clothes|shoes|boutique|fashion|jewelry|bag" },
    ],
  },
  {
    keywords: ["construcao", "material", "ferragem", "eletrica", "hidraulica", "marcenaria"],
    clauses: [
      { key: "shop", valueRegex: "hardware|doityourself|paint|electrical|trade" },
      { key: "craft", valueRegex: "carpenter|electrician|plumber|painter|metal_construction" },
    ],
  },
];

const CATEGORY_LABELS: Record<string, string> = {
  // amenity
  "amenity=restaurant": "Restaurante",
  "amenity=fast_food": "Lanchonete / Fast Food",
  "amenity=cafe": "Cafeteria",
  "amenity=bar": "Bar",
  "amenity=pub": "Pub / Bar",
  "amenity=ice_cream": "Sorveteria",
  "amenity=clinic": "Clínica Médica",
  "amenity=doctors": "Consultório Médico",
  "amenity=dentist": "Clínica Odontológica",
  "amenity=hospital": "Hospital",
  "amenity=pharmacy": "Farmácia / Drogaria",
  "amenity=veterinary": "Clínica Veterinária",
  "amenity=bank": "Banco",
  "amenity=school": "Escola",
  "amenity=fuel": "Posto de Combustível",
  "amenity=car_wash": "Lava-Jato",
  // shop
  "shop=beauty": "Salão de Beleza / Estética",
  "shop=hairdresser": "Salão de Beleza / Barbearia",
  "shop=cosmetics": "Cosméticos e Perfumaria",
  "shop=car_repair": "Oficina Mecânica",
  "shop=motorcycle_repair": "Oficina de Motos",
  "shop=tyres": "Borracharia / Pneus",
  "shop=car_parts": "Autopeças",
  "shop=car": "Concessionária / Veículos",
  "shop=pet": "Pet Shop",
  "shop=pet_grooming": "Pet Shop / Banho e Tosa",
  "shop=bakery": "Padaria / Confeitaria",
  "shop=pastry": "Confeitaria",
  "shop=supermarket": "Supermercado",
  "shop=convenience": "Mercado / Conveniência",
  "shop=butcher": "Açougue",
  "shop=greengrocer": "Hortifruti",
  "shop=clothes": "Loja de Roupas",
  "shop=shoes": "Loja de Calçados",
  "shop=optician": "Ótica",
  "shop=hardware": "Materiais / Ferragens",
  "shop=doityourself": "Material de Construção",
  "shop=furniture": "Loja de Móveis",
  "shop=electronics": "Eletrônicos",
  "shop=mobile_phone": "Loja de Celulares",
  "shop=computer": "Informática",
  "shop=florist": "Floricultura",
  "shop=jewelry": "Joalheria",
  "shop=stationery": "Papelaria",
  "shop=books": "Livraria",
  "shop=bicycle": "Bicicletaria",
  "shop=laundry": "Lavanderia",
  "shop=dry_cleaning": "Lavanderia",
  // office
  "office=lawyer": "Escritório de Advocacia",
  "office=notary": "Cartório",
  "office=accountant": "Contabilidade",
  "office=estate_agent": "Imobiliária",
  "office=insurance": "Corretora de Seguros",
  "office=company": "Empresa / Escritório",
  "office=architect": "Arquitetura",
  "office=engineer": "Engenharia",
  "office=advertising_agency": "Agência de Marketing",
  "office=it": "Tecnologia / TI",
  "office=travel_agent": "Agência de Viagens",
  "office=therapist": "Terapia / Psicologia",
  // craft
  "craft=car_repair": "Oficina Mecânica",
  "craft=mechanic": "Oficina Mecânica",
  "craft=carpenter": "Marcenaria",
  "craft=electrician": "Serviços Elétricos",
  "craft=plumber": "Hidráulica",
  "craft=tailor": "Alfaiataria / Costura",
  "craft=shoemaker": "Sapataria",
  "craft=photographer": "Estúdio Fotográfico",
  "craft=key_cutter": "Chaveiro",
  "craft=metal_construction": "Serralheria",
  // healthcare
  "healthcare=clinic": "Clínica de Saúde",
  "healthcare=doctor": "Consultório Médico",
  "healthcare=dentist": "Odontologia",
  "healthcare=physiotherapist": "Fisioterapia",
  "healthcare=psychotherapist": "Psicologia",
  "healthcare=laboratory": "Laboratório de Análises",
  "healthcare=optometrist": "Optometria",
  "healthcare=pharmacy": "Farmácia",
};

export function normalizeText(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function computeBoundingBox(lat: number, lon: number, radiusMeters: number) {
  const clamped = Math.min(Math.max(radiusMeters, 500), 30000);
  const latDelta = clamped / 111320;
  const lonDelta = clamped / (111320 * Math.max(Math.cos((lat * Math.PI) / 180), 0.1));
  return {
    south: Number((lat - latDelta).toFixed(5)),
    west: Number((lon - lonDelta).toFixed(5)),
    north: Number((lat + latDelta).toFixed(5)),
    east: Number((lon + lonDelta).toFixed(5)),
  };
}

export function haversineDistanceMeters(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function buildOverpassQuery(
  lat: number,
  lon: number,
  radius: number
): string {
  const { south, west, north, east } = computeBoundingBox(lat, lon, radius);
  return `[out:json][timeout:25][bbox:${south},${west},${north},${east}];
(
  node["shop"]["name"];
  way["shop"]["name"];
  node["amenity"]["name"];
  way["amenity"]["name"];
  node["office"]["name"];
  way["office"]["name"];
  node["craft"]["name"];
  way["craft"]["name"];
  node["healthcare"]["name"];
  way["healthcare"]["name"];
);
out center 600;`;
}

export function matchesSearchQuery(
  tags: Record<string, string>,
  categoryLabel: string,
  query: string
): boolean {
  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery || normalizedQuery === "todos") return true;

  // 1. Check mapped Portuguese niche -> OSM tag rules
  for (const mapping of NICHE_MAPPINGS) {
    const isNicheMatch = mapping.keywords.some(
      (kw) => normalizedQuery.includes(kw) || kw.includes(normalizedQuery)
    );
    if (!isNicheMatch) continue;

    for (const clause of mapping.clauses) {
      const val = tags[clause.key];
      if (!val) continue;
      if (clause.valueRegex === ".*") return true;
      const re = new RegExp(`^(${clause.valueRegex})$`, "i");
      if (re.test(val)) return true;
    }
  }

  // 2. Accent-insensitive substring match across name, category, brand, cuisine, description
  const haystack = normalizeText(
    [
      tags.name,
      categoryLabel,
      tags.brand,
      tags.cuisine,
      tags.description,
      tags["healthcare:speciality"],
      tags.shop,
      tags.amenity,
      tags.office,
      tags.craft,
      tags.healthcare,
    ]
      .filter(Boolean)
      .join(" ")
  );

  const tokens = normalizedQuery.split(/\s+/).filter((t) => t.length >= 2);
  if (tokens.length === 0) return true;
  return tokens.every((token) => haystack.includes(token));
}

export function normalizeUrl(raw?: string): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith("@")) return undefined;
  return `https://${trimmed}`;
}

export function normalizeSocialUrl(
  raw: string | undefined,
  network: "instagram" | "facebook"
): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.includes(".com") || trimmed.includes(".me") || trimmed.includes(".ee")) {
    return `https://${trimmed}`;
  }
  const handle = trimmed.replace(/^@+/, "").replace(/^\/+/, "");
  if (!handle) return undefined;
  return network === "instagram"
    ? `https://instagram.com/${handle}`
    : `https://facebook.com/${handle}`;
}

export function isSocialUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
    return SOCIAL_DOMAINS.some((domain) => host === domain || host.endsWith(`.${domain}`));
  } catch {
    const lower = url.toLowerCase();
    return SOCIAL_DOMAINS.some((domain) => lower.includes(domain));
  }
}

export function parseBrazilianPhone(raw?: string): {
  formatted?: string;
  whatsappDigits?: string;
} {
  if (!raw) return {};
  // If multiple numbers separated by ; or /, take the first one
  const first = raw.split(/[;/|]/)[0]?.trim() ?? "";
  let digits = first.replace(/\D/g, "");
  if (!digits || digits.length < 8) return {};

  // Strip leading 0 (e.g. 037...)
  if (digits.startsWith("0") && !digits.startsWith("00")) {
    digits = digits.slice(1);
  }

  let localDigits = digits;
  let whatsappDigits = digits;

  if (digits.startsWith("55") && (digits.length === 12 || digits.length === 13)) {
    localDigits = digits.slice(2);
    whatsappDigits = digits;
  } else if (digits.length === 10 || digits.length === 11) {
    localDigits = digits;
    whatsappDigits = `55${digits}`;
  } else if (digits.length === 8 || digits.length === 9) {
    // Missing DDD: still format cleanly, cannot reliably guess DDD for wa.me
    const splitAt = digits.length === 9 ? 5 : 4;
    return {
      formatted: `${digits.slice(0, splitAt)}-${digits.slice(splitAt)}`,
      whatsappDigits: undefined,
    };
  }

  let formatted = first;
  if (localDigits.length === 11) {
    formatted = `(${localDigits.slice(0, 2)}) ${localDigits.slice(2, 7)}-${localDigits.slice(7)}`;
  } else if (localDigits.length === 10) {
    formatted = `(${localDigits.slice(0, 2)}) ${localDigits.slice(2, 6)}-${localDigits.slice(6)}`;
  }

  return { formatted, whatsappDigits };
}

export function translateCategory(tags: Record<string, string>): {
  category: string;
  rawTag: string;
} {
  const priorityKeys = ["healthcare", "shop", "office", "craft", "amenity"] as const;
  for (const key of priorityKeys) {
    const value = tags[key];
    if (!value) continue;
    const rawTag = `${key}=${value}`;
    if (CATEGORY_LABELS[rawTag]) {
      return { category: CATEGORY_LABELS[rawTag], rawTag };
    }
    // Format unknown values gracefully
    const formattedValue = value
      .replace(/_/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
    return { category: formattedValue, rawTag };
  }
  return { category: "Comércio Local", rawTag: "business" };
}

export function buildAddress(tags: Record<string, string>, fallbackCity: string): string {
  const street = tags["addr:street"]?.trim();
  const number = tags["addr:housenumber"]?.trim();
  const suburb = tags["addr:suburb"]?.trim() || tags["addr:neighbourhood"]?.trim();
  const city = tags["addr:city"]?.trim();

  const segments: string[] = [];
  if (street) {
    segments.push(number ? `${street}, ${number}` : street);
  }
  if (suburb) {
    segments.push(suburb);
  }
  if (city) {
    segments.push(city);
  } else if (segments.length > 0 && fallbackCity) {
    segments.push(fallbackCity);
  }

  if (segments.length === 0) {
    return fallbackCity
      ? `${fallbackCity} (endereço exato no mapa)`
      : "Endereço não detalhado no OpenStreetMap";
  }

  return segments.join(" - ");
}

const EXCLUDED_AMENITIES = new Set([
  "bank",
  "atm",
  "fuel",
  "charging_station",
  "post_office",
  "post_box",
  "police",
  "fire_station",
  "townhall",
  "courthouse",
  "prison",
  "embassy",
  "public_building",
  "community_centre",
  "social_facility",
  "school",
  "college",
  "university",
  "kindergarten",
  "library",
  "place_of_worship",
  "monastery",
  "grave_yard",
  "crematorium",
  "parking",
  "parking_entrance",
  "parking_space",
  "bicycle_parking",
  "motorcycle_parking",
  "bus_station",
  "taxi",
  "ferry_terminal",
  "toilets",
  "drinking_water",
  "fountain",
  "bench",
  "shelter",
  "recycling",
  "waste_basket",
  "waste_disposal",
  "telephone",
  "vending_machine",
  "gambling",
  "casino",
  "hospital",
  "marketplace",
  "theatre",
  "cinema",
]);

const EXCLUDED_SHOPS = new Set([
  "lottery",
  "mall",
  "department_store",
  "wholesale",
  "kiosk",
  "newsagent",
  "ticket",
  "money_lender",
  "pawnbroker",
  "bookmaker",
  "vacant",
]);

const EXCLUDED_OFFICES = new Set([
  "government",
  "administrative",
  "political_party",
  "ngo",
  "association",
  "union",
  "religion",
  "educational_institution",
  "telecommunication",
  "energy_supplier",
  "water_utility",
  "courier",
  "newspaper",
  "diplomatic",
]);

/**
 * Major Brazilian & global chains, banks, gas stations, lotteries, utilities,
 * and public institutions that should NEVER be prospected as microbusinesses.
 */
const EXCLUDED_BRAND_PATTERNS: RegExp[] = [
  // Bancos, cooperativas e caixas eletrônicos
  /\b(bradesco|itau|santander|banco do brasil|caixa economica|caixa aqui|sicoob|sicredi|banrisul|banco24horas|banco 24|safra|btg|nubank|inter|c6 bank|mercantil do brasil|banco original|banco pan|bmg|credisis|unicred|crefisa|agibank)\b/i,
  // Lotéricas e Correios
  /\b(loterica|loteria|casa loterica|correios|agencia dos correios|sedex)\b/i,
  // Postos de combustível e redes automotivas grandes
  /\b(posto br|petrobras|ipiranga|shell|posto ale|raizen|vibra|texaco|esso|posto de combustivel|auto posto|autoposto|localiza|movida|unidas|dpaschoal)\b/i,
  // Grandes redes de farmácias
  /\b(drogasil|droga raia|drogaria araujo|araujo|drogarias pacheco|pacheco|pague menos|ultrafarma|panvel|drogaria sao paulo|drogaria venancio|drogaria onofre|extrafarma|farmacia nissei|drogal|drogaria minas brasil|drogaria americana)\b/i,
  // Grandes redes de supermercados e atacarejos
  /\b(carrefour|assai|atacadao|pao de acucar|extra supermercado|supermercados bh|epa supermercados|epa plus|mart minas|verdemar|supernosso|super nosso|sam'?s club|makro|dia supermercado|mercado dia|guanabara|mundial|bistek|angeloni|condor|zafari|zaffari|mateus|mix mateus|abc supermercado|supermercado abc|apoio mineiro|villefort)\b/i,
  // Fast food e grandes franquias de alimentação
  /\b(mcdonald'?s|burger king|subway|kfc|popeyes|bob'?s|giraffas|habib'?s|domino'?s|pizza hut|outback|madero|starbucks|cacau show|kopenhagen|brasil cacau|bacio di latte|chiquinho sorvetes|spoleto|china in box|ragazzo|coco bambu|paris 6|tgi fridays|jerônimo|jeronimo|acai concept|oakberry|rei do mate|casa do pao de queijo|havanna|dunkin)\b/i,
  // Grandes redes de varejo, moda, departamento e cosméticos
  /\b(o boticario|boticario|natura|quem disse berenice|magazine luiza|magalu|casas bahia|ponto frio|pontofrio|lojas americanas|americanas|renner|lojas renner|c&a|riachuelo|zara|havan|pernambucanas|hering|centauro|decathlon|kalunga|leroy merlin|telhanorte|cassol|tumelero|sodimac|tok&stok|etna|marisa|youcom|cea|arezzo|schutz|vivara|pandora|polishop|multilaser|fast shop|nagem|le biscuit|caçula|cacula|ortobom|colchoes castor)\b/i,
  // Pet shops grandes, óticas de rede, academias de rede, idiomas, viagens, telecom
  /\b(cobasi|petz|petlove|oticas carol|oticas diniz|chilli beans|smart fit|bluefit|bodytech|bio ritmo|cvc|decolar|wizard|fisk|ccaa|cna|kumon|cultura inglesa|yazigi|microlins|senac|senai|sesi|sesc|sebrae)\b/i,
  // Operadoras, concessionárias, planos de saúde e laboratórios gigantes
  /\b(vivo|claro|tim|oi fibra|sky|net|cemig|copasa|sabesp|enel|light|cpfl|neoenergia|sanepar|embasa|cedae|unimed|hapvida|notredame|amil|sulamerica|hermes pardini|laboratorio pardini|sabin|fleury|dasa|lavoisier|delboni|bronstein|sao marcos|laboratorio sao marcos)\b/i,
  // Órgãos públicos, saúde pública, igrejas e ensino público
  /\b(prefeitura|camara municipal|forum|tribunal|ministerio publico|defensoria|policia|delegacia|detran|inss|receita federal|procon|cartorio|igreja|paroquia|capela|assembleia de deus|batista|adventista|quadrangular|universal do reino|escola estadual|escola municipal|colegio estadual|creche municipal|upa |ubs |posto de saude|unidade basica|hospital municipal|santa casa|pronto socorro|estacao |terminal rodoviario|rodoviaria)\b/i,
];

export function isExcludedNonMicrobusiness(tags: Record<string, string>): boolean {
  // 1. Exclude non-microbusiness OSM categories
  if (tags.amenity && EXCLUDED_AMENITIES.has(tags.amenity.toLowerCase())) {
    return true;
  }
  if (tags.shop && EXCLUDED_SHOPS.has(tags.shop.toLowerCase())) {
    return true;
  }
  if (tags.office && EXCLUDED_OFFICES.has(tags.office.toLowerCase())) {
    return true;
  }

  // 2. OSM Name Suggestion Index tags: major national/international chains & franchises
  if (tags["brand:wikidata"] || tags["operator:wikidata"]) {
    return true;
  }

  // 3. Match normalized name/brand/operator against known Brazilian/global chains & institutions
  const combined = normalizeText(
    [tags.name, tags.brand, tags.operator, tags.short_name]
      .filter(Boolean)
      .join(" ")
  );

  for (const pattern of EXCLUDED_BRAND_PATTERNS) {
    if (pattern.test(combined)) {
      return true;
    }
  }

  return false;
}

export function transformOverpassElement(
  el: OverpassElement,
  fallbackCity: string
): Lead | null {
  const tags = el.tags;
  if (!tags || !tags.name?.trim()) return null;

  // Only include commercial/service establishments
  const hasBusinessTag = Boolean(
    tags.shop || tags.amenity || tags.office || tags.craft || tags.healthcare
  );
  if (!hasBusinessTag) return null;

  // Focus strictly on local microbusinesses (exclude banks, gas stations, lotteries, big chains, public entities)
  if (isExcludedNonMicrobusiness(tags)) return null;

  const lat = el.type === "node" ? el.lat : el.center?.lat;
  const lon = el.type === "node" ? el.lon : el.center?.lon;
  if (typeof lat !== "number" || typeof lon !== "number") return null;

  const rawWebsite = tags["website"] || tags["contact:website"] || tags["url"];
  const normalizedWeb = normalizeUrl(rawWebsite);

  let instagram = normalizeSocialUrl(
    tags["contact:instagram"] || tags["instagram"],
    "instagram"
  );
  let facebook = normalizeSocialUrl(
    tags["contact:facebook"] || tags["facebook"],
    "facebook"
  );

  let website: string | undefined;
  let socialUrl: string | undefined = instagram || facebook;

  if (normalizedWeb) {
    if (isSocialUrl(normalizedWeb)) {
      if (!socialUrl) socialUrl = normalizedWeb;
      if (normalizedWeb.toLowerCase().includes("instagram") && !instagram) {
        instagram = normalizedWeb;
      }
      if (normalizedWeb.toLowerCase().includes("facebook") && !facebook) {
        facebook = normalizedWeb;
      }
    } else {
      website = normalizedWeb;
    }
  }

  let websiteStatus: WebsiteStatus;
  let priorityLabel: Lead["priorityLabel"];
  let priorityScore: number;

  if (website) {
    websiteStatus = "has_website";
    priorityLabel = "Site Próprio";
    priorityScore = 1;
  } else if (socialUrl) {
    websiteStatus = "social_only";
    priorityLabel = "Alta Prioridade";
    priorityScore = 2;
  } else {
    websiteStatus = "no_website";
    priorityLabel = "Prioridade Máxima";
    priorityScore = 3;
  }

  const rawPhone =
    tags["contact:whatsapp"] ||
    tags["phone"] ||
    tags["contact:phone"] ||
    tags["mobile"] ||
    tags["contact:mobile"];

  const { formatted: formattedPhone, whatsappDigits } = parseBrazilianPhone(rawPhone);
  const { category, rawTag } = translateCategory(tags);

  return {
    id: `${el.type}/${el.id}`,
    osmType: el.type,
    osmId: el.id,
    name: tags.name.trim(),
    category,
    rawTag,
    address: buildAddress(tags, fallbackCity),
    street: tags["addr:street"]?.trim(),
    houseNumber: tags["addr:housenumber"]?.trim(),
    suburb: tags["addr:suburb"]?.trim(),
    city: tags["addr:city"]?.trim() || fallbackCity,
    phone: rawPhone?.trim(),
    formattedPhone,
    whatsappDigits,
    website,
    instagram,
    facebook,
    socialUrl,
    openingHours: tags["opening_hours"]?.trim(),
    lat,
    lon,
    googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`,
    websiteStatus,
    priorityLabel,
    priorityScore,
  };
}
