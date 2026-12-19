"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Crosshair,
  Download,
  Filter,
  Globe,
  Loader2,
  MapPin,
  Radar,
  Search,
  Share2,
  Sparkles,
} from "lucide-react";
import { LeadCard } from "@/components/LeadCard";
import { PromptModal } from "@/components/PromptModal";
import { exportLeadsToCsv } from "@/lib/prospecting";
import type {
  Lead,
  LeadCrmStatus,
  SearchResponse,
  WebsiteStatus,
} from "@/types/lead";

const NICHE_SUGGESTIONS = [
  "Clínica",
  "Restaurante",
  "Oficina",
  "Salão de Beleza",
  "Advocacia",
  "Pet Shop",
];

const RADIUS_OPTIONS = [
  { label: "2 km", value: 2000 },
  { label: "5 km", value: 5000 },
  { label: "10 km", value: 10000 },
  { label: "25 km", value: 25000 },
];

type TabFilter = "all" | WebsiteStatus;
type CrmFilter = "Todos" | LeadCrmStatus;

const CRM_STORAGE_KEY = "radarweb_pro_crm_status_v1";
const CRM_EVENT_NAME = "radarweb-crm-update";

function subscribeCrmStore(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(CRM_EVENT_NAME, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(CRM_EVENT_NAME, onStoreChange);
  };
}

function getCrmSnapshot(): string {
  try {
    return window.localStorage.getItem(CRM_STORAGE_KEY) ?? "{}";
  } catch {
    return "{}";
  }
}

function getCrmServerSnapshot(): string {
  return "{}";
}

export function RadarWebApp() {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("Formiga, MG");
  const [radius, setRadius] = useState(5000);

  const [leads, setLeads] = useState<Lead[]>([]);
  const [meta, setMeta] = useState<SearchResponse["meta"] | null>(null);
  const [loading, setLoading] = useState(true);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const [activeTab, setActiveTab] = useState<TabFilter>("all");
  const [crmFilter, setCrmFilter] = useState<CrmFilter>("Todos");
  const [textFilter, setTextFilter] = useState("");

  const [selectedLeadForPrompt, setSelectedLeadForPrompt] =
    useState<Lead | null>(null);

  const rawCrmJson = useSyncExternalStore(
    subscribeCrmStore,
    getCrmSnapshot,
    getCrmServerSnapshot
  );

  const crmMap = useMemo<Record<string, LeadCrmStatus>>(() => {
    try {
      const parsed = JSON.parse(rawCrmJson) as Record<string, LeadCrmStatus>;
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }, [rawCrmJson]);

  const handleCrmStatusChange = useCallback(
    (leadId: string, status: LeadCrmStatus) => {
      try {
        const current = JSON.parse(getCrmSnapshot()) as Record<
          string,
          LeadCrmStatus
        >;
        const next = { ...current, [leadId]: status };
        window.localStorage.setItem(CRM_STORAGE_KEY, JSON.stringify(next));
        window.dispatchEvent(new Event(CRM_EVENT_NAME));
      } catch {
        // Ignore quota or serialization errors
      }
    },
    []
  );

  const executeSearch = useCallback(
    async (params: {
      query: string;
      city: string;
      radius: number;
      lat?: number;
      lon?: number;
    }) => {
      setLoading(true);
      setError(null);
      setHasSearched(true);

      try {
        const qs = new URLSearchParams({
          query: params.query.trim(),
          city: params.city.trim() || "Formiga, MG",
          radius: String(params.radius),
        });
        if (typeof params.lat === "number" && typeof params.lon === "number") {
          qs.set("lat", String(params.lat));
          qs.set("lon", String(params.lon));
        }

        const res = await fetch(`/api/search?${qs.toString()}`);
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Erro ao buscar estabelecimentos.");
        }

        const typed = data as SearchResponse;
        setLeads(typed.leads);
        setMeta(typed.meta);
        if (typeof params.lat === "number" && typed.meta.city) {
          setCity(typed.meta.city);
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Erro inesperado ao buscar estabelecimentos."
        );
        setLeads([]);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // Initial automatic scan on Formiga, MG so the dashboard loads with real data
  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    fetch("/api/search?query=&city=Formiga%2C+MG&radius=5000", {
      signal: controller.signal,
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Erro ao buscar estabelecimentos.");
        }
        return data as SearchResponse;
      })
      .then((typed) => {
        if (!active) return;
        setLeads(typed.leads);
        setMeta(typed.meta);
        setHasSearched(true);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError(
          err instanceof Error
            ? err.message
            : "Erro inesperado ao buscar estabelecimentos."
        );
        setHasSearched(true);
        setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void executeSearch({ query, city, radius });
  };

  const handleQuickNiche = (niche: string) => {
    setQuery(niche);
    void executeSearch({ query: niche, city, radius });
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Seu navegador não suporta geolocalização.");
      return;
    }

    setLocating(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocating(false);
        const { latitude, longitude } = position.coords;
        void executeSearch({
          query,
          city: "Localização Atual",
          radius,
          lat: latitude,
          lon: longitude,
        });
      },
      (geoError) => {
        setLocating(false);
        if (geoError.code === geoError.PERMISSION_DENIED) {
          setError(
            "Permissão de localização negada. Digite a cidade manualmente no campo acima."
          );
        } else {
          setError(
            "Não foi possível obter sua localização atual. Digite a cidade manualmente."
          );
        }
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  };

  const counts = useMemo(() => {
    let no_website = 0;
    let social_only = 0;
    let has_website = 0;
    const crmCounts: Record<LeadCrmStatus, number> = {
      Novo: 0,
      "Próximo Alvo": 0,
      Contatado: 0,
      Negociando: 0,
      "Site Feito": 0,
      "Impossível no Momento": 0,
    };

    for (const lead of leads) {
      if (lead.websiteStatus === "no_website") no_website++;
      else if (lead.websiteStatus === "social_only") social_only++;
      else has_website++;

      const status = crmMap[lead.id] ?? "Novo";
      crmCounts[status] = (crmCounts[status] ?? 0) + 1;
    }

    return {
      all: leads.length,
      no_website,
      social_only,
      has_website,
      crmCounts,
    };
  }, [leads, crmMap]);

  const filteredLeads = useMemo(() => {
    const normalizedSearch = textFilter.trim().toLowerCase();

    return leads.filter((lead) => {
      if (activeTab !== "all" && lead.websiteStatus !== activeTab) {
        return false;
      }

      const leadCrm = crmMap[lead.id] ?? "Novo";
      if (crmFilter !== "Todos" && leadCrm !== crmFilter) {
        return false;
      }

      if (normalizedSearch) {
        const haystack =
          `${lead.name} ${lead.category} ${lead.address} ${lead.formattedPhone ?? ""}`.toLowerCase();
        if (!haystack.includes(normalizedSearch)) return false;
      }

      return true;
    });
  }, [leads, activeTab, crmFilter, crmMap, textFilter]);

  const handleExportCsv = () => {
    if (filteredLeads.length === 0) return;
    const slugCity = (meta?.city || city)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const slugNiche = (query || "todos")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    exportLeadsToCsv(
      filteredLeads,
      crmMap,
      `radarweb-pro-${slugCity}-${slugNiche}.csv`
    );
  };

  const tabs: Array<{ id: TabFilter; label: string; count: number }> = [
    { id: "all", label: "Todos", count: counts.all },
    {
      id: "no_website",
      label: "Sem Site (Oportunidade)",
      count: counts.no_website,
    },
    { id: "social_only", label: "Só Rede Social", count: counts.social_only },
    { id: "has_website", label: "Já têm Site", count: counts.has_website },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.14),_transparent_68%)]"
      />

      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
              <Radar className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-slate-50">
                  RadarWeb <span className="text-emerald-400">Pro</span>
                </h1>
                <span className="hidden rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300 sm:inline-block">
                  100% Gratuito • Sem API Key
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Prospecção de microempresas locais • Sem bancos, postos ou grandes redes
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filteredLeads.length === 0}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-all hover:border-emerald-500/50 hover:bg-slate-800 hover:text-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Download className="h-4 w-4 text-emerald-400" />
            <span className="hidden sm:inline">Exportar CSV</span>
            <span className="rounded-md bg-slate-800 px-1.5 py-0.5 text-[11px] text-slate-300">
              {filteredLeads.length}
            </span>
          </button>
        </div>
      </header>

      <main className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Search & Filter Panel */}
        <section className="rounded-2xl border border-slate-800/90 bg-slate-900/70 p-5 shadow-xl shadow-black/25 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
              {/* Niche Input */}
              <div className="md:col-span-4">
                <label
                  htmlFor="niche-input"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400"
                >
                  Nicho ou Segmento
                </label>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    id="niche-input"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ex: Clínica, Restaurante, Oficina (ou vazio = todos)"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950/90 py-2.5 pl-10 pr-3.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
              </div>

              {/* City Input + Geolocation */}
              <div className="md:col-span-4">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="city-input"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-400"
                  >
                    Cidade / Bairro
                  </label>
                  <button
                    type="button"
                    onClick={handleUseCurrentLocation}
                    disabled={locating || loading}
                    className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium text-emerald-400 transition-colors hover:text-emerald-300 disabled:opacity-50"
                  >
                    {locating ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <Crosshair className="h-3 w-3" />
                    )}
                    Usar minha localização atual
                  </button>
                </div>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    id="city-input"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Ex: Formiga, MG ou Belo Horizonte/Gutierrez"
                    required
                    className="w-full rounded-xl border border-slate-700 bg-slate-950/90 py-2.5 pl-10 pr-3.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
              </div>

              {/* Radius Selector */}
              <div className="md:col-span-2">
                <label
                  htmlFor="radius-select"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400"
                >
                  Raio de Busca
                </label>
                <select
                  id="radius-select"
                  value={radius}
                  onChange={(e) => setRadius(Number(e.target.value))}
                  className="w-full cursor-pointer rounded-xl border border-slate-700 bg-slate-950/90 px-3.5 py-2.5 text-sm text-slate-100 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                >
                  {RADIUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value} className="bg-slate-900">
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Submit Button */}
              <div className="flex items-end md:col-span-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-400 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Buscando...
                    </>
                  ) : (
                    <>
                      <Search className="h-4 w-4" />
                      Procurar
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Quick Niche Suggestions */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-medium text-slate-500">
                Sugestões rápidas:
              </span>
              {NICHE_SUGGESTIONS.map((niche) => {
                const isActive =
                  query.trim().toLowerCase() === niche.toLowerCase();
                return (
                  <button
                    key={niche}
                    type="button"
                    onClick={() => handleQuickNiche(niche)}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                      isActive
                        ? "border-emerald-500 bg-emerald-500/20 text-emerald-300"
                        : "border-slate-800 bg-slate-950/80 text-slate-300 hover:border-emerald-500/40 hover:text-emerald-200"
                    }`}
                  >
                    {niche}
                  </button>
                );
              })}
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    void executeSearch({ query: "", city, radius });
                  }}
                  className="cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium text-slate-400 underline-offset-2 hover:text-slate-200 hover:underline"
                >
                  Limpar nicho
                </button>
              )}
            </div>
          </form>
        </section>

        {/* KPI Summary Strip */}
        <section className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-4">
            <div className="flex items-center justify-between text-xs font-medium text-slate-400">
              <span>Empresas Mapeadas</span>
              <Building2 className="h-4 w-4 text-slate-500" />
            </div>
            <p className="mt-2 text-2xl font-bold text-slate-50">{counts.all}</p>
            <p className="mt-0.5 truncate text-[11px] text-slate-500">
              {meta ? `${meta.city} • ${(meta.radius / 1000).toFixed(0)} km` : "Aguardando busca"}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-4">
            <div className="flex items-center justify-between text-xs font-medium text-emerald-300">
              <span>Sem Site (Oportunidade)</span>
              <Sparkles className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="mt-2 text-2xl font-bold text-emerald-300">
              {counts.no_website}
            </p>
            <p className="mt-0.5 text-[11px] text-emerald-400/70">
              Prioridade máxima de abordagem
            </p>
          </div>

          <div className="rounded-2xl border border-amber-500/25 bg-amber-500/5 p-4">
            <div className="flex items-center justify-between text-xs font-medium text-amber-300">
              <span>Apenas Rede Social</span>
              <Share2 className="h-4 w-4 text-amber-400" />
            </div>
            <p className="mt-2 text-2xl font-bold text-amber-300">
              {counts.social_only}
            </p>
            <p className="mt-0.5 text-[11px] text-amber-400/70">
              Alta prioridade (Instagram/Facebook)
            </p>
          </div>

          <div className="rounded-2xl border border-violet-500/25 bg-violet-500/5 p-4">
            <div className="flex items-center justify-between text-xs font-medium text-violet-300">
              <span>Alvos &amp; Sites Feitos</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="mt-2 text-2xl font-bold text-slate-50">
              <span className="text-violet-300">{counts.crmCounts["Próximo Alvo"]}</span>
              <span className="mx-1.5 text-sm font-normal text-slate-600">/</span>
              <span className="text-emerald-300">{counts.crmCounts["Site Feito"]}</span>
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Próximos alvos / sites já feitos
            </p>
          </div>
        </section>

        {/* Filter Tabs + Secondary Controls */}
        <section className="mt-6 space-y-3">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-800 bg-slate-900/70 p-1.5"
              role="tablist"
              aria-label="Filtrar empresas por presença digital"
            >
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                      active
                        ? "bg-emerald-500 text-slate-950 shadow-sm"
                        : "text-slate-300 hover:bg-slate-800 hover:text-slate-100"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[11px] ${
                        active
                          ? "bg-slate-950/20 text-slate-950"
                          : "bg-slate-800 text-slate-400"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative flex-1 sm:w-64 lg:flex-none">
              <Filter className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={textFilter}
                onChange={(e) => setTextFilter(e.target.value)}
                placeholder="Filtrar por nome, rua ou categoria..."
                className="w-full rounded-xl border border-slate-800 bg-slate-900/80 py-2 pl-8 pr-3 text-xs text-slate-100 placeholder-slate-500 outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Pipeline Status Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Pipeline:
            </span>
            {(
              [
                { id: "Todos", label: "Todos", count: counts.all },
                {
                  id: "Próximo Alvo",
                  label: "🎯 Próximo Alvo",
                  count: counts.crmCounts["Próximo Alvo"],
                },
                {
                  id: "Site Feito",
                  label: "✅ Site Feito",
                  count: counts.crmCounts["Site Feito"],
                },
                {
                  id: "Contatado",
                  label: "💬 Contatado",
                  count: counts.crmCounts["Contatado"],
                },
                {
                  id: "Negociando",
                  label: "🤝 Negociando",
                  count: counts.crmCounts["Negociando"],
                },
                {
                  id: "Impossível no Momento",
                  label: "⛔ Impossível",
                  count: counts.crmCounts["Impossível no Momento"],
                },
                { id: "Novo", label: "Novo", count: counts.crmCounts["Novo"] },
              ] as Array<{ id: CrmFilter; label: string; count: number }>
            ).map((pill) => {
              const active = crmFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setCrmFilter(pill.id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                    active
                      ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                      : "border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                  }`}
                >
                  <span>{pill.label}</span>
                  <span className="rounded bg-slate-950/60 px-1.5 py-0.5 text-[10px]">
                    {pill.count}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Error Alert */}
        {error && (
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
            <div>
              <p className="font-semibold">Não foi possível concluir a busca</p>
              <p className="mt-0.5 text-xs text-rose-200/80">{error}</p>
            </div>
          </div>
        )}

        {/* Loading Skeleton */}
        {loading && (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-64 animate-pulse rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
              >
                <div className="flex justify-between">
                  <div className="h-5 w-24 rounded-full bg-slate-800" />
                  <div className="h-6 w-20 rounded-lg bg-slate-800" />
                </div>
                <div className="mt-4 h-5 w-3/4 rounded bg-slate-800" />
                <div className="mt-2 h-4 w-1/3 rounded bg-slate-800" />
                <div className="mt-5 space-y-2.5">
                  <div className="h-3.5 w-full rounded bg-slate-800/80" />
                  <div className="h-3.5 w-2/3 rounded bg-slate-800/80" />
                </div>
                <div className="mt-8 grid grid-cols-2 gap-2">
                  <div className="h-9 rounded-xl bg-slate-800" />
                  <div className="h-9 rounded-xl bg-slate-800" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Results Grid */}
        {!loading && filteredLeads.length > 0 && (
          <section className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredLeads.map((lead) => (
              <LeadCard
                key={lead.id}
                lead={lead}
                crmStatus={crmMap[lead.id] ?? "Novo"}
                onCrmStatusChange={handleCrmStatusChange}
                onOpenPromptModal={setSelectedLeadForPrompt}
              />
            ))}
          </section>
        )}

        {/* Empty State */}
        {!loading && hasSearched && !error && filteredLeads.length === 0 && (
          <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 px-6 py-14 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-800 text-slate-400">
              <Globe className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-base font-semibold text-slate-200">
              Nenhuma empresa encontrada com esses filtros
            </h3>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-400">
              Tente aumentar o raio de busca (ex: 10 km ou 25 km), limpar o filtro
              de nicho para listar todo o comércio da região ou alterar a aba
              selecionada.
            </p>
          </div>
        )}
      </main>

      <footer className="mt-12 border-t border-slate-900 py-6 text-center text-xs text-slate-500">
        RadarWeb Pro • Dados públicos gratuitos via OpenStreetMap (Nominatim &amp;
        Overpass API)
      </footer>

      {/* Prompt Generator Modal */}
      <PromptModal
        key={selectedLeadForPrompt?.id ?? "closed"}
        lead={selectedLeadForPrompt}
        crmStatus={
          selectedLeadForPrompt
            ? (crmMap[selectedLeadForPrompt.id] ?? "Novo")
            : "Novo"
        }
        onCrmStatusChange={handleCrmStatusChange}
        onClose={() => setSelectedLeadForPrompt(null)}
      />
    </div>
  );
}
