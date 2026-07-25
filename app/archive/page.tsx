import type { Metadata } from "next";
import Link from "next/link";
import { archiveArticles } from "@/lib/data";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "The Archive",
  description:
    "Recovered documents from the Ledger of the Nine Cities — the official lore archive of Kcaleb.",
};

export default function ArchivePage() {
  return (
    <section className="relative px-6 pb-28 pt-40 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <span className="font-mono text-[11px] uppercase tracking-[0.4em] text-cyan/70">
          The Ledger
        </span>
        <h1 className="mt-4 font-display text-5xl text-bone">The Archive</h1>
        <p className="mt-5 max-w-2xl font-body text-bone/60">
          Every article below is a recovered fragment of the Ledger of the
          Nine Cities. Some entries are partial. All are contested by
          somebody.
        </p>

        <div className="mt-16 space-y-4">
          {archiveArticles.map((a, i) => (
            <Reveal key={a.id} delay={i * 0.06}>
              <Link
                href={`/archive/${a.slug}`}
                className="scanlines group relative flex flex-col justify-between gap-4 border border-white/10 p-7 transition-colors hover:border-gold/40 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/40">
                    <span>Archive #{a.id}</span>
                    <span className="text-cyan/70">{a.status}</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl text-bone group-hover:text-gold transition-colors">
                    {a.title}
                  </h2>
                  <p className="mt-2 max-w-xl font-body text-sm text-bone/55">
                    {a.excerpt}
                  </p>
                </div>
                <span className="whitespace-nowrap font-mono text-xs uppercase tracking-[0.2em] text-gold/80">
                  Open Record →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
