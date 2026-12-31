import type { ElementType } from 'react';
import { BrickWall, PaintBucket, Wrench, ShowerHead } from 'lucide-react';

export interface ProductOption {
  codigo: number;
  nome: string;
  nomeCompleto: string;
  venda: string;
  multiplicador?: number;
}

export interface Product {
  name: string;
  image: string;
  features: string[];
  description: string;
  options: ProductOption[];
  outroModelo?: string;
}

export interface ProductCategory {
  category: string;
  slug: string;
  title: string;
  description: string;
  h1: string;
  intro: [string, string];
  whatsapp: string;
  icon: ElementType;
  color: string;
  products: Product[];
}

export function productAnchor(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const productsData: ProductCategory[] = [
  {
    category: "Material Básico",
    slug: "material-basico",
    title: "Material Básico de Construção em Parnamirim | DELCA",
    description: "Cimento, tijolo, areia, brita, treliça, telha e caixa d'água em Parnamirim, RN. Veja os preços da DELCA e peça pelo WhatsApp.",
    h1: "Material Básico de Construção em Parnamirim",
    intro: [
      "O material básico é a base de qualquer obra: cimento, areia e brita fazem o concreto, o tijolo levanta as paredes, a treliça reforça lajes e vigas, e a telha e a caixa d'água fecham a cobertura e o abastecimento de água.",
      "Para pedir o orçamento, já separe o que muda de uma obra para outra: a quantidade de sacos de cimento, a areia (fina, média ou grossa), a brita (0, 1 ou 2) e o tamanho da caixa d'água. Aqui você também encontra a pintura asfáltica, usada para impermeabilizar baldrames contra a umidade. Se tiver dúvida entre as opções, fale com a nossa equipe.",
    ],
    whatsapp: "Olá! Vim pelo site e quero um orçamento de material básico (cimento, areia, tijolo) para minha obra.",
    icon: BrickWall,
    color: "bg-delca-orange",
    products: [
      { name: "Cimento", image: "/products/Material-basico/cimento.webp", features: ["Cimento CP V, saco de 40 kg", "Alta resistência estrutural", "Secagem rápida para obras ágeis"], description: "Cimento de alta performance em Parnamirim. Trabalhamos com o CP V, em saco de 40 kg, ideal para sua obra. Nossa entrega rápida em Parnamirim e região garante que você tenha o material para sua construção civil com o melhor preço. Garanta a fundação da sua obra com nosso cimento de alta resistência estrutural.", options: [
        { codigo: 663, nome: "Cimento CP V", nomeCompleto: "Cimento CP V", venda: "saco 40 kg" },
      ] },
      { name: "Tijolo Cerâmico", image: "/products/Material-basico/tijolo.webp", features: ["Excelente isolamento térmico", "Ideal para alvenaria de vedação", "Material leve e resistente"], description: "Procurando tijolo cerâmico em Parnamirim? Nossos tijolos são de alta qualidade e perfeitos para a alvenaria de vedação. Atendemos Parnamirim e Cajupiranga com o melhor preço de tijolo da região, com material leve e resistente para sua construção.", options: [
        { codigo: 27, nome: "Tijolo 8 furos", nomeCompleto: "Tijolo cerâmico de 8 furos", venda: "milheiro", multiplicador: 1000 },
        { codigo: 5703, nome: "Tijolo branco", nomeCompleto: "Tijolo branco", venda: "milheiro", multiplicador: 1000 },
      ] },
      { name: "Areia (Fina, Média e Grossa)", image: "/products/Material-basico/areia.webp", features: ["Pura e livre de impurezas", "Ideal para concreto e reboco", "Disponível em diversas granulometrias"], description: "Areia lavada de alta qualidade para todas as etapas da sua obra. Com entrega de areia em Parnamirim, Cajupiranga e Pium, fornecemos areia pura e livre de impurezas, ideal para concreto e reboco. Temos areia fina, média e grossa para a sua construção.", options: [
        { codigo: 809, nome: "Areia lavada", nomeCompleto: "Areia lavada", venda: "m³" },
        { codigo: 33510, nome: "Areia", nomeCompleto: "Areia", venda: "saco" },
      ] },
      { name: "Brita", image: "/products/Material-basico/brita.webp", features: ["Granulometria uniforme (0, 1 e 2)", "Alta resistência para fundações", "Essencial para lajes e vigas"], description: "Brita de alta durabilidade para estruturas de concreto. Se você precisa comprar brita em Parnamirim ou Pium, garantimos granulometria uniforme (0, 1 e 2) e alta resistência para fundações, lajes e vigas. A solução ideal para sua construção.", options: [
        { codigo: 817, nome: "Brita", nomeCompleto: "Brita rocha", venda: "m³" },
        { codigo: 33529, nome: "Brita", nomeCompleto: "Brita", venda: "saco" },
      ] },
      { name: "Treliça", image: "/products/Material-basico/Trelica.webp", features: ["Aço nervurado de alta aderência", "Segurança para lajes e vigas", "Conforme norma ABNT"], description: "Treliça de aço para garantir a segurança da sua estrutura. Se você busca por treliças baratas em Parnamirim, temos produtos conforme a norma ABNT. Nossas treliças de aço nervurado de alta aderência são perfeitas para lajes e vigas da sua obra.", options: [
        { codigo: 43, nome: "Treliça TM 8", nomeCompleto: "Treliça TM 8", venda: "peça 6 m" },
        { codigo: 17086, nome: "Coluna de aço 8 mm 7x14", nomeCompleto: "Coluna de aço para concreto armado 8 mm (5/16) 7x14", venda: "peça" },
        { codigo: 17069, nome: "Coluna de aço 10 mm 7x17", nomeCompleto: "Coluna de aço para concreto armado 10 mm (3/8) 7x17", venda: "peça 6 m" },
      ] },
      { name: "Pintura Asfáltica", image: "/products/Material-basico/pintura-asfaltica.webp", features: ["Impermeabilização de baldrames", "Proteção contra umidade", "Fácil aplicação"], description: "Pintura asfáltica para impermeabilização de baldrames. Proteja sua fundação contra umidade e infiltrações com nosso produto em Parnamirim. Solução eficaz e de fácil aplicação para garantir a durabilidade da sua construção.", options: [
        { codigo: 11347, nome: "Primer asfáltico", nomeCompleto: "Pintura asfáltica Primer", venda: "1 L" },
        { codigo: 43129, nome: "Pintura asfáltica Acqua", nomeCompleto: "Pintura asfáltica Acqua", venda: "galão 3,6 L" },
        { codigo: 12750, nome: "Pintura asfáltica Acqua Quartzolit", nomeCompleto: "Pintura asfáltica Acqua Quartzolit", venda: "18 L" },
      ] },
      { name: "Telha de Fibrocimento", image: "/products/Material-basico/telha-fibrocimento.webp", features: ["Cobertura durável e econômica", "Resistente a intempéries", "Ótimo custo-benefício"], description: "Telha de fibrocimento para uma cobertura segura e econômica. A melhor opção para telhados em Parnamirim e região, nossas telhas são duráveis e resistentes a intempéries, oferecendo o melhor custo-benefício para sua obra.", options: [
        { codigo: 5010, nome: "Telha 2,44 x 0,50 m, 4 mm", nomeCompleto: "Telha de fibrocimento 2,44 x 0,50 m, 4 mm", venda: "unidade" },
        { codigo: 9759, nome: "Telha Eternit 1,83 x 1,10 m, 6 mm", nomeCompleto: "Telha ondulada Eternit 1,83 x 1,10 m, 6 mm", venda: "unidade" },
        { codigo: 33650, nome: "Telha Eternit 2,44 x 1,10 m, 6 mm", nomeCompleto: "Telha ondulada Eternit 2,44 x 1,10 m, 6 mm", venda: "unidade" },
      ] },
      { name: "Caixa d'Água", image: "/products/Material-basico/caixa-dagua.webp", features: ["Marca Fortlev", "Capacidade de 500L a 5.000L", "Fácil instalação e vedação segura"], description: "Caixa d'água da marca Fortlev para garantir o abastecimento da sua casa. Com entrega em Parnamirim, temos modelos de 500L, 1.000L, 2.000L e 5.000L. É a solução completa para o sistema de água da sua construção.", options: [
        { codigo: 4219, nome: "Fortlev 500 L", nomeCompleto: "Caixa d'água Fortlev 500 L", venda: "unidade" },
        { codigo: 4200, nome: "Fortlev 1.000 L", nomeCompleto: "Caixa d'água Fortlev 1.000 L", venda: "unidade" },
        { codigo: 11827, nome: "Fortlev 2.000 L", nomeCompleto: "Caixa d'água Fortlev 2.000 L", venda: "unidade" },
        { codigo: 32115, nome: "Fortlev 5.000 L", nomeCompleto: "Caixa d'água Fortlev 5.000 L", venda: "unidade" },
      ] },
    ],
  },
  {
    category: "Acabamento",
    slug: "acabamento",
    title: "Acabamento para Obra em Parnamirim, RN | DELCA",
    description: "Tinta acrílica, porcelanato, argamassa, rejunte, vaso sanitário, massa corrida, textura e luminária de LED em Parnamirim. Veja preços e peça pelo WhatsApp.",
    h1: "Materiais de Acabamento em Parnamirim",
    intro: [
      "O acabamento é a etapa que dá aspecto e conforto à obra: piso, pintura, rejunte e louças definem o resultado final de cada cômodo. Por isso costuma ser a fase em que a escolha entre as opções mais pesa no visual da casa.",
      "Para paredes internas, a massa corrida deixa a superfície lisa antes da tinta acrílica; em áreas externas, a textura protege e disfarça imperfeições. Para assentar porcelanato ou pedra, use argamassa AC-III e termine com rejunte flexível, que é impermeável e anti-fungos.",
    ],
    whatsapp: "Olá! Vim pelo site e quero um orçamento de material de acabamento (tinta, piso, argamassa).",
    icon: PaintBucket,
    color: "bg-delca-blue",
    products: [
      { name: "Tinta Acrílica", image: "/products/Acabamento/tinta.webp", features: ["Acabamento fosco aveludado", "Excelente cobertura e rendimento", "Lavável e resistente"], description: "Tinta acrílica de alta qualidade para renovar seus ambientes. Oferecemos as melhores marcas de tintas e acabamentos em Cajupiranga, com excelente cobertura e rendimento. A solução ideal para a pintura da sua casa.", options: [
        { codigo: 45806, nome: "Hidrotintas Demais branco neve", nomeCompleto: "Tinta Hidrotintas Demais branco neve", venda: "15 L" },
        { codigo: 30376, nome: "Supercolor externa neve", nomeCompleto: "Tinta externa Supercolor neve", venda: "balde 15 L" },
        { codigo: 47151, nome: "Rendimento Extra branco", nomeCompleto: "Tinta Rendimento Extra branco", venda: "18 L" },
        { codigo: 46016, nome: "Eucatex para piso, cinza", nomeCompleto: "Tinta acrílica para piso Eucatex cinza", venda: "15 L" },
      ] },
      { name: "Piso Porcelanato", image: "/products/Acabamento/porcelanato.webp", features: ["Design moderno e sofisticado", "Alta durabilidade e resistência", "Ideal para áreas internas"], description: "Piso porcelanato para um acabamento elegante e durável. Temos uma grande variedade de pisos cerâmicos e porcelanatos em Cajupiranga, com design moderno e alta durabilidade para sua reforma.", options: [
        { codigo: 44923, nome: "Porcelanato White mate 94,5 cm", nomeCompleto: "Piso porcelanato Techn White mate 94,5 cm", venda: "m²" },
        { codigo: 44441, nome: "Cerâmica Ipanema cinza 46x46", nomeCompleto: "Piso cerâmico Ipanema cinza 46x46", venda: "m²" },
        { codigo: 43459, nome: "Cerâmica Neve 46x46", nomeCompleto: "Piso cerâmico Neve Cerbras 46x46", venda: "m²" },
      ] },
      { name: "Argamassa AC-III", image: "/products/Acabamento/argamassa.webp", features: ["Ideal para porcelanatos e pedras", "Uso interno e externo", "Máxima aderência e flexibilidade"], description: "Argamassa AC-III para assentamento de pisos e revestimentos. Ideal para porcelanatos e pedras, com máxima aderência e flexibilidade. O material perfeito para a sua reforma ou construção.", options: [
        { codigo: 21253, nome: "Supercola AC-III", nomeCompleto: "Argamassa Supercola AC-III", venda: "saco 15 kg" },
        { codigo: 33049, nome: "Quartzolit AC-III branca", nomeCompleto: "Argamassa Quartzolit AC-III branca Premium", venda: "saco 20 kg" },
        { codigo: 5029, nome: "Supercola AC-II", nomeCompleto: "Argamassa Supercola AC-II", venda: "saco 15 kg" },
      ] },
      { name: "Rejunte Flexível", image: "/products/Acabamento/rejunte.webp", features: ["Acabamento liso e uniforme", "Impermeável e anti-fungos", "Disponível em várias cores"], description: "Rejunte flexível para um acabamento perfeito em pisos e revestimentos em Cajupiranga. Nosso rejunte é impermeável e anti-fungos, garantindo proteção contra mofo e infiltrações na sua reforma.", options: [
        { codigo: 46338, nome: "Para cerâmica, branco", nomeCompleto: "Rejunte cerâmica Extra Flex branco", venda: "pacote 1 kg" },
        { codigo: 46334, nome: "Para porcelanato, branco", nomeCompleto: "Rejunte Extraporcelanato branco", venda: "pacote 1 kg" },
        { codigo: 45587, nome: "Epóxi platina", nomeCompleto: "Rejunte epóxi platina", venda: "1 kg" },
      ] },
      { name: "Vaso Sanitário com Caixa", image: "/products/Acabamento/vaso.webp", features: ["Design moderno e clean", "Descarga ecológica com duplo acionamento", "Economia de água garantida"], description: "Vaso sanitário com caixa acoplada, unindo design e sustentabilidade. Temos modelos com descarga ecológica em Parnamirim, que garantem economia de água na sua reforma.", options: [
        { codigo: 44064, nome: "Dimar Wind 6 L", nomeCompleto: "Bacia com caixa acoplada Dimar Wind branca 6 L", venda: "conjunto" },
        { codigo: 44063, nome: "Dimar Wind Eco 3/6 L", nomeCompleto: "Bacia com caixa acoplada Dimar Wind Eco branca 3/6 L", venda: "conjunto" },
        { codigo: 44541, nome: "Fit Plus branco", nomeCompleto: "Vaso sanitário Fit Plus branco", venda: "kit completo" },
      ] },
      { name: "Massa Corrida", image: "/products/Acabamento/massa.webp", features: ["Corrige e nivela paredes", "Acabamento liso e perfeito", "Fácil de lixar"], description: "Massa corrida para preparar suas paredes para a pintura. Se você busca por tintas e massas para parede em Parnamirim e Cajupiranga, oferecemos a melhor solução para corrigir e nivelar suas paredes, com um acabamento liso e perfeito.", options: [
        { codigo: 1325, nome: "Hidrotintas", nomeCompleto: "Massa corrida Hidrotintas", venda: "20 kg" },
        { codigo: 30562, nome: "Hidrotintas", nomeCompleto: "Massa corrida Hidrotintas", venda: "5 kg" },
        { codigo: 16500, nome: "Massa acrílica Hidrotintas", nomeCompleto: "Massa acrílica Hidrotintas", venda: "20 kg" },
      ] },
      { name: "Textura", image: "/products/Acabamento/textura.webp", features: ["Cria efeitos decorativos", "Protege e disfarça imperfeições", "Uso interno e externo"], description: "Textura para paredes em Parnamirim que adiciona estilo e proteção. Diversas opções de acabamento para a sua casa, disfarçando imperfeições e criando efeitos decorativos, seja em ambientes internos ou externos.", options: [
        { codigo: 45918, nome: "Lisa externa branco neve", nomeCompleto: "Textura lisa externa branco neve", venda: "20 kg" },
        { codigo: 45916, nome: "Rústica branco neve", nomeCompleto: "Textura rústica branco neve", venda: "20 kg" },
        { codigo: 46021, nome: "Eucatex lisa branca", nomeCompleto: "Textura lisa branca Eucatex", venda: "6 kg" },
      ] },
      { name: "Luminária de LED", image: "/products/Acabamento/led.webp", features: ["Iluminação eficiente e uniforme", "Baixo consumo de energia", "Luz branca para ambientes modernos"], description: "Luminária de LED para iluminar seus espaços com economia e estilo. Encontre as melhores soluções de iluminação em Parnamirim, com baixo consumo de energia e luz branca para ambientes modernos na sua reforma.", options: [
        { codigo: 44577, nome: "Painel 12 W redondo de sobrepor", nomeCompleto: "Painel de LED redondo de sobrepor Lys 12 W 6500K branco", venda: "unidade" },
        { codigo: 35637, nome: "Painel 18 W redondo de sobrepor", nomeCompleto: "Painel de LED redondo de sobrepor Lys 18 W 6500K branco", venda: "unidade" },
        { codigo: 1988, nome: "Painel 12 W quadrado de embutir", nomeCompleto: "Painel de LED quadrado de embutir Lys 12 W 6500K branco", venda: "unidade" },
      ] },
    ],
  },
  {
    category: "Ferragens",
    slug: "ferragens",
    title: "Ferragens e Ferramentas em Parnamirim, RN | DELCA",
    description: "Fechadura, dobradiça, cadeado, arame recozido, serra mármore, carrinho de mão, escada e trena em Parnamirim. Veja preços e peça pelo WhatsApp.",
    h1: "Ferragens e Ferramentas em Parnamirim",
    intro: [
      "Ferragens e ferramentas são os itens que fazem a obra andar e ficam fixados nela: fechaduras, dobradiças e cadeados ficam em portas e portões, enquanto serra, carrinho, escada e trena ajudam do início ao fim do serviço.",
      "Escolha pelo uso. A dobradiça de aço é indicada para portas de madeira, o cadeado para portões e o arame recozido para amarrar a ferragem do concreto. Para cortar cerâmica, porcelanato e pedra, use a serra mármore; para levar material de um lado a outro, o carrinho de mão. A escada de alumínio tem opções de 5 e 7 degraus, com pés antiderrapantes.",
    ],
    whatsapp: "Olá! Vim pelo site e quero um orçamento de ferragens e ferramentas para minha obra.",
    icon: Wrench,
    color: "bg-delca-red",
    products: [
      { name: "Fechadura para Porta", image: "/products/Ferragens/fechadura.webp", features: ["Modelos cromados e digital", "Alta segurança para sua casa", "Design moderno e elegante"], description: "Fechadura de alta segurança para portas de madeira ou metal. Oferecemos as melhores ferramentas e ferragens para construção em Parnamirim RN, com modelos cromados e digital e design moderno para sua casa.", options: [
        { codigo: 23795, nome: "Capri cromada interna", nomeCompleto: "Fechadura Capri cromada interna", venda: "unidade" },
        { codigo: 21032, nome: "Capri cromada para banheiro", nomeCompleto: "Fechadura Capri cromada para banheiro", venda: "unidade" },
        { codigo: 21024, nome: "Capri cromada externa", nomeCompleto: "Fechadura Capri cromada externa", venda: "unidade" },
        { codigo: 34924, nome: "Digital FR 10", nomeCompleto: "Fechadura digital FR 10", venda: "unidade" },
      ] },
      { name: "Dobradiça de Aço", image: "/products/Ferragens/dobradica.webp", features: ["Alta resistência e durabilidade", "Ideal para portas de madeira", "Acabamento cromado anti-ferrugem"], description: "Dobradiça de aço reforçada para garantir o bom funcionamento das suas portas. Encontre ferragens de qualidade em Parnamirim, com alta resistência e durabilidade para sua construção.", options: [
        { codigo: 9563, nome: "Zincada 2.1/2\"", nomeCompleto: "Dobradiça de aço leve zincada 2.1/2\"", venda: "cartela com 3" },
        { codigo: 24384, nome: "Zincada 3.1/2\"", nomeCompleto: "Dobradiça de aço zincada 3.1/2\" x 2.5/16\"", venda: "cartela com 3" },
        { codigo: 24287, nome: "Cromada 3 x 2.1/2\" com anel", nomeCompleto: "Dobradiça de aço leve cromada 3\" x 2.1/2\" com anel", venda: "cartela com 3" },
      ] },
      { name: "Cadeado", image: "/products/Ferragens/cadeado.webp", features: ["Modelos de 30mm e 40mm", "Haste de aço cementado", "Máxima segurança para portões"], description: "Cadeados de 30mm e 40mm, resistentes e seguros. Se você precisa de segurança para o seu portão, proteja seu patrimônio com os melhores cadeados do mercado, com haste de aço cementado.", options: [
        { codigo: 34169, nome: "Stam 40 mm", nomeCompleto: "Cadeado Stam 40 mm zamac latonado", venda: "unidade" },
        { codigo: 1839, nome: "Pado 40 mm", nomeCompleto: "Cadeado Pado E-40 mm", venda: "unidade" },
        { codigo: 34142, nome: "30 mm", nomeCompleto: "Cadeado zamac latonado 30 mm", venda: "unidade" },
      ] },
      { name: "Arame Recozido", image: "/products/Ferragens/arame.webp", features: ["Flexível e fácil de usar", "Ideal para amarrações em obras", "Alta resistência e durabilidade"], description: "Arame recozido para amarração de ferragens na construção civil. É um material essencial para a montagem de armaduras de concreto, sendo flexível e fácil de usar em qualquer obra.", options: [
        { codigo: 45614, nome: "Recozido nº 18", nomeCompleto: "Arame recozido Civitt nº 18 (1,24 mm)", venda: "rolo 1 kg" },
        { codigo: 11460, nome: "Galvanizado nº 18 Vonder", nomeCompleto: "Arame galvanizado Vonder nº 18", venda: "rolo 1 kg" },
      ] },
      { name: "Serra Mármore", image: "/products/Ferragens/serra.webp", features: ["Cortes precisos em pedras", "Potente e de fácil manuseio", "Ideal para pisos e revestimentos"], description: "Serra mármore para cortes rápidos e precisos em cerâmica, porcelanato e pedras. Encontre ferramentas elétricas em Parnamirim, com serra mármore potente e de fácil manuseio para seus projetos de reforma.", options: [
        { codigo: 44514, nome: "Multilaser 1200 W 220 V", nomeCompleto: "Serra Mármore Multilaser 1200 W 220 V", venda: "unidade" },
        { codigo: 43932, nome: "Skil 9815 1200 W 220 V", nomeCompleto: "Serra Mármore Skil 9815 1200 W 220 V", venda: "unidade" },
        { codigo: 31313, nome: "DeWalt 862 W 220 V", nomeCompleto: "Serra Mármore DeWalt 4.3/8\" 862 W 220 V", venda: "unidade" },
      ] },
      { name: "Carrinho de Mão", image: "/products/Ferragens/carrinho.webp", features: ["Estrutura de aço reforçada", "Ideal para transporte pesado", "Pneu com câmara para mais durabilidade"], description: "Carrinho de mão robusto para facilitar o transporte de materiais na sua obra. Estrutura de aço reforçada e pneu com câmara garantem durabilidade, sendo um equipamento essencial para qualquer construção ou reforma.", options: [
        { codigo: 46896, nome: "Vermelho 60 L", nomeCompleto: "Carrinho de mão vermelho 60 L", venda: "unidade" },
        { codigo: 24708, nome: "Galvanizado", nomeCompleto: "Carrinho de mão galvanizado", venda: "unidade" },
        { codigo: 21520, nome: "Tramontina 65 L", nomeCompleto: "Carrinho de mão Tramontina 65 L", venda: "unidade" },
      ] },
      { name: "Escada de Alumínio", image: "/products/Ferragens/escada.webp", features: ["Disponível com 5 ou 7 degraus", "Leve, resistente e não enferruja", "Pés antiderrapantes para segurança"], description: "Escada de alumínio multifuncional, segura e prática. Temos modelos de 5 e 7 degraus, leves e resistentes à ferrugem. Encontre a escada perfeita para trabalhos domésticos e profissionais em Parnamirim.", options: [
        { codigo: 27609, nome: "3 degraus", nomeCompleto: "Escada de alumínio 3 degraus", venda: "unidade" },
        { codigo: 25291, nome: "5 degraus", nomeCompleto: "Escada de alumínio 5 degraus", venda: "unidade" },
        { codigo: 17264, nome: "7 degraus", nomeCompleto: "Escada de alumínio 7 degraus", venda: "unidade" },
        { codigo: 26816, nome: "Extensiva Mor 2x8", nomeCompleto: "Escada extensiva Mor 2x8", venda: "unidade" },
      ] },
      { name: "Trena de 5 Metros", image: "/products/Ferragens/trena.webp", features: ["Fita de aço resistente", "Corpo emborrachado para pegada firme", "Disponível em 3, 5, 8 e 10 metros", "Medição precisa com trava"], description: "Trena de 3, 5, 8 e 10 metros com fita de aço, ideal para medições precisas em qualquer obra ou projeto. É uma ferramenta indispensável para profissionais da construção civil e para uso doméstico, garantindo a precisão que você precisa na sua reforma ou construção.", options: [
        { codigo: 44323, nome: "Emborrachada 18 mm", nomeCompleto: "Trena emborrachada 5 m x 18 mm", venda: "unidade" },
        { codigo: 45722, nome: "Emborrachada 25 mm", nomeCompleto: "Trena emborrachada 5 m x 25 mm", venda: "unidade" },
        { codigo: 3441, nome: "Starrett 16 mm", nomeCompleto: "Trena de bolso Starrett amarela 5 m x 16 mm", venda: "unidade" },
      ] },
    ],
  },
  {
    category: "Hidráulico",
    slug: "hidraulico",
    title: "Materiais Hidráulicos em Parnamirim, RN | DELCA",
    description: "Torneiras, conexões, registros, tubos de PVC, sifão, chuveiro elétrico, resistência e filtro de água em Parnamirim. Veja preços e peça pelo WhatsApp.",
    h1: "Materiais Hidráulicos em Parnamirim",
    intro: [
      "A parte hidráulica leva e devolve a água da casa: tubos e conexões formam a rede de água e esgoto, registros controlam o fluxo, e torneiras, chuveiros e sifões são os pontos de uso.",
      "Na hora de pedir, informe o diâmetro do tubo, que vai de 20mm a 100mm, e se o uso é para água ou esgoto. Nas conexões, diga também se a água é fria ou quente. Para trocar a resistência do chuveiro, tenha em mãos a marca e o modelo do aparelho.",
    ],
    whatsapp: "Olá! Vim pelo site e quero um orçamento de material hidráulico (tubos, conexões, torneiras).",
    icon: ShowerHead,
    color: "bg-delca-blue",
    products: [
      { name: "Torneiras", image: "/products/Hidraulico/torneira.webp", features: ["Acabamento cromado durável", "Mecanismo de 1/4 de volta", "Para cozinha, banheiro e jardim"], description: "Grande variedade de torneiras para cozinha, banheiro e áreas externas. Encontre torneiras em Parnamirim com design moderno e econômico, com acabamento cromado durável para sua construção.", options: [
        { codigo: 45030, nome: "De parede, metal, bica alta", nomeCompleto: "Torneira de parede de metal bica alta TCM4209", venda: "unidade" },
        { codigo: 21822, nome: "Gourmet de parede 1171", nomeCompleto: "Torneira gourmet de parede 1171", venda: "unidade" },
        { codigo: 45767, nome: "Gourmet de parede Slim 1171", nomeCompleto: "Torneira gourmet Slim giratória de parede 1171", venda: "unidade" },
      ], outroModelo: "Olá! Vim pelo site e quero ver outros modelos de torneira." },
      { name: "Conexões", image: "/products/Hidraulico/conexoes.webp", features: ["Linha completa de conexões", "Para água fria e quente", "Joelhos, Tês, Luvas e mais"], description: "Soluções completas em conexões hidráulicas de PVC em Cajupiranga. Oferecemos uma linha completa de joelhos, tês e luvas para água fria e quente, facilitando a sua instalação hidráulica.", options: [
        { codigo: 2607, nome: "Joelho 90° soldável 25 mm", nomeCompleto: "Joelho 90° soldável 25 mm", venda: "unidade" },
        { codigo: 5606, nome: "Luva soldável 25 mm", nomeCompleto: "Luva soldável 25 mm", venda: "unidade" },
        { codigo: 2569, nome: "Joelho 90° esgoto 100 mm", nomeCompleto: "Joelho 90° de esgoto 100 mm Krona", venda: "unidade" },
      ] },
      { name: "Registros", image: "/products/Hidraulico/registro.webp", features: ["Controle preciso do fluxo de água", "Modelos de gaveta e pressão", "Alta durabilidade e vedação"], description: "Registros de gaveta e pressão para um controle seguro da sua rede hidráulica. Encontre materiais hidráulicos de confiança em Parnamirim, com alta durabilidade e vedação para sua construção.", options: [
        { codigo: 2984, nome: "Esfera soldável 25 mm Krona", nomeCompleto: "Registro de esfera soldável 25 mm Krona", venda: "unidade" },
        { codigo: 5320, nome: "Esfera soldável 50 mm Krona", nomeCompleto: "Registro de esfera soldável 50 mm Krona", venda: "unidade" },
        { codigo: 43316, nome: "Pressão 3/4\" para chuveiro", nomeCompleto: "Registro de pressão 3/4\" 1416 para chuveiro", venda: "unidade" },
        { codigo: 14931, nome: "Gaveta 3/4\" com canopla", nomeCompleto: "Registro de gaveta 3/4\" com canopla", venda: "unidade" },
      ] },
      { name: "Tubos", image: "/products/Hidraulico/tubo.webp", features: ["Tubos de PVC para esgoto e água", "Resistentes e fáceis de instalar", "Diâmetros de 20mm a 100mm", "Solução completa para sua rede hidráulica"], description: "Tubos e conexões de PVC para sistemas de água e esgoto. Nossa loja tem a solução completa para a parte hidráulica da sua obra, com tubos resistentes e fáceis de instalar. Oferecemos uma variedade de diâmetros de 20mm, 25mm, 32mm, 40mm, 50mm, 75mm e 100mm para atender a todas as suas necessidades de construção e reforma.", options: [
        { codigo: 5711, nome: "Soldável 25 mm (água)", nomeCompleto: "Tubo soldável 25 mm para água", venda: "metro" },
        { codigo: 10669, nome: "Soldável 50 mm (água)", nomeCompleto: "Tubo soldável 50 mm para água", venda: "metro" },
        { codigo: 7250, nome: "Esgoto 40 mm", nomeCompleto: "Tubo de esgoto 40 mm", venda: "metro" },
        { codigo: 7242, nome: "Esgoto 100 mm", nomeCompleto: "Tubo de esgoto 100 mm", venda: "metro" },
      ] },
      { name: "Sifão", image: "/products/Hidraulico/sifao.webp", features: ["Sifão sanfonado universal", "Evita o retorno de mau cheiro", "Flexível e fácil de instalar"], description: "Sifão flexível para pias de cozinha e banheiro. Nosso sifão sanfonado é universal, previne o mau cheiro do esgoto e possui uma instalação simples. O produto ideal para a sua reforma.", options: [
        { codigo: 43213, nome: "Extensivo branco 70 cm", nomeCompleto: "Sifão tubo extensivo branco 70 cm", venda: "unidade" },
        { codigo: 4502, nome: "Duplo branco Krona", nomeCompleto: "Sifão duplo branco Krona", venda: "unidade" },
        { codigo: 4499, nome: "Triplo branco", nomeCompleto: "Sifão triplo branco", venda: "unidade" },
      ] },
      { name: "Chuveiro Elétrico", image: "/products/Hidraulico/chuveiro.webp", features: ["Opções multitemperaturas", "Jato de água confortável", "Instalação fácil e segura"], description: "Chuveiros elétricos modernos e econômicos para um banho relaxante. Encontre as melhores marcas com entrega em Parnamirim, com opções multitemperaturas e jato de água confortável para sua casa.", options: [
        { codigo: 9075, nome: "Loren Bello 4600 W", nomeCompleto: "Chuveiro elétrico Loren Bello 4600 W", venda: "unidade" },
        { codigo: 9067, nome: "Futura Multitemperatura 6800 W", nomeCompleto: "Chuveiro elétrico Futura Multitemperatura 6800 W", venda: "unidade" },
        { codigo: 9032, nome: "Advance Multitemperatura 6400 W", nomeCompleto: "Chuveiro elétrico Advance Multitemperatura 6400 W", venda: "unidade" },
      ] },
      { name: "Resistência de Chuveiro", image: "/products/Hidraulico/resistencia.webp", features: ["Compatível com diversas marcas", "Troca fácil e rápida", "Garanta a água quente no seu banho"], description: "Resistência para chuveiros elétricos. Encontre o modelo compatível com o seu chuveiro e garanta seu banho quente. A peça ideal para a manutenção dos seus equipamentos hidráulicos.", options: [
        { codigo: 9105, nome: "220 V 3200 W", nomeCompleto: "Resistência de chuveiro 220 V 3200 W", venda: "unidade" },
        { codigo: 9113, nome: "220 V 4600 W", nomeCompleto: "Resistência de chuveiro 220 V 4600 W", venda: "unidade" },
        { codigo: 17728, nome: "220 V 5500 W", nomeCompleto: "Resistência de chuveiro 220 V 5500 W", venda: "unidade" },
      ] },
      { name: "Filtro de Água", image: "/products/Hidraulico/filtro.webp", features: ["Água pura e livre de impurezas", "Fácil instalação na torneira", "Refil de troca simples"], description: "Filtro de água para instalar na torneira da cozinha. Tenha água potável e de qualidade sempre à mão para sua família, com refil de troca simples e fácil instalação na sua reforma.", options: [
        { codigo: 9024, nome: "Acqua Bella para torneira", nomeCompleto: "Filtro de água Acqua Bella para torneira", venda: "unidade" },
        { codigo: 43137, nome: "Acqua Bella de parede", nomeCompleto: "Filtro de água de parede Acqua Bella branco", venda: "unidade" },
        { codigo: 43883, nome: "Refil Versatille RT-01", nomeCompleto: "Refil vela para filtro Versatille RT-01", venda: "unidade" },
      ] },
    ],
  },
];