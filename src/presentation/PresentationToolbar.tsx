import {
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize,
  Minimize,
  LoaderCircle,
} from "lucide-react";

export default function PresentationToolbar({
  current,
  total,
  exporting,
  fullscreen,
  status,
  onNavigate,
  onExport,
  onFullscreen,
}: {
  current: number;
  total: number;
  exporting: boolean;
  fullscreen: boolean;
  status: string;
  onNavigate: (page: number) => void;
  onExport: () => void;
  onFullscreen: () => void;
}) {
  return (
    <nav className="ps-toolbar" aria-label="Controles da apresentação">
      <span className="ps-toolbar-title">
        Proposta institucional <span>2027</span>
      </span>
      <div className="ps-toolbar-navigation">
        <button
          type="button"
          aria-label="Página anterior"
          disabled={current === 1}
          onClick={() => onNavigate(current - 1)}
        >
          <ChevronLeft />
        </button>
        <label className="ps-page-select">
          <span className="ps-sr-only">Página atual</span>
          <select
            value={current}
            onChange={(e) => onNavigate(Number(e.target.value))}
          >
            {Array.from({ length: total }, (_, index) => (
              <option key={index} value={index + 1}>
                {String(index + 1).padStart(2, "0")} / {total}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          aria-label="Próxima página"
          disabled={current === total}
          onClick={() => onNavigate(current + 1)}
        >
          <ChevronRight />
        </button>
      </div>
      <button
        type="button"
        className="ps-fullscreen-button"
        aria-label={
          fullscreen ? "Sair da tela cheia" : "Visualizar em tela cheia"
        }
        onClick={onFullscreen}
      >
        {fullscreen ? <Minimize /> : <Maximize />}
      </button>
      <button
        type="button"
        className="ps-export-button"
        disabled={exporting}
        onClick={onExport}
      >
        {exporting ? <LoaderCircle className="ps-spin" /> : <Download />}
        <span>{exporting ? "Preparando PDF…" : "Exportar PDF"}</span>
      </button>
      <span className="ps-export-status" role="status" aria-live="polite">
        {status}
      </span>
    </nav>
  );
}
