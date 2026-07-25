import Link from "next/link";
import { archiveArticles } from "@/lib/data";
import Reveal from "./Reveal";

export default function ArchivePreview() {
  return (
    <section className="relative bg-slate-deep/40 px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <span className="font-mono text-[11px] uppercase tracking-[0.4em] text-cyan/70">
            Archive Entry 007
          </span>
          <h2 className="mt-4 font-display text-4xl text-bone sm:text-5xl">
            The Archive
          </h2>
          <p className="mt-4 max-w-2xl font-body text-bone/60">
            Recovered documents from the Ledger of the Nine Cities.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          {archiveArticles.map((a, i) => (
            <Reveal key={a.id} delay={i * 0.08}>
              <Link
                href={`/archive/${a.slug}`}
                className="scanlines group relative block overflow-hidden border border-white/10 p-7 transition-colors hover:border-gold/40"
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-bone/40">
                  <span>Archive #{a.id}</span>
                  <span className="text-cyan/70">{a.status}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl text-bone group-hover:text-gold transition-colors">
                  {a.title}
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-bone/55">
                  {a.excerpt}
                </p>
                <span className="mt-5 inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-gold/80">
                  Open Record →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-12 text-center">
          <Link
            href="/archive"
            className="inline-block border border-cyan/50 px-8 py-3 font-mono text-xs uppercase tracking-[0.25em] text-cyan hover:bg-cyan hover:text-void transition-colors"
          >
            View Full Archive
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
