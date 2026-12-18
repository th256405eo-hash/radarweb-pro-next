"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Copy, Palette, Plus, Sparkles, X } from "lucide-react";
import { buildSitePrompt, getNicheStyleGuide } from "@/lib/prospecting";
import type { Lead } from "@/types/lead";

interface PromptModalProps {
  lead: Lead | null;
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

export function PromptModal({ lead, onClose }: PromptModalProps) {
  const [extraDifferentials, setExtraDifferentials] = useState("");
  const [copied, setCopied] = useState(false);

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
    () => (lead ? buildSitePrompt(lead, extraDifferentials) : ""),
    [lead, extraDifferentials]
  );

  if (!lead || !styleGuide) return null;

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
      // Fallback for restricted clipboard contexts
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prompt-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl shadow-black/60"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 bg-slate-900/95 px-6 py-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              <Sparkles className="h-3.5 w-3.5" />
              Gerador de Prompt para IA Construtora de Sites
            </div>
            <h2
              id="prompt-modal-title"
              className="mt-1 text-xl font-bold text-slate-50"
            >
              {lead.name}
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Pronto para colar no Antigravity, Lovable, Bolt ou v0 • Segmento:{" "}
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
          {/* Style suggestion pill */}
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
              <Palette className="h-4 w-4" />
              Direção Visual Detectada para o Nicho
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              <strong className="text-slate-100">Paleta:</strong> {styleGuide.palette} •{" "}
              <strong className="text-slate-100">Estilo:</strong> {styleGuide.mood}
            </p>
          </div>

          {/* Editable Differentials */}
          <div>
            <label
              htmlFor="extra-differentials"
              className="block text-sm font-semibold text-slate-200"
            >
              Diferenciais extras da empresa{" "}
              <span className="font-normal text-slate-400">
                (atualiza o prompt em tempo real)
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
              rows={3}
              value={extraDifferentials}
              onChange={(e) => setExtraDifferentials(e.target.value)}
              placeholder="Ex: Equipe premiada, atendimento 24h, entrega grátis no centro, 15 anos de experiência..."
              className="mt-2.5 w-full rounded-xl border border-slate-700 bg-slate-950/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          {/* Live Prompt Preview */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-200">
                Prompt Estruturado (Pronto para Copiar)
              </span>
              <span className="text-xs text-slate-500">
                {generatedPrompt.length} caracteres
              </span>
            </div>
            <pre className="max-h-72 overflow-y-auto whitespace-pre-wrap rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-300">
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
            className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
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
                Copiar Prompt
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
