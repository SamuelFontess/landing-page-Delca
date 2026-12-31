import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductOptions } from "@/components/ProductOptions";
import { productAnchor, productsData } from "@/data/products";
import { DELIVERY_AREAS, pageMetadata, SITE_URL, whatsAppLink } from "@/lib/site";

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
  return pageMetadata(data.title, data.description, `/produtos/${data.slug}`);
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
  const whatsapp = whatsAppLink(data.whatsapp);

  return (
    <div className="bg-white">
      <section className="bg-zinc-950 pt-28 pb-14">
        <div className="container mx-auto px-6 max-w-6xl">
          <nav aria-label="Trilha de navegação" className="text-sm text-zinc-500">
            <ol className="flex flex-wrap gap-2">
              <li>
                {/* Link comum: com o do Next, voltar para cá remonta a página sem os preços postos pelo Worker. */}
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a href="/" className="hover:text-white transition-colors duration-200">
                  Início
                </a>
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
          <div className="grid gap-5 md:grid-cols-2">
            {data.products.map((product) => (
              <article
                key={product.name}
                id={productAnchor(product.name)}
                className="scroll-mt-6 bg-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col sm:flex-row md:flex-col lg:flex-row"
              >
                <div className="relative w-full sm:w-40 md:w-full lg:w-40 h-44 sm:h-auto md:h-44 lg:h-auto flex-shrink-0 bg-white border-b sm:border-b-0 sm:border-r md:border-b md:border-r-0 lg:border-b-0 lg:border-r border-gray-100">
                  <Image
                    src={product.image}
                    alt={`${product.name} — DELCA Construções, Parnamirim RN`}
                    fill
                    style={{ objectFit: "contain" }}
                    className="p-4"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-grow min-w-0">
                  <h2 className="text-lg font-bold text-zinc-800">{product.name}</h2>
                  <ProductOptions product={product} />
                  <p className="mt-3 text-sm text-slate-500 leading-relaxed">{product.description}</p>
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
