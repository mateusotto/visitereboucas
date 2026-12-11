import { useEffect, useRef, useState } from "react";
import { motion, type Variants } from "motion/react";
import { useAccessibleReducedMotion } from "../accessibility/useAccessibleReducedMotion";
import { ArrowUpRight, TrainFront, Flag, MapPin } from "lucide-react";
import "../styles/city-introduction.css";

const milestones = [
  { year: "1900", label: "Chegada da ferrovia", Icon: TrainFront },
  { year: "1930", label: "Emancipação política", Icon: Flag },
  {
    year: "1943",
    label: "Uma nova identidade: a cidade passa a se chamar Rebouças",
    Icon: MapPin,
  },
];

// Fotos históricas em preto e branco, enquadradas com o assunto à direita
// (o lado esquerdo fica sob o texto). Originais em docs/source-media/historia.
const photos = [
  {
    name: "historia-trem",
    alt: "Locomotiva chegando à estação de Rebouças na década de 1970",
    credit: "Fotografia: Aderbal Pavloski · Déc. 1970",
  },
  {
    name: "historia-estacao",
    alt: "Estação ferroviária e praça de Rebouças em 1942",
    credit: "Arquivo RFFSA · 1942",
  },
  {
    name: "historia-rua",
    alt: "Carroças e moradores em rua de Rebouças nas primeiras décadas",
    credit: "Acervo histórico de Rebouças",
  },
];
const SLIDE_MS = 6500;

const ease = [0.22, 1, 0.36, 1] as const;

// A linha "se desenha" e cada marco entra em sequência, acompanhando o traço.
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.22, delayChildren: 0.2 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
};
const dot: Variants = {
  hidden: { scale: 0.4, opacity: 0 },
  show: {
    scale: 1,
    opacity: 1,
    transition: { type: "spring", stiffness: 260, damping: 18 },
  },
};

// Trilho horizontal (desktop); no celular ele é substituído por segmentos via CSS.
const track: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  show: {
    clipPath: "inset(0 0% 0 0)",
    transition: { duration: 1.2, ease, delay: 0.15 },
  },
};

const CityIntroduction = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useAccessibleReducedMotion();
  const introGroup: Variants = { hidden: {}, show: { transition: { staggerChildren: reduced ? 0 : .075 } } };
  const introItem: Variants = { hidden: { opacity: 0, y: reduced ? 0 : 14 }, show: { opacity: 1, y: 0, transition: { duration: reduced ? 0 : .42, ease } } };
  const [active, setActiveIndex] = useState(0);
  // A foto anterior fica opaca por baixo enquanto a nova surge por cima;
  // assim o fundo escuro nunca aparece no meio da troca.
  const [previous, setPrevious] = useState<number | null>(null);
  const setActive = (next: number) => {
    if (next === active) return;
    setPrevious(active);
    setActiveIndex(next);
  };
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);

  // near: começa a carregar as fotos; visible: só alterna com a seção na tela.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !visible) return;
    const id = window.setInterval(
      () => setActive((active + 1) % photos.length),
      SLIDE_MS,
    );
    return () => window.clearInterval(id);
  }, [reduced, visible, active]);

  return (
    <section
      id="sobre-reboucas"
      className="city-intro"
      aria-labelledby="city-intro-title"
      ref={sectionRef}
    >
      <div className="city-intro-slides" aria-hidden="true">
        {photos.map((photo, i) => (
          <img
            key={photo.name}
            className={`city-intro-background${
              i === active ? " is-active" : i === previous ? " is-previous" : ""
            }`}
            src={i === 0 || near ? `/images/${photo.name}.webp` : undefined}
            srcSet={
              i === 0 || near
                ? `/images/${photo.name}-small.webp 900w, /images/${photo.name}.webp 1920w`
                : undefined
            }
            sizes="100vw"
            alt=""
            width="1920"
            height="1170"
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
      <div className="city-intro-shade" aria-hidden="true"></div>
      <div className="container city-intro-layout">
        <motion.div className="city-intro-text" variants={introGroup} initial={reduced ? false : "hidden"} whileInView="show" viewport={{ once: true, amount: .2 }}>
          <motion.h2 variants={introItem} id="city-intro-title">Entre trilhos, raízes e encontros.</motion.h2>
          <motion.p variants={introItem}>
            No Centro-Sul do Paraná, Rebouças cresceu ao redor da estação
            ferroviária. A chegada dos trilhos, no início do século XX,
            impulsionou seu desenvolvimento e deixou marcas que seguem presentes
            na identidade da cidade.
          </motion.p>
          <motion.p variants={introItem}>
            Integrante da região turística Terra dos Pinheirais, o município
            preserva suas raízes na agricultura familiar, nos sabores locais e
            na hospitalidade de sua gente. Aqui, a história se encontra com o
            ritmo tranquilo do interior.
          </motion.p>
        </motion.div>

        <motion.div
          className="city-timeline"
          variants={container}
          initial={reduced ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.span
            className="city-timeline-track"
            variants={track}
            aria-hidden="true"
          />
          <ol aria-label="Marcos da história de Rebouças">
            {milestones.map(({ year, label, Icon }) => (
              <motion.li key={year} variants={item}>
                <motion.span className="city-timeline-dot" variants={dot}>
                  <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                </motion.span>
                <div className="city-timeline-card">
                  <time dateTime={year}>{year}</time>
                  <span>{label}</span>
                </div>
              </motion.li>
            ))}
          </ol>
        </motion.div>

        <div className="city-intro-footer">
          <a href="#historia" className="text-link">
            Conheça nossas raízes <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <div className="city-intro-slide-meta">
            <p className="city-intro-credit" aria-live="polite">
              {photos[active].credit}
            </p>
            <div
              className="city-intro-dots"
              role="group"
              aria-label="Fotos históricas"
            >
              {photos.map((photo, i) => (
                <button
                  key={photo.name}
                  type="button"
                  aria-label={`Foto ${i + 1}: ${photo.alt}`}
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                >
                  <span />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CityIntroduction;
