import { presentationConfig as config } from "./config";

export function DeviceMockup({
  kind,
  src,
}: {
  kind: "desktop" | "mobile";
  src: string;
}) {
  return (
    <figure className={`ps-device ps-device-${kind}`}>
      <div className="ps-device-chrome" aria-hidden="true">
        {kind === "desktop" ? (
          <>
            <i />
            <i />
            <i />
            <span>Visite Rebouças</span>
          </>
        ) : (
          <span />
        )}
      </div>
      <img
        src={src}
        alt={`Captura real da plataforma Visite Rebouças em ${kind === "desktop" ? "computador" : "celular"}`}
      />
    </figure>
  );
}

export function SponsorLogo({
  variant = "maintainer",
}: {
  variant?: "maintainer" | "partner";
}) {
  return (
    <span className={`ps-sponsor-example ps-sponsor-${variant}`}>
      SUA MARCA
    </span>
  );
}

export function VisibilityMockups() {
  return (
    <div className="ps-visibility-grid">
      <figure className="ps-visibility-item ps-footer-example">
        <figcaption>Rodapé da plataforma</figcaption>
        <div className="ps-example-canvas">
          <span className="ps-example-wordmark">visite rebouças.</span>
          <p>Patrocinadores mantenedores</p>
          <div className="ps-example-logo-row">
            <SponsorLogo />
            <SponsorLogo />
          </div>
          <p>Parceiros institucionais</p>
          <div className="ps-example-logo-row">
            <SponsorLogo variant="partner" />
            <SponsorLogo variant="partner" />
          </div>
        </div>
      </figure>
      <figure className="ps-visibility-item">
        <figcaption>Publicação no Instagram</figcaption>
        <div className="ps-example-canvas ps-post-example">
          <img
            src={config.photos.rural}
            alt="Paisagem rural em simulação de publicação"
          />
          <strong>
            O interior tem
            <br />
            muito mais
            <br />
            <em>para viver.</em>
          </strong>
          <SponsorLogo />
        </div>
      </figure>
      <figure className="ps-visibility-item">
        <figcaption>Stories</figcaption>
        <div className="ps-story-example">
          <img
            src={config.photos.cover}
            alt="Vista do município em simulação de Story"
          />
          <strong>
            Descubra
            <br />
            Rebouças.
          </strong>
          <SponsorLogo />
        </div>
      </figure>
      <figure className="ps-visibility-item">
        <figcaption>Divulgação turística</figcaption>
        <div className="ps-example-canvas ps-flyer-example">
          <img
            src={config.photos.history}
            alt="Casa Amarela em simulação de material turístico"
          />
          <strong>
            Histórias que
            <br />
            merecem uma visita.
          </strong>
          <SponsorLogo />
        </div>
      </figure>
      <figure className="ps-visibility-item">
        <figcaption>Vídeo promocional</figcaption>
        <div className="ps-example-canvas ps-video-example">
          <strong>
            visite
            <br />
            rebouças.
          </strong>
          <span>Mantenedor</span>
          <SponsorLogo />
        </div>
      </figure>
    </div>
  );
}
