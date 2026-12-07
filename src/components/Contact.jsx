import { links } from "../content.js";
import SectionHeading from "./SectionHeading.jsx";

export default function Contact({ t }) {
  const items = [
    { label: "LinkedIn", href: links.linkedin, icon: "fa-brands fa-linkedin" },
    { label: "GitHub", href: links.github, icon: "fa-brands fa-github" },
    { label: "WhatsApp", href: links.whatsapp, icon: "fa-brands fa-whatsapp" },
    { label: "Facebook", href: links.facebook, icon: "fa-brands fa-facebook" },
  ];

  return (
    <section className="section" id="contact">
      <SectionHeading kicker={t.contact.kicker}>{t.contact.heading}</SectionHeading>

      <div className="contact reveal">
        <p className="contact__text">{t.contact.text}</p>
        <a className="contact__email" href={`mailto:${links.email}`}>
          {links.email}
        </a>
        <ul className="contact__links">
          {items.map((it) => (
            <li key={it.label}>
              <a className="btn btn--ghost" href={it.href} target="_blank" rel="noopener noreferrer">
                <i className={it.icon} aria-hidden="true"></i> {it.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
