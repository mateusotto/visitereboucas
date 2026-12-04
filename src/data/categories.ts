import {
  BedDouble,
  Utensils,
  Tractor,
  Fish,
  Trees,
  Landmark,
  HandHeart,
  ShoppingBasket,
  CalendarDays,
  type LucideIcon,
} from "lucide-react";

// Atalhos para seções ou categorias do mapa.
export const categoryOptions: { label: string; icon: LucideIcon }[] = [
  { label: "Hospedagem", icon: BedDouble },
  { label: "Gastronomia", icon: Utensils },
  { label: "Turismo rural", icon: Tractor },
  { label: "Pesque-pagues", icon: Fish },
  { label: "Natureza e lazer", icon: Trees },
  { label: "História e cultura", icon: Landmark },
  { label: "Benzedeiras e tradições", icon: HandHeart },
  { label: "Artesanato e produtos locais", icon: ShoppingBasket },
  { label: "Eventos e festividades", icon: CalendarDays },
];

// Categorias que têm seção própria na página: o botão leva até a seção.
// As demais abrem o mapa com a categoria correspondente selecionada.
export const categorySections: Record<string, string> = {
  "Natureza e lazer": "lazer",
  "Pesque-pagues": "pesque-pagues",
  Hospedagem: "hospedagem",
  Gastronomia: "gastronomia",
  "Turismo rural": "turismo-rural",
  "Benzedeiras e tradições": "saberes-populares",
  "História e cultura": "historia",
};

export const categoryIcon =(label: string) =>
  categoryOptions.find((option) => option.label === label)?.icon;

export const categoryMapKinds: Record<string, number> = {
  "Artesanato e produtos locais": 7,
  "Eventos e festividades": 8,
};
