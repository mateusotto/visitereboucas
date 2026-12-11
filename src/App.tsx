import "./styles/home-refine.css";
import BotanicalFoliage from "./components/BotanicalFoliage";
import { useState, useCallback, useEffect } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import NatalLuzSection from "./components/NatalLuzSection";
import NatalLuzBannerArtwork from "./components/NatalLuzBannerArtwork";
import DestinationSearch from "./components/DestinationSearch";
import CityIntroduction from "./components/CityIntroduction";
import PlacesExplorer from "./components/PlacesExplorer";
import LeisureSection from "./components/LeisureSection";
import { getExplorePlaces } from "./data/explorePlaces";
import DestinationModal from "./components/DestinationModal";
import BenzedeirasCarousel from "./components/BenzedeirasCarousel";
import RuralTourism from "./components/RuralTourism";
import Gastronomy from "./components/Gastronomy";
import Accommodation from "./components/Accommodation";
import CultureAndHistory from "./components/CultureAndHistory";
import VisitPlanning from "./components/VisitPlanning";
// TravelPackages ("Três formas de viver o interior") fica fora da página
// enquanto não houver roteiros ativos; o componente segue em components/.
import Footer from "./components/Footer";
import { type Destination } from "./data/destinations";
import { categorySections, categoryMapKinds } from "./data/categories";
import { useAccessibleReducedMotion } from "./accessibility/useAccessibleReducedMotion";
// Reativar quando a divulgação do evento estiver pronta.
const eventBannerEnabled = false;

export default function App() {
  const [selected, setSelected] = useState<Destination | null>(null);
  const reduced = useAccessibleReducedMotion();
  const [pastHero, setPastHero] = useState(false);
  const [eventBannerDismissed, setEventBannerDismissed] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => {
      setPastHero(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
    }, { threshold: 0 });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const [exploring, setExploring] = useState<string | null>(null);
  const [mapFilter, setMapFilter] = useState<{ kind: number | null; revision: number } | null>(null);
  // Rola até a seção e registra no histórico, para o "voltar" do navegador
  // retornar ao ponto anterior em vez de sair do site.
  const goTo = (id: string) => {
    if (window.location.hash !== `#${id}`)
      window.history.pushState(null, "", `#${id}`);
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
  };
  const closeExplorer = useCallback(() => setExploring(null), []);
  const explore = (value: string) => setExploring(value);
  const chooseCategory = (value: string) => {
    const section = categorySections[value];
    if (section) return goTo(section);
    setMapFilter((previous) => ({ kind: categoryMapKinds[value] ?? null, revision: (previous?.revision ?? 0) + 1 }));
    goTo("planeje");
  };
  return (
    <MotionConfig
      reducedMotion={reduced ? "always" : "user"}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <DestinationSearch
          onCategory={chooseCategory}
          onSelectPlace={setSelected}
        />
        <CityIntroduction />
        <LeisureSection onSelect={setSelected} />
        <div className="botanical-sections">
          <BotanicalFoliage className="botanical-foliage-top" lean={-10} />
          <BotanicalFoliage className="botanical-foliage-join" lean={14} />
          <BotanicalFoliage className="botanical-foliage-bottom" lean={8} />
          <RuralTourism onExplore={() => explore("Turismo rural")} />
          <BenzedeirasCarousel />
        </div>
        <Gastronomy onSelect={setSelected} />
        <Accommodation onSelect={setSelected} />
        <CultureAndHistory
          onSelect={setSelected}
        />
        <NatalLuzSection />
        <VisitPlanning mapFilter={mapFilter} />
        <section className="final-scene" aria-labelledby="final-title">
          <img
            src="/images/foto-11.webp"
            srcSet="/images/foto-11-small.webp 720w, /images/foto-11.webp 1920w"
            sizes="100vw"
            alt="Rebouças entre campos e áreas verdes, vista do alto"
            loading="lazy"
            width="1920"
            height="1080"
          />
          <motion.div
            className="container final-content"
            initial={reduced ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
          >
            <h2 id="final-title">
              Tem muito de Rebouças
              <br /> esperando por <em>você.</em>
            </h2>
            <p>
              Viva novas experiências, descubra nossas histórias e encontre bons
              motivos para voltar.
            </p>
            <a className="btn btn-paper" href="#descobrir">
              Comece a explorar <ArrowUpRight size={18} />
            </a>
          </motion.div>
        </section>
      </main>
      <Footer />
      <AnimatePresence>
      {eventBannerEnabled && pastHero && !eventBannerDismissed && (
        <motion.aside
          key="event-banner"
          className="event-banner-floating"
          aria-label="Natal Luz 2026 em Rebouças"
          initial={{ x: "-50%", y: reduced ? 0 : "calc(100% + 24px)", opacity: 0 }}
          animate={{ x: "-50%", y: 0, opacity: 1 }}
          exit={{ x: "-50%", y: reduced ? 0 : "calc(100% + 24px)", opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          <NatalLuzBannerArtwork />
          <button type="button" className="event-banner-close" aria-label="Fechar banner de eventos" onClick={() => setEventBannerDismissed(true)}>
            <X size={20} aria-hidden="true" />
          </button>
        </motion.aside>
      )}
      </AnimatePresence>
      <PlacesExplorer title={exploring} places={exploring ? getExplorePlaces(exploring) : []} onClose={closeExplorer} onSelect={setSelected} />
      <DestinationModal
        destination={selected}
        onClose={() => setSelected(null)}
      />
    </MotionConfig>
  );
}
