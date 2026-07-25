"use client";

import { useState } from "react";
import { MessageCircle, Twitter, Instagram, Youtube } from "lucide-react";
import Reveal from "./Reveal";

export default function Community() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  return (
    <section className="relative bg-slate-deep/40 px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="font-mono text-[11px] uppercase tracking-[0.4em] text-cyan/70">
            Join the Record
          </span>
          <h2 className="mt-4 font-display text-4xl text-bone sm:text-5xl">
            Keep the Archive Open
          </h2>
          <p className="mt-4 font-body text-bone/60">
            New fragments are recovered often. Get the next one first.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          {submitted ? (
            <p className="mt-10 font-mono text-sm uppercase tracking-[0.2em] text-gold">
              Record received. Watch for the next fragment.
            </p>
          ) : (
            <form
              onSubmit={onSubmit}
              className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 border border-white/15 bg-transparent px-4 py-3 font-body text-sm text-bone placeholder:text-bone/30 focus:border-gold"
              />
              <button
                type="submit"
                className="border border-gold/60 px-6 py-3 font-mono text-xs uppercase tracking-[0.25em] text-gold transition-colors hover:bg-gold hover:text-void"
              >
                Subscribe
              </button>
            </form>
          )}
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-14 flex items-center justify-center gap-6">
            <a
              href="#"
              className="flex items-center gap-2 border border-white/15 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.2em] text-bone/70 hover:border-cyan/50 hover:text-cyan"
            >
              <MessageCircle size={16} />
              Discord
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="text-bone/50 hover:text-gold"
            >
              <Twitter size={20} />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="text-bone/50 hover:text-gold"
            >
              <Instagram size={20} />
            </a>
            <a
              href="#"
              aria-label="YouTube"
              className="text-bone/50 hover:text-gold"
            >
              <Youtube size={20} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
