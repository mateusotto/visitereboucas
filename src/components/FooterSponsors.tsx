import "../styles/footer-sponsors.css";

export default function FooterSponsors() {
  return (
    <section
      className="footer-sponsors"
      aria-labelledby="footer-sponsors-title"
    >
      <p
        id="footer-sponsors-title"
        className="footer-sponsors-title footer-copy"
      >
        Empresas que acreditam no poder do turismo de Rebouças.
      </p>
      <div className="footer-sponsor-logos">
        <div className="footer-sponsor-placeholder">Patrocinador 1</div>
        <div className="footer-sponsor-placeholder">Patrocinador 2</div>
        <img
          src="/images/logo-prefeitura-reboucas.webp"
          alt="Prefeitura Municipal de Rebouças"
          width="637"
          height="205"
          className="footer-sponsor-logo footer-sponsor-logo--prefeitura"
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}
