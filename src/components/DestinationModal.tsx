import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  X,
  Instagram,
  Phone,
  MapPin,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import type { Destination } from "../data/destinations";
import { responsiveSrcSet } from "./Editorial";
export default function DestinationModal({
  destination: d,
  onClose,
}: {
  destination: Destination | null;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null),
    close = useRef<HTMLButtonElement>(null);
  const [index, setIndex] = useState(0),
    reduced = useReducedMotion();
  useEffect(() => {
    if (!d) return;
    const target = dialog.current,
      previous = document.activeElement as HTMLElement | null,
      overflow = document.body.style.overflow;
    setIndex(0);
    target?.showModal();
    document.body.style.overflow = "hidden";
    close.current?.focus();
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
      if (event.key === "Tab") {
        const focusables = Array.from(
          target?.querySelectorAll<HTMLElement>("button,a[href]") ?? [],
        );
        const first = focusables[0],
          last = focusables.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        }
        if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", keyboard);
    return () => {
      document.removeEventListener("keydown", keyboard);
      target?.close();
      document.body.style.overflow = overflow;
      previous?.focus({ preventScroll: true });
    };
  }, [d]);
  if (!d) return null;
  return (
    <dialog
      ref={dialog}
      className="destination-dialog"
      aria-labelledby="destination-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) onClose();
      }}
    >
      <motion.div
        className="dialog-shell"
        initial={reduced ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <button
          ref={close}
          className="dialog-close icon-button"
          onClick={onClose}
          aria-label="Fechar detalhes"
        >
          <X />
        </button>
        <div
          className={`dialog-photo ${d.id === "senia" || d.id === "dal-pizzol" ? "dialog-photo-contained" : ""}`}
        >
          <img
            src={`/images/${d.images[index]}`}
            srcSet={responsiveSrcSet(d.images[index])}
            sizes="(max-width: 767px) 100vw, 560px"
            alt={`${d.name}${d.images.length > 1 ? `, foto ${index + 1}` : ""}`}
            className={d.id === "cristo" ? "photo-cristo" : ""}
          />
          {d.images.length > 1 && (
            <div className="gallery-controls">
              <button
                aria-label="Foto anterior"
                onClick={() =>
                  setIndex((index - 1 + d.images.length) % d.images.length)
                }
              >
                <ChevronLeft size={20} />
              </button>
              <span aria-live="polite">
                {index + 1} / {d.images.length}
              </span>
              <button
                aria-label="Próxima foto"
                onClick={() => setIndex((index + 1) % d.images.length)}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
        <div className="dialog-copy">
          <span className="card-category">{d.category}</span>
          <h2 id="destination-title">{d.name}</h2>
          <p>{d.fullDescription}</p>
          {d.amenities.length > 0 && (
            <>
              <h3>O que você encontra</h3>
              <ul className="amenities">
                {d.amenities.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </>
          )}
          {d.location && (
            <p className="location-line">
              <MapPin size={17} />
              {d.location}
            </p>
          )}
          <div className="dialog-actions">
            {d.contact && (
              <a className="btn btn-forest" href={`tel:${d.contact}`}>
                <Phone size={17} /> Ligar para o local
              </a>
            )}
            {d.instagram && (
              <a
                className="btn btn-outline"
                href={`https://www.instagram.com/${d.instagram}/`}
                target="_blank"
                rel="noreferrer"
              >
                <Instagram size={17} /> Instagram do local
              </a>
            )}
            {d.directionsUrl && (
              <a
                className="text-link"
                href={d.directionsUrl}
                target="_blank"
                rel="noreferrer"
              >
                <MapPin size={17} /> Buscar no Google Maps
              </a>
            )}
          </div>
          <p className="source-note">
            Horários e serviços podem mudar: confirme diretamente com o local
            antes da visita.
          </p>
        </div>
      </motion.div>
    </dialog>
  );
}
