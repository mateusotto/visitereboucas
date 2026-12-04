import type { Destination } from '../data/destinations';
import { useRef } from 'react';
import CarouselNavigation from './CarouselNavigation';
import DestinationCard from './DestinationCard';
import { destinations } from '../data/destinations';
import { ArrowUpRight } from 'lucide-react';
import '../styles/place-explorer.css';

export default function LeisureSection({ onSelect, onExplore }: { onSelect: (d: Destination) => void; onExplore: () => void }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const leisureDestinations = [
    'banhadao',
    'senia',
    'meira',
    'parque-monge',
    'praca-ferroviarios',
  ];

  return (
    <section id="lazer" className="section directory-section leisure-section" aria-labelledby="leisure-title">
      <div className="container">
        <div className="section-heading split-heading">
          <div>
            <span className="eyebrow">NATUREZA E LAZER</span>
            <h2 id="leisure-title">Um dia para aproveitar<br /><em>ao ar livre.</em></h2>
          </div>
          <p>Entre uma pescaria em família, um passeio no parque e uma pausa na praça, encontre seu jeito de aproveitar Rebouças.</p>
        </div>
        <CarouselNavigation trackRef={trackRef} trackId="pesque-pagues" label="Navegar pelos locais ao ar livre" previousLabel="Locais ao ar livre anteriores" nextLabel="Próximos locais ao ar livre" />
        <div id="pesque-pagues" ref={trackRef} className="destination-directory" role="group" aria-label="Locais para aproveitar ao ar livre">
          {leisureDestinations.map((id) => {
            const place = destinations.find((destination) => destination.id === id)!;
            return <DestinationCard key={id} destination={place} onClick={() => onSelect(place)} />;
          })}
        </div>
        <div className="section-explore-action">
        <button type="button" className="text-link" onClick={onExplore}>Explorar natureza e lazer <ArrowUpRight size={18} aria-hidden="true" /></button>
        </div>
      </div>
    </section>
  );
}
