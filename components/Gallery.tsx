"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";

const images = [
  { src: "/images/kcaleb-hero.jpg", caption: "Kcaleb in the rain-lit district, ledger in hand." },
  { src: "/images/kcaleb-hero.jpg", caption: "The ruins bleed light where the old city used to stand." },
  { src: "/images/kcaleb-hero.jpg", caption: "Something watches from the edge of the record." },
  { src: "/images/kcaleb-hero.jpg", caption: "Neon script over glyphs no one alive can read." },
  { src: "/images/kcaleb-hero.jpg", caption: "The Archivist's hood, worn against the erased sky." },
  { src: "/images/kcaleb-hero.jpg", caption: "A city that no longer knows its own name." },
];

export default function Gallery({ preview = false }: { preview?: boolean }) {
  const [index, setIndex] = useState<number | null>(null);
  const list = preview ? images.slice(0, 3) : images;

  function close() {
    setIndex(null);
  }
  function next(e?: React.MouseEvent) {
    e?.stopPropagation();
    setIndex((i) => (i === null ? null : (i + 1) % list.length));
  }
  function prev(e?: React.MouseEvent) {
    e?.stopPropagation();
    setIndex((i) => (i === null ? null : (i - 1 + list.length) % list.length));
  }

  return (
    <section
      id="gallery"
      className={preview ? "relative bg-void px-6 py-28 lg:px-10" : "relative px-6 py-16 lg:px-10"}
    >
      <div className="mx-auto max-w-7xl">
        {preview && (
          <Reveal>
            <span className="font-mono text-[11px] uppercase tracking-[0.4em] text-cyan/70">
              Archive Entry 006
            </span>
            <h2 className="mt-4 font-display text-4xl text-bone sm:text-5xl">
              Gallery
            </h2>
          </Reveal>
        )}

        <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {list.map((img, i) => (
            <Reveal key={i} delay={i * 0.06} className="mb-4 break-inside-avoid">
              <button
                onClick={() => setIndex(i)}
                className="group relative block w-full overflow-hidden"
              >
                <Image
                  src={img.src}
                  alt={img.caption}
                  width={800}
                  height={i % 2 === 0 ? 1000 : 700}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute bottom-3 left-3 right-3 translate-y-2 font-mono text-[10px] uppercase tracking-[0.15em] text-bone/90 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {img.caption}
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        {preview && (
          <Reveal delay={0.2} className="mt-10 text-center">
            <a
              href="/gallery"
              className="inline-block border border-gold/50 px-8 py-3 font-mono text-xs uppercase tracking-[0.25em] text-gold hover:bg-gold hover:text-void transition-colors"
            >
              View Full Gallery
            </a>
          </Reveal>
        )}
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-void/95 p-4 sm:p-10"
            onClick={close}
          >
            <button
              onClick={close}
              aria-label="Close image"
              className="absolute right-5 top-5 text-bone/70 hover:text-cyan"
            >
              <X size={24} />
            </button>
            <button
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-3 text-bone/60 hover:text-cyan sm:left-8"
            >
              <ChevronLeft size={32} />
            </button>
            <button
              onClick={next}
              aria-label="Next image"
              className="absolute right-3 text-bone/60 hover:text-cyan sm:right-8"
            >
              <ChevronRight size={32} />
            </button>

            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[80vh] max-w-4xl"
            >
              <Image
                src={list[index].src}
                alt={list[index].caption}
                width={1400}
                height={1000}
                className="max-h-[80vh] w-auto object-contain"
              />
              <p className="mt-4 text-center font-mono text-xs uppercase tracking-[0.2em] text-bone/60">
                {list[index].caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
