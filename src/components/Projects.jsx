import { projects } from "../content.js";
import SectionHeading from "./SectionHeading.jsx";

function ColabLogo() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24,21.6c0,0-5.7-8.1-12-8.1c-6.1,0-9,4-9,7.5s3.5,8.5,9,8.5c5.3,0,12-7.9,12-7.9" fill="none" stroke="#E65100" strokeWidth="6" strokeLinecap="round" />
      <path d="M24,21.6c0,0,5.7-8.1,12-8.1c6.1,0,9,4,9,7.5s-3.5,8.5-9,8.5c-5.3,0-12-7.9-12-7.9" fill="none" stroke="#FF9800" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

// Each project is styled like a notebook cell, with an `In [n]:` prompt.
export default function Projects({ t, language }) {
  return (
    <section className="section" id="projects">
      <SectionHeading kicker={t.projects.kicker}>{t.projects.heading}</SectionHeading>

      <ol className="cells">
        {projects.map((p, i) => (
          <li key={p.link} className="cell reveal" style={{ "--delay": `${(i % 2) * 90}ms` }}>
            <span className="cell__prompt" aria-hidden="true">
              In [{i + 1}]:
            </span>
            <article className="cell__body">
              <header className="cell__header">
                <span className="cell__source">
                  {p.kind === "colab" ? <ColabLogo /> : <i className="fa-brands fa-github" aria-hidden="true"></i>}
                  {p.kind === "colab" ? "colab" : "github"}
                </span>
              </header>
              <h3 className="cell__title">{p.title[language]}</h3>
              <p className="cell__description">{p.description[language]}</p>
              <ul className="cell__tags">
                {p.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <a className="cell__link" href={p.link} target="_blank" rel="noopener noreferrer">
                {p.kind === "colab" ? t.projects.colab : t.projects.github} <span aria-hidden="true">↗</span>
              </a>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
