"use client";

import { useEffect, useState } from "react";

type Drop = { left: number; duration: number; delay: number };

export default function Rain({ count = 60 }: { count?: number }) {
  const [drops, setDrops] = useState<Drop[]>([]);

  useEffect(() => {
    setDrops(
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        duration: 0.6 + Math.random() * 0.8,
        delay: Math.random() * 3,
      }))
    );
  }, [count]);

  return (
    <div className="rain" aria-hidden>
      {drops.map((d, i) => (
        <span
          key={i}
          style={{
            left: `${d.left}%`,
            animationDuration: `${d.duration}s`,
            animationDelay: `${d.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
