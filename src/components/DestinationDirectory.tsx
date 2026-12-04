import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import { Plus, SearchX, X } from "lucide-react";
import type { Destination } from "../data/destinations";
import { categoryIcon } from "../data/categories";
import "../styles/active-filter.css";
import DestinationCard from "./DestinationCard";
import { Reveal } from "./Editorial";
interface Props {
  destinations: Destination[];
  onSelect: (d: Destination) => void;
  onReset: () => void;
  filterKey: string;
  filtered: boolean;
}
export default function DestinationDirectory({
  destinations,
  onSelect,
  onReset,
  filterKey,
  filtered,
}: Props) {
  const [expanded, setExpanded] = useState(false);
  useEffect(() => setExpanded(false), [filterKey]);
  const shown = expanded ? destinations : destinations.slice(0, 6);
  const FilterIcon = categoryIcon(filterKey);
  return (
    <section
      id="diretorio"
      className="section directory-section"
      aria-labelledby="directory-title"
    >
      <div className="container">
        <Reveal className="section-heading split-heading">
          <div>
            <h2 id="directory-title">
              Lugares que merecem
              <br /> estar no seu <em>roteiro.</em>
            </h2>
          </div>
          <p>Conheça quem faz de Rebouças um destino cheio de identidade.</p>
        </Reveal>
        {filtered ? (
          <div className="active-filter" role="status" aria-live="polite">
            <span className="active-filter-group">
              <span className="active-filter-label">Filtro ativo</span>
              <span className="active-filter-badge">
                {FilterIcon && (
                  <FilterIcon size={14} strokeWidth={2} aria-hidden="true" />
                )}
                <span>{filterKey}</span>
                <button
                  type="button"
                  className="active-filter-remove"
                  onClick={onReset}
                  aria-label={`Remover filtro ${filterKey}`}
                >
                  <X size={12} strokeWidth={2.5} aria-hidden="true" />
                </button>
              </span>
              <span className="active-filter-count">
                {destinations.length}{" "}
                {destinations.length === 1
                  ? "lugar encontrado"
                  : "lugares encontrados"}
              </span>
            </span>
            <button
              type="button"
              className="active-filter-clear"
              onClick={onReset}
            >
              Limpar filtro
            </button>
          </div>
        ) : (
          <div className="directory-toolbar">
            <span aria-live="polite">
              {destinations.length}{" "}
              {destinations.length === 1
                ? "lugar para descobrir"
                : "lugares para descobrir"}
            </span>
          </div>
        )}
        {shown.length ? (
          <div className="destination-directory">
            <AnimatePresence mode="popLayout">
              {shown.map((d) => (
                <DestinationCard
                  key={d.id}
                  destination={d}
                  onClick={() => onSelect(d)}
                />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="empty-state">
            <SearchX size={36} strokeWidth={1.2} />
            <h3>Ainda não encontramos esse lugar.</h3>
            <p>
              Tente outro nome, sabor ou experiência. Há muito para descobrir
              por aqui.
            </p>
            <button className="btn btn-forest" onClick={onReset}>
              Ver todos os lugares
            </button>
          </div>
        )}
        {destinations.length > 6 && (
          <div className="directory-more">
            <button
              className="btn btn-outline"
              onClick={() => setExpanded(!expanded)}
              aria-expanded={expanded}
            >
              {expanded
                ? "Mostrar menos"
                : `Explorar os ${destinations.length} lugares`}
              <Plus
                size={18}
                style={{ transform: expanded ? "rotate(45deg)" : undefined }}
              />
            </button>
            <span>Vá além do primeiro encontro.</span>
          </div>
        )}
      </div>
    </section>
  );
}
