import type {
  EnrichedBusinessInfo,
  Lead,
  LeadCrmStatus,
} from "@/types/lead";

export type DesignThemePreset =
  | "auto"
  | "dark-premium"
  | "light-editorial"
  | "vibrant-modern";

export interface PromptGeneratorOptions {
  enriched?: EnrichedBusinessInfo | null;
  extraDifferentials: string;
  menuOrServices: string;
  instagramOverride: string;
  themePreset: DesignThemePreset;
  includeHtmlBlueprint: boolean;
}

export interface NicheStyleGuide {
  nicheKey: "health" | "food" | "auto" | "beauty" | "legal" | "pet" | "general";
  schemaType: string;
  palette: string;
  colors: {
    bg: string;
    surface: string;
    primary: string;
    accent: string;
    text: string;
    twBg: string;
    twCard: string;
    twPrimaryBtn: string;
    twAccentText: string;
    twBadge: string;
  };
  typography: string;
  mood: string;
  sections: string[];
  ctaText: string;
  defaultMenuOrServices: string[];
  faqSuggestions: string[];
}

export function getNicheStyleGuide(category: string, name: string): NicheStyleGuide {
  const text = `${category} ${name}`.toLowerCase();

  if (
    text.includes("clínica") ||
    text.includes("clinica") ||
    text.includes("médic") ||
    text.includes("odont") ||
    text.includes("dentista") ||
    text.includes("saúde") ||
    text.includes("fisioterapia") ||
    text.includes("laboratório")
  ) {
    return {
      nicheKey: "health",
      schemaType: "MedicalClinic",
      palette:
        "Fundo Branco Clínico (#F8FAFC), Superfície (#FFFFFF), Primária Azul Petróleo (#0F766E), Destaque Ciano Suave (#14B8A6) e Texto Azul Marinho (#0F172A)",
      colors: {
        bg: "#F8FAFC",
        surface: "#FFFFFF",
        primary: "#0F766E",
        accent: "#14B8A6",
        text: "#0F172A",
        twBg: "bg-slate-50 text-slate-900",
        twCard: "bg-white border border-slate-200 shadow-sm",
        twPrimaryBtn: "bg-teal-700 hover:bg-teal-600 text-white",
        twAccentText: "text-teal-700",
        twBadge: "bg-teal-50 text-teal-800 border border-teal-200",
      },
      typography: "Plus Jakarta Sans (títulos) + Inter (textos e formulários)",
      mood: "Limpo, confiável, acolhedor e contemporâneo, transmitindo excelência clínica e segurança",
      sections: [
        "Hero de alta confiança com agendamento em 1 clique via WhatsApp, selo de atendimento humanizado e foto do ambiente",
        "Grid de Especialidades e Tratamentos com descrição clara e botão para tirar dúvidas",
        "Sobre a Clínica & Corpo Clínico com foco em tecnologia, acolhimento e biossegurança",
        "Convênios Atendidos, Depoimentos de Pacientes e Diferenciais de Estrutura",
        "Perguntas Frequentes (FAQ) sobre agendamentos, preparos e formas de pagamento",
        "Localização com Google Maps incorporado, horários de funcionamento e botão flutuante de WhatsApp",
      ],
      ctaText: "Agendar Consulta pelo WhatsApp",
      defaultMenuOrServices: [
        "Consultas e Avaliações Especializadas",
        "Exames e Diagnóstico Preventivo",
        "Acompanhamento Personalizado",
        "Atendimento Particular e Convênios",
      ],
      faqSuggestions: [
        "Quais convênios ou formas de pagamento são aceitos?",
        "Como faço para agendar ou remarcar minha consulta?",
        "O local possui estacionamento e acessibilidade?",
      ],
    };
  }

  if (
    text.includes("restaurante") ||
    text.includes("lanchonete") ||
    text.includes("pizzaria") ||
    text.includes("cafeteria") ||
    text.includes("padaria") ||
    text.includes("bar") ||
    text.includes("confeitaria") ||
    text.includes("sorveteria") ||
    text.includes("hamburguer")
  ) {
    return {
      nicheKey: "food",
      schemaType: "Restaurant",
      palette:
        "Fundo Carvão Quente (#11100F), Superfície (#1C1917), Primária Âmbar Dourado (#D97706), Destaque Terracota (#EA580C) e Texto Creme (#FAFAF9)",
      colors: {
        bg: "#11100F",
        surface: "#1C1917",
        primary: "#D97706",
        accent: "#F59E0B",
        text: "#FAFAF9",
        twBg: "bg-stone-950 text-stone-100",
        twCard: "bg-stone-900 border border-stone-800",
        twPrimaryBtn: "bg-amber-500 hover:bg-amber-400 text-stone-950",
        twAccentText: "text-amber-400",
        twBadge: "bg-amber-500/15 text-amber-300 border border-amber-500/30",
      },
      typography: "Playfair Display (títulos gastronômicos) + DM Sans (cardápio e leitura)",
      mood: "Apetitoso, acolhedor e editorial, com fotografia generosa dos pratos e foco em pedidos/reservas",
      sections: [
        "Hero em tela cheia com imagem de prato assinatura, horário de hoje e CTAs para Ver Cardápio e Pedir no WhatsApp",
        "Cardápio Interativo por Categorias (Entradas, Pratos Principais / Lanches, Bebidas e Sobremesas) com destaques da casa",
        "Delivery & Reservas com acesso direto ao WhatsApp e link do iFood/Cardápio Digital",
        "Nossa História, Ingredientes Selecionados e Galeria do Ambiente",
        "Avaliações de Clientes Locais + Destaque do Instagram (@)",
        "Mapa interativo do Google Maps, endereço completo, horários e botão flutuante de pedido",
      ],
      ctaText: "Ver Cardápio e Pedir no WhatsApp",
      defaultMenuOrServices: [
        "Pratos Executivos e Especiais da Casa",
        "Porções, Lanches Artesanais e Entradas",
        "Bebidas Geladas, Sucos Naturais e Drinks",
        "Sobremesas Especiais e Opções para Delivery",
      ],
      faqSuggestions: [
        "Vocês fazem delivery ou retirada no balcão?",
        "Qual é o horário de funcionamento nos fins de semana?",
        "Aceitam Pix, cartão e vale-refeição?",
      ],
    };
  }

  if (
    text.includes("oficina") ||
    text.includes("mecânica") ||
    text.includes("borracharia") ||
    text.includes("autopeças") ||
    text.includes("moto") ||
    text.includes("veículo")
  ) {
    return {
      nicheKey: "auto",
      schemaType: "AutoRepair",
      palette:
        "Fundo Grafite (#090D16), Superfície (#111827), Primária Laranja Industrial (#EA580C), Destaque Âmbar (#F97316) e Texto Gelo (#F1F5F9)",
      colors: {
        bg: "#090D16",
        surface: "#111827",
        primary: "#EA580C",
        accent: "#F97316",
        text: "#F1F5F9",
        twBg: "bg-slate-950 text-slate-100",
        twCard: "bg-slate-900 border border-slate-800",
        twPrimaryBtn: "bg-orange-600 hover:bg-orange-500 text-white",
        twAccentText: "text-orange-400",
        twBadge: "bg-orange-500/15 text-orange-300 border border-orange-500/30",
      },
      typography: "Space Grotesk (títulos técnicos fortes) + Inter (especificações e leitura)",
      mood: "Robusto, técnico, ágil e transparente, com foco em orçamento rápido e confiança mecânica",
      sections: [
        "Hero de alto contraste com promessa de diagnóstico transparente e botão imediato de orçamento no WhatsApp",
        "Grid de Serviços Automotivos (Revisão Preventiva, Freios, Suspensão, Injeção Eletrônica, Troca de Óleo, Alinhamento)",
        "Como Funciona em 3 Passos (Agendamento -> Diagnóstico Transparente -> Entrega com Garantia)",
        "Diferenciais (Peças de procedência, equipe especializada, garantia no serviço)",
        "Depoimentos de motoristas da região e FAQ rápido",
        "Mapa com rota fácil no Google Maps, horários e contato direto para socorro/agendamento",
      ],
      ctaText: "Solicitar Orçamento no WhatsApp",
      defaultMenuOrServices: [
        "Revisão Preventiva Completa",
        "Freios, Suspensão e Embreagem",
        "Diagnóstico Computadorizado e Injeção Eletrônica",
        "Troca de Óleo, Filtros e Manutenção Geral",
      ],
      faqSuggestions: [
        "Preciso agendar horário ou atendem por ordem de chegada?",
        "Os serviços e peças possuem garantia?",
        "Posso enviar uma foto ou áudio do problema pelo WhatsApp para pré-orçamento?",
      ],
    };
  }

  if (
    text.includes("salão") ||
    text.includes("beleza") ||
    text.includes("barbearia") ||
    text.includes("estética") ||
    text.includes("cosmético")
  ) {
    return {
      nicheKey: "beauty",
      schemaType: "BeautySalon",
      palette:
        "Fundo Preto Fosco (#121214), Superfície (#1C1C20), Primária Dourado Champanhe (#C9A26B), Destaque Areia (#E5D3B3) e Texto Off-White (#FAF8F5)",
      colors: {
        bg: "#121214",
        surface: "#1C1C20",
        primary: "#C9A26B",
        accent: "#E5D3B3",
        text: "#FAF8F5",
        twBg: "bg-zinc-950 text-stone-100",
        twCard: "bg-zinc-900 border border-zinc-800",
        twPrimaryBtn: "bg-amber-300 hover:bg-amber-200 text-zinc-950",
        twAccentText: "text-amber-300",
        twBadge: "bg-amber-300/15 text-amber-200 border border-amber-300/30",
      },
      typography: "Cormorant Garamond (títulos editoriais sofisticados) + Montserrat (interface)",
      mood: "Sofisticado, editorial e acolhedor, valorizando autoestima, estética e experiência premium",
      sections: [
        "Hero elegante com agendamento de horário em 1 clique no WhatsApp",
        "Menu de Serviços (Cabelos, Coloração/Mechas, Estética, Unhas/Barba) com descrição e CTA individual",
        "Galeria de Transformações e Resultados Reais conectada ao Instagram",
        "Sobre o Espaço, Produtos Utilizados e Equipe",
        "Depoimentos de Clientes e Dúvidas Frequentes",
        "Horários, mapa interativo e botão flutuante para agendar horário",
      ],
      ctaText: "Agendar Meu Horário",
      defaultMenuOrServices: [
        "Cortes Modernos e Finalização",
        "Coloração, Mechas e Tratamentos Capilares",
        "Design de Sobrancelhas e Estética Facial",
        "Pacotes Especiais para Eventos e Dia a Dia",
      ],
      faqSuggestions: [
        "Como faço para reservar meu horário?",
        "Trabalham com produtos profissionais para todos os tipos de cabelo?",
        "Aceitam cartão e Pix?",
      ],
    };
  }

  if (
    text.includes("advocacia") ||
    text.includes("advogado") ||
    text.includes("cartório") ||
    text.includes("contabilidade") ||
    text.includes("imobiliária")
  ) {
    return {
      nicheKey: "legal",
      schemaType: "LegalService",
      palette:
        "Fundo Azul Marinho Profundo (#0B132B), Superfície (#131F3D), Primária Dourado Sóbrio (#C59D5F), Destaque Gelo (#E2E8F0) e Texto Branco Suave (#F8FAFC)",
      colors: {
        bg: "#0B132B",
        surface: "#131F3D",
        primary: "#C59D5F",
        accent: "#E2C28B",
        text: "#F8FAFC",
        twBg: "bg-slate-950 text-slate-100",
        twCard: "bg-slate-900/90 border border-slate-800",
        twPrimaryBtn: "bg-amber-500 hover:bg-amber-400 text-slate-950",
        twAccentText: "text-amber-400",
        twBadge: "bg-amber-500/15 text-amber-300 border border-amber-500/30",
      },
      typography: "Libre Baskerville (títulos institucionais) + Inter (leitura clara e formal)",
      mood: "Sóbrio, autoritativo, ético e consultivo, transmitindo segurança e credibilidade",
      sections: [
        "Hero institucional com posicionamento claro e botão de atendimento consultivo",
        "Áreas de Atuação organizadas em cards objetivos com foco em soluções",
        "Sobre o Escritório, Trajetória, Ética e Atendimento Personalizado",
        "Como Funciona o Primeiro Atendimento (Presencial ou Online)",
        "Perguntas Frequentes (FAQ) educativas para potenciais clientes",
        "Endereço completo com Google Maps, horários e canais de contato direto",
      ],
      ctaText: "Falar com um Especialista",
      defaultMenuOrServices: [
        "Consultoria e Orientação Especializada",
        "Atendimento Presencial e Online",
        "Análise Documental e Preventiva",
        "Acompanhamento Completo de Demandas",
      ],
      faqSuggestions: [
        "O atendimento pode ser feito tanto presencialmente quanto online?",
        "Como agendar uma consulta inicial?",
        "Quais documentos devo levar no primeiro contato?",
      ],
    };
  }

  if (text.includes("pet") || text.includes("veterin") || text.includes("animal")) {
    return {
      nicheKey: "pet",
      schemaType: "PetStore",
      palette:
        "Fundo Claro Suave (#F8FAFC), Superfície (#FFFFFF), Primária Verde Esmeralda (#059669), Destaque Laranja Vibrante (#F97316) e Texto Slate (#0F172A)",
      colors: {
        bg: "#F8FAFC",
        surface: "#FFFFFF",
        primary: "#059669",
        accent: "#F97316",
        text: "#0F172A",
        twBg: "bg-slate-50 text-slate-900",
        twCard: "bg-white border border-slate-200 shadow-sm",
        twPrimaryBtn: "bg-emerald-600 hover:bg-emerald-500 text-white",
        twAccentText: "text-emerald-600",
        twBadge: "bg-emerald-50 text-emerald-700 border border-emerald-200",
      },
      typography: "Outfit (títulos amigáveis) + Inter (textos claros)",
      mood: "Alegre, carinhoso, limpo e confiável para tutores que buscam o melhor para seus pets",
      sections: [
        "Hero acolhedor com agendamento rápido de banho, tosa ou consulta pelo WhatsApp",
        "Serviços e Produtos (Banho e Tosa, Rações Premium, Acessórios, Cuidados Veterinários)",
        "Diferenciais de Cuidado, Higiene e Carinho com os Pets",
        "Depoimentos de Tutores da Cidade e Fotos no Instagram",
        "FAQ sobre táxi-pet, agendamentos e entregas",
        "Mapa, horários e botão flutuante de WhatsApp",
      ],
      ctaText: "Agendar pelo WhatsApp",
      defaultMenuOrServices: [
        "Banho e Tosa com Produtos Hipoalergênicos",
        "Rações Super Premium e Petiscos",
        "Acessórios, Brinquedos e Higiene Pet",
        "Atendimento e Orientação Especializada",
      ],
      faqSuggestions: [
        "Vocês oferecem serviço de busca e entrega (Táxi Pet)?",
        "Precisa agendar o banho e tosa com antecedência?",
        "Entregam ração em domicílio?",
      ],
    };
  }

  return {
    nicheKey: "general",
    schemaType: "LocalBusiness",
    palette:
      "Fundo Slate Profundo (#0F172A), Superfície (#1E293B), Primária Verde Esmeralda (#10B981), Destaque Ciano (#38BDF8) e Texto Claro (#F8FAFC)",
    colors: {
      bg: "#0F172A",
      surface: "#1E293B",
      primary: "#10B981",
      accent: "#38BDF8",
      text: "#F8FAFC",
      twBg: "bg-slate-950 text-slate-100",
      twCard: "bg-slate-900 border border-slate-800",
      twPrimaryBtn: "bg-emerald-500 hover:bg-emerald-400 text-slate-950",
      twAccentText: "text-emerald-400",
      twBadge: "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30",
    },
    typography: "Plus Jakarta Sans (títulos) + Inter (textos)",
    mood: "Moderno, profissional, responsivo e focado em gerar contatos locais no WhatsApp",
    sections: [
      "Hero direto ao ponto com proposta de valor local e CTA de WhatsApp",
      "Catálogo de Principais Produtos / Serviços em cards limpos",
      "Sobre a Empresa, Tradição Local e Diferenciais de Atendimento",
      "Prova Social com Depoimentos de Clientes da Região",
      "FAQ com dúvidas comuns dos clientes",
      "Localização com Google Maps incorporado, horários e botão flutuante de WhatsApp",
    ],
    ctaText: "Falar no WhatsApp Agora",
    defaultMenuOrServices: [
      "Atendimento Personalizado na Região",
      "Principais Produtos e Soluções do Segmento",
      "Orçamento Rápido pelo WhatsApp",
      "Suporte e Pós-Venda Local",
    ],
    faqSuggestions: [
      "Qual o horário de atendimento?",
      "Quais formas de pagamento vocês aceitam?",
      "Como solicitar um orçamento rápido?",
    ],
  };
}

function getThemeOverrideNote(preset: DesignThemePreset, guide: NicheStyleGuide): {
  palette: string;
  twBg: string;
  twCard: string;
  twPrimaryBtn: string;
  twAccentText: string;
  twBadge: string;
} {
  if (preset === "dark-premium") {
    return {
      palette:
        "Tema Dark Premium: Fundo Preto/Slate (#09090B), Cards (#18181B), Primária Dourado/Esmeralda (#10B981 ou #D4AF37), Texto Branco (#FAFAFA)",
      twBg: "bg-zinc-950 text-zinc-100",
      twCard: "bg-zinc-900 border border-zinc-800",
      twPrimaryBtn: "bg-emerald-500 hover:bg-emerald-400 text-zinc-950",
      twAccentText: "text-emerald-400",
      twBadge: "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30",
    };
  }
  if (preset === "light-editorial") {
    return {
      palette:
        "Tema Claro Editorial: Fundo Off-White (#FAF9F6), Cards Brancos (#FFFFFF), Primária Azul Petróleo/Slate (#0F172A), Destaque Esmeralda (#059669)",
      twBg: "bg-stone-50 text-slate-900",
      twCard: "bg-white border border-stone-200 shadow-sm",
      twPrimaryBtn: "bg-slate-900 hover:bg-slate-800 text-white",
      twAccentText: "text-emerald-700",
      twBadge: "bg-emerald-50 text-emerald-800 border border-emerald-200",
    };
  }
  if (preset === "vibrant-modern") {
    return {
      palette:
        "Tema Moderno Vibrante: Fundo Slate Escuro (#0B1120), Cards translúcidos (#111827), Gradiente Primário Esmeralda -> Ciano (#10B981 -> #06B6D4)",
      twBg: "bg-slate-950 text-white",
      twCard: "bg-slate-900/80 border border-cyan-500/20",
      twPrimaryBtn:
        "bg-gradient-to-r from-emerald-500 to-cyan-500 hover:opacity-95 text-slate-950",
      twAccentText: "text-cyan-400",
      twBadge: "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30",
    };
  }
  return {
    palette: guide.palette,
    twBg: guide.colors.twBg,
    twCard: guide.colors.twCard,
    twPrimaryBtn: guide.colors.twPrimaryBtn,
    twAccentText: guide.colors.twAccentText,
    twBadge: guide.colors.twBadge,
  };
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildHtmlDesignBlueprint(params: {
  lead: Lead;
  guide: NicheStyleGuide;
  theme: ReturnType<typeof getThemeOverrideNote>;
  address: string;
  phone: string;
  whatsappHref: string;
  instagram?: string;
  openingHours: string;
  menuItems: string[];
}): string {
  const {
    lead,
    guide,
    theme,
    address,
    phone,
    whatsappHref,
    instagram,
    openingHours,
    menuItems,
  } = params;

  const safeName = escapeHtmlAttr(lead.name);
  const safeCity = escapeHtmlAttr(lead.city || "sua cidade");
  const safeCategory = escapeHtmlAttr(lead.category);
  const safeAddress = escapeHtmlAttr(address);
  const safePhone = escapeHtmlAttr(phone);
  const safeHours = escapeHtmlAttr(openingHours);
  const isFood = guide.nicheKey === "food";
  const sectionTitle = isFood
    ? "Destaques do Nosso Cardápio"
    : "Nossos Principais Serviços";

  const cardsHtml = menuItems
    .slice(0, 6)
    .map((item, idx) => {
      const safeItem = escapeHtmlAttr(item);
      const itemWaText = encodeURIComponent(
        `Olá ${lead.name}! Vim pelo site e gostaria de mais informações sobre: ${item}`
      );
      return `        <article class="group flex flex-col justify-between rounded-2xl p-6 ${theme.twCard} transition duration-300 hover:-translate-y-1 hover:shadow-xl">
          <div>
            <span class="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${theme.twBadge}">0${idx + 1} • Destaque</span>
            <h3 class="mt-3 text-lg font-bold leading-snug">${safeItem}</h3>
            <p class="mt-2 text-sm leading-relaxed opacity-80">Atendimento especializado em ${safeCity} com foco em qualidade superior, agilidade e transparência do início ao fim.</p>
          </div>
          <a href="${whatsappHref}?text=${itemWaText}" target="_blank" rel="noopener noreferrer" class="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide ${theme.twAccentText} hover:underline">
            ${isFood ? "Pedir pelo WhatsApp" : "Solicitar no WhatsApp"} →
          </a>
        </article>`;
    })
    .join("\n");

  const faqHtml = guide.faqSuggestions
    .map(
      (q) => `      <details class="group rounded-2xl p-5 ${theme.twCard}">
        <summary class="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold">
          <span>${escapeHtmlAttr(q)}</span>
          <span class="transition-transform group-open:rotate-45 ${theme.twAccentText}">+</span>
        </summary>
        <p class="mt-3 text-sm leading-relaxed opacity-80">
          Entre em contato diretamente pelo nosso WhatsApp (${safePhone}) ou visite nossa unidade em ${safeAddress} para atendimento imediato.
        </p>
      </details>`
    )
    .join("\n");

  const instagramLinkHtml = instagram
    ? `\n            <a href="${escapeHtmlAttr(instagram)}" target="_blank" rel="noopener noreferrer" class="underline ${theme.twAccentText}">Instagram Oficial</a>`
    : "";

  return `\`\`\`html
<!-- ====================================================================== -->
<!-- BLUEPRINT VISUAL DE REFERÊNCIA (HTML5 + Tailwind CSS) — ${safeName}     -->
<!-- ====================================================================== -->
<style>
  :root {
    --brand-bg: ${guide.colors.bg};
    --brand-surface: ${guide.colors.surface};
    --brand-primary: ${guide.colors.primary};
    --brand-accent: ${guide.colors.accent};
    --brand-text: ${guide.colors.text};
  }
</style>

<div class="min-h-screen ${theme.twBg} font-sans antialiased selection:bg-emerald-500/30">
  <!-- 1. Navbar Fixa com Glassmorphism -->
  <header class="sticky top-0 z-40 border-b border-current/10 backdrop-blur-lg">
    <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
      <a href="#" class="flex items-center gap-2 text-xl font-extrabold tracking-tight">
        <span class="inline-block h-3 w-3 rounded-full bg-current ${theme.twAccentText}"></span>
        ${safeName}
      </a>
      <nav class="hidden items-center gap-7 text-sm font-medium md:flex">
        <a href="#servicos" class="opacity-80 transition hover:opacity-100">${isFood ? "Cardápio" : "Serviços"}</a>
        <a href="#sobre" class="opacity-80 transition hover:opacity-100">Sobre Nós</a>
        <a href="#depoimentos" class="opacity-80 transition hover:opacity-100">Avaliações</a>
        <a href="#faq" class="opacity-80 transition hover:opacity-100">Dúvidas</a>
        <a href="#localizacao" class="opacity-80 transition hover:opacity-100">Localização</a>
      </nav>
      <a href="${whatsappHref}" target="_blank" rel="noopener noreferrer" class="rounded-full px-5 py-2.5 text-sm font-bold shadow-lg transition ${theme.twPrimaryBtn}">
        Falar no WhatsApp
      </a>
    </div>
  </header>

  <!-- 2. Hero de Alta Conversão (Above the Fold) -->
  <section class="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-12 md:py-24">
    <div class="md:col-span-7">
      <span class="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold tracking-wide ${theme.twBadge}">
        ★ ${safeCategory} em ${safeCity}
      </span>
      <h1 class="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
        ${safeName}: excelência em ${safeCategory.toLowerCase()} para quem busca o melhor em ${safeCity}
      </h1>
      <p class="mt-5 max-w-xl text-base leading-relaxed opacity-80 sm:text-lg">
        Atendimento próximo, padrão elevado de qualidade e contato direto no WhatsApp para tirar dúvidas, ${isFood ? "fazer seu pedido ou reservar sua mesa" : "solicitar orçamento ou agendar seu horário"} sem burocracia.
      </p>
      <div class="mt-8 flex flex-wrap gap-3.5">
        <a href="${whatsappHref}" target="_blank" rel="noopener noreferrer" class="rounded-xl px-7 py-4 text-sm font-bold shadow-xl transition ${theme.twPrimaryBtn}">
          ${escapeHtmlAttr(guide.ctaText)}
        </a>
        <a href="#servicos" class="rounded-xl border border-current/20 px-6 py-4 text-sm font-semibold transition hover:bg-current/5">
          ${isFood ? "Explorar Cardápio" : "Conhecer Serviços"}
        </a>
      </div>
      <!-- Micro Prova Social -->
      <div class="mt-8 flex flex-wrap items-center gap-6 border-t border-current/10 pt-6 text-xs opacity-80">
        <div><strong class="block text-base font-extrabold ${theme.twAccentText}">100% Local</strong>Atendimento em ${safeCity}</div>
        <div><strong class="block text-base font-extrabold ${theme.twAccentText}">Resposta Rápida</strong>Direto no WhatsApp</div>
        <div><strong class="block text-base font-extrabold ${theme.twAccentText}">Fácil Acesso</strong>Localização central</div>
      </div>
    </div>

    <!-- Card Visual / Fotografia Editorial -->
    <div class="md:col-span-5">
      <div class="relative aspect-[4/5] overflow-hidden rounded-3xl p-6 flex flex-col justify-end ${theme.twCard}">
        <!-- Substituir por foto real ou imagem de alta resolução do nicho com overlay gradiente -->
        <div class="rounded-2xl border border-current/10 bg-black/40 p-5 backdrop-blur-md">
          <p class="text-[11px] font-bold uppercase tracking-widest ${theme.twAccentText}">Visite Nossa Unidade</p>
          <p class="mt-1.5 text-base font-bold leading-snug">${safeAddress}</p>
          <p class="mt-1 text-xs opacity-80">${safeHours}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 3. Faixa de Diferenciais Rápidos -->
  <section class="border-y border-current/10 py-10">
    <div class="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 md:grid-cols-4">
      <div><h3 class="text-sm font-bold">Qualidade Comprovada</h3><p class="mt-1 text-xs opacity-75">Cuidado em cada detalhe do atendimento.</p></div>
      <div><h3 class="text-sm font-bold">Atendimento Ágil</h3><p class="mt-1 text-xs opacity-75">Agendamento e orçamento direto no WhatsApp.</p></div>
      <div><h3 class="text-sm font-bold">Pagamento Facilitado</h3><p class="mt-1 text-xs opacity-75">Pix, cartões de crédito e débito.</p></div>
      <div><h3 class="text-sm font-bold">Referência Local</h3><p class="mt-1 text-xs opacity-75">Reconhecida por clientes de ${safeCity}.</p></div>
    </div>
  </section>

  <!-- 4. ${sectionTitle} -->
  <section id="servicos" class="mx-auto max-w-6xl px-6 py-20">
    <div class="flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div class="max-w-2xl">
        <span class="text-xs font-bold uppercase tracking-widest ${theme.twAccentText}">${isFood ? "Sabor & Qualidade" : "Soluções Completas"}</span>
        <h2 class="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">${sectionTitle}</h2>
        <p class="mt-2 text-sm opacity-75">Conheça nossas principais opções pensadas para superar suas expectativas.</p>
      </div>
      <a href="${whatsappHref}" target="_blank" rel="noopener noreferrer" class="text-sm font-bold ${theme.twAccentText} hover:underline">
        Falar com a equipe →
      </a>
    </div>
    <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
${cardsHtml}
    </div>
  </section>

  <!-- 5. Depoimentos de Clientes Locais -->
  <section id="depoimentos" class="mx-auto max-w-6xl px-6 py-16">
    <h2 class="text-center text-3xl font-extrabold tracking-tight">O que nossos clientes em ${safeCity} dizem</h2>
    <div class="mt-10 grid gap-6 md:grid-cols-3">
      <blockquote class="rounded-2xl p-6 ${theme.twCard}">
        <p class="text-sm ${theme.twAccentText}">★★★★★</p>
        <p class="mt-3 text-sm leading-relaxed opacity-85">"Atendimento impecável desde o primeiro contato no WhatsApp. Recomendo de olhos fechados para todo mundo em ${safeCity}!"</p>
        <footer class="mt-4 text-xs font-bold opacity-70">— Cliente Verificado • ${safeCity}</footer>
      </blockquote>
      <blockquote class="rounded-2xl p-6 ${theme.twCard}">
        <p class="text-sm ${theme.twAccentText}">★★★★★</p>
        <p class="mt-3 text-sm leading-relaxed opacity-85">"Excelente estrutura, equipe super atenciosa e ótimo custo-benefício. Voltarei com certeza."</p>
        <footer class="mt-4 text-xs font-bold opacity-70">— Cliente Local • ${safeCity}</footer>
      </blockquote>
      <blockquote class="rounded-2xl p-6 ${theme.twCard}">
        <p class="text-sm ${theme.twAccentText}">★★★★★</p>
        <p class="mt-3 text-sm leading-relaxed opacity-85">"Qualidade diferenciada na região. Fácil de chegar e atendimento muito ágil."</p>
        <footer class="mt-4 text-xs font-bold opacity-70">— Cliente Recorrente • ${safeCity}</footer>
      </blockquote>
    </div>
  </section>

  <!-- 6. Perguntas Frequentes (FAQ Acordeão) -->
  <section id="faq" class="mx-auto max-w-4xl px-6 py-16">
    <h2 class="text-center text-3xl font-extrabold tracking-tight">Perguntas Frequentes</h2>
    <div class="mt-8 space-y-3">
${faqHtml}
    </div>
  </section>

  <!-- 7. Localização + Google Maps Incorporado + Contato -->
  <section id="localizacao" class="mx-auto max-w-6xl px-6 py-20">
    <div class="grid gap-8 rounded-3xl p-8 ${theme.twCard} lg:grid-cols-12">
      <div class="space-y-4 lg:col-span-5">
        <span class="text-xs font-bold uppercase tracking-widest ${theme.twAccentText}">Onde Estamos</span>
        <h2 class="text-3xl font-extrabold">Visite a ${safeName}</h2>
        <p class="text-sm leading-relaxed opacity-80"><strong>Endereço:</strong> ${safeAddress}</p>
        <p class="text-sm leading-relaxed opacity-80"><strong>Telefone / WhatsApp:</strong> ${safePhone}</p>
        <p class="text-sm leading-relaxed opacity-80"><strong>Horário:</strong> ${safeHours}</p>
        <div class="flex flex-wrap gap-4 pt-2 text-sm font-bold">
          <a href="${lead.googleMapsUrl}" target="_blank" rel="noopener noreferrer" class="underline ${theme.twAccentText}">Traçar Rota no Google Maps</a>${instagramLinkHtml}
        </div>
        <div class="pt-4">
          <a href="${whatsappHref}" target="_blank" rel="noopener noreferrer" class="inline-flex w-full items-center justify-center rounded-xl px-6 py-3.5 text-sm font-bold shadow-lg transition ${theme.twPrimaryBtn}">
            ${escapeHtmlAttr(guide.ctaText)}
          </a>
        </div>
      </div>
      <div class="lg:col-span-7">
        <iframe
          title="Mapa de localização ${safeName}"
          src="https://maps.google.com/maps?q=${lead.lat},${lead.lon}&z=16&output=embed"
          class="h-80 w-full rounded-2xl border-0 lg:h-full lg:min-h-[340px]"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  </section>

  <!-- 8. Footer Profissional -->
  <footer class="border-t border-current/10 py-10 text-center text-xs opacity-70">
    <p class="font-bold">${safeName} — ${safeCategory} em ${safeCity}</p>
    <p class="mt-1">${safeAddress} • ${safePhone}</p>
    <p class="mt-3">© 2026 ${safeName}. Todos os direitos reservados.</p>
  </footer>

  <!-- 9. Botão Flutuante de WhatsApp -->
  <a href="${whatsappHref}" target="_blank" rel="noopener noreferrer" aria-label="Chamar no WhatsApp" class="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold shadow-2xl transition hover:scale-105 ${theme.twPrimaryBtn}">
    💬 Falar no WhatsApp
  </a>
</div>
\`\`\``;
}

export function buildWhatsAppMessage(lead: Lead): string {
  const statusPitch =
    lead.websiteStatus === "social_only"
      ? `Vi que a ${lead.name} já marca presença nas redes sociais, mas ainda não possui um site próprio profissional no Google.`
      : `Notei no mapa que a ${lead.name} ainda não conta com um site próprio profissional para aparecer nas buscas do Google.`;

  return [
    `Olá, equipe da ${lead.name}! Tudo bem?`,
    ``,
    `${statusPitch} Hoje muitos clientes pesquisam por "${lead.category.toLowerCase()}" na região (${lead.city || "sua cidade"}) antes de escolher onde comprar ou agendar.`,
    ``,
    `Eu desenvolvo sites rápidos, modernos e otimizados para o Google e WhatsApp focados em negócios locais. Posso te enviar gratuitamente uma prévia de como ficaria o site da ${lead.name}, sem compromisso?`,
  ].join("\n");
}

export function buildWhatsAppUrl(lead: Lead): string | null {
  if (!lead.whatsappDigits) return null;
  const text = encodeURIComponent(buildWhatsAppMessage(lead));
  return `https://wa.me/${lead.whatsappDigits}?text=${text}`;
}

export function buildSitePrompt(
  lead: Lead,
  options: PromptGeneratorOptions | string
): string {
  const normalizedOptions: PromptGeneratorOptions =
    typeof options === "string"
      ? {
          enriched: null,
          extraDifferentials: options,
          menuOrServices: "",
          instagramOverride: "",
          themePreset: "auto",
          includeHtmlBlueprint: true,
        }
      : options;

  const {
    enriched,
    extraDifferentials,
    menuOrServices,
    instagramOverride,
    themePreset,
    includeHtmlBlueprint,
  } = normalizedOptions;

  const guide = getNicheStyleGuide(lead.category, lead.name);
  const theme = getThemeOverrideNote(themePreset, guide);
  const isFood = guide.nicheKey === "food";
  const cityLabel = lead.city || "sua cidade";

  const effectiveAddress = enriched?.fullAddress || lead.address;
  const effectivePhone =
    lead.formattedPhone ||
    lead.phone ||
    enriched?.discoveredPhone ||
    "Inserir número de WhatsApp comercial";
  const effectiveHours =
    lead.openingHours ||
    enriched?.openingHours ||
    enriched?.discoveredHours ||
    "Segunda a Sexta das 08h às 18h, Sábado das 08h às 12h (confirmar com o proprietário)";
  const effectiveInstagram =
    instagramOverride.trim() || lead.instagram || enriched?.instagram;
  const effectiveFacebook = lead.facebook || enriched?.facebook;
  const whatsappHref = lead.whatsappDigits
    ? `https://wa.me/${lead.whatsappDigits}`
    : "https://wa.me/5500000000000";

  const parsedMenuLines = menuOrServices
    .split(/\n|,/)
    .map((s) => s.replace(/^[-•*]\s*/, "").trim())
    .filter(Boolean);
  const effectiveMenuItems =
    parsedMenuLines.length > 0
      ? parsedMenuLines
      : enriched?.menuHighlights && enriched.menuHighlights.length > 0
        ? [...enriched.menuHighlights, ...guide.defaultMenuOrServices].slice(0, 6)
        : guide.defaultMenuOrServices;

  const sameAsLinks = [
    effectiveInstagram,
    effectiveFacebook,
    enriched?.tiktok,
    enriched?.ifoodUrl,
  ].filter(Boolean) as string[];

  const jsonLd = JSON.stringify(
    {
      "@context": "https://schema.org",
      "@type": guide.schemaType,
      name: lead.name,
      description:
        enriched?.description ||
        `${lead.name} — ${lead.category} em ${cityLabel}. Atendimento local e contato direto pelo WhatsApp.`,
      telephone: effectivePhone,
      address: {
        "@type": "PostalAddress",
        streetAddress: effectiveAddress,
        addressLocality: cityLabel,
        postalCode: enriched?.postcode || undefined,
        addressCountry: "BR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: lead.lat,
        longitude: lead.lon,
      },
      openingHours: effectiveHours,
      sameAs: sameAsLinks.length > 0 ? sameAsLinks : undefined,
    },
    null,
    2
  );

  const lines: string[] = [
    `# BRIEFING MASTER DE CRIAÇÃO DE SITE PROFISSIONAL — ${lead.name.toUpperCase()}`,
    ``,
    `Atue como um **Diretor de Arte, Designer UI/UX Sênior, Copywriter de Conversão Local e Engenheiro Front-end Sênior** (especialista em Next.js / React / Tailwind CSS e HTML5 semântico).`,
    `Sua missão é projetar e codificar do zero um **site institucional e comercial de nível de agência**, ultra rápido, visualmente memorável, 100% responsivo (mobile-first) e altamente focado em gerar contatos reais no WhatsApp e visitas presenciais para o estabelecimento abaixo.`,
    ``,
    `---`,
    ``,
    `## 1. ESTRATÉGIA COMERCIAL, PÚBLICO-ALVO (ICP) E POSICIONAMENTO`,
    `- **Objetivo Principal do Site:** Converter visitantes vindos do Google Search, Google Maps e Instagram em **mensagens qualificadas no WhatsApp**, ligações, pedidos ou visitas à loja física.`,
    `- **Perfil do Cliente Ideal (ICP):** Moradores e visitantes de **${cityLabel}** e região que pesquisam no celular por *"${lead.category.toLowerCase()} perto de mim"* ou *"${lead.category.toLowerCase()} em ${cityLabel}"* e tomam decisão em menos de 15 segundos com base em confiança visual, clareza de oferta, endereço fácil e contato rápido.`,
    `- **Gatilhos de Conversão Obrigatórios:**`,
    `  1. **Clareza Imediata (Above the Fold):** deixar óbvio nos primeiros 3 segundos o que a empresa faz, onde fica e como chamar no WhatsApp.`,
    `  2. **Autoridade Local:** destacar a presença em ${cityLabel}, endereço verificável com Google Maps incorporado e avaliações de clientes.`,
    `  3. **Fricção Zero:** todo serviço/item deve ter um CTA direto que abre o WhatsApp já com uma mensagem contextualizada.`,
    ``,
    `### Sugestões de Headlines & Subheadlines de Alta Conversão (use ou refine no Hero)`,
    `- **Opção 1 (Autoridade Local):** *"${lead.name}: referência em ${lead.category.toLowerCase()} em ${cityLabel}"* — Subheadline: *"Qualidade comprovada, atendimento próximo e facilidade para ${isFood ? "pedir ou reservar" : "agendar ou solicitar orçamento"} direto pelo WhatsApp."*`,
    `- **Opção 2 (Benefício Direto):** *"O padrão de ${lead.category.toLowerCase()} que você procura em ${cityLabel}, agora a um clique no WhatsApp"* — Subheadline: *"Estrutura acolhedora, equipe dedicada e localização privilegiada em ${effectiveAddress}."*`,
    `- **Opção 3 (Conversão Rápida):** *"${lead.name} — ${isFood ? "Sabor, frescor e entrega rápida" : "Confiança, agilidade e excelência"} em ${cityLabel}"* — Subheadline: *"Fale diretamente com nossa equipe agora mesmo e descubra por que somos a escolha preferida da região."*`,
    ``,
    `---`,
    ``,
    `## 2. DOSSIÊ COMPLETO DO ESTABELECIMENTO (DADOS REAIS PESQUISADOS)`,
    `> **Regra Crítica:** Utilize EXATAMENTE os dados reais abaixo. Nunca substitua por telefones, endereços ou nomes fictícios.`,
    ``,
    `- **Nome Oficial:** ${lead.name}`,
    `- **Segmento / Nicho:** ${lead.category}${enriched?.cuisine ? ` (${enriched.cuisine})` : ""}`,
    `- **Cidade / Região:** ${cityLabel}`,
    `- **Endereço Completo:** ${effectiveAddress}`,
    `- **Bairro / CEP:** ${enriched?.neighborhood || lead.suburb || "Centro / Região"} ${enriched?.postcode ? `• CEP ${enriched.postcode}` : ""}`,
    `- **Coordenadas Exatas:** \`${lead.lat.toFixed(6)}, ${lead.lon.toFixed(6)}\``,
    `- **Link Google Maps (Traçar Rota):** ${lead.googleMapsUrl}`,
    `- **Iframe Embed do Google Maps:** \`https://maps.google.com/maps?q=${lead.lat},${lead.lon}&z=16&output=embed\``,
    `- **Telefone / WhatsApp:** ${effectivePhone}`,
    `- **Link Direto WhatsApp:** \`${whatsappHref}\``,
    `- **Horário de Funcionamento:** ${effectiveHours}`,
  ];

  if (enriched?.nearbyLandmarks && enriched.nearbyLandmarks.length > 0) {
    lines.push(
      `- **Pontos de Referência Próximos (usar na seção de Localização):** Próximo a ${enriched.nearbyLandmarks.join(", ")}`
    );
  }
  if (enriched?.discoveredRating) {
    lines.push(
      `- **Avaliação Pública Encontrada:** ${enriched.discoveredRating} (destacar como prova social)`
    );
  }
  if (enriched?.email) {
    lines.push(`- **E-mail Comercial:** ${enriched.email}`);
  }
  if (effectiveInstagram) {
    lines.push(
      `- **Instagram Oficial:** ${effectiveInstagram}${enriched?.instagramHandle ? ` (${enriched.instagramHandle})` : ""}`
    );
  }
  if (effectiveFacebook) {
    lines.push(`- **Facebook:** ${effectiveFacebook}`);
  }
  if (enriched?.tiktok) {
    lines.push(`- **TikTok:** ${enriched.tiktok}`);
  }
  if (enriched?.ifoodUrl) {
    lines.push(`- **iFood / Delivery:** ${enriched.ifoodUrl}`);
  }
  if (enriched?.menuUrl && enriched.menuUrl !== enriched.ifoodUrl) {
    lines.push(`- **Cardápio / Menu Digital Encontrado:** ${enriched.menuUrl}`);
  }
  if (enriched?.description) {
    lines.push(`- **Descrição Oficial Registrada:** ${enriched.description}`);
  }
  if (enriched?.amenities && enriched.amenities.length > 0) {
    lines.push(`- **Comodidades & Estrutura Confirmadas:** ${enriched.amenities.join(", ")}`);
  }
  if (enriched?.paymentMethods && enriched.paymentMethods.length > 0) {
    lines.push(`- **Formas de Pagamento Confirmadas:** ${enriched.paymentMethods.join(", ")}`);
  }

  if (enriched?.webHighlights && enriched.webHighlights.length > 0) {
    lines.push(``);
    lines.push(`### Informações e Menções Reais Encontradas na Pesquisa Web`);
    for (const hit of enriched.webHighlights.slice(0, 4)) {
      if (hit.snippet) {
        lines.push(`- **${hit.title}** (${hit.url}): ${hit.snippet}`);
      }
    }
  }

  lines.push(
    ``,
    `---`,
    ``,
    `## 3. ${isFood ? "CARDÁPIO, PRODUTOS E CATEGORIAS EM DESTAQUE" : "CATÁLOGO DE SERVIÇOS, SOLUÇÕES E OFERTAS"}`,
    `Estruture uma seção interativa com categorias/filtros claros e cards detalhados para os seguintes itens (cada card deve ter título, descrição persuasiva de 2 linhas, selo de destaque e botão *"${isFood ? "Pedir no WhatsApp" : "Consultar no WhatsApp"}"* com mensagem pré-preenchida citando o item):`,
    ...effectiveMenuItems.map((item, idx) => `${idx + 1}. **${item}**`),
    ...(enriched?.ifoodUrl
      ? [
          ``,
          `- Destaque também um botão secundário **"Pedir pelo iFood"** apontando para: ${enriched.ifoodUrl}`,
        ]
      : []),
    ...(enriched?.menuUrl && enriched.menuUrl !== enriched.ifoodUrl
      ? [`- Inclua botão **"Ver Cardápio Digital Completo"** apontando para: ${enriched.menuUrl}`]
      : [])
  );

  if (extraDifferentials.trim()) {
    lines.push(
      ``,
      `### Diferenciais Exclusivos Informados pelo Cliente (Destaque Obrigatório)`,
      extraDifferentials.trim()
    );
  }

  lines.push(
    ``,
    `---`,
    ``,
    `## 4. DESIGN SYSTEM COMPLETO, TIPOGRAFIA, FOTOGRAFIA E MOTION`,
    `- **Atmosfera / Direção Criativa:** ${guide.mood}`,
    `- **Paleta de Cores Oficial:** ${theme.palette}`,
    `- **Tokens CSS Recomendados:**`,
    `  - \`--bg: ${guide.colors.bg}\` | \`--surface: ${guide.colors.surface}\` | \`--primary: ${guide.colors.primary}\` | \`--accent: ${guide.colors.accent}\` | \`--text: ${guide.colors.text}\``,
    `- **Tipografia (Google Fonts):** ${guide.typography}`,
    `  - **H1 Display:** \`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]\``,
    `  - **H2 Seções:** \`text-3xl sm:text-4xl font-extrabold tracking-tight\``,
    `  - **Body:** \`text-base leading-relaxed\` com excelente contraste (WCAG AA mínimo 4.5:1).`,
    `- **Direção de Fotografia e Mídia:**`,
    `  - Utilize imagens de altíssima qualidade, coerentes com o nicho *"${lead.category}"* (fotos reais do ambiente, equipe ou produtos; se usar banco de imagens temporário, use Unsplash em alta resolução com proporção travada \`aspect-[4/3]\` ou \`aspect-[4/5]\` e \`object-cover\`, nunca imagens distorcidas ou genéricas de banco corporativo artificial).`,
    `- **Micro-interações e Motion:**`,
    `  - Transições suaves (\`transition-all duration-300 ease-out\`), elevação leve nos cards ao passar o mouse (\`hover:-translate-y-1\`), menu mobile animado, acordeão suave no FAQ e botão flutuante de WhatsApp com sombra de destaque.`,
    ``,
    `---`,
    ``,
    `## 5. ARQUITETURA DETALHADA DAS 10 SEÇÕES DA PÁGINA`,
    `Construa a página seguindo esta jornada completa de persuasão:`,
    `1. **Navbar Fixa (Sticky Glassmorphism):** Logo tipográfico de **${lead.name}**, menu âncora (*${isFood ? "Cardápio" : "Serviços"}, Sobre, Avaliações, Dúvidas, Localização*), botão CTA primário de WhatsApp e menu hambúrguer responsivo no mobile.`,
    `2. **Hero Above-the-Fold (2 Colunas):** Badge local (*"${lead.category} em ${cityLabel}"*), Headline de alto impacto, Subheadline clara, botão primário (**"${guide.ctaText}"**), botão secundário (*"Ver ${isFood ? "Cardápio" : "Serviços"}"*), micro-barra de credibilidade com 3 selos e card visual/foto principal com endereço e horário.`,
    `3. **Faixa de Diferenciais Rápidos (4 Pilares):** Grid horizontal com ícones Lucide destacando atendimento ágil, qualidade, formas de pagamento (Pix/Cartão) e localização estratégica.`,
    `4. **${isFood ? "Cardápio Interativo por Categorias" : "Catálogo Detalhado de Serviços"}:** Abas de filtro + grid responsivo de cards com descrição real e CTA direto no WhatsApp por item.`,
    `5. **Experiência / Como Funciona em 3 Passos + Galeria Visual:** Explique em 3 etapas simples como o cliente é atendido (1. Contato rápido no WhatsApp → 2. ${isFood ? "Preparo fresco / Pedido confirmado" : "Avaliação ou orçamento transparente"} → 3. ${isFood ? "Entrega rápida ou retirada" : "Execução com qualidade e garantia"}) e exiba uma galeria moderna com link para o Instagram.`,
    `6. **Sobre a ${lead.name} & Estrutura Local:** Conte uma história autêntica valorizando o atendimento humano em ${cityLabel}, compromisso com qualidade e diferenciais físicos da unidade.`,
    `7. **Prova Social & Avaliações 5 Estrelas:** 3 a 4 depoimentos naturais e críveis de clientes de ${cityLabel} + botão *"Ver avaliações no Google Maps"*.`,
    `8. **Perguntas Frequentes (FAQ Interativo em Acordeão):** Responda de forma clara e acolhedora pelo menos 5 dúvidas reais do cliente:`,
    ...guide.faqSuggestions.map((q) => `   - ${q}`),
    `   - Onde exatamente fica localizada a ${lead.name} e como chegar pelo Google Maps?`,
    `   - Quais são os canais mais rápidos para falar com a equipe hoje?`,
    `9. **Localização Interativa & Contato Completo:** Grid 2 colunas com \`<iframe>\` do Google Maps nas coordenadas exatas (${lead.lat.toFixed(5)}, ${lead.lon.toFixed(5)}), endereço completo + CEP, horários formatados, botão *"Traçar Rota"*, redes sociais e um **mini-formulário inteligente** (Nome + Mensagem/Assunto) que ao enviar abre diretamente o WhatsApp da empresa com o texto montado.`,
    `10. **CTA Final de Fechamento + Footer Profissional + Botão Flutuante de WhatsApp:** Banner final de alto contraste convidando para contato imediato, rodapé completo em 3 colunas com links rápidos e copyright, e botão flutuante fixo de WhatsApp no canto inferior direito.`,
    ...guide.sections.map((section, idx) => `   - *Reforço do Nicho ${idx + 1}:* ${section}`)
  );

  if (includeHtmlBlueprint) {
    lines.push(
      ``,
      `---`,
      ``,
      `## 6. IDEIAS DE DESIGN EM HTML5 + TAILWIND CSS (BLUEPRINT VISUAL COMPLETO)`,
      `Utilize o blueprint HTML + Tailwind abaixo como base visual e estrutural (já preenchido com os dados reais de **${lead.name}**, paleta do nicho, cards, depoimentos, FAQ em \`<details>\`, mapa incorporado e CTA flutuante). Evolua com ícones Lucide, interatividade React/JS e fotografias de alta qualidade:`,
      ``,
      buildHtmlDesignBlueprint({
        lead,
        guide,
        theme,
        address: effectiveAddress,
        phone: effectivePhone,
        whatsappHref,
        instagram: effectiveInstagram,
        openingHours: effectiveHours,
        menuItems: effectiveMenuItems,
      })
    );
  }

  lines.push(
    ``,
    `---`,
    ``,
    `## ${includeHtmlBlueprint ? "7" : "6"}. SEO LOCAL AVANÇADO, JSON-LD PRONTO E CHECKLIST DE QUALIDADE`,
    `### Dados Estruturados JSON-LD (Inserir no \`<head>\` da página)`,
    `\`\`\`json`,
    jsonLd,
    `\`\`\``,
    ``,
    `### Requisitos Técnicos & Checklist Anti-Erros`,
    `- **Meta Tags SEO:** \`<title>${lead.name} | ${lead.category} em ${cityLabel}</title>\`, \`meta description\` persuasiva de até 155 caracteres e Open Graph (\`og:title\`, \`og:description\`, \`og:locale="pt_BR"\`).`,
    `- **Performance:** Imagens com \`loading="lazy"\` abaixo da dobra, fontes otimizadas (\`display=swap\`), sem bibliotecas pesadas desnecessárias.`,
    `- **Acessibilidade:** Contraste WCAG AA+, \`aria-label\` em botões de ícone, navegação por teclado e estrutura semântica (\`<header>\`, \`<main>\`, \`<section>\`, \`<footer>\`, apenas um \`<h1>\`).`,
    `- **Copywriting 100% Real em PT-BR:** Proibido usar *"Lorem Ipsum"*, textos em inglês, ou placeholders vazios. Todos os botões devem funcionar (âncoras suaves, links \`wa.me\`, link do Google Maps e redes sociais).`,
    `- **Responsividade Testada:** Layout impecável tanto em telas mobile (375px) quanto desktop (1440px), sem overflow horizontal.`
  );

  return lines.join("\n");
}

function escapeCsvCell(value: string): string {
  const str = String(value ?? "");
  if (/[",\n\r;]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportLeadsToCsv(
  leads: Lead[],
  crmMap: Record<string, LeadCrmStatus>,
  filename = "radarweb-pro-leads.csv"
): void {
  const headers = [
    "Nome da Empresa",
    "Categoria",
    "Status do Site",
    "Prioridade",
    "Status Prospecção",
    "Telefone",
    "WhatsApp",
    "Endereço",
    "Site",
    "Rede Social",
    "Horário",
    "Google Maps",
  ];

  const statusLabels: Record<Lead["websiteStatus"], string> = {
    no_website: "Sem Site",
    social_only: "Só Rede Social",
    has_website: "Com Site Próprio",
  };

  const rows = leads.map((lead) => [
    lead.name,
    lead.category,
    statusLabels[lead.websiteStatus],
    lead.priorityLabel,
    crmMap[lead.id] ?? "Novo",
    lead.formattedPhone || lead.phone || "",
    lead.whatsappDigits ? `https://wa.me/${lead.whatsappDigits}` : "",
    lead.address,
    lead.website || "",
    lead.socialUrl || "",
    lead.openingHours || "",
    lead.googleMapsUrl,
  ]);

  const csvContent =
    "\uFEFF" +
    [headers, ...rows]
      .map((row) => row.map(escapeCsvCell).join(","))
      .join("\r\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
