"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { characters } from "@/lib/data";
import Reveal from "./Reveal";

export default function Characters() {
  const [open, setOpen] = useState<string | null>(null);
  const active = characters.find((c) => c.id === open);

  return (
    <section id="characters" className="relative bg-void px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <span className="font-mono text-[11px] uppercase tracking-[0.4em] text-cyan/70">
            Archive Entry 005
          </span>
          <h2 className="mt-4 font-display text-4xl text-bone sm:text-5xl">
            Characters
          </h2>
          <p className="mt-4 max-w-2xl font-body text-bone/60">
            The record has only ever confirmed one name. More seats remain
            unratified.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {characters.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.1}>
              <button
                onClick={() => setOpen(c.id)}
                className="group relative block h-[420px] w-full overflow-hidden text-left"
              >
                <Image
                  src="/images/kcaleb-hero.jpg"
                  alt={c.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan/80">
                    {c.title}
                  </span>
                  <h3 className="mt-1 font-display text-2xl text-bone">
                    {c.name}
                  </h3>
                  <p className="mt-2 font-body text-xs text-bone/60">
                    {c.tagline}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}

          {[1, 2].map((n) => (
            <Reveal key={n} delay={(characters.length + n) * 0.1}>
              <div className="flex h-[420px] w-full flex-col items-center justify-center border border-dashed border-white/15 text-center">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-bone/30">
                  Seat Unratified
                </span>
                <span className="mt-2 font-display text-lg text-bone/25">
                  Record Pending
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-void/90 p-6 backdrop-blur-sm"
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass relative max-h-[85vh] w-full max-w-2xl overflow-y-auto p-8 sm:p-10"
            >
              <button
                onClick={() => setOpen(null)}
                aria-label="Close biography"
                className="absolute right-5 top-5 text-bone/60 hover:text-cyan"
              >
                <X size={20} />
              </button>
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan/80">
                {active.title}
              </span>
              <h3 className="mt-1 font-display text-3xl text-bone">
                {active.name}
              </h3>
              <div className="mt-6 space-y-4 font-body text-sm leading-relaxed text-bone/70">
                {active.bio.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
