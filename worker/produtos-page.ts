import { z } from "zod";
import { productsData, type ProductOption } from "../src/data/products.ts";
import { formatPreco } from "../src/lib/promocoes.ts";
import {
  cacheKey,
  defaultDeps,
  fetchUpstream,
  FRESH_MS,
  LIST_TIMEOUT_MS,
  readConfig,
  STALE_MS,
  warnFailure,
  type PromocoesDeps,
} from "./promocoes.ts";

const responseSchema = z.object({
  produtos: z.array(z.object({ codigo: z.number().int().positive(), preco: z.string().regex(/^\d{1,9}(\.\d{1,2})?$/) })),
});

type CachedPrices = { obtidoEm: number; precos: [number, string][] };

async function loadPrices(request: Request, codes: string, deps: PromocoesDeps): Promise<Map<number, string> | null> {
  const config = readConfig();
  if (!config) return null;

  const path = `/v1/site/produtos?codigos=${codes}`;
  const key = cacheKey(request, path);
  let cached: CachedPrices | null = null;
  try {
    const hit = await deps.cache().match(key);
    cached = hit ? ((await hit.json()) as CachedPrices) : null;
    if (cached && deps.now() - cached.obtidoEm < FRESH_MS) return new Map(cached.precos);

    const obtidoEm = deps.now();
    const upstream = await fetchUpstream(config, path, LIST_TIMEOUT_MS, deps);
    if (!upstream.ok) throw new Error(`status ${upstream.status}`);

    const precos = responseSchema
      .parse(await upstream.json())
      .produtos.map(({ codigo, preco }): [number, string] => [codigo, preco]);
    await deps
      .cache()
      .put(
        key,
        Response.json({ obtidoEm, precos } satisfies CachedPrices, {
          headers: { "Cache-Control": `max-age=${STALE_MS / 1000}` },
        }),
      )
      .catch(warnFailure("Falha ao guardar os preços"));
    return new Map(precos);
  } catch (err) {
    warnFailure("Falha ao consultar os preços")(err);
    return cached && deps.now() - cached.obtidoEm <= STALE_MS ? new Map(cached.precos) : null;
  }
}

// Conta em centavos inteiros: 1.39 x 1000 não pode virar 1389,99.
export function precoDaOpcao(preco: string, { multiplicador = 1 }: Pick<ProductOption, "multiplicador">): string {
  const [reais, centavos = ""] = preco.split(".");
  const total = (Number(reais) * 100 + Number(centavos.padEnd(2, "0"))) * multiplicador;
  return formatPreco((total / 100).toFixed(2));
}

export async function handleProdutosPage(
  request: Request,
  env: { ASSETS: Fetcher },
  deps: PromocoesDeps = defaultDeps,
): Promise<Response> {
  const { pathname } = new URL(request.url);
  // Sem os dados de navegação do Next (.txt), o link interno recarrega a página inteira e passa por aqui.
  if (pathname.endsWith(".txt")) return new Response("Not found", { status: 404 });

  const page = await env.ASSETS.fetch(new Request(request.url));
  const category = productsData.find(({ slug }) => pathname === `/produtos/${slug}`);
  if (!page.ok || !category) return page;

  const options = new Map(category.products.flatMap((product) => product.options).map((o) => [o.codigo, o]));
  const prices = await loadPrices(request, [...options.keys()].join(","), deps);
  const response = prices
    ? await new HTMLRewriter()
        .on("[data-opcao]", {
          element(element) {
            if (!prices.has(Number(element.getAttribute("data-opcao")))) element.setAttribute("hidden", "");
          },
        })
        .on("[data-preco]", {
          element(element) {
            const codigo = Number(element.getAttribute("data-preco"));
            const preco = prices.get(codigo);
            const option = options.get(codigo);
            if (preco && option) element.setInnerContent(precoDaOpcao(preco, option));
          },
        })
        .on("[data-reserva]", {
          element(element) {
            const codes = element.getAttribute("data-reserva")!.split(",");
            if (!codes.some((codigo) => prices.has(Number(codigo)))) element.removeAttribute("hidden");
          },
        })
        .transform(page)
    : page;

  const headers = new Headers(response.headers);
  for (const name of ["ETag", "Last-Modified"]) headers.delete(name);
  headers.set("Cache-Control", "no-store");

  return new Response(request.method === "HEAD" ? null : response.body, { headers });
}
