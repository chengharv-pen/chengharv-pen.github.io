import ClusterCanvas from "./ClusterCanvas.jsx";
import { links } from "../content.js";

export default function Hero({ t, language }) {
  return (
    <header className="hero" id="hero">
      <ClusterCanvas />
      <div className="hero__content">
        <p className="hero__kicker">{t.hero.kicker}</p>
        <h1 className="hero__name">
          Chengharv <span>Pen</span>
        </h1>
        <p className="hero__tagline">{t.hero.tagline}</p>
        <div className="hero__actions">
          <a href="#projects" className="btn btn--solid">
            {t.hero.primary} <span className="btn__arrow" aria-hidden="true">→</span>
          </a>
          <a href={links.cv[language]} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
            {t.hero.secondary}
          </a>
        </div>
      </div>
      <p className="hero__legend" aria-hidden="true">
        kmeans(k=4) · {language === "en" ? "move your cursor" : "bougez votre curseur"}
      </p>
    </header>
  );
}
