import { z } from "zod";
import type { Promocao } from "@/lib/promocoes";

const LIST_PATH = "/api/promocoes";
const PHOTO_PATH = /^\/api\/promocoes\/fotos\/([0-9]{1,9})\/([0-9a-f]{64})$/;
const UPSTREAM_PHOTO_PATH = /^\/v1\/site\/fotos\/([0-9]{1,9})\/([0-9a-f]{64})$/;

export const FRESH_MS = 5 * 60_000;
export const STALE_MS = 10 * 60_000;
export const LIST_TIMEOUT_MS = 3_000;
const PHOTO_TIMEOUT_MS = 10_000;
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

const price = z.string().regex(/^\d{1,9}(\.\d{1,4})?$/);
const itemSchema = z.object({
  codigo: z.number().int().min(0).max(999_999_999),
  descricao: z.string().min(1),
  unidade: z.string(),
  preco_normal: price,
  preco_promocional: price,
  valido_ate: z.iso.date(),
  foto: z.string().regex(UPSTREAM_PHOTO_PATH),
});
const listSchema = z.object({ promocoes: z.array(z.unknown()) });

const fortalezaDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Fortaleza",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export type PromocoesDeps = {
  fetch: typeof fetch;
  now: () => number;
  cache: () => Pick<Cache, "match" | "put">;
};

export const defaultDeps: PromocoesDeps = {
  fetch: (input, init) => fetch(input, init),
  now: Date.now,
  cache: () => (caches as CacheStorage & { default: Cache }).default,
};

type Config = { url: string; headers: Record<string, string> };

type CachedList = { obtidoEm: number; promocoes: Promocao[] };

export function readConfig(): Config | null {
  const url = process.env.PROMOCOES_URL?.replace(/\/+$/, "");
  const key = process.env.PROMOCOES_CHAVE;
  const accessId = process.env.PROMOCOES_ACCESS_ID;
  const accessSecret = process.env.PROMOCOES_ACCESS_SECRET;
  if (!url || !key || !accessId || !accessSecret) return null;

  return {
    url,
    headers: {
      Authorization: `Bearer ${key}`,
      "CF-Access-Client-Id": accessId,
      "CF-Access-Client-Secret": accessSecret,
    },
  };
}

export function cacheKey(request: Request, path: string): string {
  return new URL(`/__cache${path}`, request.url).href;
}

export function warnFailure(message: string) {
  return (err: unknown) => console.warn(`[promocoes] ${message}:`, err instanceof Error ? err.name : "erro");
}

// "manual" keeps the Access headers from following a redirect to another host.
export function fetchUpstream(config: Config, path: string, timeoutMs: number, deps: PromocoesDeps) {
  return deps.fetch(`${config.url}${path}`, {
    headers: config.headers,
    redirect: "manual",
    signal: AbortSignal.timeout(timeoutMs),
  });
}

function toPromocao(item: unknown): Promocao[] {
  const parsed = itemSchema.safeParse(item);
  if (!parsed.success) return [];

  const { codigo, descricao, unidade, preco_normal, preco_promocional, valido_ate, foto } = parsed.data;
  const sha256 = foto.slice(foto.lastIndexOf("/") + 1);
  return [
    {
      codigo,
      descricao,
      unidade,
      preco_normal,
      preco_promocional,
      valido_ate,
      foto: `${LIST_PATH}/fotos/${codigo}/${sha256}`,
    },
  ];
}

async function loadList(request: Request, config: Config, deps: PromocoesDeps): Promise<Promocao[]> {
  const key = cacheKey(request, LIST_PATH);
  const hit = await deps.cache().match(key);
  const cached = hit ? ((await hit.json()) as CachedList) : null;
  if (cached && deps.now() - cached.obtidoEm < FRESH_MS) return cached.promocoes;

  try {
    const obtidoEm = deps.now();
    const upstream = await fetchUpstream(config, "/v1/site/promocoes", LIST_TIMEOUT_MS, deps);
    if (!upstream.ok) throw new Error(`status ${upstream.status}`);

    const promocoes = listSchema.parse(await upstream.json()).promocoes.flatMap(toPromocao);
    await deps
      .cache()
      .put(
        key,
        Response.json({ obtidoEm, promocoes } satisfies CachedList, {
          headers: { "Cache-Control": `max-age=${STALE_MS / 1000}` },
        }),
      )
      .catch(warnFailure("Falha ao guardar a lista"));
    return promocoes;
  } catch (err) {
    warnFailure("Falha ao consultar a lista")(err);
    return cached && deps.now() - cached.obtidoEm <= STALE_MS ? cached.promocoes : [];
  }
}

export async function promocoesVigentes(request: Request, deps: PromocoesDeps): Promise<Promocao[]> {
  const config = readConfig();
  const promocoes = config ? await loadList(request, config, deps) : [];
  const today = fortalezaDate.format(deps.now());

  return promocoes.filter((promocao) => promocao.valido_ate >= today);
}

async function listResponse(request: Request, deps: PromocoesDeps): Promise<Response> {
  return Response.json(
    { promocoes: await promocoesVigentes(request, deps) },
    { headers: { "Cache-Control": "no-store" } },
  );
}

async function readPhoto(upstream: Response): Promise<Blob | null> {
  if (!upstream.body) return null;

  const reader = upstream.body.getReader();
  const chunks: BlobPart[] = [];
  let totalBytes = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) return new Blob(chunks);

    totalBytes += value.byteLength;
    if (totalBytes > MAX_PHOTO_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
}

async function photoResponse(
  request: Request,
  codigo: string,
  sha256: string,
  deps: PromocoesDeps,
): Promise<Response> {
  const config = readConfig();
  if (!config) return new Response("Not found", { status: 404 });

  const key = cacheKey(request, `${LIST_PATH}/fotos/${codigo}/${sha256}`);
  const hit = await deps.cache().match(key);
  if (hit) return hit;

  try {
    const upstream = await fetchUpstream(config, `/v1/site/fotos/${codigo}/${sha256}`, PHOTO_TIMEOUT_MS, deps);
    if (upstream.status === 404) return new Response("Not found", { status: 404 });

    const type = upstream.headers.get("content-type");
    const photo =
      upstream.ok && (type === "image/jpeg" || type === "image/png") ? await readPhoto(upstream) : null;
    if (!type || !photo) return new Response("Bad gateway", { status: 502 });

    const response = new Response(photo, {
      headers: {
        "Content-Type": type,
        "Cache-Control": `public, max-age=${FRESH_MS / 1000}`,
        "X-Content-Type-Options": "nosniff",
      },
    });
    await deps.cache().put(key, response.clone()).catch(warnFailure("Falha ao guardar a foto"));
    return response;
  } catch (err) {
    warnFailure("Falha ao consultar a foto")(err);
    return new Response("Bad gateway", { status: 502 });
  }
}

export async function handlePromocoes(
  request: Request,
  deps: PromocoesDeps = defaultDeps,
): Promise<Response> {
  const { pathname } = new URL(request.url);
  const photo = PHOTO_PATH.exec(pathname);
  if (pathname !== LIST_PATH && !photo) return new Response("Not found", { status: 404 });

  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method not allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
  }

  return photo ? photoResponse(request, photo[1], photo[2], deps) : listResponse(request, deps);
}
