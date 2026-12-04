import {
  Tractor,
  Landmark,
  Store,
  Globe2,
  Handshake,
  MapPin,
  Search,
  Network,
  Camera,
  Megaphone,
  Layers3,
  Monitor,
  Check,
  QrCode,
  Phone,
  Mail,
  Sprout,
  HeartHandshake,
  ArrowRight,
  Utensils,
  Trees,
  Palette,
  BedDouble,
  Wrench,
  UsersRound,
} from "lucide-react";
import Page, { ProjectMark, SlideHeading } from "./PresentationPage";
import { DeviceMockup, VisibilityMockups } from "./Mockups";
import { currency, presentationConfig as config } from "./config";

export function CoverPage() {
  return (
    <Page
      number={1}
      label="Proposta institucional"
      theme="photo"
      className="ps-cover"
    >
      <img
        className="ps-cover-photo"
        src={config.photos.cover}
        alt="Vista aérea de Rebouças, entre a cidade e o verde do interior"
        fetchPriority="high"
      />
      <div className="ps-cover-shade" />
      <div className="ps-cover-top">
        <ProjectMark />
        <span className="ps-cover-edition">
          Uma cidade.
          <br />
          Muitas possibilidades.
        </span>
      </div>
      <div className="ps-cover-title">
        <p className="ps-eyebrow">TURISMO · CULTURA · DESENVOLVIMENTO</p>
        <h1>{config.subtitle}</h1>
        <p>{config.purpose}</p>
      </div>
      <div className="ps-cover-signature">
        <span>Uma iniciativa</span>
        <img src={config.logos.mot} alt="MOT Group" />
      </div>
    </Page>
  );
}

export function AboutPage() {
  return (
    <Page number={2} label="Quem somos" theme="dark" className="ps-about">
      <div className="ps-about-top">
        <p className="ps-eyebrow">QUEM SOMOS</p>
        <img className="ps-about-logo" src={config.logos.mot} alt="MOT Group" />
      </div>
      <div className="ps-about-layout">
        <div className="ps-about-main">
          <h2>
            Tecnologia e criatividade a serviço do{" "}
            <em>desenvolvimento local.</em>
          </h2>
          <p className="ps-about-lead">
            A MOT Group é um grupo de negócios guiado por tecnologia que combina
            estratégia, comunicação visual e proximidade humana para resolver
            desafios e criar novas oportunidades.
          </p>
          <p className="ps-about-hometown">
            <MapPin aria-hidden="true" /> Nascemos em Rebouças.
          </p>
        </div>
        <aside className="ps-about-card">
          <p className="ps-about-belief">
            Acreditamos que o conhecimento e a tecnologia também podem
            contribuir para o desenvolvimento das comunidades onde estamos
            inseridos.
          </p>
          <div className="ps-about-origin">
            <p className="ps-eyebrow">DA NOSSA VISÃO PARA A NOSSA TERRA</p>
            <p className="ps-about-origin-text">
              Foi a partir dessa visão que nasceu o <em>Visite Rebouças.</em>
            </p>
            <ArrowRight className="ps-about-arrow" aria-hidden="true" />
          </div>
        </aside>
      </div>
      <ul className="ps-about-values" aria-label="Nossos valores">
        <li>
          <span className="ps-about-icon">
            <Monitor aria-hidden="true" />
          </span>
          Tecnologia
        </li>
        <li>
          <span className="ps-about-icon">
            <Sprout aria-hidden="true" />
          </span>
          Desenvolvimento
        </li>
        <li>
          <span className="ps-about-icon">
            <HeartHandshake aria-hidden="true" />
          </span>
          Proximidade humana
        </li>
      </ul>
    </Page>
  );
}

export function PotentialPage() {
  return (
    <Page number={3} label="Nosso potencial">
      <div className="ps-potential-layout">
        <div className="ps-potential-copy">
          <SlideHeading eyebrow="NOSSO POTENCIAL">
            Rebouças tem muito mais <em>para ser descoberto.</em>
          </SlideHeading>
          <p>
            Entre paisagens rurais, tradições, histórias, sabores e pessoas,
            Rebouças possui uma identidade única e um potencial turístico que
            merece ganhar ainda mais visibilidade.
          </p>
          <p>
            Nossa cidade reúne experiências autênticas que podem atrair
            visitantes, fortalecer pequenos negócios e criar novas oportunidades
            para a comunidade.
          </p>
          <div className="ps-potential-tags">
            <span>
              <Tractor aria-hidden="true" /> Turismo rural
            </span>
            <span>
              <HeartHandshake aria-hidden="true" /> Benzedeiras e tradições
            </span>
            <span>
              <Utensils aria-hidden="true" /> Gastronomia
            </span>
            <span>
              <Trees aria-hidden="true" /> Natureza
            </span>
            <span>
              <Landmark aria-hidden="true" /> História e patrimônio
            </span>
            <span>
              <Store aria-hidden="true" /> Empreendedorismo local
            </span>
          </div>
        </div>
        <div className="ps-photo-mosaic">
          <figure className="ps-mosaic-rural">
            <img src={config.photos.rural} alt="Campos e matas de Rebouças" />
            <figcaption>Paisagens que acolhem.</figcaption>
          </figure>
          <figure>
            <img
              src={config.photos.food}
              alt="Pães e preparações da Padaria Lopes"
            />
            <figcaption>Sabores com identidade.</figcaption>
          </figure>
          <figure>
            <img
              src={config.photos.history}
              alt="Casa Amarela, patrimônio de Rebouças"
            />
            <figcaption>Histórias que permanecem.</figcaption>
          </figure>
        </div>
      </div>
    </Page>
  );
}

export function ChallengePage() {
  // Cada linha: o obstáculo de hoje e o caminho que o projeto propõe.
  const challenges = [
    {
      Icon: Network,
      title: "Informações dispersas",
      text: "Atrativos, hospedagens, gastronomia e eventos estão espalhados e são difíceis de encontrar.",
      answer: "Reunir tudo em um só lugar.",
    },
    {
      Icon: Search,
      title: "Pouca visibilidade digital",
      text: "Quem procura o interior do Paraná ainda encontra pouco sobre Rebouças.",
      answer: "Levar Rebouças a quem busca o interior.",
    },
    {
      Icon: Store,
      title: "Turismo pouco conectado aos negócios",
      text: "A visita nem sempre chega ao comércio, aos produtores e aos serviços da cidade.",
      answer: "Transformar visitas em consumo local.",
    },
  ];
  return (
    <Page number={4} label="O desafio" className="ps-challenge">
      <div className="ps-challenge-lead">
        <SlideHeading eyebrow="O DESAFIO">
          Facilitar a descoberta. <em>Ampliar as oportunidades.</em>
        </SlideHeading>
        <p>
          Para pequenos municípios, o desafio não é ter o que mostrar, e sim
          tornar essas experiências acessíveis, organizadas e atrativas para
          quem deseja conhecê-las.
        </p>
      </div>
      <ol className="ps-challenges">
        {challenges.map(({ Icon, title, text, answer }) => (
          <li key={title}>
            <span className="ps-challenge-icon">
              <Icon aria-hidden="true" />
            </span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
            <p className="ps-challenge-answer">
              <ArrowRight aria-hidden="true" />
              {answer}
            </p>
          </li>
        ))}
      </ol>
      <p className="ps-challenge-conclusion">
        O Visite Rebouças nasce para{" "}
        <em>aproximar essas oportunidades das pessoas.</em>
      </p>
    </Page>
  );
}

// Ícones dos cinco pilares, na ordem de config.pillars.
const pillarIcons = [Tractor, Landmark, Store, Globe2, Handshake];

export function InitiativePage() {
  return (
    <Page number={5} label="A iniciativa" theme="dark">
      <div className="ps-initiative-layout">
        <div>
          <SlideHeading eyebrow="A INICIATIVA">
            Uma cidade.
            <br />
            Muitas experiências.
            <br />
            <em>Uma única plataforma.</em>
          </SlideHeading>
          <div className="ps-initiative-location">
            <MapPin />
            <span>Rebouças · Paraná</span>
          </div>
        </div>
        <div className="ps-initiative-copy">
          <p>
            O Visite Rebouças é uma iniciativa privada de desenvolvimento local
            que utiliza tecnologia, comunicação e produção audiovisual para
            fortalecer o turismo, valorizar a cultura e incentivar a economia do
            município.
          </p>
          <p>
            Nosso objetivo é facilitar a experiência de quem deseja conhecer
            Rebouças, centralizando informações turísticas em uma plataforma
            digital moderna, acessível e gratuita.
          </p>
        </div>
      </div>
      <div className="ps-initiative-pillars">
        <p className="ps-eyebrow">CINCO PILARES, UM PROPÓSITO COLETIVO</p>
        <ol>
          {config.pillars.map((pillar, index) => {
            const Icon = pillarIcons[index];
            return (
              <li key={pillar.title}>
                <Icon aria-hidden="true" />
                <span>{pillar.title}</span>
              </li>
            );
          })}
        </ol>
      </div>
      <blockquote className="ps-initiative-statement">
        Mais do que apresentar destinos, queremos transformar a visibilidade da
        nossa cidade em{" "}
        <em>oportunidades para quem vive, trabalha e empreende aqui.</em>
      </blockquote>
    </Page>
  );
}

export function PlatformPage() {
  return (
    <Page number={6} label="A plataforma" theme="dark">
      <SlideHeading eyebrow="A PLATAFORMA">
        Explore Rebouças <em>de uma nova maneira.</em>
      </SlideHeading>
      <div className="ps-platform-layout">
        <div className="ps-platform-devices">
          <DeviceMockup kind="desktop" src={config.screenshots.desktop} />
          <DeviceMockup kind="mobile" src={config.screenshots.mobile} />
          <span className="ps-screen-caption">
            Capturas reais do MVP Visite Rebouças.
          </span>
        </div>
        <div className="ps-platform-features">
          {config.features.map((feature) => (
            <div key={feature.label}>
              <Check />
              <span>
                {feature.label}
                {feature.planned && <small>Em evolução</small>}
              </span>
            </div>
          ))}
          <p className="ps-platform-note">
            Uma plataforma em construção, com escopo de evolução contínua.
          </p>
        </div>
      </div>
    </Page>
  );
}

export function ImpactPage() {
  const beneficiaries = [
    { name: "Pequenos comerciantes", Icon: Store },
    { name: "Produtores rurais", Icon: Tractor },
    { name: "Restaurantes e padarias", Icon: Utensils },
    { name: "Hotéis e hospedagens", Icon: BedDouble },
    { name: "Artesãos", Icon: Palette },
    { name: "Prestadores de serviços", Icon: Wrench },
    { name: "Comunidade local", Icon: UsersRound },
  ];
  const steps = [
    "Visibilidade",
    "Interesse",
    "Visitação",
    "Consumo local",
    "Desenvolvimento",
  ];
  return (
    <Page number={7} label="O impacto" className="ps-impact">
      <div className="ps-impact-top">
        <SlideHeading eyebrow="O IMPACTO QUE QUEREMOS CONSTRUIR">
          Quando uma cidade cresce, <em>todos crescem com ela.</em>
        </SlideHeading>
        <div className="ps-impact-copy">
          <p className="ps-impact-lead">
            Ao incentivar o turismo, também incentivamos a circulação de
            recursos, a valorização dos pequenos negócios, a preservação da
            cultura e a criação de novas oportunidades.
          </p>
          <p>
            O Visite Rebouças busca contribuir para um desenvolvimento coletivo,
            conectando visitantes, empreendedores, instituições e comunidade.
          </p>
        </div>
      </div>

      <div className="ps-impact-cycle">
        <p className="ps-eyebrow">O CICLO DO IMPACTO</p>
        <ol className="ps-impact-flow">
          {steps.map((step, index) => (
            <li key={step}>
              <span className="ps-impact-dot" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="ps-impact-step">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="ps-beneficiaries">
        <p className="ps-eyebrow">POTENCIAIS BENEFICIÁRIOS</p>
        <ul>
          {beneficiaries.map(({ name, Icon }) => (
            <li className="ps-beneficiary-item" key={name}>
              <Icon aria-hidden="true" />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </Page>
  );
}

export function InvestmentPage() {
  const icons = [Monitor, Camera, Megaphone, Layers3, Sprout];
  return (
    <Page
      number={8}
      label="Destinação dos recursos"
      className="ps-investment"
    >
      <div className="ps-investment-heading">
        <SlideHeading eyebrow="DESTINAÇÃO DOS RECURSOS">
          Investir no projeto é <em>investir em nossa cidade.</em>
        </SlideHeading>
        <p>
          A participação de parceiros e patrocinadores possibilita a
          continuidade, manutenção e expansão do Visite Rebouças, garantindo uma
          estrutura profissional de comunicação, tecnologia e promoção
          turística.
        </p>
      </div>
      <ol className="ps-investments">
        {config.investments.map((item, index) => {
          const Icon = icons[index];
          return (
            <li key={item.title}>
              <div className="ps-investment-meta">
                <span className="ps-investment-icon">
                  <Icon aria-hidden="true" />
                </span>
                <span className="ps-investment-number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          );
        })}
      </ol>
    </Page>
  );
}

export function SponsorshipPage() {
  return (
    <Page
      number={9}
      label="Modalidades de participação"
      className="ps-pricing-page"
    >
      <div className="ps-pricing-header">
        <SlideHeading eyebrow="MODALIDADES DE PARTICIPAÇÃO">
          Faça parte <em>dessa transformação.</em>
        </SlideHeading>
        <p>
          Duas formas de contribuir para o desenvolvimento turístico de
          Rebouças.
        </p>
      </div>
      <div className="ps-sponsorships">
        {config.sponsorships.map((offer) => (
          <article className={`ps-offer ps-offer-${offer.id}`} key={offer.id}>
            <h3>{offer.title}</h3>
            <div className="ps-offer-price">
              <strong>{currency(offer.annualPrice)}</strong>
              <span>/ ano</span>
            </div>
            <p className="ps-offer-monthly">
              Equivalente a {currency(offer.monthlyReference)} mensais.
            </p>
            <p className="ps-offer-description">{offer.description}</p>
            <ul>
              {offer.benefits.map((benefit) => (
                <li key={benefit}>
                  <Check aria-hidden="true" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            {offer.note && <p className="ps-offer-note">{offer.note}</p>}
          </article>
        ))}
      </div>
      <p className="ps-pricing-note">
        Os valores são anuais. Os equivalentes mensais são apenas referências
        comparativas, não condições obrigatórias de parcelamento.
      </p>
    </Page>
  );
}

export function VisibilityPage() {
  return (
    <Page
      number={10}
      label="Visibilidade da marca"
      theme="dark"
      className="ps-visibility-page"
    >
      <div className="ps-visibility-heading">
        <SlideHeading eyebrow="VISIBILIDADE PARA PATROCINADORES">
          Sua marca fazendo parte <em>dessa história.</em>
        </SlideHeading>
        <p>
          Onde a marca dos mantenedores e parceiros aparece ao longo do ano.
        </p>
      </div>
      <VisibilityMockups />
      <p className="ps-visibility-note">
        Simulações ilustrativas com marcas de exemplo.
      </p>
    </Page>
  );
}

export function ClosingPage() {
  const { phone, email } = config.contacts;
  return (
    <Page
      number={11}
      label="Próximos passos"
      theme="photo"
      className="ps-closing-page"
    >
      <img
        className="ps-closing-photo"
        src={config.photos.cover}
        alt=""
        aria-hidden="true"
      />
      <div className="ps-closing-shade" />
      <ProjectMark />
      <div className="ps-closing-invitation">
        <p className="ps-eyebrow">PRÓXIMOS PASSOS</p>
        <h2>
          Vamos construir juntos{" "}
          <em>novas oportunidades para Rebouças?</em>
        </h2>
        <p>{config.purpose}</p>
      </div>
      <div className="ps-closing-contacts">
        <address>
          {phone && (
            <span>
              <Phone aria-hidden="true" /> {phone}
            </span>
          )}
          {email && (
            <span>
              <Mail aria-hidden="true" /> {email}
            </span>
          )}
          <a href={config.siteUrl} target="_blank" rel="noopener noreferrer">
            <Globe2 aria-hidden="true" /> {config.siteUrl.replace("https://", "")}
          </a>
        </address>
        {config.qrCode && (
          <img
            className="ps-qr"
            src={config.qrCode}
            alt="QR Code de acesso à plataforma"
          />
        )}
        <div className="ps-closing-brands">
          <span>Uma iniciativa</span>
          <img src={config.logos.mot} alt="MOT Group" />
        </div>
      </div>
    </Page>
  );
}

export const presentationPages = [
  CoverPage,
  AboutPage,
  PotentialPage,
  ChallengePage,
  InitiativePage,
  PlatformPage,
  ImpactPage,
  InvestmentPage,
  SponsorshipPage,
  VisibilityPage,
  ClosingPage,
];
