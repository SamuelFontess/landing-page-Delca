import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { productsData } from "@/data/products";
import { DELIVERY_AREAS, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return productsData.map(({ slug }) => ({ categoria: slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoria: string }>;
}): Promise<Metadata> {
  const { categoria } = await params;
  const data = productsData.find((item) => item.slug === categoria)!;
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: `${SITE_URL}/produtos/${data.slug}` },
  };
}

const label = "inline-flex border-l-[3px] border-delca-orange pl-4 text-xs font-bold text-delca-orange tracking-[0.2em] uppercase";

const CategoryPage = async ({
  params,
}: {
  params: Promise<{ categoria: string }>;
}) => {
  const { categoria } = await params;
  const data = productsData.find((item) => item.slug === categoria)!;
  const others = productsData.filter((item) => item.slug !== categoria);
  const pageUrl = `${SITE_URL}/produtos/${data.slug}`;
  const whatsapp = `https://wa.me/5584996200389?text=${encodeURIComponent(data.whatsapp)}`;

  return (
    <div className="bg-white">
      <section className="bg-zinc-950 pt-28 pb-14">
        <div className="container mx-auto px-6 max-w-6xl">
          <nav aria-label="Trilha de navegação" className="text-sm text-zinc-500">
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link href="/" className="hover:text-white transition-colors duration-200">
                  Início
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-zinc-300">{data.category}</li>
            </ol>
          </nav>
          <span className={`${label} mt-8`}>Catálogo</span>
          <h1 className="mt-4 font-display font-700 text-[clamp(1.8rem,4vw,3rem)] text-white leading-[1.05] uppercase tracking-wide">
            {data.h1}
          </h1>
          {data.intro.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-sm text-zinc-400 max-w-3xl leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid gap-5 md:grid-cols-2 items-start">
            {data.products.map((product) => (
              <article
                key={product.name}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col sm:flex-row"
              >
                <div className="relative w-full sm:w-56 h-44 sm:h-auto flex-shrink-0 bg-white border-b sm:border-b-0 sm:border-r border-gray-100">
                  <Image
                    src={product.image}
                    alt={`${product.name} — DELCA Construções, Parnamirim RN`}
                    fill
                    style={{ objectFit: "contain" }}
                    className="p-4"
                  />
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <h2 className="text-lg font-bold text-zinc-800">{product.name}</h2>
                  <p className="mt-2 text-sm text-slate-500 leading-relaxed">{product.description}</p>
                  <ul className="mt-3 space-y-1.5">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-xs text-slate-500">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-delca-orange flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-14">
        <div className="container mx-auto px-6 max-w-6xl grid gap-5 md:grid-cols-2 items-start">
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6">
            <h2 className="font-display font-700 text-xl text-zinc-950 uppercase tracking-wide flex items-center gap-2">
              <MapPin className="w-5 h-5 text-delca-orange" />
              Regiões de entrega
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {DELIVERY_AREAS.map((area) => (
                <li key={area} className="px-3 py-1 rounded-lg bg-white border border-gray-200 text-xs text-slate-600">
                  {area}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-zinc-950 rounded-2xl p-6 flex flex-col h-full">
            <h2 className="font-display font-700 text-xl text-white uppercase tracking-wide">
              Precisa de orçamento?
            </h2>
            <p className="mt-2 text-sm text-zinc-500 leading-relaxed">
              Fale com a nossa equipe pelo WhatsApp e tire dúvidas sobre os itens desta página.
            </p>
            <ul className="mt-4 space-y-2">
              <li>
                <a href="/promocoes" className="text-sm text-white font-semibold hover:text-delca-orange transition-colors duration-200">
                  Ver promoções
                </a>
              </li>
              {others.map((other) => (
                <li key={other.slug}>
                  <Link
                    href={`/produtos/${other.slug}`}
                    className="text-sm text-zinc-300 hover:text-delca-orange transition-colors duration-200"
                  >
                    {other.h1}
                  </Link>
                </li>
              ))}
            </ul>
            <Button asChild size="sm" className="mt-6 self-start bg-delca-orange hover:bg-delca-orange/90 text-white font-semibold px-6 h-10 rounded-lg">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                Falar no WhatsApp
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: data.category, item: pageUrl },
            ],
          }),
        }}
      />
    </div>
  );
};

export default CategoryPage;
