import { useId } from "react";

const artwork = "/images/events/natal-luz-2026-original.png";

// Enquadramentos do arquivo original: sem margens brancas e sem redesenhar marca ou rostos.
function ArtworkCrop({ viewBox, className }: { viewBox: string; className: string }) {
  const clipId = useId();
  const [x, y, width, height] = viewBox.split(" ").map(Number);
  return <svg className={className} viewBox={viewBox} preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
    <defs><clipPath id={clipId}><rect x={x} y={y} width={width} height={height} /></clipPath></defs>
    <g clipPath={`url(#${clipId})`}><image href={artwork} width="2172" height="724" /></g>
  </svg>;
}

export default function NatalLuzBannerArtwork() {
  return <div className="event-banner-artwork">
    <div className="event-banner-art-backdrop" aria-hidden="true" />
    <ArtworkCrop className="event-banner-logo" viewBox="70 214 500 286" />
    <p className="event-banner-invitation">Venha viver a magia do<br /><strong>Natal Luz em Rebouças</strong></p>
    <div className="event-banner-show">
      <strong className="event-banner-date">20 DE DEZEMBRO</strong>
      <span className="event-banner-show-label">Show nacional</span>
      <strong className="event-banner-artists">MARCOS &amp; BELUTTI</strong>
      <span className="event-banner-mobile-place">Rebouças · Natal Luz 2026</span>
    </div>
    <ArtworkCrop className="event-banner-portraits" viewBox="1658 207 420 308" />
    <span className="sr-only">Natal Luz 2026 — Caminho das Luzes.</span>
  </div>;
}
