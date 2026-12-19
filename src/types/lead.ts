export type WebsiteStatus = "no_website" | "social_only" | "has_website";

export type LeadCrmStatus =
  | "Novo"
  | "Próximo Alvo"
  | "Contatado"
  | "Negociando"
  | "Site Feito"
  | "Impossível no Momento";

export interface Lead {
  id: string;
  osmType: "node" | "way";
  osmId: number;
  name: string;
  category: string;
  rawTag: string;
  address: string;
  street?: string;
  houseNumber?: string;
  suburb?: string;
  city?: string;
  phone?: string;
  formattedPhone?: string;
  whatsappDigits?: string;
  website?: string;
  instagram?: string;
  facebook?: string;
  socialUrl?: string;
  openingHours?: string;
  lat: number;
  lon: number;
  googleMapsUrl: string;
  websiteStatus: WebsiteStatus;
  priorityLabel: "Prioridade Máxima" | "Alta Prioridade" | "Site Próprio";
  priorityScore: number;
}

export interface SearchResponse {
  leads: Lead[];
  meta: {
    query: string;
    city: string;
    resolvedDisplayName: string;
    lat: number;
    lon: number;
    radius: number;
    total: number;
    counts: {
      no_website: number;
      social_only: number;
      has_website: number;
    };
  };
}

export interface EnrichedBusinessInfo {
  fullAddress?: string;
  postcode?: string;
  neighborhood?: string;
  nearbyLandmarks: string[];
  email?: string;
  instagram?: string;
  instagramHandle?: string;
  facebook?: string;
  tiktok?: string;
  menuUrl?: string;
  ifoodUrl?: string;
  discoveredPhone?: string;
  discoveredHours?: string;
  discoveredRating?: string;
  cuisine?: string;
  description?: string;
  openingHours?: string;
  menuHighlights: string[];
  amenities: string[];
  paymentMethods: string[];
  webHighlights: Array<{
    title: string;
    snippet: string;
    url: string;
  }>;
  sourcesChecked: string[];
  researchScore: number;
}
