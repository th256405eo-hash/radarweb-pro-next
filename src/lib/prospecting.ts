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
  const sectionTitle =
    guide.nicheKey === "food" ? "Destaques do Cardápio" : "Nossos Serviços & Diferenciais";

  const cardsHtml = menuItems
    .slice(0, 4)
    .map(
      (item, idx) => `        <article class="rounded-2xl p-6 ${theme.twCard} transition hover:-translate-y-1">
          <span class="text-xs font-semibold uppercase tracking-wider ${theme.twAccentText}">0${idx + 1} • Destaque</span>
          <h3 class="mt-2 text-lg font-bold">${escapeHtmlAttr(item)}</h3>
          <p class="mt-2 text-sm opacity-80">Descrição objetiva destacando qualidade, atendimento e benefício real para clientes de ${safeCity}.</p>
        </article>`
    )
    .join("\n");

  const instagramLinkHtml = instagram
    ? `\n            <a href="${escapeHtmlAttr(instagram)}" target="_blank" rel="noopener noreferrer" class="underline ${theme.twAccentText}">Instagram Oficial</a>`
    : "";

  return `\`\`\`html
<!-- Ideia de Design Base (HTML5 + Tailwind CSS) para ${safeName} -->
<div class="min-h-screen ${theme.twBg} font-sans antialiased">
  <!-- 1. Navbar Fixa -->
  <header class="sticky top-0 z-40 border-b border-current/10 backdrop-blur-md">
    <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
      <a href="#" class="text-xl font-extrabold tracking-tight">${safeName}</a>
      <nav class="hidden items-center gap-6 text-sm font-medium md:flex">
        <a href="#servicos" class="opacity-80 hover:opacity-100">${guide.nicheKey === "food" ? "Cardápio" : "Serviços"}</a>
        <a href="#sobre" class="opacity-80 hover:opacity-100">Sobre</a>
        <a href="#localizacao" class="opacity-80 hover:opacity-100">Localização</a>
      </nav>
      <a href="${whatsappHref}" target="_blank" rel="noopener noreferrer" class="rounded-full px-5 py-2.5 text-sm font-bold shadow-lg transition ${theme.twPrimaryBtn}">
        WhatsApp
      </a>
    </div>
  </header>

  <!-- 2. Hero de Alta Conversão -->
  <section class="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
    <div>
      <span class="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${theme.twBadge}">
        ${safeCategory} em ${safeCity}
      </span>
      <h1 class="mt-4 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
        ${safeName}: referência em ${safeCategory.toLowerCase()} para você em ${safeCity}
      </h1>
      <p class="mt-4 text-base leading-relaxed opacity-80">
        Atendimento próximo, qualidade comprovada e praticidade para falar direto com nossa equipe pelo WhatsApp.
      </p>
      <div class="mt-8 flex flex-wrap gap-3">
        <a href="${whatsappHref}" target="_blank" rel="noopener noreferrer" class="rounded-xl px-6 py-3.5 text-sm font-bold shadow-lg transition ${theme.twPrimaryBtn}">
          ${escapeHtmlAttr(guide.ctaText)}
        </a>
        <a href="#localizacao" class="rounded-xl border border-current/20 px-6 py-3.5 text-sm font-semibold transition hover:bg-current/5">
          Como Chegar
        </a>
      </div>
    </div>
    <!-- Card Visual / Fotografia em Destaque -->
    <div class="aspect-[4/3] overflow-hidden rounded-3xl ${theme.twCard} p-6 flex flex-col justify-end">
      <p class="text-xs uppercase tracking-widest ${theme.twAccentText}">Atendimento Local</p>
      <p class="mt-1 text-lg font-bold">${safeAddress}</p>
      <p class="text-sm opacity-75">${safeHours}</p>
    </div>
  </section>

  <!-- 3. ${sectionTitle} -->
  <section id="servicos" class="mx-auto max-w-6xl px-6 py-16">
    <div class="max-w-2xl">
      <h2 class="text-3xl font-bold tracking-tight">${sectionTitle}</h2>
      <p class="mt-2 text-sm opacity-75">Conheça o que torna a ${safeName} a escolha preferida na região.</p>
    </div>
    <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
${cardsHtml}
    </div>
  </section>

  <!-- 4. Localização + Google Maps + Contato -->
  <section id="localizacao" class="mx-auto max-w-6xl px-6 py-16">
    <div class="grid gap-8 rounded-3xl p-8 ${theme.twCard} md:grid-cols-2">
      <div class="space-y-4">
        <h2 class="text-2xl font-bold">Visite a ${safeName}</h2>
        <p class="text-sm opacity-80"><strong>Endereço:</strong> ${safeAddress}</p>
        <p class="text-sm opacity-80"><strong>Telefone / WhatsApp:</strong> ${safePhone}</p>
        <p class="text-sm opacity-80"><strong>Horário:</strong> ${safeHours}</p>
        <div class="flex flex-wrap gap-4 pt-2 text-sm font-semibold">
          <a href="${lead.googleMapsUrl}" target="_blank" rel="noopener noreferrer" class="underline ${theme.twAccentText}">Abrir no Google Maps</a>${instagramLinkHtml}
        </div>
      </div>
      <iframe
        title="Mapa de localização ${safeName}"
        src="https://maps.google.com/maps?q=${lead.lat},${lead.lon}&z=16&output=embed"
        class="h-64 w-full rounded-2xl border-0"
        loading="lazy"
      ></iframe>
    </div>
  </section>

  <!-- 5. Botão Flutuante de WhatsApp -->
  <a href="${whatsappHref}" target="_blank" rel="noopener noreferrer" aria-label="Chamar no WhatsApp" class="fixed bottom-5 right-5 z-50 rounded-full px-5 py-3.5 text-sm font-bold shadow-2xl transition ${theme.twPrimaryBtn}">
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

  const effectiveAddress = enriched?.fullAddress || lead.address;
  const effectivePhone =
    lead.formattedPhone ||
    lead.phone ||
    enriched?.discoveredPhone ||
    "Inserir número de WhatsApp comercial";
  const effectiveHours =
    lead.openingHours ||
    enriched?.openingHours ||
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
    parsedMenuLines.length > 0 ? parsedMenuLines : guide.defaultMenuOrServices;

  const lines: string[] = [
    `Atue como um Designer UI/UX Sênior e Engenheiro Front-end Especialista em Conversão Local.`,
    `Crie um site completo, moderno, ultra rápido e 100% responsivo para o estabelecimento real abaixo, pronto para produção:`,
    ``,
    `## 1. Dossiê Completo do Estabelecimento (Dados Pesquisados)`,
    `- **Nome Oficial:** ${lead.name}`,
    `- **Segmento / Nicho:** ${lead.category}${enriched?.cuisine ? ` (${enriched.cuisine})` : ""}`,
    `- **Endereço Completo:** ${effectiveAddress}`,
    `- **Coordenadas / Google Maps:** ${lead.lat.toFixed(5)}, ${lead.lon.toFixed(5)} | Link: ${lead.googleMapsUrl}`,
    `- **Iframe do Mapa:** \`https://maps.google.com/maps?q=${lead.lat},${lead.lon}&z=16&output=embed\``,
    `- **Telefone / WhatsApp:** ${effectivePhone}${lead.whatsappDigits ? ` (Link direto: ${whatsappHref})` : ""}`,
    `- **Horário de Funcionamento:** ${effectiveHours}`,
  ];

  if (enriched?.email) {
    lines.push(`- **E-mail:** ${enriched.email}`);
  }
  if (effectiveInstagram) {
    lines.push(`- **Instagram:** ${effectiveInstagram}`);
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
    lines.push(`- **Descrição Registrada:** ${enriched.description}`);
  }
  if (enriched?.amenities && enriched.amenities.length > 0) {
    lines.push(`- **Comodidades & Estrutura:** ${enriched.amenities.join(", ")}`);
  }
  if (enriched?.paymentMethods && enriched.paymentMethods.length > 0) {
    lines.push(`- **Formas de Pagamento:** ${enriched.paymentMethods.join(", ")}`);
  }

  if (enriched?.webHighlights && enriched.webHighlights.length > 0) {
    lines.push(``);
    lines.push(`### Contexto Extra Encontrado na Pesquisa Pública`);
    for (const hit of enriched.webHighlights.slice(0, 3)) {
      if (hit.snippet) {
        lines.push(`- **${hit.title}:** ${hit.snippet}`);
      }
    }
  }

  lines.push(
    ``,
    `## 2. ${guide.nicheKey === "food" ? "Cardápio & Principais Produtos" : "Principais Serviços & Ofertas"}`,
    ...effectiveMenuItems.map((item) => `- ${item}`)
  );

  if (extraDifferentials.trim()) {
    lines.push(``, `## 3. Diferenciais Exclusivos da Empresa`, extraDifferentials.trim());
  }

  lines.push(
    ``,
    `## 4. Direção Visual & Design System`,
    `- **Atmosfera / Mood:** ${guide.mood}`,
    `- **Paleta de Cores:** ${theme.palette}`,
    `- **Tipografia (Google Fonts):** ${guide.typography}`,
    `- **CTA Principal:** "${guide.ctaText}" apontando para \`${whatsappHref}\` com mensagem pré-preenchida.`,
    `- **Acabamento Visual:** Bordas arredondadas consistentes (\`rounded-2xl\` / \`rounded-3xl\`), micro-interações sutis ao passar o mouse, contraste WCAG AA+, espaçamento generoso e foco mobile-first.`,
    ``,
    `## 5. Arquitetura Detalhada das Seções`,
    ...guide.sections.map((section, idx) => `${idx + 1}. **Seção ${idx + 1}:** ${section}`),
    ``,
    `### Sugestões de Perguntas para o FAQ`,
    ...guide.faqSuggestions.map((q) => `- ${q}`)
  );

  if (includeHtmlBlueprint) {
    lines.push(
      ``,
      `## 6. Ideias de Design em HTML (Blueprint Visual de Referência)`,
      `Use a estrutura HTML + Tailwind CSS abaixo como referência visual e estrutural inicial (pode evoluir com ícones Lucide, fotos reais/Unsplash do nicho e animações suaves):`,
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
    `## ${includeHtmlBlueprint ? "7" : "6"}. SEO Local, Dados Estruturados e Requisitos Técnicos`,
    `- Inclua JSON-LD \`@type: "${guide.schemaType}"\` no \`<head>\` com nome, endereço, telefone, coordenadas (${lead.lat}, ${lead.lon}) e horário de funcionamento.`,
    `- Meta tags otimizadas para buscas locais como "${lead.category} em ${lead.city || "região"}" e "${lead.name}".`,
    `- Copywriting 100% em Português do Brasil, persuasivo e natural (proibido usar Lorem Ipsum).`,
    `- Botão flutuante de WhatsApp fixo no canto inferior direito + menu mobile responsivo.`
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
