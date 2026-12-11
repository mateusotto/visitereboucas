import useCurrentMonth from "../hooks/useCurrentMonth";
import { ArrowUpRight, AtSign, Flame } from "lucide-react";
import { useRef } from "react";
import CarouselNavigation from "./CarouselNavigation";
import { destinations, type Destination } from "../data/destinations";
import { Photo } from "./Editorial";

// Atalhos para os destaques de Rebouças, na ordem desejada.
// Nome, foto, categoria, descrição e Instagram vêm de destinations.ts;
// os destaques resumem o que o guia turístico diz sobre cada lugar.
const quickPlaces = [
  {
    id: "padaria-lopes",
    highlights: ["Receitas regionais", "Agricultura familiar"],
  },
  {
    id: "gumeiro",
    highlights: ["Galeto", "Música ao vivo", "Desde 2002"],
  },
  {
    id: "parque-monge",
    highlights: ["Mata preservada", "Nascentes", "Gruta"],
  },
];

export default function QuickPlaces({
  onSelect,
}: {
  onSelect: (destination: Destination) => void;
}) {
  const month = useCurrentMonth();
  const trackRef = useRef<HTMLUListElement>(null);
  const places = quickPlaces
    .map(({ id, highlights }) => ({
      place: destinations.find((d) => d.id === id),
      highlights,
    }))
    .filter(
      (item): item is { place: Destination; highlights: string[] } =>
        Boolean(item.place),
    );

  if (!places.length) return null;

  return (
    <div className="quick-places">
      <p className="quick-places-title" id="quick-places-title">
        <Flame size={21} strokeWidth={1.7} aria-hidden="true" />
        <span>Destinos mais procurados no mês de {month}</span>
      </p>
      <CarouselNavigation trackRef={trackRef} trackId="quick-places-track" label="Navegar pelos destaques de Rebouças" previousLabel="Destaques anteriores" nextLabel="Próximos destaques" />
      <ul id="quick-places-track" ref={trackRef} aria-labelledby="quick-places-title">
        {places.map(({ place, highlights }) => (
          <li key={place.id}>
            <button
              type="button"
              className="quick-place"
              onClick={() => onSelect(place)}
            >
              <span className="quick-place-photo">
                <Photo
                  name={place.images[0]}
                  alt=""
                  sizes="(max-width: 900px) 80vw, 30vw"
                />
                <span className="quick-place-category">{place.category}</span>
              </span>
              <span className="quick-place-body">
                <strong>{place.name}</strong>
                <span className="quick-place-description">
                  {place.description}
                </span>
                <span className="quick-place-tags">
                  {highlights.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </span>
                <span className="quick-place-footer">
                  {place.instagram ? (
                    <span className="quick-place-meta">
                      <AtSign size={14} aria-hidden="true" />
                      {place.instagram}
                    </span>
                  ) : (
                    <span className="quick-place-meta">
                      {place.location ?? "Rebouças · PR"}
                    </span>
                  )}
                  <span className="quick-place-cta">
                    Ver detalhes
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
