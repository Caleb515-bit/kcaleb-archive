"use client";

import { motion } from "framer-motion";
import { Eye, Waves, Clock, BookOpen, Flame } from "lucide-react";
import { powers } from "@/lib/data";
import Reveal from "./Reveal";

const icons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  eye: Eye,
  waves: Waves,
  clock: Clock,
  "book-open": BookOpen,
  flame: Flame,
};

export default function Powers() {
  return (
    <section id="powers" className="relative bg-void px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <span className="font-mono text-[11px] uppercase tracking-[0.4em] text-cyan/70">
            Archive Entry 003
          </span>
          <h2 className="mt-4 font-display text-4xl text-bone sm:text-5xl">
            Powers
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {powers.map((power, i) => {
            const Icon = icons[power.icon];
            return (
              <Reveal key={power.id} delay={i * 0.08}>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.25 }}
                  className="group relative h-full border border-white/10 p-6 transition-colors hover:border-cyan/40"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-cyan/30 text-cyan transition-shadow duration-300 group-hover:shadow-glow-cyan">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-5 font-display text-lg text-bone">
                    {power.title}
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-bone/55">
                    {power.description}
                  </p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
