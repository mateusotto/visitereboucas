import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Download, Maximize, Minimize, Play, LayoutGrid, LoaderCircle } from "lucide-react";
import SalePages from "./SalePages";
import { saleConfig, salePages } from "./config";
import "./sale.css";
import "./redesign.css";
import "./refinement.css";

const municipalityStorageKey = "mot-sale-municipality";
const defaultMunicipality = salePages[0].title.replace(/^Uma nova experiência turística para\s+/, "").replace(/\.$/, "");
function normalizeMunicipality(value: string) {
  return value.trim().replace(/\s+/g, " ").replace(/^prefeitura\s+(?:municipal\s+)?de\s+/i, "").trim();
}
function savedMunicipality() {
  try { return normalizeMunicipality(localStorage.getItem(municipalityStorageKey) ?? "") || defaultMunicipality; }
  catch { return defaultMunicipality; }
}

export default function Sale() {
  const [municipality, setMunicipality] = useState(savedMunicipality);
  const [municipalityDraft, setMunicipalityDraft] = useState(municipality);
  const [municipalityFeedback, setMunicipalityFeedback] = useState("");
  const personalizedPages = salePages.map((page) => page.key === "cover" ? {
    ...page,
    eyebrow: `Prefeitura de ${municipality}`,
    title: `Uma nova experiência turística para ${municipality}.`,
  } : page);
  const root = useRef<HTMLDivElement>(null);
  const currentRef = useRef(1);
  const [current, setCurrent] = useState(1);
  const [stage, setStage] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [status, setStatus] = useState("");
  const navigate = useCallback((value: number) => {
    const page = Math.max(1, Math.min(salePages.length, value));
    currentRef.current = page;
    setCurrent(page);
    requestAnimationFrame(() => document.getElementById(`sale-page-${page}`)?.scrollIntoView({ behavior: "instant", block: "start" }));
  }, []);
  useEffect(() => {
    const title = document.title;
    document.title = saleConfig.pdfFilename.replace(/\.pdf$/, "");
    document.body.classList.add("sale-document");
    const onFullscreen = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFullscreen);
    return () => {
      document.title = title;
      document.body.classList.remove("sale-document");
      document.removeEventListener("fullscreenchange", onFullscreen);
    };
  }, []);
  useEffect(() => {
    if (stage) return;
    const ratios = new Map<Element, number>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => ratios.set(entry.target, entry.intersectionRatio));
      const visible = [...ratios.entries()].sort((a, b) => b[1] - a[1])[0];
      if (visible && visible[1] > 0) {
        const number = Number((visible[0] as HTMLElement).dataset.page);
        currentRef.current = number;
        setCurrent(number);
      }
    }, { threshold: [0, .1, .25, .5, .75, 1] });
    root.current?.querySelectorAll(".sale-page").forEach((page) => observer.observe(page));
    return () => observer.disconnect();
  }, [stage]);
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLElement && event.target.closest("button,select,a,input,textarea")) return;
      if (["ArrowRight", "PageDown"].includes(event.key)) { event.preventDefault(); navigate(currentRef.current + 1); }
      if (["ArrowLeft", "PageUp"].includes(event.key)) { event.preventDefault(); navigate(currentRef.current - 1); }
      if (event.key === "Home") { event.preventDefault(); navigate(1); }
      if (event.key === "End") { event.preventDefault(); navigate(salePages.length); }
      if (event.key === "Escape") setStage(false);
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [navigate]);
  const toggleStage = () => {
    setStage((value) => !value);
    requestAnimationFrame(() => document.getElementById(`sale-page-${currentRef.current}`)?.scrollIntoView({ behavior: "instant", block: "start" }));
  };
  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { setStatus("O navegador não permitiu abrir a tela cheia."); }
  };
  const exportPdf = async () => {
    if (exporting) return;
    setExporting(true);
    setStatus(`Preparando as ${salePages.length} páginas, imagens e fontes…`);
    try {
      await document.fonts.ready;
      await Promise.all([...root.current!.querySelectorAll("img")].map((image) => image.decode()));
      await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      setStatus("Na janela de impressão, selecione Salvar como PDF.");
      window.print();
    } catch { setStatus("Uma imagem não carregou. Aguarde e tente exportar novamente."); }
    finally { setExporting(false); }
  };
  return <div ref={root} className={`sale-root${stage ? " sale-stage-mode" : ""}`}>
    <form className="sale-personalization" onSubmit={(event) => {
      event.preventDefault();
      const value = normalizeMunicipality(municipalityDraft).replace(/[.!?]+$/, "").trim();
      if (!value || /^prefeitura(?: municipal)?(?: de)?$/i.test(value)) {
        setMunicipalityFeedback("Digite o nome do município para continuar.");
        return;
      }
      setMunicipality(value);
      setMunicipalityDraft(value);
      try {
        localStorage.setItem(municipalityStorageKey, value);
        setMunicipalityFeedback(`Capa atualizada para Prefeitura de ${value}.`);
      } catch {
        setMunicipalityFeedback(`Capa atualizada para Prefeitura de ${value}. A escolha vale enquanto esta página estiver aberta.`);
      }
    }}>
      <label htmlFor="sale-municipality">Personalizar prefeitura</label>
      <div className="sale-personalization-controls">
        <input id="sale-municipality" type="text" value={municipalityDraft} onChange={(event) => setMunicipalityDraft(event.target.value)} placeholder="Ex.: Prefeitura de Guarapuava" maxLength={100} required aria-describedby="sale-municipality-feedback" />
        <button type="submit">Aplicar</button>
      </div>
      <p id="sale-municipality-feedback" role="status" aria-live="polite">{municipalityFeedback || "Digite a cidade ou o nome da prefeitura para atualizar a capa."}</p>
    </form>
    <main className="sale-deck" aria-label="MOT Group: soluções para o desenvolvimento turístico municipal">
      {personalizedPages.map((page) => <SalePages key={page.number} page={page} current={current === page.number} />)}
    </main>
    <nav className="sale-toolbar" aria-label="Controles da apresentação comercial">
      <span className="sale-toolbar-label">MOT / Turismo</span>
      <div className="sale-page-picker">
        <button type="button" aria-label="Página anterior" disabled={current === 1} onClick={() => navigate(current - 1)}><ChevronLeft /></button>
        <label><span className="sale-sr-only">Página atual</span><select value={current} onChange={(event) => navigate(Number(event.target.value))}>{salePages.map((page) => <option key={page.number} value={page.number}>{String(page.number).padStart(2,"0")} / {salePages.length}</option>)}</select></label>
        <button type="button" aria-label="Próxima página" disabled={current === salePages.length} onClick={() => navigate(current + 1)}><ChevronRight /></button>
      </div>
      <button type="button" aria-label={stage ? "Ver todas as páginas" : "Modo de apresentação"} aria-pressed={stage} onClick={toggleStage}>{stage ? <LayoutGrid /> : <Play />}</button>
      <button type="button" aria-label={fullscreen ? "Sair da tela cheia" : "Visualizar em tela cheia"} onClick={toggleFullscreen}>{fullscreen ? <Minimize /> : <Maximize />}</button>
      <button type="button" className="sale-export" disabled={exporting} onClick={exportPdf}>{exporting ? <LoaderCircle /> : <Download />}<span>{exporting ? "Preparando…" : "Exportar PDF"}</span></button>
      <span role="status" aria-live="polite" className="sale-status">{status}</span>
    </nav>
  </div>;
}
