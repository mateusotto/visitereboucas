export const presentationConfig = {
  projectName: "Visite Rebouças",
  year: 2027,
  subtitle: "Proposta de Patrocínio Institucional — 2027",
  purpose:
    "Uma iniciativa para valorizar nossa terra, nossa cultura e nossa gente.",
  siteUrl: "https://visite-reboucas-mvp.mateusottobr.chatgpt.site",
  pdfFilename: "Visite-Reboucas-Proposta-Institucional-2027.pdf",
  contacts: { phone: null as string | null, email: null as string | null },
  logos: { project: null as string | null, mot: "/images/logo-mot.svg" },
  qrCode: null as string | null,
  photos: {
    cover: "/images/foto-11.webp",
    rural: "/images/foto-01.webp",
    initiative: "/images/foto-01.webp",
    history: "/images/foto-00.webp",
    food: "/images/pdf-03-00.webp",
    culture: "/images/foto-17.webp",
    train: "/images/reboucas-ferrovia-1983.webp",
  },
  screenshots: {
    desktop: "/presentation/platform-desktop.webp",
    mobile: "/presentation/platform-mobile.webp",
  },
  pillars: [
    {
      title: "Turismo rural",
      text: "Valorizar as paisagens, propriedades e experiências do interior, incentivando novas oportunidades para o turismo rural.",
    },
    {
      title: "Cultura e patrimônio",
      text: "Valorizar nossa história, tradições, benzedeiras e identidade cultural.",
    },
    {
      title: "Economia local",
      text: "Fortalecer comerciantes, produtores, artesãos e empreendedores do município.",
    },
    {
      title: "Visibilidade digital",
      text: "Ampliar o alcance de Rebouças através da tecnologia, comunicação e presença digital.",
    },
    {
      title: "Desenvolvimento coletivo",
      text: "Aproximar empresas, instituições e comunidade em torno de um objetivo comum: o desenvolvimento local.",
    },
  ],
  features: [
    { label: "Guia de atrativos turísticos", planned: false },
    { label: "Gastronomia e sabores locais", planned: false },
    { label: "Hospedagens", planned: false },
    { label: "Turismo rural", planned: false },
    { label: "Roteiros e experiências", planned: false },
    { label: "Mapas e localização", planned: false },
    { label: "Informações de acessibilidade", planned: true },
    { label: "Cultura e tradições", planned: false },
    { label: "Agenda de eventos", planned: true },
  ],
  investments: [
    {
      title: "Tecnologia",
      text: "Desenvolvimento, hospedagem, manutenção, segurança e evolução da plataforma.",
    },
    {
      title: "Produção audiovisual",
      text: "Captação fotográfica, imagens aéreas com drone, vídeos e documentação dos atrativos turísticos.",
    },
    {
      title: "Comunicação e divulgação",
      text: "Produção de materiais publicitários, campanhas digitais e divulgação turística.",
    },
    {
      title: "Gestão e curadoria",
      text: "Gestão profissional da iniciativa, atualização de informações, organização de conteúdos e relacionamento com os estabelecimentos.",
    },
    {
      title: "Expansão do projeto",
      text: "Novas funcionalidades, experiências, roteiros e oportunidades de promoção turística.",
    },
  ],
  sponsorships: [
    {
      id: "partner",
      title: "Parceiro institucional",
      annualPrice: 750,
      monthlyReference: 62.5,
      description:
        "Para empresas e instituições que desejam contribuir com o desenvolvimento local e apoiar a continuidade do Visite Rebouças.",
      benefits: [
        "Logo na seção de parceiros institucionais no rodapé da plataforma.",
        "Link direcionado ao site institucional da empresa, quando disponível.",
        "Reconhecimento como parceiro institucional da iniciativa.",
        "Participação durante 12 meses.",
        "Acesso ao relatório anual de resultados do projeto.",
      ],
      note: "O parceiro institucional possui uma participação de apoio à iniciativa, sem exposição publicitária recorrente nas campanhas.",
    },
    {
      id: "maintainer",
      title: "Patrocinador mantenedor",
      annualPrice: 1500,
      monthlyReference: 125,
      description:
        "Para empresas e instituições que desejam assumir uma participação mais ativa na manutenção e promoção do Visite Rebouças.",
      benefits: [
        "Logo em destaque na seção de patrocinadores mantenedores do rodapé.",
        "Link direcionado ao site institucional da empresa.",
        "Presença da marca nos materiais publicitários institucionais do projeto.",
        "Presença nas campanhas de divulgação.",
        "Identificação da marca nas publicações publicitárias das redes sociais do projeto.",
        "Presença nos materiais audiovisuais promocionais institucionais.",
        "Reconhecimento como patrocinador mantenedor.",
        "Participação durante 12 meses.",
        "Acesso ao relatório anual de resultados do projeto.",
      ],
      note: null,
    },
  ],
} as const;

export const currency = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
