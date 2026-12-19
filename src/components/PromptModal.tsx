"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Ban,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  Copy,
  ExternalLink,
  Loader2,
  MapPin,
  Palette,
  Plus,
  RefreshCw,
  SearchCheck,
  Share2,
  Sparkles,
  Star,
  Target,
  UtensilsCrossed,
  X,
} from "lucide-react";
import {
  buildSitePrompt,
  getNicheStyleGuide,
  type DesignThemePreset,
} from "@/lib/prospecting";
import type { EnrichedBusinessInfo, Lead, LeadCrmStatus } from "@/types/lead";

interface PromptModalProps {
  lead: Lead | null;
  crmStatus: LeadCrmStatus;
  onCrmStatusChange: (leadId: string, status: LeadCrmStatus) => void;
  onClose: () => void;
}

const QUICK_DIFFERENTIALS = [
  "Atendimento humanizado e personalizado",
  "Agendamento online rápido pelo WhatsApp",
  "Estacionamento próprio e fácil acesso",
  "Mais de 10 anos de tradição na cidade",
  "Orçamento gratuito e sem compromisso",
  "Parcelamento facilitado no cartão e Pix",
];

const THEME_OPTIONS: Array<{ id: DesignThemePreset; label: string }> = [
  { id: "auto", label: "Automático do Nicho" },
  { id: "dark-premium", label: "Dark Premium" },
  { id: "light-editorial", label: "Claro Editorial" },
  { id: "vibrant-modern", label: "Moderno Vibrante" },
];

export function PromptModal({
  lead,
  crmStatus,
  onCrmStatusChange,
  onClose,
}: PromptModalProps) {
  const [enriched, setEnriched] = useState<EnrichedBusinessInfo | null>(null);
  const [researching, setResearching] = useState<boolean>(Boolean(lead));
  const [researchError, setResearchError] = useState<string | null>(null);

  const [instagramOverride, setInstagramOverride] = useState(
    lead?.instagram ?? ""
  );
  const [menuOrServices, setMenuOrServices] = useState("");
  const [extraDifferentials, setExtraDifferentials] = useState("");
  const [themePreset, setThemePreset] = useState<DesignThemePreset>("auto");
  const [includeHtmlBlueprint, setIncludeHtmlBlueprint] = useState(true);
  const [copied, setCopied] = useState(false);

  const runEnrichment = useCallback(
    async (targetLead: Lead, signal?: AbortSignal) => {
      setResearching(true);
      setResearchError(null);
      try {
        const res = await fetch("/api/enrich", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: targetLead.name,
            category: targetLead.category,
            city: targetLead.city,
            osmType: targetLead.osmType,
            osmId: targetLead.osmId,
            lat: targetLead.lat,
            lon: targetLead.lon,
          }),
          signal,
        });

        if (!res.ok) {
          throw new Error("Não foi possível consultar fontes extras agora.");
        }

        const data = (await res.json()) as EnrichedBusinessInfo;
        setEnriched(data);

        if (data.instagram && !targetLead.instagram) {
          setInstagramOverride((prev) => prev || data.instagram || "");
        }
        if (data.menuHighlights && data.menuHighlights.length > 0) {
          setMenuOrServices((prev) => prev || data.menuHighlights.join(", "));
        } else if (data.cuisine) {
          setMenuOrServices((prev) => prev || data.cuisine || "");
        }
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setResearchError(
          "Pesquisa externa indisponível no momento — usando os dados já coletados do mapa."
        );
      } finally {
        setResearching(false);
      }
    },
    []
  );

  // Automatically run deep business research when modal opens
  useEffect(() => {
    if (!lead) return;
    const controller = new AbortController();

    fetch("/api/enrich", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: lead.name,
        category: lead.category,
        city: lead.city,
        osmType: lead.osmType,
        osmId: lead.osmId,
        lat: lead.lat,
        lon: lead.lon,
      }),
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("Falha ao enriquecer");
        return (await res.json()) as EnrichedBusinessInfo;
      })
      .then((data) => {
        setEnriched(data);
        if (data.instagram && !lead.instagram) {
          setInstagramOverride((prev) => prev || data.instagram || "");
        }
        if (data.menuHighlights && data.menuHighlights.length > 0) {
          setMenuOrServices((prev) => prev || data.menuHighlights.join(", "));
        } else if (data.cuisine) {
          setMenuOrServices((prev) => prev || data.cuisine || "");
        }
        setResearching(false);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setResearchError(
          "Pesquisa externa indisponível no momento — usando os dados já coletados do mapa."
        );
        setResearching(false);
      });

    return () => controller.abort();
  }, [lead]);

  useEffect(() => {
    if (!lead) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lead, onClose]);

  const styleGuide = useMemo(
    () => (lead ? getNicheStyleGuide(lead.category, lead.name) : null),
    [lead]
  );

  const generatedPrompt = useMemo(
    () =>
      lead
        ? buildSitePrompt(lead, {
            enriched,
            extraDifferentials,
            menuOrServices,
            instagramOverride,
            themePreset,
            includeHtmlBlueprint,
          })
        : "",
    [
      lead,
      enriched,
      extraDifferentials,
      menuOrServices,
      instagramOverride,
      themePreset,
      includeHtmlBlueprint,
    ]
  );

  if (!lead || !styleGuide) return null;

  const isFoodNiche = styleGuide.nicheKey === "food";

  const handleAddDifferential = (chip: string) => {
    setExtraDifferentials((prev) => {
      const trimmed = prev.trim();
      if (trimmed.toLowerCase().includes(chip.toLowerCase())) return prev;
      return trimmed ? `${trimmed}\n- ${chip}` : `- ${chip}`;
    });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = generatedPrompt;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const toggleStatus = (target: LeadCrmStatus) => {
    onCrmStatusChange(lead.id, crmStatus === target ? "Novo" : target);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prompt-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl shadow-black/70"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 bg-slate-900/95 px-6 py-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              <Sparkles className="h-3.5 w-3.5" />
              Gerador de Prompt Master + Pesquisa Profunda + Design HTML
            </div>
            <h2
              id="prompt-modal-title"
              className="mt-1 text-xl font-bold text-slate-50"
            >
              {lead.name}
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Pronto para Antigravity, Lovable, Bolt ou v0 • Segmento:{" "}
              <span className="text-slate-200">{lead.category}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar modal"
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {/* Quick Status Marking Bar inside Modal */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3">
            <span className="text-xs font-semibold text-slate-300">
              Marcar status deste estabelecimento:
            </span>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => toggleStatus("Próximo Alvo")}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all ${
                  crmStatus === "Próximo Alvo"
                    ? "border-violet-400 bg-violet-500/25 text-violet-100"
                    : "border-slate-700 bg-slate-900 text-slate-300 hover:border-violet-500/40"
                }`}
              >
                <Target className="h-3.5 w-3.5" />
                Próximo Alvo
              </button>
              <button
                type="button"
                onClick={() => toggleStatus("Site Feito")}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all ${
                  crmStatus === "Site Feito"
                    ? "border-emerald-400 bg-emerald-500/25 text-emerald-100"
                    : "border-slate-700 bg-slate-900 text-slate-300 hover:border-emerald-500/40"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Site Feito
              </button>
              <button
                type="button"
                onClick={() => toggleStatus("Impossível no Momento")}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all ${
                  crmStatus === "Impossível no Momento"
                    ? "border-rose-400 bg-rose-500/25 text-rose-100"
                    : "border-slate-700 bg-slate-900 text-slate-300 hover:border-rose-500/40"
                }`}
              >
                <Ban className="h-3.5 w-3.5" />
                Impossível no Momento
              </button>
            </div>
          </div>

          {/* Automatic Deep Research Banner */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                {researching ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-emerald-400" />
                    Pesquisando endereço/CEP, referências, Instagram, cardápio, avaliações e horários...
                  </>
                ) : (
                  <>
                    <SearchCheck className="h-4 w-4 text-emerald-400" />
                    Dossiê Pesquisado Automaticamente
                    {enriched && (
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-200">
                        Qualidade dos dados: {enriched.researchScore}%
                      </span>
                    )}
                  </>
                )}
              </div>

              {!researching && (
                <button
                  type="button"
                  onClick={() => void runEnrichment(lead)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-slate-300 transition-colors hover:border-emerald-500/50 hover:text-emerald-300"
                >
                  <RefreshCw className="h-3 w-3" />
                  Pesquisar novamente
                </button>
              )}
            </div>

            {researchError && (
              <p className="mt-2 text-xs text-amber-300">{researchError}</p>
            )}

            {!researching && enriched && (
              <div className="mt-3 space-y-2.5 text-xs">
                <div className="flex flex-wrap gap-2">
                  {enriched.fullAddress && (
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-slate-200">
                      <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                      {enriched.fullAddress}
                    </span>
                  )}

                  {enriched.nearbyLandmarks.length > 0 && (
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 text-sky-200">
                      <Compass className="h-3.5 w-3.5" />
                      Próx. a {enriched.nearbyLandmarks.slice(0, 2).join(", ")}
                    </span>
                  )}

                  {enriched.discoveredRating && (
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-amber-200">
                      <Star className="h-3.5 w-3.5" />
                      {enriched.discoveredRating}
                    </span>
                  )}

                  {enriched.discoveredHours && (
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-slate-200">
                      <Clock className="h-3.5 w-3.5 text-emerald-400" />
                      {enriched.discoveredHours}
                    </span>
                  )}

                  {(enriched.instagram || lead.instagram) && (
                    <a
                      href={enriched.instagram || lead.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-pink-500/30 bg-pink-500/10 px-2.5 py-1 text-pink-200 hover:bg-pink-500/20"
                    >
                      <Share2 className="h-3.5 w-3.5" />
                      {enriched.instagramHandle || "Instagram encontrado"}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}

                  {(enriched.ifoodUrl || enriched.menuUrl) && (
                    <a
                      href={enriched.ifoodUrl || enriched.menuUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-amber-200 hover:bg-amber-500/20"
                    >
                      <UtensilsCrossed className="h-3.5 w-3.5" />
                      {enriched.ifoodUrl ? "iFood encontrado" : "Cardápio encontrado"}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>

                {(enriched.amenities.length > 0 ||
                  enriched.paymentMethods.length > 0) && (
                  <p className="text-[11px] text-slate-400">
                    <strong className="text-slate-300">Comodidades/Pagamentos:</strong>{" "}
                    {[...enriched.amenities, ...enriched.paymentMethods].join(" • ")}
                  </p>
                )}

                {enriched.sourcesChecked.length > 0 && (
                  <p className="text-[11px] text-slate-500">
                    Fontes consultadas: {enriched.sourcesChecked.join(" · ")}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Visual Direction & HTML Blueprint Controls */}
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 md:grid-cols-12">
            <div className="md:col-span-7">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                <Palette className="h-4 w-4" />
                Estilo Visual do Site
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {THEME_OPTIONS.map((opt) => {
                  const active = themePreset === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setThemePreset(opt.id)}
                      className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all ${
                        active
                          ? "border-emerald-400 bg-emerald-500 text-slate-950"
                          : "border-slate-700 bg-slate-900 text-slate-300 hover:border-emerald-500/50"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center md:col-span-5 md:justify-end">
              <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2.5 text-xs font-medium text-slate-200 hover:border-emerald-500/50">
                <input
                  type="checkbox"
                  checked={includeHtmlBlueprint}
                  onChange={(e) => setIncludeHtmlBlueprint(e.target.checked)}
                  className="h-4 w-4 accent-emerald-500"
                />
                <Code2 className="h-4 w-4 text-emerald-400" />
                <span>Incluir Design Base em HTML</span>
              </label>
            </div>
          </div>

          {/* Editable Enrichment Inputs */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label
                htmlFor="prompt-instagram"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Instagram / Rede Social (opcional)
              </label>
              <input
                id="prompt-instagram"
                type="text"
                value={instagramOverride}
                onChange={(e) => setInstagramOverride(e.target.value)}
                placeholder="Ex: https://instagram.com/nome_da_empresa"
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950/90 px-3.5 py-2 text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>

            <div>
              <label
                htmlFor="prompt-menu"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                {isFoodNiche
                  ? "Pratos / Itens do Cardápio (separe por vírgula)"
                  : "Principais Serviços / Produtos (separe por vírgula)"}
              </label>
              <input
                id="prompt-menu"
                type="text"
                value={menuOrServices}
                onChange={(e) => setMenuOrServices(e.target.value)}
                placeholder={
                  isFoodNiche
                    ? "Ex: Picanha na Chapa, Hambúrguer Artesanal, Porções, Delivery"
                    : "Ex: Limpeza, Clareamento, Implantes, Atendimento Urgente"
                }
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950/90 px-3.5 py-2 text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          </div>

          {/* Editable Differentials */}
          <div>
            <label
              htmlFor="extra-differentials"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
            >
              Diferenciais extras da empresa{" "}
              <span className="font-normal normal-case text-slate-400">
                (atualiza o prompt e o HTML em tempo real)
              </span>
            </label>

            <div className="mt-2 flex flex-wrap gap-1.5">
              {QUICK_DIFFERENTIALS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleAddDifferential(chip)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-[11px] font-medium text-slate-300 transition-colors hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-200"
                >
                  <Plus className="h-3 w-3 text-emerald-400" />
                  {chip}
                </button>
              ))}
            </div>

            <textarea
              id="extra-differentials"
              rows={2}
              value={extraDifferentials}
              onChange={(e) => setExtraDifferentials(e.target.value)}
              placeholder="Ex: Equipe premiada, atendimento 24h, entrega grátis no centro, 15 anos de experiência..."
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950/90 px-3.5 py-2 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          {/* Live Prompt Preview */}
          <div>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-semibold text-slate-200">
                Prompt Master Completo {includeHtmlBlueprint ? "+ Design HTML" : ""}
              </span>
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-500">
                  {generatedPrompt.length.toLocaleString("pt-BR")} caracteres
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={researching}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25 disabled:opacity-50"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copiar Prompt
                    </>
                  )}
                </button>
              </div>
            </div>
            <pre className="max-h-80 overflow-y-auto whitespace-pre-wrap rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-300">
              {generatedPrompt}
            </pre>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 bg-slate-900/95 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-slate-100"
          >
            Fechar
          </button>

          <button
            type="button"
            onClick={handleCopy}
            disabled={researching}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all disabled:opacity-60 ${
              copied
                ? "bg-emerald-400 text-slate-950"
                : "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
            }`}
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                Prompt Copiado!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copiar Prompt Completo
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
