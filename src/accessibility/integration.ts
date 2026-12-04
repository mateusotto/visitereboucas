import { accessibilityConfig as config } from "./config";

type SiennaState = { lang?: string; states: Record<string, boolean | number | string> };
declare global {
  interface Window {
    SiennaPlugin?: Promise<unknown>;
    __visiteSienna?: { state(): SiennaState; reapply(): void; close(): void };
  }
}
let initialization: Promise<void> | undefined;
const extraKey = "visite-accessibility-v1";
const root = () => document.getElementById("root")!;
const engine = () => window.__visiteSienna!;
const focusable = 'a[href],button:not([disabled]),select,[tabindex="0"]';

export function initializeAccessibility() {
  return initialization ??= setup().catch(error => {
    initialization = undefined;
    console.error("Não foi possível iniciar a acessibilidade", error);
  });
}

async function setup() {
  const html = document.documentElement;
  html.style.setProperty("--accessibility-color", config.color);
  html.style.setProperty("--accessibility-font", config.fontFamily);
  html.style.setProperty("--accessibility-size", `${config.buttonSize}px`);
  html.style.setProperty("--accessibility-offset", `${config.desktopOffset}px`);
  html.style.setProperty("--accessibility-mobile-offset", `${config.mobileOffset}px`);
  if (!window.__visiteSienna) {
    await new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.id = "visite-sienna-script";
      script.src = config.vendorUrl;
      script.async = true;
      script.dataset.aswLang = "pt";
      script.dataset.aswPosition = config.position;
      script.dataset.aswOffset = `${config.desktopOffset},${config.desktopOffset}`;
      script.onload = () => resolve();
      script.onerror = () => { script.remove(); reject(Error("Sienna local indisponível")); };
      document.head.appendChild(script);
    });
    await window.SiennaPlugin;
  }
  const container = document.querySelector<HTMLElement>(".asw-container")!;
  container.dataset.accessibilityUi = "true";
  const trigger = container.querySelector<HTMLButtonElement>(".asw-menu-btn")!;
  trigger.setAttribute("aria-label", "Acessibilidade");
  trigger.setAttribute("title", "Acessibilidade");
  trigger.setAttribute("aria-controls", "visite-accessibility-panel");
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.querySelector("svg")?.setAttribute("aria-hidden", "true");
  let opened = false, closing = false, previousOverflow = "", alignment = "";
  let guideKeyboardPosition = innerHeight / 2;
  const pausedVideos = new Set<HTMLVideoElement>();
  try { alignment = JSON.parse(localStorage.getItem(extraKey) || "{}").alignment || ""; } catch { /* Storage may be unavailable. */ }
  function saveAlignment() {
    root().dataset.accessibilityAlignment = alignment;
    try { localStorage.setItem(extraKey, JSON.stringify({ alignment })); } catch { /* Preferences remain usable in this tab. */ }
    document.querySelectorAll<HTMLButtonElement>("[data-text-alignment]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.textAlignment === alignment)));
  }
  saveAlignment();
  function syncTools() {
    const states = engine().state().states;
    html.dataset.accessibilityLargeText = String(Number(states.fontSize || 1) > 1);
    html.dataset.accessibilityReadingGuide = String(!!states["readable-guide"]);
    html.dataset.accessibilityReducedMotion = String(!!states["stop-animations"]);
    window.dispatchEvent(new Event("accessibility-preferences-change"));
    if (states["stop-animations"]) {
      document.querySelectorAll<HTMLVideoElement>("video").forEach(video => { if (!video.paused) { pausedVideos.add(video); video.pause(); } });
    } else {
      pausedVideos.forEach(video => { if (video.isConnected && !matchMedia("(prefers-reduced-motion: reduce)").matches) void video.play().catch(() => {}); });
      pausedVideos.clear();
    }
    container.querySelectorAll<HTMLElement>("[data-key]").forEach(button => {
      const key = button.dataset.key!;
      button.setAttribute("aria-pressed", String(button.classList.contains("asw-filter") ? states.contrast === key : !!states[key]));
    });
    const size = container.querySelector<HTMLElement>(".asw-amount");
    if (size) { size.textContent = `${Math.round(Number(states.fontSize || 1) * 100)}%`; size.setAttribute("aria-live", "polite"); }
    trigger.setAttribute("aria-label", "Acessibilidade");
    trigger.title = "Acessibilidade";
  }
  function closePanel() {
    if (!opened || closing) return;
    closing = true;
    const panel = container.querySelector<HTMLElement>(".asw-menu")!;
    const finish = () => {
      engine().close(); opened = false; closing = false;
      trigger.setAttribute("aria-expanded", "false");
      root().inert = false;
      document.body.style.overflow = previousOverflow;
      trigger.focus({ preventScroll: true });
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || engine().state().states["stop-animations"]) finish();
    else panel.animate([{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(12px)" }], { duration: 140, easing: "ease-in" }).finished.then(finish, finish);
  }
  function adaptPanel() {
    const panel = container.querySelector<HTMLElement>(".asw-menu");
    if (!panel || panel.dataset.adapted) return;
    panel.dataset.adapted = "true";
    panel.id = "visite-accessibility-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-label", "Menu de acessibilidade");
    panel.lang = config.language;
    panel.querySelectorAll(".asw-card-title").forEach(heading => { heading.setAttribute("role", "heading"); heading.setAttribute("aria-level", "3"); });
    panel.querySelectorAll<HTMLElement>(".asw-btn").forEach(button => {
      if (!(config.features as readonly string[]).includes(button.dataset.key!)) button.remove();
    });
    panel.querySelectorAll(".asw-card").forEach(card => {
      if (card.querySelector(".profiles,#asw-language")) card.remove();
    });
    panel.querySelectorAll(".asw-info-icon,.asw-footer").forEach(el => el.remove());
    const credits = document.createElement("p"); credits.className = "accessibility-credits";
    credits.textContent = "Ferramentas Sienna · Preferências salvas neste navegador. Este recurso complementa a acessibilidade do site.";
    panel.appendChild(credits);
    const title = panel.querySelector<HTMLElement>(".asw-menu-title")!;
    title.removeAttribute("href"); title.removeAttribute("target");
    title.setAttribute("role", "heading"); title.setAttribute("aria-level", "2");
    panel.querySelectorAll<HTMLElement>(".asw-menu-reset,.asw-menu-close,.asw-plus,.asw-minus").forEach(el => {
      if (el.tagName !== "BUTTON") { el.setAttribute("role", "button"); el.tabIndex = 0; }
    });
    panel.querySelector(".asw-plus")?.setAttribute("aria-label", "Aumentar tamanho dos textos");
    panel.querySelector(".asw-minus")?.setAttribute("aria-label", "Diminuir tamanho dos textos");
    panel.querySelectorAll(".asw-menu-reset").forEach(el => el.setAttribute("aria-label", "Restaurar configurações originais"));
    panel.querySelector(".asw-menu-close")?.setAttribute("aria-label", "Fechar acessibilidade");
    const labels: Record<string, string> = {
      "readable-font": "Fonte de leitura facilitada", "readable-guide": "Guia de leitura", "line-height": "Espaçamento entre linhas",
      "letter-spacing": "Espaçamento entre letras", "highlight-links": "Destacar links", "highlight-title": "Destacar títulos",
      "big-cursor": "Cursor ampliado", "monochrome": "Escala de cinza", "low-saturation": "Saturação baixa", "high-saturation": "Saturação alta",
      "high-contrast": "Alto contraste", "light-contrast": "Contraste claro", "dark-contrast": "Contraste escuro", "stop-animations": "Parar animações",
    };
    panel.querySelectorAll<HTMLElement>(".asw-btn").forEach(button => {
      const key = button.dataset.key!;
      const label = labels[key] || button.textContent!.trim();
      button.setAttribute("aria-label", label); button.title = label;
      if (labels[key]) { const text = button.querySelector(".asw-translate")!; text.textContent = label; text.setAttribute("data-translate", label); }
    });
    const alignmentGroup = document.createElement("div");
    alignmentGroup.className = "accessibility-alignment";
    alignmentGroup.setAttribute("role", "group"); alignmentGroup.setAttribute("aria-label", "Alinhamento dos textos");
    for (const [value, label] of [["", "Original"], ["left", "À esquerda"], ["center", "Ao centro"], ["right", "À direita"]]) {
      const button = document.createElement("button"); button.type = "button"; button.dataset.textAlignment = value;
      button.textContent = label; button.setAttribute("aria-label", `Alinhamento: ${label}`);
      button.onclick = () => { alignment = value; saveAlignment(); };
      alignmentGroup.appendChild(button);
    }
    const heading = document.createElement("h3"); heading.textContent = "Alinhamento dos textos";
    panel.querySelector(".asw-menu-content")!.append(heading, alignmentGroup);
    const guideHint = document.createElement("p"); guideHint.className = "accessibility-guide-hint";
    guideHint.textContent = "Guia de leitura: acompanhe o ponteiro ou use Alt + ↑ / ↓ fora do painel. No celular, a régua permanece no centro da tela.";
    panel.querySelector(".asw-menu-content")!.append(guideHint);
    saveAlignment();
    panel.querySelectorAll("svg").forEach(svg => svg.setAttribute("aria-hidden", "true"));
  }
  function updateOpen() {
    adaptPanel();
    const panel = container.querySelector<HTMLElement>(".asw-menu");
    const wrapper = panel?.parentElement;
    if (panel && wrapper?.style.display !== "none" && !opened) {
      opened = true; previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden"; root().inert = true;
      trigger.setAttribute("aria-expanded", "true");
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches && !engine().state().states["stop-animations"]) {
        panel.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 180, easing: "ease-out" });
      }
      (panel.querySelector(".asw-menu-close") as HTMLElement)?.focus();
    }
  }
  // The adapter keeps the native Sienna panel/controls; it repairs keyboard behavior.
  container.addEventListener("click", event => {
    const target = event.target as Element;
    if (target.closest(".asw-menu-close,.asw-overlay") || (target.closest(".asw-menu-btn") && opened)) {
      event.preventDefault(); event.stopImmediatePropagation(); closePanel(); return;
    }
    if (target.closest(".asw-menu-reset")) { alignment = ""; saveAlignment(); }
    setTimeout(() => { updateOpen(); syncTools(); }, 0);
  }, true);
  const observer = new MutationObserver(updateOpen);
  observer.observe(container, { childList: true, subtree: true });
  document.addEventListener("keydown", event => {
    if (opened) {
      if (event.key === "Escape") { event.preventDefault(); event.stopImmediatePropagation(); closePanel(); }
      else if (event.key === "Tab") {
        const items = [...container.querySelector<HTMLElement>(".asw-menu")!.querySelectorAll<HTMLElement>(focusable)].filter(el => el.getClientRects().length);
        const first = items[0], last = items.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      } else if ((event.key === "Enter" || event.key === " ") && (event.target as HTMLElement).matches('[role="button"]:not(button)')) {
        event.preventDefault(); (event.target as HTMLElement).click();
      }
    } else if (engine().state().states["readable-guide"] && event.altKey && ["ArrowDown", "ArrowUp"].includes(event.key)) {
      event.preventDefault(); guideKeyboardPosition = Math.min(innerHeight - 20, Math.max(20, guideKeyboardPosition + (event.key === "ArrowDown" ? 32 : -32)));
      document.dispatchEvent(new MouseEvent("mousemove", { clientY: guideKeyboardPosition }));
    }
  }, true);
  // Sienna's pointer guide is not available on touch: provide a fixed reading ruler.
  if (matchMedia("(pointer: coarse)").matches) {
    const guide = document.createElement("div"); guide.className = "accessibility-touch-guide"; guide.setAttribute("aria-hidden", "true"); document.body.appendChild(guide);
  }
  let scheduled = false;
  function refreshContent() {
    if (scheduled) return; scheduled = true;
    requestAnimationFrame(() => { scheduled = false; engine().reapply(); syncTools(); positionTrigger(); });
  }
  new MutationObserver(refreshContent).observe(root(), { childList: true, subtree: true });
  function positionTrigger() {
    const offset = innerWidth <= 600 ? config.mobileOffset : config.desktopOffset;
    let bottom: number = offset;
    document.querySelectorAll<HTMLElement>(".event-banner-floating,.ps-toolbar,.sale-toolbar").forEach(surface => {
      const r = surface.getBoundingClientRect();
      if (r.left < offset + config.buttonSize && r.right > offset) {
        // Final fixed position avoids following the banner's entry transform.
        bottom = Math.max(bottom, (parseFloat(getComputedStyle(surface).bottom) || 0) + surface.offsetHeight + 12);
      }
    });
    trigger.style.setProperty("--accessibility-bottom", `${bottom}px`);
  }
  window.addEventListener("resize", refreshContent, { passive: true });
  window.addEventListener("scroll", positionTrigger, { passive: true });
  document.addEventListener("play", event => {
    if (engine().state().states["stop-animations"] && event.target instanceof HTMLVideoElement) { pausedVideos.add(event.target); event.target.pause(); }
  }, true);
  syncTools(); positionTrigger();
}
