import content from "./content.json";
export interface SaleItem { label: string; detail?: string; icon?: string; href?: string; badge?: string }
export interface SaleGroup { title: string; items: string[] }
export interface SalePageData {
  number: number; key: string; title: string; eyebrow: string; theme: string; hidden?: boolean;
  paragraphs: string[]; items: SaleItem[]; groups: SaleGroup[];
  note?: string; image?: string; secondaryImage?: string; callout?: string;
}
export const salePages = (content.pages as SalePageData[])
  .filter((page) => !page.hidden)
  .map((page, index) => ({ ...page, number: index + 1 }));
export const saleConfig = {
  images: { territory: "/sale/images/territorio-hero-ai.webp", craft: "/sale/images/gastronomia-artesanal-ai.webp" },
  ods: [8, 11, 17].map((number) => ({ number, src: `/sale/ods/ods-${number}.jpg` })),
  logo: "/images/logo-mot.svg",
  site: "https://www.motgroup.com.br/",
  pdfFilename: "MOT-Group-Solucoes-Turismo-Municipal.pdf",
  qrCode: "/sale/contato-qr.svg",
  contacts: { email: null as string | null, phone: null as string | null },
  screenshots: { desktop: "/presentation/platform-desktop.webp", mobile: "/presentation/platform-mobile.webp" },
};
