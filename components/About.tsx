import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="relative bg-void px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <span className="font-mono text-[11px] uppercase tracking-[0.4em] text-cyan/70">
            Archive Entry 001
          </span>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="mt-4 font-display text-4xl text-bone sm:text-5xl">
            Who is <span className="text-gold glow-text-gold">Kcaleb</span>?
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal delay={0.15}>
            <div className="space-y-6 font-body text-base leading-relaxed text-bone/75 sm:text-lg">
              <p>
                Three days before he was due to take his archivist&rsquo;s
                oath, the sky over Kcaleb&rsquo;s city turned to static and
                nine cities stopped being real to anyone but him.
              </p>
              <p>
                He is not a soldier, not a mage in the way the old stories
                mean it. He is the last unbroken record of what the Null King
                tried to erase — a walking exception the Rewrite never
                accounted for, because it never expected an unfinished
                archivist to count as one at all.
              </p>
              <p>
                Now he carries a ledger that should not still exist, through
                streets that no longer remember laying themselves out for
                him, restoring names one at a time and writing down exactly
                what it costs.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.25} className="relative">
            <div className="bracket glass scanlines relative overflow-hidden p-8">
              <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-gold">
                Field Record
              </h3>
              <dl className="mt-6 space-y-5">
                {[
                  ["Designation", "Ninth Archivist, unratified"],
                  ["Age at Rewrite", "Seventeen (unconfirmed)"],
                  ["Known artifact", "The Ledger of the Nine Cities"],
                  ["Status", "Active — location variable"],
                  ["Primary directive", "Restoration, one name at a time"],
                ].map(([k, v]) => (
                  <div key={k} className="border-b border-white/10 pb-3">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone/40">
                      {k}
                    </dt>
                    <dd className="mt-1 font-body text-sm text-bone/85">
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
