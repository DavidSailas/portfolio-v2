import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { audioEngine, type SfxName } from "./AudioEngine";

interface AudioContextValue {
  play: (name: SfxName) => void;
  muted: boolean;
  toggleMuted: () => void;
  musicOn: boolean;
  toggleMusic: () => void;
  ready: boolean;
}

const Ctx = createContext<AudioContextValue | null>(null);

/**
 * Wraps the app, wires up a one-time "unlock" on first user gesture
 * (required by browser autoplay policy), and exposes play()/toggles
 * for any component to trigger synthesized sound effects or music.
 */
export function AudioProvider({ children }: { children: ReactNode }) {
  const [muted, setMuted] = useState(false);
  const [musicOn, setMusicOn] = useState(true);
  const [ready, setReady] = useState(false);
  const unlockedRef = useRef(false);

  const unlock = useCallback(() => {
    if (unlockedRef.current) return;
    unlockedRef.current = true;
    audioEngine.resume();
    audioEngine.startMusic();
    setReady(true);
  }, []);

  useEffect(() => {
    const handler = () => unlock();
    window.addEventListener("pointerdown", handler, { once: true });
    window.addEventListener("keydown", handler, { once: true });
    return () => {
      window.removeEventListener("pointerdown", handler);
      window.removeEventListener("keydown", handler);
    };
  }, [unlock]);

  const play = useCallback((name: SfxName) => {
    audioEngine.play(name);
  }, []);

  const toggleMuted = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      audioEngine.setMuted(next);
      return next;
    });
  }, []);

  const toggleMusic = useCallback(() => {
    setMusicOn((prev) => {
      const next = !prev;
      if (next) audioEngine.startMusic();
      else audioEngine.stopMusic();
      return next;
    });
  }, []);

  return (
    <Ctx.Provider value={{ play, muted, toggleMuted, musicOn, toggleMusic, ready }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAudio() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAudio must be used inside <AudioProvider>");
  return ctx;
}
