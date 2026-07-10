import { useState } from "react";
import CRTBackground from "./components/CRTBackground";
import MainMenu from "./components/MainMenu";
import FolderFile from "./components/FolderFile";
import BootScreen from "./components/BootScreen";
import { sections } from "./data/sections";
import "./App.css";

export default function App() {
  const [started, setStarted] = useState(false); // New state
  const [activeId, setActiveId] = useState<string | null>(null);

  const activeSection = sections.find((s) => s.id === activeId) ?? null;

  if (!started) {
    return <BootScreen onEnter={() => setStarted(true)} />;
  }

  return (
    <div className="app-shell">
      <CRTBackground />
      <header className="app-header">
        <h1 className="app-title">The Archive</h1>
        <p className="app-subtitle">Case files — select one to open</p>
      </header>
      <MainMenu sections={sections} activeId={activeId} onSelect={(id) => setActiveId(current => current === id ? null : id)} />
      <FolderFile section={activeSection} onClose={() => setActiveId(null)} />
    </div>
  );
}