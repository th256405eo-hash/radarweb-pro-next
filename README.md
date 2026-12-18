# RadarWeb Pro

Aplicação web completa em **Next.js (App Router)**, **TypeScript** e **Tailwind CSS** para prospecção comercial local de empresas que ainda não possuem site próprio — utilizando exclusivamente APIs públicas gratuitas do **OpenStreetMap** (Nominatim + Overpass API), sem necessidade de chave de API ou cartão de crédito.

## Funcionalidades

- **Busca Local 100% Gratuita (`/api/search`):**
  - Geocodificação de cidades/bairros via **Nominatim** (padrão `Formiga, MG`) ou via geolocalização do navegador.
  - Consulta de estabelecimentos (`node` e `way` com tags `shop`, `amenity`, `office`, `craft` e `healthcare`) via **Overpass API**, com mapeamento inteligente de nichos em português.
  - Classificação automática no servidor:
    1. **Sem Site** → Prioridade Máxima
    2. **Apenas Rede Social** (Instagram, Facebook, Linktree, etc.) → Alta Prioridade
    3. **Com Site Próprio**
- **Prospecção Comercial Ágil:**
  - Sugestões rápidas de nicho (*Clínica, Restaurante, Oficina, Salão de Beleza, Advocacia, Pet Shop*), seletor de raio (2 km a 25 km) e filtros por aba.
  - Botão **Chamar no WhatsApp** com link `wa.me/55...` e mensagem comercial persuasiva personalizada.
  - Botão **Ver no Google Maps** com coordenadas exatas.
  - **Modal Gerador de Prompt do Site** com edição de diferenciais em tempo real e cópia em 1 clique para Antigravity, Lovable, Bolt ou v0.
  - **Controle de CRM local (`localStorage`)** com status *Novo*, *Contatado* e *Negociando* + **Exportação em CSV**.

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Deploy na Vercel

Nenhuma variável de ambiente é necessária. Basta importar este repositório diretamente no painel da [Vercel](https://vercel.com/new) e clicar em **Deploy**.
