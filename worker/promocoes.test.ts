import assert from "node:assert/strict";
import { createServer, type IncomingHttpHeaders } from "node:http";
import type { AddressInfo } from "node:net";
import { after, beforeEach, test } from "node:test";
import { formatPreco, formatValidade, promocaoWhatsAppLink } from "../src/lib/promocoes.ts";
import { handlePromocoes, promocoesVigentes, type PromocoesDeps } from "./promocoes.ts";
import { renderCards } from "./promocoes-page.ts";

const SHA = "a".repeat(64);
const SECRETS = ["chave-do-site", "access-id", "access-secret"];
const listRequest = new Request("https://site.test/promocoes");

const upstream = {
  status: 200,
  delayMs: 0,
  stallBody: false,
  items: [] as unknown[],
  contentType: "image/png",
  photo: Buffer.from("png"),
};
const hits: { path: string; headers: IncomingHttpHeaders }[] = [];

const server = createServer((req, res) => {
  hits.push({ path: req.url!, headers: req.headers });
  setTimeout(() => {
    const isList = req.url === "/v1/site/promocoes";
    res.writeHead(upstream.status, { "Content-Type": isList ? "application/json" : upstream.contentType });
    if (upstream.stallBody) return void res.write("{");
    res.end(isList ? JSON.stringify({ atualizado_em: null, promocoes: upstream.items }) : upstream.photo);
  }, upstream.delayMs);
});
await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
after(() => {
  server.closeAllConnections();
  server.close();
});

function item(overrides: Record<string, unknown> = {}) {
  return {
    codigo: 44600,
    descricao: "PENDENTE LED",
    unidade: "PC",
    preco_normal: "588.75",
    preco_promocional: "299.00",
    valido_ate: "2026-12-31",
    foto: `/v1/site/fotos/44600/${SHA}`,
    ...overrides,
  };
}

let clock = 0;
let store = new Map<string, Response>();
let putFails = false;
const deps: PromocoesDeps = {
  fetch,
  now: () => clock,
  cache: () => ({
    match: async (key) => store.get(key as string)?.clone(),
    put: async (key, response) => {
      if (putFails) throw new Error("cache indisponível");
      store.set(key as string, response);
    },
  }),
};

beforeEach(() => {
  Object.assign(process.env, {
    PROMOCOES_URL: url,
    PROMOCOES_CHAVE: SECRETS[0],
    PROMOCOES_ACCESS_ID: SECRETS[1],
    PROMOCOES_ACCESS_SECRET: SECRETS[2],
  });
  Object.assign(upstream, {
    status: 200,
    delayMs: 0,
    stallBody: false,
    items: [item()],
    contentType: "image/png",
    photo: Buffer.from("png"),
  });
  putFails = false;
  hits.length = 0;
  store = new Map();
  clock = Date.parse("2026-12-22T12:00:00-03:00");
});

async function call(path: string, method = "GET") {
  const response = await handlePromocoes(new Request(`https://site.test${path}`, { method }), deps);
  const body = await response.text();
  const exposed = body + JSON.stringify([...response.headers]);
  for (const secret of [...SECRETS, url, "v1/site"]) assert.ok(!exposed.includes(secret), `vazou ${secret}`);
  return { response, body };
}

async function list() {
  const { response, body } = await call("/api/promocoes");
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("cache-control"), "no-store");
  return (JSON.parse(body) as { promocoes: Record<string, unknown>[] }).promocoes;
}

test("lista só os campos públicos, com foto do próprio site, e descarta item inválido", async () => {
  upstream.items = [item({ estoque: 3, custo: "1.00" }), item({ codigo: 2, foto: "https://fora.test/x" }), null];

  assert.deepEqual(await list(), [{ ...item(), foto: `/api/promocoes/fotos/44600/${SHA}` }]);
  assert.equal(hits[0].headers.authorization, "Bearer chave-do-site");
  assert.equal(hits[0].headers["cf-access-client-id"], "access-id");
  assert.equal(hits[0].headers["cf-access-client-secret"], "access-secret");
});

test("sem configuração devolve lista vazia sem consultar", async () => {
  delete process.env.PROMOCOES_CHAVE;

  assert.deepEqual(await list(), []);
  assert.equal(hits.length, 0);
});

test("valor novo aparece depois de 5 minutos, não antes da cópia vencer", async () => {
  await list();
  upstream.items = [item({ preco_promocional: "250.00" })];

  clock += 5 * 60_000 - 1;
  assert.equal((await list())[0].preco_promocional, "299.00");
  clock += 1;
  assert.equal((await list())[0].preco_promocional, "250.00");
});

test("com erro usa a cópia de até 10 minutos; mais velha ou inexistente dá lista vazia", async () => {
  upstream.status = 503;
  assert.deepEqual(await list(), []);

  upstream.status = 200;
  await list();
  upstream.status = 302;
  clock += 10 * 60_000;
  assert.equal((await list()).length, 1);
  clock += 1;
  assert.deepEqual(await list(), []);
});

test("resposta depois de 3 segundos usa a cópia", async () => {
  await list();
  upstream.delayMs = 3_500;
  upstream.items = [];
  clock += 6 * 60_000;

  assert.equal((await list()).length, 1);
});

test("cabeçalhos na hora e corpo travado: responde em 3 segundos com a cópia", { timeout: 10_000 }, async () => {
  await list();
  upstream.stallBody = true;
  clock += 6 * 60_000;
  const start = performance.now();

  assert.equal((await list()).length, 1);
  const elapsed = performance.now() - start;
  assert.ok(elapsed >= 2_900 && elapsed < 4_000, `levou ${elapsed} ms`);
});

test("falha ao guardar no cache não descarta a lista nem a foto consultadas", async () => {
  await list();
  upstream.items = [item({ preco_promocional: "250.00" })];
  putFails = true;
  clock += 6 * 60_000;

  assert.equal((await list())[0].preco_promocional, "250.00");
  assert.equal((await call(`/api/promocoes/fotos/44600/${SHA}`)).body, "png");
});

test("último dia vale até 23:59:59 de Fortaleza, em resposta nova e na cópia", async () => {
  upstream.items = [item({ valido_ate: "2026-12-22" })];
  clock = Date.parse("2026-12-22T23:59:59-03:00");
  assert.equal((await list()).length, 1);

  clock += 1_000;
  assert.deepEqual(await list(), [], "cópia guardada");
  store = new Map();
  assert.deepEqual(await list(), [], "resposta nova");
});

test("foto é repassada com nosniff e fica em cache", async () => {
  const path = `/api/promocoes/fotos/44600/${SHA}`;
  const first = await call(path);
  const second = await call(path);

  assert.equal(first.body, "png");
  assert.equal(second.body, "png");
  assert.equal(first.response.headers.get("content-type"), "image/png");
  assert.equal(first.response.headers.get("cache-control"), "public, max-age=300");
  assert.equal(first.response.headers.get("x-content-type-options"), "nosniff");
  assert.deepEqual(hits.map((hit) => hit.path), [`/v1/site/fotos/44600/${SHA}`]);
});

test("foto recusa tipo, tamanho e falha do AtendeZap sem detalhe", async () => {
  const path = `/api/promocoes/fotos/1/${SHA}`;
  upstream.contentType = "text/html";
  assert.equal((await call(path)).response.status, 502);
  upstream.contentType = "image/jpeg";
  upstream.photo = Buffer.alloc(5 * 1024 * 1024 + 1);
  assert.equal((await call(path)).response.status, 502);
  upstream.status = 404;
  assert.equal((await call(path)).response.status, 404);
  upstream.status = 500;
  assert.equal((await call(path)).response.status, 502);
  assert.equal(store.size, 0);
});

test("caminho fora do formato dá 404 e método diferente dá 405, sem consultar", async () => {
  for (const path of [
    `/api/promocoes/fotos/1234567890/${SHA}`,
    `/api/promocoes/fotos/1a/${SHA}`,
    `/api/promocoes/fotos/1/${SHA.toUpperCase()}`,
    `/api/promocoes/fotos/1/${SHA.slice(1)}`,
    `/api/promocoes/fotos/1/${SHA}/x`,
    "/api/promocoes/outra",
  ]) {
    assert.equal((await call(path)).response.status, 404, path);
  }
  assert.equal((await call("/api/promocoes", "POST")).response.status, 405);
  assert.equal(hits.length, 0);
});

test("cartão formata preço, validade e mensagem do WhatsApp", () => {
  assert.equal(formatPreco("1299.90").replace(/\s/g, " "), "R$ 1.299,90");
  assert.equal(formatValidade("2026-12-05"), "05/12");
  const link = new URL(promocaoWhatsAppLink({ codigo: 7, descricao: "CANO 1/2\" & CIA" }));
  assert.equal(link.origin + link.pathname, "https://api.whatsapp.com/send");
  assert.equal(link.searchParams.get("phone"), "5584996200389");
  assert.equal(link.searchParams.get("app"), "site");
  assert.equal(link.searchParams.get("entry_point"), "site");
  assert.equal(link.searchParams.get("text"), "Olá! Vi no site a promoção: CANO 1/2\" & CIA (código 7).");
});

test("cartão da página traz nome, preço e validade, e escapa HTML e aspas da descrição", () => {
  const html = renderCards([
    { ...item({ descricao: 'TINTA <script>alert("x")</script> & "branca"' }), foto: `/api/promocoes/fotos/44600/${SHA}` },
  ]);
  const text = html.replace(/\s/g, " ");

  assert.ok(html.includes("TINTA &lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &quot;branca&quot;"), html);
  assert.ok(!html.includes("<script>alert"), html);
  assert.ok(text.includes("<s>R$ 588,75</s>") && text.includes("R$ 299,00") && text.includes("válido até 31/12"), text);
  assert.ok(html.includes('alt="TINTA &lt;script&gt;') && html.includes('loading="lazy"'), html);
});

test("página sem promoção vigente ou com falha não recebe cartão", async () => {
  assert.equal((renderCards(await promocoesVigentes(listRequest, deps)).match(/<li>/g) ?? []).length, 1);

  store = new Map();
  upstream.items = [item({ valido_ate: "2026-12-21" })];
  assert.equal(renderCards(await promocoesVigentes(listRequest, deps)), "");

  store = new Map();
  upstream.status = 500;
  assert.equal(renderCards(await promocoesVigentes(listRequest, deps)), "");
});

test("lista devolve só promoção vigente", async () => {
  upstream.items = [item(), item({ codigo: 2, valido_ate: "2026-12-21" })];

  assert.deepEqual((await list()).map((promocao) => promocao.codigo), [44600]);
});
