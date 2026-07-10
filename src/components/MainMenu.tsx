import type { Section } from "../types/content";
import { useAudio } from "../audio/AudioProvider";
import "./MainMenu.css";

interface MainMenuProps {
  sections: Section[];
  activeId: string | null;
  onSelect: (id: string) => void;
}

/**
 * The row of manila folder tabs. Clicking a tab that isn't already
 * active hands the id up to App, which drives FolderFile's open animation.
 */
export default function MainMenu({ sections, activeId, onSelect }: MainMenuProps) {
  const { play } = useAudio();

  return (
    <nav className="menu-shelf" aria-label="Main navigation">
      <ul>
        {sections.map((section, i) => (
          <li key={section.id}>
            <button
              type="button"
              className={`folder-tab ${activeId === section.id ? "is-active" : ""}`}
              onClick={() => {
                play("click");
                onSelect(section.id);
              }}
              onPointerEnter={() => play("hover")}
              aria-pressed={activeId === section.id}
            >
              <span className="folder-tab-index">{String(i + 1).padStart(2, "0")}</span>
              <span className="folder-tab-text">{section.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
