"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover)").matches;
    setEnabled(canHover);
    if (!canHover) return;

    let x = 0;
    let y = 0;
    let gx = 0;
    let gy = 0;

    function onMove(e: MouseEvent) {
      x = e.clientX;
      y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${x}px, ${y}px)`;
      }
    }

    let raf = requestAnimationFrame(function loop() {
      gx += (x - gx) * 0.12;
      gy += (y - gy) * 0.12;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${gx}px, ${gy}px)`;
      }
      raf = requestAnimationFrame(loop);
    });

    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={glowRef}
        className="pointer-events-none fixed left-0 top-0 z-[100] h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 mix-blend-screen"
        style={{
          background:
            "radial-gradient(circle, rgba(0,217,255,0.25) 0%, transparent 70%)",
        }}
        aria-hidden
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[100] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-glow-gold"
        aria-hidden
      />
    </>
  );
}
