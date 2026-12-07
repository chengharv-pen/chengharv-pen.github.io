import { links } from "../content.js";

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer__copy">© {new Date().getFullYear()} Chengharv Pen</p>
      <div className="footer__socials">
        <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <i className="fa-brands fa-github" aria-hidden="true"></i>
        </a>
        <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <i className="fa-brands fa-linkedin" aria-hidden="true"></i>
        </a>
        <a href={`mailto:${links.email}`} aria-label="Email">
          <i className="fa-solid fa-envelope" aria-hidden="true"></i>
        </a>
      </div>
    </footer>
  );
}
