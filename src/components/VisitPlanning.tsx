import { useState } from "react";
import TravelDistance from "./TravelDistance";
import { MapPin, Download, ArrowUpRight } from "lucide-react";
import { Reveal } from "./Editorial";
import OpenCityMap from "./OpenCityMap";
export default function VisitPlanning({ mapFilter }: { mapFilter: { kind: number | null; revision: number } | null }) {
  const [origin, setOrigin] = useState("Curitiba");
  return (
    <section id="planeje" className="section planning-section">
      <div className="container planning-layout">
        <Reveal className="planning-copy">
          <div className="planning-introduction">
            <h2>
              Seu próximo
              <br /> destino é <em>aqui.</em>
            </h2>
            <p>
              Rebouças fica no Centro-Sul do Paraná, na região turística Terra
              dos Pinheirais. Um convite para sair da rotina e encontrar outros
              caminhos.
            </p>
          </div>
          <div className="planning-details">
            <TravelDistance onOriginChange={setOrigin} />
            <div className="planning-actions">
              <a
                href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(`${origin}, Paraná`)}&destination=Rebou%C3%A7as%2C+Paran%C3%A1&travelmode=driving`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-forest"
              >
                <MapPin size={18} /> Como chegar a Rebouças{" "}
                <ArrowUpRight size={17} />
              </a>
              <a
                href="/guia/descubra-reboucas.pdf"
                download="Guia-Descubra-Reboucas.pdf"
                className="text-link"
              >
                <Download size={18} /> Baixar guia turístico
              </a>
            </div>
            <p className="planning-note">
              Antes de sair, confirme acesso, horários e condições de visita
              diretamente com os locais. Para as comunidades e tradições rurais,
              respeite os espaços e a vida de quem mora ali.
            </p>
          </div>
        </Reveal>
        <Reveal className="planning-map">
          <OpenCityMap filterRequest={mapFilter} />
        </Reveal>
      </div>
    </section>
  );
}
