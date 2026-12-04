import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import type { Map as MapLibreMap, Marker } from "maplibre-gl";
import {
  BedDouble,
  Utensils,
  Trees,
  Landmark,
  Bike,
  Wine,
  Fish,
  ShoppingBasket,
  CalendarDays,
  Plus,
  Minus,
  LocateFixed,
  X,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { demoPoints, type DemoPoint } from "../map/demoPoints";
import { mapAttribution } from "../map/attribution";
import "../styles/open-city-map.css";

const kinds = [
  { label: "Hospedagem", icon: BedDouble },
  { label: "Gastronomia", icon: Utensils },
  { label: "Natureza", icon: Trees },
  { label: "Cultura", icon: Landmark },
  { label: "Bicicleta", icon: Bike },
  { label: "Vinho", icon: Wine },
  { label: "Pesque-pagues", icon: Fish },
  { label: "Produtos locais", icon: ShoppingBasket },
  { label: "Eventos e festividades", icon: CalendarDays },
];
const filterOrder = [1, 0, 6, 2, 3, 4, 5, 7, 8];

const MIN_ZOOM = 10;
const MAX_ZOOM = 17;
// Limita a navegação ao entorno do município.
const MAX_BOUNDS: [[number, number], [number, number]] = [
  [-51.05, -25.85],
  [-50.33, -25.4],
];

const pointsBounds = (
  points: DemoPoint[],
): [[number, number], [number, number]] => {
  const lngs = points.map((p) => p.lng),
    lats = points.map((p) => p.lat);
  return [
    [Math.min(...lngs), Math.min(...lats)],
    [Math.max(...lngs), Math.max(...lats)],
  ];
};

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const fitPadding = () =>
  window.matchMedia("(max-width: 600px)").matches
    ? { top: 64, right: 64, bottom: 36, left: 20 }
    : { top: 72, right: 88, bottom: 56, left: 56 };

type Status = "idle" | "loading" | "ready" | "error";

export default function OpenCityMap({ filterRequest }: { filterRequest: { kind: number | null; revision: number } | null }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markerClass = useRef<typeof Marker | null>(null);
  const [map, setMap] = useState<MapLibreMap | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [tileError, setTileError] = useState(false);
  const [zoom, setZoom] = useState(12);

  const [points, setPoints] = useState<DemoPoint[]>(demoPoints);
  const [category, setCategory] = useState<number | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [hosts, setHosts] = useState<{ id: string; el: HTMLElement }[]>([]);

  const filteredPoints = useMemo(
    () =>
      category === null ? points : points.filter((p) => p.kind === category),
    [points, category],
  );

  useEffect(() => {
    if (!filterRequest) return;
    setCategory(filterRequest.kind);
    setSelected(null);
    setAdding(false);
  }, [filterRequest]);

  // Handlers da instância leem o estado atual por ref, sem recriar o mapa.
  const live = useRef({ adding, category, points });
  live.current = { adding, category, points };

  const initMap = useCallback(async () => {
    if (mapRef.current || !canvasRef.current) return;
    setStatus("loading");
    try {
      const [lib, style, worker] = await Promise.all([
        import("maplibre-gl"),
        import("../map/reboucasStyle"),
        import("maplibre-gl/dist/maplibre-gl-worker.mjs?url"),
        import("maplibre-gl/dist/maplibre-gl.css"),
      ]);
      const maplibregl = lib;
      maplibregl.setWorkerUrl(worker.default);
      markerClass.current = maplibregl.Marker;
      const instance = new maplibregl.Map({
        container: canvasRef.current,
        style: style.reboucasStyle,
        bounds: pointsBounds(demoPoints),
        fitBoundsOptions: { padding: fitPadding() },
        minZoom: MIN_ZOOM,
        maxZoom: MAX_ZOOM,
        maxBounds: MAX_BOUNDS,
        attributionControl: false,
        cooperativeGestures: true,
        dragRotate: false,
        pitchWithRotate: false,
        touchPitch: false,
        fadeDuration: prefersReducedMotion() ? 0 : 250,
        locale: {
          "Map.Title": "Mapa interativo de Rebouças",
          "CooperativeGesturesHandler.WindowsHelpText":
            "Use Ctrl + rolagem para aproximar o mapa",
          "CooperativeGesturesHandler.MacHelpText":
            "Use ⌘ + rolagem para aproximar o mapa",
          "CooperativeGesturesHandler.MobileHelpText":
            "Use dois dedos para mover o mapa",
        },
      });
      instance.touchZoomRotate.disableRotation();
      instance.keyboard.disableRotation();
      instance.on("load", () => setStatus("ready"));
      instance.on("error", (event) => {
        // Falhas isoladas de tiles não derrubam o mapa; apenas avisam.
        if ((event as { sourceId?: string }).sourceId) setTileError(true);
      });
      instance.on("zoomend", () => setZoom(instance.getZoom()));
      instance.on("dragstart", () => setSelected(null));
      instance.on("click", (event) => {
        const { adding: isAdding, category: cat, points: pts } = live.current;
        if (!isAdding) return;
        const kind = cat ?? pts.length % kinds.length;
        const point: DemoPoint = {
          id: `novo-${Date.now()}`,
          title: `${kinds[kind].label} · novo exemplo`,
          lat: event.lngLat.lat,
          lng: event.lngLat.lng,
          kind,
        };
        setPoints((prev) => [...prev, point]);
        setSelected(point.id);
        setAdding(false);
      });
      setZoom(instance.getZoom());
      mapRef.current = instance;
      setMap(instance);
    } catch {
      setStatus("error");
    }
  }, []);

  // O MapLibre (≈300 kB gzip) só é baixado quando a seção se aproxima da tela.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          observer.disconnect();
          void initMap();
        }
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(viewport);
    return () => {
      observer.disconnect();
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, [initMap]);

  // Sincroniza marcadores com o filtro; o conteúdo React entra por portal.
  useEffect(() => {
    const MarkerCtor = markerClass.current;
    if (!map || !MarkerCtor) return;
    const created = filteredPoints.map((point) => {
      const el = document.createElement("div");
      el.className = "city-map-pin-host";
      const marker = new MarkerCtor({ element: el, anchor: "bottom" })
        .setLngLat([point.lng, point.lat])
        .addTo(map);
      return { id: point.id, el, marker };
    });
    setHosts(created.map(({ id, el }) => ({ id, el })));
    return () => created.forEach(({ marker }) => marker.remove());
  }, [map, filteredPoints]);

  const camera = (nextZoom: number) => {
    if (!map) return;
    if (prefersReducedMotion()) map.jumpTo({ zoom: nextZoom });
    else map.easeTo({ zoom: nextZoom, duration: 450 });
  };
  const resetView = () => {
    setSelected(null);
    setAdding(false);
    map?.fitBounds(pointsBounds(demoPoints), {
      padding: fitPadding(),
      animate: !prefersReducedMotion(),
      duration: 700,
    });
  };
  // Se o cartão de detalhes cobriria o marcador, desloca o mapa com suavidade.
  const revealAbovePopup = (point: DemoPoint) => {
    if (!map) return;
    const { x, y } = map.project([point.lng, point.lat]);
    const { width, height } = map.getContainer().getBoundingClientRect();
    const compact = width < 600;
    const hidden = compact ? y > height - 230 : x < 340 && y > height - 230;
    if (!hidden) return;
    map.easeTo({
      center: [point.lng, point.lat],
      offset: [0, -height * 0.18],
      duration: prefersReducedMotion() ? 0 : 500,
    });
  };
  const chooseCategory = (value: number | null) => {
    setCategory(value);
    setSelected(null);
    setAdding(false);
  };
  const handleKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      setSelected(null);
      setAdding(false);
    }
  };

  const selectedPoint = points.find((p) => p.id === selected);

  return (
    <div className="city-map">
      <div className="city-map-head">
        <div>
          <p className="city-map-lede">
            Explore a cidade e o interior. Toque nos ícones para ver cada
            exemplo.
          </p>
        </div>
        <button
          type="button"
          className="city-map-add-button"
          aria-pressed={adding}
          onClick={() => setAdding(!adding)}
          disabled={status !== "ready"}
        >
          <Plus size={16} aria-hidden="true" />
          {adding ? "Clique no mapa…" : "Adicionar ponto"}
        </button>
      </div>

      <div
        className="city-map-filters"
        role="group"
        aria-label="Filtrar locais no mapa"
      >
        <button
          type="button"
          aria-pressed={category === null}
          onClick={() => chooseCategory(null)}
        >
          Todos <span>{points.length}</span>
        </button>
        {filterOrder.map((index) => {
          const { label, icon: Icon } = kinds[index];
          return (
            <button
              type="button"
              key={label}
              data-kind={index}
              aria-pressed={category === index}
              onClick={() => chooseCategory(index)}
            >
              <Icon size={16} aria-hidden="true" /> {label}
              <span>{points.filter((p) => p.kind === index).length}</span>
            </button>
          );
        })}
      </div>

      <div
        ref={viewportRef}
        className={`city-map-viewport is-${status}${adding ? " is-adding" : ""}`}
        role="region"
        aria-label="Área do mapa, controles e detalhes dos locais"
        aria-busy={status === "loading"}
        onKeyDown={handleKeyDown}
        data-zoom={Math.round(zoom)}
      >
        <div ref={canvasRef} className="city-map-canvas" />

        <div className="city-map-badge" aria-hidden="true">
          <MapPin size={15} strokeWidth={1.7} />
          <span>
            <strong>Rebouças</strong>
            <small>25°37′S · 50°41′O</small>
          </span>
        </div>

        {(status === "idle" || status === "loading") && (
          <div className="city-map-placeholder" aria-hidden="true">
            <span>Desenhando o mapa…</span>
          </div>
        )}

        {status === "error" && (
          <div className="city-map-fallback" role="status">
            <p>Não foi possível exibir o mapa interativo neste navegador.</p>
            <a
              className="btn btn-forest"
              href="https://www.google.com/maps/search/?api=1&query=Rebou%C3%A7as+Paran%C3%A1"
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir no Google Maps <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        )}

        {status === "ready" && (
          <div
            className="city-map-controls"
            role="group"
            aria-label="Controles do mapa"
          >
            <button
              type="button"
              aria-label="Aproximar mapa"
              onClick={() => camera(Math.min(MAX_ZOOM, zoom + 1))}
              disabled={zoom >= MAX_ZOOM - 0.01}
            >
              <Plus size={18} />
            </button>
            <button
              type="button"
              aria-label="Afastar mapa"
              onClick={() => camera(Math.max(MIN_ZOOM, zoom - 1))}
              disabled={zoom <= MIN_ZOOM + 0.01}
            >
              <Minus size={18} />
            </button>
            <button
              type="button"
              aria-label="Recentralizar em Rebouças"
              onClick={resetView}
            >
              <LocateFixed size={18} />
            </button>
          </div>
        )}

        {adding && (
          <p className="city-map-hint" role="status">
            Clique no mapa para posicionar um exemplo
          </p>
        )}

        {selectedPoint && (
          <aside
            className="city-map-popup"
            id="city-map-popup"
            aria-label="Detalhes do ponto ilustrativo"
            aria-live="polite"
          >
            <button
              type="button"
              className="city-map-popup-close"
              onClick={() => setSelected(null)}
              aria-label="Fechar detalhes"
            >
              <X size={18} />
            </button>
            <p className="city-map-popup-category">
              {kinds[selectedPoint.kind].label}
            </p>
            <h3 className="city-map-popup-title">{selectedPoint.title}</h3>
            <p className="city-map-popup-body">
              Ponto e posição ilustrativos para demonstração.
            </p>
          </aside>
        )}

        <div className="city-map-attribution">
          {mapAttribution.map(({ label, href }) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          ))}
        </div>
      </div>

      {tileError && status === "ready" && (
        <p className="city-map-error" role="status">
          Algumas áreas do mapa podem não ter carregado. Verifique sua conexão.
        </p>
      )}

      <p className="city-map-status">
        {filteredPoints.length} de {points.length} pontos ilustrativos. Locais e
        posições fictícios, sem correspondência com estabelecimentos reais.
      </p>

      <details className="city-map-text-alternative">
        <summary>Ver locais do mapa em lista</summary>
        <p>Os mesmos filtros do mapa se aplicam a esta lista. Todos os pontos são ilustrativos.</p>
        <ul>
          {filteredPoints.map(point => (
            <li key={point.id}>
              <strong>{point.title}</strong> · {kinds[point.kind].label}
              <span> · Latitude {point.lat.toFixed(4)}, longitude {point.lng.toFixed(4)}</span>
            </li>
          ))}
        </ul>
      </details>

      {hosts.map(({ id, el }) => {
        const point = points.find((p) => p.id === id);
        if (!point) return null;
        const Icon = kinds[point.kind].icon;
        const isSelected = selected === id;
        return createPortal(
          <button
            type="button"
            className={`city-map-pin${isSelected ? " selected" : ""}`}
            data-kind={point.kind}
            aria-label={`Ver ${point.title}`}
            aria-expanded={isSelected}
            aria-controls="city-map-popup"
            onClick={(e) => {
              e.stopPropagation();
              setSelected(id);
              revealAbovePopup(point);
            }}
          >
            <span className="city-map-pin-head">
              <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
            </span>
          </button>,
          el,
          id,
        );
      })}
    </div>
  );
}
