import {
  ArrowUpRight,
  Wifi,
  Bath,
  Trees,
  Snowflake,
  Car,
  Coffee,
} from "lucide-react";
import { destinations, type Destination } from "../data/destinations";
import { Reveal, Photo } from "./Editorial";
import "../styles/accommodation-details.css";

// Local illustrative amenities list with icon and label
const illustrativeAmenities = [
  { icon: Wifi, label: "Wi-Fi" },
  { icon: Bath, label: "Banheiro" },
  { icon: Trees, label: "Área livre" },
  { icon: Snowflake, label: "Ar-condicionado" },
  { icon: Car, label: "Estacionamento" },
  { icon: Coffee, label: "Café da manhã" },
];

export default function Accommodation({
  onSelect,
  onExplore,
}: {
  onSelect: (d: Destination) => void;
  onExplore: () => void;
}) {
  return (
    <section id="hospedagem" className="section accommodation-section">
      <div className="container">
        <Reveal className="section-heading split-heading">
          <div>
            <span className="eyebrow">HOSPEDAGEM</span>
            <h2>
              Fique mais
              <br /> <em>um pouco.</em>
            </h2>
          </div>
          <p>
            Troque a pressa por uma manhã tranquila. Conheça espaços de
            acolhimento para prolongar seus dias em Rebouças.
          </p>
        </Reveal>
        <div className="stays-grid">
          {destinations
            .filter((d) => d.category === "Hospedagem")
            .map((d, i) => (
              <Reveal key={d.id} className={`stay stay-${i}`} delay={i * 0.1}>
                <button
                  className="stay-photo"
                  type="button"
                  onClick={() => onSelect(d)}
                  aria-label={`Conhecer ${d.name}`}
                >
                  <Photo name={d.images[0]} alt={d.name} />
                  <span className="media-open">
                    <ArrowUpRight size={22} />
                  </span>
                </button>
                <div className="stay-copy">
                  <div className="stay-summary">
                    <h3>{d.name}</h3>
                    <div className="stay-rate">
                      <div className="stay-rate-caption">
                        Diária ilustrativa
                      </div>
                      <div className="stay-rate-value">
                        <strong>R$ {i === 0 ? "250" : "280"}</strong>
                        <span>/ diária</span>
                      </div>
                    </div>
                  </div>
                  <ul
                    className="stay-amenities"
                    aria-label="Comodidades ilustrativas"
                  >
                    {illustrativeAmenities.map((item) => {
                      const IconComponent = item.icon;
                      return (
                        <li key={item.label}>
                          <IconComponent
                            size={16}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <span>{item.label}</span>
                        </li>
                      );
                    })}
                  </ul>
                  <p className="stay-description">{d.description}</p>
                  <div className="stay-actions">
                    <button
                      type="button"
                      className="text-link"
                      onClick={() => onSelect(d)}
                    >
                      Conhecer hospedagem <ArrowUpRight size={17} />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
        </div>
        <div className="section-explore-action"><button type="button" className="text-link" onClick={onExplore}>Explorar hospedagens <ArrowUpRight size={18} /></button></div>
      </div>
    </section>
  );
}
