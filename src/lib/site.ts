export const SITE_URL = "https://www.delcaconstrucoes.com.br";

export const SITE_NAME = "DELCA Construções";

export const SITE_TITLE =
  "Material de Construção em Parnamirim, RN | DELCA";

export const SITE_DESCRIPTION =
  "Cimento, tijolo, areia, piso, tinta e ferragens, com entrega em Parnamirim e região. Peça seu orçamento pelo WhatsApp: (84) 99620-0389.";

// O AtendeZap marca a origem "Site" por entry_point=site ou, se o WhatsApp não repassar, por "Vi no site", "Vim pelo site" ou "(código N)" no texto.
// Não use wa.me: o redirecionamento dele descarta app e entry_point.
const WHATSAPP_URL = "https://api.whatsapp.com/send";

export function isWhatsAppLink(href: string): boolean {
  return href.startsWith(WHATSAPP_URL);
}

export function whatsAppLink(message = "Olá! Vim pelo site e gostaria de fazer um orçamento ou tirar uma dúvida."): string {
  return `${WHATSAPP_URL}?phone=5584996200389&text=${encodeURIComponent(message)}&app=site&entry_point=site`;
}

export const OG_IMAGE = "/opengraph.jpeg";

export function pageMetadata(title: string, description: string, path: string) {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      images: [{ url: OG_IMAGE, width: 1200, height: 630 }],
      locale: "pt_BR",
      type: "website" as const,
    },
    twitter: { card: "summary_large_image" as const, title, description, images: [OG_IMAGE] },
  };
}

export const GA4_MEASUREMENT_ID = "G-MVX7ZR1BM9";

export const CLARITY_PROJECT_ID = "zmzvw5ssqp";

export const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/DELCA+Material+de+Constru%C3%A7%C3%A3o/@-5.941464,-35.2512114,20.25z/data=!4m12!1m5!3m4!2zNcKwNTYnMjkuMSJTIDM1wrAxNScwNC4yIlc!8m2!3d-5.9414184!4d-35.2511527!3m5!1s0x7b2578702be1e7b:0x12fcdaf5d2f42efc!8m2!3d-5.9414779!4d-35.2511315!16s%2Fg%2F11b6tbwgy2";

export const STORE_GEO = {
  latitude: -5.9414184,
  longitude: -35.2511527,
};

export const AGGREGATE_RATING = {
  ratingValue: 4.6,
  reviewCount: 200,
};

export const DELIVERY_AREAS = [
  "Bela Parnamirim",
  "Boa Esperança",
  "Cajupiranga",
  "Centro",
  "Cohabinal",
  "Cotovelo",
  "Emaús",
  "Encanto Verde",
  "Jardim Planalto",
  "Liberdade",
  "Monte Castelo",
  "Nova Esperança",
  "Nova Parnamirim",
  "Parque das Árvores",
  "Parque das Nações",
  "Parque de Exposições",
  "Parque do Jiqui",
  "Passagem de Areia",
  "Pirangi",
  "Pium",
  "Rosa dos Ventos",
  "Santa Tereza",
  "Santos Reis",
  "Taborda",
  "Vale do Sol",
  "Vida Nova",
];
