export type Promocao = {
  codigo: number;
  descricao: string;
  unidade: string;
  preco_normal: string;
  preco_promocional: string;
  valido_ate: string;
  foto: string;
};

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatPreco(preco: string): string {
  return currency.format(Number(preco));
}

export function formatValidade(validoAte: string): string {
  const [, month, day] = validoAte.split("-");
  return `${day}/${month}`;
}

export function promocaoWhatsAppLink({ codigo, descricao }: Pick<Promocao, "codigo" | "descricao">): string {
  const message = `Olá! Tenho interesse na promoção: ${descricao} (código ${codigo}).`;
  return `https://wa.me/5584996200389?text=${encodeURIComponent(message)}`;
}
