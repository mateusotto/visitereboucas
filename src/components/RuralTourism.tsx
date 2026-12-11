import { ArrowUpRight } from "lucide-react";
import { Reveal, Photo } from "./Editorial";


export default function RuralTourism({ onExplore }: { onExplore: () => void }) {
  return (
    <section id="turismo-rural" className="rural-section section">
      <div className="container rural-layout">
        <Reveal className="rural-copy">
          <span className="eyebrow">TURISMO RURAL</span>
          <h2>
            Onde a vida
            <br /> acontece em
            <br /> <em>outro ritmo.</em>
          </h2>
          <p>
            O verde se estende, a conversa demora um pouco mais e a terra conta
            suas histórias. Em Rebouças, o campo faz parte de quem somos.
          </p>
          <p>
            Na agricultura familiar e na vida em comunidade dos faxinais, o
            cuidado com a natureza atravessa gerações. São saberes, sabores e
            modos de viver que dão identidade a este lugar.
          </p>
          <button className="text-link light-link" onClick={onExplore}>
            Explorar experiências rurais <ArrowUpRight size={20} />
          </button>
        </Reveal>
        <div className="rural-collage">
          <Reveal className="rural-main">
            <Photo
              name="pdf-10-00.webp"
              alt="Faxinal em Rebouças, com área coletiva de criação e matas de araucária"
            />
            <span className="rural-caption rural-caption-top">
              Visitação aos faxinais pela Universidade Estadual de Londrina
            </span>
          </Reveal>
          <Reveal className="rural-inset" delay={0.15}>
            <Photo
              name="pdf-04-02.webp"
              alt="Trabalho de plantio na agricultura familiar de Rebouças"
            />
            <span className="rural-caption rural-caption-bottom">
              Agricultura familiar de Rebouças
            </span>
          </Reveal>
          <span className="rural-handwritten" aria-hidden="true">
            respire.
          </span>
        </div>
      </div>
    </section>
  );
}
