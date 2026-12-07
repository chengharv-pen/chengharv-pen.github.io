import { education, skills } from "../content.js";
import SectionHeading from "./SectionHeading.jsx";

export default function About({ t, language }) {
  return (
    <section className="section" id="about">
      <SectionHeading kicker={t.about.kicker}>{t.about.heading}</SectionHeading>

      <div className="about">
        <div className="about__side reveal">
          <figure className="about__photo">
            <img src="res/pic_cropped.png" alt={t.about.photoAlt} width="481" height="775" fetchPriority="high" />
          </figure>

          <h3 className="about__label">{t.about.education}</h3>
          <ol className="timeline">
            {education.map((e) => (
              <li key={e.school}>
                <span className="timeline__years">{e.years[language]}</span>
                <strong>{e.school}</strong>
                <span>{e.degree[language]}</span>
              </li>
            ))}
          </ol>

          <h3 className="about__label">{t.about.interestsLabel}</h3>
          <ul className="interests">
            {t.about.interests.map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="about__body">
          {t.about.blurb.map((para, i) => (
            // Index key: the same paragraph keeps its DOM node across languages.
            <p key={i} className="about__blurb reveal">
              {para}
            </p>
          ))}

          <dl className="skills reveal">
            {skills.map((g) => (
              <div key={g.group} className="skills__group">
                <dt>{t.about.groups[g.group]}</dt>
                <dd>
                  <ul>
                    {g.items.map((s) => (
                      <li key={s.name} className="chip">
                        <i className={s.icon} aria-hidden="true"></i>
                        {s.name}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
