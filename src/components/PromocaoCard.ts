import { createElement as h } from "react";
import { formatPreco, formatValidade, promocaoWhatsAppLink, type Promocao } from "../lib/promocoes.ts";

export function PromocaoCard({ promocao }: { promocao: Promocao }) {
  return h(
    "li",
    null,
    h(
      "a",
      {
        href: promocaoWhatsAppLink(promocao),
        target: "_blank",
        rel: "noopener noreferrer",
        className:
          "group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white hover:border-gray-300 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-delca-orange motion-safe:transition-all motion-safe:duration-200",
      },
      h(
        "div",
        { className: "relative h-36 sm:h-44 w-full border-b border-gray-100" },
        h("img", {
          src: promocao.foto,
          alt: promocao.descricao,
          width: 176,
          height: 176,
          loading: "lazy",
          decoding: "async",
          className: "h-full w-full object-contain p-4",
        }),
      ),
      h(
        "div",
        { className: "flex flex-grow flex-col p-3 sm:p-5" },
        h(
          "h3",
          { className: "line-clamp-3 break-words text-sm font-bold text-zinc-800 group-hover:text-delca-orange" },
          promocao.descricao,
        ),
        h(
          "div",
          { className: "mt-auto pt-3" },
          h("p", { className: "text-xs text-slate-500" }, h("span", { className: "sr-only" }, "De "), h("s", null, formatPreco(promocao.preco_normal))),
          h(
            "p",
            { className: "whitespace-nowrap" },
            h("span", { className: "sr-only" }, "Por "),
            h("strong", { className: "font-display text-xl text-delca-orange sm:text-2xl" }, formatPreco(promocao.preco_promocional)),
          ),
          // Linha reservada mesmo sem unidade, para o preço alinhar com o dos cartões vizinhos.
          h("p", { className: "min-h-4 truncate text-xs text-slate-500" }, promocao.unidade && `por ${promocao.unidade}`),
          h("p", { className: "mt-1 text-xs text-slate-500" }, `válido até ${formatValidade(promocao.valido_ate)}`),
          h(
            "span",
            {
              className:
                "mt-3 flex items-center justify-center rounded-lg bg-emerald-700 px-2 py-2.5 text-center text-xs font-bold text-white group-hover:bg-emerald-800 sm:text-sm motion-safe:transition-colors",
            },
            "Pedir no WhatsApp",
          ),
        ),
      ),
    ),
  );
}
