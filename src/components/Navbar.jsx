import { useEffect, useState } from "react";
import { useActiveSection } from "../hooks/useScrollEffects.js";

const SECTIONS = ["about", "projects", "contact"];

export default function Navbar({ t, language, toggleLanguage }) {
  const active = useActiveSection(["hero", ...SECTIONS]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav${scrolled ? " is-scrolled" : ""}`} aria-label="Main">
      <div className="nav__right">
        <ul className="nav__links">
          {SECTIONS.map((id) => (
            <li key={id}>
              <a href={`#${id}`} className={`nav__link${active === id ? " is-active" : ""}`} aria-current={active === id ? "true" : undefined}>
                {t.nav[id]}
              </a>
            </li>
          ))}
        </ul>
        <button type="button" className="nav__lang" onClick={toggleLanguage} aria-label={t.settings.language} title={t.settings.language}>
          {language === "en" ? "FR" : "EN"}
        </button>
      </div>
    </nav>
  );
}
