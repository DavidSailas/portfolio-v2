import { useEffect, useState } from "react";
import type { Section } from "../types/content";
import FolderFirefliesOverlay from "./FolderFirefliesOverlay";
import "./FolderFile.css";

interface FolderFileProps {
  section: Section | null;
  onClose: () => void;
}

type Phase = "closed" | "opening" | "open" | "closing";

/**
 * The case-file viewer. Rendered as a single worn, open book lying flat —
 * a left page (photo, clipped with a copper paperclip, for About; a big
 * case seal for everything else) and a right page of aged paper carrying
 * the actual text. No folder cover, no flaps — the book itself IS the view.
 */
export default function FolderFile({ section, onClose }: FolderFileProps) {
  const [phase, setPhase] = useState<Phase>("closed");
  const [rendered, setRendered] = useState<Section | null>(null);

  useEffect(() => {
    if (section) {
      setRendered(section);
      setPhase("opening");
      const t = setTimeout(() => setPhase("open"), 360);
      return () => clearTimeout(t);
    } else if (rendered) {
      setPhase("closing");
      const t = setTimeout(() => {
        setPhase("closed");
        setRendered(null);
      }, 300);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [section]);

  if (!rendered) return null;

  const hasPhoto = rendered.kind === "about" && !!rendered.about;

  return (
    <div className={`book-stage phase-${phase}`} role="dialog" aria-label={rendered.title}>
      <button type="button" className="book-backdrop" onClick={onClose} aria-label="Close file" />

      <div className="book">
        <span className="light-spill" aria-hidden="true" />

        <span className="book-tab">{rendered.label}</span>

        <div className="book-outer">
          <FolderFirefliesOverlay count={5} />

          <div className="book-page book-page-left">
            <span className="page-fold page-fold-left" aria-hidden="true" />

            {hasPhoto && rendered.about ? (
              <>
                <div className="polaroid">
                  <img className="polaroid-photo" src={rendered.about.photo} alt={rendered.about.name} />
                </div>
                <span className="paperclip" aria-hidden="true">
                  <svg viewBox="0 0 34 78" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <linearGradient id="clipCopper" x1="0" y1="0" x2="1" y2="0.15">
                        <stop offset="0%" stopColor="#f0c6a0" />
                        <stop offset="30%" stopColor="#e8a86c" />
                        <stop offset="55%" stopColor="#a85a2e" />
                        <stop offset="80%" stopColor="#d98b52" />
                        <stop offset="100%" stopColor="#7a3f1c" />
                      </linearGradient>
                      <filter id="clipShadow2" x="-50%" y="-50%" width="200%" height="200%">
                        <feDropShadow dx="1.2" dy="2.4" stdDeviation="1.4" floodColor="#000" floodOpacity="0.4" />
                      </filter>
                    </defs>
                    <g filter="url(#clipShadow2)">
                      <rect x="4" y="4" width="22" height="64" rx="11" stroke="url(#clipCopper)" strokeWidth="3.4" />
                      <rect x="9" y="13" width="12" height="46" rx="6" stroke="url(#clipCopper)" strokeWidth="3.2" />
                    </g>
                  </svg>
                </span>
                <div className="status-badge">ACTIVE PERSONNEL</div>
              </>
            ) : (
              <div className="case-seal">
                <span className="case-seal-ring">
                  <span className="case-seal-number">{rendered.caseNumber.replace(/[^0-9]/g, "")}</span>
                  <span className="case-seal-label">CASE FILE</span>
                </span>
                {rendered.stamp && <span className="case-seal-stamp">{rendered.stamp}</span>}
              </div>
            )}
          </div>

          <div className="book-crease" aria-hidden="true" />

          <div className="book-page book-page-right">
            <span className="page-fold page-fold-right" aria-hidden="true" />

            <div className="paper-header">
              <span className="paper-case-no">{rendered.caseNumber}</span>
              {rendered.stamp && <span className="paper-stamp">{rendered.stamp}</span>}
            </div>

            {hasPhoto && rendered.about ? (
              <>
                <h2 className="paper-title">{rendered.about.name}</h2>
                <p className="paper-about-role">{rendered.about.role}</p>

                <div className="dossier-section">
                  <h3 className="section-heading">OPERATIONAL SUMMARY</h3>
                  {rendered.about.body.map((p, i) => (
                    <p className="paper-paragraph" key={i}>{p}</p>
                  ))}
                </div>

                <div className="dossier-section">
                  <h3 className="section-heading">TECHNICAL SPECIFICATIONS</h3>
                  <div className="stack-row"><strong>FRONTEND:</strong> <span>{rendered.about.techStack.frontend.join(" // ")}</span></div>
                  <div className="stack-row"><strong>BACKEND:</strong> <span>{rendered.about.techStack.backend.join(" // ")}</span></div>
                  <div className="stack-row"><strong>TOOLS:</strong> <span>{rendered.about.techStack.tools.join(" // ")}</span></div>
                </div>

                {rendered.about.hobbies?.length > 0 && (
                  <div className="dossier-section">
                    <h3 className="section-heading">POINTS OF INTEREST</h3>
                    <ul className="chip-list">
                      {rendered.about.hobbies.map((h, i) => (
                        <li className="chip" key={i}>{h.label}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            ) : (
              <>
                <h2 className="paper-title">{rendered.title}</h2>
                <p className="paper-summary">{rendered.summary}</p>

                {rendered.body?.map((p, i) => (
                  <p className="paper-paragraph" key={i}>{p}</p>
                ))}

                {rendered.timeline && rendered.timeline.length > 0 && (
                  <dl className="timeline">
                    {rendered.timeline.map((item, i) => (
                      <div className="timeline-row" key={i}>
                        <dt>{item.period}</dt>
                        <dd>
                          <strong>{item.role}</strong>
                          <span>{item.org}</span>
                          {item.note && <em>{item.note}</em>}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                {rendered.certifications && rendered.certifications.length > 0 && (
                  <ul className="cert-list">
                    {rendered.certifications.map((c) => (
                      <li className="cert-row" key={c.id}>
                        <span className="cert-id">{c.id}</span>
                        <span className="cert-name">
                          <strong>{c.name}</strong>
                          <span>{c.issuer}</span>
                        </span>
                        <span className={`cert-status ${c.status === "VERIFIED" ? "is-verified" : "is-pending"}`}>
                          {c.status.replace("_", " ")}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {rendered.services && rendered.services.length > 0 && (
                  <div className="service-list">
                    {rendered.services.map((s) => (
                      <div className="service-row" key={s.id}>
                        <span className="service-id">{s.id}</span>
                        <div>
                          <h4>{s.title}</h4>
                          <p>{s.description}</p>
                          <div className="tag-row">
                            {s.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {rendered.projectGroups && rendered.projectGroups.length > 0 && (
                  <div className="project-groups">
                    {rendered.projectGroups.map((group) => (
                      <div className="project-group" key={group.category}>
                        <h4 className="project-group-title">{group.category}</h4>
                        {group.items.map((p) => (
                          <div className="project-row" key={p.id}>
                            <span className="project-id">{p.id}</span>
                            <div>
                              <strong>{p.title}</strong>
                              <p>{p.desc}</p>
                              <div className="tag-row">
                                {p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                )}

                {rendered.gallery && rendered.gallery.length > 0 && (
                  <div className="gallery-grid">
                    {rendered.gallery.map((g) => (
                      <figure className="gallery-item" key={g.id}>
                        <img src={g.src} alt={g.title} />
                        <figcaption>
                          <strong>{g.title}</strong>
                          <span>{g.desc}</span>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}

                {rendered.contact && rendered.contact.length > 0 && (
                  <dl className="contact-list">
                    {rendered.contact.map((c, i) => (
                      <div className="contact-row" key={i}>
                        <dt>{c.label}</dt>
                        <dd>
                          {c.href ? (
                            <a href={c.href} target="_blank" rel="noreferrer">{c.value}</a>
                          ) : (
                            <span>{c.value}</span>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <button type="button" className="book-close" onClick={onClose} aria-label="Close file">
        ✕
      </button>
    </div>
  );
}
