import { createElement as h } from "react";
import type { Product, ProductOption } from "../data/products.ts";
import { whatsAppLink } from "../lib/site.ts";

const rowClass =
  "grid min-h-11 grid-cols-[1fr_auto_auto] items-center gap-x-3 border-t border-gray-100 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-delca-orange";

const buttonClass =
  "rounded-lg bg-emerald-700 px-3 py-2 text-xs font-bold text-white group-hover:bg-emerald-800 motion-safe:transition-colors";

export function optionMessage({ codigo, nomeCompleto, venda }: ProductOption): string {
  return `Olá! Vi no site: ${nomeCompleto}, ${venda} (código ${codigo}).`;
}

function row(message: string, nome: string, venda: string | null, price: ReturnType<typeof h> | null) {
  return h(
    "a",
    { href: whatsAppLink(message), target: "_blank", rel: "noopener noreferrer", className: `group ${rowClass}` },
    h(
      "span",
      { className: "min-w-0 break-words" },
      h("span", { className: "block text-sm font-semibold text-zinc-800 group-hover:text-delca-orange" }, nome),
      venda && h("span", { className: "block text-xs text-slate-500" }, venda),
    ),
    price ?? h("span"),
    h("span", { className: buttonClass }, "Pedir"),
  );
}

// O Worker preenche os preços e esconde opções no HTML: os spans vazios com
// dangerouslySetInnerHTML e o atributo hidden sobrevivem à hidratação do React.
export function ProductOptions({ product }: { product: Product }) {
  const { name, options, outroModelo } = product;
  return h(
    "div",
    { className: "mt-3" },
    h(
      "ul",
      null,
      options.map((option) =>
        h(
          "li",
          { key: option.codigo, "data-opcao": option.codigo },
          row(
            optionMessage(option),
            option.nome,
            option.venda,
            h("span", {
              "data-preco": option.codigo,
              className: "whitespace-nowrap text-base font-bold text-orange-700",
              dangerouslySetInnerHTML: { __html: "" },
            }),
          ),
        ),
      ),
      outroModelo && h("li", { key: "outro" }, row(outroModelo, "Outro modelo", null, null)),
    ),
    !outroModelo &&
      h(
        "p",
        { "data-reserva": options.map((option) => option.codigo).join(","), hidden: true },
        h(
          "a",
          {
            href: whatsAppLink(`Olá! Vim pelo site e quero saber sobre ${name}.`),
            target: "_blank",
            rel: "noopener noreferrer",
            className:
              "flex min-h-11 items-center justify-center rounded-lg bg-emerald-700 px-3 text-sm font-bold text-white hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-delca-orange",
          },
          "Pedir no WhatsApp",
        ),
      ),
  );
}
