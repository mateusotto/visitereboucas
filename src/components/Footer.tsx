import { ArrowUp, Download } from "lucide-react";
import FooterSponsors from "./FooterSponsors";
import "../styles/footer-initiative.css";

const motUrl = "https://www.motgroup.com.br/?utm_source=visite_reboucas&utm_medium=referral&utm_campaign=institucional&utm_content=footer_logo";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <section className="footer-brand footer-initiative" aria-labelledby="footer-initiative-title">
            <p id="footer-initiative-title" className="footer-initiative-label">IDEALIZAÇÃO E REALIZAÇÃO</p>
            <a
              className="footer-initiative-logo"
              href={motUrl}
              aria-label="MOT Group"
            >
              <img
                src="/images/logo-mot.svg"
                alt="MOT Group"
                width={180}
                height={60}
                style={{ height: "auto" }}
              />
            </a>
            <p className="footer-copy footer-initiative-copy">
              Uma iniciativa que valoriza nossa terra, nossa cultura e nossa
              gente.
            </p>
            <a href={motUrl} className="footer-initiative-link">Conheça a MOT Group</a>
          </section>
          <nav aria-label="Navegação do rodapé">
            <a href="#descobrir">Explorar Rebouças</a>
            <a href="#lazer">O que fazer</a>
            <a href="#gastronomia">Gastronomia</a>
            <a href="#hospedagem">Hospedagem</a>
            <a href="#historia">História e cultura</a>
            <a href="#planeje">Planeje sua visita</a>
          </nav>
          <div className="footer-guide">
            <span className="eyebrow">LEVE REBOUÇAS COM VOCÊ</span>
            <a
              href="/guia/descubra-reboucas.pdf"
              download="Guia-Descubra-Reboucas.pdf"
            >
              <Download size={19} /> Baixar guia turístico
            </a>
            <span>Centro-Sul do Paraná · Brasil</span>
          </div>
        </div>
        <FooterSponsors />
        <div className="footer-bottom">
          <span className="footer-copy">
            Visite Rebouças · Um convite à descoberta.
          </span>
          <a href="#inicio">
            Voltar ao topo <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
