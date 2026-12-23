import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { PromocaoCard } from "../src/components/PromocaoCard.ts";
import { defaultDeps, promocoesVigentes, type PromocoesDeps } from "./promocoes.ts";
import type { Promocao } from "@/lib/promocoes";

export function renderCards(promocoes: Promocao[]): string {
  return renderToStaticMarkup(promocoes.map((promocao) => createElement(PromocaoCard, { key: promocao.codigo, promocao })));
}

export async function handlePromocoesPage(
  request: Request,
  env: { ASSETS: Fetcher },
  deps: PromocoesDeps = defaultDeps,
): Promise<Response> {
  const page = await env.ASSETS.fetch(new Request(new URL("/promocoes", request.url)));
  if (!page.ok) return page;

  const promocoes = await promocoesVigentes(request, deps).catch((err: unknown) => {
    console.warn("[promocoes] Falha ao montar a página:", err instanceof Error ? err.name : "erro");
    return [];
  });
  const cards = renderCards(promocoes);
  const response = await new HTMLRewriter()
    .on("#promocoes", {
      element(element) {
        if (cards) element.append(cards, { html: true });
      },
    })
    .on("#promocoes-reserva", {
      element(element) {
        if (cards) element.setAttribute("hidden", "");
      },
    })
    .transform(page);

  const headers = new Headers(response.headers);
  for (const name of ["ETag", "Last-Modified"]) headers.delete(name);
  headers.set("Cache-Control", "no-store");

  return new Response(request.method === "HEAD" ? null : response.body, { headers });
}
