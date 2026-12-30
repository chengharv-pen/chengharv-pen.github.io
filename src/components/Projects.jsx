import { useEffect, useRef, useState } from "react";
import { projects } from "../content.js";
import SectionHeading from "./SectionHeading.jsx";

function MediaStage({ item, language, onExpand }) {
  const surface = `surface--${item.surface}`;

  if (item.type === "video") {
    return (
      <div className={`showcase__stage ${surface}`}>
        <video
          src={item.src}
          poster={item.poster}
          aria-label={item.alt[language]}
          controls
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      className={`showcase__stage showcase__stage--zoom ${surface}`}
      onClick={() => onExpand(item)}
      aria-label={item.alt[language]}
    >
      <img src={item.src} alt={item.alt[language]} loading="lazy" />
    </button>
  );
}

function ProjectBand({ project, index, language, t, onExpand }) {
  const [mediaIdx, setMediaIdx] = useState(0);
  const mediaList = project.media ?? [];
  const activeItem = mediaList[mediaIdx] ?? mediaList[0];
  const isReport = project.kind === "report";

  return (
    <li id={`project-${project.id}`} className="showcase reveal" style={{ "--delay": `${(index % 2) * 80}ms` }}>
      <span className="showcase__prompt" aria-hidden="true">
        In [{index + 1}]:
      </span>

      <article className="showcase__card">
        <div className="showcase__content">
          <span className="showcase__source">
            <i className={isReport ? "fa-solid fa-chart-column" : "fa-brands fa-github"} aria-hidden="true"></i>
            <span>{isReport ? t.projects.reportBadge : "github"}</span>
          </span>

          <h3 className="showcase__title">{project.title[language]}</h3>
          <p className="showcase__description">{project.description[language]}</p>

          <ul className="showcase__tags">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <div className="showcase__links">
            {project.links.map((item) => (
              <a
                key={item.href}
                className={`btn ${item.primary ? "btn--solid" : "btn--ghost"} showcase__btn`}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.label[language]} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>

        {activeItem && (
          <div className="showcase__media">
            <MediaStage item={activeItem} language={language} onExpand={onExpand} />

            {(mediaList.length > 1 || activeItem.caption) && (
              <div className="showcase__media-footer">
                {activeItem.caption && <p className="showcase__caption">{activeItem.caption[language]}</p>}
                {mediaList.length > 1 && (
                  <div className="showcase__tabs" role="tablist" aria-label={project.title[language]}>
                    {mediaList.map((m, idx) => (
                      <button
                        key={m.src}
                        type="button"
                        role="tab"
                        aria-selected={idx === mediaIdx}
                        className={`showcase__tab${idx === mediaIdx ? " is-active" : ""}`}
                        onClick={() => setMediaIdx(idx)}
                      >
                        {m.label[language]}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </article>
    </li>
  );
}

// Each project gets a full-width split-row showcase band with the `In [n]:` notebook motif.
export default function Projects({ t, language }) {
  const [expanded, setExpanded] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (expanded && !dialog.open) dialog.showModal();
    else if (!expanded && dialog.open) dialog.close();
  }, [expanded]);

  const close = () => setExpanded(null);

  return (
    <section className="section" id="projects">
      <SectionHeading kicker={t.projects.kicker}>{t.projects.heading}</SectionHeading>

      <ol className="showcases">
        {projects.map((p, i) => (
          <ProjectBand key={p.id} project={p} index={i} language={language} t={t} onExpand={setExpanded} />
        ))}
      </ol>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={expanded ? expanded.alt[language] : t.projects.closePreview}
        onClose={close}
      >
        <button type="button" className="lightbox__backdrop" onClick={close} aria-label={t.projects.closePreview} />
        {expanded && (
          <div className="lightbox__inner">
            <button type="button" className="lightbox__close" onClick={close} aria-label={t.projects.closePreview}>
              ×
            </button>
            <div className={`lightbox__frame surface--${expanded.surface}`}>
              <img src={expanded.src} alt={expanded.alt[language]} />
            </div>
            {expanded.caption && <p className="lightbox__caption">{expanded.caption[language]}</p>}
          </div>
        )}
      </dialog>
    </section>
  );
}
