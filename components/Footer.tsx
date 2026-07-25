import Link from "next/link";
import { Twitter, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-void px-6 py-12 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <span className="font-display text-lg tracking-[0.35em] text-bone">
            KCALEB
          </span>
          <p className="mt-2 max-w-xs font-mono text-[11px] leading-relaxed text-bone/40">
            An original fictional universe. The Archive remembers what the
            record does not.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-8 gap-y-3">
          {[
            { href: "/", label: "Home" },
            { href: "/archive", label: "Archive" },
            { href: "/characters", label: "Characters" },
            { href: "/gallery", label: "Gallery" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone/50 hover:text-cyan"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex gap-4">
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Kcaleb on Twitter"
            className="text-bone/50 transition-colors hover:text-gold"
          >
            <Twitter size={18} />
          </a>
          <a
            href="https://www.instagram.com/kcalebofficial?igsh=c3QwNjdyZTlnY282"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Kcaleb on Instagram"
            className="text-bone/50 transition-colors hover:text-gold"
          >
            <Instagram size={18} />
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Kcaleb on YouTube"
            className="text-bone/50 transition-colors hover:text-gold"
          >
            <Youtube size={18} />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/5 pt-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone/30">
          © {new Date().getFullYear()} Kcaleb Archive. A fictional universe.
          All names, characters, and events are original creative works.
        </p>
      </div>
    </footer>
  );
}