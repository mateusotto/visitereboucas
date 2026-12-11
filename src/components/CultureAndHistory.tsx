import SectionPlacesExplorer from "./SectionPlacesExplorer";
import { ArrowUpRight } from "lucide-react";
import { destinations, type Destination } from "../data/destinations";
import { Reveal, Photo } from "./Editorial";
import "../styles/culture-editorial.css";

export default function CultureAndHistory({ onSelect }: { onSelect: (place: Destination) => void }) {
  const casa = destinations.find((place) => place.id === "casa-amarela")!;
  const cristo = destinations.find((place) => place.id === "cristo")!;
  const benze = destinations.find((place) => place.id === "benzedeiras")!;
  return <section id="historia" className="section culture-section culture-editorial" aria-labelledby="culture-title">
    <div className="container">
      <Reveal className="section-heading culture-editorial-heading">
        <span className="eyebrow">HISTÓRIA E CULTURA</span>
        <h2 id="culture-title">Cada lugar guarda<br /><em>uma história.</em></h2>
      </Reveal>
      <Reveal className="culture-feature">
        <figure className="culture-feature-photo">
          <Photo name="foto-00.webp" alt="Casa Amarela e sua arquitetura de madeira preservada" />
          <figcaption>Casa Amarela · Praça dos Ferroviários</figcaption>
        </figure>
        <div className="culture-feature-copy">
          <span className="eyebrow">ENTRE TRILHOS E MEMÓRIAS</span>
          <h3>Uma cidade que nasceu ao redor da estação.</h3>
          <p>A chegada da ferrovia, no início do século XX, marcou a formação de Rebouças. Na Casa Amarela, essa memória continua presente — em um patrimônio que hoje também acolhe a cultura e o turismo do município.</p>
          <button type="button" className="text-link" onClick={() => onSelect(casa)}>Conheça a Casa Amarela <ArrowUpRight size={18} aria-hidden="true" /></button>
        </div>
      </Reveal>
      <div className="culture-support-grid">
        <Reveal className="culture-story-card">
          <Photo name="foto-17.webp" className="photo-cristo" alt="Cristo Redentor de Rebouças sobre seu pedestal" />
          <div className="culture-story-card-copy">
            <span className="eyebrow">PATRIMÔNIO E FÉ</span>
            <h3>Histórias construídas em comunidade.</h3>
            <p>Erguido sobre um pedestal de 22 metros, o Cristo Redentor nasceu de uma promessa e foi concluído com a ajuda dos moradores.</p>
            <button type="button" className="text-link" onClick={() => onSelect(cristo)}>Descubra essa história <ArrowUpRight size={18} aria-hidden="true" /></button>
          </div>
        </Reveal>
        <Reveal className="culture-story-card" delay={.08}>
          <Photo name="pdf-10-00.webp" alt="Paisagem dos faxinais de Rebouças, com áreas coletivas e matas de araucária" />
          <div className="culture-story-card-copy">
            <span className="eyebrow">NOSSA IDENTIDADE</span>
            <h3>Saberes que atravessam gerações.</h3>
            <p>Nos faxinais, a cooperação e a preservação das matas de araucária fazem parte da organização da vida rural. Na tradição das benzedeiras, a fé e o acolhimento são transmitidos entre gerações.</p>
            <p>São expressões culturais que merecem ser conhecidas com respeito, escuta e cuidado.</p>
            <button type="button" className="text-link" onClick={() => onSelect(benze)}>Conheça as tradições <ArrowUpRight size={18} aria-hidden="true" /></button>
          </div>
        </Reveal>
      </div>
      <SectionPlacesExplorer id="culture-more-places" category="História e cultura" label="Explorar história e cultura" title="Descubra outras histórias de Rebouças." onSelect={onSelect} />
    </div>
  </section>;
}
