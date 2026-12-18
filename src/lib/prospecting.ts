import type { Lead, LeadCrmStatus } from "@/types/lead";

export interface NicheStyleGuide {
  palette: string;
  typography: string;
  mood: string;
  sections: string[];
  ctaText: string;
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
      palette: "Branco clínico (#F8FAFC), Azul Petróleo (#0F766E) e Azul Marinho (#0F172A)",
      typography: "Plus Jakarta Sans para títulos e Inter para textos corridos",
      mood: "Limpo, confiável, acolhedor e moderno, transmitindo credibilidade médica",
      sections: [
        "Hero com agendamento rápido via WhatsApp e destaque de especialidades",
        "Lista de especialidades e tratamentos com ícones minimalistas",
        "Sobre a clínica e equipe profissional com foco em atendimento humanizado",
        "Depoimentos de pacientes e convênios atendidos",
        "Localização interativa, horários de atendimento e botão flutuante de WhatsApp",
      ],
      ctaText: "Agendar Consulta pelo WhatsApp",
    };
  }

  if (
    text.includes("restaurante") ||
    text.includes("lanchonete") ||
    text.includes("pizzaria") ||
    text.includes("cafeteria") ||
    text.includes("padaria") ||
    text.includes("bar") ||
    text.includes("confeitaria")
  ) {
    return {
      palette: "Preto Carvão (#111111), Âmbar Dourado (#D97706) e Creme Quente (#FFFBEB)",
      typography: "Playfair Display para títulos sofisticados e DM Sans para leitura",
      mood: "Apetitoso, acolhedor e editorial, com fotos em destaque dos pratos",
      sections: [
        "Hero em tela cheia com chamada para pedido/reserva imediata",
        "Cardápio em destaque com categorias, preços e pratos mais pedidos",
        "Nossa história e ambiente do estabelecimento",
        "Avaliações de clientes e galeria de fotos",
        "Horário de funcionamento, mapa de localização e botão de delivery/reserva no WhatsApp",
      ],
      ctaText: "Ver Cardápio e Fazer Pedido",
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
      palette: "Grafite Escuro (#0F172A), Laranja Industrial (#EA580C) e Cinza Metálico (#CBD5E1)",
      typography: "Barlow Condensed / Space Grotesk para títulos fortes e Inter para textos",
      mood: "Robusto, técnico, ágil e confiável, com foco em orçamento rápido",
      sections: [
        "Hero de alto contraste com promessa de diagnóstico transparente e orçamento no WhatsApp",
        "Grid de serviços automotivos (revisão, freios, suspensão, injeção, troca de óleo)",
        "Diferenciais de garantia, peças originais e atendimento rápido",
        "Como funciona o atendimento em 3 passos simples",
        "Mapa, horários e contato direto para socorro ou agendamento",
      ],
      ctaText: "Solicitar Orçamento no WhatsApp",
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
      palette: "Preto Fosco (#18181B), Dourado Champanhe (#C9A26B) e Off-White (#FAF8F5)",
      typography: "Cormorant Garamond para elegância e Montserrat para interface",
      mood: "Sofisticado, editorial e convidativo, valorizando estética e bem-estar",
      sections: [
        "Hero elegante com agendamento de horário em 1 clique",
        "Menu de serviços (cabelo, coloração, estética, cuidados) com valores ou sob consulta",
        "Galeria de transformações e resultados reais",
        "Sobre o espaço e os profissionais",
        "Horários, endereço com mapa e botão direto para agendar pelo WhatsApp",
      ],
      ctaText: "Agendar Meu Horário",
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
      palette: "Azul Marinho Profundo (#0B132B), Dourado Sóbrio (#B48A4E) e Cinza Claro (#F1F5F9)",
      typography: "Merriweather ou Libre Baskerville para títulos e Inter para textos",
      mood: "Sóbrio, autoritativo, ético e institucional, transmitindo segurança jurídica/empresarial",
      sections: [
        "Hero institucional com proposta de valor clara e contato consultivo",
        "Áreas de atuação detalhadas em cards organizados",
        "Sobre o escritório, valores e experiência profissional",
        "Perguntas frequentes (FAQ) para educar potenciais clientes",
        "Formulário de contato rápido, endereço completo e atendimento via WhatsApp",
      ],
      ctaText: "Falar com um Especialista",
    };
  }

  if (
    text.includes("pet") ||
    text.includes("veterin") ||
    text.includes("animal")
  ) {
    return {
      palette: "Verde Esmeralda (#059669), Laranja Vibrante (#F97316) e Branco Puro (#FFFFFF)",
      typography: "Nunito ou Outfit para títulos amigáveis e Inter para leitura",
      mood: "Alegre, carinhoso, limpo e confiável para tutores de pets",
      sections: [
        "Hero acolhedor com agendamento rápido de banho, tosa ou consulta",
        "Serviços oferecidos (banho e tosa, consultas, vacinas, rações e acessórios)",
        "Cuidado e segurança com os pets (diferenciais da equipe)",
        "Depoimentos de tutores satisfeitos",
        "Localização, horários e botão flutuante de WhatsApp",
      ],
      ctaText: "Agendar pelo WhatsApp",
    };
  }

  return {
    palette: "Slate Escuro (#0F172A), Verde Esmeralda (#10B981) e Branco Limpo (#F8FAFC)",
    typography: "Plus Jakarta Sans para títulos e Inter para textos",
    mood: "Moderno, profissional, responsivo e focado em conversão local",
    sections: [
      "Hero com proposta de valor objetiva e botão de contato imediato no WhatsApp",
      "Principais serviços e produtos oferecidos em cards claros",
      "Sobre a empresa, história local e diferenciais de atendimento",
      "Prova social com depoimentos de clientes da região",
      "Seção de localização com Google Maps, horários e contato direto",
    ],
    ctaText: "Entrar em Contato pelo WhatsApp",
  };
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

export function buildSitePrompt(lead: Lead, extraDifferentials: string): string {
  const guide = getNicheStyleGuide(lead.category, lead.name);
  const cleanExtras = extraDifferentials.trim();

  const lines = [
    `Crie um site institucional moderno, responsivo e de alta conversão para a empresa local abaixo:`,
    ``,
    `## Dados Reais da Empresa`,
    `- **Nome:** ${lead.name}`,
    `- **Segmento / Nicho:** ${lead.category}`,
    `- **Endereço:** ${lead.address}`,
    `- **Telefone / WhatsApp:** ${lead.formattedPhone || lead.phone || "Inserir número de WhatsApp comercial"}`,
    `- **Horário de Funcionamento:** ${lead.openingHours || "Segunda a Sexta das 08h às 18h, Sábado das 08h às 12h (ajustar conforme necessário)"}`,
    `- **Link do Google Maps:** ${lead.googleMapsUrl}`,
  ];

  if (lead.instagram) {
    lines.push(`- **Instagram:** ${lead.instagram}`);
  }
  if (lead.facebook) {
    lines.push(`- **Facebook:** ${lead.facebook}`);
  }

  if (cleanExtras) {
    lines.push(``);
    lines.push(`## Diferenciais Exclusivos da Empresa`);
    lines.push(cleanExtras);
  }

  lines.push(
    ``,
    `## Direção Visual e Identidade`,
    `- **Estilo Visual:** ${guide.mood}`,
    `- **Paleta de Cores Sugerida:** ${guide.palette}`,
    `- **Tipografia:** ${guide.typography}`,
    `- **CTA Principal:** "${guide.ctaText}" direcionando para o WhatsApp da empresa${lead.whatsappDigits ? ` (https://wa.me/${lead.whatsappDigits})` : ""}.`,
    ``,
    `## Estrutura Obrigatória das Seções`,
    ...guide.sections.map((section, idx) => `${idx + 1}. ${section}`),
    ``,
    `## Requisitos Técnicos e de Conversão`,
    `- Layout 100% responsivo (mobile-first), carregamento ultra rápido e animações suaves.`,
    `- Botão flutuante de WhatsApp sempre acessível no canto inferior direito.`,
    `- SEO local otimizado para "${lead.category} em ${lead.city || "região"}" (meta tags, títulos semânticos H1/H2 e dados estruturados LocalBusiness).`,
    `- Copywriting persuasivo em Português do Brasil, sem textos genéricos "Lorem Ipsum".`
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
