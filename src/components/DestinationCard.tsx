import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { useAccessibleReducedMotion } from "../accessibility/useAccessibleReducedMotion";
import type { Destination } from "../data/destinations";
import { Photo } from "./Editorial";
export default function DestinationCard({
  destination: d,
  onClick,
  children,
  animateEntrance = true,
}: {
  destination: Destination;
  onClick: () => void;
  children?: ReactNode;
  animateEntrance?: boolean;
}) {
  const reduced = useAccessibleReducedMotion();
  return (
    <motion.article
      className="destination-card"
      layout={!reduced && animateEntrance}
      initial={reduced || !animateEntrance ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced || !animateEntrance ? 0 : 0.3 }}
    >
      <button
        className="card-media"
        onClick={onClick}
        aria-label={`Conhecer ${d.name}`}
      >
        <Photo
          name={d.images[0]}
          alt={d.name}
          sizes="(max-width: 767px) 100vw, (max-width: 1119px) 50vw, 33vw"
          className={d.id === "cristo" ? "photo-cristo" : ""}
        />
        <span className="media-open">
          <ArrowUpRight size={21} />
        </span>
      </button>
      <div className="card-copy">
        <span className="card-category">{d.category}</span>
        <h3>{d.name}</h3>
        <p>{d.description}</p>
        {children}
        <button className="text-link" onClick={onClick}>
          Conhecer local <ArrowUpRight size={17} />
        </button>
      </div>
    </motion.article>
  );
}
