import { useEffect, useRef } from 'react';
import type { Destination } from '../data/destinations';
import FoodPlaceAttributes, { FoodAttributeLegend } from './FoodPlaceAttributes';
import { Accessibility, X } from 'lucide-react';
import { responsiveSrcSet } from './Editorial';
import '../styles/place-explorer.css';

export default function PlacesExplorer({ title, places, onClose, onSelect }: { title: string | null; places: Destination[]; onClose: () => void; onSelect: (d: Destination) => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!title) return;

    const dialog = dialogRef.current;
    if (!dialog) return;

    // Lock body scroll
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousBodyStyle = {
      overflow: document.body.style.overflow,
      paddingRight: document.body.style.paddingRight,
    };
    document.body.style.overflow = 'hidden';
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    dialog.showModal();
    dialog.querySelector<HTMLButtonElement>('.explorer-close-button')?.focus();

    const handleCancel = (e: Event) => {
      e.preventDefault();
      onClose();
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (dialog === e.target) {
        onClose();
      }
    };

    dialog.addEventListener('cancel', handleCancel);
    document.addEventListener('click', handleClickOutside);

    return () => {
      dialog.removeEventListener('cancel', handleCancel);
      document.removeEventListener('click', handleClickOutside);
      dialog.close();
      document.body.style.overflow = previousBodyStyle.overflow;
      document.body.style.paddingRight = previousBodyStyle.paddingRight;
      previousFocus?.focus({ preventScroll: true });
    };
  }, [title, onClose]);

  const handleSelect = (d: Destination) => {
    onSelect(d);
  };

  const hasFoodAttributes = places.some((d) => {
    return ['padaria-lopes', 'gumeiro', 'dal-pizzol'].includes(d.id);
  });

  if (!title) return null;

  return (
    <dialog ref={dialogRef} className="places-explorer" aria-labelledby="explore-title">
      <header className="explorer-header">
        <div>
        <p className="explorer-eyebrow">EXPLORAR REBOUÇAS</p>
        <h2 id="explore-title">{title}</h2>
        </div>
        <button
          aria-label="Fechar exploração"
          className="explorer-close-button"
          onClick={onClose}
        >
          <X size={22} aria-hidden="true" />
        </button>
      </header>
      <div className="explorer-grid">
        {places.length === 0 ? (
          <p className="explorer-empty-state">Nenhum lugar encontrado.</p>
        ) : (
          places.map((d) => (
            <article key={d.id} className="explorer-article">
              <button
                className="explorer-photo-button"
                aria-label={`Conhecer ${d.name}`}
                onClick={() => handleSelect(d)}
              >
                <img
                  src={`/images/${d.images[0]}`}
                  srcSet={responsiveSrcSet(d.images[0])}
                  sizes="(max-width: 767px) 100vw, 33vw"
                  loading="lazy"
                  decoding="async"
                  alt={d.name}
                  className="explorer-image"
                />
              </button>
              <div className="explorer-content">
                <p className="explorer-category">{d.category}</p>
                <h3 className="explorer-name">{d.name}</h3>
                <p className="explorer-description">{d.description}</p>
                <FoodPlaceAttributes placeId={d.id} />
                {['padaria-lopes', 'gumeiro', 'dal-pizzol'].includes(d.id) && (
                  <p className="explorer-access"><Accessibility size={17} aria-hidden="true" /> Acessibilidade: consulte o local.</p>
                )}
                <button
                  className="explorer-detail-button"
                  onClick={() => handleSelect(d)}
                >
                  Conhecer local
                </button>
              </div>
            </article>
          ))
        )}
      </div>
      {hasFoodAttributes && <FoodAttributeLegend />}
    </dialog>
  );
}