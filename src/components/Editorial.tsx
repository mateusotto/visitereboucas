import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
// Imagens com variante "-small" (640px) além das fotos "foto-*" (720px).
const smallVariants: Record<string, number> = {
  "pdf-03-00.webp": 864,
  "pdf-04-02.webp": 810,
  "pdf-05-00.webp": 1152,
  "pdf-05-01.webp": 768,
  "pdf-08-01.webp": 1152,
  "pdf-10-00.webp": 822,
  "pdf-10-02.webp": 960,
};
// srcSet responsivo para uma imagem de /images, quando houver variante menor.
export function responsiveSrcSet(name: string) {
  const small = `/images/${name.replace(".webp", "-small.webp")}`;
  if (name.startsWith("foto-")) return `${small} 720w, /images/${name} 1920w`;
  const full = smallVariants[name];
  return full ? `${small} 640w, /images/${name} ${full}w` : undefined;
}
export function Photo({
  name,
  alt,
  className = "",
  sizes = "(max-width: 767px) 100vw, 50vw",
  priority = false,
}: {
  name: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const srcSet = responsiveSrcSet(name);
  return (
    <img
      src={`/images/${name}`}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      width="1920"
      height="1080"
      className={className}
    />
  );
}
