import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { CalendarDays } from "lucide-react";
import { useAccessibleReducedMotion } from "../accessibility/useAccessibleReducedMotion";
import "../styles/natal-luz-section.css";

const entrance = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function NatalLuzSection() {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useAccessibleReducedMotion();
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [mobile, setMobile] = useState(() => window.matchMedia("(max-width: 767px)").matches);
  const background = mobile ? "/videos/natal-luz-mobile.mp4" : "/videos/natal-luz-background-v2.mp4";
  const poster = mobile ? "/images/events/natal-luz-mobile-poster.webp" : "/images/events/natal-luz-background-v2-poster.webp";

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setLoaded(true);
    }, { threshold: 0.05 });
    if (section.current) observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const target = video.current;
    if (!target) return;
    if (!visible || reduced) target.pause();
    else void target.play().catch(() => {});
  }, [visible, reduced, loaded, mobile]);

  return (
    <section id="natal-luz" className="natal-luz-section" ref={section} aria-labelledby="natal-luz-title">
      <div className="natal-luz-media" aria-hidden="true">
        <picture>
          <source media="(max-width: 767px)" srcSet="/images/events/natal-luz-mobile-poster.webp" />
          <img src="/images/events/natal-luz-background-v2-poster.webp" alt="" loading="lazy" width={1440} height={810} />
        </picture>
        <video
          ref={video}
          src={loaded && !reduced ? background : undefined}
          poster={poster}
          muted loop playsInline preload="none" tabIndex={-1}
        />
      </div>
      <div className="natal-luz-shade" />
      <div className="container natal-luz-layout">
        <motion.div className="natal-luz-copy"
          initial={reduced ? false : "hidden"}
          animate={reduced ? "visible" : undefined}
          whileInView={reduced ? undefined : "visible"}
          viewport={{ once: true, amount: 0.15 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.09 } } }}
        >
          <motion.img variants={entrance} className="natal-luz-logo" src="/images/events/natal-luz-2026-logo.png" alt="Natal Luz 2026 — Caminho das Luzes" width={1425} height={713} loading="lazy" />
          <motion.p variants={entrance} className="natal-luz-date"><CalendarDays size={18} aria-hidden="true" /> De 3 a 20 de dezembro</motion.p>
          <motion.h2 variants={entrance} id="natal-luz-title">Venha viver a magia do <em>Natal Luz de Rebouças!</em></motion.h2>
          <motion.p variants={entrance}>De 3 a 20 de dezembro, nossa cidade se transforma em um cenário de encanto e magia. São 18 dias de celebração, com decoração natalina, apresentações culturais e experiências especiais para toda a família.</motion.p>
          <motion.p variants={entrance}>E, no dia 20, teremos um grande show nacional com <strong>Marcos &amp; Belutti!</strong></motion.p>
          <motion.p variants={entrance} className="natal-luz-invitation">Venha conhecer Rebouças e viver momentos inesquecíveis neste Natal.</motion.p>
        </motion.div>
      </div>
    </section>
  );
}
