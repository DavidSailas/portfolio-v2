import { useAudio } from "../audio/AudioProvider";
import "./AudioControls.css";

export default function AudioControls() {
  const { muted, toggleMuted, musicOn, toggleMusic, play } = useAudio();

  return (
    <div className="hud-audio" role="group" aria-label="Audio controls">
      <button
        type="button"
        className={`hud-btn ${musicOn ? "is-on" : ""}`}
        onClick={() => {
          toggleMusic();
          play("toggle");
        }}
        aria-pressed={musicOn}
        title="Toggle ambient score"
      >
        <span className="hud-icon">{musicOn ? "♪" : "♪̸"}</span>
        <span className="hud-label">SCORE</span>
      </button>
      <button
        type="button"
        className={`hud-btn ${!muted ? "is-on" : ""}`}
        onClick={() => {
          toggleMuted();
          play("toggle");
        }}
        aria-pressed={!muted}
        title="Toggle sound effects"
      >
        <span className="hud-icon">{muted ? "🔇" : "🔊"}</span>
        <span className="hud-label">SFX</span>
      </button>
    </div>
  );
}
