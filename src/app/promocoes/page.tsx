import type { Metadata } from "next";
import { whatsAppLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Promoções de material de construção em Parnamirim",
  description:
    "Promoções de materiais de construção da DELCA em Parnamirim/RN: preço, validade e atendimento pelo WhatsApp. Confira as ofertas do dia.",
  alternates: { canonical: "/promocoes" },
  openGraph: {
    title: "Promoções de material de construção em Parnamirim",
    description:
      "Promoções de materiais de construção da DELCA em Parnamirim/RN: preço, validade e atendimento pelo WhatsApp. Confira as ofertas do dia.",
    url: "/promocoes",
  },
};

export default function PromocoesPage() {
  return (
    <>
      <section className="bg-zinc-950 pt-28 pb-14 md:pb-16">
        <div className="container mx-auto px-6 max-w-6xl">
          <span className="inline-flex border-l-[3px] border-delca-orange pl-4 text-xs font-bold text-delca-orange tracking-[0.2em] uppercase">
            Ofertas
          </span>
          <h1 className="mt-4 font-display font-700 text-[clamp(1.8rem,4vw,3rem)] text-white leading-[1.05] uppercase tracking-wide">
            Promoções de material de construção em Parnamirim
          </h1>
          <p className="mt-6 max-w-2xl text-base md:text-lg text-zinc-300">
            Confira o preço e a validade de cada oferta. Para comprar ou tirar dúvidas, chame no WhatsApp.
          </p>
        </div>
      </section>
      <section className="py-14 md:py-16 bg-white" aria-label="Promoções">
        <div className="container mx-auto px-6 max-w-6xl">
          <ul
            id="promocoes"
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5"
            dangerouslySetInnerHTML={{ __html: "" }}
          />
          <p id="promocoes-reserva" className="text-zinc-800">
            Consulte as promoções de hoje pelo{" "}
            <a
              href={whatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-delca-orange underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-delca-orange"
            >
              WhatsApp
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
