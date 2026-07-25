"use client";

import { timeline } from "@/lib/data";
import Reveal from "./Reveal";

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="relative bg-slate-deep/40 py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <span className="font-mono text-[11px] uppercase tracking-[0.4em] text-cyan/70">
            Archive Entry 004
          </span>
          <h2 className="mt-4 font-display text-4xl text-bone sm:text-5xl">
            Timeline
          </h2>
          <p className="mt-4 max-w-2xl font-body text-bone/60">
            Six recovered moments, in the order the Archive insists they
            happened.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.15}>
        <div className="mt-14 overflow-x-auto pb-6">
          <div className="flex w-max gap-0 px-6 lg:px-10">
            {timeline.map((t, i) => (
              <div
                key={t.id}
                className="relative flex w-[300px] flex-none flex-col border-l border-white/15 pb-4 pl-6 pr-10 sm:w-[340px]"
              >
                <div className="absolute -left-[5px] top-0 h-[9px] w-[9px] rounded-full bg-gold shadow-glow-gold" />
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan/70">
                  {t.year}
                </span>
                <h3 className="mt-2 font-display text-2xl text-bone">
                  {t.era}
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-bone/55">
                  {t.description}
                </p>
                <span className="mt-6 font-mono text-[10px] text-bone/25">
                  {String(i + 1).padStart(2, "0")} / {String(timeline.length).padStart(2, "0")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
