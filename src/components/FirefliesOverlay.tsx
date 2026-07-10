import type { CSSProperties } from "react";
import "./FirefliesOverlay.css";

interface FirefliesOverlayProps {
  count?: number;
}

// Fixed seeds instead of Math.random() so the animation is stable
// across re-renders (no re-seeding jitter every time state changes).
// Each fly gets its own orbit radius/duration/drift and a slightly
// different glow pulse so the swarm doesn't look mechanically uniform.
const SEEDS = [
  { duration: 6.2, delay: 0, radius: 30, drift: -10, pulse: 2.4, size: 3 },
  { duration: 7.8, delay: 0.6, radius: 40, drift: 12, pulse: 3.1, size: 2.4 },
  { duration: 5.4, delay: 1.2, radius: 22, drift: -16, pulse: 1.9, size: 3.4 },
  { duration: 8.6, delay: 0.3, radius: 48, drift: 8, pulse: 2.7, size: 2.6 },
  { duration: 6.9, delay: 1.8, radius: 34, drift: -6, pulse: 3.4, size: 3 },
  { duration: 7.3, delay: 0.9, radius: 26, drift: 16, pulse: 2.1, size: 2.2 },
  { duration: 9.4, delay: 2.4, radius: 54, drift: -12, pulse: 2.9, size: 2.8 },
];

/**
 * Small glowing specks that orbit the bulb with erratic, drifting paths —
 * moths/flies drawn to the light. Purely decorative (aria-hidden is
 * applied by the parent CRTBackground).
 */
export default function FirefliesOverlay({ count = 6 }: FirefliesOverlayProps) {
  const flies = SEEDS.slice(0, count);

  return (
    <div className="fly-swarm">
      {flies.map((seed, i) => (
        <span
          key={i}
          className="fly"
          style={
            {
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
