"use client";

import { motion } from "framer-motion";
import { worldEntries } from "@/lib/data";
import Reveal from "./Reveal";

export default function World() {
  return (
    <section
      id="world"
      className="relative bg-slate-deep/40 px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <span className="font-mono text-[11px] uppercase tracking-[0.4em] text-cyan/70">
            Archive Entry 002
          </span>
          <h2 className="mt-4 font-display text-4xl text-bone sm:text-5xl">
            The World
          </h2>
          <p className="mt-4 max-w-2xl font-body text-bone/60">
            Six things every survivor of the Rewrite eventually learns to
            live alongside.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {worldEntries.map((entry, i) => (
            <Reveal key={entry.id} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="group glass relative h-full overflow-hidden p-7"
              >
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gold/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-0" />
                <span className="font-display text-3xl text-gold/80">
                  {entry.glyph}
                </span>
                <h3 className="mt-5 font-display text-xl text-bone">
                  {entry.title}
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-bone/60">
                  {entry.summary}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
