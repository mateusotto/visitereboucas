import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";
import { useAccessibleReducedMotion } from "../accessibility/useAccessibleReducedMotion";
import { travelOrigins } from "../data/travelOrigins";
import "../styles/travel-distance.css";

export default function TravelDistance({ onOriginChange }: { onOriginChange: (city: string) => void }) {
  const [city, setCity] = useState<string>(travelOrigins[0].city);
  const origin = travelOrigins.find((item) => item.city === city) ?? travelOrigins[0];
  const panel = useRef<HTMLDivElement>(null);
  const number = useRef<HTMLSpanElement>(null);
  const inView = useInView(panel, { once: true, amount: .45 });
  const reduced = useAccessibleReducedMotion();
  useEffect(() => {
    if (!number.current) return;
    if (!inView) { number.current.textContent = "0"; return; }
    if (reduced) { number.current.textContent = String(origin.km); return; }
    const controls = animate(0, origin.km, {
      duration: .65, ease: [0.22, 1, 0.36, 1],
      onUpdate: (value) => { if (number.current) number.current.textContent = String(Math.round(value)); },
    });
    return () => controls.stop();
  }, [inView, origin.km, reduced]);
  return <div className="travel-distance" ref={panel}>
    <div className="travel-origin-control">
      <label htmlFor="travel-origin">De onde você vem?</label>
      <select id="travel-origin" value={city} onChange={(event) => {
        setCity(event.target.value);
        onOriginChange(event.target.value);
      }}>
        {travelOrigins.map((item) => <option key={item.city} value={item.city}>{item.city}</option>)}
      </select>
    </div>
    <div className="distance">
      <strong aria-hidden="true"><span ref={number} className="travel-distance-number">0</span><span>km</span></strong>
      <div className="travel-distance-description">até Rebouças<small>Distância aproximada por estrada.</small></div>
    </div>
    <span className="sr-only" role="status" aria-live="polite">{origin.km} quilômetros de {origin.city} até Rebouças, aproximadamente.</span>
  </div>;
}
