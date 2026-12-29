import { handleContact } from "./contact";
import { handlePromocoes } from "./promocoes";
import { handlePromocoesPage } from "./promocoes-page";
import { handleProdutosPage } from "./produtos-page";

type Env = { ASSETS: Fetcher };

export default {
  fetch(request: Request, env: Env): Promise<Response> | Response {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/contact") return handleContact(request);
    if (pathname === "/api/promocoes" || pathname.startsWith("/api/promocoes/")) return handlePromocoes(request);
    if (pathname === "/promocoes" || pathname === "/promocoes/") return handlePromocoesPage(request, env);
    if (pathname.startsWith("/produtos/")) return handleProdutosPage(request, env);
    return new Response("Not found", { status: 404 });
  },
};
