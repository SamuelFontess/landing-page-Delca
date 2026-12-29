import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { after, test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createTestHarness } from "wrangler";
import { ProductOptions } from "../src/components/ProductOptions.ts";
import { productsData, type Product } from "../src/data/products.ts";

// HTMLRewriter só existe no workerd, por isso o Worker real roda no servidor de teste do Wrangler.
const SECRETS = ["chave-do-site", "access-id", "access-secret"];
const category = productsData[0];
const codes = category.products.flatMap((product) => product.options.map((option) => option.codigo));

const upstream = { status: 200, delayMs: 0, body: "" };
const hits: { path: string; authorization?: string }[] = [];
const server = createServer((req, res) => {
  hits.push({ path: req.url!, authorization: req.headers.authorization });
  setTimeout(() => res.writeHead(upstream.status, { "Content-Type": "application/json" }).end(upstream.body), upstream.delayMs);
});
await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

const page = renderToStaticMarkup(
  category.products.map((product: Product) => createElement(ProductOptions, { key: product.name, product })),
);
const dir = await mkdtemp(join(tmpdir(), "delca-produtos-"));
await mkdir(join(dir, "out/produtos"), { recursive: true });
await writeFile(join(dir, `out/produtos/${category.slug}.html`), page);
await writeFile(join(dir, `out/produtos/${category.slug}.txt`), "dados de navegação");
await writeFile(
  join(dir, "wrangler.json"),
  JSON.stringify({
    name: "teste",
    main: resolve("worker/index.ts"),
    compatibility_date: "2026-11-01",
    compatibility_flags: ["nodejs_compat"],
    assets: { directory: "out", binding: "ASSETS", run_worker_first: ["/produtos/*"] },
    vars: {
      PROMOCOES_URL: url,
      PROMOCOES_CHAVE: SECRETS[0],
      PROMOCOES_ACCESS_ID: SECRETS[1],
      PROMOCOES_ACCESS_SECRET: SECRETS[2],
    },
  }),
);
const harness = createTestHarness({ root: dir, workers: [{ configPath: "wrangler.json" }] });
await harness.listen();
after(async () => {
  await harness.close();
  server.closeAllConnections();
  server.close();
  await rm(dir, { recursive: true, force: true });
});

let calls = 0;
async function get(body: unknown, { status = 200, delayMs = 0, path = `/produtos/${category.slug}` } = {}) {
  Object.assign(upstream, { status, delayMs, body: typeof body === "string" ? body : JSON.stringify(body) });
  hits.length = 0;
  // Host novo a cada consulta: a cópia em cache é por URL.
  const response = await harness.fetch(`http://t${++calls}.test${path}`);
  const html = await response.text();
  const exposed = html + JSON.stringify([...response.headers]);
  for (const secret of [...SECRETS, url, "v1/site"]) assert.ok(!exposed.includes(secret), `vazou ${secret}`);
  return { response, html };
}

const prices = (list: number[], preco = "46.00") => ({ produtos: list.map((codigo) => ({ codigo, preco })) });
const price = (html: string, codigo: number) =>
  new RegExp(`data-preco="${codigo}"[^>]*>([^<]*)<`).exec(html)![1].replace(/\s|&nbsp;/g, " ");
const hiddenOptions = (html: string) => [...html.matchAll(/<li data-opcao="(\d+)" hidden/g)].map((match) => Number(match[1]));
const visibleFallbacks = (html: string) => (html.match(/<p data-reserva="[\d,]+">/g) ?? []).length;
const links = (html: string) => (html.match(/api\.whatsapp\.com/g) ?? []).length;

test("preço sai em reais, o milheiro é multiplicado em centavos e a consulta leva a chave", async () => {
  const body = prices(codes);
  body.produtos.find((p) => p.codigo === 27)!.preco = "1.39";
  const { response, html } = await get(body);

  assert.equal(price(html, 663), "R$ 46,00");
  assert.equal(price(html, 27), "R$ 1.390,00");
  assert.deepEqual(hiddenOptions(html), []);
  assert.equal(visibleFallbacks(html), 0);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(response.headers.get("etag"), null);
  assert.deepEqual(hits, [{ path: `/v1/site/produtos?codigos=${codes.join(",")}`, authorization: "Bearer chave-do-site" }]);
});

test("opção ausente some; cartão sem nenhuma mostra só o botão do cartão", async () => {
  const { html } = await get(prices(codes.filter((codigo) => ![663, 27].includes(codigo))));

  assert.deepEqual(hiddenOptions(html), [663, 27]);
  assert.equal(visibleFallbacks(html), 1, "só o Cimento ficou sem opção");
  assert.ok(html.includes(`data-reserva="663">`), html);
});

for (const [name, body, options] of [
  ["API com erro", "{}", { status: 503 }],
  ["API com redirecionamento", "{}", { status: 302 }],
  ["API com JSON quebrado", "<html>", {}],
  ["API com formato errado", { produtos: [{ codigo: 663, preco: "<b>1</b>" }] }, {}],
  ["API lenta", prices(codes), { delayMs: 3_500 }],
] as const) {
  test(`${name}: página sem preço e com todos os botões`, { timeout: 20_000 }, async () => {
    const { response, html } = await get(body, options);

    assert.equal(response.status, 200);
    assert.equal(price(html, 663), "");
    assert.deepEqual(hiddenOptions(html), []);
    assert.equal(visibleFallbacks(html), 0);
    assert.equal(links(html), links(page));
    assert.ok(!html.includes("<b>1</b>"));
  });
}

test("dados de navegação do Next dão 404, para o link recarregar a página com preço", async () => {
  assert.equal((await get(prices(codes), { path: `/produtos/${category.slug}.txt` })).response.status, 404);
});

test("são 96 opções de código único, e a mensagem leva nome completo, venda e código, escapada no HTML", () => {
  const all = productsData.flatMap((c) => c.products.flatMap((p) => p.options));
  assert.equal(all.length, 96);
  assert.equal(new Set(all.map((o) => o.codigo)).size, 96);

  const product = {
    ...category.products[0],
    options: [{ codigo: 7, nome: '<i>"x"</i>', nomeCompleto: 'CANO 1/2" & CIA', venda: "metro" }],
  };
  const html = renderToStaticMarkup(createElement(ProductOptions, { product }));
  assert.ok(html.includes("&lt;i&gt;&quot;x&quot;&lt;/i&gt;") && !html.includes("<i>"), html);
  const href = /href="([^"]+)"/.exec(html)![1].replaceAll("&amp;", "&");
  assert.equal(new URL(href).searchParams.get("text"), 'Olá! Vi no site: CANO 1/2" & CIA, metro (código 7).');
});
