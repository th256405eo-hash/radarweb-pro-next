"use client";

import {
  Clock,
  ExternalLink,
  Globe,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
  Sparkles,
  Tag,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/prospecting";
import type { Lead, LeadCrmStatus } from "@/types/lead";

interface LeadCardProps {
  lead: Lead;
  crmStatus: LeadCrmStatus;
  onCrmStatusChange: (leadId: string, status: LeadCrmStatus) => void;
  onOpenPromptModal: (lead: Lead) => void;
}

const CRM_OPTIONS: LeadCrmStatus[] = ["Novo", "Contatado", "Negociando"];

export function LeadCard({
  lead,
  crmStatus,
  onCrmStatusChange,
  onOpenPromptModal,
}: LeadCardProps) {
  const whatsappUrl = buildWhatsAppUrl(lead);

  const badgeConfig =
    lead.websiteStatus === "no_website"
      ? {
          label: "SEM SITE",
          sublabel: "Prioridade Máxima",
          classes:
            "bg-emerald-500/15 text-emerald-300 border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.12)]",
          dot: "bg-emerald-400",
        }
      : lead.websiteStatus === "social_only"
        ? {
            label: "SÓ REDE SOCIAL",
            sublabel: "Alta Prioridade",
            classes: "bg-amber-500/15 text-amber-300 border-amber-500/40",
            dot: "bg-amber-400",
          }
        : {
            label: "TEM SITE",
            sublabel: "Site Próprio",
            classes: "bg-slate-700/60 text-slate-300 border-slate-600/60",
            dot: "bg-slate-400",
          };

  const crmBadgeStyle: Record<LeadCrmStatus, string> = {
    Novo: "border-slate-700 bg-slate-800/80 text-slate-300",
    Contatado: "border-sky-500/40 bg-sky-500/15 text-sky-300",
    Negociando: "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
  };

  return (
    <article className="group relative flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-slate-900/75 p-5 transition-all duration-200 hover:border-emerald-500/40 hover:bg-slate-900 hover:shadow-xl hover:shadow-emerald-950/30">
      <div>
        {/* Top Row: Status Badge + CRM Select */}
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-bold tracking-wide ${badgeConfig.classes}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${badgeConfig.dot}`} />
              {badgeConfig.label}
            </span>
            {lead.websiteStatus !== "has_website" && (
              <span className="text-[11px] font-medium text-slate-400">
                {badgeConfig.sublabel}
              </span>
            )}
          </div>

          <label className="sr-only" htmlFor={`crm-${lead.id}`}>
            Status de prospecção de {lead.name}
          </label>
          <select
            id={`crm-${lead.id}`}
            value={crmStatus}
            onChange={(e) =>
              onCrmStatusChange(lead.id, e.target.value as LeadCrmStatus)
            }
            className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium outline-none transition-colors focus:ring-2 focus:ring-emerald-500/40 ${crmBadgeStyle[crmStatus]}`}
          >
            {CRM_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-slate-900 text-slate-100">
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Title & Category */}
        <h3 className="text-lg font-semibold leading-snug text-slate-50 group-hover:text-emerald-300 transition-colors">
          {lead.name}
        </h3>
        <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-md bg-slate-800/80 px-2 py-0.5 text-xs font-medium text-slate-300">
          <Tag className="h-3 w-3 text-emerald-400" />
          {lead.category}
        </div>

        {/* Details List */}
        <div className="mt-4 space-y-2 text-sm text-slate-300">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
            <span className="leading-snug text-slate-300">{lead.address}</span>
          </div>

          <div className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 shrink-0 text-slate-500" />
            {lead.formattedPhone ? (
              <span className="font-medium text-slate-200">{lead.formattedPhone}</span>
            ) : (
              <span className="text-xs italic text-slate-500">
                Telefone não cadastrado no OpenStreetMap
              </span>
            )}
          </div>

          {lead.openingHours && (
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
              <span className="text-xs leading-snug text-slate-400">
                {lead.openingHours}
              </span>
            </div>
          )}

          {lead.website && (
            <div className="flex items-center gap-2.5">
              <Globe className="h-4 w-4 shrink-0 text-slate-500" />
              <a
                href={lead.website}
                target="_blank"
                rel="noopener noreferrer"
                className="truncate text-xs text-sky-400 underline-offset-2 hover:underline"
              >
                {lead.website.replace(/^https?:\/\/(www\.)?/, "")}
              </a>
            </div>
          )}

          {!lead.website && lead.socialUrl && (
            <div className="flex items-center gap-2.5">
              <Share2 className="h-4 w-4 shrink-0 text-amber-400" />
              <a
                href={lead.socialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="truncate text-xs text-amber-300 underline-offset-2 hover:underline"
              >
                {lead.socialUrl.replace(/^https?:\/\/(www\.)?/, "")}
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Actions Footer */}
      <div className="mt-5 flex flex-col gap-2 border-t border-slate-800/80 pt-4">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                if (crmStatus === "Novo") {
                  onCrmStatusChange(lead.id, "Contatado");
                }
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-3.5 py-2.5 text-xs font-semibold text-slate-950 transition-all hover:bg-emerald-400 active:scale-[0.99]"
            >
              <MessageCircle className="h-4 w-4" />
              Chamar no WhatsApp
            </a>
          ) : (
            <button
              type="button"
              disabled
              title="Este estabelecimento não possui telefone cadastrado no OpenStreetMap"
              className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-800/40 px-3.5 py-2.5 text-xs font-medium text-slate-500"
            >
              <MessageCircle className="h-4 w-4" />
              Sem WhatsApp
            </button>
          )}

          <button
            type="button"
            onClick={() => onOpenPromptModal(lead)}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2.5 text-xs font-semibold text-emerald-300 transition-all hover:bg-emerald-500/20 hover:text-emerald-200 active:scale-[0.99]"
          >
            <Sparkles className="h-4 w-4" />
            Gerar Prompt do Site
          </button>
        </div>

        <a
          href={lead.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:bg-slate-800 hover:text-slate-100"
        >
          <MapPin className="h-3.5 w-3.5 text-emerald-400" />
          Ver no Google Maps
          <ExternalLink className="h-3 w-3 opacity-60" />
        </a>
      </div>
    </article>
  );
}
