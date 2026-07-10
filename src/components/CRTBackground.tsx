import { useEffect, useRef } from "react";
import FirefliesOverlay from "./FirefliesOverlay";
import "./CRTBackground.css";

/**
 * Full-viewport noir backdrop: parallax room photo, a swaying bulb with
 * flicker, fireflies drawn to the light, film grain, and CRT scanlines.
 * Everything here is aria-hidden — purely atmospheric.
 */
export default function CRTBackground() {
  const rigRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetX = nx;
      targetY = ny;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.04;
      curY += (targetY - curY) * 0.04;
      if (rigRef.current) {
        rigRef.current.style.transform = `translateX(calc(-50% + ${curX * 10}px)) rotate(${curX * 1.4}deg)`;
        rigRef.current.style.transformOrigin = "top center";
      }
      if (bgRef.current) {
        bgRef.current.style.transform = `scale(1.06) translate(${curX * -8}px, ${curY * -6}px)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="crt-root" aria-hidden="true">
      <div className="crt-bg" ref={bgRef} />
      <div className="crt-vignette" />
      <div className="crt-grain" />

      <div className="bulb-rig" ref={rigRef}>
        <div className="bulb-cord" />
        <div className="bulb-glow" />
        <div className="bulb-cap" />
        <div className="bulb" />
        <FirefliesOverlay count={7} />
      </div>

      <div className="crt-scanlines" />
      <div className="crt-flicker" />
      <div className="crt-boot" />
    </div>
  );
}
