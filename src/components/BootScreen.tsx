import { useState, useEffect, useRef } from "react";
import "./BootScreen.css";

interface BootScreenProps {
  onEnter: () => void;
}

export default function BootScreen({ onEnter }: BootScreenProps) {
  const fullText = "SYSTEM INITIALIZED. ENCRYPTED ARCHIVE ACCESS RESTRICTED. INITIALIZING HANDSHAKE PROTOCOL... [STATUS: READY]. PRESS [ENTER] TO AUTHORIZE ACCESS.";
  const [text, setText] = useState(fullText.slice(0, 1));
  const [index, setIndex] = useState(1);
  const [ready, setReady] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const audioCtx = useRef<AudioContext | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const playBeep = () => {
    try {
      if (!audioCtx.current) audioCtx.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.current.createOscillator();
      const gain = audioCtx.current.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(400, audioCtx.current.currentTime);
      gain.gain.setValueAtTime(0.05, audioCtx.current.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.current.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(audioCtx.current.destination);
      osc.start();
      osc.stop(audioCtx.current.currentTime + 0.05);
    } catch (e) { /* ignore audio errors */ }
  };

  useEffect(() => {
    setText(fullText.slice(0, index));

    if (index < fullText.length) {
      if (fullText[index - 1] !== " ") {
        playBeep();
      }

      timeoutRef.current = window.setTimeout(() => {
        setIndex((value) => value + 1);
      }, 40);
    } else {
      setReady(true);
    }

    return () => {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [index, fullText]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" && ready) handleStart();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [ready]);

  const handleStart = () => {
    if (isExiting) return;
    setIsExiting(true);
    setTimeout(onEnter, 1000);
  };

  return (
    <div className={`boot-screen ${isExiting ? "fade-out" : ""}`} onClick={ready ? handleStart : undefined}>
      <div className="boot-overlay-scanlines" />
      <div className="boot-terminal">
        <span className="boot-text" style={{ whiteSpace: "pre-wrap" }}>{text}</span>
        {ready && <span className="cursor blink">_</span>}
      </div>
    </div>
  );
}