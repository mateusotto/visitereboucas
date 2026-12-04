import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowDown, BookOpen, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type NetworkInformation = { saveData?: boolean; effectiveType?: string };

// Vídeo (≈5 MB) só depois do carregamento e nunca em economia de dados,
// redes 2G ou para quem prefere menos movimento.
function useDeferredVideo(reduced: boolean | null) {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    if (reduced) return;
    const connection = (
      navigator as Navigator & { connection?: NetworkInformation }
    ).connection;
    if (connection?.saveData || /2g$/.test(connection?.effectiveType ?? ""))
      return;
    let idle = 0;
    const start = () => {
      idle = window.setTimeout(() => setAllowed(true), 300);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      window.clearTimeout(idle);
    };
  }, [reduced]);
  return allowed;
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null),
    reduced = useReducedMotion();
  const videoAllowed = useDeferredVideo(reduced);
  const [playing, setPlaying] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  return (
    <section
      id="inicio"
      className="hero"
      ref={ref}
      aria-labelledby="hero-title"
    >
      <motion.div
        className="hero-photo"
        style={reduced ? undefined : { y }}
        initial={reduced ? false : { scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* O pôster é a imagem LCP: aparece de imediato, sem fade. */}
        <img
          className="hero-poster"
          src="/images/foto-01.webp"
          srcSet="/images/foto-01-small.webp 720w, /images/foto-01.webp 1920w"
          sizes="100vw"
          alt=""
          width="1920"
          height="1080"
          fetchPriority="high"
          decoding="async"
        />
        {videoAllowed && (
          <video
            src="/videos/hero-background-loop.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
            className={playing ? "is-playing" : undefined}
            onPlaying={() => setPlaying(true)}
          />
        )}
      </motion.div>
      <div className="hero-scrim" />
      <div className="container hero-content">
        <h1 id="hero-title">
          {["O interior tem", "muito mais", "para viver."].map((line, i) => (
            <span className="hero-line" key={line}>
              <motion.span
                initial={reduced ? false : { y: "140%" }}
                animate={{ y: 0 }}
                transition={{
                  delay: 0.25 + i * 0.13,
                  duration: 1.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {i === 2 ? <em>{line}</em> : line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.9 }}
        >
          <p className="hero-description">
            Descubra paisagens, sabores, histórias e experiências que fazem de
            Rebouças um destino surpreendente.
          </p>
          <div className="button-row">
            <a className="btn btn-paper" href="#descobrir">
              Explore Rebouças <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a className="hero-secondary" href="#sobre-reboucas">
              <BookOpen size={19} strokeWidth={1.7} aria-hidden="true" />
              Conheça nossa história
            </a>
          </div>
        </motion.div>
      </div>
      <div className="container hero-bottom">
        <span>
          <MapPin size={15} aria-hidden="true" /> Rebouças · Terra dos
          Pinheirais
        </span>
      </div>
    </section>
  );
}
