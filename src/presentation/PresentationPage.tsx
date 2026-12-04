import type { ReactNode } from "react";
import { presentationConfig as config } from "./config";

export function ProjectMark({ compact = false }: { compact?: boolean }) {
  return config.logos.project ? (
    <img
      className="ps-project-logo"
      src={config.logos.project}
      alt={config.projectName}
    />
  ) : (
    <div
      className={`ps-project-mark${compact ? " ps-mark-compact" : ""}`}
      aria-label={config.projectName}
    >
      <span>visite</span>
      <strong>
        rebouças<span>.</span>
      </strong>
    </div>
  );
}

export function SlideHeading({
  eyebrow,
  children,
}: {
  eyebrow: string;
  children: ReactNode;
}) {
  return (
    <header className="ps-slide-heading">
      <p className="ps-eyebrow">{eyebrow}</p>
      <h2>{children}</h2>
    </header>
  );
}

export default function PresentationPage({
  number,
  label,
  theme = "light",
  className = "",
  children,
}: {
  number: number;
  label: string;
  theme?: "light" | "dark" | "photo";
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      className={`presentation-page ps-${theme} ps-page-${number} ${className}`}
      id={`presentation-page-${number}`}
      aria-label={`Página ${number} de 11: ${label}`}
      data-page={number}
    >
      <div className="ps-frame">{children}</div>
      <footer className="ps-page-meta">
        <span>
          {config.projectName} <span aria-hidden="true">/</span> {config.year}
        </span>
        <span>{label}</span>
        <span>
          {String(number).padStart(2, "0")} <span aria-hidden="true">—</span> 11
        </span>
      </footer>
    </section>
  );
}
