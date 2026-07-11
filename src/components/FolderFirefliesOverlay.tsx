import type { CSSProperties } from "react";
import "./FolderFirefliesOverlay.css";

interface FolderFirefliesOverlayProps {
  count?: number;
}

// Fixed seeds instead of Math.random() so the animation is stable across
// re-renders (no re-seeding jitter every time state changes). Unlike a
// single swarm orbiting one point, each mote here has its own resting
// position spread across the open spread (top/left in %), then wanders
// in a small local loop from there — so the light looks like it's
// genuinely drifting around the case file, not circling a lightbulb.
const SEEDS = [
  { top: 14, left: 12, duration: 7.4, delay: 0,   radius: 22, drift: -8,  pulse: 2.6, size: 3 },
  { top: 28, left: 82, duration: 8.6, delay: 0.5, radius: 26, drift: 10,  pulse: 3.2, size: 2.6 },
  { top: 62, left: 20, duration: 6.8, delay: 1.1, radius: 18, drift: -12, pulse: 2.1, size: 3.4 },
  { top: 74, left: 68, duration: 9.2, delay: 0.3, radius: 30, drift: 9,   pulse: 2.8, size: 2.4 },
  { top: 46, left: 50, duration: 7.9, delay: 1.6, radius: 20, drift: -6,  pulse: 3.5, size: 2.2 },
  { top: 10, left: 58, duration: 8.1, delay: 0.9, radius: 24, drift: 14,  pulse: 2.3, size: 2.8 },
  { top: 88, left: 40, duration: 9.6, delay: 2.0, radius: 28, drift: -10, pulse: 3.0, size: 2.6 },
];

/**
 * Small glowing motes that drift lazily over the open case file — moths
 * to a desk lamp. Purely decorative (aria-hidden), sits above the page
 * texture but below the close button, with a screen blend so the glow
 * warms the paper instead of masking the text under it.
 */
export default function FolderFirefliesOverlay({ count = 6 }: FolderFirefliesOverlayProps) {
  const flies = SEEDS.slice(0, count);

  return (
    <div className="folder-fly-swarm" aria-hidden="true">
      {flies.map((seed, i) => (
        <span
          key={i}
          className="folder-fly"
          style={
            {
              "--fly-top": `${seed.top}%`,
              "--fly-left": `${seed.left}%`,
              "--fly-duration": `${seed.duration}s`,
              "--fly-delay": `${seed.delay}s`,
              "--fly-radius": `${seed.radius}px`,
              "--fly-drift": `${seed.drift}px`,
              "--fly-pulse": `${seed.pulse}s`,
              "--fly-size": `${seed.size}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
