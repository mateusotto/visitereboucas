import "../styles/brand-logo.css";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
const links = [
  ["Explorar", "#descobrir"],
  ["O que fazer", "#lazer"],
  ["Gastronomia", "#gastronomia"],
  ["Hospedagem", "#hospedagem"],
  ["História e cultura", "#historia"],
];
export default function Header() {
  const [scrolled, setScrolled] = useState(false),
    [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null),
    panel = useRef<HTMLDivElement>(null),
    reduced = useReducedMotion();
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 64);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
      if (e.key === "Tab") {
        const items = [
          button.current,
          ...Array.from(
            panel.current?.querySelectorAll<HTMLElement>("a") ?? [],
          ),
        ].filter(Boolean) as HTMLElement[];
        const first = items[0],
          last = items.at(-1);
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
        if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    const resize = () => {
      if (window.innerWidth >= 1120) setOpen(false);
    };
    window.addEventListener("keydown", key);
    window.addEventListener("resize", resize);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", key);
      window.removeEventListener("resize", resize);
    };
  }, [open]);
  return (
    <header
      className={`header ${scrolled ? "scrolled" : ""} ${open ? "menu-is-open" : ""}`}
    >
      <div className="header-inner container">
        <a
          href="#inicio"
          className="wordmark"
          aria-label="Visite Rebouças., início"
          onClick={() => setOpen(false)}
        >
          <img
            src={scrolled || open ? "/images/visite-reboucas-logo-dark.svg" : "/images/visite-reboucas-logo.svg"}
            alt=""
            width={885}
            height={236}
          />
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {links.map(([label, url]) => (
            <a href={url} key={url}>
              {label}
            </a>
          ))}
        </nav>
        <a href="#planeje" className="header-cta">
          Planeje sua visita <ArrowUpRight size={16} />
        </a>
        <button
          ref={button}
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            className="mobile-navigation"
            ref={panel}
            initial={reduced ? false : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
          >
            <nav aria-label="Navegação móvel">
              {[...links, ["Planeje sua visita", "#planeje"]].map(
                ([label, url], i) => (
                  <motion.a
                    href={url}
                    key={url}
                    onClick={() => setOpen(false)}
                    initial={reduced ? false : { opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: reduced ? 0 : i * 0.035 }}
                  >
                    {label}
                    <ArrowUpRight size={22} />
                  </motion.a>
                ),
              )}
            </nav>
            <p>Centro-Sul do Paraná, Brasil</p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
