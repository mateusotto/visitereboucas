import { useState } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import { destinations, type Destination } from "../data/destinations";
import { Reveal, Photo } from "./Editorial";
import DestinationCard from "./DestinationCard";
import { getExplorePlaces } from "../data/explorePlaces";
import FoodPlaceAttributes, {
  FoodAttributeLegend,
} from "./FoodPlaceAttributes";

const foodNotes: Record<string, string> = {
  "padaria-lopes": "Ingredientes da região, identidade no prato.",
  gumeiro: "Uma mesa de encontros desde 2002.",
  "dal-pizzol": "Afeto em receitas de família.",
};

function FoodRow({ place, note, onSelect }: {
  place: Destination;
  note: string;
  onSelect: (d: Destination) => void;
}) {
  return (
    <div className="food-place-row">
      <button type="button" className="food-place-details" onClick={() => onSelect(place)}>
        <strong>{place.name}</strong>
        <small>{note}</small>
      </button>
      <FoodPlaceAttributes placeId={place.id} />
      <button type="button" className="food-place-open" aria-label={`Ver detalhes de ${place.name}`} onClick={() => onSelect(place)}>
        <ArrowUpRight size={23} aria-hidden="true" />
      </button>
    </div>
  );
}

export default function Gastronomy({ onSelect }: {
  onSelect: (d: Destination) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const reduced = useReducedMotion();
  const togglePlaces = () => {
    setExpanded((value) => !value);
    if (!expanded) requestAnimationFrame(() => {
      document.getElementById("gastronomy-more-places")?.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
    });
  };
  const morePlaces = getExplorePlaces("Gastronomia");
  const places = destinations.filter((d) => d.category === "Gastronomia");
  return (
    <section id="gastronomia" className="section gastronomy-section">
      <div className="container">
        <div className="gastronomy-layout">
        <div className="food-composition">
          <Reveal className="food-main">
            <Photo name="pdf-03-00.webp" alt="Preparações e produtos da Padaria Lopes" />
          </Reveal>
          <Reveal className="food-inset" delay={0.12}>
            <Photo name="pdf-04-01.webp" alt="Bolachas artesanais Dal Pizzol" />
            <span>Receitas que guardam memórias.</span>
          </Reveal>
        </div>
        <Reveal className="gastronomy-copy">
          <span className="eyebrow">GASTRONOMIA</span>
          <h2>Tem sabor<br /><em>de casa.</em></h2>
          <p>
            Tem receita que a gente reconhece pelo aroma. Tem mesa que faz a
            conversa render. Por aqui, os ingredientes da terra encontram as
            histórias de quem prepara.
          </p>
          <div className="food-places">
            {places.map((place) => (
              <FoodRow key={place.id} place={place} note={foodNotes[place.id] ?? place.description} onSelect={onSelect} />
            ))}
          </div>
          <FoodAttributeLegend />
          <div className="gastronomy-explore-action">
            <button type="button" className="btn btn-outline" aria-expanded={expanded} aria-controls="gastronomy-more-places" onClick={togglePlaces}>
              {expanded ? "Mostrar menos lugares" : "Explorar lugares para comer"}
              <Plus size={18} aria-hidden="true" style={{ transform: expanded ? "rotate(45deg)" : undefined }} />
            </button>
          </div>
        </Reveal>
        </div>
        <div id="gastronomy-more-places" className="gastronomy-more-places" hidden={!expanded}>
          {expanded && <>
            <h3>Encontre seu próximo sabor.</h3>
            <div className="destination-directory food-expanded-grid">
              {morePlaces.map((place) => <DestinationCard key={place.id} destination={place} onClick={() => onSelect(place)}>
                <FoodPlaceAttributes placeId={place.id} />
              </DestinationCard>)}
            </div>
          </>}
        </div>
      </div>
    </section>
  );
}
