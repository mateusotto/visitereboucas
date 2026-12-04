import { useEffect, useState, type RefObject } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useAccessibleReducedMotion } from "../accessibility/useAccessibleReducedMotion";
import "../styles/carousel-navigation.css";

/** Shared controls for horizontal card tracks; grids keep their original layout. */
export default function CarouselNavigation({ trackRef, trackId, label, previousLabel, nextLabel }: {
  trackRef: RefObject<HTMLElement | null>;
  trackId: string;
  label: string;
  previousLabel: string;
  nextLabel: string;
}) {
  const reduced = useAccessibleReducedMotion();
  const [position, setPosition] = useState({ overflow: false, start: true, end: true });
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      const horizontal = ["auto", "scroll"].includes(getComputedStyle(track).overflowX);
      const overflow = horizontal && track.scrollWidth > track.clientWidth + 2;
      track.tabIndex = overflow ? 0 : -1;
      setPosition({ overflow, start: track.scrollLeft <= 2, end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 2 });
    };
    const keyboard = (event: KeyboardEvent) => {
      if (event.target !== track || track.tabIndex < 0) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault(); move(event.key === "ArrowLeft" ? -1 : 1);
      } else if (event.key === "Home" || event.key === "End") {
        event.preventDefault(); track.scrollTo({ left: event.key === "Home" ? 0 : track.scrollWidth, behavior: reduced ? "auto" : "smooth" });
      }
    };
    const resize = new ResizeObserver(update);
    resize.observe(track);
    [...track.children].forEach(child => resize.observe(child));
    const mutation = new MutationObserver(update);
    mutation.observe(track, { childList: true });
    track.addEventListener("scroll", update, { passive: true });
    track.addEventListener("keydown", keyboard);
    update();
    return () => { resize.disconnect(); mutation.disconnect(); track.removeEventListener("scroll", update); track.removeEventListener("keydown", keyboard); };
  }, [trackRef, reduced]);

  function move(direction: number) {
    const track = trackRef.current;
    const first = track?.firstElementChild;
    if (!track || !first) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({ left: direction * (first.getBoundingClientRect().width + gap), behavior: reduced ? "auto" : "smooth" });
  }
  if (!position.overflow) return null;
  return (
    <div className="carousel-navigation" role="group" aria-label={label}>
      <button type="button" aria-label={previousLabel} aria-controls={trackId} disabled={position.start} onClick={() => move(-1)}><ArrowLeft size={20} aria-hidden="true" /></button>
      <button type="button" aria-label={nextLabel} aria-controls={trackId} disabled={position.end} onClick={() => move(1)}><ArrowRight size={20} aria-hidden="true" /></button>
    </div>
  );
}
