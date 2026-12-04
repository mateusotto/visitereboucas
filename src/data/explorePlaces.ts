import { destinations, filterDestinations } from "./destinations";

// Reúne cadastros existentes sem alterar sua categoria ou seus atributos.
export function getExplorePlaces(category: string) {
  if (category === "Gastronomia") {
    return [...destinations.filter((place) => place.category === "Gastronomia"), ...destinations.filter((place) => ["senia", "banhadao", "meira"].includes(place.id))];
  }
  if (category === "Natureza e lazer") {
    return destinations.filter((place) => place.category === "Natureza e lazer" || place.category === "Pesque-pagues");
  }
  return filterDestinations("", category);
}
