import { useMemo } from "react";
import type { CSSProperties } from "react";
import "./FolderFirefliesOverlay.css";

interface FireflySeed {
  left: string;
  top: string;
  duration: number;
  delay: number;
  size: number;
  ampX: number;
  ampY: number;
  driftX: number;
  driftY: number;
}

interface FolderFirefliesOverlayProps {
  count?: number;
}

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);

export default function FolderFirefliesOverlay({ count = 8 }: FolderFirefliesOverlayProps) {
  const seeds = useMemo(() => {
    return Array.from({ length: count }, (_, index) => {
      const baseX = randomBetween(12, 88);
      const baseY = randomBetween(10, 85);
      return {
        left: `${baseX}%`,
        top: `${baseY}%`,
        duration: randomBetween(5.8, 9.2),
        delay: randomBetween(0, 3),
        size: randomBetween(2.6, 4.6),
        ampX: randomBetween(18, 30),
        ampY: randomBetween(12, 24),
        driftX: randomBetween(-18, 18),
        driftY: randomBetween(-14, 14),
      };
    });
  }, [count]);

  return (
    <div className="folder-fireflies" aria-hidden="true">
      {seeds.map((seed, index) => (
        <span
          key={index}
          className="folder-firefly"
          style={
            {
              "--fly-left": seed.left,
              "--fly-top": seed.top,
              "--fly-duration": `${seed.duration}s`,
              "--fly-delay": `${seed.delay}s`,
              "--fly-size": `${seed.size}px`,
              "--fly-amp-x": `${seed.ampX}px`,
              "--fly-amp-y": `${seed.ampY}px`,
              "--fly-drift-x": `${seed.driftX}px`,
              "--fly-drift-y": `${seed.driftY}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
