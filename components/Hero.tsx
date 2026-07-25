"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Rain from "./Rain";
import Particles from "./Particles";

export default function Hero() {
  return (
    <section className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden bg-void">
      <div className="absolute inset-0">
        <Image
          src="/images/kcaleb-hero.jpg"
          alt="Kcaleb, the Ninth Archivist, stands in the rain holding a glowing ledger before a cyberpunk city haunted by the ruins of a forgotten civilization."
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void/70 via-void/30 to-void" />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-void/40" />
      </div>

      <div className="fog-layer" />
      <Particles count={22} />
      <Rain count={70} />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="mb-6 font-mono text-[11px] uppercase tracking-[0.5em] text-cyan/80"
        >
          Archive Entry — Ninth Seat
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24, letterSpacing: "0.15em" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "0.08em" }}
          transition={{ delay: 1.9, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[16vw] leading-[0.9] text-bone glow-text-gold sm:text-[10vw] lg:text-[8vw]"
        >
          KCALEB
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4, duration: 1 }}
          className="mt-6 max-w-xl font-body text-base italic text-bone/80 sm:text-lg"
        >
          &ldquo;The world forgot his name. He remembers everyone
          else&rsquo;s.&rdquo;
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.8, duration: 0.8 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <a
            href="#about"
            className="group relative overflow-hidden border border-gold/60 px-8 py-3 font-mono text-xs uppercase tracking-[0.25em] text-gold transition-colors hover:text-void"
          >
            <span className="absolute inset-0 -z-10 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
            Begin the Journey
          </a>
          <a
            href="/archive"
            className="border border-white/20 px-8 py-3 font-mono text-xs uppercase tracking-[0.25em] text-bone/80 transition-colors hover:border-cyan/60 hover:text-cyan"
          >
            Read the Archive
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-bone/50"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={22} />
        </motion.div>
      </motion.div>
    </section>
  );
}
