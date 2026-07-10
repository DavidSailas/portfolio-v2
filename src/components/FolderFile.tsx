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
 * Displays the active section as a folder that flips open, followed by
 * a paper sliding up out of it holding the section's content.
 *
 * To swap what appears on the paper, edit the JSX inside the
 * "paper content" block below — everything else (the open/close
 * choreography) is generic and doesn't need to change per section.
 */
export default function FolderFile({ section, onClose }: FolderFileProps) {
  const [phase, setPhase] = useState<Phase>("closed");
  const [rendered, setRendered] = useState<Section | null>(null);

  useEffect(() => {
    if (section) {
      setRendered(section);
      setPhase("opening");
      const t = setTimeout(() => setPhase("open"), 420);
      return () => clearTimeout(t);
    } else if (rendered) {
      setPhase("closing");
      const t = setTimeout(() => {
        setPhase("closed");
        setRendered(null);
      }, 380);
      return () => clearTimeout(t);
    }
    // rendered intentionally omitted: we only want this effect to react to `section` changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [section]);

  if (!rendered) return null;

  return (
    <div className={`folder-stage phase-${phase}`} role="dialog" aria-label={rendered.title}>
      <button type="button" className="folder-backdrop" onClick={onClose} aria-label="Close file" />

      <div className="folder-wrap">
        <div className="folder-back" />
        <FolderFirefliesOverlay />

        <div className="paper">
          <div className="paper-header">
            <span className="paper-case-no">{rendered.caseNumber}</span>
            {/* Added a more "game-like" stamp */}
            <span className="paper-stamp">CLASSIFIED</span>
          </div>

          {/* ---- paper content ---- */}
          <div className="paper-body">
            <h2 className="paper-title">SUBJECT PROFILE</h2>
            
            {rendered.kind === "about" && rendered.about ? (
              <>
                <div className="paper-about-top">
                  <img className="paper-photo" src={rendered.about.photo} alt={rendered.about.name} />
                  <div className="paper-about-meta">
                    <div className="status-badge">ACTIVE PERSONNEL</div>
                    <p className="paper-about-name">{rendered.about.name}</p>
                    <p className="paper-about-role">{rendered.about.role}</p>
                  </div>
                </div>

                <div className="dossier-section">
                    <h3 className="section-heading">OPERATIONAL SUMMARY</h3>
                    {rendered.about.body?.map((paragraph, i) => (
                    <p className="paper-paragraph" key={i}>{paragraph}</p>
                    ))}
                </div>

                <div className="dossier-section">
                    <h3 className="section-heading">TECHNICAL SPECIFICATIONS</h3>
                    <div className="paper-stack-group">
                        <div className="stack-row"><strong>FRONTEND:</strong> <span>{rendered.about.techStack.frontend.join(" // ")}</span></div>
                        <div className="stack-row"><strong>BACKEND:</strong> <span>{rendered.about.techStack.backend.join(" // ")}</span></div>
                        <div className="stack-row"><strong>TOOLS:</strong> <span>{rendered.about.techStack.tools.join(", ")}</span></div>
                    </div>
                </div>

                <div className="dossier-section">
                    <h3 className="section-heading">ADDITIONAL NOTES</h3>
                    <p className="paper-paragraph"><em>{rendered.about.hobbies.map((h) => h.label).join(", ")}</em></p>
                </div>
              </>
            ) : (
              rendered.body?.map((p, i) => <p className="paper-paragraph" key={i}>{p}</p>)
            )}
          </div>
        </div>

        <div className="folder-front-left" />
        <div className="folder-front-right" />
        <div className="folder-tab-label">{rendered.label}</div>
      </div>

      <button type="button" className="folder-close" onClick={onClose} aria-label="Close file">
        ✕
      </button>
    </div>
  );
}
