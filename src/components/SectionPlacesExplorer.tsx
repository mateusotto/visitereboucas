import { useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { Plus } from "lucide-react";
import { getExplorePlaces } from "../data/explorePlaces";
import type { Category, Destination } from "../data/destinations";
import { useAccessibleReducedMotion } from "../accessibility/useAccessibleReducedMotion";
import DestinationCard from "./DestinationCard";
import "../styles/section-places-explorer.css";

type Props = {
  id: string;
  category: Category;
  label: string;
  title: string;
  onSelect: (place: Destination) => void;
  scrollOnOpen?: boolean;
  excludeIds?: readonly string[];
  renderExtras?: (place: Destination) => ReactNode;
  children?: (trigger: ReactNode) => ReactNode;
};

/** Shared inline exploration. Children can place the trigger inside an editorial layout. */
export default function SectionPlacesExplorer({ id, category, label, title, onSelect, renderExtras, excludeIds = [], scrollOnOpen = false, children }: Props) {
  const [expanded, setExpanded] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const regionRef = useRef<HTMLDivElement>(null);
  const reduced = useAccessibleReducedMotion();
  const places = getExplorePlaces(category).filter((place) => !excludeIds.includes(place.id));
  const close = () => {
    if (regionRef.current?.contains(document.activeElement)) {
      triggerRef.current?.focus({ preventScroll: true });
      const rect = triggerRef.current?.getBoundingClientRect();
      if (rect && (rect.top < 110 || rect.bottom > window.innerHeight)) {
        triggerRef.current?.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "center" });
      }
    }
    setExpanded(false);
  };
  const panel: Variants = {
    closed: {
      height: 0, opacity: 0, overflow: "hidden",
      transition: { when: "afterChildren", duration: reduced ? 0 : .22, staggerChildren: reduced ? 0 : .012, staggerDirection: -1 },
    },
    open: {
      height: "auto", opacity: 1, overflow: "hidden",
      transition: { duration: reduced ? 0 : .42, delayChildren: reduced ? 0 : .08, staggerChildren: reduced ? 0 : .045 },
      transitionEnd: { overflow: "visible" },
    },
  };
  const item: Variants = {
    closed: { opacity: 0, y: reduced ? 0 : 16, transition: { duration: reduced ? 0 : .14 } },
    open: { opacity: 1, y: 0, transition: { duration: reduced ? 0 : .3 } },
  };
  const trigger = <div className="section-places-action">
    <button ref={triggerRef} type="button" className="btn btn-outline section-places-toggle" aria-expanded={expanded} aria-controls={id} onClick={() => expanded ? close() : setExpanded(true)}>
      {expanded ? "Mostrar menos lugares" : label}
      <Plus size={18} aria-hidden="true" style={{ transform: expanded ? "rotate(45deg)" : "rotate(0deg)", transition: reduced ? "none" : "transform .25s ease" }} />
    </button>
  </div>;
  return <>
    {children ? children(trigger) : trigger}
    <div ref={regionRef} id={id} className="section-places-region" role="region" aria-labelledby={`${id}-title`} aria-hidden={!expanded} inert={!expanded}>
      <AnimatePresence initial={false}>
        {expanded && <motion.div key="places" className="section-places-panel" variants={panel} initial="closed" animate="open" exit="closed" onAnimationComplete={(animation) => {
          if (animation !== "open" || !scrollOnOpen || regionRef.current?.getAttribute("aria-hidden") !== "false") return;
          document.getElementById(`${id}-title`)?.focus({ preventScroll: true });
          regionRef.current?.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
        }}>
          <div className="section-places-content">
            <motion.h3 id={`${id}-title`} tabIndex={-1} variants={item}>{title}</motion.h3>
            <div className="section-places-grid">
              {places.map((place) => <motion.div key={place.id} className="section-places-item" variants={item}>
                <DestinationCard animateEntrance={false} destination={place} onClick={() => onSelect(place)}>{renderExtras?.(place)}</DestinationCard>
              </motion.div>)}
            </div>
            <motion.div className="section-places-bottom" variants={item}>
              <button type="button" className="btn btn-outline section-places-toggle" onClick={close} aria-expanded={expanded} aria-controls={id}>
                Mostrar menos lugares <Plus size={18} aria-hidden="true" style={{ transform: "rotate(45deg)" }} />
              </button>
            </motion.div>
          </div>
        </motion.div>}
      </AnimatePresence>
    </div>
  </>;
}
