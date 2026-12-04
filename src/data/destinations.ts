export type Category =
  | "Turismo rural"
  | "Gastronomia"
  | "Hospedagem"
  | "Pesque-pagues"
  | "Natureza e lazer"
  | "História e cultura";
export interface Destination {
  id: string;
  name: string;
  slug: string;
  category: Category;
  description: string;
  fullDescription: string;
  images: string[];
  tags: string[];
  amenities: string[];
  location?: string;
  contact?: string;
  instagram?: string;
  directionsUrl?: string;
  featured: boolean;
  source: string;
  isPlaceholder: boolean;
}
export const categories: ("Todos" | Category)[] = [
  "Todos",
  "Turismo rural",
  "Gastronomia",
  "Hospedagem",
  "Pesque-pagues",
  "Natureza e lazer",
  "História e cultura",
];
type Entry = Omit<
  Destination,
  "slug" | "featured" | "source" | "isPlaceholder"
> & { page: number };
const entries: Entry[] = [
  {
    id: "sao-judas",
    name: "Chácara e Pousada São Judas Tadeu",
    category: "Hospedagem",
    description: "Dias de descanso, água e natureza para ficar mais um pouco.",
    fullDescription:
      "Aberta ao público no final de 2025, a chácara acolhe famílias em meio ao verde. São quartos com ar-condicionado e opções com hidromassagem, piscinas para adultos e crianças, quadras, campo, pesca com caiaque e uma área de reserva natural.",
    images: ["pdf-05-00.webp"],
    tags: ["pousada", "rural", "descanso", "família", "natureza"],
    amenities: [
      "Ar-condicionado",
      "Opções com hidromassagem",
      "Piscinas",
      "Quadras e campo",
      "Pesca com caiaque",
      "Reserva natural",
    ],
    contact: "+5542999141594",
    page: 5,
  },
  {
    id: "padaria-lopes",
    name: "Padaria Lopes",
    category: "Gastronomia",
    description:
      "Receitas regionais e ingredientes da agricultura familiar à mesa.",
    fullDescription:
      "Uma casa de comida boa, onde tradição e técnica gastronômica se encontram. A Padaria Lopes valoriza ingredientes da região e da agricultura familiar para construir uma cozinha com identidade local.",
    images: ["foto-padaria-lopes.webp", "pdf-03-00.webp"],
    tags: [
      "padaria",
      "sabores",
      "receitas regionais",
      "agricultura familiar",
      "comida",
    ],
    amenities: [],
    instagram: "lopespadaria",
    page: 3,
  },
  {
    id: "casa-amarela",
    name: "Casa Amarela",
    category: "História e cultura",
    description: "A memória da ferrovia em um dos símbolos de Rebouças.",
    fullDescription:
      "Na Praça dos Ferroviários, a Casa Amarela preserva a memória da ferrovia que marcou a formação da cidade. O edifício histórico abriga a Secretaria Municipal de Cultura e Turismo e aproxima o passado da vida cotidiana de Rebouças.",
    images: ["foto-00.webp"],
    tags: ["ferrovia", "história", "arquitetura", "patrimônio", "cultura"],
    amenities: [],
    location: "Praça dos Ferroviários, Rebouças",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Casa+Amarela+Rebou%C3%A7as+Paran%C3%A1",
    page: 9,
  },
  {
    id: "banhadao",
    name: "Pesque e Pague Banhadão",
    category: "Pesque-pagues",
    description: "Pesca, lazer e um dia em família junto à natureza.",
    fullDescription:
      "Administrado em família, o Banhadão reúne pesque-pague, camping, piscina e campo de futebol. Também serve café da manhã e almoço, em um espaço de convivência com a simplicidade do interior.",
    images: ["pdf-07-00.webp"],
    tags: ["pesca", "pesqueiro", "família", "camping", "piscina", "rural"],
    amenities: [
      "Pesque-pague",
      "Camping",
      "Piscina",
      "Campo de futebol",
      "Café da manhã e almoço",
    ],
    instagram: "pesqueiro_banhadao",
    page: 7,
  },
  {
    id: "agricultura-familiar",
    name: "Agricultura familiar",
    category: "Turismo rural",
    description: "O cuidado de quem planta, colhe e dá sabor à nossa terra.",
    fullDescription:
      "A agricultura familiar é um dos pilares culturais e gastronômicos de Rebouças. O trabalho no campo preserva tradições, valoriza quem planta e colhe e leva alimentos frescos às receitas locais.",
    images: ["foto-23.webp", "pdf-04-02.webp", "foto-24.webp"],
    tags: [
      "campo",
      "rural",
      "horta",
      "produtos artesanais",
      "alimentos",
      "sabores da terra",
      "natureza",
    ],
    amenities: [],
    page: 4,
  },
  {
    id: "parque-monge",
    name: "Parque Ambiental Monge João Maria",
    category: "Natureza e lazer",
    description: "Mata preservada, nascentes e histórias de fé.",
    fullDescription:
      "Um espaço de descanso e contato com a natureza, com quiosque, gruta e mata preservada. Segundo a crença popular, suas nascentes foram abençoadas pelo monge João Maria e são consideradas sagradas. O parque também integra a história de benzimentos e batizados da comunidade.",
    images: ["pdf-08-01.webp"],
    tags: ["parque", "natureza", "mata", "gruta", "nascentes", "fé", "cultura"],
    amenities: ["Quiosque", "Gruta", "Mata preservada"],
    page: 8,
  },
  {
    id: "gumeiro",
    name: "Restaurante Gumeiro",
    category: "Gastronomia",
    description: "Desde 2002, uma mesa que reúne sabores e histórias.",
    fullDescription:
      "O Restaurante Gumeiro faz parte dos encontros da cidade desde 2002. Às quartas, o tradicional galeto; às sextas, alcatra e carneiro no jantar de partilha, com música ao vivo.",
    images: ["foto-gumeiro.webp", "pdf-03-01.webp", "pdf-03-02.webp"],
    tags: [
      "restaurante",
      "comida",
      "galeto",
      "alcatra",
      "carneiro",
      "música ao vivo",
      "partilha",
    ],
    amenities: ["Culinária local", "Jantar de partilha"],
    instagram: "restaurantedogumeiro",
    page: 3,
  },
  {
    id: "dal-pizzol",
    name: "Dal Pizzol Bolacharia",
    category: "Gastronomia",
    description: "Receitas de família, memória e um gostinho de infância.",
    fullDescription:
      "Criada por Juliana em 2020, a Dal Pizzol nasceu do cuidado com a família e do resgate das raízes do interior. As bolachas carregam receitas transmitidas entre gerações e o afeto dos sabores de casa.",
    images: ["pdf-04-01.webp", "pdf-04-03.webp"],
    tags: [
      "bolachas",
      "biscoitos",
      "artesanal",
      "receitas de família",
      "doces",
      "sabores",
    ],
    amenities: [],
    instagram: "dalpizzolbolacharia",
    page: 4,
  },
  {
    id: "bosque-oriri",
    name: "Pousada Bosque Oriri",
    category: "Hospedagem",
    description: "Acolhimento, tranquilidade e cuidado em meio ao verde.",
    fullDescription:
      "Uma clínica com hospedagem no padrão de pousada, pensada para o conforto e o bem-estar. A alimentação sem glúten e sem lactose é adaptada às necessidades individuais, e há massagem, acupuntura e pacotes de tratamentos integrativos.",
    images: ["pdf-05-01.webp"],
    tags: [
      "pousada",
      "hospedagem",
      "descanso",
      "alimentação",
      "sem glúten",
      "sem lactose",
    ],
    amenities: [
      "Hospedagem",
      "Alimentação sem glúten e sem lactose",
      "Massagem e acupuntura",
    ],
    instagram: "pousadaoriri",
    page: 5,
  },
  {
    id: "senia",
    name: "Pesqueiro de Sênia",
    category: "Pesque-pagues",
    description: "Uma pausa à beira d’água, entre pesca e convivência.",
    fullDescription:
      "Em atividade desde 2022, o Pesqueiro de Sênia oferece pesca por quilo e pesca diária. O atendimento vai das 5h às 20h e, aos domingos, o local serve alcatra na chapa com acompanhamentos.",
    images: ["pdf-06-01.webp", "pdf-06-02.webp", "pdf-06-03.webp"],
    tags: ["pesca", "pesqueiro", "rural", "água", "alcatra", "natureza"],
    amenities: ["Pesca por quilo", "Pesca diária"],
    instagram: "pesqueiro_senia",
    page: 6,
  },
  {
    id: "meira",
    name: "Meira Pesque e Pague",
    category: "Pesque-pagues",
    description:
      "Na comunidade do Salto, espaço para pescar e aproveitar o dia.",
    fullDescription:
      "Inaugurado em janeiro de 2017 na comunidade do Salto, o Meira conta hoje com seis tanques de pesca, além de quiosques, área de camping, lanchonete e campo de futebol. Funciona diariamente das 6h às 19h para pescaria.",
    images: ["pdf-06-00.webp"],
    tags: ["pesca", "pesqueiro", "salto", "camping", "família", "rural"],
    amenities: [
      "Tanques de pesca",
      "Quiosques",
      "Camping",
      "Lanchonete",
      "Campo de futebol",
    ],
    location: "Comunidade do Salto, Rebouças",
    instagram: "pesqueiro_meira",
    page: 6,
  },
  {
    id: "praca-ferroviarios",
    name: "Praça dos Ferroviários",
    category: "Natureza e lazer",
    description: "Encontros, caminhadas e celebrações no coração da cidade.",
    fullDescription:
      "A praça é um espaço cotidiano de convivência, esporte e caminhada, além de receber festividades do município. Durante o Natal Luz, ganha uma ambientação especial que atrai moradores e visitantes. A programação do evento é sazonal.",
    images: ["foto-32.webp", "foto-33.webp"],
    tags: ["praça", "caminhada", "lazer", "natal luz", "ferrovia", "família"],
    amenities: ["Espaço de convivência", "Caminhada"],
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Pra%C3%A7a+dos+Ferrovi%C3%A1rios+Rebou%C3%A7as+Paran%C3%A1",
    page: 8,
  },
  {
    id: "cristo",
    name: "Praça do Cristo Redentor",
    category: "História e cultura",
    description: "Uma história de fé construída com a comunidade.",
    fullDescription:
      "Próximo ao Hospital Dona Darcy Vargas, o Cristo de Rebouças se ergue sobre um pedestal de 22 metros. A construção nasceu de uma promessa de Divo Cabral e foi concluída por volta de 1965, com doação de terreno, materiais e mão de obra da comunidade.",
    images: ["foto-17.webp", "foto-07.webp", "foto-08.webp"],
    tags: ["cristo", "monumento", "história", "fé", "cultura"],
    amenities: [],
    location: "Próximo ao Hospital Dona Darcy Vargas, Rebouças",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Cristo+Redentor+Rebou%C3%A7as+Paran%C3%A1",
    page: 9,
  },
  {
    id: "faxinais",
    name: "Faxinais",
    category: "Turismo rural",
    description: "Vida em comunidade e uma relação singular com a terra.",
    fullDescription:
      "Nos faxinais, áreas coletivas de criação convivem com áreas individuais de plantio e matas de araucária. Essa organização rural reúne influências indígenas, caboclas e europeias e preserva práticas de cooperação. Um patrimônio cultural vivo, que merece ser conhecido com respeito à vida de quem mora ali.",
    images: ["pdf-10-00.webp"],
    tags: [
      "faxinal",
      "faxinais",
      "rural",
      "comunidade",
      "araucárias",
      "tradições",
      "cultura",
    ],
    amenities: [],
    page: 10,
  },
  {
    id: "benzedeiras",
    name: "Tradição das benzedeiras",
    category: "História e cultura",
    description: "Saberes transmitidos entre gerações, fé e acolhimento.",
    fullDescription:
      "As benzedeiras integram a memória cultural de Rebouças. Orações e ramos de ervas fazem parte de uma tradição de fé e acolhimento transmitida entre gerações. Um saber passado de mãe para filha, que se tornou símbolo de cuidado, fé e identidade reboucense.",
    images: ["pdf-10-01.webp", "pdf-10-02.webp"],
    tags: ["benzedeiras", "tradição", "fé", "cultura", "memória"],
    amenities: [],
    page: 10,
  },
];
export const destinations: Destination[] = entries.map(
  ({ page, ...entry }, index) => ({
    ...entry,
    slug: entry.id,
    featured: index < 6,
    source: `Guia Descubra Rebouças, p. ${page}`,
    isPlaceholder: false,
  }),
);
export const placeholderDestinations: Destination[] = [];
// Themes group existing guide entries without changing their primary categories.
export const discoveryTopics: Record<string, readonly string[]> = {
  "Benzedeiras e tradições": ["benzedeiras", "faxinais"],
  "Artesanato e produtos locais": ["agricultura-familiar", "dal-pizzol"],
  "Eventos e festividades": ["praca-ferroviarios"],
};
export const normalizeSearch = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR")
    .trim();
export function filterDestinations(query: string, category: string) {
  const term = normalizeSearch(query);
  const topicIds = discoveryTopics[category];
  return destinations.filter(
    (d) =>
      (category === "Todos" ||
        (topicIds ? topicIds.includes(d.id) : d.category === category)) &&
      normalizeSearch(
        [
          d.name,
          d.category,
          d.description,
          d.fullDescription,
          ...d.tags,
          ...d.amenities,
        ].join(" "),
      ).includes(term),
  );
}
