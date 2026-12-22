import { handleContact } from "./contact";
import { handlePromocoes } from "./promocoes";

export default {
  fetch(request: Request): Promise<Response> | Response {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/contact") return handleContact(request);
    if (pathname === "/api/promocoes" || pathname.startsWith("/api/promocoes/")) return handlePromocoes(request);
    return new Response("Not found", { status: 404 });
  },
};
