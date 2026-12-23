# Auditoria SEO — DELCA Construções

Site: [delcaconstrucoes.com.br](https://www.delcaconstrucoes.com.br/)  
Data: 21/08/2026  
Objetivo: melhorar indexação e ranking local no Google.

---

## Resumo

| Status | Item |
|--------|------|
| ✅ Corrigido | Tag canonical ausente |
| ✅ Corrigido | Produtos ocultos no HTML inicial (SSR) |
| ✅ Corrigido | Dois `<h1>` na homepage |
| ✅ Corrigido | Title tag com 134 caracteres |
| ✅ Corrigido | Meta keywords inflada |
| ✅ Corrigido | Meta description repetitiva |
| ✅ Corrigido | Schema JSON-LD incompleto |
| ✅ Corrigido | Alt text excessivo nos produtos |
| ✅ Corrigido | Navegação interna só com `<button>` |
| ✅ Corrigido | Sitemap com URL inconsistente |
| ✅ Corrigido | Redirects após migração para a Cloudflare |
| ✅ Feito | Sitemap enviado e indexação da home solicitada no Search Console |
| ✅ Corrigido | Páginas dedicadas por categoria e página de promoções |
| 📋 Futuro | Páginas dedicadas por produto |
| 📋 Futuro | Blog com conteúdo local |

---

## Achados e correções

### 1. Tag canonical ausente

- **Problema:** O HTML não tinha `<link rel="canonical">`. Sem isso, o Google pode indexar variantes de URL (`/`, sem `www`, com/sem barra) como duplicatas.
- **Solução:** Adicionar `alternates.canonical` no metadata do `layout.tsx` e nas páginas internas, apontando para `https://www.delcaconstrucoes.com.br/`.
- **Status:** ✅ Corrigido em `src/lib/site.ts` + `layout.tsx` + `politica-de-privacidade/page.tsx`

---

### 2. Produtos ocultos no SSR (75% do catálogo)

- **Problema:** `ProductsSection` renderizava apenas a aba ativa via `useState`. No HTML inicial só apareciam 8 produtos de "Material Básico"; os outros 24 só existiam após clique em JavaScript.
- **Solução:** Renderizar todas as categorias no DOM e alternar visibilidade com o atributo `hidden`, mantendo todo o catálogo indexável pelo Googlebot.
- **Status:** ✅ Corrigido em `src/components/ProductsSection.tsx`

---

### 3. Dois `<h1>` na homepage

- **Problema:** Header (`DELCA`) e Hero (`Construa com Confiança`) tinham cada um um `<h1>`, confundindo a hierarquia semântica.
- **Solução:** Trocar o `<h1>` do header por `<p>`. Manter um único `<h1>` no hero com a keyword principal.
- **Status:** ✅ Corrigido em `Header.tsx`, `SimpleHeader.tsx`, `HeroSection.tsx`

---

### 4. H1 sem keyword principal

- **Problema:** O H1 era genérico ("Construa com Confiança e Qualidade") e não mencionava "materiais de construção" nem "Parnamirim".
- **Solução:** H1 atualizado para incluir a keyword local: *"Materiais de Construção em Parnamirim"*.
- **Status:** ✅ Corrigido em `HeroSection.tsx`

---

### 5. Title tag com 134 caracteres

- **Problema:** `generateMetadata()` concatenava 5 nomes de produtos ao title (~134 chars). Google trunca em ~60 caracteres.
- **Solução:** Title fixo de ~55 chars: `DELCA Construções | Materiais de Construção em Parnamirim, RN`. Removido `generateMetadata()` dinâmico da homepage. Trocado em 23/12/2026, por CTR baixo (1,4%), para `Material de Construção em Parnamirim, RN | DELCA`.
- **Status:** ✅ Corrigido em `layout.tsx` + remoção de override em `page.tsx`

---

### 6. Meta keywords inflada

- **Problema:** Tag `keywords` listava todos os 32 produtos. Google ignora desde 2009; transmite sinal de over-optimization.
- **Solução:** Remover a tag `keywords` completamente.
- **Status:** ✅ Corrigido

---

### 7. Meta description repetitiva

- **Problema:** Description repetia produtos já citados no title e ultrapassava o limite ideal (~155 chars).
- **Solução:** Description única com CTA: *"Mais de 15 anos fornecendo cimento, tijolos, tintas e ferragens em Parnamirim/RN..."* Trocada em 23/12/2026 por uma com entrega e WhatsApp, sem "melhor preço da região".
- **Status:** ✅ Corrigido em `src/lib/site.ts`

---

### 8. Schema JSON-LD incompleto

- **Problema:** Schema `HomeGoodsStore` existia, mas faltavam `geo`, `aggregateRating`, `image` e `hasMap` — dados críticos para Local Pack e rich results.
- **Solução:** Enriquecer schema com coordenadas, avaliação 4.6/200, imagem OG e link do Google Maps.
- **Status:** ✅ Corrigido em `OrganizationSchema.tsx`

---

### 9. Alt text excessivo nos produtos

- **Problema:** `alt={product.description}` usava parágrafos inteiros (~200 chars) como alt text. Alt deve descrever a imagem, não ser copy de SEO.
- **Solução:** Alt conciso (`"{nome} — DELCA Construções, Parnamirim"`) e description movida para `<p>` visível no card.
- **Status:** ✅ Corrigido em `ProductsSection.tsx`

---

### 10. Navegação interna só com `<button>`

- **Problema:** Menu e footer usavam `onClick` + `scrollToSection()` em vez de links reais. Crawlers e usuários sem JS não navegavam entre seções.
- **Solução:** Trocar por `<a href="#secao">` com `scroll-behavior: smooth` no CSS global.
- **Status:** ✅ Corrigido em `Header.tsx`, `Footer.tsx`, `globals.css`

---

### 11. Sitemap com URL inconsistente

- **Problema:** Sitemap usava `https://www.delcaconstrucoes.com.br` (sem barra), inconsistente com `og:url`.
- **Solução:** Padronizar todas as URLs com barra final via constante `SITE_URL`.
- **Status:** ✅ Corrigido em `sitemap.ts`

---

### 12. Cadeia de redirect dupla

- **Problema:** `http://delcaconstrucoes.com.br` faz 2 saltos: `→ https://delcaconstrucoes.com.br → https://www.delcaconstrucoes.com.br`.
- **Solução:** Cloudflare redireciona `http` e a raiz para `https://www.delcaconstrucoes.com.br/`.
- **Status:** ✅ Resolvido na migração para a Cloudflare. Raiz ainda faz 2 saltos; sem impacto relevante.

---

### 13. Arquitetura single-page limita long-tail

- **Problema:** Tudo em uma URL. Concorrentes com `/produtos/cimento` ranqueiam melhor para buscas específicas.
- **Solução:** Páginas dedicadas criadas em `/produtos/material-basico`, `/produtos/acabamento`, `/produtos/ferragens` e `/produtos/hidraulico`, cada uma com title, description, canonical, trilha (BreadcrumbList) e os produtos com descrição completa. A home linka para cada uma e o sitemap as lista.
- **Status:** ✅ Corrigido em 22/12/2026 (páginas por categoria). Página por produto ou blog local continua sendo recomendação futura.

---

### 14. Vídeo sem poster/acessibilidade

- **Problema:** Vídeo em AboutSection sem `poster` nem legendas.
- **Solução:** Adicionado `poster="/delcahero2.webp"` como fallback visual.
- **Status:** ✅ Corrigido em `AboutSection.tsx`

---

### 15. Google Maps API key exposta

- **Problema:** API key visível no HTML servido.
- **Solução:** Restringir a key no Google Cloud Console por domínio referrer (`delcaconstrucoes.com.br`).
- **Status:** ✅ Restrita por referenciador HTTP no Google Cloud (07/12/2026): só `localhost:3000` e `www.delcaconstrucoes.com.br`.

---

## Estado em 07/12/2026

O site roda na Cloudflare (Worker `delca-site`, OpenNext), não mais na Vercel.

1. **Search Console:** propriedade de domínio verificada, sitemap processado. Indexação da home e da política de privacidade solicitada em 07/12.
2. **Redirects:** `http` e a raiz redirecionam para `https://www` (2 saltos na raiz). O Search Console lista essas variantes como "Página com redirecionamento", o que é esperado.
3. **Google Cloud:** chave restrita à Maps JavaScript API e aos referenciadores `localhost:3000` e `www.delcaconstrucoes.com.br`. Referenciador da Vercel removido em 07/12/2026.
4. **Google Business Profile:** manter NAP (nome, endereço, telefone) e horário idênticos aos do site.
5. **`aggregateRating`:** mantido em `site.ts` (4.6 / 200), decisão do dono. Conferir periodicamente com o perfil do Google.
6. **Subdomínio `ponto.`:** sem indexação (`X-Robots-Tag: noindex` no `bate-ponto`).

## Keywords para monitorar

- material de construção parnamirim
- loja de construção parnamirim
- cimento parnamirim
- material de construção cajupiranga
- delca construções
- areia parnamirim
