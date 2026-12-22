'use client';

import { useEffect, useState } from 'react';
import { type Promocao } from '@/lib/promocoes';
import { PromocaoCard } from '@/components/PromocaoCard';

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

        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {promocoes.map((promocao) => (
            <PromocaoCard key={promocao.codigo} promocao={promocao} />
          ))}
        </ul>

        <p className="mt-8 text-center">
          <a
            href="/promocoes"
            className="text-sm font-bold text-delca-orange underline underline-offset-4 hover:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-delca-orange motion-safe:transition-colors"
          >
            Ver página de promoções
          </a>
        </p>
      </div>
    </section>
  );
};

export default PromotionsSection;
