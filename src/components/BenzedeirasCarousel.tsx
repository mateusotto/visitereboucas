import { useRef, useState, useEffect, type KeyboardEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  ArrowUpRight,
  Leaf,
} from "lucide-react";
import { Reveal } from "./Editorial";
import "../styles/benzedeiras-carousel.css";

const BenzedeirasCarousel = () => {
  const trackRef = useRef<HTMLUListElement>(null);
  const [start, setStart] = useState(true);
  const [end, setEnd] = useState(false);

  const data = [
    {
      name: "Dona Lurdes",
      role: "Benzedeira",
      image: "/images/benzedeira-lurdes.webp",
      tag: "Rezas e ramos",
      description:
        "Na tradição familiar, reúne rezas e ramos em benzeções associadas aos resfriados e ao cuidado cotidiano.",
    },
    {
      name: "Seu Benedito",
      role: "Benzedor",
      image: "/images/benzedor-benedito.webp",
      tag: "Quebranto e acolhimento",
      description:
        "Guarda orações aprendidas com os mais velhos e histórias de benzeções ligadas ao quebranto e ao mau-olhado.",
    },
    {
      name: "Dona Celina",
      role: "Benzedeira",
      image: "/images/benzedeira-celina.webp",
      tag: "Saberes de família",
      description:
        "Nas memórias de sua família, as benzeções acompanham quem busca conforto para o corpo cansado e as dores nas costas.",
    },
    {
      name: "Seu Antônio",
      role: "Benzedor",
      image: "/images/benzedor-antonio.webp",
      tag: "Fé e boas conversas",
      description:
        "Entre uma conversa e outra, compartilha rezas e costumes populares ligados à proteção do lar e ao bem-estar da família.",
    },
  ];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleScroll = () => {
      const { scrollLeft, clientWidth, scrollWidth } = track;
      setStart(scrollLeft <= 2);
      setEnd(scrollLeft + clientWidth >= scrollWidth - 2);
    };

    const resizeObserver = new ResizeObserver(handleScroll);
    resizeObserver.observe(track);
    handleScroll();

    track.addEventListener("scroll", handleScroll);

    return () => {
      track.removeEventListener("scroll", handleScroll);
      resizeObserver.disconnect();
    };
  }, []);

  const scrollBy = (direction: "prev" | "next") => {
    if (!trackRef.current) return;

    const track = trackRef.current;
    const li = track.querySelector("li");
    if (!li) return;

    const gap = parseFloat(getComputedStyle(track).columnGap || "0");
    const width = li.getBoundingClientRect().width + gap;

    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? "auto"
      : "smooth";

    if (direction === "next") {
      track.scrollBy({ left: width, behavior });
    } else {
      track.scrollBy({ left: -width, behavior });
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    if (!trackRef.current || e.target !== e.currentTarget) return;

    const track = trackRef.current;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? "auto"
      : "smooth";

    switch (e.key) {
      case "ArrowLeft":
        e.preventDefault();
        scrollBy("prev");
        break;
      case "ArrowRight":
        e.preventDefault();
        scrollBy("next");
        break;
      case "Home":
        e.preventDefault();
        track.scrollTo({ left: 0, behavior });
        break;
      case "End":
        e.preventDefault();
        track.scrollTo({ left: track.scrollWidth, behavior });
        break;
    }
  };

  return (
    <section
      id="saberes-populares"
      className="benze-section"
      aria-labelledby="benze-title"
    >
      <div className="container benze-container">
        <Reveal className="benze-recognition">
          <figure className="benze-recognition-photo">
            <img
              src="/images/benzedeiras-reconhecimento.webp"
              alt="Mulher segurando um cartão de identificação de benzedeira."
              width={960}
              height={1200}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div className="benze-recognition-copy">
            <h2 id="benze-recognition-title">
              O primeiro município do Brasil a reconhecer oficialmente{" "}
              <em>o ofício das benzedeiras.</em>
            </h2>
            <p className="benze-recognition-lead">
              Um reconhecimento que preserva uma tradição de fé, sabedoria e
              ancestralidade.
            </p>
            <p>
              Em 2010, a Lei Municipal nº 1.401 reconheceu a identidade coletiva
              das benzedeiras e regulamentou o livre acesso às plantas
              medicinais, valorizando saberes e práticas transmitidos entre
              gerações.
            </p>
            <a
              className="benze-recognition-link"
              href="https://g1.globo.com/pr/parana/noticia/2012/05/benzedeiras-sao-consideradas-profissionais-da-saude-no-parana.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              Leia a reportagem no
              <img
                className="benze-g1-logo"
                src="/images/g1-branco.svg"
                alt="G1"
                width={28}
                height={28}
              />
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <p className="benze-recognition-source">
              Saiba mais:{" "}
              <a
                href="https://www.cultura.pr.gov.br/Noticia/Em-marco-Museu-Paranaense-destaca-sabedoria-popular-e-ancestral-das-benzedeiras"
                target="_blank"
                rel="noopener noreferrer"
              >
                Secretaria da Cultura do Paraná · Museu Paranaense
              </a>
            </p>
          </div>
        </Reveal>
        <div className="benze-heading">
          <Reveal className="benze-copy">
            <h2 id="benze-title">
              Entre rezas, <em>ramos e memórias.</em>
            </h2>
            <p className="benze-intro">
              Conheça a tradição das benzedeiras e dos benzedores: histórias de
              fé, escuta e cuidado que atravessam gerações.
            </p>
          </Reveal>
          <div className="benze-nav">
            <button
              type="button"
              aria-label="Perfis anteriores"
              aria-controls="benze-track"
              disabled={start}
              onClick={() => scrollBy("prev")}
            >
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Próximos perfis"
              aria-controls="benze-track"
              disabled={end}
              onClick={() => scrollBy("next")}
            >
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        <ul
          id="benze-track"
          className="benze-track"
          aria-label="Perfis ilustrativos de benzedeiras e benzedores"
          tabIndex={0}
          ref={trackRef}
          onKeyDown={handleKeyDown}
        >
          {data.map((item) => (
            <li key={item.name}>
              <article className="benze-card">
                <div className="benze-photo">
                  <img
                    src={item.image}
                    srcSet={`${item.image.replace(".webp", "-small.webp")} 640w, ${item.image} 1200w`}
                    sizes="(max-width: 767px) 85vw, 400px"
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={1200}
                    alt={`Retrato ilustrativo de ${item.name}`}
                  />
                </div>
                <div className="benze-body">
                  <span className="benze-tag">
                    <Leaf aria-hidden="true" size={14} />
                    {item.tag}
                  </span>
                  <p className="benze-role">{item.role}</p>
                  <h3>{item.name}</h3>
                  <p className="benze-description">{item.description}</p>
                  <footer className="benze-card-footer">
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Rebou%C3%A7as%2C+Paran%C3%A1"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="benze-link"
                      aria-label={`Como chegar — mapa ilustrativo de ${item.name}`}
                    >
                      <MapPin aria-hidden="true" size={16} />
                      Como chegar
                      <ArrowUpRight aria-hidden="true" size={16} />
                    </a>
                    <small>Mapa ilustrativo</small>
                  </footer>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <p className="benze-note">
          Perfis fictícios e imagens geradas por IA. Os botões abrem o mapa
          geral de Rebouças.
        </p>
      </div>
    </section>
  );
};

export default BenzedeirasCarousel;
