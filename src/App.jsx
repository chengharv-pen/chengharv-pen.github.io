import { useEffect } from "react";
import { useLanguage } from "./hooks/useLanguage.js";
import { useReveal } from "./hooks/useScrollEffects.js";
import { text } from "./content.js";

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  const { language, toggleLanguage } = useLanguage();
  const t = text[language];

  useReveal(language);

  useEffect(() => {
    document.title = t.pageTitle;
  }, [t]);

  return (
    <>
      <Navbar t={t} language={language} toggleLanguage={toggleLanguage} />
      <Hero t={t} language={language} />
      <main>
        <About t={t} language={language} />
        <Projects t={t} language={language} />
        <Contact t={t} />
      </main>
      <Footer />
    </>
  );
}

export default App;
