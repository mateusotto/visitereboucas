import type { Destination } from "../data/destinations";
import { categoryOptions as options } from "../data/categories";
import QuickPlaces from "./QuickPlaces";
import "../styles/discovery-coming-soon.css";

interface Props {
  onCategory: (s: string) => void;
  onSelectPlace: (destination: Destination) => void;
}

export default function DestinationSearch({
  onCategory,
  onSelectPlace,
}: Props) {
  return (
    <section
      id="descobrir"
      className="discovery-search"
      aria-labelledby="discovery-title"
    >
      <div className="container">
        <header className="discovery-heading">
          <div className="discovery-intro">
            <h2 id="discovery-title">O que você quer descobrir em Rebouças?</h2>
          </div>
        </header>


        <p className="filter-intro" id="filter-intro">
          Escolha uma experiência para começar.
        </p>
        <div
          className="filter-row"
          role="group"
          aria-labelledby="filter-intro"
        >
          {options.map(({ label, icon: Icon }) => (
            <button
              key={label}
              type="button"
              className={`filter${label === "Eventos e festividades" ? " filter-coming-soon" : ""}`}
              disabled={label === "Eventos e festividades"}
              onClick={() => onCategory(label)}
            >
              <Icon size={28} strokeWidth={1.5} aria-hidden />
              <span className="filter-label">{label}</span>
              {label === "Eventos e festividades" && <span className="filter-coming-soon-badge">Em Breve</span>}
            </button>
          ))}
        </div>

        <QuickPlaces onSelect={onSelectPlace} />


      </div>
    </section>
  );
}
