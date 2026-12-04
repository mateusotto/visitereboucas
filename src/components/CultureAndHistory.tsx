import { ArrowUpRight } from "lucide-react";
import { destinations, type Destination } from "../data/destinations";
import { Reveal, Photo } from "./Editorial";
export default function CultureAndHistory({
  onSelect,
  onExplore,
}: {
  onSelect: (d: Destination) => void;
  onExplore: () => void;
}) {
  const casa = destinations.find((d) => d.id === "casa-amarela")!,
    cristo = destinations.find((d) => d.id === "cristo")!,
    benze = destinations.find((d) => d.id === "benzedeiras")!;
  return (
    <section id="historia" className="section culture-section">
      <div className="container">
        <Reveal className="section-heading">
          <span className="eyebrow">HISTÓRIA E CULTURA</span>
          <h2>
            Cada lugar guarda
            <br /> <em>uma história.</em>
          </h2>
        </Reveal>
        <div className="culture-lead">
          <Reveal className="culture-house">
            <Photo
              name="foto-00.webp"
              alt="Casa Amarela e sua arquitetura de madeira preservada"
            />
            <span className="image-caption">
              Casa Amarela · Praça dos Ferroviários
            </span>
          </Reveal>
          <Reveal className="culture-story">
            <span className="eyebrow">ENTRE TRILHOS E MEMÓRIAS</span>
            <h3>
              Uma cidade que nasceu
              <br /> ao redor da estação.
            </h3>
            <p>
              A chegada da ferrovia, no início do século XX, marcou a formação
              de Rebouças. Na Casa Amarela, essa memória continua presente — em
              um patrimônio que hoje também acolhe a cultura e o turismo do
              município.
            </p>
            <button className="text-link" onClick={() => onSelect(casa)}>
              Conheça a Casa Amarela <ArrowUpRight size={18} />
            </button>
          </Reveal>
        </div>
        <div className="culture-notes">
          <Reveal className="culture-monument">
            <Photo
              name="foto-17.webp"
              className="photo-cristo"
              alt="Cristo Redentor de Rebouças sobre seu pedestal"
            />
            <div>
              <span className="eyebrow">PATRIMÔNIO E FÉ</span>
              <h3>
                Histórias construídas
                <br /> em comunidade.
              </h3>
              <p>
                Erguido sobre um pedestal de 22 metros, o Cristo Redentor nasceu
                de uma promessa e foi concluído com a ajuda dos moradores.
              </p>
              <button className="text-link" onClick={() => onSelect(cristo)}>
                Descubra essa história <ArrowUpRight size={18} />
              </button>
            </div>
          </Reveal>
          <Reveal className="culture-traditions">
            <span className="eyebrow">NOSSA IDENTIDADE</span>
            <h3>
              Saberes que atravessam
              <br /> <em>gerações.</em>
            </h3>
            <p>
              Nos faxinais, a cooperação e a preservação das matas de araucária
              fazem parte da organização da vida rural. Na tradição das
              benzedeiras, a fé e o acolhimento são transmitidos entre gerações.
            </p>
            <p>
              São expressões culturais que merecem ser conhecidas com respeito,
              escuta e cuidado.
            </p>
            <button className="text-link" onClick={() => onSelect(benze)}>
              Conheça as tradições <ArrowUpRight size={18} />
            </button>
          </Reveal>
        </div>
        <div className="culture-more">
          <button type="button" className="text-link" onClick={onExplore}>
            Explorar história e cultura{" "}
            <ArrowUpRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
