import { useCallback, useEffect, useRef, useState } from "react";
import PresentationToolbar from "./PresentationToolbar";
import { presentationPages } from "./pages";
import { presentationConfig as config } from "./config";
import "./presentation.css";

export default function Presentation() {
  const root = useRef<HTMLElement>(null);
  const currentRef = useRef(1);
  const [current, setCurrent] = useState(1);
  const [exporting, setExporting] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [status, setStatus] = useState("");
  const navigate = useCallback((number: number) => {
    const page = Math.max(1, Math.min(presentationPages.length, number));
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    document.getElementById(`presentation-page-${page}`)?.scrollIntoView({
      behavior: reduced ? "instant" : "smooth",
      block: "start",
    });
    setCurrent(page);
    currentRef.current = page;
  }, []);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = config.pdfFilename.replace(/\.pdf$/i, "");
    document.body.classList.add("presentation-document");
    const pages = [
      ...(root.current?.querySelectorAll<HTMLElement>(".presentation-page") ||
        []),
    ];
    const ratios = new Map<Element, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) =>
          ratios.set(entry.target, entry.intersectionRatio),
        );
        const visible = [...ratios.entries()].sort((a, b) => b[1] - a[1])[0];
        if (visible && visible[1] > 0) {
          const number = Number((visible[0] as HTMLElement).dataset.page);
          setCurrent(number);
          currentRef.current = number;
        }
      },
      { threshold: [0, 0.15, 0.35, 0.55, 0.75, 1] },
    );
    pages.forEach((page) => observer.observe(page));
    const handleFullscreen = () => setFullscreen(!!document.fullscreenElement);
    const handleKeys = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLElement &&
        event.target.closest("button,select,input,a,textarea")
      )
        return;
      if (["ArrowRight", "PageDown"].includes(event.key)) {
        event.preventDefault();
        navigate(currentRef.current + 1);
      }
      if (["ArrowLeft", "PageUp"].includes(event.key)) {
        event.preventDefault();
        navigate(currentRef.current - 1);
      }
    };
    document.addEventListener("fullscreenchange", handleFullscreen);
    document.addEventListener("keydown", handleKeys);
    return () => {
      observer.disconnect();
      document.title = previousTitle;
      document.body.classList.remove("presentation-document");
      document.removeEventListener("fullscreenchange", handleFullscreen);
      document.removeEventListener("keydown", handleKeys);
    };
  }, [navigate]);

  const exportPdf = async () => {
    if (exporting) return;
    setExporting(true);
    setStatus("Preparando as 11 páginas, imagens e fontes…");
    try {
      await document.fonts.ready;
      await Promise.all(
        [...root.current!.querySelectorAll<HTMLImageElement>("img")].map(
          (image) => image.decode(),
        ),
      );
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      );
      setStatus("Na janela de impressão, escolha Salvar como PDF.");
      window.print();
    } catch {
      setStatus(
        "Não foi possível carregar todas as imagens. Aguarde e tente exportar novamente.",
      );
    } finally {
      setExporting(false);
    }
  };
  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      setStatus("O navegador não permitiu abrir a tela cheia.");
    }
  };

  return (
    <div className="ps-root">
      <main
        className="ps-presentation"
        ref={root}
        aria-label="Proposta institucional Visite Rebouças 2027"
      >
        {presentationPages.map((Slide, index) => (
          <Slide key={index} />
        ))}
      </main>
      <PresentationToolbar
        current={current}
        total={presentationPages.length}
        exporting={exporting}
        fullscreen={fullscreen}
        status={status}
        onNavigate={navigate}
        onExport={exportPdf}
        onFullscreen={toggleFullscreen}
      />
    </div>
  );
}
