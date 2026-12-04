import { Clock } from "lucide-react";
import { Reveal } from "./Editorial";
import "../styles/travel-packages.css";

interface Package {
  title: string;
  description: string;
  image: string;
  alt: string;
  duration: string;
  price: number;
  width: number;
  height: number;
}

const TravelPackages = () => {
  const packages: Package[] = [
    {
      title: "Bicicleta e vinho",
      description:
        "Um passeio de bicicleta por caminhos rurais, seguido de uma pausa para degustar vinhos e sabores do interior.",
      image: "/images/pacote-bicicleta-vinho.webp",
      alt: "Imagem ilustrativa de bicicletas e vinho no interior",
      duration: "4 horas",
      price: 189,
      width: 1200,
      height: 800,
    },
    {
      title: "Fim de semana no interior",
      description:
        "Dois dias para desacelerar, aproveitar uma estadia acolhedora e conhecer paisagens e tradições rurais.",
      image: "/images/pacote-fim-semana.webp",
      alt: "Imagem ilustrativa de uma hospedagem acolhedora no campo",
      duration: "2 dias e 1 noite",
      price: 690,
      width: 1200,
      height: 751,
    },
    {
      title: "Experiência gastronômica",
      description:
        "Um encontro com receitas regionais, produtos artesanais e os sabores que fazem parte da vida no interior.",
      image: "/images/pacote-gastronomia.webp",
      alt: "Imagem ilustrativa de uma mesa com sabores regionais",
      duration: "3 horas",
      price: 249,
      width: 1200,
      height: 800,
    },
  ];

  return (
    <section
      id="experiencias"
      className="travel-packages"
      aria-labelledby="packages-title"
    >
      <div className="container">
        <Reveal>
          <div className="packages-heading">
            <h2 id="packages-title">Três formas de viver o interior</h2>
            <p>Escolha uma experiência para imaginar sua próxima viagem.</p>
          </div>
        </Reveal>

        <div className="package-grid">
          {packages.map((pkg) => (
            <Reveal key={pkg.title}>
              <article className="package-card">
                <div className="package-image">
                  <img
                    src={pkg.image}
                    alt={pkg.alt}
                    width={pkg.width}
                    height={pkg.height}
                    decoding="async"
                    loading="lazy"
                  />
                </div>
                <div className="package-body">
                  <h3>{pkg.title}</h3>
                  <p>{pkg.description}</p>
                  <footer className="package-footer">
                    <div className="package-duration">
                      <Clock size={16} aria-hidden="true" />
                      {pkg.duration}
                    </div>
                    <div className="package-rate">
                      <strong>
                        R${" "}
                        {pkg.price.toLocaleString("pt-BR", {
                          maximumFractionDigits: 0,
                        })}
                      </strong>
                      <small>/ pessoa</small>
                    </div>
                  </footer>
                  <small className="package-demo">
                    Roteiro e valor ilustrativos
                  </small>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="packages-note">Imagens ilustrativas geradas por IA</p>
      </div>
    </section>
  );
};

export default TravelPackages;
