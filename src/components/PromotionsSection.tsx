'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { formatPreco, formatValidade, promocaoWhatsAppLink, type Promocao } from '@/lib/promocoes';

const REFRESH_MS = 5 * 60_000;

const PromotionsSection = () => {
  const [promocoes, setPromocoes] = useState<Promocao[]>([]);

  useEffect(() => {
    let lastLoad = 0;

    const load = async () => {
      lastLoad = Date.now();
      try {
        const response = await fetch('/api/promocoes');
        if (!response.ok) throw new Error();
        const body: { promocoes: Promocao[] } = await response.json();
        setPromocoes(body.promocoes);
      } catch {
        setPromocoes([]);
      }
    };

    const timer = setInterval(() => {
      if (document.visibilityState === 'visible') load();
    }, REFRESH_MS);
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible' && Date.now() - lastLoad >= REFRESH_MS) load();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    load();

    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  if (promocoes.length === 0) return null;

  return (
    <section id="promotions" aria-labelledby="promotions-title" className="py-14 md:py-16 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-10">
          <span className="inline-flex border-l-[3px] border-delca-orange pl-4 text-xs font-bold text-delca-orange tracking-[0.2em] uppercase">
            Ofertas
          </span>
          <h2
            id="promotions-title"
            className="mt-4 font-display font-700 text-[clamp(1.8rem,4vw,3rem)] text-zinc-950 leading-[1.05] uppercase tracking-wide"
          >
            Promoções
          </h2>
        </div>

        <ul className="flex gap-5 overflow-x-auto snap-x scroll-px-1 p-1 pb-4">
          {promocoes.map((promocao) => (
            <li key={promocao.codigo} className="relative w-64 flex-shrink-0 snap-start lg:w-60">
              <a
                href={promocaoWhatsAppLink(promocao)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white hover:border-gray-300 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-delca-orange motion-safe:transition-all motion-safe:duration-200"
              >
                <div className="relative h-44 w-full border-b border-gray-100">
                  <Image src={promocao.foto} alt={promocao.descricao} fill loading="lazy" className="object-contain p-4" />
                </div>
                <div className="flex flex-grow flex-col p-5">
                  <h3 className="line-clamp-3 break-words text-sm font-bold text-zinc-800 group-hover:text-delca-orange">
                    {promocao.descricao}
                  </h3>
                  <div className="mt-auto pt-3">
                    <p className="text-xs text-slate-500">
                      <span className="sr-only">De </span>
                      <s>{formatPreco(promocao.preco_normal)}</s>
                    </p>
                    <p className="text-slate-500">
                      <span className="sr-only">Por </span>
                      <strong className="font-display text-2xl text-delca-orange">
                        {formatPreco(promocao.preco_promocional)}
                      </strong>
                      {promocao.unidade && <span className="text-xs"> / {promocao.unidade}</span>}
                    </p>
                    <p className="mt-2 text-xs text-slate-500">válido até {formatValidade(promocao.valido_ate)}</p>
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default PromotionsSection;
