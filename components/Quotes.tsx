"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { quotes } from "@/lib/data";

export default function Quotes() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % quotes.length);
    }, 5500);
    return () => clearInterval(t);
  }, []);

  const q = quotes[index];

  return (
    <section className="relative flex h-[70vh] items-center justify-center overflow-hidden bg-void px-6">
      <div className="fog-layer" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_50%,rgba(212,175,55,0.06),transparent)]" />

      <AnimatePresence mode="wait">
        <motion.blockquote
          key={q.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto max-w-3xl text-center"
        >
          <p className="font-display text-2xl leading-snug text-bone glow-text-gold sm:text-4xl">
            &ldquo;{q.text}&rdquo;
          </p>
          <cite className="mt-6 block font-mono text-xs not-italic uppercase tracking-[0.25em] text-cyan/70">
            — {q.attribution}
          </cite>
        </motion.blockquote>
      </AnimatePresence>

      <div className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {quotes.map((quote, i) => (
          <button
            key={quote.id}
            onClick={() => setIndex(i)}
            aria-label={`Show quote ${i + 1}`}
            className={`h-1.5 w-6 transition-colors ${
              i === index ? "bg-gold" : "bg-white/15"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
