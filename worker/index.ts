import { handleContact } from "./contact";

export default {
  fetch(request: Request): Promise<Response> | Response {
    if (new URL(request.url).pathname === "/api/contact") return handleContact(request);
    return new Response("Not found", { status: 404 });
  },
};
